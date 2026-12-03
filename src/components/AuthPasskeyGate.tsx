import React, { useState } from 'react';
import { User } from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  ArrowLeft,
  Building2,
  Fingerprint,
  KeyRound,
  Lock,
  LogOut,
  Shield,
  ShieldAlert,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import { Language, SurvivorPrivateVault, UserAccount, UserRole } from '../types';
import { TranslationSet } from '../i18n/translations';
import {
  ADMIN_EMAIL,
  db,
  handleFirestoreError,
  hashPasskey,
  OperationType,
  registerWebAuthnPasskey,
  signInWithGoogle,
  signOutAccount,
  verifyWebAuthnPasskey,
} from '../lib/firebase';

interface AuthPasskeyGateProps {
  t: TranslationSet;
  language: Language;
  firebaseUser: User | null;
  userAccount: UserAccount | null;
  privateVault: SurvivorPrivateVault | null;
  authLoading: boolean;
  initialMode: 'survivor' | 'responder';
  onUnlocked: () => void;
  onQuickExit: () => void;
}

export const AuthPasskeyGate: React.FC<AuthPasskeyGateProps> = ({
  t,
  language,
  firebaseUser,
  userAccount,
  privateVault,
  authLoading,
  initialMode,
  onUnlocked,
  onQuickExit,
}) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>(
    initialMode === 'responder' ? 'police' : 'survivor'
  );
  const [displayAlias, setDisplayAlias] = useState('');
  const [passkey, setPasskey] = useState('');
  const [confirmPasskey, setConfirmPasskey] = useState('');
  const [enableBiometric, setEnableBiometric] = useState(true);
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');

  // Responder fields
  const [organizationName, setOrganizationName] = useState('');
  const [region, setRegion] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [badgeId, setBadgeId] = useState('');

  // Unlock fields
  const [unlockInput, setUnlockInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleGoogleSignIn = async () => {
    setErrorMsg('');
    try {
      await signInWithGoogle();
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Sign-in could not be completed.');
    }
  };

  const handleCompleteOnboarding = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) return;
    setErrorMsg('');

    const cleanAlias = displayAlias.trim() || 'Selam-Safe';
    if (selectedRole === 'survivor') {
      if (passkey.trim().length < 4 || passkey.trim().length > 24) {
        setErrorMsg('Please create a passkey between 4 and 24 characters.');
        return;
      }
      if (passkey.trim() !== confirmPasskey.trim()) {
        setErrorMsg('Passkeys do not match.');
        return;
      }
    } else {
      if (organizationName.trim().length < 2 || region.trim().length < 2) {
        setErrorMsg('Please enter your station or health center name and region.');
        return;
      }
      if (!verificationCode.trim() && badgeId.trim().length < 2) {
        setErrorMsg('Please provide either a coordinator verification code or your badge/facility ID.');
        return;
      }
    }

    setSubmitting(true);
    try {
      const uid = firebaseUser.uid;
      const isCodeProvided = verificationCode.trim().length >= 4;
      const isAdminUser =
        firebaseUser.email === ADMIN_EMAIL && firebaseUser.emailVerified;

      const verificationStatus: 'verified' | 'pending' =
        selectedRole === 'survivor'
          ? 'verified'
          : isCodeProvided || isAdminUser
          ? 'verified'
          : 'pending';

      const accountPayload: Record<string, unknown> = {
        uid,
        role: selectedRole,
        verificationStatus,
        displayAlias: cleanAlias.slice(0, 80),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      if (selectedRole !== 'survivor') {
        accountPayload.organizationName = organizationName.trim().slice(0, 120);
        accountPayload.region = region.trim().slice(0, 80);
        if (isCodeProvided) {
          accountPayload.verificationCode = verificationCode.trim().slice(0, 64);
        }
      }

      try {
        await setDoc(doc(db, 'users', uid), accountPayload);
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `users/${uid}`);
      }

      if (selectedRole === 'survivor') {
        const passkeyHash = await hashPasskey(passkey.trim(), uid);
        let webauthnCredentialId: string | undefined;
        if (enableBiometric) {
          const credId = await registerWebAuthnPasskey(cleanAlias, uid);
          if (credId) webauthnCredentialId = credId;
        }

        const vaultPayload: Record<string, unknown> = {
          uid,
          passkeyHash,
          preferredLanguage: language,
          updatedAt: serverTimestamp(),
        };
        if (webauthnCredentialId) vaultPayload.webauthnCredentialId = webauthnCredentialId;
        if (emergencyName.trim()) vaultPayload.emergencyContactName = emergencyName.trim().slice(0, 80);
        if (emergencyPhone.trim()) vaultPayload.emergencyContactPhone = emergencyPhone.trim().slice(0, 30);

        try {
          await setDoc(doc(db, 'users', uid, 'private', 'vault'), vaultPayload);
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `users/${uid}/private/vault`);
        }
        onUnlocked();
      } else if (verificationStatus === 'pending') {
        try {
          await setDoc(doc(db, 'responder_requests', uid), {
            uid,
            requestedRole: selectedRole,
            organizationName: organizationName.trim().slice(0, 120),
            badgeOrFacilityId: badgeId.trim().slice(0, 60),
            region: region.trim().slice(0, 80),
            status: 'pending',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `responder_requests/${uid}`);
        }
      } else {
        onUnlocked();
      }
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message.includes('Missing or insufficient permissions')
            ? 'Verification code could not be verified. Leave the code blank to submit a verification request for administrator approval.'
            : err.message
          : 'Could not save account.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handlePasskeyUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser || !privateVault) return;
    setErrorMsg('');
    const candidateHash = await hashPasskey(unlockInput.trim(), firebaseUser.uid);
    if (candidateHash === privateVault.passkeyHash) {
      setUnlockInput('');
      onUnlocked();
    } else {
      setErrorMsg(t.invalidPasskeyError);
    }
  };

  const handleBiometricUnlock = async () => {
    if (!privateVault?.webauthnCredentialId) return;
    setErrorMsg('');
    const ok = await verifyWebAuthnPasskey(privateVault.webauthnCredentialId);
    if (ok) {
      onUnlocked();
    } else {
      setErrorMsg(t.invalidPasskeyError);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex flex-col">
      {/* Top Safe Bar with Quick Exit */}
      <header className="border-b border-[#27272e] bg-[#09090b]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onQuickExit}
            className="min-h-[44px] px-3 py-2 rounded-xl text-sm font-medium text-[#d4d4d8] hover:text-[#f4f4f5] hover:bg-[#1c1c21] flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 text-[#fca5a5]" aria-hidden="true" />
            <span>{t.backToCalendarBtn}</span>
          </button>

          <button
            type="button"
            onClick={onQuickExit}
            title={t.quickExitHint}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#fca5a5] text-[#09090b] font-semibold text-sm flex items-center gap-2 hover:bg-[#f87171] transition-colors whitespace-nowrap"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>{t.quickExit}</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-2xl w-full mx-auto px-4 sm:px-6 py-10 space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#fca5a5]">{t.confidentialBadge}</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#f4f4f5]">{t.gateTitle}</h1>
          <p className="hc-muted text-sm text-[#a1a1aa] leading-relaxed">{t.gateSubtitle}</p>
        </div>

        {/* Immediate Hotlines Strip (always accessible even before login) */}
        <div className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#fca5a5]">
            <ShieldAlert className="w-4 h-4" aria-hidden="true" />
            <span>{t.hotlinesTitle}</span>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono-tabular text-[#d4d4d8]">
            <span>{t.hotlinePolice}</span>
            <span aria-hidden="true">·</span>
            <span>{t.hotlineAmbulance}</span>
            <span aria-hidden="true">·</span>
            <span>{t.hotlineShelter}</span>
          </div>
        </div>

        {authLoading ? (
          <div className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-8 text-center text-sm text-[#a1a1aa]">
            Loading secure session...
          </div>
        ) : !firebaseUser ? (
          /* Step 1: Sign In */
          <div className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#222228] flex items-center justify-center text-[#fca5a5]">
                <Lock className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#f4f4f5]">{t.signInGoogleBtn}</h2>
                <p className="text-xs text-[#a1a1aa]">{t.createPasskeyHint}</p>
              </div>
            </div>

            {errorMsg && (
              <p role="alert" className="text-sm text-[#fca5a5] bg-[#0b0b0d] border border-[#fca5a5]/40 rounded-xl p-3">
                {errorMsg}
              </p>
            )}

            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#fca5a5] text-[#09090b] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#f87171] transition-colors"
            >
              <UserCheck className="w-4 h-4" aria-hidden="true" />
              <span>{t.signInGoogleBtn}</span>
            </button>
          </div>
        ) : !userAccount ? (
          /* Step 2: First-Time Role & Passkey Setup */
          <form
            onSubmit={handleCompleteOnboarding}
            className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-6 space-y-6"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-[#f4f4f5]">{t.chooseRoleTitle}</h2>
              <button
                type="button"
                onClick={() => signOutAccount()}
                className="text-xs text-[#a1a1aa] hover:text-[#fca5a5] underline"
              >
                {t.signOutBtn}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {(
                [
                  {
                    id: 'survivor' as const,
                    title: t.roleSurvivorTitle,
                    desc: t.roleSurvivorDesc,
                    icon: Shield,
                  },
                  {
                    id: 'police' as const,
                    title: t.rolePoliceTitle,
                    desc: t.rolePoliceDesc,
                    icon: Building2,
                  },
                  {
                    id: 'health_center' as const,
                    title: t.roleHealthTitle,
                    desc: t.roleHealthDesc,
                    icon: Stethoscope,
                  },
                ]
              ).map((roleOpt) => {
                const Icon = roleOpt.icon;
                const active = selectedRole === roleOpt.id;
                return (
                  <button
                    key={roleOpt.id}
                    type="button"
                    onClick={() => setSelectedRole(roleOpt.id)}
                    className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-colors ${
                      active
                        ? 'bg-[#1c1c21] border-[#fca5a5]'
                        : 'bg-[#0b0b0d] border-[#27272e] hover:border-[#3f3f46]'
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 mt-0.5 shrink-0 ${active ? 'text-[#fca5a5]' : 'text-[#a1a1aa]'}`}
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-[#f4f4f5]">{roleOpt.title}</div>
                      <div className="text-xs text-[#a1a1aa] leading-relaxed">{roleOpt.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#d4d4d8]">{t.aliasLabel}</span>
              <input
                type="text"
                required
                maxLength={80}
                placeholder={t.aliasPlaceholder}
                value={displayAlias}
                onChange={(e) => setDisplayAlias(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-sm text-[#f4f4f5]"
              />
            </label>

            {selectedRole === 'survivor' ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-[#d4d4d8]">{t.createPasskeyLabel}</span>
                    <input
                      type="password"
                      required
                      minLength={4}
                      maxLength={24}
                      value={passkey}
                      onChange={(e) => setPasskey(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-sm text-[#f4f4f5]"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-[#d4d4d8]">{t.confirmPasskeyLabel}</span>
                    <input
                      type="password"
                      required
                      minLength={4}
                      maxLength={24}
                      value={confirmPasskey}
                      onChange={(e) => setConfirmPasskey(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-sm text-[#f4f4f5]"
                    />
                  </label>
                </div>

                <label className="flex items-center gap-3 p-3 rounded-xl bg-[#0b0b0d] border border-[#27272e] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={enableBiometric}
                    onChange={(e) => setEnableBiometric(e.target.checked)}
                    className="w-4 h-4 accent-[#fca5a5]"
                  />
                  <span className="text-xs text-[#d4d4d8]">{t.enableBiometricLabel}</span>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-[#a1a1aa]">{t.emergencyNameLabel}</span>
                    <input
                      type="text"
                      maxLength={80}
                      value={emergencyName}
                      onChange={(e) => setEmergencyName(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-sm text-[#f4f4f5]"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-[#a1a1aa]">{t.emergencyPhoneLabel}</span>
                    <input
                      type="tel"
                      maxLength={30}
                      value={emergencyPhone}
                      onChange={(e) => setEmergencyPhone(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-sm text-[#f4f4f5]"
                    />
                  </label>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-[#d4d4d8]">{t.agencyNameLabel}</span>
                    <input
                      type="text"
                      required
                      maxLength={120}
                      value={organizationName}
                      onChange={(e) => setOrganizationName(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-sm text-[#f4f4f5]"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-[#d4d4d8]">{t.regionLabel}</span>
                    <input
                      type="text"
                      required
                      maxLength={80}
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-sm text-[#f4f4f5]"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#d4d4d8]">{t.badgeIdLabel}</span>
                  <input
                    type="text"
                    maxLength={60}
                    value={badgeId}
                    onChange={(e) => setBadgeId(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-sm text-[#f4f4f5]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#d4d4d8]">{t.verificationCodeLabel}</span>
                  <input
                    type="text"
                    maxLength={64}
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-sm font-mono-tabular text-[#f4f4f5]"
                  />
                  <span className="block text-xs text-[#a1a1aa]">{t.verificationCodeHint}</span>
                </label>
              </div>
            )}

            {errorMsg && (
              <p role="alert" className="text-sm text-[#fca5a5] bg-[#0b0b0d] border border-[#fca5a5]/40 rounded-xl p-3">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#fca5a5] text-[#09090b] font-semibold text-sm hover:bg-[#f87171] disabled:opacity-60 transition-colors"
            >
              {submitting ? '...' : t.completeSetupBtn}
            </button>
          </form>
        ) : userAccount.role !== 'survivor' && userAccount.verificationStatus === 'pending' ? (
          /* Pending Responder Verification */
          <div className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-semibold text-[#fca5a5]">{t.pendingApprovalTitle}</h2>
            <p className="text-sm text-[#d4d4d8] leading-relaxed">{t.pendingApprovalDesc}</p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onQuickExit}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#27272e] text-[#f4f4f5] text-sm font-medium"
              >
                {t.backToCalendarBtn}
              </button>
              <button
                type="button"
                onClick={() => signOutAccount()}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-[#27272e] text-[#a1a1aa] text-sm"
              >
                {t.signOutBtn}
              </button>
            </div>
          </div>
        ) : userAccount.role === 'survivor' ? (
          /* Returning Survivor Passkey Unlock */
          <form
            onSubmit={handlePasskeyUnlock}
            className="hc-surface bg-[#141417] border border-[#27272e] rounded-2xl p-6 space-y-5"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <KeyRound className="w-5 h-5 text-[#fca5a5]" aria-hidden="true" />
                <div>
                  <h2 className="text-lg font-semibold text-[#f4f4f5]">{t.unlockVaultTitle}</h2>
                  <p className="text-xs text-[#a1a1aa]">{t.unlockVaultSubtitle}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => signOutAccount()}
                className="text-xs text-[#a1a1aa] hover:text-[#fca5a5] underline shrink-0"
              >
                {t.signOutBtn}
              </button>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#d4d4d8]">{t.enterPasskeyLabel}</span>
              <input
                type="password"
                required
                autoFocus
                value={unlockInput}
                onChange={(e) => setUnlockInput(e.target.value)}
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-[#0b0b0d] border border-[#27272e] text-base text-[#f4f4f5]"
              />
            </label>

            {errorMsg && (
              <p role="alert" className="text-sm text-[#fca5a5]">
                {errorMsg}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-[#fca5a5] text-[#09090b] font-semibold text-sm hover:bg-[#f87171] transition-colors"
              >
                {t.unlockBtn}
              </button>
              {privateVault?.webauthnCredentialId && (
                <button
                  type="button"
                  onClick={handleBiometricUnlock}
                  className="min-h-[48px] px-5 py-3 rounded-xl bg-[#1c1c21] border border-[#27272e] text-[#f4f4f5] font-medium text-sm flex items-center justify-center gap-2 hover:bg-[#27272e] transition-colors"
                >
                  <Fingerprint className="w-4 h-4 text-[#fca5a5]" aria-hidden="true" />
                  <span>{t.unlockBiometricBtn}</span>
                </button>
              )}
            </div>
          </form>
        ) : null}
      </main>
    </div>
  );
};
