export interface MemoryAssessmentResult {
  id: string;
  createdAt: string;
  visualScore: number;
  numericScore: number;
  verbalScore: number;
  overallIndex: number;
  durationSeconds: number;
}

export interface SrsEntry {
  id: string;
  dueDate: string;
  prompt: string;
  strength: number;
  repetitions: number;
  lastReviewed?: string;
}

export interface NotificationPreference {
  time: string;
  enabled: boolean;
  fallbackEmail?: string;
}

export interface PaymentPlan {
  id: 'free' | 'premium-monthly' | 'premium-yearly';
  price: number;
  currency: 'INR' | 'USD';
  label: string;
  description: string;
  features: string[];
}
