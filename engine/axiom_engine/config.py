from functools import lru_cache
from pathlib import Path

from pydantic import Field, field_validator, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    environment: str = "development"
    log_level: str = "INFO"
    mongodb_uri: str = "mongodb://localhost:27017"
    mongodb_database: str = "axiom"
    artifact_root: Path = Path("artifacts")
    workspace_root: Path = Path("workspaces")
    execution_backend: str = "local_docker"
    max_concurrent_jobs: int = Field(2, ge=1, le=64)
    job_timeout_seconds: int = Field(1800, ge=1)
    solver_timeout_ms: int = Field(5000, ge=1)
    cors_allowed_origins: str = "http://localhost:3000"
    llm_provider: str = ""
    llm_model: str = ""
    llm_base_url: str = ""
    llm_api_key: str = ""
    tinker_api_key: str = ""
    firebase_project_id: str = ""
    firebase_client_email: str = ""
    firebase_private_key: str = ""
    google_application_credentials: Path | None = None
    github_token: str = ""
    github_owner: str = ""
    github_repository: str = ""
    github_workflow_file: str = "axiom-remote.yml"
    github_ref: str = "main"

    @field_validator("execution_backend")
    @classmethod
    def validate_backend(cls, value: str) -> str:
        if value not in {"local_docker", "github_actions"}:
            raise ValueError("must be local_docker or github_actions")
        return value

    @model_validator(mode="after")
    def validate_production_configuration(self) -> "Settings":
        if "*" in self.cors_origins:
            raise ValueError("CORS_ALLOWED_ORIGINS cannot contain '*' when credentials are enabled")
        if self.environment.lower() != "production":
            return self

        errors: list[str] = []
        if not self.mongodb_uri or self.mongodb_uri == "mongodb://localhost:27017":
            errors.append("MONGODB_URI must reference the production database")
        if any(origin.startswith("http://localhost") for origin in self.cors_origins):
            errors.append("CORS_ALLOWED_ORIGINS must not contain localhost in production")
        admin_fields = (
            self.firebase_project_id,
            self.firebase_client_email,
            self.firebase_private_key,
        )
        if not self.google_application_credentials and not all(admin_fields):
            errors.append("Firebase Admin credentials are required in production")
        if self.execution_backend == "github_actions" and not all(
            (self.github_token, self.github_owner, self.github_repository)
        ):
            errors.append("GitHub Actions backend requires GITHUB_TOKEN, GITHUB_OWNER, and GITHUB_REPOSITORY")
        if errors:
            raise ValueError("; ".join(errors))
        return self

    @property
    def cors_origins(self) -> list[str]:
        return [origin.strip() for origin in self.cors_allowed_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()

