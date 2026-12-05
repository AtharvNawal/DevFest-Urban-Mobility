import { GoogleGenAI, ThinkingLevel } from '@google/genai';

let cachedClient = null;

/**
 * Returns a singleton GoogleGenAI client configured for either
 * GEMINI_API_KEY or Vertex AI (GOOGLE_GENAI_USE_VERTEXAI=true).
 */
export function getGenAI() {
  if (cachedClient) return cachedClient;

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (apiKey) {
    cachedClient = new GoogleGenAI({ apiKey });
    return cachedClient;
  }

  if (process.env.GOOGLE_GENAI_USE_VERTEXAI === 'true') {
    cachedClient = new GoogleGenAI({
      vertexai: true,
      project: process.env.GOOGLE_CLOUD_PROJECT,
      location: process.env.GOOGLE_CLOUD_LOCATION || 'global',
    });
    return cachedClient;
  }

  throw new Error('Missing GEMINI_API_KEY or GOOGLE_GENAI_USE_VERTEXAI=true');
}

export const MODEL_FLASH = 'gemini-3.8-flash';
export const MODEL_TTS = 'gemini-3.8-flash-lite-tts';
export { ThinkingLevel };

/**
 * Strips markdown code fences and parses JSON defensively.
 */
export function parseModelJson(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    throw new Error('Empty model response');
  }
  let cleaned = rawText.trim();
  // Remove leading/trailing ```json ... ``` or ``` ... ```
  cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  return JSON.parse(cleaned);
}
