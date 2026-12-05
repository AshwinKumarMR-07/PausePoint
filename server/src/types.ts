import { z } from 'zod';

export const AnalyzeRequestSchema = z.object({
  content: z
    .string()
    .trim()
    .min(10, 'Please enter at least 10 characters of message, email, or call transcript content.')
    .max(8000, 'Submitted content must be 8,000 characters or fewer.'),
  channel: z.enum(['sms_whatsapp', 'email', 'call_transcript']).default('sms_whatsapp'),
  categoryHint: z
    .enum([
      'auto',
      'digital_arrest',
      'bank_kyc',
      'courier_customs',
      'fake_job',
      'investment_crypto',
      'impersonation_relative',
      'other',
    ])
    .default('auto'),
  senderInfo: z.string().trim().max(200).optional(),
});

export type AnalyzeRequest = z.infer<typeof AnalyzeRequestSchema>;

export const CheckUrlRequestSchema = z.object({
  url: z
    .string()
    .trim()
    .min(3, 'Please enter a URL to inspect.')
    .max(2048, 'URL must be 2,048 characters or fewer.'),
});

export type CheckUrlRequest = z.infer<typeof CheckUrlRequestSchema>;

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface SuspiciousPhrase {
  phrase: string;
  category:
    | 'urgency'
    | 'threat'
    | 'credential_request'
    | 'payment_request'
    | 'secrecy'
    | 'impersonation'
    | 'link'
    | 'financial_bait'
    | 'authority';
  explanation: string;
}

export interface RedFlag {
  title: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  indicator_type: 'suspicious_indicator' | 'verified_fact';
  explanation: string;
}

export interface ManipulationTactic {
  tactic: string;
  intensity: 'low' | 'medium' | 'high';
  description: string;
}

export interface RecommendedAction {
  priority: 'immediate' | 'verify' | 'report';
  action: string;
  details: string;
}

export interface SafeReply {
  recommended_stance: 'do_not_reply' | 'verify_independently' | 'boundary_reply';
  suggested_message: string;
  notes: string;
}

export interface WhySuspicious {
  suspicious_indicators: string[];
  verified_facts_vs_claims: string[];
  confidence_note: string;
}

export interface ScamAnalysisResult {
  analysis_mode: 'gemini_ai' | 'demo_fallback';
  model_used: string;
  fallback_reason: string | null;
  disclaimer: string;
  risk_level: RiskLevel;
  risk_score: number;
  short_summary: string;
  detected_scam_type: string;
  suspicious_phrases: SuspiciousPhrase[];
  red_flags: RedFlag[];
  manipulation_tactics: ManipulationTactic[];
  recommended_actions: RecommendedAction[];
  safe_reply: SafeReply;
  why_this_is_suspicious: WhySuspicious;
  extracted_urls: string[];
}

export interface UrlFinding {
  check: string;
  status: 'pass' | 'warning' | 'danger' | 'info';
  detail: string;
}

export interface UrlCheckResult {
  submitted_input: string;
  normalized_url: string;
  parsed_components: {
    protocol: string;
    hostname: string;
    port: string;
    pathname: string;
    query: string;
    tld: string;
    subdomain_count: number;
  };
  structural_risk_level: 'NO_OBVIOUS_RED_FLAGS' | 'LOW_CONCERN' | 'SUSPICIOUS' | 'HIGH_RISK';
  structural_risk_score: number;
  findings: UrlFinding[];
  limitation_notice: string;
}
