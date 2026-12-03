import React, { useEffect, useState } from 'react';
import {
  collection,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  Accessibility,
  Building2,
  CheckCircle2,
  FileText,
  Globe,
  KeyRound,
  LogOut,
  MapPin,
  ShieldAlert,
  Stethoscope,
} from 'lucide-react';
import {
  IncidentReport,
  Language,
  ResponderCode,
  ResponderRequest,
  SosAlert,
  UserAccount,
} from '../types';
import { LANGUAGE_OPTIONS, TranslationSet } from '../i18n/translations';
import {
  ADMIN_EMAIL,
  db,
  generateSafeId,
  handleFirestoreError,
  OperationType,
  signOutAccount,
} from '../lib/firebase';

interface ResponderDashboardProps {
  t: TranslationSet;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenAccessibility: () => void;
  userAccount: UserAccount;
  userEmail: string | null;
  onQuickExit: () => void;
}

export const ResponderDashboard: React.FC<ResponderDashboardProps> = ({
  t,
  language,
  onLanguageChange,
  onOpenAccessibility,
  userAccount,
  userEmail,
  onQuickExit,
}) => {
  const isAdmin = userEmail === ADMIN_EMAIL;
  const [tab, setTab] = useState<'sos' | 'reports' | 'admin'>('sos');
  const [sosAlerts, setSosAlerts] = useState<SosAlert[]>([]);
  const [reports, setReports] = useState<IncidentReport[]>([]);
  const [requests, setRequests] = useState<ResponderRequest[]>([]);
  const [codes, setCodes] = useState<ResponderCode[]>([]);

  const [noteInputs, setNoteInputs] = useState<Record<string, string>>({});
  const [newCodeRole, setNewCodeRole] = useState<'police' | 'health_center'>('police');
  const [newCodeOrg, setNewCodeOrg] = useState('');
  const [newCodeRegion, setNewCodeRegion] = useState('');
  const [createdCodeValue, setCreatedCodeValue] = useState('');

  useEffect(() => {
    const sosQuery = isAdmin
      ? query(collection(db, 'sos_alerts'))
      : query(
          collection(db, 'sos_alerts'),
          where(
            userAccount.role === 'police' ? 'notifyPolice' : 'notifyHealthCenter',
            '==',
            true
          )
        );

    const unsubSos = onSnapshot(
      sosQuery,
      (snap) => {
        const list = snap.docs.map((d) => d.data() as SosAlert);
        list.sort((a, b) => {
          const ta = (a.createdAt as { toMillis?: () => number })?.toMillis?.() ?? 0;
          const tb = (b.createdAt as { toMillis?: () => number })?.toMillis?.() ?? 0;
          return tb - ta;
        });
        setSosAlerts(list);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'sos_alerts')
    );

    const rptQuery = isAdmin
      ? query(collection(db, 'reports'))
      : query(
          collection(db, 'reports'),
          where(
            userAccount.role === 'police' ? 'notifyPolice' : 'notifyHealthCenter',
            '==',
            true
          )
        );

    const unsubReports = onSnapshot(
      rptQuery,
      (snap) => {
        const list = snap.docs.map((d) => d.data() as IncidentReport);
        list.sort((a, b) => {
          const ta = (a.createdAt as { toMillis?: () => number })?.toMillis?.() ?? 0;
          const tb = (b.createdAt as { toMillis?: () => number })?.toMillis?.() ?? 0;
          return tb - ta;
        });
        setReports(list);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'reports')
    );

    let unsubReqs = () => {};
    let unsubCodes = () => {};

    if (isAdmin) {
      unsubReqs = onSnapshot(
        collection(db, 'responder_requests'),
        (snap) => {
          setRequests(snap.docs.map((d) => d.data() as ResponderRequest));
        },
        (err) => handleFirestoreError(err, OperationType.LIST, 'responder_requests')
      );
      unsubCodes = onSnapshot(
        collection(db, 'responder_codes'),
        (snap) => {
          setCodes(snap.docs.map((d) => d.data() as ResponderCode));
        },
        (err) => handleFirestoreError(err, OperationType.LIST, 'responder_codes')
      );
    }

    return () => {
      unsubSos();
      unsubReports();
      unsubReqs();
      unsubCodes();
    };
  }, [isAdmin, userAccount.role]);

  const updateSosStatus = async (
    alert: SosAlert,
    status: 'acknowledged' | 'responding' | 'resolved'
  ) => {
    const msg = noteInputs[alert.alertId]?.trim();
    const payload: Record<string, unknown> = {
      status,
      acknowledgedBy: userAccount.uid,
      acknowledgedAgency:
        userAccount.organizationName ||
        (userAccount.role === 'police' ? 'Police GBV Unit' : 'Health Center Team'),
      updatedAt: serverTimestamp(),
    };
    if (msg) {
      payload.responderMessage = msg.slice(0, 500);
    }
    try {
      await updateDoc(doc(db, 'sos_alerts', alert.alertId), payload);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `sos_alerts/${alert.alertId}`);
    }
  };

  const updateReportStatus = async (
    rpt: IncidentReport,
    status: 'acknowledged' | 'responding' | 'resolved'
  ) => {
    const note = noteInputs[rpt.reportId]?.trim();
    const payload: Record<string, unknown> = {
      status,
      assignedResponderId: userAccount.uid,
      assignedAgency:
        userAccount.organizationName ||
        (userAccount.role === 'police' ? 'Police GBV Unit' : 'Health Center Team'),
      updatedAt: serverTimestamp(),
    };
    if (note) {
      payload.responderNote = note.slice(0, 1000);
    }
    try {
      await updateDoc(doc(db, 'reports', rpt.reportId), payload);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `reports/${rpt.reportId}`);
    }
  };

  const handleCreateCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin || newCodeOrg.trim().length < 2 || newCodeRegion.trim().length < 2) return;
    const code = generateSafeId(newCodeRole === 'police' ? 'POL' : 'MED').toUpperCase();
    try {
      await setDoc(doc(db, 'responder_codes', code), {
        code,
        role: newCodeRole,
        organizationName: newCodeOrg.trim().slice(0, 120),
        region: newCodeRegion.trim().slice(0, 80),
        active: true,
        createdAt: serverTimestamp(),
      });
      setCreatedCodeValue(code);
      setNewCodeOrg('');
      setNewCodeRegion('');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `responder_codes/${code}`);
    }
  };

  const handleApproveRequest = async (reqItem: ResponderRequest, approve: boolean) => {
    if (!isAdmin) return;
    try {
      await updateDoc(doc(db, 'responder_requests', reqItem.uid), {
        status: approve ? 'approved' : 'rejected',
        updatedAt: serverTimestamp(),
      });
      if (approve) {
        await updateDoc(doc(db, 'users', reqItem.uid), {
          role: reqItem.requestedRole,
          verificationStatus: 'verified',
          organizationName: reqItem.organizationName,
          region: reqItem.region,
          updatedAt: serverTimestamp(),
        });
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `responder_requests/${reqItem.uid}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex flex-col">
      <header className="sticky top-0 z-30 bg-[#09090b]/95 backdrop-blur-md border-b border-[#27272e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            {userAccount.role === 'health_center' ? (
              <Stethoscope className="w-5 h-5 text-[#fca5a5]" aria-hidden="true" />
            ) : (
              <Building2 className="w-5 h-5 text-[#fca5a5]" aria-hidden="true" />
            )}
            <span className="text-base sm:text-lg font-bold text-[#f4f4f5]">
              {userAccount.organizationName || t.responderTitle}
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button
              type="button"
              onClick={() => setTab('sos')}
              className={`py-1.5 border-b-2 whitespace-nowrap ${
                tab === 'sos'
                  ? 'text-[#fca5a5] border-[#fca5a5]'
                  : 'text-[#a1a1aa] border-transparent hover:text-[#f4f4f5]'
              }`}
            >
              {t.responderSosTab} ({sosAlerts.filter((a) => a.status === 'active').length})
            </button>
            <button
              type="button"
              onClick={() => setTab('reports')}
              className={`py-1.5 border-b-2 whitespace-nowrap ${
                tab === 'reports'
                  ? 'text-[#fca5a5] border-[#fca5a5]'
                  : 'text-[#a1a1aa] border-transparent hover:text-[#f4f4f5]'
              }`}
            >
              {t.responderReportsTab} ({reports.length})
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={() => setTab('admin')}
                className={`py-1.5 border-b-2 whitespace-nowrap ${
                  tab === 'admin'
                    ? 'text-[#fca5a5] border-[#fca5a5]'
                    : 'text-[#a1a1aa] border-transparent hover:text-[#f4f4f5]'
                }`}
              >
                {t.responderAdminTab}
              </button>
            )}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => signOutAccount()}
              className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#1c1c21] text-xs font-medium text-[#d4d4d8] hover:bg-[#27272e] whitespace-nowrap"
            >
              {t.signOutBtn}
            </button>
            <button
              type="button"
              onClick={onQuickExit}
              className="min-h-[40px] px-4 py-1.5 rounded-xl bg-[#fca5a5] text-[#09090b] text-xs font-bold flex items-center gap-1.5 hover:bg-[#f87171] whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.quickExit}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toolbar */}
      <div className="border-b border-[#1c1c21] bg-[#111114]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto">
            <Globe className="w-4 h-4 text-[#fca5a5] shrink-0" aria-hidden="true" />
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onLanguageChange(opt.code)}
                className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap ${
                  language === opt.code
                    ? 'bg-[#fca5a5] text-[#09090b] font-semibold'
                    : 'text-[#a1a1aa] hover:text-[#f4f4f5]'
                }`}
              >
                {opt.nativeName}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="flex md:hidden gap-1">
              <button
                type="button"
                onClick={() => setTab('sos')}
                className={`px-2.5 py-1.5 rounded-lg text-xs ${
                  tab === 'sos' ? 'bg-[#fca5a5] text-[#09090b] font-semibold' : 'bg-[#1c1c21] text-[#d4d4d8]'
                }`}
              >
                {t.responderSosTab}
              </button>
              <button
                type="button"
                onClick={() => setTab('reports')}
                className={`px-2.5 py-1.5 rounded-lg text-xs ${
                  tab === 'reports' ? 'bg-[#fca5a5] text-[#09090b] font-semibold' : 'bg-[#1c1c21] text-[#d4d4d8]'
                }`}
              >
                {t.responderReportsTab}
              </button>
            </div>
            <button
              type="button"
              onClick={onOpenAccessibility}
              className="min-h-[36px] px-3 py-1 rounded-lg bg-[#1c1c21] text-xs text-[#d4d4d8] flex items-center gap-1.5"
            >
              <Accessibility className="w-4 h-4 text-[#fca5a5]" aria-hidden="true" />
              <span>{t.accessibilityBtn}</span>
            </button>
          </div>
        </div>
      </div>

      <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-[#f4f4f5]">{t.responderTitle}</h1>
          <p className="text-xs text-[#a1a1aa]">
            {userAccount.role.toUpperCase()} · {userAccount.region || 'Verified Unit'}
          </p>
        </div>

        {tab === 'sos' && (
          <div className="space-y-4">
            {sosAlerts.length === 0 ? (
              <div className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-8 text-center text-sm text-[#a1a1aa]">
                {t.noActiveAlerts}
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {sosAlerts.map((alert) => (
                  <div
                    key={alert.alertId}
                    className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-5 space-y-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-sm font-bold text-[#fca5a5]">
                        <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                        <span>{alert.survivorAlias}</span>
                      </span>
                      <span className="text-xs font-mono-tabular text-[#f4f4f5]">
                        {alert.status.toUpperCase()}
                      </span>
                    </div>

                    {alert.hasLocation &&
                    typeof alert.latitude === 'number' &&
                    typeof alert.longitude === 'number' ? (
                      <div className="p-3 rounded-xl bg-[#0b0b0d] border border-[#27272e] space-y-1">
                        <div className="flex items-center gap-1.5 text-xs text-[#fca5a5]">
                          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                          <span className="font-mono-tabular">
                            {alert.latitude.toFixed(5)}, {alert.longitude.toFixed(5)}
                          </span>
                        </div>
                        <a
                          href={`https://maps.google.com/?q=${alert.latitude},${alert.longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-[#d4d4d8] underline hover:text-[#fca5a5]"
                        >
                          {t.openMapLabel}
                        </a>
                      </div>
                    ) : (
                      <p className="text-xs text-[#a1a1aa]">{t.locationNotSharedText}</p>
                    )}

                    {alert.status !== 'resolved' && alert.status !== 'cancelled' && (
                      <div className="space-y-3">
                        <input
                          type="text"
                          maxLength={500}
                          placeholder={t.responderNotePlaceholder}
                          value={noteInputs[alert.alertId] || ''}
                          onChange={(e) =>
                            setNoteInputs((prev) => ({
                              ...prev,
                              [alert.alertId]: e.target.value,
                            }))
                          }
                          className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-xs text-[#f4f4f5]"
                        />
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => updateSosStatus(alert, 'acknowledged')}
                            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#1c1c21] border border-[#27272e] text-xs font-medium text-[#f4f4f5] hover:border-[#fca5a5]"
                          >
                            {t.acknowledgeBtn}
                          </button>
                          <button
                            type="button"
                            onClick={() => updateSosStatus(alert, 'responding')}
                            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#fca5a5] text-[#09090b] text-xs font-semibold hover:bg-[#f87171]"
                          >
                            {t.markRespondingBtn}
                          </button>
                          <button
                            type="button"
                            onClick={() => updateSosStatus(alert, 'resolved')}
                            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#27272e] text-xs font-medium text-[#f4f4f5] hover:bg-[#3f3f46]"
                          >
                            {t.markResolvedBtn}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'reports' && (
          <div className="space-y-4">
            {reports.length === 0 ? (
              <div className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-8 text-center text-sm text-[#a1a1aa]">
                {t.noReportsYet}
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {reports.map((rpt) => (
                  <div
                    key={rpt.reportId}
                    className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-5 space-y-4"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="flex items-center gap-2 font-bold text-[#fca5a5]">
                        <FileText className="w-4 h-4" aria-hidden="true" />
                        <span>
                          {rpt.survivorAlias} · {rpt.category} · {rpt.urgency}
                        </span>
                      </span>
                      <span className="font-mono-tabular text-[#f4f4f5]">
                        {rpt.status.toUpperCase()}
                      </span>
                    </div>

                    <p className="text-sm text-[#d4d4d8] leading-relaxed">{rpt.description}</p>

                    {rpt.hasLocation &&
                      typeof rpt.latitude === 'number' &&
                      typeof rpt.longitude === 'number' && (
                        <div className="p-3 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-xs space-y-1">
                          <div className="font-mono-tabular text-[#fca5a5]">
                            {rpt.latitude.toFixed(5)}, {rpt.longitude.toFixed(5)}
                          </div>
                          {rpt.locationNote && (
                            <div className="text-[#a1a1aa]">{rpt.locationNote}</div>
                          )}
                          <a
                            href={`https://maps.google.com/?q=${rpt.latitude},${rpt.longitude}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline text-[#f4f4f5]"
                          >
                            {t.openMapLabel}
                          </a>
                        </div>
                      )}

                    {rpt.status !== 'resolved' && (
                      <div className="space-y-3">
                        <input
                          type="text"
                          maxLength={1000}
                          placeholder={t.responderNotePlaceholder}
                          value={noteInputs[rpt.reportId] || ''}
                          onChange={(e) =>
                            setNoteInputs((prev) => ({
                              ...prev,
                              [rpt.reportId]: e.target.value,
                            }))
                          }
                          className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-xs text-[#f4f4f5]"
                        />
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => updateReportStatus(rpt, 'acknowledged')}
                            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#1c1c21] border border-[#27272e] text-xs font-medium text-[#f4f4f5]"
                          >
                            {t.acknowledgeBtn}
                          </button>
                          <button
                            type="button"
                            onClick={() => updateReportStatus(rpt, 'responding')}
                            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#fca5a5] text-[#09090b] text-xs font-semibold"
                          >
                            {t.markRespondingBtn}
                          </button>
                          <button
                            type="button"
                            onClick={() => updateReportStatus(rpt, 'resolved')}
                            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#27272e] text-xs font-medium text-[#f4f4f5]"
                          >
                            {t.markResolvedBtn}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'admin' && isAdmin && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <form
              onSubmit={handleCreateCode}
              className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-6 space-y-4"
            >
              <div className="flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-[#fca5a5]" aria-hidden="true" />
                <h2 className="text-lg font-semibold text-[#f4f4f5]">Issue Agency Access Code</h2>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setNewCodeRole('police')}
                  className={`min-h-[42px] rounded-xl text-xs font-medium ${
                    newCodeRole === 'police'
                      ? 'bg-[#fca5a5] text-[#09090b] font-semibold'
                      : 'bg-[#0b0b0d] border border-[#27272e] text-[#d4d4d8]'
                  }`}
                >
                  {t.rolePoliceTitle}
                </button>
                <button
                  type="button"
                  onClick={() => setNewCodeRole('health_center')}
                  className={`min-h-[42px] rounded-xl text-xs font-medium ${
                    newCodeRole === 'health_center'
                      ? 'bg-[#fca5a5] text-[#09090b] font-semibold'
                      : 'bg-[#0b0b0d] border border-[#27272e] text-[#d4d4d8]'
                  }`}
                >
                  {t.roleHealthTitle}
                </button>
              </div>

              <input
                type="text"
                required
                placeholder={t.agencyNameLabel}
                value={newCodeOrg}
                onChange={(e) => setNewCodeOrg(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-sm text-[#f4f4f5]"
              />
              <input
                type="text"
                required
                placeholder={t.regionLabel}
                value={newCodeRegion}
                onChange={(e) => setNewCodeRegion(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-sm text-[#f4f4f5]"
              />

              <button
                type="submit"
                className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[#fca5a5] text-[#09090b] font-semibold text-sm"
              >
                Generate Verification Code
              </button>

              {createdCodeValue && (
                <div className="p-3 rounded-xl bg-[#0b0b0d] border border-[#fca5a5] text-xs font-mono-tabular text-[#fca5a5]">
                  New Code: {createdCodeValue}
                </div>
              )}

              <div className="space-y-2 pt-2">
                {codes.map((c) => (
                  <div
                    key={c.code}
                    className="p-3 rounded-xl bg-[#0b0b0d] border border-[#27272e] flex items-center justify-between text-xs"
                  >
                    <span className="font-mono-tabular text-[#fca5a5]">{c.code}</span>
                    <span className="text-[#a1a1aa]">
                      {c.role} · {c.organizationName}
                    </span>
                  </div>
                ))}
              </div>
            </form>

            <div className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-semibold text-[#f4f4f5]">Pending Responder Requests</h2>
              {requests.length === 0 ? (
                <p className="text-sm text-[#a1a1aa]">No responder verification requests yet.</p>
              ) : (
                <div className="space-y-3">
                  {requests.map((r) => (
                    <div
                      key={r.uid}
                      className="p-4 rounded-xl bg-[#0b0b0d] border border-[#27272e] space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#fca5a5]">{r.organizationName}</span>
                        <span className="text-[#a1a1aa]">{r.status}</span>
                      </div>
                      <div className="text-xs text-[#d4d4d8]">
                        {r.requestedRole} · {r.region} · ID: {r.badgeOrFacilityId}
                      </div>
                      {r.status === 'pending' && (
                        <div className="flex gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => handleApproveRequest(r, true)}
                            className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#fca5a5] text-[#09090b] text-xs font-semibold flex items-center gap-1"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Approve</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleApproveRequest(r, false)}
                            className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#27272e] text-xs text-[#f4f4f5]"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
