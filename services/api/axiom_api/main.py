import asyncio
import json
from contextlib import asynccontextmanager
from datetime import UTC, datetime
from typing import Annotated

from axiom_engine import __version__
from axiom_engine.config import get_settings
from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pymongo import MongoClient
from pymongo.errors import PyMongoError

from .auth import AuthenticatedUser, get_current_user

CurrentUser = Annotated[AuthenticatedUser, Depends(get_current_user)]


class HealthResponse(BaseModel):
    status: str
    version: str
    timestamp: datetime


class ReadinessResponse(BaseModel):
    ready: bool
    api: str
    docker: str
    docker_version: str | None = None
    execution_backend: str
    detail: str | None = None
    database: str


async def docker_readiness() -> tuple[bool, str | None, str | None]:
    try:
        process = await asyncio.create_subprocess_exec(
            "docker",
            "info",
            "--format",
            "{{.ServerVersion}}",
            stdout=asyncio.subprocess.PIPE,
            stderr=asyncio.subprocess.PIPE,
        )
        stdout, stderr = await asyncio.wait_for(process.communicate(), timeout=8)
    except FileNotFoundError:
        return False, None, "Docker CLI is not installed or is not on PATH."
    except TimeoutError:
        return False, None, "Docker daemon readiness check timed out."
    if process.returncode != 0:
        detail = stderr.decode(errors="replace").strip() or "Docker daemon is unavailable."
        return False, None, detail
    return True, stdout.decode().strip() or None, None


async def database_readiness() -> tuple[bool, str | None]:
    settings = get_settings()

    def ping() -> None:
        with MongoClient(settings.mongodb_uri, serverSelectionTimeoutMS=3000) as client:
            client.admin.command("ping")

    try:
        await asyncio.wait_for(asyncio.to_thread(ping), timeout=4)
    except (PyMongoError, TimeoutError):
        return False, "MongoDB is unavailable or rejected the configured credentials."
    return True, None


@asynccontextmanager
async def lifespan(_: FastAPI):
    settings = get_settings()
    settings.artifact_root.mkdir(parents=True, exist_ok=True)
    settings.workspace_root.mkdir(parents=True, exist_ok=True)
    yield


def create_app() -> FastAPI:
    settings = get_settings()
    app = FastAPI(title="Axiom API", version=__version__, lifespan=lifespan)
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["Authorization", "Content-Type"],
    )

    @app.get("/health", response_model=HealthResponse, tags=["system"])
    async def health() -> HealthResponse:
        return HealthResponse(status="ok", version=__version__, timestamp=datetime.now(UTC))

    @app.get("/auth/session", tags=["authentication"])
    async def authenticated_session(
        user: CurrentUser,
    ) -> dict[str, str | bool | None]:
        return {"uid": user.uid, "email": user.email, "email_verified": user.email_verified}

    @app.get("/system/readiness", response_model=ReadinessResponse, tags=["system"])
    async def readiness(_: CurrentUser) -> ReadinessResponse:
        database_ready, database_detail = await database_readiness()
        if settings.execution_backend == "local_docker":
            backend_ready, docker_version, backend_detail = await docker_readiness()
            docker_status = "ready" if backend_ready else "unavailable"
        else:
            backend_ready = all(
                (settings.github_token, settings.github_owner, settings.github_repository)
            )
            docker_version = None
            docker_status = "not_applicable"
            backend_detail = None if backend_ready else "GitHub Actions credentials are incomplete."
        return ReadinessResponse(
            ready=backend_ready and database_ready,
            api="ready",
            docker=docker_status,
            docker_version=docker_version,
            execution_backend=settings.execution_backend,
            detail=backend_detail or database_detail,
            database="ready" if database_ready else "unavailable",
        )

    @app.get("/evidence/summary", tags=["evidence"])
    async def evidence_summary(_: CurrentUser) -> dict:
        summary_path = settings.artifact_root / "evidence" / "summary.json"
        if not summary_path.is_file():
            return {"schema_version": 1, "source": "none", "summary": {}, "history": [], "benchmarks": []}
        try:
            return json.loads(summary_path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as error:
            raise HTTPException(status_code=503, detail="Evidence store is unreadable.") from error

    return app


app = create_app()

