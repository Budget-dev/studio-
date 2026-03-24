
'use server';
/**
 * @fileOverview A simple diagnostic flow to test the OpenRouter API connection.
 */

import { ai } from '@/ai/genkit';

export async function testOpenRouter() {
  try {
    const { text } = await ai.generate({
      prompt: 'Respond with "System Online" to verify connectivity.',
    });
    return { success: true, message: text || 'Connection successful.' };
  } catch (error: any) {
    console.error('OpenRouter Test Failed:', error);
    return { success: false, message: error.message || 'Unknown connection error.' };
  }
}
