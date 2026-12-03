import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { TRANSLATIONS } from './i18n/translations';
import {
  ADMIN_EMAIL,
  auth,
  db,
  handleFirestoreError,
  OperationType,
  testFirestoreConnection,
} from './lib/firebase';
import { stopSpeaking } from './lib/accessibility';
import {
  AccessibilitySettings,
  Language,
  SurvivorPrivateVault,
  UserAccount,
} from './types';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AccessibilityDrawer } from './components/AccessibilityDrawer';
import { CycleCoverPage } from './components/CycleCoverPage';
import { AuthPasskeyGate } from './components/AuthPasskeyGate';
import { SurvivorWorkspace } from './components/SurvivorWorkspace';
import { ResponderDashboard } from './components/ResponderDashboard';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('selam_lang') as Language | null;
    return saved && saved in TRANSLATIONS ? saved : 'en';
  });

  const [a11y, setA11y] = useState<AccessibilitySettings>(() => {
    try {
      const saved = localStorage.getItem('selam_a11y');
      if (saved) return JSON.parse(saved);
    } catch {
      // default
    }
    return {
      highContrast: false,
      textScale: 'normal',
      voiceGuidance: false,
      reducedMotion: false,
    };
  });
  const [a11yOpen, setA11yOpen] = useState(false);

  const [viewMode, setViewMode] = useState<'cover' | 'portal'>('cover');
  const [gateMode, setGateMode] = useState<'survivor' | 'responder'>('survivor');
  const [vaultUnlocked, setVaultUnlocked] = useState(false);

  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [userAccount, setUserAccount] = useState<UserAccount | null>(null);
  const [privateVault, setPrivateVault] = useState<SurvivorPrivateVault | null>(null);

  const t = TRANSLATIONS[language];

  const handleLanguageChange = (next: Language) => {
    setLanguage(next);
    localStorage.setItem('selam_lang', next);
  };

  const handleQuickExit = useCallback(() => {
    stopSpeaking();
    setVaultUnlocked(false);
    setViewMode('cover');
  }, []);

  // Test Firestore connectivity once on startup
  useEffect(() => {
    testFirestoreConnection();
  }, []);

  // Sync accessibility settings to <html>
  useEffect(() => {
    localStorage.setItem('selam_a11y', JSON.stringify(a11y));
    const root = document.documentElement;
    root.classList.toggle('high-contrast', a11y.highContrast);
    root.classList.toggle('reduce-motion', a11y.reducedMotion);
    const scaleValue =
      a11y.textScale === 'xlarge' ? '1.25' : a11y.textScale === 'large' ? '1.12' : '1';
    root.style.setProperty('--ui-scale', scaleValue);
  }, [a11y]);

  // Global Escape key Quick Exit
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !a11yOpen && viewMode === 'portal') {
        handleQuickExit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [a11yOpen, viewMode, handleQuickExit]);

  // Auth + Firestore user listeners
  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setAuthLoading(false);
      if (!user) {
        setUserAccount(null);
        setPrivateVault(null);
        setVaultUnlocked(false);
      }
    });
    return () => unsubAuth();
  }, []);

  useEffect(() => {
    if (!firebaseUser) return;
    const uid = firebaseUser.uid;
    const unsubAccount = onSnapshot(
      doc(db, 'users', uid),
      (snap) => {
        setUserAccount(snap.exists() ? (snap.data() as UserAccount) : null);
      },
      (err) => handleFirestoreError(err, OperationType.GET, `users/${uid}`)
    );

    const unsubVault = onSnapshot(
      doc(db, 'users', uid, 'private', 'vault'),
      (snap) => {
        setPrivateVault(snap.exists() ? (snap.data() as SurvivorPrivateVault) : null);
      },
      (err) => handleFirestoreError(err, OperationType.GET, `users/${uid}/private/vault`)
    );

    return () => {
      unsubAccount();
      unsubVault();
    };
  }, [firebaseUser]);

  const openSurvivorPortal = () => {
    setGateMode('survivor');
    setViewMode('portal');
  };

  const openResponderPortal = () => {
    setGateMode('responder');
    setViewMode('portal');
  };

  const isAdminUser =
    Boolean(firebaseUser?.email === ADMIN_EMAIL && firebaseUser?.emailVerified);

  const renderContent = () => {
    if (viewMode === 'cover') {
      return (
        <CycleCoverPage
          t={t}
          language={language}
          onLanguageChange={handleLanguageChange}
          onOpenAccessibility={() => setA11yOpen(true)}
          onReportNow={openSurvivorPortal}
          onResponderAccess={openResponderPortal}
          voiceGuidance={a11y.voiceGuidance}
        />
      );
    }

    // Verified Police or Health Center responder (or Admin entering Responder Portal)
    if (
      firebaseUser &&
      userAccount &&
      ((userAccount.role !== 'survivor' && userAccount.verificationStatus === 'verified') ||
        (isAdminUser && gateMode === 'responder'))
    ) {
      return (
        <ResponderDashboard
          t={t}
          language={language}
          onLanguageChange={handleLanguageChange}
          onOpenAccessibility={() => setA11yOpen(true)}
          userAccount={userAccount}
          userEmail={firebaseUser.email}
          onQuickExit={handleQuickExit}
        />
      );
    }

    // Unlocked Survivor Workspace
    if (
      firebaseUser &&
      userAccount &&
      userAccount.role === 'survivor' &&
      vaultUnlocked
    ) {
      return (
        <SurvivorWorkspace
          t={t}
          language={language}
          onLanguageChange={handleLanguageChange}
          onOpenAccessibility={() => setA11yOpen(true)}
          userAccount={userAccount}
          onQuickExit={handleQuickExit}
        />
      );
    }

    // Auth & Passkey Unlock Gate
    return (
      <AuthPasskeyGate
        t={t}
        language={language}
        firebaseUser={firebaseUser}
        userAccount={userAccount}
        privateVault={privateVault}
        authLoading={authLoading}
        initialMode={gateMode}
        onUnlocked={() => setVaultUnlocked(true)}
        onQuickExit={handleQuickExit}
      />
    );
  };

  return (
    <ErrorBoundary onQuickExit={handleQuickExit}>
      <a href="#main-content" className="sr-skip-link">
        {t.skipToContent}
      </a>
      {renderContent()}
      <AccessibilityDrawer
        isOpen={a11yOpen}
        onClose={() => setA11yOpen(false)}
        settings={a11y}
        onChange={setA11y}
        t={t}
        language={language}
      />
    </ErrorBoundary>
  );
}
