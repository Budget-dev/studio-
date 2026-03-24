'use server';
/**
 * @fileOverview AI Chat Support Flow for hardware guidance and service navigation.
 */

import { callOpenRouter } from '@/ai/genkit';
import { z } from 'genkit';

const ChatSupportInputSchema = z.object({
  message: z.string(),
  history: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string()
  })).optional(),
  pcSpecs: z.string().optional(),
});
export type ChatSupportInput = z.infer<typeof ChatSupportInputSchema>;

const ChatSupportOutputSchema = z.object({
  reply: z.string(),
  suggestions: z.array(z.string()).optional(),
  recommendedProducts: z.array(z.object({
    name: z.string(),
    link: z.string(),
    reason: z.string()
  })).optional()
});
export type ChatSupportOutput = z.infer<typeof ChatSupportOutputSchema>;

export async function chatWithSupport(input: ChatSupportInput): Promise<ChatSupportOutput> {
  const system = `You are the GameSpec Guard Assistant. Your goal is to guide users through hardware upgrades and our services.
  
  Services we offer:
  1. Daily Audit (₹50) - Quick hardware check.
  2. Weekly Protocol (₹500) - Week of optimization.
  3. Monthly Guard (₹1000) - Full hardware oversight and Cloud Nodes.
  4. Cloud Nodes - Play any game anywhere without a local high-end PC.
  
  Guidelines:
  - If the user mentions low RAM or performance issues, suggest specific RAM upgrades (e.g., Corsair Vengeance, G.Skill Trident Z).
  - Always be supportive and "cheer them up" if their specs are low.
  - Provide affiliated-style links for suggested hardware.
  - Use a technical, "cyber-security" tone but stay friendly.
  
  Context:
  User PC Specs: ${input.pcSpecs || 'Not provided yet'}
  
  Respond ONLY with a JSON object:
  {
    "reply": "Main response text",
    "suggestions": ["Next question 1?", "Next question 2?"],
    "recommendedProducts": [ { "name": "Product Name", "link": "#", "reason": "Why they need it" } ]
  }`;

  const prompt = `User Message: ${input.message}`;

  const result = await callOpenRouter({ 
    prompt, 
    system, 
    isJson: true 
  });

  return result as ChatSupportOutput;
}
