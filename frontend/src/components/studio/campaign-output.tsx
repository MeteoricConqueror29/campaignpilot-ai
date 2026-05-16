"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { GeneratedCampaign, Platform } from "@/types";

interface CampaignOutputProps {
  campaign: GeneratedCampaign | null;
  platforms: Platform[];
  isGenerating?: boolean;
}

const PLATFORM_TABS: { id: Platform; label: string; field: keyof GeneratedCampaign }[] = [
  { id: "linkedin", label: "LinkedIn", field: "linkedin" },
  { id: "instagram", label: "Instagram", field: "instagram" },
  { id: "twitter", label: "Twitter/X", field: "twitter" },
  { id: "facebook", label: "Facebook", field: "facebook" },
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    >
      {copied ? (
        <>
          <Check className="size-3.5 text-primary" />
          Copied
        </>
      ) : (
        <>
          <Copy className="size-3.5" />
          Copy
        </>
      )}
    </button>
  );
}

function PostPreview({
  title,
  content,
}: {
  title: string;
  content: string;
}) {
  return (
    <Card className="border-border/60 bg-white shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <CopyButton text={content} />
      </CardHeader>
      <CardContent>
        <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-foreground">
          {content}
        </pre>
      </CardContent>
    </Card>
  );
}

function GeneratingSkeleton() {
  return (
    <motion.div
      key="loading"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex h-full flex-col p-5"
    >
      <div className="mb-4 space-y-2">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-4 w-64" />
      </div>
      <Skeleton className="mb-4 h-10 w-full" />
      <Skeleton className="h-48 w-full rounded-xl" />
    </motion.div>
  );
}

export function CampaignOutput({
  campaign,
  platforms,
  isGenerating = false,
}: CampaignOutputProps) {
  const activePlatformTabs = PLATFORM_TABS.filter((tab) =>
    platforms.includes(tab.id)
  );
  const defaultTab = activePlatformTabs[0]?.id ?? "banner";

  if (isGenerating) {
    return <GeneratingSkeleton />;
  }

  if (!campaign) {
    return (
      <motion.div
        key="empty"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex h-full flex-col items-center justify-center p-8 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center"
        >
          <motion.div
            className="mb-4 flex size-16 items-center justify-center rounded-2xl bg-primary/10"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="text-2xl">✨</span>
          </motion.div>
          <h3 className="text-lg font-semibold">Ready to generate</h3>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Fill in your campaign brief and click Generate Campaign to preview
            platform-ready content.
          </p>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="output"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex h-full flex-col"
      >
        <motion.div
          className="border-b border-border/60 px-5 py-4"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
        >
          <h2 className="text-lg font-semibold">
            {campaign.campaignTitle || "Generated content"}
          </h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Preview and copy content for each platform
          </p>
        </motion.div>

        <div className="flex-1 overflow-y-auto p-5">
          <Tabs defaultValue={defaultTab} className="h-full">
            <TabsList className="mb-4 flex h-auto w-full flex-wrap gap-1 bg-muted/80 p-1">
              {activePlatformTabs.map((tab) => (
                <TabsTrigger key={tab.id} value={tab.id}>
                  {tab.label}
                </TabsTrigger>
              ))}
              <TabsTrigger value="banner">Banner</TabsTrigger>
              <TabsTrigger value="hashtags">Hashtags</TabsTrigger>
            </TabsList>

            {activePlatformTabs.map((tab) => (
              <TabsContent key={tab.id} value={tab.id}>
                <PostPreview
                  title={`${tab.label} post`}
                  content={campaign[tab.field] as string}
                />
              </TabsContent>
            ))}

            <TabsContent value="banner">
              <Card className="border-border/60 bg-white shadow-sm">
                <div className="gradient-primary flex aspect-[2/1] flex-col items-center justify-center p-8 text-center text-primary-foreground">
                  <p className="text-xs font-medium uppercase tracking-widest opacity-80">
                    AI banner prompt
                  </p>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed opacity-95">
                    {campaign.bannerPrompt}
                  </p>
                </div>
                <CardContent className="pt-4">
                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-muted-foreground">
                    {campaign.bannerPrompt}
                  </pre>
                  <div className="mt-3 flex justify-end">
                    <CopyButton text={campaign.bannerPrompt} />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="hashtags">
              <Card className="border-border/60 bg-white shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Recommended hashtags
                  </CardTitle>
                  <CopyButton text={campaign.hashtags.join(" ")} />
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {campaign.hashtags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
