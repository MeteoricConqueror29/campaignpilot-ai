import logging
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from openai import APIError

from app.config.settings import get_azure_client, get_openai_settings, validate_openai_settings
from app.routes.campaign import router as campaign_router

load_dotenv(Path(__file__).resolve().parent.parent / ".env")

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s [%(name)s] %(message)s",
)
logger = logging.getLogger(__name__)

app = FastAPI(title="CampaignPilot AI")

app.include_router(campaign_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def health():
    return {"status": "ok"}


@app.get("/test-ai")
async def test_ai():
    missing = validate_openai_settings()
    if missing:
        logger.error("Missing required env vars: %s", ", ".join(missing))
        raise HTTPException(
            status_code=500,
            detail=f"Missing configuration: {', '.join(missing)}",
        )

    settings = get_openai_settings()
    endpoint = settings["azure_endpoint"]
    model = settings["model"]
    api_version = settings["api_version"]

    logger.info(
        "Calling Azure OpenAI responses API (endpoint=%s, model=%s, api_version=%s)",
        endpoint,
        model,
        api_version,
    )

    try:
        client = get_azure_client()
        response = await client.responses.create(
            model=model,
            input="Say hello from CampaignPilot AI",
        )
        text = response.output_text or ""
        logger.info("Azure OpenAI connection test succeeded")
        return {"success": True, "response": text}
    except APIError as exc:
        logger.exception(
            "Azure OpenAI API error (endpoint=%s, model=%s)",
            endpoint,
            model,
        )
        raise HTTPException(status_code=502, detail=exc.message) from exc
    except Exception as exc:
        logger.exception(
            "Unexpected Azure OpenAI error (endpoint=%s, model=%s)",
            endpoint,
            model,
        )
        raise HTTPException(status_code=500, detail=str(exc)) from exc
