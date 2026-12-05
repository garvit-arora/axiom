import pytest
from axiom_engine.config import Settings
from pydantic import ValidationError


def test_wildcard_cors_is_rejected() -> None:
    with pytest.raises(ValidationError, match="cannot contain"):
        Settings(_env_file=None, cors_allowed_origins="*")


def test_production_requires_external_services_and_admin_identity() -> None:
    with pytest.raises(ValidationError, match="production database"):
        Settings(_env_file=None, environment="production")


def test_complete_production_configuration_is_accepted() -> None:
    settings = Settings(
        _env_file=None,
        environment="production",
        mongodb_uri="mongodb+srv://database.example/axiom",
        cors_allowed_origins="https://axiom.example",
        firebase_project_id="axiom",
        firebase_client_email="firebase@example.invalid",
        firebase_private_key="private-key",
        execution_backend="github_actions",
        github_token="token",
        github_owner="owner",
        github_repository="repository",
    )

    assert settings.execution_backend == "github_actions"
