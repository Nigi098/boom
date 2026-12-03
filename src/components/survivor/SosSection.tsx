import React, { useState } from 'react';
import { doc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import {
  CheckCircle2,
  MapPin,
  MapPinOff,
  PhoneCall,
  ShieldAlert,
  Stethoscope,
  Volume2,
  XCircle,
} from 'lucide-react';
import { GpsLocation, Language, SosAlert, UserAccount } from '../../types';
import { TranslationSet } from '../../i18n/translations';
import { db, generateSafeId, handleFirestoreError, OperationType } from '../../lib/firebase';
import { speakText } from '../../lib/accessibility';

interface SosSectionProps {
  t: TranslationSet;
  language: Language;
  userAccount: UserAccount;
  activeAlerts: SosAlert[];
  gpsLocation: GpsLocation | null;
  locationPermission: 'idle' | 'granted' | 'denied';
  onRequestLocation: () => void;
  onStopLocation: () => void;
}

export const SosSection: React.FC<SosSectionProps> = ({
  t,
  language,
  userAccount,
  activeAlerts,
  gpsLocation,
  locationPermission,
  onRequestLocation,
  onStopLocation,
}) => {
  const [notifyPolice, setNotifyPolice] = useState(true);
  const [notifyHealthCenter, setNotifyHealthCenter] = useState(true);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const latestActive = activeAlerts.find(
    (a) => a.status === 'active' || a.status === 'acknowledged' || a.status === 'responding'
  );

  const handleSendSos = async () => {
    if (!notifyPolice && !notifyHealthCenter) {
      setErrorMsg('Please select at least Police or Health Center to notify.');
      return;
    }
    setErrorMsg('');
    setSending(true);
    const alertId = generateSafeId('sos');
    try {
      const payload: Record<string, unknown> = {
        alertId,
        survivorId: userAccount.uid,
        survivorAlias: userAccount.displayAlias || 'Anonymous',
        notifyPolice,
        notifyHealthCenter,
        hasLocation: Boolean(gpsLocation),
        status: 'active',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (gpsLocation) {
        payload.latitude = gpsLocation.latitude;
        payload.longitude = gpsLocation.longitude;
        payload.locationAccuracy = Math.round(gpsLocation.accuracy);
      }

      try {
        await setDoc(doc(db, 'sos_alerts', alertId), payload);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `sos_alerts/${alertId}`);
      }
      speakText(t.sosActiveTitle, language);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to send SOS.');
    } finally {
      setSending(false);
    }
  };

  const handleCancelSos = async (alert: SosAlert) => {
    try {
      await updateDoc(doc(db, 'sos_alerts', alert.alertId), {
        status: 'cancelled',
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `sos_alerts/${alert.alertId}`);
    }
  };

  const handleSyncLocationToAlert = async (alert: SosAlert) => {
    if (!gpsLocation) return;
    try {
      await updateDoc(doc(db, 'sos_alerts', alert.alertId), {
        hasLocation: true,
        latitude: gpsLocation.latitude,
        longitude: gpsLocation.longitude,
        locationAccuracy: Math.round(gpsLocation.accuracy),
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `sos_alerts/${alert.alertId}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Guided Learning Tip */}
      <div className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-semibold text-[#fca5a5]">{t.learnBannerTitle}</div>
          <p className="text-sm text-[#d4d4d8] leading-relaxed">{t.sosGuideTip}</p>
        </div>
        <button
          type="button"
          onClick={() => speakText(`${t.sosTitle}. ${t.sosGuideTip}`, language)}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-[#1c1c21] border border-[#27272e] text-xs font-medium text-[#f4f4f5] flex items-center gap-2 shrink-0 hover:bg-[#27272e] transition-colors"
        >
          <Volume2 className="w-4 h-4 text-[#fca5a5]" aria-hidden="true" />
          <span>{t.readAloudBtn}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Primary SOS Dispatch Card */}
        <div className="lg:col-span-7 hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-6 space-y-6">
          <h2 className="text-2xl font-bold text-[#f4f4f5]">{t.sosTitle}</h2>

          {/* Agency toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              role="switch"
              aria-checked={notifyPolice}
              onClick={() => setNotifyPolice((v) => !v)}
              className={`min-h-[52px] px-4 py-3 rounded-xl border flex items-center justify-between gap-3 transition-colors ${
                notifyPolice
                  ? 'bg-[#1c1c21] border-[#fca5a5] text-[#f4f4f5]'
                  : 'bg-[#0b0b0d] border-[#27272e] text-[#a1a1aa]'
              }`}
            >
              <span className="flex items-center gap-2.5 text-sm font-medium">
                <ShieldAlert className="w-4 h-4 text-[#fca5a5]" aria-hidden="true" />
                <span>{t.sosNotifyPolice}</span>
              </span>
              <CheckCircle2
                className={`w-5 h-5 ${notifyPolice ? 'text-[#fca5a5]' : 'text-[#3f3f46]'}`}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={notifyHealthCenter}
              onClick={() => setNotifyHealthCenter((v) => !v)}
              className={`min-h-[52px] px-4 py-3 rounded-xl border flex items-center justify-between gap-3 transition-colors ${
                notifyHealthCenter
                  ? 'bg-[#1c1c21] border-[#fca5a5] text-[#f4f4f5]'
                  : 'bg-[#0b0b0d] border-[#27272e] text-[#a1a1aa]'
              }`}
            >
              <span className="flex items-center gap-2.5 text-sm font-medium">
                <Stethoscope className="w-4 h-4 text-[#fca5a5]" aria-hidden="true" />
                <span>{t.sosNotifyHealth}</span>
              </span>
              <CheckCircle2
                className={`w-5 h-5 ${notifyHealthCenter ? 'text-[#fca5a5]' : 'text-[#3f3f46]'}`}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Permission-based Location Panel */}
          <div className="p-4 rounded-xl bg-[#0b0b0d] border border-[#27272e] space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-medium text-[#f4f4f5]">
                <MapPin className="w-4 h-4 text-[#fca5a5]" aria-hidden="true" />
                <span>{t.locationPermissionTitle}</span>
              </div>
              {gpsLocation ? (
                <button
                  type="button"
                  onClick={onStopLocation}
                  className="min-h-[40px] px-3 py-1.5 rounded-lg bg-[#27272e] text-xs font-medium text-[#f4f4f5] flex items-center gap-1.5 hover:bg-[#3f3f46]"
                >
                  <MapPinOff className="w-3.5 h-3.5 text-[#fca5a5]" aria-hidden="true" />
                  <span>{t.locationStopBtn}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onRequestLocation}
                  className="min-h-[40px] px-3 py-1.5 rounded-lg bg-[#fca5a5] text-[#09090b] text-xs font-semibold flex items-center gap-1.5 hover:bg-[#f87171]"
                >
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.locationShareBtn}</span>
                </button>
              )}
            </div>

            {gpsLocation ? (
              <div className="text-xs space-y-1">
                <p className="text-[#fca5a5]">{t.locationGrantedText}</p>
                <p className="font-mono-tabular text-[#d4d4d8]">
                  {gpsLocation.latitude.toFixed(5)}, {gpsLocation.longitude.toFixed(5)} · ±
                  {Math.round(gpsLocation.accuracy)}m
                </p>
              </div>
            ) : locationPermission === 'denied' ? (
              <p className="text-xs text-[#fca5a5]">{t.locationDeniedText}</p>
            ) : (
              <p className="text-xs text-[#a1a1aa]">{t.locationNotSharedText}</p>
            )}
          </div>

          {errorMsg && (
            <p role="alert" className="text-sm text-[#fca5a5]">
              {errorMsg}
            </p>
          )}

          {latestActive ? (
            <div
              role="status"
              aria-live="assertive"
              className="p-5 rounded-xl bg-[#1c1c21] border border-[#fca5a5] space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-base font-bold text-[#fca5a5]">{t.sosActiveTitle}</span>
                <span className="text-xs font-semibold text-[#f4f4f5]">
                  {latestActive.status.toUpperCase()}
                </span>
              </div>

              {latestActive.responderMessage && (
                <p className="text-sm text-[#f4f4f5] bg-[#0b0b0d] border border-[#27272e] rounded-lg p-3">
                  {latestActive.acknowledgedAgency ? `${latestActive.acknowledgedAgency}: ` : ''}
                  {latestActive.responderMessage}
                </p>
              )}

              <div className="flex flex-wrap gap-3">
                {gpsLocation && !latestActive.hasLocation && (
                  <button
                    type="button"
                    onClick={() => handleSyncLocationToAlert(latestActive)}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-[#fca5a5] text-[#09090b] text-xs font-semibold"
                  >
                    {t.locationShareBtn}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleCancelSos(latestActive)}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#27272e] text-[#f4f4f5] text-xs font-medium flex items-center gap-2 hover:bg-[#3f3f46]"
                >
                  <XCircle className="w-4 h-4 text-[#fca5a5]" aria-hidden="true" />
                  <span>{t.sosCancelBtn}</span>
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              disabled={sending}
              onClick={handleSendSos}
              className="w-full min-h-[60px] px-6 py-4 rounded-2xl bg-[#fca5a5] text-[#09090b] font-bold text-base flex items-center justify-center gap-3 hover:bg-[#f87171] disabled:opacity-60 transition-colors"
            >
              <ShieldAlert className="w-6 h-6 shrink-0" aria-hidden="true" />
              <span>{sending ? t.sosSendingBtn : t.sosPrimaryBtn}</span>
            </button>
          )}
        </div>

        {/* Direct Hotlines & Immediate Steps */}
        <div className="lg:col-span-5 space-y-4">
          <div className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-[#fca5a5]">
              <PhoneCall className="w-5 h-5" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-[#f4f4f5]">{t.hotlinesTitle}</h3>
            </div>
            <div className="space-y-3">
              <a
                href="tel:991"
                className="min-h-[48px] px-4 py-3 rounded-xl bg-[#0b0b0d] border border-[#27272e] flex items-center justify-between text-sm font-medium text-[#f4f4f5] hover:border-[#fca5a5]"
              >
                <span>{t.hotlinePolice}</span>
                <PhoneCall className="w-4 h-4 text-[#fca5a5]" aria-hidden="true" />
              </a>
              <a
                href="tel:907"
                className="min-h-[48px] px-4 py-3 rounded-xl bg-[#0b0b0d] border border-[#27272e] flex items-center justify-between text-sm font-medium text-[#f4f4f5] hover:border-[#fca5a5]"
              >
                <span>{t.hotlineAmbulance}</span>
                <PhoneCall className="w-4 h-4 text-[#fca5a5]" aria-hidden="true" />
              </a>
              <a
                href="tel:7711"
                className="min-h-[48px] px-4 py-3 rounded-xl bg-[#0b0b0d] border border-[#27272e] flex items-center justify-between text-sm font-medium text-[#f4f4f5] hover:border-[#fca5a5]"
              >
                <span>{t.hotlineShelter}</span>
                <PhoneCall className="w-4 h-4 text-[#fca5a5]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
