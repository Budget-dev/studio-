'use server';
/**
 * @fileOverview A Genkit flow for generating personalized and supportive messages based on game compatibility results.
 *
 * - personalizeSupportMessage - A function that generates a personalized support message.
 * - PersonalizedSupportInput - The input type for the personalizeSupportMessage function.
 * - PersonalizedSupportOutput - The return type for the personalizeSupportMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedSupportInputSchema = z.object({
  gameName: z.string().describe('The name of the game being checked for compatibility.'),
  isCompatible: z.boolean().describe('True if the user PC is compatible with the game, false otherwise.'),
});
export type PersonalizedSupportInput = z.infer<typeof PersonalizedSupportInputSchema>;

const PersonalizedSupportOutputSchema = z.object({
  message: z.string().describe('A personalized and supportive message for the user.'),
});
export type PersonalizedSupportOutput = z.infer<typeof PersonalizedSupportOutputSchema>;

const personalizedSupportPrompt = ai.definePrompt({
  name: 'personalizedSupportPrompt',
  input: {schema: PersonalizedSupportInputSchema},
  output: {schema: PersonalizedSupportOutputSchema},
  prompt: `You are an empathetic and encouraging AI assistant designed to deliver personalized messages based on game compatibility results.
Your goal is to make the user feel understood and supported, regardless of whether their PC can run the game.

If the PC is compatible:
Start with a phrase like 'We got you, bro!' or 'Awesome news!' and then enthusiastically confirm compatibility for the game, suggesting they are ready to play. Make it feel like a victory. For example: "We got you, bro! Your rig is ready to dominate {{gameName}}!"

If the PC is NOT compatible:
Start with a comforting phrase like 'Hey there,' or 'No worries,' then gently explain that the game might be challenging for their current setup. Reassure them that 'and that's okay!' and suggest there are always other options or solutions, like finding different games or considering cloud streaming. Avoid being negative, focus on encouragement. For example: "Hey there, it looks like {{gameName}} might be a tough one for your current setup, and that's okay! We've got some great alternatives or cloud streaming options for you."

Based on the following compatibility results, generate a single, concise, and supportive message:
Game: {{{gameName}}}
Compatible: {{{isCompatible}}}`,
});

const personalizedSupportFlow = ai.defineFlow(
  {
    name: 'personalizedSupportFlow',
    inputSchema: PersonalizedSupportInputSchema,
    outputSchema: PersonalizedSupportOutputSchema,
  },
  async (input) => {
    const {output} = await personalizedSupportPrompt(input);
    if (!output) {
      throw new Error('Failed to generate personalized support message.');
    }
    return output;
  }
);

export async function personalizeSupportMessage(input: PersonalizedSupportInput): Promise<PersonalizedSupportOutput> {
  return personalizedSupportFlow(input);
}
