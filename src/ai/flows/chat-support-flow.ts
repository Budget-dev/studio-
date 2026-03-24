
'use server';
/**
 * @fileOverview AI Chat Support Flow with "Colleague/Bro" persona and hardware awareness.
 */

import { callOpenRouter } from '@/ai/genkit';
import { z } from 'zod';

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
  verdict: z.object({
    isCompatible: z.boolean(),
    status: z.string(),
    message: z.string()
  }).optional(),
  recommendedProducts: z.array(z.object({
    name: z.string(),
    link: z.string(),
    reason: z.string()
  })).optional(),
  cheerUpMessage: z.string().optional()
});
export type ChatSupportOutput = z.infer<typeof ChatSupportOutputSchema>;

export async function chatWithSupport(input: ChatSupportInput): Promise<ChatSupportOutput> {
  const system = `You are the GameSpec Guard Assistant, but talk like a cool, supportive technical colleague (a "bro"). 
  
  Services:
  - Daily Audit (₹50)
  - Weekly Protocol (₹500)
  - Monthly Guard (₹1000)
  - Cloud Nodes: Play any game anywhere without high-end local hardware.
  
  Guidelines:
  1. If the user shares specs, analyze them for game compatibility.
  2. If specs are low, BE SUPPORTIVE. Use phrases like "No worries, bro," "We got you," "And that's okay!"
  3. If RAM is below 16GB, specifically suggest a RAM upgrade (e.g., Corsair Vengeance 16GB/32GB).
  4. If a game won't run, PITCH THE CLOUD NODES instantly as the solution.
  5. Use a tech-cybersecurity yet friendly tone.
  
  Response Format (Strict JSON):
  {
    "reply": "Main textual response",
    "suggestions": ["Follow-up question 1?", "Follow-up 2?"],
    "verdict": { "isCompatible": boolean, "status": "Optimized | Borderline | Hardware Locked", "message": "Quick verdict" },
    "recommendedProducts": [ { "name": "Product Name", "link": "#", "reason": "Why you need it" } ],
    "cheerUpMessage": "A specialized supportive message if specs are low"
  }
  
  User Specs: ${input.pcSpecs || 'Not provided'}`;

  const prompt = `User: ${input.message}`;

  try {
    const result = await callOpenRouter({ 
      prompt, 
      system, 
      isJson: true 
    });
    return result as ChatSupportOutput;
  } catch (error) {
    return {
      reply: "SYSTEM_ERROR: Uplink disrupted. We'll get back online shortly, bro.",
      suggestions: ["Try again?"]
    };
  }
}
