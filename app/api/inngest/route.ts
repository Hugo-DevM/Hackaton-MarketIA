import { serve } from "inngest/next";
import { generateCampaign, inngest, recoverCampaigns } from "@/lib/jobs";

export const maxDuration = 240;
export const { GET, POST, PUT } = serve({ client: inngest, functions: [generateCampaign, recoverCampaigns] });
