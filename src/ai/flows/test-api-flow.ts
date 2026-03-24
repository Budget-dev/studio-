'use server';
/**
 * @fileOverview Diagnostic flow to test OpenRouter connectivity using direct fetch.
 */

import { callOpenRouter } from '@/ai/genkit';

export async function testOpenRouter() {
  try {
    const text = await callOpenRouter({ 
      prompt: 'Respond with "System Online" to verify connectivity.',
      isJson: false 
    });
    return { success: true, message: text || 'Connection successful.' };
  } catch (error: any) {
    console.error('OpenRouter Test Failed:', error);
    return { success: false, message: error.message || 'Unknown connection error.' };
  }
}
