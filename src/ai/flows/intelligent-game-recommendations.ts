'use server';
/**
 * @fileOverview A Genkit flow for intelligently recommending games based on PC specifications and user preferences.
 *
 * - recommendGames - A function that handles the game recommendation process.
 * - RecommendGamesInput - The input type for the recommendGames function.
 * - RecommendGamesOutput - The return type for the recommendGames function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const RecommendGamesInputSchema = z.object({
  pcSpecs: z
    .string()
    .describe(
      'A detailed string describing the user\'s PC specifications, e.g., "CPU: Intel Core i7-10700K, GPU: NVIDIA GeForce RTX 3070, RAM: 16GB DDR4, Storage: 1TB SSD".'
    ),
  gamePreferences: z
    .string()
    .optional()
    .describe(
      'Optional: User preferences for game genres or types, e.g., "RPG, open-world, strategy games" or "games with good graphics".'
    ),
});
export type RecommendGamesInput = z.infer<typeof RecommendGamesInputSchema>;

const RecommendedGameSchema = z.object({
  title: z.string().describe('The title of the recommended game.'),
  reason: z
    .string()
    .describe('A brief explanation of why this game is recommended and compatible.'),
});

const RecommendGamesOutputSchema = z.object({
  recommendedGames: z
    .array(RecommendedGameSchema)
    .describe('A list of games recommended based on the PC specs and preferences.'),
  supportMessage: z
    .string()
    .describe(
      "A personalized, supportive message for the user, using phrases like 'We got you, bro' or 'and that's okay'."
    ),
});
export type RecommendGamesOutput = z.infer<typeof RecommendGamesOutputSchema>;

export async function recommendGames(
  input: RecommendGamesInput
): Promise<RecommendGamesOutput> {
  return recommendGamesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendGamesPrompt',
  input: { schema: RecommendGamesInputSchema },
  output: { schema: RecommendGamesOutputSchema },
  prompt: `You are an expert game recommender. Your task is to recommend games that the user can play based on their PC specifications and preferences.

PC Specifications: {{{pcSpecs}}}

{{#if gamePreferences}}
User Game Preferences: {{{gamePreferences}}}
{{/if}}

Provide a list of 3-5 games that would run well on these specifications and match the user's preferences if provided. For each game, provide a brief reason for the recommendation and compatibility.

Also, include a personalized, supportive message for the user at the end of your recommendations. Use phrases like 'We got you, bro' or 'and that\'s okay' in your message. Your tone should be encouraging and friendly. Do not use markdown for the output.`,
});

const recommendGamesFlow = ai.defineFlow(
  {
    name: 'recommendGamesFlow',
    inputSchema: RecommendGamesInputSchema,
    outputSchema: RecommendGamesOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
