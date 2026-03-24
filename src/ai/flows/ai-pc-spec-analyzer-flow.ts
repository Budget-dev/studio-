'use server';
/**
 * @fileOverview An AI agent that analyzes PC specifications for game compatibility using direct OpenRouter fetch.
 */

import { ai, callOpenRouter } from '@/ai/genkit';
import { z } from 'genkit';

const PcSpecAnalyzerInputSchema = z.object({
  pcSpecs: z.string(),
  gameName: z.string(),
});
export type PcSpecAnalyzerInput = z.infer<typeof PcSpecAnalyzerInputSchema>;

const PcSpecAnalyzerOutputSchema = z.object({
  compatibilityVerdict: z.string(),
  detailedAnalysis: z.string(),
  cpuCompatibility: z.object({ meetsRequirement: z.boolean(), reason: z.string() }).optional(),
  gpuCompatibility: z.object({ meetsRequirement: z.boolean(), reason: z.string() }).optional(),
  ramCompatibility: z.object({ meetsRequirement: z.boolean(), reason: z.string() }).optional(),
});
export type PcSpecAnalyzerOutput = z.infer<typeof PcSpecAnalyzerOutputSchema>;

export async function analyzePcSpecs(input: PcSpecAnalyzerInput): Promise<PcSpecAnalyzerOutput> {
  const prompt = `Analyze these PC specs for compatibility with "${input.gameName}".
  Specs: ${input.pcSpecs}
  
  Respond with a JSON object following this structure:
  {
    "compatibilityVerdict": "Fully Compatible" | "Borderline" | "Not Compatible",
    "detailedAnalysis": "string",
    "cpuCompatibility": { "meetsRequirement": boolean, "reason": "string" },
    "gpuCompatibility": { "meetsRequirement": boolean, "reason": "string" },
    "ramCompatibility": { "meetsRequirement": boolean, "reason": "string" }
  }`;

  const system = "You are an expert PC hardware and game compatibility analyzer. Return valid JSON only.";
  
  const result = await callOpenRouter({ prompt, system, isJson: true });
  return result as PcSpecAnalyzerOutput;
}
