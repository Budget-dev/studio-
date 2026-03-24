'use server';
/**
 * @fileOverview Generates personalized support messages using direct OpenRouter fetch.
 */

import { ai, callOpenRouter } from '@/ai/genkit';
import { z } from 'genkit';

const PersonalizedSupportInputSchema = z.object({
  gameName: z.string(),
  isCompatible: z.boolean(),
});
export type PersonalizedSupportInput = z.infer<typeof PersonalizedSupportInputSchema>;

const PersonalizedSupportOutputSchema = z.object({
  message: z.string(),
});
export type PersonalizedSupportOutput = z.infer<typeof PersonalizedSupportOutputSchema>;

export async function personalizeSupportMessage(input: PersonalizedSupportInput): Promise<PersonalizedSupportOutput> {
  const status = input.isCompatible ? "Compatible" : "NOT Compatible";
  const prompt = `Generate a supportive message for the game "${input.gameName}". Status: ${status}.
  
  If compatible: Start with 'We got you, bro!' or 'Awesome news!'.
  If NOT compatible: Start with 'Hey there,' or 'No worries,' and reassure them that 'and that's okay!'.
  
  Respond with JSON: { "message": "The message text" }`;

  const system = "You are an empathetic gaming assistant. Return valid JSON only.";
  
  const result = await callOpenRouter({ prompt, system, isJson: true });
  return result as PersonalizedSupportOutput;
}
