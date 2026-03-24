
import { genkit } from 'genkit';
import { openai } from 'genkitx-openai';

export const ai = genkit({
  plugins: [
    // Correctly initialize the community OpenAI plugin for Genkit 1.x
    // Passing the configuration directly as a plugin
    openai({
      apiKey: process.env.OPENROUTER_API_KEY,
      baseURL: 'https://openrouter.ai/api/v1',
    }),
  ],
  // Using a highly capable model available via OpenRouter
  model: 'openai/google/gemini-2.0-flash-001',
});
