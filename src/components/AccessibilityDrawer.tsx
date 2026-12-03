import React from 'react';
import { Accessibility, Check, Eye, Keyboard, Volume2, X } from 'lucide-react';
import { AccessibilitySettings, Language } from '../types';
import { TranslationSet } from '../i18n/translations';
import { speakText } from '../lib/accessibility';

interface AccessibilityDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AccessibilitySettings;
  onChange: (next: AccessibilitySettings) => void;
  t: TranslationSet;
  language: Language;
}

export const AccessibilityDrawer: React.FC<AccessibilityDrawerProps> = ({
  isOpen,
  onClose,
  settings,
  onChange,
  t,
  language,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="a11y-modal-title"
    >
      <div className="hc-surface w-full max-w-lg bg-[#141417] border border-[#27272e] rounded-2xl p-6 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#222228] flex items-center justify-center text-[#fca5a5]">
              <Accessibility className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="a11y-modal-title" className="text-lg font-semibold text-[#f4f4f5]">
                {t.a11yTitle}
              </h2>
              <p className="hc-muted text-sm text-[#a1a1aa]">{t.a11ySubtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeBtn}
            className="min-h-[44px] min-w-[44px] rounded-xl bg-[#222228] text-[#f4f4f5] flex items-center justify-center hover:bg-[#2e2e36] transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4">
          {/* High Contrast */}
          <button
            type="button"
            role="switch"
            aria-checked={settings.highContrast}
            onClick={() => onChange({ ...settings, highContrast: !settings.highContrast })}
            className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-[#27272e] bg-[#0b0b0d] flex items-center justify-between gap-3 text-left hover:border-[#fca5a5]/50 transition-colors"
          >
            <span className="flex items-center gap-3 text-sm font-medium text-[#f4f4f5]">
              <Eye className="w-5 h-5 text-[#fca5a5] shrink-0" aria-hidden="true" />
              <span>{t.a11yHighContrast}</span>
            </span>
            <span
              className={`w-6 h-6 rounded-md flex items-center justify-center border ${
                settings.highContrast
                  ? 'bg-[#fca5a5] border-[#fca5a5] text-[#09090b]'
                  : 'border-[#52525b] text-transparent'
              }`}
            >
              <Check className="w-4 h-4" aria-hidden="true" />
            </span>
          </button>

          {/* Text Size */}
          <div className="p-4 rounded-xl border border-[#27272e] bg-[#0b0b0d] space-y-3">
            <span className="block text-sm font-medium text-[#f4f4f5]">{t.a11yTextSize}</span>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'normal', label: t.a11yNormal },
                  { id: 'large', label: t.a11yLarge },
                  { id: 'xlarge', label: t.a11yExtraLarge },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChange({ ...settings, textScale: opt.id })}
                  className={`min-h-[44px] px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    settings.textScale === opt.id
                      ? 'bg-[#fca5a5] text-[#09090b]'
                      : 'bg-[#1c1c21] text-[#d4d4d8] hover:bg-[#27272e]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Voice Guidance */}
          <button
            type="button"
            role="switch"
            aria-checked={settings.voiceGuidance}
            onClick={() => {
              const next = !settings.voiceGuidance;
              onChange({ ...settings, voiceGuidance: next });
              if (next) {
                speakText(`${t.a11yVoiceGuidance}. ${t.a11yShortcutNote}`, language);
              }
            }}
            className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-[#27272e] bg-[#0b0b0d] flex items-center justify-between gap-3 text-left hover:border-[#fca5a5]/50 transition-colors"
          >
            <span className="flex items-center gap-3 text-sm font-medium text-[#f4f4f5]">
              <Volume2 className="w-5 h-5 text-[#fca5a5] shrink-0" aria-hidden="true" />
              <span>{t.a11yVoiceGuidance}</span>
            </span>
            <span
              className={`w-6 h-6 rounded-md flex items-center justify-center border ${
                settings.voiceGuidance
                  ? 'bg-[#fca5a5] border-[#fca5a5] text-[#09090b]'
                  : 'border-[#52525b] text-transparent'
              }`}
            >
              <Check className="w-4 h-4" aria-hidden="true" />
            </span>
          </button>

          {/* Reduced Motion */}
          <button
            type="button"
            role="switch"
            aria-checked={settings.reducedMotion}
            onClick={() => onChange({ ...settings, reducedMotion: !settings.reducedMotion })}
            className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-[#27272e] bg-[#0b0b0d] flex items-center justify-between gap-3 text-left hover:border-[#fca5a5]/50 transition-colors"
          >
            <span className="flex items-center gap-3 text-sm font-medium text-[#f4f4f5]">
              <Accessibility className="w-5 h-5 text-[#fca5a5] shrink-0" aria-hidden="true" />
              <span>{t.a11yReducedMotion}</span>
            </span>
            <span
              className={`w-6 h-6 rounded-md flex items-center justify-center border ${
                settings.reducedMotion
                  ? 'bg-[#fca5a5] border-[#fca5a5] text-[#09090b]'
                  : 'border-[#52525b] text-transparent'
              }`}
            >
              <Check className="w-4 h-4" aria-hidden="true" />
            </span>
          </button>

          {/* Keyboard Shortcut Note */}
          <div className="p-4 rounded-xl bg-[#0b0b0d] border border-[#27272e] flex items-start gap-3">
            <Keyboard className="w-5 h-5 text-[#fca5a5] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-[#d4d4d8] leading-relaxed">{t.a11yShortcutNote}</p>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#fca5a5] text-[#09090b] font-semibold text-sm hover:bg-[#f87171] transition-colors"
          >
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
