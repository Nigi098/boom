import { Language } from '../types';

export const LANGUAGE_OPTIONS: { code: Language; nativeName: string; englishName: string }[] = [
  { code: 'en', nativeName: 'English', englishName: 'English' },
  { code: 'am', nativeName: 'አማርኛ', englishName: 'Amharic' },
  { code: 'om', nativeName: 'Afaan Oromoo', englishName: 'Oromic' },
  { code: 'aa', nativeName: 'Qafar af', englishName: 'Afar' },
  { code: 'ti', nativeName: 'ትግርኛ', englishName: 'Tigrigna' },
];

export interface TranslationSet {
  brandCover: string;
  skipToContent: string;
  quickExit: string;
  quickExitHint: string;
  accessibilityBtn: string;
  languageLabel: string;
  reportNowBtn: string;
  responderLoginBtn: string;

  // Cover Cycle Calendar
  coverNavCalendar: string;
  coverNavLog: string;
  coverNavInsights: string;
  coverTitle: string;
  coverSubtitle: string;
  cycleDayLabel: string;
  nextPeriodLabel: string;
  fertileWindowLabel: string;
  cyclePhaseMenstrual: string;
  cyclePhaseFollicular: string;
  cyclePhaseOvulation: string;
  cyclePhaseLuteal: string;
  daysUnit: string;
  dailyWellnessTitle: string;
  flowLabel: string;
  flowNone: string;
  flowLight: string;
  flowMedium: string;
  flowHeavy: string;
  crampsLabel: string;
  moodLabel: string;
  hydrationLabel: string;
  saveWellnessBtn: string;
  savedNotice: string;
  cycleSettingsTitle: string;
  cycleLengthLabel: string;
  periodLengthLabel: string;
  lastStartLabel: string;
  quickHealthTipsTitle: string;
  quickHealthTip1: string;
  quickHealthTip2: string;
  quickHealthTip3: string;

  // Auth & Passkey Gate
  gateTitle: string;
  gateSubtitle: string;
  confidentialBadge: string;
  signInGoogleBtn: string;
  signOutBtn: string;
  backToCalendarBtn: string;
  chooseRoleTitle: string;
  roleSurvivorTitle: string;
  roleSurvivorDesc: string;
  rolePoliceTitle: string;
  rolePoliceDesc: string;
  roleHealthTitle: string;
  roleHealthDesc: string;
  aliasLabel: string;
  aliasPlaceholder: string;
  createPasskeyLabel: string;
  createPasskeyHint: string;
  confirmPasskeyLabel: string;
  enableBiometricLabel: string;
  emergencyNameLabel: string;
  emergencyPhoneLabel: string;
  agencyNameLabel: string;
  regionLabel: string;
  verificationCodeLabel: string;
  verificationCodeHint: string;
  badgeIdLabel: string;
  completeSetupBtn: string;
  unlockVaultTitle: string;
  unlockVaultSubtitle: string;
  enterPasskeyLabel: string;
  unlockBtn: string;
  unlockBiometricBtn: string;
  invalidPasskeyError: string;
  pendingApprovalTitle: string;
  pendingApprovalDesc: string;

  // Internal Navigation & Learn Banner
  navSos: string;
  navReport: string;
  navPlan: string;
  navAi: string;
  learnBannerTitle: string;
  readAloudBtn: string;
  stopReadingBtn: string;

  // SOS Section
  sosTitle: string;
  sosGuideTip: string;
  sosPrimaryBtn: string;
  sosSendingBtn: string;
  sosCancelBtn: string;
  sosActiveTitle: string;
  sosNotifyPolice: string;
  sosNotifyHealth: string;
  locationPermissionTitle: string;
  locationShareBtn: string;
  locationStopBtn: string;
  locationGrantedText: string;
  locationDeniedText: string;
  locationNotSharedText: string;
  hotlinesTitle: string;
  hotlinePolice: string;
  hotlineAmbulance: string;
  hotlineShelter: string;

  // Report Section
  reportTitle: string;
  reportGuideTip: string;
  categoryLabel: string;
  catPhysical: string;
  catSexual: string;
  catEmotional: string;
  catEconomic: string;
  catDigital: string;
  catOther: string;
  urgencyLabel: string;
  urgImmediate: string;
  urgMedical: string;
  urgDocumenting: string;
  routeToLabel: string;
  routePolice: string;
  routeHealth: string;
  routeBoth: string;
  routePrivate: string;
  anonymousToggleLabel: string;
  descriptionLabel: string;
  descriptionPlaceholder: string;
  dictateBtn: string;
  listeningBtn: string;
  organizeAiBtn: string;
  submitReportBtn: string;
  myReportsTitle: string;
  noReportsYet: string;
  statusSubmitted: string;
  statusAcknowledged: string;
  statusResponding: string;
  statusResolved: string;
  statusActive: string;
  statusCancelled: string;

  // Supportive Plan Section
  planTitle: string;
  planGuideTip: string;
  safePlaceLabel: string;
  trustedPersonLabel: string;
  codeWordLabel: string;
  essentialsTitle: string;
  savePlanBtn: string;
  aiPlanTitle: string;
  aiPlanSituationLabel: string;
  aiPlanLivingLabel: string;
  aiPlanDependentsLabel: string;
  generateAiPlanBtn: string;

  // AI Companion Section
  aiTitle: string;
  aiGuideTip: string;
  aiInputPlaceholder: string;
  aiSendBtn: string;
  aiStarter1: string;
  aiStarter2: string;
  aiStarter3: string;
  aiStarter4: string;

  // Responder Portal
  responderTitle: string;
  responderSosTab: string;
  responderReportsTab: string;
  responderAdminTab: string;
  acknowledgeBtn: string;
  markRespondingBtn: string;
  markResolvedBtn: string;
  responderNotePlaceholder: string;
  noActiveAlerts: string;
  openMapLabel: string;

  // Accessibility Drawer
  a11yTitle: string;
  a11ySubtitle: string;
  a11yHighContrast: string;
  a11yTextSize: string;
  a11yNormal: string;
  a11yLarge: string;
  a11yExtraLarge: string;
  a11yVoiceGuidance: string;
  a11yReducedMotion: string;
  a11yShortcutNote: string;
  closeBtn: string;
}

