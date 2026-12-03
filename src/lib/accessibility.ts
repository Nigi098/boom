import { Language } from '../types';

const SPEECH_LANG_MAP: Record<Language, string> = {
  en: 'en-US',
  am: 'am-ET',
  om: 'om-ET',
  aa: 'aa-ET',
  ti: 'ti-ET',
};

export function speakText(text: string, lang: Language): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const targetLang = SPEECH_LANG_MAP[lang] || 'en-US';
    const voices = window.speechSynthesis.getVoices();
    const matched =
      voices.find((v) => v.lang.toLowerCase().startsWith(lang)) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('en'));
    utterance.lang = matched ? matched.lang : targetLang;
    if (matched) {
      utterance.voice = matched;
    }
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Graceful no-op if speech synthesis is blocked
  }
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const win = window as unknown as Record<string, unknown>;
  return Boolean(win.SpeechRecognition || win.webkitSpeechRecognition);
}

export function startDictation(
  lang: Language,
  onTranscript: (text: string) => void,
  onEnd: () => void,
  onError: (msg: string) => void
): () => void {
  const win = window as unknown as Record<string, new () => SpeechRecognitionInstance>;
  const Ctor = win.SpeechRecognition || win.webkitSpeechRecognition;
  if (!Ctor) {
    onError('Voice dictation is not supported in this browser.');
    onEnd();
    return () => {};
  }

  const recognition = new Ctor();
  recognition.lang = SPEECH_LANG_MAP[lang] || 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event) => {
    const transcript = event.results?.[0]?.[0]?.transcript;
    if (transcript) {
      onTranscript(transcript);
    }
  };

  recognition.onerror = (event) => {
    onError(event.error || 'Voice capture failed.');
  };

  recognition.onend = () => {
    onEnd();
  };

  try {
    recognition.start();
  } catch {
    onEnd();
  }

  return () => {
    try {
      recognition.stop();
    } catch {
      // ignore
    }
  };
}
