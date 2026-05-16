"use client";

import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { CampaignFormData, Platform } from "@/types";

const PLATFORMS: { id: Platform; label: string }[] = [
  { id: "linkedin", label: "LinkedIn" },
  { id: "instagram", label: "Instagram" },
  { id: "twitter", label: "Twitter / X" },
  { id: "facebook", label: "Facebook" },
];

const CAMPAIGN_TYPES = [
  "Product Launch",
  "Brand Awareness",
  "Lead Generation",
  "Event Promotion",
  "Seasonal Sale",
];

const TONES = [
  "Professional",
  "Friendly",
  "Bold",
  "Inspirational",
  "Playful",
];

interface CampaignFormProps {
  form: CampaignFormData;
  onChange: (form: CampaignFormData) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

export function CampaignForm({
  form,
  onChange,
  onGenerate,
  isGenerating,
}: CampaignFormProps) {
  function update<K extends keyof CampaignFormData>(
    key: K,
    value: CampaignFormData[K]
  ) {
    onChange({ ...form, [key]: value });
  }

  function togglePlatform(platform: Platform) {
    const platforms = form.platforms.includes(platform)
      ? form.platforms.filter((p) => p !== platform)
      : [...form.platforms, platform];
    update("platforms", platforms);
  }

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border/60 px-5 py-4">
        <h2 className="text-lg font-semibold">Campaign brief</h2>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Define your campaign parameters below
        </p>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
        <div className="space-y-2">
          <Label htmlFor="campaign-type">Campaign type</Label>
          <select
            id="campaign-type"
            value={form.campaignType}
            onChange={(e) => update("campaignType", e.target.value)}
            className="flex h-9 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <option value="">Select type</option>
            {CAMPAIGN_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="audience">Target audience</Label>
          <Input
            id="audience"
            placeholder="e.g. SaaS founders, 25-45"
            value={form.targetAudience}
            onChange={(e) => update("targetAudience", e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="tone">Tone</Label>
          <select
            id="tone"
            value={form.tone}
            onChange={(e) => update("tone", e.target.value)}
            className="flex h-9 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <option value="">Select tone</option>
            {TONES.map((tone) => (
              <option key={tone} value={tone}>
                {tone}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="offer">Offer / product</Label>
          <Input
            id="offer"
            placeholder="e.g. 30-day free trial"
            value={form.offer}
            onChange={(e) => update("offer", e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes">Additional notes</Label>
          <Textarea
            id="notes"
            placeholder="Key messages, restrictions, or context for the AI"
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
            rows={4}
          />
        </div>

        <div className="space-y-3">
          <Label>Platforms</Label>
          <div className="grid grid-cols-2 gap-2">
            {PLATFORMS.map((platform) => {
              const selected = form.platforms.includes(platform.id);
              return (
                <button
                  key={platform.id}
                  type="button"
                  onClick={() => togglePlatform(platform.id)}
                  className={cn(
                    "rounded-lg border px-3 py-2.5 text-left text-sm font-medium transition-all",
                    selected
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-white text-muted-foreground hover:border-primary/30 hover:bg-muted/50"
                  )}
                >
                  {platform.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-border/60 p-5">
        <Button
          className="gradient-primary h-10 w-full border-0 shadow-soft"
          onClick={onGenerate}
          disabled={isGenerating}
        >
          <Sparkles className="size-4" />
          {isGenerating ? "Generating…" : "Generate Campaign"}
        </Button>
      </div>
    </div>
  );
}