export const TRANSLATIONS: Record<Language, TranslationSet> = {
  en: {
    brandCover: 'Selam Cycle',
    skipToContent: 'Skip to main content',
    quickExit: 'Quick Exit',
    quickExitHint: 'Press Esc or click to return safely to the cycle calendar',
    accessibilityBtn: 'Accessibility',
    languageLabel: 'Language',
    reportNowBtn: 'Report Now',
    responderLoginBtn: 'Responder Portal',

    coverNavCalendar: 'Calendar',
    coverNavLog: 'Daily Log',
    coverNavInsights: 'Insights',
    coverTitle: 'Cycle & Wellness Calendar',
    coverSubtitle: 'Track daily flow, energy, and cycle patterns privately on your device.',
    cycleDayLabel: 'Current Cycle Day',
    nextPeriodLabel: 'Next Cycle Estimate',
    fertileWindowLabel: 'Fertile Window',
    cyclePhaseMenstrual: 'Menstrual Phase',
    cyclePhaseFollicular: 'Follicular Phase',
    cyclePhaseOvulation: 'Ovulation Phase',
    cyclePhaseLuteal: 'Luteal Phase',
    daysUnit: 'days',
    dailyWellnessTitle: 'Daily Wellness Log',
    flowLabel: 'Flow Intensity',
    flowNone: 'None',
    flowLight: 'Light',
    flowMedium: 'Medium',
    flowHeavy: 'Heavy',
    crampsLabel: 'Comfort & Cramps',
    moodLabel: 'Energy & Mood',
    hydrationLabel: 'Water Glasses',
    saveWellnessBtn: 'Save Daily Entry',
    savedNotice: 'Entry saved locally.',
    cycleSettingsTitle: 'Cycle Preferences',
    cycleLengthLabel: 'Cycle Length (days)',
    periodLengthLabel: 'Period Length (days)',
    lastStartLabel: 'Last Period Start',
    quickHealthTipsTitle: 'Cycle Care Notes',
    quickHealthTip1: 'Hydration and light iron-rich meals help ease fatigue during days 1 to 4.',
    quickHealthTip2: 'Consistent sleep supports hormone balance across your luteal phase.',
    quickHealthTip3: 'Need immediate confidential help? Use Report Now above at any time.',

    gateTitle: 'Confidential Protection Access',
    gateSubtitle: 'Your session is private and protected. First-time users create an account once, then unlock with a passkey.',
    confidentialBadge: 'Strictly Confidential · End-to-End Protected',
    signInGoogleBtn: 'Sign In to Create or Access Account',
    signOutBtn: 'Switch Account',
    backToCalendarBtn: 'Return to Calendar',
    chooseRoleTitle: 'Select Your Account Role',
    roleSurvivorTitle: 'Survivor Support Account',
    roleSurvivorDesc: 'Access SOS emergency alert, confidential reporting, safety plan, and AI guide with a private passkey.',
    rolePoliceTitle: 'Police GBV Response Unit',
    rolePoliceDesc: 'Receive real-time SOS alerts and incident reports routed to law enforcement.',
    roleHealthTitle: 'Health Center Response Team',
    roleHealthDesc: 'Receive urgent medical alerts and confidential health-center referrals.',
    aliasLabel: 'Private Safe Alias (No real name required)',
    aliasPlaceholder: 'e.g., Selam-01 or initials',
    createPasskeyLabel: 'Create Quick Passkey (4-12 characters)',
    createPasskeyHint: 'Use this passkey on future visits to enter quickly without exposing your account.',
    confirmPasskeyLabel: 'Confirm Passkey',
    enableBiometricLabel: 'Also link device biometric passkey (Fingerprint / Face ID if supported)',
    emergencyNameLabel: 'Trusted Contact Name (Optional)',
    emergencyPhoneLabel: 'Trusted Contact Phone (Optional)',
    agencyNameLabel: 'Station or Health Center Name',
    regionLabel: 'City / Region',
    verificationCodeLabel: 'Agency Verification Code (Optional if requesting review)',
    verificationCodeHint: 'Enter the code provided by your coordinator, or leave blank to request verification.',
    badgeIdLabel: 'Badge or Facility License ID',
    completeSetupBtn: 'Save & Enter Protected Space',
    unlockVaultTitle: 'Enter Your Passkey',
    unlockVaultSubtitle: 'Your confidential safety portal is locked. Enter your passkey to continue.',
    enterPasskeyLabel: 'Passkey',
    unlockBtn: 'Unlock Portal',
    unlockBiometricBtn: 'Use Device Biometric Passkey',
    invalidPasskeyError: 'Passkey does not match. Please try again.',
    pendingApprovalTitle: 'Responder Verification Pending',
    pendingApprovalDesc: 'Your Police or Health Center account request is recorded and awaiting administrator approval for survivor confidentiality.',

    navSos: 'SOS Emergency',
    navReport: 'Report',
    navPlan: 'Supportive Plan',
    navAi: 'AI Companion',
    learnBannerTitle: 'Guided Help',
    readAloudBtn: 'Listen',
    stopReadingBtn: 'Stop Audio',

    sosTitle: 'Immediate Emergency SOS',
    sosGuideTip: 'How SOS works: Choose whether to notify Police, a Health Center, or both. You may optionally share your live GPS location so responders can reach you faster. Pressing SOS sends an immediate private alert.',
    sosPrimaryBtn: 'Send Immediate SOS Alert',
    sosSendingBtn: 'Dispatching SOS...',
    sosCancelBtn: 'Mark Safe / Cancel Alert',
    sosActiveTitle: 'Active SOS Dispatch',
    sosNotifyPolice: 'Notify Police Unit',
    sosNotifyHealth: 'Notify Health Center',
    locationPermissionTitle: 'Live Location (Permission Required)',
    locationShareBtn: 'Grant Permission & Attach Location',
    locationStopBtn: 'Stop Sharing Location',
    locationGrantedText: 'Location attached privately for selected responders',
    locationDeniedText: 'Location permission was declined. You can still send SOS or reports without GPS.',
    locationNotSharedText: 'Location is currently private and not attached.',
    hotlinesTitle: 'Direct Emergency Hotlines',
    hotlinePolice: 'Police Emergency: 991',
    hotlineAmbulance: 'Ambulance / Red Cross: 907',
    hotlineShelter: 'Women & Child Support Line: 7711',

    reportTitle: 'Confidential Incident Report',
    reportGuideTip: 'Learn as you use: You control who sees your report—Police, Health Center, both, or keep it saved privately only for yourself. Turn on Anonymous Alias if you do not want your profile name shown.',
    categoryLabel: 'Type of Incident',
    catPhysical: 'Physical Violence',
    catSexual: 'Sexual Violence',
    catEmotional: 'Emotional / Psychological',
    catEconomic: 'Economic Control',
    catDigital: 'Online / Digital Harassment',
    catOther: 'Other Harm',
    urgencyLabel: 'Urgency Level',
    urgImmediate: 'Immediate Danger',
    urgMedical: 'Urgent Medical Care Needed',
    urgDocumenting: 'Safe Now · Documenting',
    routeToLabel: 'Who Should Receive This Report?',
    routePolice: 'Police Only',
    routeHealth: 'Health Center Only',
    routeBoth: 'Both Police & Health Center',
    routePrivate: 'Save Privately Only (Vault)',
    anonymousToggleLabel: 'Submit Anonymously (Hide identity, show safe alias only)',
    descriptionLabel: 'What Happened',
    descriptionPlaceholder: 'Describe what happened in your own words, or use Voice Dictation...',
    dictateBtn: 'Voice Input',
    listeningBtn: 'Listening...',
    organizeAiBtn: 'Organize Notes with AI',
    submitReportBtn: 'Submit Confidential Report',
    myReportsTitle: 'Your Confidential Reports',
    noReportsYet: 'No reports submitted yet.',
    statusSubmitted: 'Submitted',
    statusAcknowledged: 'Acknowledged',
    statusResponding: 'Responding',
    statusResolved: 'Resolved',
    statusActive: 'Active',
    statusCancelled: 'Cancelled',

    planTitle: 'Personal Supportive & Safety Plan',
    planGuideTip: 'Learn as you use: A safety plan helps you prepare a safe place, a trusted contact, a secret code word, and essential documents ahead of time. Everything saved here stays strictly private to your account.',
    safePlaceLabel: 'Safe Place to Go',
    trustedPersonLabel: 'Trusted Friend or Relative',
    codeWordLabel: 'Secret Code Word (means send help)',
    essentialsTitle: 'Emergency Essentials Checklist',
    savePlanBtn: 'Save Supportive Plan',
    aiPlanTitle: 'Generate Personalized Guidance with AI',
    aiPlanSituationLabel: 'Briefly share your current situation or concern',
    aiPlanLivingLabel: 'Living situation (e.g., living with partner, family, alone)',
    aiPlanDependentsLabel: 'I have children or dependents to protect',
    generateAiPlanBtn: 'Create Tailored Safety Plan',

    aiTitle: 'Confidential AI Support Companion',
    aiGuideTip: 'Learn as you use: Ask anything about safety, medical care within 72 hours, emotional grounding, or how to use this platform. Responses are private and never shared.',
    aiInputPlaceholder: 'Ask calmly in your language or use voice input...',
    aiSendBtn: 'Send',
    aiStarter1: 'I feel unsafe right now. What should I do first?',
    aiStarter2: 'What confidential medical care should I seek after an assault?',
    aiStarter3: 'How do SOS and confidential reporting protect my privacy?',
    aiStarter4: 'How do I create a safety plan with my children?',

    responderTitle: 'Action Taker Response Center',
    responderSosTab: 'Live SOS Alerts',
    responderReportsTab: 'Incident Reports',
    responderAdminTab: 'Agency Verification',
    acknowledgeBtn: 'Acknowledge',
    markRespondingBtn: 'Dispatch / Responding',
    markResolvedBtn: 'Mark Resolved',
    responderNotePlaceholder: 'Send a calm status update or instructions to survivor...',
    noActiveAlerts: 'No alerts currently assigned to your agency.',
    openMapLabel: 'Open Location Coordinates',

    a11yTitle: 'Accessibility & Visual Support',
    a11ySubtitle: 'Adjust contrast, text size, audio narration, and motion for comfortable access.',
    a11yHighContrast: 'High Contrast Mode (Pure Black & Bright Light Red)',
    a11yTextSize: 'Text Size',
    a11yNormal: 'Standard',
    a11yLarge: 'Large',
    a11yExtraLarge: 'Extra Large',
    a11yVoiceGuidance: 'Audio Read-Aloud Support',
    a11yReducedMotion: 'Reduce Motion & Animations',
    a11yShortcutNote: 'Keyboard shortcut: Press Escape (Esc) anywhere for instant Quick Exit back to the cycle calendar.',
    closeBtn: 'Close',
  },

  am: {
    brandCover: 'ሰላም ሳይክል',
    skipToContent: 'ወደ ዋናው ይዘት ይለፉ',
    quickExit: 'ፈጣን መውጫ',
    quickExitHint: 'ወደ ቀን መቁጠሪያው በፍጥነት ለመመለስ Esc ይጫኑ ወይም እዚህ ጠቅ ያድርጉ',
    accessibilityBtn: 'ተደራሽነት',
    languageLabel: 'ቋንቋ',
    reportNowBtn: 'አሁን ሪፖርት ያድርጉ',
    responderLoginBtn: 'የምላሽ ሰጪዎች መግቢያ',

    coverNavCalendar: 'ቀን መቁጠሪያ',
    coverNavLog: 'ዕለታዊ ምዝገባ',
    coverNavInsights: 'መረጃዎች',
    coverTitle: 'የወር አበባ እና የጤና ቀን መቁጠሪያ',
    coverSubtitle: 'ዕለታዊ የጤና ሁኔታዎን እና የዑደት ቀናትን በሚስጥር በስልክዎ ይከታተሉ።',
    cycleDayLabel: 'የዛሬው የዑደት ቀን',
    nextPeriodLabel: 'ቀጣይ የወር አበባ ግምት',
    fertileWindowLabel: 'ለም ቀናት',
    cyclePhaseMenstrual: 'የወር አበባ ጊዜ',
    cyclePhaseFollicular: 'የማገገም ጊዜ',
    cyclePhaseOvulation: 'የእንቁላል መውጫ ጊዜ',
    cyclePhaseLuteal: 'የቅድመ-ወር አበባ ጊዜ',
    daysUnit: 'ቀናት',
    dailyWellnessTitle: 'ዕለታዊ የጤና ምዝገባ',
    flowLabel: 'የፍሰት መጠን',
    flowNone: 'የለም',
    flowLight: 'ቀላል',
    flowMedium: 'መካከለኛ',
    flowHeavy: 'ከባድ',
    crampsLabel: 'የህመም ስሜት',
    moodLabel: 'ስሜት እና ጉልበት',
    hydrationLabel: 'የውሃ ብርጭቆዎች',
    saveWellnessBtn: 'ምዝገባውን አስቀምጥ',
    savedNotice: 'በመሳሪያዎ ላይ ተቀምጧል።',
    cycleSettingsTitle: 'የዑደት ቅንብሮች',
    cycleLengthLabel: 'የዑደት ርዝመት (ቀናት)',
    periodLengthLabel: 'የወር አበባ ቀናት',
    lastStartLabel: 'የመጨረሻው የጀመረበት ቀን',
    quickHealthTipsTitle: 'የጤና ምክሮች',
    quickHealthTip1: 'በመጀመሪያዎቹ 4 ቀናት በቂ ውሃ መጠጣት እና በብረት የበለጸጉ ምግቦችን መመገብ ድካምን ይቀንሳል።',
    quickHealthTip2: 'በቂ እንቅልፍ ማግኘት የሆርሞን ሚዛንን ለመጠበቅ ይረዳል።',
    quickHealthTip3: 'አስቸኳይ ሚስጥራዊ እርዳታ ከፈለጉ ከላይ ያለውን "አሁን ሪፖርት ያድርጉ" ይጫኑ።',

    gateTitle: 'ሚስጥራዊ የድጋፍ መግቢያ',
    gateSubtitle: 'መረጃዎ በጥብቅ የተጠበቀ ነው። ለመጀመሪያ ጊዜ መለያ ይፍጠሩ፤ ከዚያ በኋላ በፓስኪ (Passkey) ይግቡ።',
    confidentialBadge: 'በጥብቅ ሚስጥራዊ · የተጠበቀ',
    signInGoogleBtn: 'መለያ ለመፍጠር ወይም ለመግባት ይጫኑ',
    signOutBtn: 'መለያ ቀይር',
    backToCalendarBtn: 'ወደ ቀን መቁጠሪያው ተመለስ',
    chooseRoleTitle: 'የመለያ አይነት ይምረጡ',
    roleSurvivorTitle: 'የተጎጂ ድጋፍ መለያ',
    roleSurvivorDesc: 'በግል ፓስኪ የSOS አደጋ ጥሪ፣ ሚስጥራዊ ሪፖርት፣ የደህንነት እቅድ እና AI ድጋፍ ያግኙ።',
    rolePoliceTitle: 'የፖሊስ ምላሽ ክፍል',
    rolePoliceDesc: 'ለፖሊስ የተላኩ የአደጋ SOS ጥሪዎችን እና ሪፖርቶችን በቀጥታ ይቀበሉ።',
    roleHealthTitle: 'የጤና ጣቢያ ቡድን',
    roleHealthDesc: 'አስቸኳይ የሕክምና ጥሪዎችን እና ሚስጥራዊ ሪፈራሎችን ይቀበሉ።',
    aliasLabel: 'ሚስጥራዊ መጠሪያ ስም (እውነተኛ ስም አያስፈልግም)',
    aliasPlaceholder: 'ለምሳሌ፡ ሰላም-01',
    createPasskeyLabel: 'ፈጣን ፓስኪ ይፍጠሩ (4-12 ቁምፊዎች)',
    createPasskeyHint: 'በቀጣይ ሲመለሱ በፍጥነት ለመግባት ይህንን ፓስኪ ይጠቀሙ።',
    confirmPasskeyLabel: 'ፓስኪውን ያረጋግጡ',
    enableBiometricLabel: 'የጣት አሻራ ወይም የፊት መለያ (Biometric Passkey) ያገናኙ',
    emergencyNameLabel: 'የሚታመን ሰው ስም (አማራጭ)',
    emergencyPhoneLabel: 'የሚታመን ሰው ስልክ (አማራጭ)',
    agencyNameLabel: 'የፖሊስ ጣቢያ ወይም የጤና ጣቢያ ስም',
    regionLabel: 'ከተማ / ክልል',
    verificationCodeLabel: 'የተቋም ማረጋገጫ ኮድ (ካለዎት)',
    verificationCodeHint: 'ከአስተባባሪ የተሰጠ ኮድ ያስገቡ ወይም ለፈቃድ ጥያቄ ባዶ ይተዉት።',
    badgeIdLabel: 'የባጅ ወይም የፍቃድ መለያ ቁጥር',
    completeSetupBtn: 'አስቀምጥና ግባ',
    unlockVaultTitle: 'ፓስኪዎን ያስገቡ',
    unlockVaultSubtitle: 'ሚስጥራዊ የድጋፍ ገጽዎ ተቆልፏል። ለመቀጠል ፓስኪዎን ያስገቡ።',
    enterPasskeyLabel: 'ፓስኪ',
    unlockBtn: 'ክፈት',
    unlockBiometricBtn: 'በመሳሪያ Biometric ፓስኪ ክፈት',
    invalidPasskeyError: 'ፓስኪው ትክክል አይደለም። እባክዎ እንደገና ይሞክሩ።',
    pendingApprovalTitle: 'የፈቃድ ማረጋገጫ በመጠባበቅ ላይ',
    pendingApprovalDesc: 'የተጎጂዎችን ሚስጥር ለመጠበቅ የፖሊስ ወይም የጤና ጣቢያ መለያዎ በአስተዳዳሪ እየተረጋገጠ ነው።',

    navSos: 'SOS አደጋ',
    navReport: 'ሪፖርት',
    navPlan: 'የደህንነት እቅድ',
    navAi: 'AI አጋዥ',
    learnBannerTitle: 'ቀላል መመሪያ',
    readAloudBtn: 'በድምፅ ስማ',
    stopReadingBtn: 'ድምፅ አቁም',

    sosTitle: 'አስቸኳይ የSOS አደጋ ጥሪ',
    sosGuideTip: 'እንዴት እንደሚሰራ፡ ፖሊስን፣ ጤና ጣቢያን ወይም ሁለቱንም ይምረጡ። ፈቃድ ከሰጡ የቀጥታ መገኛ ቦታዎ (GPS) በሚስጥር ለረዳቶች ይደርሳል።',
    sosPrimaryBtn: 'አስቸኳይ SOS መልዕክት ላክ',
    sosSendingBtn: 'በመላክ ላይ...',
    sosCancelBtn: 'ደህና ነኝ / ጥሪውን አቁም',
    sosActiveTitle: 'ንቁ የSOS ጥሪ',
    sosNotifyPolice: 'ፖሊስን አሳውቅ',
    sosNotifyHealth: 'ጤና ጣቢያን አሳውቅ',
    locationPermissionTitle: 'የቀጥታ መገኛ ቦታ (ፈቃድ ያስፈልጋል)',
    locationShareBtn: 'ፈቃድ ስጥና ቦታ አጋራ',
    locationStopBtn: 'ቦታ ማጋራት አቁም',
    locationGrantedText: 'መገኛ ቦታዎ ለተመረጡት ረዳቶች በሚስጥር ተያይዟል።',
    locationDeniedText: 'የቦታ ፈቃድ አልተሰጠም። ያለ ቦታ መረጃ SOS ወይም ሪፖርት መላክ ይችላሉ።',
    locationNotSharedText: 'መገኛ ቦታዎ አሁን በሚስጥር ተደብቋል።',
    hotlinesTitle: 'አስቸኳይ የስልክ መስመሮች',
    hotlinePolice: 'ፖሊስ: 991',
    hotlineAmbulance: 'አምቡላንስ / ቀይ መስቀል: 907',
    hotlineShelter: 'የሴቶች እና ህጻናት ድጋፍ: 7711',

    reportTitle: 'ሚስጥራዊ የጥቃት ሪፖርት',
    reportGuideTip: 'እየተጠቀሙ ይማሩ፡ ሪፖርትዎን ማን እንደሚያየው እርስዎ ይወስናሉ—ፖሊስ፣ ጤና ጣቢያ፣ ሁለቱም ወይም በግልዎ ብቻ ማስቀመጥ ይችላሉ።',
    categoryLabel: 'የጥቃቱ አይነት',
    catPhysical: 'አካላዊ ጥቃት',
    catSexual: 'ጾታዊ ጥቃት',
    catEmotional: 'ስነ-ልቦናዊ ጥቃት',
    catEconomic: 'ኢኮኖሚያዊ ጫና',
    catDigital: 'የበይነመረብ ትንኮሳ',
    catOther: 'ሌላ ጥቃት',
    urgencyLabel: 'የአስቸኳይነት ደረጃ',
    urgImmediate: 'አስቸኳይ አደጋ ላይ ነኝ',
    urgMedical: 'አስቸኳይ ሕክምና ያስፈልጋል',
    urgDocumenting: 'አሁን ደህና ነኝ · ለመመዝገብ',
    routeToLabel: 'ሪፖርቱ ለማን ይላክ?',
    routePolice: 'ለፖሊስ ብቻ',
    routeHealth: 'ለጤና ጣቢያ ብቻ',
    routeBoth: 'ለፖሊስ እና ለጤና ጣቢያ',
    routePrivate: 'በግል ማህደሬ ብቻ አስቀምጥ',
    anonymousToggleLabel: 'ማንነቴን ደብቅ (ሚስጥራዊ ስም ብቻ ይታይ)',
    descriptionLabel: 'የተፈጸመው ሁኔታ',
    descriptionPlaceholder: 'የተፈጠረውን በቃላትዎ ይጻፉ ወይም በድምፅ ይናገሩ...',
    dictateBtn: 'በድምፅ ጻፍ',
    listeningBtn: 'እየሰማሁ ነው...',
    organizeAiBtn: 'ጽሑፉን በAI አስተካክል',
    submitReportBtn: 'ሚስጥራዊ ሪፖርት ላክ',
    myReportsTitle: 'የላኩት ሪፖርቶች',
    noReportsYet: 'እስካሁን የተላከ ሪፖርት የለም።',
    statusSubmitted: 'ተልኳል',
    statusAcknowledged: 'ታይቷል',
    statusResponding: 'እርዳታ እየመጣ ነው',
    statusResolved: 'ተፈቷል',
    statusActive: 'ንቁ',
    statusCancelled: 'ተሰርዟል',

    planTitle: 'የግል የደህንነት እና የድጋፍ እቅድ',
    planGuideTip: 'እየተጠቀሙ ይማሩ፡ ደህንነቱ የተጠበቀ ቦታ፣ የሚታመን ሰው፣ ሚስጥራዊ የምልክት ቃል እና አስፈላጊ ሰነዶችን አስቀድመው ያዘጋጁ።',
    safePlaceLabel: 'መሄድ የሚችሉበት ደህንነቱ የተጠበቀ ቦታ',
    trustedPersonLabel: 'የሚያምኑት ጓደኛ ወይም ዘመድ',
    codeWordLabel: 'ሚስጥራዊ ቃል (እርዳታ ላኩ ማለት)',
    essentialsTitle: 'አስፈላጊ ቁሳቁሶች ዝርዝር',
    savePlanBtn: 'የደህንነት እቅዱን አስቀምጥ',
    aiPlanTitle: 'በAI የተዘጋጀ የግል እቅድ',
    aiPlanSituationLabel: 'ያሉበትን ሁኔታ በአጭሩ ይግለጹ',
    aiPlanLivingLabel: 'የመኖሪያ ሁኔታ',
    aiPlanDependentsLabel: 'የሚጠብቋቸው ልጆች ወይም ቤተሰብ አሉኝ',
    generateAiPlanBtn: 'የግል የደህንነት እቅድ ፍጠር',

    aiTitle: 'ሚስጥራዊ የAI ድጋፍ አማካሪ',
    aiGuideTip: 'እየተጠቀሙ ይማሩ፡ ስለ ደህንነት፣ በ72 ሰዓት ውስጥ ስለሚደረግ ሕክምና ወይም አጠቃቀም ማንኛውንም ጥያቄ ይጠይቁ።',
    aiInputPlaceholder: 'በቋንቋዎ ይጠይቁ ወይም በድምፅ ይናገሩ...',
    aiSendBtn: 'ላክ',
    aiStarter1: 'አሁን ፍርሃት ተሰምቶኛል፤ መጀመሪያ ምን ላድርግ?',
    aiStarter2: 'ከጥቃት በኋላ ምን ዓይነት ሚስጥራዊ ሕክምና ማግኘት አለብኝ?',
    aiStarter3: 'SOS እና ሪፖርቱ ሚስጥሬን እንዴት ይጠብቃሉ?',
    aiStarter4: 'ከልጆቼ ጋር የደህንነት እቅድ እንዴት ልስራ?',

    responderTitle: 'የምላሽ ሰጪዎች መቆጣጠሪያ ማዕከል',
    responderSosTab: 'ቀጥታ SOS ጥሪዎች',
    responderReportsTab: 'የጥቃት ሪፖርቶች',
    responderAdminTab: 'የተቋማት ማረጋገጫ',
    acknowledgeBtn: 'ተቀብያለሁ',
    markRespondingBtn: 'በመሄድ ላይ ነን',
    markResolvedBtn: 'ተጠናቋል',
    responderNotePlaceholder: 'ለተጎጂው መልዕክት ወይም መመሪያ ይላኩ...',
    noActiveAlerts: 'ለተቋምዎ የተላከ አዲስ ማንቂያ የለም።',
    openMapLabel: 'መገኛ ቦታን በካርታ ክፈት',

    a11yTitle: 'ተደራሽነት እና የዕይታ ድጋፍ',
    a11ySubtitle: 'ለምቾትዎ ንፅፅርን፣ የጽሑፍ መጠንን እና የድምፅ ንባብን ያስተካክሉ።',
    a11yHighContrast: 'ከፍተኛ ንፅፅር (ጥቁር እና ነጭ)',
    a11yTextSize: 'የጽሑፍ መጠን',
    a11yNormal: 'መደበኛ',
    a11yLarge: 'ትልቅ',
    a11yExtraLarge: 'በጣም ትልቅ',
    a11yVoiceGuidance: 'የድምፅ ንባብ ድጋፍ',
    a11yReducedMotion: 'እንቅስቃሴዎችን ቀንስ',
    a11yShortcutNote: 'የቁልፍ ሰሌዳ አቋራጭ፡ በማንኛውም ጊዜ Escape (Esc) በመጫን ወደ ቀን መቁጠሪያው ይመለሱ።',
    closeBtn: 'ዝጋ',
  },

  om: {
    brandCover: 'Selam Cycle',
    skipToContent: 'Gara qabiyyee ijoo darbi',
    quickExit: 'Bahiinsa Ariifataa',
    quickExitHint: 'Gara kaaleendarii deebi\'uuf Esc cuqaasi ykn as tuqi',
    accessibilityBtn: 'Dhaqqabamummaa',
    languageLabel: 'Afaan',
    reportNowBtn: 'Amma Gabaasi',
    responderLoginBtn: 'Seensa Deebii Kennitootaa',

    coverNavCalendar: 'Kaaleendarii',
    coverNavLog: 'Galmee Guyyaa',
    coverNavInsights: 'Hubannoo',
    coverTitle: 'Kaaleendarii Marsaa Laguu fi Fayyaa',
    coverSubtitle: 'Haala fayyaa guyyaa fi marsaa laguu keetii iccitiidhaan bilbila kee irratti hordofi.',
    cycleDayLabel: 'Guyyaa Marsaa Ammaa',
    nextPeriodLabel: 'Tilmaama Marsaa Itti Aanu',
    fertileWindowLabel: 'Guyyoota Gabaa',
    cyclePhaseMenstrual: 'Yeroo Laguu',
    cyclePhaseFollicular: 'Yeroo Haaromsaa',
    cyclePhaseOvulation: 'Yeroo Ovuleeshinii',
    cyclePhaseLuteal: 'Yeroo Lutiiyaal',
    daysUnit: 'guyyoota',
    dailyWellnessTitle: 'Galmee Fayyaa Guyyaa',
    flowLabel: 'Sadarkaa Dhangala\'aa',
    flowNone: 'Hin jiru',
    flowLight: 'Salphaa',
    flowMedium: 'Giddugaleessa',
    flowHeavy: 'Cimaa',
    crampsLabel: 'Dhukkubbii Garaa',
    moodLabel: 'Miiraa fi Humna',
    hydrationLabel: 'Bishaan Dhugame',
    saveWellnessBtn: 'Galmee Olkaa\'i',
    savedNotice: 'Bilbila kee irratti olkaa\'ameera.',
    cycleSettingsTitle: 'Qindaa\'ina Marsaa',
    cycleLengthLabel: 'Dheerina Marsaa (guyyoota)',
    periodLengthLabel: 'Guyyoota Laguu',
    lastStartLabel: 'Guyyaa Jalqabaa Dhumaa',
    quickHealthTipsTitle: 'Gorsa Fayyaa',
    quickHealthTip1: 'Guyyoota jalqabaa 4 keessatti bishaan gahaa dhuguu fi nyaata ayiranii qabu nyaachuun dadhabbii hir\'isa.',
    quickHealthTip2: 'Hirriba gahaa rafuun madaallii hormoonii eeguuf gargaara.',
    quickHealthTip3: 'Gargaarsa iccitii ariifataa yoo barbaadde qabduu "Amma Gabaasi" jedhu tuqi.',

    gateTitle: 'Seensa Eegumsa Iccitii',
    gateSubtitle: 'Iccitiin kee guutummaatti eegama. Yeroo jalqabaaf herrega bani; sana booda paaskiidhaan seeni.',
    confidentialBadge: 'Iccitii Cimaa · Eegamaa',
    signInGoogleBtn: 'Herrega Banuuf ykn Seenuuf Tuqi',
    signOutBtn: 'Herrega Jijjiiri',
    backToCalendarBtn: 'Gara Kaaleendariitti Deebi\'i',
    chooseRoleTitle: 'Gahee Herrega Keetii Filadhu',
    roleSurvivorTitle: 'Herrega Deeggarsa Miidhamaa',
    roleSurvivorDesc: 'Paaskii dhuunfaatiin SOS ariifataa, gabaasa iccitii, karoora nageenyaa fi gorsa AI argadhu.',
    rolePoliceTitle: 'Koree Deebii Poolisii',
    rolePoliceDesc: 'Waamicha SOS ariifataa fi gabaasa poolisiitti ergame kallattiin fudhadhu.',
    roleHealthTitle: 'Garee Buufata Fayyaa',
    roleHealthDesc: 'Yaala fayyaa ariifataa fi ergaa iccitii buufata fayyaa fudhadhu.',
    aliasLabel: 'Maqaa Iccitii (Maqaan dhugaa hin barbaachisu)',
    aliasPlaceholder: 'Fakkeenya: Selam-01',
    createPasskeyLabel: 'Paaskii Ariifataa Uumi (qubee 4-12)',
    createPasskeyHint: 'Yeroo itti aanu dhuftu dafanii seenuuf paaskii kana fayyadami.',
    confirmPasskeyLabel: 'Paaskii Mirkaneessi',
    enableBiometricLabel: 'Quba ykn Fuulaan banuu (Biometric) walqabsiisi',
    emergencyNameLabel: 'Maqaa Nama Amanamaa (Filannoo)',
    emergencyPhoneLabel: 'Bilbila Nama Amanamaa (Filannoo)',
    agencyNameLabel: 'Maqaa Buufata Poolisii ykn Fayyaa',
    regionLabel: 'Magaalaa / Naannoo',
    verificationCodeLabel: 'Koodii Mirkaneessaa Dhaabbataa',
    verificationCodeHint: 'Koodii qindeessaa irraa kenname galchi ykn mirkaneessa eeggachuuf duwwaa dhiisi.',
    badgeIdLabel: 'Lakkoofsa Eenyummaa Hojii',
    completeSetupBtn: 'Olkaa\'i & Seeni',
    unlockVaultTitle: 'Paaskii Kee Galchi',
    unlockVaultSubtitle: 'Iddoon deeggarsa iccitii kee cufameera. Itti fufuuf paaskii kee galchi.',
    enterPasskeyLabel: 'Paaskii',
    unlockBtn: 'Bani',
    unlockBiometricBtn: 'Biometric Meeshaatiin Bani',
    invalidPasskeyError: 'Paaskiichi sirrii miti. Maaloo irra deebi\'ii yaali.',
    pendingApprovalTitle: 'Mirkaneessi Eegamaa Jira',
    pendingApprovalDesc: 'Iccitii miidhamtootaa eeguuf gaaffiin herrega Poolisii ykn Fayyaa mirkaneessa bulchaa eegaa jira.',

    navSos: 'SOS Ariifataa',
    navReport: 'Gabaasa',
    navPlan: 'Karoora Nageenyaa',
    navAi: 'Gorsaa AI',
    learnBannerTitle: 'Qajeelfama Salphaa',
    readAloudBtn: 'Sagaleen Dhaga\'i',
    stopReadingBtn: 'Sagalee Dhaabi',

    sosTitle: 'Waamicha Ariifataa SOS',
    sosGuideTip: 'Akkamitti hojjeta: Poolisii, Buufata Fayyaa, ykn lamaanuu filadhu. Hayyama yoo kennite iddoon kee kallattiin (GPS) iccitiidhaan gargaartotaaf ergama.',
    sosPrimaryBtn: 'Ergaa SOS Ariifataa Ergi',
    sosSendingBtn: 'Ergamaa jira...',
    sosCancelBtn: 'Nagaadha / Waamicha Dhaabi',
    sosActiveTitle: 'SOS Hojii Irra Jira',
    sosNotifyPolice: 'Poolisii Beeksisu',
    sosNotifyHealth: 'Buufata Fayyaa Beeksisu',
    locationPermissionTitle: 'Iddoo Kallattii (Hayyama Barbaachisa)',
    locationShareBtn: 'Hayyama Kenni & Iddoo Qoodi',
    locationStopBtn: 'Iddoo Qooduu Dhaabi',
    locationGrantedText: 'Iddoon kee gargaartota filatamaniif iccitiidhaan qoodameera.',
    locationDeniedText: 'Hayyamni iddoo hin kennamne. Iddoo malees SOS ykn gabaasa erguu dandeessa.',
    locationNotSharedText: 'Iddoon kee amma dhokataadha.',
    hotlinesTitle: 'Sarara Bilbila Ariifataa',
    hotlinePolice: 'Poolisii: 991',
    hotlineAmbulance: 'Ambulaansii / Fannoo Diimaa: 907',
    hotlineShelter: 'Sarara Deeggarsa Dubartootaa: 7711',

    reportTitle: 'Gabaasa Iccitii',
    reportGuideTip: 'Fayyadamaa baradhu: Gabaasa kee eenyu akka argu si\'i murteessa—Poolisii, Buufata Fayyaa, lamaanuu, ykn dhuunfaa keetti qofa olkaa\'i.',
    categoryLabel: 'Gosa Miidhaa',
    catPhysical: 'Miidhaa Qaamaa',
    catSexual: 'Miidhaa Saalaa',
    catEmotional: 'Miidhaa Xiin-sammuu',
    catEconomic: 'Dhiibbaa Diinagdee',
    catDigital: 'Miidhaa Intarneetii',
    catOther: 'Kan Biraa',
    urgencyLabel: 'Sadarkaa Ariifannaa',
    urgImmediate: 'Balaa Battalaa Keessa Jira',
    urgMedical: 'Yaala Fayyaa Ariifataa Barbaada',
    urgDocumenting: 'Amma Nagaadha · Galmeessuuf',
    routeToLabel: 'Gabaasni Eenyuuf Ergamu?',
    routePolice: 'Poolisii Qofaaf',
    routeHealth: 'Buufata Fayyaa Qofaaf',
    routeBoth: 'Poolisii fi Buufata Fayyaaf',
    routePrivate: 'Dhuunfaa Kootti Qofa Olkaa\'i',
    anonymousToggleLabel: 'Maqaa Dhoksuun Ergi (Maqaa iccitii qofa agarsiisi)',
    descriptionLabel: 'Waan Ta\'e',
    descriptionPlaceholder: 'Waan mudate jecha keetiin barreessi ykn sagaleen dubbadhu...',
    dictateBtn: 'Sagaleen Galchi',
    listeningBtn: 'Dhaggeeffachaa jira...',
    organizeAiBtn: 'AI dhaan Qindeessi',
    submitReportBtn: 'Gabaasa Iccitii Ergi',
    myReportsTitle: 'Gabaasota Koo',
    noReportsYet: 'Hanga ammaatti gabaasni hin ergamne.',
    statusSubmitted: 'Ergameera',
    statusAcknowledged: 'Fudhatameera',
    statusResponding: 'Deebiin Kennameera',
    statusResolved: 'Furmata Argateera',
    statusActive: 'Hojii Irra',
    statusCancelled: 'Haqameera',

    planTitle: 'Karoora Deeggarsa fi Nageenyaa',
    planGuideTip: 'Fayyadamaa baradhu: Iddoo nageenyaa, nama amanamaa, jecha iccitii fi waraqaa barbaachisoo dursee qopheessi.',
    safePlaceLabel: 'Iddoo Nageenyaa Itti Deemamu',
    trustedPersonLabel: 'Michuu ykn Fira Amanamaa',
    codeWordLabel: 'Jecha Iccitii (gargaarsa ergi jechuu)',
    essentialsTitle: 'Meeshaalee Ariifataa Qopheessuu',
    savePlanBtn: 'Karoora Olkaa\'i',
    aiPlanTitle: 'Karoora Dhuunfaa AI dhaan Qopheessi',
    aiPlanSituationLabel: 'Haala keessa jirtu gabaabsii ibsi',
    aiPlanLivingLabel: 'Haala jireenyaa',
    aiPlanDependentsLabel: 'Ijoollee ykn maatiin eegu qaba',
    generateAiPlanBtn: 'Karoora Nageenyaa Uumi',

    aiTitle: 'Gorsaa Deeggarsa Iccitii AI',
    aiGuideTip: 'Fayyadamaa baradhu: Waa\'ee nageenyaa, yaala sa\'aatii 72 keessaa fi fayyadama marsariitii kanaa gaafadhu.',
    aiInputPlaceholder: 'Afaan keetiin gaafadhu ykn sagaleen dubbadhu...',
    aiSendBtn: 'Ergi',
    aiStarter1: 'Amma baay\'ee sodaadheera. Jalqaba maal godhu?',
    aiStarter2: 'Miidhaa booda yaala fayyaa iccitii akkamiin argadha?',
    aiStarter3: 'SOS fi gabaasni iccitii koo akkamitti eegu?',
    aiStarter4: 'Ijoollee koo waliin karoora nageenyaa akkamitti qopheessa?',

    responderTitle: 'Giddugala Deebii Kennitootaa',
    responderSosTab: 'Waamicha SOS Kallattii',
    responderReportsTab: 'Gabaasota Miidhaa',
    responderAdminTab: 'Mirkaneessa Dhaabbilee',
    acknowledgeBtn: 'Fudhadheera',
    markRespondingBtn: 'Deemaa Jirra',
    markResolvedBtn: 'Xumurameera',
    responderNotePlaceholder: 'Miidhamaaf dhaamsa tasgabbeessaa ergi...',
    noActiveAlerts: 'Yeroo ammaa waamichi dhaabbata keessaniif ergame hin jiru.',
    openMapLabel: 'Iddoo Kaartaa Irratti Bani',

    a11yTitle: 'Dhaqqabamummaa fi Deeggarsa Ijaa',
    a11ySubtitle: 'Ifa, guddina barreeffamaa fi dubbisa sagalee haala siif mijatuun sirreessi.',
    a11yHighContrast: 'Garaagarummaa Halluu Cimaa (Gurraacha fi Adii)',
    a11yTextSize: 'Guddina Barreeffamaa',
    a11yNormal: 'Idilee',
    a11yLarge: 'Guddaa',
    a11yExtraLarge: 'Baay\'ee Guddaa',
    a11yVoiceGuidance: 'Deeggarsa Dubbisa Sagalee',
    a11yReducedMotion: 'Sochii Hir\'isi',
    a11yShortcutNote: 'Qaxxaamura: Bakka kamirraayyuu Escape (Esc) cuqaasuun gara kaaleendarii deebi\'i.',
    closeBtn: 'Cufi',
  },

  aa: {
    brandCover: 'Selam Cycle',
    skipToContent: 'Adda fan tab',
    quickExit: 'Sissik Yawqa',
    quickExitHint: 'Kalandar fan gacuh Esc xukkut way hinnay akkel xukkut',
    accessibilityBtn: 'Geyto',
    languageLabel: 'Af',
    reportNowBtn: 'Away Warsis',
    responderLoginBtn: 'Gacsa Caxah Culma',

    coverNavCalendar: 'Kalandar',
    coverNavLog: 'Ayro Kutba',
    coverNavInsights: 'Oyti',
    coverTitle: 'Sayyo Qafiyat Kee Kalandar',
    coverSubtitle: 'Ku ayro qafiyat kee maro siriqle gurral isih telefoonal katay.',
    cycleDayLabel: 'Awayih Ayro',
    nextPeriodLabel: 'Ciggiila Maro',
    fertileWindowLabel: 'Xalayti Wakti',
    cyclePhaseMenstrual: 'Sayyo Qabali Wakti',
    cyclePhaseFollicular: 'Qusba Wakti',
    cyclePhaseOvulation: 'Ovuleeshin Wakti',
    cyclePhaseLuteal: 'Lutiyaal Wakti',
    daysUnit: 'ayroora',
    dailyWellnessTitle: 'Ayro Qafiyat Kutba',
    flowLabel: 'Gexxi Caddo',
    flowNone: 'Maleyna',
    flowLight: 'Xaqqi',
    flowMedium: 'Fanteena',
    flowHeavy: 'Qilsi',
    crampsLabel: 'Baga Biyak',
    moodLabel: 'Niyyat Kee Qandi',
    hydrationLabel: 'Leeyti Koob',
    saveWellnessBtn: 'Kutba Daabis',
    savedNotice: 'Isih aalal daabisimeh.',
    cycleSettingsTitle: 'Maroh Massoyso',
    cycleLengthLabel: 'Maroh Dheerina (ayroora)',
    periodLengthLabel: 'Qabali Ayroora',
    lastStartLabel: 'Elle Qimbime Ayro',
    quickHealthTipsTitle: 'Qafiyat Fayda',
    quickHealthTip1: 'Qimbô 4 ayrooray addal lee mango maqba kee maqaro maaqo biyak salcissa.',
    quickHealthTip2: 'Meqe xinto hormoon madaallih qokolta.',
    quickHealthTip3: 'Sissik siriqle catoo faxxek "Away Warsis" xukkut.',

    gateTitle: 'Siriqle Dacayri Culma',
    gateSubtitle: 'Ku oyti siriqle gurral dacarsimta. Qimbô addah akkaawunt hadlis; ciggiilak Paaskii luk cul.',
    confidentialBadge: 'Siriqle · Dacarsime',
    signInGoogleBtn: 'Akkaawunt Hadlisuh way Culuh Xukkut',
    signOutBtn: 'Akkaawunt Kors',
    backToCalendarBtn: 'Kalandar Fan Gac',
    chooseRoleTitle: 'Akkaawunt Qayno Door',
    roleSurvivorTitle: 'Qokol Geytoh Akkaawunt',
    roleSurvivorDesc: 'Isih Paaskiil sissik SOS, siriqle waris, nagaale ikraaro kee AI catoo gey.',
    rolePoliceTitle: 'Poolis Gacsa Butta',
    rolePoliceDesc: 'Poolisih rubsime sissik SOS kee waris oyti uddurih gey.',
    roleHealthTitle: 'Qafiyat Buxah Butta',
    roleHealthDesc: 'Sissik qafiyat catoo kee siriqle waris oyti gey.',
    aliasLabel: 'Siriqle Migaq (Numma migaq mafaxxima)',
    aliasPlaceholder: 'Ceelallo: Selam-01',
    createPasskeyLabel: 'Sissik Paaskii Hadlis (4-12 harfi)',
    createPasskeyHint: 'Ciggiila wak sissikuk culuh ta Paaskii xoqoysim.',
    confirmPasskeyLabel: 'Paaskii Diggos',
    enableBiometricLabel: 'Feera way Foocah Paaskii (Biometric) ittat hayis',
    emergencyNameLabel: 'Kibne Marih Migaq (Doorimta)',
    emergencyPhoneLabel: 'Kibne Marih Silki (Doorimta)',
    agencyNameLabel: 'Poolis way Qafiyat Buxah Migaq',
    regionLabel: 'Magaala / Rakaakay',
    verificationCodeLabel: 'Maktabah Diggoysoh Kood',
    verificationCodeHint: 'Kood teellek culis way diggoyso qambaluh foyya cab.',
    badgeIdLabel: 'Taama Iddino Loow',
    completeSetupBtn: 'Daabis Kee Cul',
    unlockVaultTitle: 'Paaskii Culis',
    unlockVaultSubtitle: 'Ku siriqle catoo arooca alifteh tan. Gexuh Paaskii culis.',
    enterPasskeyLabel: 'Paaskii',
    unlockBtn: 'Fak',
    unlockBiometricBtn: 'Biometric Paaskiil Fak',
    invalidPasskeyError: 'Paaskii masaxxa. Qagitaak gabbis.',
    pendingApprovalTitle: 'Diggoyso Qambalal Tan',
    pendingApprovalDesc: 'Siriqle dacayrih Poolis kee Qafiyat akkaawuntit abba diggoyso qambalissa.',

    navSos: 'SOS Sissik',
    navReport: 'Waris',
    navPlan: 'Nagaale Ikraaro',
    navAi: 'AI Cato',
    learnBannerTitle: 'Xaqqi Fayda',
    readAloudBtn: 'Xongorol Obbi',
    stopReadingBtn: 'Xongor Soolis',

    sosTitle: 'Sissik SOS Cato Seeco',
    sosGuideTip: 'Inni taamitta inna: Poolis, Qafiyat Buxa, way nammay door. Idni teceek ku araca (GPS) siriqle gurral catooytah rubtima.',
    sosPrimaryBtn: 'Sissik SOS Waris Rub',
    sosSendingBtn: 'Rubtimaah tan...',
    sosCancelBtn: 'Nagaayow / Seeco Soolis',
    sosActiveTitle: 'Taamitak Tan SOS',
    sosNotifyPolice: 'Poolis Uysub',
    sosNotifyHealth: 'Qafiyat Buxa Uysub',
    locationPermissionTitle: 'Awayih Araca (Idni Faxxinta)',
    locationShareBtn: 'Idni Acuy Kee Arac Rub',
    locationStopBtn: 'Arac Rubiyya Soolis',
    locationGrantedText: 'Ku araca doorimte catooytah siriqlel hayisimeh.',
    locationDeniedText: 'Arac idni mayan. Arac maleh SOS kee waris rubtaamih duudda.',
    locationNotSharedText: 'Ku araca away siriqlel qellimeh yan.',
    hotlinesTitle: 'Sissik Silki Maritte',
    hotlinePolice: 'Poolis: 991',
    hotlineAmbulance: 'Ambulaans / Qasa Masqal: 907',
    hotlineShelter: 'Sayyo Cato Silki: 7711',

    reportTitle: 'Siriqle Waris',
    reportGuideTip: 'Xoqoysimak barit: Ku waris iyya yablem koo doora—Poolis, Qafiyat Buxa, nammay, way isih qelliih daabis.',
    categoryLabel: 'Biyak Qayno',
    catPhysical: 'Xagar Biyak',
    catSexual: 'Jinsi Biyak',
    catEmotional: 'Niyyat Biyak',
    catEconomic: 'Maalu Cabsi',
    catDigital: 'Intarneet Cabsi',
    catOther: 'Aki Biyak',
    urgencyLabel: 'Sissik Caddo',
    urgImmediate: 'Away Balaal An',
    urgMedical: 'Sissik Qafiyat Cato Faxxinta',
    urgDocumenting: 'Away Nagaayow · Kutboh',
    routeToLabel: 'Waris Iyyah Rubtima?',
    routePolice: 'Poolisih Dubuk',
    routeHealth: 'Qafiyat Buxah Dubuk',
    routeBoth: 'Poolis Kee Qafiyat Buxah',
    routePrivate: 'Isih Dubuk Daabis',
    anonymousToggleLabel: 'Migaq Qellis (Siriqle migaq dubuk uysub)',
    descriptionLabel: 'Tekkeh Tan Caagid',
    descriptionPlaceholder: 'Tekkem isih qangooral uktub way xongorol yaab...',
    dictateBtn: 'Xongorol Uktub',
    listeningBtn: 'Obbah an...',
    organizeAiBtn: 'AI Luk Massos',
    submitReportBtn: 'Siriqle Waris Rub',
    myReportsTitle: 'Yi Warisitte',
    noReportsYet: 'Awayih fan waris marubsiminna.',
    statusSubmitted: 'Rubsimeh',
    statusAcknowledged: 'Geytimeh',
    statusResponding: 'Gacsa Gexak Tan',
    statusResolved: 'Furmata Geyeh',
    statusActive: 'Taamitak Tan',
    statusCancelled: 'Duugumeh',

    planTitle: 'Isih Nagaale Kee Cato Ikraaro',
    planGuideTip: 'Xoqoysimak barit: Nagaale araca, kibne mara, siriqle qangara kee waraqitta naharal massos.',
    safePlaceLabel: 'Nagaale Arac Elle Gexan',
    trustedPersonLabel: 'Kibne Kataysa way Mara',
    codeWordLabel: 'Siriqle Qangara (cato rub)',
    essentialsTitle: 'Sissik Duyaayik Listi',
    savePlanBtn: 'Ikraaro Daabis',
    aiPlanTitle: 'AI Luk Isih Ikraaro Hadlis',
    aiPlanSituationLabel: 'Ku caagid xaqqi hayituk uktub',
    aiPlanLivingLabel: 'Manno Caagid',
    aiPlanDependentsLabel: 'Dacayro faxa urru way buxa liyo',
    generateAiPlanBtn: 'Nagaale Ikraaro Hadlis',

    aiTitle: 'Siriqle AI Cato Maro',
    aiGuideTip: 'Xoqoysimak barit: Nagaale, 72 saaqatih qafiyat catoo kee ta websayit xoqoysimiyyah esser.',
    aiInputPlaceholder: 'Isih afal esser way xongorol yaab...',
    aiSendBtn: 'Rub',
    aiStarter1: 'Away meysitak an. Qimbô iyya aboo?',
    aiStarter2: 'Biyak lakal maca qafiyat catoo geyam faxximta?',
    aiStarter3: 'SOS kee waris yi siriqle mannal dacrisan?',
    aiStarter4: 'Yi urru luk nagaale ikraaro mannal abaa?',

    responderTitle: 'Gacsa Kennitootih Fanteena',
    responderSosTab: 'Uddurih SOS Seeco',
    responderReportsTab: 'Waris Oyti',
    responderAdminTab: 'Maktabah Diggoyso',
    acknowledgeBtn: 'Geyeh',
    markRespondingBtn: 'Gexak Nen',
    markResolvedBtn: 'Gaba Kalteh',
    responderNotePlaceholder: 'Niyyat yasqassube oyti rub...',
    noActiveAlerts: 'Awayih wak ku maktabah rubsime seeco mayan.',
    openMapLabel: 'Araca Kaartal Fak',

    a11yTitle: 'Geyto Kee Intih Cato',
    a11ySubtitle: 'Bila, kutbeh nabna kee xongor ikraaris isih door.',
    a11yHighContrast: 'Kaxxa Bila (Data Kee Qado)',
    a11yTextSize: 'Kutbeh Nabna',
    a11yNormal: 'Idilee',
    a11yLarge: 'Nabam',
    a11yExtraLarge: 'Kaxxa Nabam',
    a11yVoiceGuidance: 'Xongor Kiriyaat Cato',
    a11yReducedMotion: 'Angoyya Daggos',
    a11yShortcutNote: 'Sissik gita: Elle taninnonkel Escape (Esc) xukkut kalandar fan gacuh.',
    closeBtn: 'Alif',
  },

  ti: {
    brandCover: 'ሰላም ሳይክል',
    skipToContent: 'ናብ ዋና ትሕዝቶ ሕለፍ',
    quickExit: 'ቅልጡፍ መውጽኢ',
    quickExitHint: 'ናብቲ ዓውደ-ኣዋርሕ ንምምላስ Esc ጠውቑ ወይ ኣብዚ ጠውቑ',
    accessibilityBtn: 'ተበጻሕነት',
    languageLabel: 'ቋንቋ',
    reportNowBtn: 'ሕጂ ጸብጽቡ',
    responderLoginBtn: 'መእተዊ መልሲ ሃብቲ',

    coverNavCalendar: 'ዓውደ-ኣዋርሕ',
    coverNavLog: 'መዓልታዊ መዝገብ',
    coverNavInsights: 'ሓበሬታ',
    coverTitle: 'ናይ ወርሓዊ ጽግያትን ጥዕናን ዓውደ-ኣዋርሕ',
    coverSubtitle: 'መዓልታዊ ኩነታት ጥዕናኹምን ዑደት ጽግያትን ብምስጢር ኣብ ሞባይልኩም ተኸታተሉ።',
    cycleDayLabel: 'ናይ ሎሚ መዓልቲ ዑደት',
    nextPeriodLabel: 'ዝመጽእ ጽግያት ግምት',
    fertileWindowLabel: 'ፍርያም መዓልታት',
    cyclePhaseMenstrual: 'እዋን ጽግያት',
    cyclePhaseFollicular: 'እዋን ምሕዋይ',
    cyclePhaseOvulation: 'እዋን ምውጻእ እንቋቑሖ',
    cyclePhaseLuteal: 'ቅድመ-ጽግያት እዋን',
    daysUnit: 'መዓልታት',
    dailyWellnessTitle: 'መዓልታዊ መዝገብ ጥዕና',
    flowLabel: 'ዓቐን ፍሳስ',
    flowNone: 'የለን',
    flowLight: 'ቀሊል',
    flowMedium: 'ማእከላይ',
    flowHeavy: 'ብዙሕ',
    crampsLabel: 'ቃንዛ ከብዲ',
    moodLabel: 'ስምዒትን ሓይልን',
    hydrationLabel: 'ብርጭቆ ማይ',
    saveWellnessBtn: 'መዝገብ ኣቐምጥ',
    savedNotice: 'ኣብ መሳርሒኹም ተዓቂቡ ኣሎ።',
    cycleSettingsTitle: 'ቅጥዕታት ዑደት',
    cycleLengthLabel: 'ንውሓት ዑደት (መዓልታት)',
    periodLengthLabel: 'መዓልታት ጽግያት',
    lastStartLabel: 'ናይ መወዳእታ ዝጀመረሉ ዕለት',
    quickHealthTipsTitle: 'ምኽሪ ጥዕና',
    quickHealthTip1: 'ኣብተን ቀዳሞት 4 መዓልታት እኹል ማይ ምስታይን ብሓጺን ዝሃብተሙ ምግብታት ምብላዕን ድኻም ይንክይ።',
    quickHealthTip2: 'እኹል ድቃስ ምርካብ ሚዛን ሆርሞን ንምሕላው ይሕግዝ።',
    quickHealthTip3: 'ህጹጽ ምስጢራዊ ሓገዝ እንተደሊኹም ኣብ ላዕሊ ዘሎ "ሕጂ ጸብጽቡ" ጠውቑ።',

    gateTitle: 'ምስጢራዊ መእተዊ ሓለዋ',
    gateSubtitle: 'መረዳእታኹም ብጥብቂ ዝተሓለወ እዩ። ንመጀመርታ ግዜ ኣካውንት ክፈቱ፤ ድሕሪኡ ብፓስኪ (Passkey) እተዉ።',
    confidentialBadge: 'ብጥብቂ ምስጢራዊ · ዝተሓለወ',
    signInGoogleBtn: 'ኣካውንት ንምኽፋት ወይ ንምእታው ጠውቑ',
    signOutBtn: 'ኣካውንት ቀይር',
    backToCalendarBtn: 'ናብ ዓውደ-ኣዋርሕ ተመለስ',
    chooseRoleTitle: 'ዓይነት ኣካውንት ምረጹ',
    roleSurvivorTitle: 'ናይ ተጎዳኢ ሓገዝ ኣካውንት',
    roleSurvivorDesc: 'ብግላዊ ፓስኪ SOS ህጹጽ ጻውዒት፣ ምስጢራዊ ጸብጻብ፣ መደብ ድሕነትን AI ሓገዝን ርኸቡ።',
    rolePoliceTitle: 'ክፍሊ መልሲ ፖሊስ',
    rolePoliceDesc: 'ናብ ፖሊስ ዝተላእኩ ህጹጽ SOS ጻውዒታትን ጸብጻባትን ብቐጥታ ተቐበሉ።',
    roleHealthTitle: 'ጉጅለ ማእከል ጥዕና',
    roleHealthDesc: 'ህጹጽ ሕክምናዊ ጻውዒታትን ምስጢራዊ ሪፈራላትን ተቐበሉ።',
    aliasLabel: 'ምስጢራዊ መጸውዒ ስም (ሓቀኛ ስም ኣየድልን)',
    aliasPlaceholder: 'ንኣብነት፡ ሰላም-01',
    createPasskeyLabel: 'ቅልጡፍ ፓስኪ ፍጠሩ (4-12 ፊደላት)',
    createPasskeyHint: 'ኣብ ዝመጽእ ክትምለሱ ከለኹም ብቕልጡፍ ንምእታው ነዚ ፓስኪ ተጠቐሙ።',
    confirmPasskeyLabel: 'ፓስኪ ኣረጋግጹ',
    enableBiometricLabel: 'ኣሰር ኣጻብዕቲ ወይ መልክዕ (Biometric Passkey) ኣተሓሕዝ',
    emergencyNameLabel: 'ስም እሙን ሰብ (ኣማራጺ)',
    emergencyPhoneLabel: 'ስልኪ እሙን ሰብ (ኣማራጺ)',
    agencyNameLabel: 'ስም መደበር ፖሊስ ወይ ማእከል ጥዕና',
    regionLabel: 'ከተማ / ክልል',
    verificationCodeLabel: 'ናይ ትካል መረጋገጺ ኮድ (እንተሃልዩ)',
    verificationCodeHint: 'ካብ ኣወሃሃዲ ዝተዋህበ ኮድ ኣእትዉ ወይ ፍቓድ ንምሕታት ባዶ ግደፍዎ።',
    badgeIdLabel: 'ቁጽሪ ባጅ ወይ ፍቓድ',
    completeSetupBtn: 'ኣቐምጥን እተውን',
    unlockVaultTitle: 'ፓስኪኹም ኣእትዉ',
    unlockVaultSubtitle: 'ምስጢራዊ ገጽ ሓገዝኩም ተዓጽዩ ኣሎ። ንምቕጻል ፓስኪኹም ኣእትዉ።',
    enterPasskeyLabel: 'ፓስኪ',
    unlockBtn: 'ክፈት',
    unlockBiometricBtn: 'ብመሳርሒ Biometric ፓስኪ ክፈት',
    invalidPasskeyError: 'እቲ ፓስኪ ጌጋ እዩ። በጃኹም ደጊምኩም ፈትኑ።',
    pendingApprovalTitle: 'ምርግጋጽ ፍቓድ ኣብ ምጽባይ',
    pendingApprovalDesc: 'ምስጢር ተጎዳእቲ ንምሕላው ናይ ፖሊስ ወይ ማእከል ጥዕና ኣካውንትኩም ብኣመሓዳሪ ይረጋገጽ ኣሎ።',

    navSos: 'SOS ህጹጽ',
    navReport: 'ጸብጻብ',
    navPlan: 'መደብ ድሕነት',
    navAi: 'AI ሓጋዚ',
    learnBannerTitle: 'ቀሊል መምርሒ',
    readAloudBtn: 'ብድምጺ ስማዕ',
    stopReadingBtn: 'ድምጺ ኣቋርጽ',

    sosTitle: 'ህጹጽ ጻውዒት ሓደጋ SOS',
    sosGuideTip: 'ከመይ ይሰርሕ፡ ፖሊስ፣ ማእከል ጥዕና ወይ ክልቲኦም ምረጹ። ፍቓድ እንተሂብኩም ቀጥታዊ ቦታኹም (GPS) ብምስጢር ንሓገዝቲ ይለኣኽ።',
    sosPrimaryBtn: 'ህጹጽ SOS መልእኽቲ ልኣኽ',
    sosSendingBtn: 'ይለኣኽ ኣሎ...',
    sosCancelBtn: 'ድሓን እየ / ጻውዒት ኣቋርጽ',
    sosActiveTitle: 'ንጡፍ ጻውዒት SOS',
    sosNotifyPolice: 'ፖሊስ ኣፍልጥ',
    sosNotifyHealth: 'ማእከል ጥዕና ኣፍልጥ',
    locationPermissionTitle: 'ቀጥታዊ ቦታ (ፍቓድ የድሊ)',
    locationShareBtn: 'ፍቓድ ሃብን ቦታ ኣካፍልን',
    locationStopBtn: 'ቦታ ምክፋል ኣቋርጽ',
    locationGrantedText: 'ቦታኹም ንዝተመርጹ ሓገዝቲ ብምስጢር ተተሓሒዙ ኣሎ።',
    locationDeniedText: 'ፍቓድ ቦታ ኣይተዋህበን። ብዘይ ቦታ SOS ወይ ጸብጻብ ክትልእኩ ትኽእሉ ኢኹም።',
    locationNotSharedText: 'ቦታኹም ሕጂ ብምስጢር ተሓቢኡ ኣሎ።',
    hotlinesTitle: 'ህጹጽ መስመራት ስልኪ',
    hotlinePolice: 'ፖሊስ: 991',
    hotlineAmbulance: 'ኣምቡላንስ / ቀይሕ መስቀል: 907',
    hotlineShelter: 'ሓገዝ ደቂ ኣንስትዮን ህጻናትን: 7711',

    reportTitle: 'ምስጢራዊ ጸብጻብ ጥቕዓት',
    reportGuideTip: 'እናተጠቐምኩም ተማሃሩ፡ ጸብጻብኩም መን ከም ዝርእዮ ባዕልኹም ትውስኑ—ፖሊስ፣ ማእከል ጥዕና፣ ክልቲኦም ወይ ንበይንኹም ዓቅብዎ።',
    categoryLabel: 'ዓይነት ጥቕዓት',
    catPhysical: 'ኣካላዊ ጥቕዓት',
    catSexual: 'ጾታዊ ጥቕዓት',
    catEmotional: 'ስነ-ልቦናዊ ጥቕዓት',
    catEconomic: 'ቁጠባዊ ጸቕጢ',
    catDigital: 'ናይ ኢንተርነት መጥቃዕቲ',
    catOther: 'ካልእ ጉድኣት',
    urgencyLabel: 'ደረጃ ህጹጽነት',
    urgImmediate: 'ህጹጽ ሓደጋ ኣለኒ',
    urgMedical: 'ህጹጽ ሕክምና የድሊ',
    urgDocumenting: 'ሕጂ ድሓን እየ · ንምምዝጋብ',
    routeToLabel: 'ጸብጻብ ንመን ይለኣኽ?',
    routePolice: 'ንፖሊስ ጥራይ',
    routeHealth: 'ንማእከል ጥዕና ጥራይ',
    routeBoth: 'ንፖሊስን ማእከል ጥዕናን',
    routePrivate: 'ኣብ ግላዊ ማህደረይ ጥራይ ዓቅብ',
    anonymousToggleLabel: 'መንነተይ ሕባእ (ምስጢራዊ ስም ጥራይ ይርአ)',
    descriptionLabel: 'ዝተፈጸመ ኩነታት',
    descriptionPlaceholder: 'ዝተፈጸመ ብቃላትኩም ጸሓፉ ወይ ብድምጺ ተዛረቡ...',
    dictateBtn: 'ብድምጺ ጸሓፍ',
    listeningBtn: 'ይሰምዕ ኣሎ...',
    organizeAiBtn: 'ጽሑፍ ብAI ኣሰናድእ',
    submitReportBtn: 'ምስጢራዊ ጸብጻብ ልኣኽ',
    myReportsTitle: 'ዝለኣኽክዎም ጸብጻባት',
    noReportsYet: 'ክሳብ ሕጂ ዝተላእከ ጸብጻብ የለን።',
    statusSubmitted: 'ተላኢኹ',
    statusAcknowledged: 'ተራእዩ',
    statusResponding: 'ሓገዝ ይመጽእ ኣሎ',
    statusResolved: 'ተፈቲሑ',
    statusActive: 'ንጡፍ',
    statusCancelled: 'ተሰሪዙ',

    planTitle: 'ውልቃዊ መደብ ድሕነትን ደገፍን',
    planGuideTip: 'እናተጠቐምኩም ተማሃሩ፡ ውሑስ ቦታ፣ እሙን ሰብ፣ ምስጢራዊ ቃልን ኣገደስቲ ሰነዳትን ኣቐዲምኩም ኣዳልዉ።',
    safePlaceLabel: 'ክትከድዎ እትኽእሉ ውሑስ ቦታ',
    trustedPersonLabel: 'እሙን ዓርኪ ወይ ዘመድ',
    codeWordLabel: 'ምስጢራዊ ቃል (ሓገዝ ልኣኹ ማለት)',
    essentialsTitle: 'ዝርዝር ኣገደስቲ ኣቑሑት',
    savePlanBtn: 'መደብ ድሕነት ዓቅብ',
    aiPlanTitle: 'ብAI ዝተዳለወ ግላዊ መደብ',
    aiPlanSituationLabel: 'ዘለኹሞ ኩነታት ብሓጺሩ ግለጹ',
    aiPlanLivingLabel: 'ኩነታት መንበሪ',
    aiPlanDependentsLabel: 'ዝሕለዉ ህጻናት ወይ ስድራ ኣለዉኒ',
    generateAiPlanBtn: 'ግላዊ መደብ ድሕነት ፍጠር',

    aiTitle: 'ምስጢራዊ AI ኣማኻሪ ሓገዝ',
    aiGuideTip: 'እናተጠቐምኩም ተማሃሩ፡ ብዛዕባ ድሕነት፣ ኣብ ውሽጢ 72 ሰዓት ዝግበር ሕክምና ወይ ኣጠቓቕማ ሕተቱ።',
    aiInputPlaceholder: 'ብቋንቋኹም ሕተቱ ወይ ብድምጺ ተዛረቡ...',
    aiSendBtn: 'ልኣኽ',
    aiStarter1: 'ሕጂ ፍርሂ ተሰሚዑኒ ኣሎ፤ መጀመርታ እንታይ ክገብር?',
    aiStarter2: 'ድሕሪ ጥቕዓት እንታይ ዓይነት ምስጢራዊ ሕክምና ክረክብ ይግባእ?',
    aiStarter3: 'SOS ከምኡውን ጸብጻብ ምስጢረይ ከመይ ይሕልዉ?',
    aiStarter4: 'ምስ ደቀይ መደብ ድሕነት ከመይ ከዳሉ እኽእል?',

    responderTitle: 'ማእከል መልሲ ወሃብቲ',
    responderSosTab: 'ቀጥታዊ SOS ጻውዒታት',
    responderReportsTab: 'ጸብጻባት ጥቕዓት',
    responderAdminTab: 'ምርግጋጽ ትካላት',
    acknowledgeBtn: 'ተቐቢለዮ',
    markRespondingBtn: 'ንመጽእ ኣለና',
    markResolvedBtn: 'ተዛዚሙ',
    responderNotePlaceholder: 'ንተጎዳኢ መልእኽቲ ወይ መምርሒ ልኣኽ...',
    noActiveAlerts: 'ንትካልኩም ዝተላእከ ሓድሽ መጠንቀቕታ የለን።',
    openMapLabel: 'ቦታ ኣብ ካርታ ክፈት',

    a11yTitle: 'ተበጻሕነትን ናይ ምርኣይ ሓገዝን',
    a11ySubtitle: 'ንምቾትኩም ንጽጽር፣ ዓቐን ጽሑፍን ድምጻዊ ንባብን ኣስተኻኽሉ።',
    a11yHighContrast: 'ልዑል ንጽጽር (ጸሊምን ጻዕዳን)',
    a11yTextSize: 'ዓቐን ጽሑፍ',
    a11yNormal: 'ስሩዕ',
    a11yLarge: 'ዓቢ',
    a11yExtraLarge: 'ኣዝዩ ዓቢ',
    a11yVoiceGuidance: 'ሓገዝ ድምጻዊ ንባብ',
    a11yReducedMotion: 'ምንቅስቓስ ነኪ',
    a11yShortcutNote: 'ኣቋራጭ መፍትሕ፡ ኣብ ዝኾነ እዋን Escape (Esc) ብምጥዋቕ ናብ ዓውደ-ኣዋርሕ ተመለሱ።',
    closeBtn: 'ዕጾ',
  },
};
