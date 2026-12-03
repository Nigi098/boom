import React, { useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  FileText,
  MapPin,
  MapPinOff,
  Mic,
  MicOff,
  Send,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  GpsLocation,
  IncidentCategory,
  IncidentReport,
  IncidentUrgency,
  Language,
  UserAccount,
} from '../../types';
import { TranslationSet } from '../../i18n/translations';
import { db, generateSafeId, handleFirestoreError, OperationType } from '../../lib/firebase';
import {
  isSpeechRecognitionSupported,
  speakText,
  startDictation,
} from '../../lib/accessibility';

interface ReportSectionProps {
  t: TranslationSet;
  language: Language;
  userAccount: UserAccount;
  myReports: IncidentReport[];
  gpsLocation: GpsLocation | null;
  onRequestLocation: () => void;
  onStopLocation: () => void;
}

export const ReportSection: React.FC<ReportSectionProps> = ({
  t,
  language,
  userAccount,
  myReports,
  gpsLocation,
  onRequestLocation,
  onStopLocation,
}) => {
  const [category, setCategory] = useState<IncidentCategory>('physical');
  const [urgency, setUrgency] = useState<IncidentUrgency>('immediate');
  const [routeTarget, setRouteTarget] = useState<'police' | 'health_center' | 'both' | 'private'>('both');
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [description, setDescription] = useState('');
  const [locationNote, setLocationNote] = useState('');
  const [listening, setListening] = useState(false);
  const [aiOrganizing, setAiOrganizing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleDictate = () => {
    if (listening) return;
    setListening(true);
    setErrorMsg('');
    startDictation(
      language,
      (transcript) => {
        setDescription((prev) => (prev ? `${prev} ${transcript}` : transcript));
      },
      () => setListening(false),
      (msg) => setErrorMsg(msg)
    );
  };

  const handleOrganizeWithAi = async () => {
    if (description.trim().length < 5) {
      setErrorMsg('Please write or dictate a few brief words first.');
      return;
    }
    setAiOrganizing(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/ai/help-draft-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          notes: description,
          category,
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not organize draft.');
      }
      if (typeof data.draft === 'string' && data.draft.trim()) {
        setDescription(data.draft.trim());
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to organize notes.');
    } finally {
      setAiOrganizing(false);
    }
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (description.trim().length < 5) {
      setErrorMsg('Please enter at least 5 characters describing the incident.');
      return;
    }
    setErrorMsg('');
    setFeedback('');
    setSubmitting(true);

    const reportId = generateSafeId('rpt');
    const notifyPolice = routeTarget === 'police' || routeTarget === 'both';
    const notifyHealthCenter = routeTarget === 'health_center' || routeTarget === 'both';

    try {
      const payload: Record<string, unknown> = {
        reportId,
        survivorId: userAccount.uid,
        survivorAlias: isAnonymous ? 'Anonymous' : userAccount.displayAlias || 'Survivor',
        isAnonymous,
        category,
        urgency,
        notifyPolice,
        notifyHealthCenter,
        description: description.trim().slice(0, 4000),
        hasLocation: Boolean(gpsLocation),
        status: 'submitted',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      if (gpsLocation) {
        payload.latitude = gpsLocation.latitude;
        payload.longitude = gpsLocation.longitude;
        payload.locationAccuracy = Math.round(gpsLocation.accuracy);
      }
      if (locationNote.trim()) {
        payload.locationNote = locationNote.trim().slice(0, 200);
      }

      try {
        await setDoc(doc(db, 'reports', reportId), payload);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `reports/${reportId}`);
      }

      setDescription('');
      setLocationNote('');
      setFeedback(t.statusSubmitted);
      speakText(t.statusSubmitted, language);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not submit report.');
    } finally {
      setSubmitting(false);
    }
  };

  const statusLabel = (s: IncidentReport['status']) => {
    if (s === 'acknowledged') return t.statusAcknowledged;
    if (s === 'responding') return t.statusResponding;
    if (s === 'resolved') return t.statusResolved;
    return t.statusSubmitted;
  };

  return (
    <div className="space-y-6">
      {/* Guided Learning Tip */}
      <div className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-semibold text-[#fca5a5]">{t.learnBannerTitle}</div>
          <p className="text-sm text-[#d4d4d8] leading-relaxed">{t.reportGuideTip}</p>
        </div>
        <button
          type="button"
          onClick={() => speakText(`${t.reportTitle}. ${t.reportGuideTip}`, language)}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-[#1c1c21] border border-[#27272e] text-xs font-medium text-[#f4f4f5] flex items-center gap-2 shrink-0 hover:bg-[#27272e]"
        >
          <Volume2 className="w-4 h-4 text-[#fca5a5]" aria-hidden="true" />
          <span>{t.readAloudBtn}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmitReport}
          className="lg:col-span-7 hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-6 space-y-5"
        >
          <h2 className="text-xl font-bold text-[#f4f4f5]">{t.reportTitle}</h2>

          {/* Category */}
          <div className="space-y-2">
            <span className="block text-xs font-medium text-[#d4d4d8]">{t.categoryLabel}</span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {(
                [
                  { id: 'physical', label: t.catPhysical },
                  { id: 'sexual', label: t.catSexual },
                  { id: 'emotional', label: t.catEmotional },
                  { id: 'economic', label: t.catEconomic },
                  { id: 'digital', label: t.catDigital },
                  { id: 'other', label: t.catOther },
                ] as const
              ).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(c.id)}
                  className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-medium border text-left transition-colors ${
                    category === c.id
                      ? 'bg-[#fca5a5] text-[#09090b] border-[#fca5a5] font-semibold'
                      : 'bg-[#0b0b0d] text-[#d4d4d8] border-[#27272e] hover:border-[#3f3f46]'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Urgency */}
          <div className="space-y-2">
            <span className="block text-xs font-medium text-[#d4d4d8]">{t.urgencyLabel}</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(
                [
                  { id: 'immediate', label: t.urgImmediate },
                  { id: 'urgent_medical', label: t.urgMedical },
                  { id: 'safe_documenting', label: t.urgDocumenting },
                ] as const
              ).map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => setUrgency(u.id)}
                  className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-medium border text-left transition-colors ${
                    urgency === u.id
                      ? 'bg-[#fca5a5] text-[#09090b] border-[#fca5a5] font-semibold'
                      : 'bg-[#0b0b0d] text-[#d4d4d8] border-[#27272e] hover:border-[#3f3f46]'
                  }`}
                >
                  {u.label}
                </button>
              ))}
            </div>
          </div>

          {/* Routing */}
          <div className="space-y-2">
            <span className="block text-xs font-medium text-[#d4d4d8]">{t.routeToLabel}</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(
                [
                  { id: 'both', label: t.routeBoth },
                  { id: 'police', label: t.routePolice },
                  { id: 'health_center', label: t.routeHealth },
                  { id: 'private', label: t.routePrivate },
                ] as const
              ).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRouteTarget(r.id)}
                  className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-medium border text-left transition-colors ${
                    routeTarget === r.id
                      ? 'bg-[#1c1c21] text-[#fca5a5] border-[#fca5a5] font-semibold'
                      : 'bg-[#0b0b0d] text-[#d4d4d8] border-[#27272e] hover:border-[#3f3f46]'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {/* Anonymous toggle */}
          <label className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0b0b0d] border border-[#27272e] cursor-pointer">
            <input
              type="checkbox"
              checked={isAnonymous}
              onChange={(e) => setIsAnonymous(e.target.checked)}
              className="w-4 h-4 accent-[#fca5a5]"
            />
            <span className="text-xs sm:text-sm text-[#f4f4f5]">{t.anonymousToggleLabel}</span>
          </label>

          {/* Description + Voice & AI */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="report-desc" className="text-xs font-medium text-[#d4d4d8]">
                {t.descriptionLabel}
              </label>
              <div className="flex items-center gap-2">
                {isSpeechRecognitionSupported() && (
                  <button
                    type="button"
                    onClick={handleDictate}
                    className="min-h-[36px] px-3 py-1 rounded-lg bg-[#1c1c21] border border-[#27272e] text-xs font-medium text-[#f4f4f5] flex items-center gap-1.5 hover:bg-[#27272e]"
                  >
                    {listening ? (
                      <MicOff className="w-3.5 h-3.5 text-[#fca5a5]" aria-hidden="true" />
                    ) : (
                      <Mic className="w-3.5 h-3.5 text-[#fca5a5]" aria-hidden="true" />
                    )}
                    <span>{listening ? t.listeningBtn : t.dictateBtn}</span>
                  </button>
                )}
                <button
                  type="button"
                  disabled={aiOrganizing}
                  onClick={handleOrganizeWithAi}
                  className="min-h-[36px] px-3 py-1 rounded-lg bg-[#1c1c21] border border-[#27272e] text-xs font-medium text-[#fca5a5] flex items-center gap-1.5 hover:bg-[#27272e] disabled:opacity-60"
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.organizeAiBtn}</span>
                </button>
              </div>
            </div>
            <textarea
              id="report-desc"
              rows={5}
              required
              minLength={5}
              maxLength={4000}
              placeholder={t.descriptionPlaceholder}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3.5 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-sm text-[#f4f4f5] leading-relaxed"
            />
          </div>

          {/* Location Attachment */}
          <div className="p-4 rounded-xl bg-[#0b0b0d] border border-[#27272e] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#d4d4d8] flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#fca5a5]" aria-hidden="true" />
                <span>{t.locationPermissionTitle}</span>
              </span>
              {gpsLocation ? (
                <button
                  type="button"
                  onClick={onStopLocation}
                  className="min-h-[36px] px-3 py-1 rounded-lg bg-[#27272e] text-xs text-[#f4f4f5] flex items-center gap-1.5"
                >
                  <MapPinOff className="w-3.5 h-3.5 text-[#fca5a5]" aria-hidden="true" />
                  <span>{t.locationStopBtn}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onRequestLocation}
                  className="min-h-[36px] px-3 py-1 rounded-lg bg-[#1c1c21] border border-[#fca5a5]/50 text-xs text-[#fca5a5]"
                >
                  {t.locationShareBtn}
                </button>
              )}
            </div>
            {gpsLocation && (
              <p className="text-xs font-mono-tabular text-[#fca5a5]">
                {gpsLocation.latitude.toFixed(5)}, {gpsLocation.longitude.toFixed(5)}
              </p>
            )}
            <input
              type="text"
              maxLength={200}
              placeholder="Optional landmark or safe address note..."
              value={locationNote}
              onChange={(e) => setLocationNote(e.target.value)}
              className="w-full min-h-[40px] px-3 py-1.5 rounded-lg bg-[#141417] border border-[#27272e] text-xs text-[#f4f4f5]"
            />
          </div>

          {errorMsg && (
            <p role="alert" className="text-sm text-[#fca5a5]">
              {errorMsg}
            </p>
          )}
          {feedback && (
            <p role="status" className="text-sm text-[#fca5a5] font-medium">
              {feedback}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#fca5a5] text-[#09090b] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#f87171] disabled:opacity-60 transition-colors"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>{submitting ? '...' : t.submitReportBtn}</span>
          </button>
        </form>

        {/* Submitted Reports List */}
        <div className="lg:col-span-5 hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#fca5a5]" aria-hidden="true" />
            <h3 className="text-lg font-semibold text-[#f4f4f5]">{t.myReportsTitle}</h3>
          </div>

          {myReports.length === 0 ? (
            <p className="text-sm text-[#a1a1aa] py-6">{t.noReportsYet}</p>
          ) : (
            <div className="space-y-3">
              {myReports.map((rpt) => (
                <div
                  key={rpt.reportId}
                  className="p-4 rounded-xl bg-[#0b0b0d] border border-[#27272e] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#fca5a5]">{statusLabel(rpt.status)}</span>
                    <span className="text-[#a1a1aa]">
                      {rpt.category} · {rpt.isAnonymous ? 'Anonymous' : rpt.survivorAlias}
                    </span>
                  </div>
                  <p className="text-sm text-[#d4d4d8] line-clamp-3">{rpt.description}</p>
                  {rpt.responderNote && (
                    <div className="p-2.5 rounded-lg bg-[#141417] border border-[#27272e] text-xs text-[#f4f4f5]">
                      {rpt.assignedAgency ? `${rpt.assignedAgency}: ` : ''}
                      {rpt.responderNote}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
