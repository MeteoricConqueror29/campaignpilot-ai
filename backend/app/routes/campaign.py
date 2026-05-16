import logging

from fastapi import APIRouter, HTTPException

from app.models.campaign import GenerateCampaignRequest, GenerateCampaignResponse
from app.services.campaign_service import CampaignGenerationError, generate_campaign

logger = logging.getLogger(__name__)

router = APIRouter(tags=["campaign"])


@router.post("/generate-campaign", response_model=GenerateCampaignResponse)
async def generate_campaign_route(
    body: GenerateCampaignRequest,
) -> GenerateCampaignResponse:
    logger.info("POST /generate-campaign (platforms=%s)", body.platforms)

    try:
        return await generate_campaign(body)
    except CampaignGenerationError as exc:
        logger.error("Campaign generation failed: %s", exc.message)
        raise HTTPException(status_code=exc.status_code, detail=exc.message) from exc
    except Exception as exc:
        logger.exception("Unexpected error during campaign generation")
        raise HTTPException(status_code=500, detail=str(exc)) from exc
