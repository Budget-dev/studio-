'use server';
/**
 * @fileOverview An AI agent that analyzes PC specifications for game compatibility.
 *
 * - analyzePcSpecs - A function that analyzes PC specifications against a specific game's requirements.
 * - PcSpecAnalyzerInput - The input type for the analyzePcSpecs function.
 * - PcSpecAnalyzerOutput - The return type for the analyzePcSpecs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PcSpecAnalyzerInputSchema = z.object({
  pcSpecs: z
    .string()
    .describe(
      'The user\'s PC specifications, which can be provided as a copy-pasted block of text or a chat description.'
    ),
  gameName: z.string().describe('The name of the game to check compatibility for.'),
});
export type PcSpecAnalyzerInput = z.infer<typeof PcSpecAnalyzerInputSchema>;

const PcSpecAnalyzerOutputSchema = z.object({
  compatibilityVerdict: z
    .string()
    .describe('A clear, concise verdict on game compatibility (e.g., "Fully Compatible", "Borderline", "Not Compatible").'),
  detailedAnalysis: z
    .string()
    .describe('A detailed explanation of the compatibility, mentioning CPU, GPU, and RAM considerations.'),
  cpuCompatibility: z
    .object({
      meetsRequirement: z.boolean().describe('Whether the CPU meets the game\'s minimum requirements.'),
      reason: z.string().describe('Explanation for CPU compatibility.'),
    })
    .optional(),
  gpuCompatibility: z
    .object({
      meetsRequirement: z.boolean().describe('Whether the GPU meets the game\'s minimum requirements.'),
      reason: z.string().describe('Explanation for GPU compatibility.'),
    })
    .optional(),
  ramCompatibility: z
    .object({
      meetsRequirement: z.boolean().describe('Whether the RAM meets the game\'s minimum requirements.'),
      reason: z.string().describe('Explanation for RAM compatibility.'),
    })
    .optional(),
});
export type PcSpecAnalyzerOutput = z.infer<typeof PcSpecAnalyzerOutputSchema>;

export async function analyzePcSpecs(input: PcSpecAnalyzerInput): Promise<PcSpecAnalyzerOutput> {
  return aiPcSpecAnalyzerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'pcSpecAnalyzerPrompt',
  input: {schema: PcSpecAnalyzerInputSchema},
  output: {schema: PcSpecAnalyzerOutputSchema},
  prompt: `You are an expert PC hardware and game compatibility analyzer. Your task is to analyze the provided PC specifications against the system requirements for a specified game.

First, assess the overall compatibility and provide a clear 'compatibilityVerdict' (e.g., "Fully Compatible", "Borderline", "Not Compatible").
Then, provide a 'detailedAnalysis' explaining your reasoning, specifically mentioning the CPU, GPU, and RAM, and how they compare to typical game requirements.

If possible and relevant, also provide specific boolean flags for 'cpuCompatibility', 'gpuCompatibility', and 'ramCompatibility' along with a 'reason' for each.

PC Specifications: {{{pcSpecs}}}
Game Name: {{{gameName}}}`,
});

const aiPcSpecAnalyzerFlow = ai.defineFlow(
  {
    name: 'aiPcSpecAnalyzerFlow',
    inputSchema: PcSpecAnalyzerInputSchema,
    outputSchema: PcSpecAnalyzerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to get compatibility analysis from AI.');
    }
    return output;
  }
);
