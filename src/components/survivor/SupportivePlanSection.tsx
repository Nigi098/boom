import React, { useEffect, useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { Check, ClipboardList, Plus, Save, Sparkles, Volume2 } from 'lucide-react';
import { Language, SafetyPlan, UserAccount } from '../../types';
import { TranslationSet } from '../../i18n/translations';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { speakText } from '../../lib/accessibility';

interface SupportivePlanSectionProps {
  t: TranslationSet;
  language: Language;
  userAccount: UserAccount;
  existingPlan: SafetyPlan | null;
}

const DEFAULT_ESSENTIALS = [
  'National ID / Passport copies',
  'Emergency cash & phone charger',
  'Spare house or family keys',
  'Important medical prescriptions',
];

export const SupportivePlanSection: React.FC<SupportivePlanSectionProps> = ({
  t,
  language,
  userAccount,
  existingPlan,
}) => {
  const [safePlace, setSafePlace] = useState(existingPlan?.safePlace || '');
  const [trustedPerson, setTrustedPerson] = useState(existingPlan?.trustedPerson || '');
  const [codeWord, setCodeWord] = useState(existingPlan?.codeWord || '');
  const [checklist, setChecklist] = useState<string[]>(
    existingPlan?.essentialsChecklist?.length ? existingPlan.essentialsChecklist : DEFAULT_ESSENTIALS
  );
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [newItem, setNewItem] = useState('');
  const [aiGuidance, setAiGuidance] = useState(existingPlan?.aiGuidance || '');

  // AI generator fields
  const [situation, setSituation] = useState('');
  const [livingContext, setLivingContext] = useState('');
  const [hasDependents, setHasDependents] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (existingPlan) {
      setSafePlace(existingPlan.safePlace || '');
      setTrustedPerson(existingPlan.trustedPerson || '');
      setCodeWord(existingPlan.codeWord || '');
      if (existingPlan.essentialsChecklist?.length) {
        setChecklist(existingPlan.essentialsChecklist);
      }
      if (existingPlan.aiGuidance) {
        setAiGuidance(existingPlan.aiGuidance);
      }
    }
  }, [existingPlan]);

  const handleAddChecklistItem = () => {
    const trimmed = newItem.trim();
    if (!trimmed || checklist.length >= 20) return;
    setChecklist((prev) => [...prev, trimmed]);
    setNewItem('');
  };

  const handleSavePlan = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setSaving(true);
    setErrorMsg('');
    setFeedback('');
    const planId = 'primary_plan';
    try {
      const payload: Record<string, unknown> = {
        planId,
        uid: userAccount.uid,
        safePlace: safePlace.trim().slice(0, 300),
        trustedPerson: trustedPerson.trim().slice(0, 120),
        codeWord: codeWord.trim().slice(0, 60),
        essentialsChecklist: checklist.slice(0, 20),
        createdAt: existingPlan?.createdAt || serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (aiGuidance.trim()) {
        payload.aiGuidance = aiGuidance.trim().slice(0, 4000);
      }

      try {
        await setDoc(doc(db, 'users', userAccount.uid, 'safety_plans', planId), payload);
      } catch (err) {
        handleFirestoreError(
          err,
          OperationType.WRITE,
          `users/${userAccount.uid}/safety_plans/${planId}`
        );
      }
      setFeedback(t.savedNotice);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save safety plan.');
    } finally {
      setSaving(false);
    }
  };

  const handleGenerateAiPlan = async () => {
    if (situation.trim().length < 3) {
      setErrorMsg('Please briefly describe your situation first.');
      return;
    }
    setGenerating(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/ai/safety-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          situation,
          livingContext,
          hasDependents,
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not generate AI safety plan.');
      }

      const plan = data.plan;
      const formatted = [
        ...(plan.immediateSteps || []),
        ...(plan.safeSpaceTips || []),
        ...(plan.digitalSafetyTips || []),
        ...(plan.medicalAndLegalRights || []),
      ]
        .map((line: string, idx: number) => `${idx + 1}. ${line}`)
        .join('\n');

      setAiGuidance(formatted);
      if (Array.isArray(plan.essentialsToPack) && plan.essentialsToPack.length > 0) {
        setChecklist((prev) => {
          const merged = Array.from(new Set([...prev, ...plan.essentialsToPack]));
          return merged.slice(0, 20);
        });
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'AI plan generation failed.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-semibold text-[#fca5a5]">{t.learnBannerTitle}</div>
          <p className="text-sm text-[#d4d4d8] leading-relaxed">{t.planGuideTip}</p>
        </div>
        <button
          type="button"
          onClick={() => speakText(`${t.planTitle}. ${t.planGuideTip}`, language)}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-[#1c1c21] border border-[#27272e] text-xs font-medium text-[#f4f4f5] flex items-center gap-2 shrink-0 hover:bg-[#27272e]"
        >
          <Volume2 className="w-4 h-4 text-[#fca5a5]" aria-hidden="true" />
          <span>{t.readAloudBtn}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Personal Safety Plan Form */}
        <form
          onSubmit={handleSavePlan}
          className="lg:col-span-7 hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-6 space-y-5"
        >
          <div className="flex items-center gap-2.5">
            <ClipboardList className="w-5 h-5 text-[#fca5a5]" aria-hidden="true" />
            <h2 className="text-xl font-bold text-[#f4f4f5]">{t.planTitle}</h2>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#d4d4d8]">{t.safePlaceLabel}</span>
            <input
              type="text"
              maxLength={300}
              value={safePlace}
              onChange={(e) => setSafePlace(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-sm text-[#f4f4f5]"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#d4d4d8]">{t.trustedPersonLabel}</span>
              <input
                type="text"
                maxLength={120}
                value={trustedPerson}
                onChange={(e) => setTrustedPerson(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-sm text-[#f4f4f5]"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#d4d4d8]">{t.codeWordLabel}</span>
              <input
                type="text"
                maxLength={60}
                value={codeWord}
                onChange={(e) => setCodeWord(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-sm text-[#f4f4f5]"
              />
            </label>
          </div>

          <div className="space-y-3">
            <span className="block text-xs font-medium text-[#d4d4d8]">{t.essentialsTitle}</span>
            <div className="space-y-2">
              {checklist.map((item) => {
                const checked = Boolean(checkedItems[item]);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() =>
                      setCheckedItems((prev) => ({ ...prev, [item]: !prev[item] }))
                    }
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0b0b0d] border border-[#27272e] flex items-center justify-between gap-3 text-left text-sm"
                  >
                    <span className={checked ? 'line-through text-[#a1a1aa]' : 'text-[#f4f4f5]'}>
                      {item}
                    </span>
                    <span
                      className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 ${
                        checked
                          ? 'bg-[#fca5a5] border-[#fca5a5] text-[#09090b]'
                          : 'border-[#52525b] text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Add personal item..."
                value={newItem}
                onChange={(e) => setNewItem(e.target.value)}
                className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-sm text-[#f4f4f5]"
              />
              <button
                type="button"
                onClick={handleAddChecklistItem}
                aria-label="Add checklist item"
                className="min-h-[44px] min-w-[44px] px-3 rounded-xl bg-[#1c1c21] border border-[#27272e] text-[#fca5a5] flex items-center justify-center hover:bg-[#27272e]"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {errorMsg && (
            <p role="alert" className="text-sm text-[#fca5a5]">
              {errorMsg}
            </p>
          )}
          {feedback && (
            <p role="status" className="text-sm text-[#fca5a5]">
              {feedback}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#fca5a5] text-[#09090b] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#f87171] disabled:opacity-60"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>{saving ? '...' : t.savePlanBtn}</span>
          </button>
        </form>

        {/* AI Tailored Safety Plan */}
        <div className="lg:col-span-5 hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#fca5a5]" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-[#f4f4f5]">{t.aiPlanTitle}</h3>
            </div>
            {aiGuidance && (
              <button
                type="button"
                onClick={() => speakText(aiGuidance, language)}
                aria-label={t.readAloudBtn}
                className="min-h-[36px] px-2.5 rounded-lg bg-[#1c1c21] text-xs text-[#fca5a5] flex items-center gap-1"
              >
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.readAloudBtn}</span>
              </button>
            )}
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#d4d4d8]">{t.aiPlanSituationLabel}</span>
            <textarea
              rows={3}
              value={situation}
              onChange={(e) => setSituation(e.target.value)}
              className="w-full p-3 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-sm text-[#f4f4f5]"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#d4d4d8]">{t.aiPlanLivingLabel}</span>
            <input
              type="text"
              value={livingContext}
              onChange={(e) => setLivingContext(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-sm text-[#f4f4f5]"
            />
          </label>

          <label className="flex items-center gap-3 p-3 rounded-xl bg-[#0b0b0d] border border-[#27272e] cursor-pointer">
            <input
              type="checkbox"
              checked={hasDependents}
              onChange={(e) => setHasDependents(e.target.checked)}
              className="w-4 h-4 accent-[#fca5a5]"
            />
            <span className="text-xs text-[#d4d4d8]">{t.aiPlanDependentsLabel}</span>
          </label>

          <button
            type="button"
            disabled={generating}
            onClick={handleGenerateAiPlan}
            className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#1c1c21] border border-[#fca5a5] text-[#fca5a5] font-semibold text-sm hover:bg-[#27272e] disabled:opacity-60"
          >
            {generating ? '...' : t.generateAiPlanBtn}
          </button>

          {aiGuidance && (
            <div className="p-4 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-sm text-[#d4d4d8] whitespace-pre-line leading-relaxed">
              {aiGuidance}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
