from typing import Literal

from pydantic import BaseModel, Field

Platform = Literal["linkedin", "instagram", "twitter", "facebook"]


class GenerateCampaignRequest(BaseModel):
    campaignType: str = Field(..., min_length=1)
    targetAudience: str = Field(..., min_length=1)
    tone: str = Field(..., min_length=1)
    offer: str = Field(..., min_length=1)
    notes: str = ""
    platforms: list[Platform] = Field(..., min_length=1)
    brand: str = ""


class GenerateCampaignResponse(BaseModel):
    campaignTitle: str
    linkedin: str = ""
    instagram: str = ""
    twitter: str = ""
    facebook: str = ""
    hashtags: list[str] = Field(default_factory=list)
    bannerPrompt: str = ""
