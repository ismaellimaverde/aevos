"""AEVOS Clinic backend API tests."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://aevos-clinic.preview.emergentagent.com").rstrip("/")
# Fallback to read from frontend/.env if env not set in container
if not os.environ.get("REACT_APP_BACKEND_URL"):
    try:
        with open("/app/frontend/.env") as f:
            for line in f:
                if line.startswith("REACT_APP_BACKEND_URL="):
                    BASE_URL = line.strip().split("=", 1)[1].rstrip("/")
    except Exception:
        pass

API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------------- Health ----------------
def test_root(client):
    r = client.get(f"{API}/", timeout=15)
    assert r.status_code == 200
    data = r.json()
    assert "AEVOS" in data.get("message", "")
    assert "version" in data


# ---------------- Quiz ----------------
def test_quiz_submit_no_consent(client):
    payload = {
        "profile": "executivo",
        "answers": {"q1": "a"},
        "name": "TEST User",
        "email": "test_noconsent@example.com",
        "phone": "11999999999",
        "consent": False,
    }
    r = client.post(f"{API}/quiz/submit", json=payload, timeout=20)
    assert r.status_code == 400
    data = r.json()
    assert "detail" in data


def test_quiz_submit_success(client):
    payload = {
        "profile": "executivo",
        "answers": {
            "frequencia_treino": "3–4x por semana",
            "energia": "Cai muito à tarde",
            "sono": "Irregular",
            "alimentacao": "Boa, mas com excessos",
            "exames": "No último ano",
            "objetivo": "Longevidade de longo prazo",
            "acompanhamento": "Quero começar agora",
        },
        "name": "TEST Carlos Silva",
        "email": "test_carlos@example.com",
        "phone": "11999964646",
        "consent": True,
    }
    # AI call may take 5-20 seconds
    r = client.post(f"{API}/quiz/submit", json=payload, timeout=60)
    assert r.status_code == 200, f"body={r.text}"
    data = r.json()
    assert "id" in data and isinstance(data["id"], str)
    assert "title" in data and len(data["title"]) > 0
    assert "analysis" in data and len(data["analysis"]) > 30
    assert "recommendations" in data and isinstance(data["recommendations"], list)
    assert "disclaimer" in data and "diagnóstico" in data["disclaimer"].lower()
    assert data["profile"]  # profile label populated


# ---------------- Partnership Lead ----------------
def test_partnership_lead(client):
    payload = {
        "name": "TEST Personal",
        "partner_type": "personal_trainer",
        "company": "Studio TEST",
        "audience_size": "50",
        "proposal": "TEST proposal text",
        "whatsapp": "11919964646",
        "email": "test_partner@example.com",
    }
    r = client.post(f"{API}/leads/partnership", json=payload, timeout=15)
    assert r.status_code == 200
    data = r.json()
    assert data.get("ok") is True
    assert "id" in data


# ---------------- Contact Lead ----------------
def test_contact_lead(client):
    payload = {
        "name": "TEST Contato",
        "email": "test_contato@example.com",
        "whatsapp": "11919964646",
        "interest": "consulta_inicial",
        "message": "TEST mensagem",
    }
    r = client.post(f"{API}/leads/contact", json=payload, timeout=15)
    assert r.status_code == 200
    data = r.json()
    assert data.get("ok") is True
    assert "id" in data


# ---------------- Leads Summary ----------------
def test_leads_summary(client):
    r = client.get(f"{API}/leads/summary", timeout=15)
    assert r.status_code == 200
    data = r.json()
    assert "quiz" in data and isinstance(data["quiz"], int)
    assert "partnership" in data and isinstance(data["partnership"], int)
    assert "contact" in data and isinstance(data["contact"], int)
    # After the tests above, at least 1 each
    assert data["partnership"] >= 1
    assert data["contact"] >= 1
