from axiom_api.main import create_app
from fastapi.testclient import TestClient


def test_health_is_public() -> None:
    with TestClient(create_app()) as client:
        response = client.get("/health")

    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_operational_endpoints_require_a_firebase_token() -> None:
    with TestClient(create_app()) as client:
        session = client.get("/auth/session")
        readiness = client.get("/system/readiness")
        evidence = client.get("/evidence/summary")

    assert session.status_code == 401
    assert readiness.status_code == 401
    assert evidence.status_code == 401
    assert session.headers["www-authenticate"] == "Bearer"
