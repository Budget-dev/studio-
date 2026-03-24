import { genkit } from 'genkit';

// Initialize genkit without plugins to stop the "plugin is not a function" error.
// We will use a direct fetch call for OpenRouter as requested to avoid plugin issues.
export const ai = genkit({});

/**
 * Direct fetch utility for OpenRouter API
 */
export async function callOpenRouter(params: {
  prompt: string;
  system?: string;
  isJson?: boolean;
}) {
  const API_KEY = process.env.OPENROUTER_API_KEY;
  
  if (!API_KEY) {
    throw new Error("OPENROUTER_API_KEY is missing in environment variables.");
  }

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://gamespec-guard.app",
      "X-Title": "GameSpec Guard",
    },
    body: JSON.stringify({
      model: "google/gemini-2.0-flash-001",
      messages: [
        ...(params.system ? [{ role: "system", content: params.system }] : []),
        { role: "user", content: params.prompt }
      ],
      ...(params.isJson ? { response_format: { type: "json_object" } } : {})
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenRouter API Error: ${response.status} - ${errorText}`);
  }

  const result = await response.json();
  const content = result.choices[0].message.content;

  if (params.isJson) {
    try {
      return JSON.parse(content);
    } catch (e) {
      console.error("Failed to parse JSON from AI response:", content);
      // Fallback: try to find JSON in the string if it was wrapped in markdown
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      return content;
    }
  }

  return content;
}
