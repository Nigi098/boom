export type Language = 'en' | 'am' | 'om' | 'aa' | 'ti';

export type UserRole = 'survivor' | 'police' | 'health_center';

export type VerificationStatus = 'verified' | 'pending';

export interface UserAccount {
  uid: string;
  role: UserRole;
  verificationStatus: VerificationStatus;
  displayAlias: string;
  organizationName?: string;
  region?: string;
  verificationCode?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SurvivorPrivateVault {
  uid: string;
  passkeyHash: string;
  webauthnCredentialId?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  cycleLastStart?: string;
  cycleLength?: number;
  periodLength?: number;
  preferredLanguage?: Language;
  updatedAt?: unknown;
}

export interface SafetyPlan {
  planId: string;
  uid: string;
  safePlace: string;
  trustedPerson: string;
  codeWord: string;
  essentialsChecklist: string[];
  aiGuidance?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type IncidentCategory =
  | 'physical'
  | 'sexual'
  | 'emotional'
  | 'economic'
  | 'digital'
  | 'other';

export type IncidentUrgency = 'immediate' | 'urgent_medical' | 'safe_documenting';

export type ReportStatus = 'submitted' | 'acknowledged' | 'responding' | 'resolved';

export interface IncidentReport {
  reportId: string;
  survivorId: string;
  survivorAlias: string;
  isAnonymous: boolean;
  category: IncidentCategory;
  urgency: IncidentUrgency;
  notifyPolice: boolean;
  notifyHealthCenter: boolean;
  description: string;
  hasLocation: boolean;
  latitude?: number;
  longitude?: number;
  locationAccuracy?: number;
  locationNote?: string;
  status: ReportStatus;
  responderNote?: string;
  assignedResponderId?: string;
  assignedAgency?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type SosStatus = 'active' | 'acknowledged' | 'responding' | 'resolved' | 'cancelled';

export interface SosAlert {
  alertId: string;
  survivorId: string;
  survivorAlias: string;
  notifyPolice: boolean;
  notifyHealthCenter: boolean;
  hasLocation: boolean;
  latitude?: number;
  longitude?: number;
  locationAccuracy?: number;
  status: SosStatus;
  acknowledgedBy?: string;
  acknowledgedAgency?: string;
  responderMessage?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ResponderCode {
  code: string;
  role: 'police' | 'health_center';
  organizationName: string;
  region: string;
  active: boolean;
  createdAt?: unknown;
}

export interface ResponderRequest {
  uid: string;
  requestedRole: 'police' | 'health_center';
  organizationName: string;
  badgeOrFacilityId: string;
  region: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface GpsLocation {
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: number;
}

export interface AccessibilitySettings {
  highContrast: boolean;
  textScale: 'normal' | 'large' | 'xlarge';
  voiceGuidance: boolean;
  reducedMotion: boolean;
}
