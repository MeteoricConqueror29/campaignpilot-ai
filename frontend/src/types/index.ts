export type Platform = "linkedin" | "instagram" | "twitter" | "facebook";

export interface Project {
  id: string;
  name: string;
  brand: string;
  description: string;
  createdAt: string;
}

export interface CampaignFormData {
  campaignType: string;
  targetAudience: string;
  tone: string;
  offer: string;
  notes: string;
  platforms: Platform[];
}

export interface GeneratedCampaign {
  campaignTitle: string;
  linkedin: string;
  instagram: string;
  twitter: string;
  facebook: string;
  hashtags: string[];
  bannerPrompt: string;
}
