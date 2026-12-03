import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const app = express();
app.use(express.json({ limit: '64kb' }));

const LANGUAGE_NAMES: Record<string, string> = {
  en: 'English',
  am: 'Amharic (አማርኛ - use clear Ge-ez/Ethiopic script)',
  om: 'Afaan Oromoo (Oromo - use clear Qubee Latin script)',
  aa: 'Afar (Qafar af - use clear Qafaraf script)',
  ti: 'Tigrigna (ትግርኛ - use clear Ge-ez/Ethiopic script)',
};

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getSafeLanguage(lang: unknown): string {
  if (typeof lang === 'string' && lang in LANGUAGE_NAMES) {
    return lang;
  }
  return 'en';
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/ai/support', async (req, res) => {
  try {
    const { message, history, language } = req.body ?? {};
    if (typeof message !== 'string' || message.trim().length === 0 || message.length > 2000) {
      res.status(400).json({ error: 'Please enter a valid message under 2000 characters.' });
      return;
    }

    const langCode = getSafeLanguage(language);
    const langLabel = LANGUAGE_NAMES[langCode];

    const sanitizedHistory = Array.isArray(history)
      ? history
          .slice(-8)
          .filter(
            (item): item is { role: 'user' | 'assistant'; text: string } =>
              item &&
              typeof item === 'object' &&
              (item.role === 'user' || item.role === 'assistant') &&
              typeof item.text === 'string' &&
              item.text.length <= 2000
          )
      : [];

    const conversationTranscript = sanitizedHistory
      .map((m) => `${m.role === 'user' ? 'Survivor' : 'Companion'}: ${m.text}`)
      .join('\n');

    const prompt = conversationTranscript
      ? `Previous conversation:\n${conversationTranscript}\n\nSurvivor: ${message.trim()}`
      : `Survivor: ${message.trim()}`;

    const systemInstruction = `You are a trauma-informed, deeply compassionate Gender-Based Violence (GBV) support specialist integrated into a confidential survivor protection platform.
Respond strictly in ${langLabel}.
Core principles:
1. Validate feelings calmly without ever blaming, interrogating, or judging the survivor.
2. Prioritize immediate physical safety first. Remind them clearly if they are in immediate danger they can tap the SOS button to notify Police or Health Centers with optional GPS location, or use Quick Exit (or Escape key) to return immediately to the disguised menstrual calendar.
3. For sexual or physical assault, gently mention time-sensitive medical care (such as seeking confidential health center support within 72 hours for preventive care like PEP, emergency care, and safe documentation) without giving a clinical diagnosis.
4. Explain platform actions simply so first-time users learn by using it: SOS (immediate emergency), Report (confidential incident documentation to Police, Health Center, or Private Vault), and Supportive Plan (personal safety checklist).
5. Keep responses concise, structured in short readable paragraphs or simple steps, and accessible for screen-reader listeners. Do not use markdown code blocks or emojis.`;

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });

    const reply = response.text?.trim();
    if (!reply) {
      res.status(502).json({ error: 'No guidance text was returned. Please try again.' });
      return;
    }

    res.json({ reply });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unable to generate support response.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/ai/safety-plan', async (req, res) => {
  try {
    const { situation, livingContext, hasDependents, language } = req.body ?? {};
    if (typeof situation !== 'string' || situation.trim().length < 3 || situation.length > 1500) {
      res.status(400).json({ error: 'Please describe your situation briefly (3 to 1500 characters).' });
      return;
    }

    const langCode = getSafeLanguage(language);
    const langLabel = LANGUAGE_NAMES[langCode];
    const safeLiving = typeof livingContext === 'string' ? livingContext.slice(0, 200) : 'Not specified';
    const dependentsNote = Boolean(hasDependents) ? 'Yes, has children or dependents to protect.' : 'No dependents specified.';

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Situation: ${situation.trim()}\nLiving context: ${safeLiving}\nDependents: ${dependentsNote}`,
      config: {
        systemInstruction: `You are a trauma-informed GBV safety planning specialist. Generate a clear, practical, confidential safety plan strictly in ${langLabel}. Keep every point short, actionable, and calm. Do not include emojis.`,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            immediateSteps: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3 to 5 immediate physical safety actions.',
            },
            safeSpaceTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3 practical tips for safe shelter, exit routes, and trusted contacts.',
            },
            digitalSafetyTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3 practical tips for phone, passkey, and location privacy.',
            },
            medicalAndLegalRights: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3 clear reminders about confidential medical care, evidence preservation, and reporting choices.',
            },
            essentialsToPack: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '4 to 6 essential items or documents to prepare safely.',
            },
          },
          required: [
            'immediateSteps',
            'safeSpaceTips',
            'digitalSafetyTips',
            'medicalAndLegalRights',
            'essentialsToPack',
          ],
        },
      },
    });

    const raw = response.text?.trim();
    if (!raw) {
      res.status(502).json({ error: 'Unable to generate safety plan right now.' });
      return;
    }

    const parsed = JSON.parse(raw);
    res.json({ plan: parsed });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unable to generate safety plan.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/ai/help-draft-report', async (req, res) => {
  try {
    const { notes, category, language } = req.body ?? {};
    if (typeof notes !== 'string' || notes.trim().length < 5 || notes.length > 3000) {
      res.status(400).json({ error: 'Please share brief notes (at least 5 characters) to organize.' });
      return;
    }

    const langCode = getSafeLanguage(language);
    const langLabel = LANGUAGE_NAMES[langCode];
    const safeCategory = typeof category === 'string' ? category.slice(0, 40) : 'incident';

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Category: ${safeCategory}\nSurvivor notes: ${notes.trim()}`,
      config: {
        systemInstruction: `Help the survivor organize their own notes into a clear, factual, respectful incident description for Police or Health Center responders, written in ${langLabel}. Preserve only the facts the survivor stated without inventing details. Keep it under 220 words and plain text only (no markdown headings or emojis).`,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });

    const draft = response.text?.trim();
    if (!draft) {
      res.status(502).json({ error: 'Unable to organize draft right now.' });
      return;
    }

    res.json({ draft });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unable to assist with report draft.';
    res.status(500).json({ error: message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
