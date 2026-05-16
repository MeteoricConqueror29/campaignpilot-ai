import json
import logging

from openai import APIError
from pydantic import ValidationError

from app.config.settings import get_azure_client, get_openai_settings, validate_openai_settings
from app.models.campaign import GenerateCampaignRequest, GenerateCampaignResponse
from app.prompts.campaign import SYSTEM_PROMPT, build_user_prompt

logger = logging.getLogger(__name__)


class CampaignGenerationError(Exception):
    def __init__(self, message: str, status_code: int = 500):
        super().__init__(message)
        self.message = message
        self.status_code = status_code


async def generate_campaign(
    request: GenerateCampaignRequest,
) -> GenerateCampaignResponse:
    missing = validate_openai_settings()
    if missing:
        raise CampaignGenerationError(
            f"Missing configuration: {', '.join(missing)}",
            status_code=500,
        )

    settings = get_openai_settings()
    endpoint = settings["azure_endpoint"]
    model = settings["model"]
    api_version = settings["api_version"]

    logger.info(
        "Generating campaign (type=%s, platforms=%s, endpoint=%s, deployment=%s, api_version=%s)",
        request.campaignType,
        request.platforms,
        endpoint,
        model,
        api_version,
    )

    client = get_azure_client()
    user_prompt = build_user_prompt(request)

    try:
        response = await client.responses.create(
            model=model,
            instructions=SYSTEM_PROMPT,
            input=user_prompt,
            text={"format": {"type": "json_object"}},
        )
    except APIError as exc:
        logger.exception(
            "Azure OpenAI API error during campaign generation (endpoint=%s, model=%s)",
            endpoint,
            model,
        )
        raise CampaignGenerationError(exc.message, status_code=502) from exc
    except Exception as exc:
        logger.exception(
            "Unexpected error during campaign generation (endpoint=%s, model=%s)",
            endpoint,
            model,
        )
        raise CampaignGenerationError(str(exc), status_code=500) from exc

    raw = response.output_text
    if not raw:
        logger.error("Azure OpenAI returned empty content")
        raise CampaignGenerationError("Empty response from AI", status_code=502)

    try:
        payload = json.loads(raw)
    except json.JSONDecodeError as exc:
        logger.error("Failed to parse AI JSON: %s", raw[:500])
        raise CampaignGenerationError("Invalid JSON from AI", status_code=502) from exc

    try:
        result = GenerateCampaignResponse.model_validate(payload)
    except ValidationError as exc:
        logger.error("AI response failed validation: %s", exc.errors())
        raise CampaignGenerationError(
            "AI response missing required fields",
            status_code=502,
        ) from exc

    logger.info("Campaign generated successfully (title=%s)", result.campaignTitle)
    return result
