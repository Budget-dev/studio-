
import { genkit } from 'genkit';
import { openAI } from 'genkitx-openai';

export const ai = genkit({
  plugins: [
    // Correctly initialize the community OpenAI plugin for Genkit 1.x
    // Ensure the function name 'openAI' matches the named export from the package
    openAI({
      apiKey: process.env.OPENROUTER_API_KEY,
      baseURL: 'https://openrouter.ai/api/v1',
    }),
  ],
  // Using a highly capable model available via OpenRouter
  model: 'openai/google/gemini-2.0-flash-001',
});
