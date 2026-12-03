import React, { useMemo, useState } from 'react';
import {
  Accessibility,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Globe,
  HeartPulse,
  Moon,
  ShieldAlert,
  SlidersHorizontal,
  Volume2,
} from 'lucide-react';
import { Language } from '../types';
import { LANGUAGE_OPTIONS, TranslationSet } from '../i18n/translations';
import { speakText } from '../lib/accessibility';

interface CycleCoverPageProps {
  t: TranslationSet;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenAccessibility: () => void;
  onReportNow: () => void;
  onResponderAccess: () => void;
  voiceGuidance: boolean;
}

interface DailyLogEntry {
  flow: 'none' | 'light' | 'medium' | 'heavy';
  cramps: number;
  mood: string;
  water: number;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const CycleCoverPage: React.FC<CycleCoverPageProps> = ({
  t,
  language,
  onLanguageChange,
  onOpenAccessibility,
  onReportNow,
  onResponderAccess,
  voiceGuidance,
}) => {
  const today = useMemo(() => new Date(), []);
  const [viewMonth, setViewMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [lastPeriodStart, setLastPeriodStart] = useState(() => {
    const saved = localStorage.getItem('selam_cycle_start');
    if (saved) return saved;
    const d = new Date(today);
    d.setDate(Math.max(1, today.getDate() - 3));
    return d.toISOString().slice(0, 10);
  });
  const [cycleLength, setCycleLength] = useState<number>(() => {
    const saved = Number(localStorage.getItem('selam_cycle_len'));
    return saved >= 18 && saved <= 45 ? saved : 28;
  });
  const [periodLength, setPeriodLength] = useState<number>(() => {
    const saved = Number(localStorage.getItem('selam_period_len'));
    return saved >= 2 && saved <= 12 ? saved : 5;
  });

  const [selectedDayIso, setSelectedDayIso] = useState<string>(() => today.toISOString().slice(0, 10));
  const [logs, setLogs] = useState<Record<string, DailyLogEntry>>(() => {
    try {
      const raw = localStorage.getItem('selam_cycle_logs');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  const [savedFeedback, setSavedFeedback] = useState(false);

  const currentLog: DailyLogEntry = logs[selectedDayIso] || {
    flow: 'light',
    cramps: 2,
    mood: 'Calm',
    water: 5,
  };

  const updateCurrentLog = (patch: Partial<DailyLogEntry>) => {
    setLogs((prev) => ({
      ...prev,
      [selectedDayIso]: { ...currentLog, ...patch },
    }));
  };

  const handleSaveEntry = () => {
    localStorage.setItem('selam_cycle_logs', JSON.stringify(logs));
    localStorage.setItem('selam_cycle_start', lastPeriodStart);
    localStorage.setItem('selam_cycle_len', String(cycleLength));
    localStorage.setItem('selam_period_len', String(periodLength));
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2500);
    if (voiceGuidance) {
      speakText(t.savedNotice, language);
    }
  };

  const cycleMetrics = useMemo(() => {
    const start = new Date(`${lastPeriodStart}T00:00:00`);
    const diffMs = today.getTime() - start.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const currentCycleDay = ((diffDays % cycleLength) + cycleLength) % cycleLength + 1;
    const daysUntilNext = cycleLength - currentCycleDay + 1;

    let phase = t.cyclePhaseLuteal;
    if (currentCycleDay <= periodLength) {
      phase = t.cyclePhaseMenstrual;
    } else if (currentCycleDay < Math.max(periodLength + 1, cycleLength - 16)) {
      phase = t.cyclePhaseFollicular;
    } else if (currentCycleDay <= cycleLength - 12) {
      phase = t.cyclePhaseOvulation;
    }

    const ovulationDay = Math.max(periodLength + 2, cycleLength - 14);
    const fertileStart = Math.max(periodLength + 1, ovulationDay - 4);
    const fertileEnd = Math.min(cycleLength, ovulationDay + 1);

    return {
      currentCycleDay,
      daysUntilNext,
      phase,
      fertileRange: `Day ${fertileStart}–${fertileEnd}`,
      ovulationDay,
      fertileStart,
      fertileEnd,
    };
  }, [lastPeriodStart, cycleLength, periodLength, today, t]);

  const calendarDays = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDayIndex = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const startRef = new Date(`${lastPeriodStart}T00:00:00`);

    const cells: {
      dayNum: number | null;
      iso?: string;
      isPeriod?: boolean;
      isFertile?: boolean;
      isToday?: boolean;
    }[] = [];

    for (let i = 0; i < firstDayIndex; i++) {
      cells.push({ dayNum: null });
    }

    for (let d = 1; d <= totalDays; d++) {
      const cellDate = new Date(year, month, d);
      const iso = cellDate.toISOString().slice(0, 10);
      const diff = Math.floor((cellDate.getTime() - startRef.getTime()) / (1000 * 60 * 60 * 24));
      const dayInCycle = ((diff % cycleLength) + cycleLength) % cycleLength + 1;
      const isPeriod = dayInCycle <= periodLength;
      const isFertile =
        dayInCycle >= cycleMetrics.fertileStart && dayInCycle <= cycleMetrics.fertileEnd;
      const isToday = iso === today.toISOString().slice(0, 10);

      cells.push({ dayNum: d, iso, isPeriod, isFertile, isToday });
    }

    return cells;
  }, [viewMonth, lastPeriodStart, cycleLength, periodLength, cycleMetrics, today]);

  const monthTitle = viewMonth.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex flex-col">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-[#09090b]/95 backdrop-blur-md border-b border-[#27272e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#calendar-section"
            className="text-lg font-bold tracking-tight text-[#f4f4f5] whitespace-nowrap shrink-0 flex items-center gap-2"
          >
            <Moon className="w-5 h-5 text-[#fca5a5]" aria-hidden="true" />
            <span>{t.brandCover}</span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#a1a1aa]">
            <a
              href="#calendar-section"
              className="hover:text-[#f4f4f5] transition-colors whitespace-nowrap shrink-0"
            >
              {t.coverNavCalendar}
            </a>
            <a
              href="#daily-log-section"
              className="hover:text-[#f4f4f5] transition-colors whitespace-nowrap shrink-0"
            >
              {t.coverNavLog}
            </a>
            <a
              href="#insights-section"
              className="hover:text-[#f4f4f5] transition-colors whitespace-nowrap shrink-0"
            >
              {t.coverNavInsights}
            </a>
            <button
              type="button"
              onClick={onResponderAccess}
              className="hover:text-[#fca5a5] transition-colors whitespace-nowrap shrink-0"
            >
              {t.responderLoginBtn}
            </button>
          </nav>

          <button
            type="button"
            onClick={onReportNow}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-[#fca5a5] text-[#09090b] font-semibold text-sm flex items-center gap-2 hover:bg-[#f87171] transition-colors whitespace-nowrap shrink-0"
          >
            <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.reportNowBtn}</span>
          </button>
        </div>
      </header>

      {/* Secondary Utility Toolbar (Language + Accessibility + Mobile Responder Link) */}
      <div className="border-b border-[#1c1c21] bg-[#111114]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto">
            <Globe className="w-4 h-4 text-[#fca5a5] shrink-0" aria-hidden="true" />
            <span className="sr-only">{t.languageLabel}</span>
            <div className="flex items-center gap-1" role="group" aria-label={t.languageLabel}>
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onLanguageChange(opt.code)}
                  className={`min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    language === opt.code
                      ? 'bg-[#fca5a5] text-[#09090b] font-semibold'
                      : 'text-[#a1a1aa] hover:text-[#f4f4f5] hover:bg-[#1c1c21]'
                  }`}
                >
                  {opt.nativeName}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => speakText(`${t.coverTitle}. ${t.coverSubtitle}`, language)}
              aria-label={t.readAloudBtn}
              className="min-h-[40px] px-3 py-1.5 rounded-lg bg-[#1c1c21] text-[#d4d4d8] text-xs font-medium flex items-center gap-1.5 hover:bg-[#27272e] transition-colors whitespace-nowrap shrink-0"
            >
              <Volume2 className="w-4 h-4 text-[#fca5a5]" aria-hidden="true" />
              <span>{t.readAloudBtn}</span>
            </button>
            <button
              type="button"
              onClick={onOpenAccessibility}
              className="min-h-[40px] px-3 py-1.5 rounded-lg bg-[#1c1c21] text-[#d4d4d8] text-xs font-medium flex items-center gap-1.5 hover:bg-[#27272e] transition-colors whitespace-nowrap shrink-0"
            >
              <Accessibility className="w-4 h-4 text-[#fca5a5]" aria-hidden="true" />
              <span>{t.accessibilityBtn}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Hero Overview & 3-Metric Cycle Summary */}
        <section className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-medium text-[#fca5a5] tracking-wide">
                {cycleMetrics.phase}
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#f4f4f5]">
                {t.coverTitle}
              </h1>
              <p className="hc-muted text-sm sm:text-base text-[#a1a1aa] leading-relaxed">
                {t.coverSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onReportNow}
                className="min-h-[48px] px-6 py-3 rounded-xl bg-[#fca5a5] text-[#09090b] font-semibold text-sm flex items-center gap-2 hover:bg-[#f87171] transition-colors whitespace-nowrap"
              >
                <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                <span>{t.reportNowBtn}</span>
              </button>
              <button
                type="button"
                onClick={onResponderAccess}
                className="min-h-[48px] px-4 py-3 rounded-xl bg-[#1c1c21] border border-[#27272e] text-[#f4f4f5] font-medium text-sm hover:bg-[#27272e] transition-colors whitespace-nowrap md:hidden"
              >
                {t.responderLoginBtn}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-5 space-y-1">
              <span className="hc-muted text-xs text-[#a1a1aa]">{t.cycleDayLabel}</span>
              <div className="text-3xl font-bold font-mono-tabular text-[#fca5a5]">
                {cycleMetrics.currentCycleDay}
              </div>
              <span className="text-xs text-[#d4d4d8]">{cycleMetrics.phase}</span>
            </div>

            <div className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-5 space-y-1">
              <span className="hc-muted text-xs text-[#a1a1aa]">{t.nextPeriodLabel}</span>
              <div className="text-3xl font-bold font-mono-tabular text-[#f4f4f5]">
                {cycleMetrics.daysUntilNext} <span className="text-base font-normal text-[#a1a1aa]">{t.daysUnit}</span>
              </div>
              <span className="text-xs text-[#a1a1aa] font-mono-tabular">{lastPeriodStart}</span>
            </div>

            <div className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-5 space-y-1">
              <span className="hc-muted text-xs text-[#a1a1aa]">{t.fertileWindowLabel}</span>
              <div className="text-3xl font-bold font-mono-tabular text-[#f4f4f5]">
                {cycleMetrics.fertileRange}
              </div>
              <span className="text-xs text-[#a1a1aa]">{cycleLength} {t.daysUnit}</span>
            </div>
          </div>
        </section>

        {/* Calendar + Daily Wellness Log Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Menstrual Cycle Calendar */}
          <div
            id="calendar-section"
            className="lg:col-span-7 hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-5 sm:p-6 space-y-5"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Calendar className="w-5 h-5 text-[#fca5a5]" aria-hidden="true" />
                <h2 className="text-lg font-semibold text-[#f4f4f5]">{monthTitle}</h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous month"
                  onClick={() =>
                    setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1))
                  }
                  className="min-h-[40px] min-w-[40px] rounded-xl bg-[#1c1c21] text-[#f4f4f5] flex items-center justify-center hover:bg-[#27272e] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next month"
                  onClick={() =>
                    setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1))
                  }
                  className="min-h-[40px] min-w-[40px] rounded-xl bg-[#1c1c21] text-[#f4f4f5] flex items-center justify-center hover:bg-[#27272e] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1.5 text-center">
              {WEEKDAYS.map((wd) => (
                <div key={wd} className="py-1.5 text-xs font-medium text-[#a1a1aa]">
                  {wd}
                </div>
              ))}
              {calendarDays.map((cell, idx) =>
                cell.dayNum === null ? (
                  <div key={`empty-${idx}`} className="h-11" />
                ) : (
                  <button
                    key={cell.iso}
                    type="button"
                    onClick={() => cell.iso && setSelectedDayIso(cell.iso)}
                    aria-label={`${cell.iso}${cell.isPeriod ? ' period day' : ''}${
                      cell.isFertile ? ' fertile window' : ''
                    }`}
                    className={`h-11 rounded-xl font-mono-tabular text-sm font-medium flex flex-col items-center justify-center transition-colors border ${
                      selectedDayIso === cell.iso
                        ? 'border-[#fca5a5] ring-1 ring-[#fca5a5]'
                        : 'border-transparent'
                    } ${
                      cell.isPeriod
                        ? 'bg-[#fca5a5] text-[#09090b] font-bold'
                        : cell.isFertile
                        ? 'bg-[#27272e] text-[#fca5a5]'
                        : cell.isToday
                        ? 'bg-[#1c1c21] text-[#f4f4f5] border-[#52525b]'
                        : 'bg-[#0b0b0d] text-[#d4d4d8] hover:bg-[#1c1c21]'
                    }`}
                  >
                    <span>{cell.dayNum}</span>
                  </button>
                )
              )}
            </div>

            <div className="pt-2 border-t border-[#27272e] flex flex-wrap items-center gap-4 text-xs text-[#a1a1aa]">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-[#fca5a5] inline-block" aria-hidden="true" />
                <span>{t.cyclePhaseMenstrual}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-[#27272e] border border-[#fca5a5]/50 inline-block" aria-hidden="true" />
                <span>{t.fertileWindowLabel}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{selectedDayIso}</span>
            </div>
          </div>

          {/* Daily Wellness & Cycle Preferences */}
          <div id="daily-log-section" className="lg:col-span-5 space-y-6">
            <div className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <HeartPulse className="w-5 h-5 text-[#fca5a5]" aria-hidden="true" />
                  <h2 className="text-lg font-semibold text-[#f4f4f5]">{t.dailyWellnessTitle}</h2>
                </div>
                <span className="text-xs font-mono-tabular text-[#a1a1aa]">{selectedDayIso}</span>
              </div>

              {/* Flow */}
              <div className="space-y-2">
                <span className="text-xs font-medium text-[#d4d4d8]">{t.flowLabel}</span>
                <div className="grid grid-cols-4 gap-2">
                  {(
                    [
                      { id: 'none', label: t.flowNone },
                      { id: 'light', label: t.flowLight },
                      { id: 'medium', label: t.flowMedium },
                      { id: 'heavy', label: t.flowHeavy },
                    ] as const
                  ).map((flowOpt) => (
                    <button
                      key={flowOpt.id}
                      type="button"
                      onClick={() => updateCurrentLog({ flow: flowOpt.id })}
                      className={`min-h-[42px] px-2 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                        currentLog.flow === flowOpt.id
                          ? 'bg-[#fca5a5] text-[#09090b] font-semibold'
                          : 'bg-[#0b0b0d] border border-[#27272e] text-[#d4d4d8] hover:bg-[#1c1c21]'
                      }`}
                    >
                      {flowOpt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cramps & Hydration */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-2">
                  <span className="text-xs font-medium text-[#d4d4d8]">
                    {t.crampsLabel}: <span className="font-mono-tabular text-[#fca5a5]">{currentLog.cramps}/5</span>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={5}
                    value={currentLog.cramps}
                    onChange={(e) => updateCurrentLog({ cramps: Number(e.target.value) })}
                    className="w-full accent-[#fca5a5] h-2 bg-[#27272e] rounded-lg cursor-pointer"
                  />
                </label>

                <label className="block space-y-2">
                  <span className="text-xs font-medium text-[#d4d4d8] flex items-center gap-1.5">
                    <Droplets className="w-3.5 h-3.5 text-[#fca5a5]" aria-hidden="true" />
                    <span>
                      {t.hydrationLabel}: <span className="font-mono-tabular text-[#fca5a5]">{currentLog.water}</span>
                    </span>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={12}
                    value={currentLog.water}
                    onChange={(e) => updateCurrentLog({ water: Number(e.target.value) })}
                    className="w-full accent-[#fca5a5] h-2 bg-[#27272e] rounded-lg cursor-pointer"
                  />
                </label>
              </div>

              {/* Mood */}
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#d4d4d8]">{t.moodLabel}</span>
                <input
                  type="text"
                  value={currentLog.mood}
                  onChange={(e) => updateCurrentLog({ mood: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-sm text-[#f4f4f5]"
                />
              </label>

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleSaveEntry}
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-[#fca5a5] text-[#09090b] font-semibold text-sm hover:bg-[#f87171] transition-colors"
                >
                  {t.saveWellnessBtn}
                </button>
                {savedFeedback && (
                  <span role="status" className="text-xs font-medium text-[#fca5a5]">
                    {t.savedNotice}
                  </span>
                )}
              </div>
            </div>

            {/* Cycle Preferences */}
            <div className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#fca5a5]" aria-hidden="true" />
                <h2 className="text-base font-semibold text-[#f4f4f5]">{t.cycleSettingsTitle}</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs text-[#a1a1aa]">{t.lastStartLabel}</span>
                  <input
                    type="date"
                    value={lastPeriodStart}
                    onChange={(e) => setLastPeriodStart(e.target.value)}
                    className="w-full min-h-[40px] px-2.5 py-1.5 rounded-lg bg-[#0b0b0d] border border-[#27272e] text-xs font-mono-tabular text-[#f4f4f5]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#a1a1aa]">{t.cycleLengthLabel}</span>
                  <input
                    type="number"
                    min={18}
                    max={45}
                    value={cycleLength}
                    onChange={(e) => setCycleLength(Number(e.target.value) || 28)}
                    className="w-full min-h-[40px] px-2.5 py-1.5 rounded-lg bg-[#0b0b0d] border border-[#27272e] text-xs font-mono-tabular text-[#f4f4f5]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#a1a1aa]">{t.periodLengthLabel}</span>
                  <input
                    type="number"
                    min={2}
                    max={12}
                    value={periodLength}
                    onChange={(e) => setPeriodLength(Number(e.target.value) || 5)}
                    className="w-full min-h-[40px] px-2.5 py-1.5 rounded-lg bg-[#0b0b0d] border border-[#27272e] text-xs font-mono-tabular text-[#f4f4f5]"
                  />
                </label>
              </div>
            </div>
          </div>
        </section>

        {/* Insights & Discreet Help Section */}
        <section
          id="insights-section"
          className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-6 space-y-4"
        >
          <h2 className="text-lg font-semibold text-[#f4f4f5]">{t.quickHealthTipsTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-[#d4d4d8] leading-relaxed">
            <p className="p-4 rounded-xl bg-[#0b0b0d] border border-[#27272e]">{t.quickHealthTip1}</p>
            <p className="p-4 rounded-xl bg-[#0b0b0d] border border-[#27272e]">{t.quickHealthTip2}</p>
            <p className="p-4 rounded-xl bg-[#0b0b0d] border border-[#27272e]">{t.quickHealthTip3}</p>
          </div>
        </section>
      </main>
    </div>
  );
};
