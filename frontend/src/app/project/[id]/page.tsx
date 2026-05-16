"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { CampaignForm } from "@/components/studio/campaign-form";
import { CampaignOutput } from "@/components/studio/campaign-output";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { generateCampaign } from "@/services/campaign";
import { useProjectStore } from "@/store/useProjectStore";
import type { CampaignFormData, GeneratedCampaign } from "@/types";

const defaultForm: CampaignFormData = {
  campaignType: "",
  targetAudience: "",
  tone: "",
  offer: "",
  notes: "",
  platforms: ["linkedin", "instagram", "twitter", "facebook"],
};

export default function ProjectPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const { hydrate, hydrated, getProject } = useProjectStore();
  const [form, setForm] = useState<CampaignFormData>(defaultForm);
  const [campaign, setCampaign] = useState<GeneratedCampaign | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generateError, setGenerateError] = useState<string | null>(null);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const project = hydrated ? getProject(id) : undefined;

  useEffect(() => {
    if (hydrated && !project) {
      router.replace("/dashboard");
    }
  }, [hydrated, project, router]);

  async function handleGenerate() {
    if (!form.campaignType || !form.targetAudience || !form.tone || !form.offer) {
      setGenerateError("Please fill in campaign type, audience, tone, and offer.");
      return;
    }
    if (form.platforms.length === 0) {
      setGenerateError("Select at least one platform.");
      return;
    }

    setIsGenerating(true);
    setGenerateError(null);

    try {
      const result = await generateCampaign({
        ...form,
        brand: project!.brand || project!.name,
      });
      setCampaign(result);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Generation failed. Check your connection and try again.";
      console.error("[handleGenerate]", message, err);
      setGenerateError(message);
    } finally {
      setIsGenerating(false);
    }
  }

  if (!hydrated || !project) {
    return (
      <div className="flex min-h-full items-center justify-center bg-muted/30">
        <div className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex min-h-full flex-col bg-muted/30">
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-border/60 bg-white px-4 sm:px-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon-sm"
            render={<Link href="/dashboard" />}
          >
            <ArrowLeft className="size-4" />
          </Button>
          <div>
            <Logo href="/dashboard" className="hidden sm:inline-flex" />
            <p className="text-sm font-semibold sm:hidden">{project.name}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold">{project.name}</p>
          {project.brand && (
            <p className="text-xs text-muted-foreground">{project.brand}</p>
          )}
        </div>
      </header>

      <div className="flex flex-1 flex-col lg:flex-row lg:overflow-hidden">
        <aside className="w-full shrink-0 border-b border-border/60 bg-white lg:w-[380px] lg:border-b-0 lg:border-r lg:overflow-hidden xl:w-[420px]">
          <CampaignForm
            form={form}
            onChange={setForm}
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
          />
          {generateError && (
            <div className="border-t border-border/60 p-4">
              <Card className="border-destructive/30 bg-destructive/5 shadow-sm">
                <CardHeader className="flex flex-row items-start gap-3 pb-2">
                  <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
                  <div>
                    <CardTitle className="text-sm text-destructive">
                      Generation failed
                    </CardTitle>
                    <CardContent className="px-0 pt-1 text-sm text-destructive/90">
                      {generateError}
                    </CardContent>
                  </div>
                </CardHeader>
              </Card>
            </div>
          )}
        </aside>
        <main className="min-h-[480px] flex-1 bg-white lg:overflow-hidden">
          <CampaignOutput
            campaign={campaign}
            platforms={form.platforms}
            isGenerating={isGenerating}
          />
        </main>
      </div>
    </div>
  );
}
