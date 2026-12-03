import React, { useState } from 'react';
import { Mic, MicOff, Send, ShieldCheck, Volume2 } from 'lucide-react';
import { Language } from '../../types';
import { TranslationSet } from '../../i18n/translations';
import {
  isSpeechRecognitionSupported,
  speakText,
  startDictation,
} from '../../lib/accessibility';

interface AiCompanionSectionProps {
  t: TranslationSet;
  language: Language;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

export const AiCompanionSection: React.FC<AiCompanionSectionProps> = ({ t, language }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const sendMessage = async (textToSend: string) => {
    const clean = textToSend.trim();
    if (!clean || loading) return;

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      text: clean,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/ai/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: clean,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not reach AI support service.');
      }

      const aiMsg: ChatMessage = {
        id: `a_${Date.now()}`,
        role: 'assistant',
        text: data.reply,
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to send message.');
    } finally {
      setLoading(false);
    }
  };

  const handleDictate = () => {
    if (listening) return;
    setListening(true);
    startDictation(
      language,
      (transcript) => setInput((prev) => (prev ? `${prev} ${transcript}` : transcript)),
      () => setListening(false),
      (msg) => setErrorMsg(msg)
    );
  };

  const starters = [t.aiStarter1, t.aiStarter2, t.aiStarter3, t.aiStarter4];

  return (
    <div className="space-y-6">
      <div className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-semibold text-[#fca5a5]">{t.learnBannerTitle}</div>
          <p className="text-sm text-[#d4d4d8] leading-relaxed">{t.aiGuideTip}</p>
        </div>
        <button
          type="button"
          onClick={() => speakText(`${t.aiTitle}. ${t.aiGuideTip}`, language)}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-[#1c1c21] border border-[#27272e] text-xs font-medium text-[#f4f4f5] flex items-center gap-2 shrink-0 hover:bg-[#27272e]"
        >
          <Volume2 className="w-4 h-4 text-[#fca5a5]" aria-hidden="true" />
          <span>{t.readAloudBtn}</span>
        </button>
      </div>

      <div className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-5 h-5 text-[#fca5a5]" aria-hidden="true" />
          <h2 className="text-xl font-bold text-[#f4f4f5]">{t.aiTitle}</h2>
        </div>

        {/* Starter Questions */}
        {messages.length === 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {starters.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => sendMessage(s)}
                className="min-h-[52px] p-3.5 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-left text-xs sm:text-sm text-[#d4d4d8] hover:border-[#fca5a5] transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Messages */}
        {messages.length > 0 && (
          <div className="space-y-4 max-h-[440px] overflow-y-auto pr-1" aria-live="polite">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`p-4 rounded-2xl border ${
                  m.role === 'user'
                    ? 'bg-[#1c1c21] border-[#3f3f46] ml-6 sm:ml-16'
                    : 'bg-[#0b0b0d] border-[#27272e] mr-6 sm:mr-16'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-semibold text-[#fca5a5]">
                    {m.role === 'user' ? 'You' : t.navAi}
                  </span>
                  {m.role === 'assistant' && (
                    <button
                      type="button"
                      onClick={() => speakText(m.text, language)}
                      aria-label={t.readAloudBtn}
                      className="min-h-[32px] px-2 rounded-lg text-xs text-[#a1a1aa] hover:text-[#fca5a5] flex items-center gap-1"
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.readAloudBtn}</span>
                    </button>
                  )}
                </div>
                <p className="text-sm text-[#f4f4f5] whitespace-pre-line leading-relaxed">{m.text}</p>
              </div>
            ))}
            {loading && (
              <div className="p-4 rounded-2xl bg-[#0b0b0d] border border-[#27272e] text-xs text-[#a1a1aa]">
                ...
              </div>
            )}
          </div>
        )}

        {errorMsg && (
          <p role="alert" className="text-sm text-[#fca5a5]">
            {errorMsg}
          </p>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex flex-wrap sm:flex-nowrap items-center gap-2"
        >
          <input
            type="text"
            value={input}
            maxLength={2000}
            placeholder={t.aiInputPlaceholder}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 min-w-[200px] min-h-[48px] px-4 py-2.5 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-sm text-[#f4f4f5]"
          />
          {isSpeechRecognitionSupported() && (
            <button
              type="button"
              onClick={handleDictate}
              aria-label={t.dictateBtn}
              className="min-h-[48px] min-w-[48px] px-3 rounded-xl bg-[#1c1c21] border border-[#27272e] text-[#fca5a5] flex items-center justify-center hover:bg-[#27272e]"
            >
              {listening ? <MicOff className="w-5 h-5" aria-hidden="true" /> : <Mic className="w-5 h-5" aria-hidden="true" />}
            </button>
          )}
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#fca5a5] text-[#09090b] font-semibold text-sm flex items-center gap-2 hover:bg-[#f87171] disabled:opacity-60"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>{t.aiSendBtn}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
