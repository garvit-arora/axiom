import json
import shutil
import subprocess
from typing import Annotated

import typer

from . import __version__
from .config import get_settings

app = typer.Typer(help="Axiom benchmark compiler")


@app.command()
def doctor(as_json: Annotated[bool, typer.Option("--json")] = False) -> None:
    settings = get_settings()
    checks = {
        "axiom_version": __version__,
        "docker_cli": shutil.which("docker") is not None,
        "git_cli": shutil.which("git") is not None,
        "execution_backend": settings.execution_backend,
    }
    if checks["docker_cli"]:
        result = subprocess.run(
            ["docker", "info", "--format", "{{.ServerVersion}}"],
            capture_output=True,
            text=True,
            timeout=10,
            check=False,
        )
        checks["docker_daemon"] = result.returncode == 0
        checks["docker_server_version"] = result.stdout.strip() or None
    if as_json:
        typer.echo(json.dumps(checks, indent=2))
    else:
        for name, value in checks.items():
            typer.echo(f"{name}: {value}")
    if not checks.get("docker_daemon", False):
        raise typer.Exit(2)

