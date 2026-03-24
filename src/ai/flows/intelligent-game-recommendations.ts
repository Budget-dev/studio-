'use server';
/**
 * @fileOverview A flow for intelligently recommending games using direct OpenRouter fetch.
 */

import { ai, callOpenRouter } from '@/ai/genkit';
import { z } from 'genkit';

const RecommendGamesInputSchema = z.object({
  pcSpecs: z.string(),
  gamePreferences: z.string().optional(),
});
export type RecommendGamesInput = z.infer<typeof RecommendGamesInputSchema>;

const RecommendGamesOutputSchema = z.object({
  recommendedGames: z.array(z.object({
    title: z.string(),
    reason: z.string(),
  })),
  supportMessage: z.string(),
});
export type RecommendGamesOutput = z.infer<typeof RecommendGamesOutputSchema>;

export async function recommendGames(input: RecommendGamesInput): Promise<RecommendGamesOutput> {
  const prompt = `Recommend 3-5 games compatible with these PC specs: ${input.pcSpecs}. 
  Preferences: ${input.gamePreferences || 'none'}.
  
  Respond with a JSON object:
  {
    "recommendedGames": [ { "title": "Game Name", "reason": "Why it runs well" } ],
    "supportMessage": "Friendly message including 'We got you, bro' or 'and that's okay'"
  }`;

  const system = "You are an expert game recommender. Return valid JSON only.";
  
  const result = await callOpenRouter({ prompt, system, isJson: true });
  return result as RecommendGamesOutput;
}
