import api from "@/services/api";
import { getApiErrorMessage } from "@/lib/api-error";
import type { CampaignFormData, GeneratedCampaign } from "@/types";

export interface GenerateCampaignPayload extends CampaignFormData {
  brand?: string;
}

export async function generateCampaign(
  payload: GenerateCampaignPayload
): Promise<GeneratedCampaign> {
  try {
    const { data } = await api.post<GeneratedCampaign>(
      "/generate-campaign",
      payload
    );
    return data;
  } catch (error) {
    const message = getApiErrorMessage(
      error,
      "Campaign generation failed. Please try again."
    );
    console.error("[generateCampaign] API error:", message, error);
    throw new Error(message);
  }
}
