import React, { useEffect, useRef, useState } from 'react';
import { collection, doc, onSnapshot, query, where } from 'firebase/firestore';
import {
  Accessibility,
  ClipboardList,
  FileText,
  Globe,
  LogOut,
  MessageSquareHeart,
  Shield,
  ShieldAlert,
} from 'lucide-react';
import {
  GpsLocation,
  IncidentReport,
  Language,
  SafetyPlan,
  SosAlert,
  UserAccount,
} from '../types';
import { LANGUAGE_OPTIONS, TranslationSet } from '../i18n/translations';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { stopSpeaking } from '../lib/accessibility';
import { SosSection } from './survivor/SosSection';
import { ReportSection } from './survivor/ReportSection';
import { SupportivePlanSection } from './survivor/SupportivePlanSection';
import { AiCompanionSection } from './survivor/AiCompanionSection';

type SurvivorTab = 'sos' | 'report' | 'plan' | 'ai';

interface SurvivorWorkspaceProps {
  t: TranslationSet;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenAccessibility: () => void;
  userAccount: UserAccount;
  onQuickExit: () => void;
}

export const SurvivorWorkspace: React.FC<SurvivorWorkspaceProps> = ({
  t,
  language,
  onLanguageChange,
  onOpenAccessibility,
  userAccount,
  onQuickExit,
}) => {
  const [activeTab, setActiveTab] = useState<SurvivorTab>('sos');
  const [myReports, setMyReports] = useState<IncidentReport[]>([]);
  const [myAlerts, setMyAlerts] = useState<SosAlert[]>([]);
  const [safetyPlan, setSafetyPlan] = useState<SafetyPlan | null>(null);

  const [gpsLocation, setGpsLocation] = useState<GpsLocation | null>(null);
  const [locationPermission, setLocationPermission] = useState<'idle' | 'granted' | 'denied'>('idle');
  const watchIdRef = useRef<number | null>(null);

  useEffect(() => {
    const reportsQuery = query(
      collection(db, 'reports'),
      where('survivorId', '==', userAccount.uid)
    );
    const unsubReports = onSnapshot(
      reportsQuery,
      (snap) => {
        const list = snap.docs.map((d) => d.data() as IncidentReport);
        list.sort((a, b) => {
          const ta = (a.createdAt as { toMillis?: () => number })?.toMillis?.() ?? 0;
          const tb = (b.createdAt as { toMillis?: () => number })?.toMillis?.() ?? 0;
          return tb - ta;
        });
        setMyReports(list);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'reports')
    );

    const alertsQuery = query(
      collection(db, 'sos_alerts'),
      where('survivorId', '==', userAccount.uid)
    );
    const unsubAlerts = onSnapshot(
      alertsQuery,
      (snap) => {
        const list = snap.docs.map((d) => d.data() as SosAlert);
        list.sort((a, b) => {
          const ta = (a.createdAt as { toMillis?: () => number })?.toMillis?.() ?? 0;
          const tb = (b.createdAt as { toMillis?: () => number })?.toMillis?.() ?? 0;
          return tb - ta;
        });
        setMyAlerts(list);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'sos_alerts')
    );

    const planRef = doc(db, 'users', userAccount.uid, 'safety_plans', 'primary_plan');
    const unsubPlan = onSnapshot(
      planRef,
      (snap) => {
        setSafetyPlan(snap.exists() ? (snap.data() as SafetyPlan) : null);
      },
      (err) =>
        handleFirestoreError(
          err,
          OperationType.GET,
          `users/${userAccount.uid}/safety_plans/primary_plan`
        )
    );

    return () => {
      unsubReports();
      unsubAlerts();
      unsubPlan();
      if (watchIdRef.current !== null && navigator.geolocation) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, [userAccount.uid]);

  const handleRequestLocation = () => {
    if (!navigator.geolocation) {
      setLocationPermission('denied');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocationPermission('granted');
        setGpsLocation({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
          timestamp: pos.timestamp,
        });
        if (watchIdRef.current === null) {
          watchIdRef.current = navigator.geolocation.watchPosition(
            (nextPos) => {
              setGpsLocation({
                latitude: nextPos.coords.latitude,
                longitude: nextPos.coords.longitude,
                accuracy: nextPos.coords.accuracy,
                timestamp: nextPos.timestamp,
              });
            },
            () => {},
            { enableHighAccuracy: true, maximumAge: 15000 }
          );
        }
      },
      () => {
        setLocationPermission('denied');
      },
      { enableHighAccuracy: true, timeout: 15000 }
    );
  };

  const handleStopLocation = () => {
    if (watchIdRef.current !== null && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setGpsLocation(null);
    setLocationPermission('idle');
  };

  const handleSafeExit = () => {
    handleStopLocation();
    stopSpeaking();
    onQuickExit();
  };

  const navItems: { id: SurvivorTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'sos', label: t.navSos, icon: ShieldAlert },
    { id: 'report', label: t.navReport, icon: FileText },
    { id: 'plan', label: t.navPlan, icon: ClipboardList },
    { id: 'ai', label: t.navAi, icon: MessageSquareHeart },
  ];

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex flex-col pb-20 lg:pb-0">
      {/* Top Bar with Prominent Quick Exit */}
      <header className="sticky top-0 z-30 bg-[#09090b]/95 backdrop-blur-md border-b border-[#27272e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <Shield className="w-5 h-5 text-[#fca5a5]" aria-hidden="true" />
            <span className="text-base sm:text-lg font-bold text-[#f4f4f5]">
              {userAccount.displayAlias}
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`py-1.5 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  activeTab === item.id
                    ? 'text-[#fca5a5] border-[#fca5a5]'
                    : 'text-[#a1a1aa] border-transparent hover:text-[#f4f4f5]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={handleSafeExit}
            title={t.quickExitHint}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#fca5a5] text-[#09090b] font-bold text-sm flex items-center gap-2 hover:bg-[#f87171] transition-colors whitespace-nowrap shrink-0"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>{t.quickExit}</span>
          </button>
        </div>
      </header>

      {/* Utility Toolbar: Language + Accessibility */}
      <div className="border-b border-[#1c1c21] bg-[#111114]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto">
            <Globe className="w-4 h-4 text-[#fca5a5] shrink-0" aria-hidden="true" />
            <div className="flex items-center gap-1" role="group" aria-label={t.languageLabel}>
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onLanguageChange(opt.code)}
                  className={`min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 ${
                    language === opt.code
                      ? 'bg-[#fca5a5] text-[#09090b] font-semibold'
                      : 'text-[#a1a1aa] hover:text-[#f4f4f5]'
                  }`}
                >
                  {opt.nativeName}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenAccessibility}
            className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#1c1c21] text-xs font-medium text-[#d4d4d8] flex items-center gap-1.5 hover:bg-[#27272e] whitespace-nowrap shrink-0"
          >
            <Accessibility className="w-4 h-4 text-[#fca5a5]" aria-hidden="true" />
            <span>{t.accessibilityBtn}</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'sos' && (
          <SosSection
            t={t}
            language={language}
            userAccount={userAccount}
            activeAlerts={myAlerts}
            gpsLocation={gpsLocation}
            locationPermission={locationPermission}
            onRequestLocation={handleRequestLocation}
            onStopLocation={handleStopLocation}
          />
        )}
        {activeTab === 'report' && (
          <ReportSection
            t={t}
            language={language}
            userAccount={userAccount}
            myReports={myReports}
            gpsLocation={gpsLocation}
            onRequestLocation={handleRequestLocation}
            onStopLocation={handleStopLocation}
          />
        )}
        {activeTab === 'plan' && (
          <SupportivePlanSection
            t={t}
            language={language}
            userAccount={userAccount}
            existingPlan={safetyPlan}
          />
        )}
        {activeTab === 'ai' && <AiCompanionSection t={t} language={language} />}
      </main>

      {/* Mobile & Tablet Thumb-Zone Bottom Navigation Bar (<= 15% height) */}
      <nav
        aria-label="Primary navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#09090b]/95 backdrop-blur-md border-t border-[#27272e] grid grid-cols-4 h-16"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                active ? 'text-[#fca5a5]' : 'text-[#a1a1aa]'
              }`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span className="truncate max-w-[76px]">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
