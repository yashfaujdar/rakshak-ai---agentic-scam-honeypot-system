
export enum ScamRiskLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export enum PersonaType {
  ELDERLY = 'Confused Elderly Person',
  OFFICE_WORKER = 'Busy Office Worker',
  STUDENT = 'Naive Student',
  RURAL_USER = 'Non-tech Rural User'
}

export type Language = 'en' | 'hi';

export interface UserProfile {
  name: string;
  phone: string;
}

export interface Persona {
  type: PersonaType;
  description: string;
  traits: string[];
}

export interface ScamDetectionResult {
  isScam: boolean;
  type: string;
  riskLevel: ScamRiskLevel;
  confidence: number;
  explanation: string;
  extractedUrls: string[];
}

export interface ScammerIntel {
  phoneNumbers: string[];
  upiIds: string[];
  bankAccounts: string[];
  phishingUrls: string[];
  scamType: string;
  requestedAction: string;
  riskLevel: ScamRiskLevel;
}

export interface Message {
  id: string;
  role: 'scammer' | 'agent';
  content: string;
  timestamp: number;
  extractedIntel?: Partial<ScammerIntel>;
}

export interface AppState {
  activeTab: string;
  sessionData: { content: string; result: ScamDetectionResult } | null;
  finalIntel: ScammerIntel | null;
  language: Language;
}
