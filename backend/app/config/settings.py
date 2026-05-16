import logging
import os
from functools import lru_cache
from pathlib import Path
from urllib.parse import urlparse

from dotenv import load_dotenv
from openai import AsyncAzureOpenAI

load_dotenv(Path(__file__).resolve().parent.parent.parent / ".env")

logger = logging.getLogger(__name__)


def normalize_azure_endpoint(raw: str) -> str:
    """Strip paths (/openai, /responses) and query strings; return resource root only."""
    raw = raw.strip()
    if not raw:
        return ""

    parsed = urlparse(raw)
    if parsed.scheme and parsed.netloc:
        return f"{parsed.scheme}://{parsed.netloc}"

    return raw.rstrip("/").split("?")[0].removesuffix("/openai").removesuffix("/responses")


@lru_cache
def get_openai_settings() -> dict[str, str]:
    raw_endpoint = os.getenv("OPENAI_BASE_URL", "")
    return {
        "api_key": os.getenv("OPENAI_API_KEY", ""),
        "azure_endpoint": normalize_azure_endpoint(raw_endpoint),
        "api_version": os.getenv("OPENAI_API_VERSION", ""),
        "model": os.getenv("OPENAI_MODEL", ""),
    }


def validate_openai_settings() -> list[str]:
    settings = get_openai_settings()
    labels = {
        "api_key": "OPENAI_API_KEY",
        "azure_endpoint": "OPENAI_BASE_URL",
        "api_version": "OPENAI_API_VERSION",
        "model": "OPENAI_MODEL",
    }
    return [labels[key] for key, value in settings.items() if not value]


def get_azure_client() -> AsyncAzureOpenAI:
    settings = get_openai_settings()
    endpoint = settings["azure_endpoint"]
    model = settings["model"]
    api_version = settings["api_version"]

    logger.info(
        "Azure OpenAI client config: endpoint=%s model=%s api_version=%s",
        endpoint,
        model,
        api_version,
    )

    return AsyncAzureOpenAI(
        api_key=settings["api_key"],
        azure_endpoint=endpoint,
        api_version=api_version,
    )
