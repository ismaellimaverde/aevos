from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone

from emergentintegrations.llm.chat import LlmChat, UserMessage


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY', '')

# App
app = FastAPI(title="AEVOS Clinic API")
api_router = APIRouter(prefix="/api")


def iso_now() -> str:
    return datetime.now(timezone.utc).isoformat()


# ---------------- Models ----------------
class QuizSubmission(BaseModel):
    profile: str  # selected persona key
    answers: Dict[str, Any]
    name: str
    email: EmailStr
    phone: str
    consent: bool = True


class QuizResponse(BaseModel):
    id: str
    profile: str
    title: str
    analysis: str
    recommendations: List[str]
    disclaimer: str


class PartnershipLead(BaseModel):
    name: str
    partner_type: str
    company: str
    audience_size: Optional[str] = None
    proposal: str
    whatsapp: str
    email: EmailStr


class ContactLead(BaseModel):
    name: str
    email: EmailStr
    whatsapp: str
    interest: Optional[str] = None
    message: Optional[str] = None


# ---------------- Constants ----------------
PROFILE_LABELS = {
    "academia": "Praticante de academia",
    "atleta": "Atleta amador",
    "emagrecer": "Dificuldade de emagrecer",
    "executivo": "Executivo de alta performance",
    "saude": "Saúde desorganizada",
}

DISCLAIMER = (
    "Esta análise tem fins educativos e de orientação. Não constitui diagnóstico médico. "
    "Agende sua consulta para avaliação clínica completa."
)


# ---------------- Routes ----------------
@api_router.get("/")
async def root():
    return {"message": "AEVOS Clinic API online", "version": "1.0"}


@api_router.post("/quiz/submit", response_model=QuizResponse)
async def submit_quiz(payload: QuizSubmission):
    if not payload.consent:
        raise HTTPException(status_code=400, detail="É necessário o consentimento LGPD.")

    profile_label = PROFILE_LABELS.get(payload.profile, "Perfil personalizado")
    submission_id = str(uuid.uuid4())

    # Build prompt for Claude
    answers_text = "\n".join(
        [f"- {k}: {v}" for k, v in payload.answers.items()]
    ) or "(sem respostas adicionais)"

    system_message = (
        "Você é uma assistente educativa da Clínica AEVOS, especializada em medicina preventiva, "
        "saúde metabólica, performance e longevidade. Sua função é gerar uma ANÁLISE EDUCATIVA "
        "(NUNCA um diagnóstico médico) de um perfil metabólico, baseada em respostas de um quiz. "
        "Tom científico, sóbrio, encorajador, em português do Brasil. NÃO prometa resultados, "
        "NÃO use linguagem sensacionalista, NÃO faça diagnóstico nem prescreva conduta clínica. "
        "Sempre reforce a importância de uma consulta médica para avaliação completa. "
        "Estilo de marca AEVOS: 'Ciência que multiplica vida'. "
        "RESPONDA ESTRITAMENTE EM JSON VÁLIDO com este formato:\n"
        '{"title": "Título curto do perfil (até 7 palavras)", '
        '"analysis": "Análise educativa em 3-4 parágrafos curtos sobre o que o perfil sugere '
        'em termos de hábitos, áreas de atenção e potenciais ganhos com acompanhamento.", '
        '"recommendations": ["recomendação 1", "recomendação 2", "recomendação 3", "recomendação 4"]}'
    )

    user_text = (
        f"Perfil escolhido: {profile_label}\n"
        f"Nome: {payload.name}\n\n"
        f"Respostas do quiz:\n{answers_text}\n\n"
        "Gere a análise educativa em JSON conforme instruções."
    )

    title = "Seu Perfil Metabólico AEVOS"
    analysis = ""
    recommendations: List[str] = []

    try:
        chat = LlmChat(
            api_key=EMERGENT_LLM_KEY,
            session_id=submission_id,
            system_message=system_message,
        ).with_model("anthropic", "claude-sonnet-4-6")

        response_text = await chat.send_message(UserMessage(text=user_text))

        # Try to extract JSON from response
        import json, re
        match = re.search(r"\{.*\}", response_text, re.DOTALL)
        if match:
            data = json.loads(match.group(0))
            title = data.get("title", title)[:120]
            analysis = data.get("analysis", "")
            recommendations = data.get("recommendations", []) or []
        else:
            analysis = response_text
    except Exception as e:
        logging.exception("LLM call failed")
        analysis = (
            f"Olá {payload.name.split()[0] if payload.name else ''}, agradecemos suas respostas. "
            "Identificamos sinais relevantes no seu perfil que merecem uma avaliação clínica "
            "aprofundada. Nossa equipe entrará em contato para orientar os próximos passos."
        )
        recommendations = [
            "Agendar uma Consulta Inicial AEVOS para avaliação clínica completa.",
            "Reservar momentos diários para sono de qualidade e recuperação.",
            "Manter hidratação adequada e padrão alimentar minimamente processado.",
            "Monitorar variáveis simples: peso, energia, sono e treino.",
        ]

    # Persist lead + analysis
    doc = {
        "_id": submission_id,
        "id": submission_id,
        "profile": payload.profile,
        "profile_label": profile_label,
        "answers": payload.answers,
        "name": payload.name,
        "email": payload.email,
        "phone": payload.phone,
        "title": title,
        "analysis": analysis,
        "recommendations": recommendations,
        "created_at": iso_now(),
        "source": "quiz",
    }
    try:
        await db.quiz_submissions.insert_one(doc)
    except Exception:
        logging.exception("Failed to persist quiz submission")

    return QuizResponse(
        id=submission_id,
        profile=profile_label,
        title=title,
        analysis=analysis,
        recommendations=recommendations,
        disclaimer=DISCLAIMER,
    )


@api_router.post("/leads/partnership")
async def submit_partnership(payload: PartnershipLead):
    lead_id = str(uuid.uuid4())
    doc = {
        "_id": lead_id,
        "id": lead_id,
        **payload.model_dump(),
        "created_at": iso_now(),
        "source": "partnership",
    }
    await db.partnership_leads.insert_one(doc)
    return {"id": lead_id, "ok": True, "message": "Recebemos sua proposta. Entraremos em contato em breve."}


@api_router.post("/leads/contact")
async def submit_contact(payload: ContactLead):
    lead_id = str(uuid.uuid4())
    doc = {
        "_id": lead_id,
        "id": lead_id,
        **payload.model_dump(),
        "created_at": iso_now(),
        "source": "contact",
    }
    await db.contact_leads.insert_one(doc)
    return {"id": lead_id, "ok": True, "message": "Mensagem recebida. Nossa equipe entrará em contato."}


@api_router.get("/leads/summary")
async def leads_summary():
    return {
        "quiz": await db.quiz_submissions.count_documents({}),
        "partnership": await db.partnership_leads.count_documents({}),
        "contact": await db.contact_leads.count_documents({}),
    }


# Include router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
