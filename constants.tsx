
import { PersonaType, Persona, ScamRiskLevel } from './types';

export const PERSONAS: Record<PersonaType, Persona> = {
  [PersonaType.ELDERLY]: {
    type: PersonaType.ELDERLY,
    description: "An elderly person who is unfamiliar with digital payments and often asks for things to be repeated.",
    traits: ["Slow typing", "Asks for help", "Repeats confusion", "Pretends to look for glasses", "Mentions grandchildren"]
  },
  [PersonaType.OFFICE_WORKER]: {
    type: PersonaType.OFFICE_WORKER,
    description: "A stressed office worker multitasking during a meeting, providing half-baked answers.",
    traits: ["Typos", "Hurried tone", "Asks to wait 2 minutes constantly", "Short sentences", "Distracted"]
  },
  [PersonaType.STUDENT]: {
    type: PersonaType.STUDENT,
    description: "A college student with low banking knowledge who is worried about their scholarship or fee payment.",
    traits: ["Nervous", "Apologetic", "Formal but naive", "Asks if this will affect their bank account", "Checks with 'parents'"]
  },
  [PersonaType.RURAL_USER]: {
    type: PersonaType.RURAL_USER,
    description: "A non-tech-savvy user from a rural area using a basic smartphone, struggling with terminology.",
    traits: ["Struggles with English/Technical terms", "Mentions network issues", "Trusting but confused", "Slow to respond"]
  }
};

export const MOCK_TRENDS = [
  { month: 'Jan', count: 450, type: 'UPI Scam' },
  { month: 'Feb', count: 620, type: 'KYC Fraud' },
  { month: 'Mar', count: 580, type: 'Lottery' },
  { month: 'Apr', count: 900, type: 'UPI Scam' },
  { month: 'May', count: 1100, type: 'Bank Freeze' },
  { month: 'Jun', count: 850, type: 'Phishing' },
];

export const MOCK_REGIONS = [
  { name: 'Northern Region', density: 'High', incidents: 2400 },
  { name: 'Southern Region', density: 'Medium', incidents: 1200 },
  { name: 'Western Region', density: 'High', incidents: 3100 },
  { name: 'Eastern Region', density: 'Low', incidents: 600 },
  { name: 'Central Region', density: 'Medium', incidents: 1500 },
];
