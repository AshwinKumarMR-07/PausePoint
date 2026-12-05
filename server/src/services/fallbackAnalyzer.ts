import type {
  AnalyzeRequest,
  ManipulationTactic,
  RecommendedAction,
  RedFlag,
  RiskLevel,
  ScamAnalysisResult,
  SuspiciousPhrase,
} from '../types.js';
import { extractUrlsFromText, inspectUrlStructure } from './urlInspector.js';

interface PatternRule {
  id: string;
  regex: RegExp;
  weight: number;
  category: SuspiciousPhrase['category'];
  redFlagTitle: string;
  severity: RedFlag['severity'];
  explanation: string;
  tactic?: {
    tactic: string;
    intensity: ManipulationTactic['intensity'];
    description: string;
  };
}

const PATTERN_RULES: PatternRule[] = [
  {
    id: 'digital_arrest_authority',
    regex: /\b(digital arrest|cbi|ncb|ed officer|enforcement directorate|cyber crime cell|mumbai police|delhi police|crime branch|trai|supreme court|warrant|money laundering|narcotics|seized parcel|aadhaar linked to crime|fir registered)\b/gi,
    weight: 30,
    category: 'authority',
    redFlagTitle: 'Claims of Law Enforcement / Regulatory Action ("Digital Arrest" Pattern)',
    severity: 'critical',
    explanation:
      'References police, CBI, TRAI, NCB, or arrest warrants. Indian law enforcement agencies do not conduct arrests, interrogations, or bail settlements over WhatsApp, Skype, or phone calls.',
    tactic: {
      tactic: 'Authority Intimidation & Fear Induction',
      intensity: 'high',
      description: 'Uses official-sounding agencies and legal threats to trigger panic and bypass rational verification.',
    },
  },
  {
    id: 'secrecy_isolation',
    regex: /\b(do not disconnect|stay on (?:the )?(?:video|call|line)|do not tell anyone|keep this confidential|secret investigation|don't inform family|camera must remain on|under surveillance|no third party)\b/gi,
    weight: 26,
    category: 'secrecy',
    redFlagTitle: 'Secrecy & Isolation Instruction',
    severity: 'critical',
    explanation:
      'Instructs the target not to hang up or consult family/friends. Isolating victims prevents reality-checking with trusted people.',
    tactic: {
      tactic: 'Coercive Isolation',
      intensity: 'high',
      description: 'Demands continuous call presence or secrecy so nobody nearby can intervene.',
    },
  },
  {
    id: 'credential_otp_pin',
    regex: /\b(otp|one[- ]?time password|upi pin|mpin|atm pin|cvv|card number|netbanking password|share screen|anydesk|teamviewer|quicksupport|rustdesk|\.apk)\b/gi,
    weight: 32,
    category: 'credential_request',
    redFlagTitle: 'Sensitive Credential, Remote Access, or APK Request',
    severity: 'critical',
    explanation:
      'Requests OTPs, PINs, CVV, screen-sharing apps (AnyDesk/TeamViewer), or APK installs. Legitimate banks and support teams never need your OTP, PIN, or remote screen control.',
    tactic: {
      tactic: 'Technical Exploitation & Credential Harvesting',
      intensity: 'high',
      description: 'Attempts to capture authentication codes or gain direct remote access to banking apps.',
    },
  },
  {
    id: 'artificial_urgency',
    regex: /\b(within \d+ (?:minutes?|hours?)|immediately|urgent|final warning|today only|account (?:will be )?(?:blocked|suspended|frozen|deactivated)|power disconnected|sim (?:will be )?blocked|last chance|expire[sd]? tonight)\b/gi,
    weight: 20,
    category: 'urgency',
    redFlagTitle: 'Artificial Time Pressure & Service Suspension Threat',
    severity: 'high',
    explanation:
      'Creates an artificial countdown (e.g., blocked in 2 hours / disconnected tonight) to rush action before independent verification.',
    tactic: {
      tactic: 'Manufactured Urgency',
      intensity: 'high',
      description: 'Compresses decision time to induce panic compliance.',
    },
  },
  {
    id: 'payment_demand',
    regex: /\b(transfer|upi|neft|rtgs|imps|deposit|escrow|security deposit|processing fee|clearance fee|verification amount|refundable fee|pay now|send money|rs\.?\s*\d[\d,]*|inr\s*\d[\d,]*|₹\s*\d[\d,]*)\b/gi,
    weight: 22,
    category: 'payment_request',
    redFlagTitle: 'Financial Transfer or Upfront Fee Request',
    severity: 'high',
    explanation:
      'Mentions transferring funds, "verification/escrow deposits", customs clearance fees, or upfront payments.',
    tactic: {
      tactic: 'Financial Extraction / Sunk-Cost Hook',
      intensity: 'medium',
      description: 'Frames payment as a refundable verification step, fee, or penalty settlement.',
    },
  },
  {
    id: 'bank_kyc_lure',
    regex: /\b(kyc|re-?kyc|pan update|pan card|aadhaar update|bank account|electricity bill|bescom|msedcl|challan|e-?challan|credit card points|reward points)\b/gi,
    weight: 16,
    category: 'impersonation',
    redFlagTitle: 'Account / KYC / Utility Impersonation Trigger',
    severity: 'medium',
    explanation:
      'Invokes KYC expiry, PAN linking, utility disconnection, or traffic e-challan themes frequently abused in Indian phishing SMS/WhatsApp campaigns.',
  },
  {
    id: 'job_investment_bait',
    regex: /\b(work from home|part[- ]?time job|daily income|per task|like youtube|subscribe|hotel review|telegram group|guaranteed return|double your money|vip trading|ipo allotment|crypto signal|earn ₹?\d+)\b/gi,
    weight: 24,
    category: 'financial_bait',
    redFlagTitle: 'Unrealistic Earnings, Task-Job, or Guaranteed Return Lure',
    severity: 'high',
    explanation:
      'Promises easy daily pay for trivial online tasks (liking videos/reviews) or guaranteed investment returns — hallmark hooks of prepaid task and pig-butchering frauds.',
    tactic: {
      tactic: 'Reciprocity & Greed Baiting',
      intensity: 'medium',
      description: 'Uses effortless income or guaranteed profit claims to hook victims before introducing prepaid "task" deposits.',
    },
  },
  {
    id: 'courier_customs',
    regex: /\b(fedex|dhl|bluedart|india post|customs|parcel|illegal items|drugs|passports|shipment held|delivery failed)\b/gi,
    weight: 20,
    category: 'impersonation',
    redFlagTitle: 'Courier / Customs Seizure Hook',
    severity: 'high',
    explanation:
      'Claims a parcel containing illegal items or pending customs fees is linked to your phone number or Aadhaar.',
  },
  {
    id: 'family_emergency_impersonation',
    regex: /\b(new number|lost my phone|hospital|accident|urgent help|don't call|voice note|manager|ceo|boss|gift card|send urgently)\b/gi,
    weight: 18,
    category: 'emotional_manipulation' as unknown as SuspiciousPhrase['category'],
    redFlagTitle: 'Emotional Emergency or Identity Switch Claim',
    severity: 'medium',
    explanation:
      'Claims an urgent personal emergency, a sudden phone number change, or an executive/relative asking for immediate money without calling.',
    tactic: {
      tactic: 'Emotional Hijacking & Social Trust Exploitation',
      intensity: 'medium',
      description: 'Exploits empathy or workplace hierarchy while discouraging voice verification.',
    },
  },
];

function inferScamType(matchedRuleIds: Set<string>, categoryHint: AnalyzeRequest['categoryHint']): string {
  if (matchedRuleIds.has('digital_arrest_authority') || matchedRuleIds.has('secrecy_isolation')) {
    return matchedRuleIds.has('courier_customs')
      ? 'Courier-to-Digital Arrest Impersonation Scam (Suspected)'
      : 'Digital Arrest / Law Enforcement Impersonation Scam (Suspected)';
  }
  if (matchedRuleIds.has('job_investment_bait')) {
    return 'Task-Based Job / Guaranteed Investment Scam (Suspected)';
  }
  if (matchedRuleIds.has('courier_customs')) {
    return 'Fake Courier / Customs Delivery Scam (Suspected)';
  }
  if (matchedRuleIds.has('bank_kyc_lure') || matchedRuleIds.has('credential_otp_pin')) {
    return 'Bank / KYC / Credential Phishing Scam (Suspected)';
  }
  if (matchedRuleIds.has('family_emergency_impersonation')) {
    return 'Relative / Executive Impersonation Scam (Suspected)';
  }
  if (categoryHint !== 'auto' && categoryHint !== 'other') {
    const labelMap: Record<string, string> = {
      digital_arrest: 'Digital Arrest / Authority Impersonation (User Selected Category)',
      bank_kyc: 'Bank / KYC Fraud (User Selected Category)',
      courier_customs: 'Courier / Customs Fraud (User Selected Category)',
      fake_job: 'Fake Job / Task Fraud (User Selected Category)',
      investment_crypto: 'Investment / Trading Fraud (User Selected Category)',
      impersonation_relative: 'Personal / Voice Impersonation (User Selected Category)',
    };
    return labelMap[categoryHint] ?? 'Unverified Suspicious Communication';
  }
  return 'Unclassified Suspicious Communication';
}

export function runDeterministicFallbackAnalysis(
  input: AnalyzeRequest,
  fallbackReason: string,
): ScamAnalysisResult {
  const text = input.content;
  const matchedRuleIds = new Set<string>();
  const suspiciousPhrases: SuspiciousPhrase[] = [];
  const redFlags: RedFlag[] = [];
  const tacticsMap = new Map<string, ManipulationTactic>();
  let totalScore = 0;

  for (const rule of PATTERN_RULES) {
    const matches = text.match(rule.regex);
    if (matches && matches.length > 0) {
      matchedRuleIds.add(rule.id);
      totalScore += rule.weight;

      const uniqueMatches = Array.from(new Set(matches.map((m) => m.trim()))).slice(0, 3);
      for (const phrase of uniqueMatches) {
        const safeCategory: SuspiciousPhrase['category'] =
          rule.id === 'family_emergency_impersonation' ? 'impersonation' : rule.category;
        suspiciousPhrases.push({
          phrase,
          category: safeCategory,
          explanation: rule.explanation,
        });
      }

      redFlags.push({
        title: rule.redFlagTitle,
        severity: rule.severity,
        indicator_type: 'suspicious_indicator',
        explanation: rule.explanation,
      });

      if (rule.tactic) {
        tacticsMap.set(rule.tactic.tactic, rule.tactic);
      }
    }
  }

  // Inspect extracted URLs structurally
  const extractedUrls = extractUrlsFromText(text);
  for (const url of extractedUrls) {
    try {
      const urlReport = inspectUrlStructure(url);
      if (urlReport.structural_risk_score >= 20) {
        totalScore += Math.min(25, Math.round(urlReport.structural_risk_score * 0.4));
        suspiciousPhrases.push({
          phrase: url,
          category: 'link',
          explanation: `URL structural risk score ${urlReport.structural_risk_score}/100 (${urlReport.structural_risk_level}).`,
        });
        redFlags.push({
          title: 'Suspicious Link Structure Detected',
          severity: urlReport.structural_risk_score >= 60 ? 'critical' : 'high',
          indicator_type: 'suspicious_indicator',
          explanation: urlReport.findings
            .filter((f) => f.status === 'danger' || f.status === 'warning')
            .map((f) => f.detail)
            .slice(0, 2)
            .join(' '),
        });
      }
    } catch {
      // Ignore unparseable URL fragments
    }
  }

  // Clamp score carefully so benign messages do not get inflated
  const clampedScore = Math.max(5, Math.min(98, totalScore === 0 ? 12 : totalScore));

  let riskLevel: RiskLevel = 'LOW';
  if (clampedScore >= 75) riskLevel = 'CRITICAL';
  else if (clampedScore >= 50) riskLevel = 'HIGH';
  else if (clampedScore >= 25) riskLevel = 'MEDIUM';

  if (redFlags.length === 0) {
    redFlags.push({
      title: 'No High-Confidence Heuristic Pattern Triggered',
      severity: 'low',
      indicator_type: 'verified_fact',
      explanation:
        'Deterministic keyword and URL pattern rules did not detect explicit OTP, arrest-threat, or phishing link patterns. However, subtle social engineering or novel scams cannot be ruled out without independent verification.',
    });
  }

  const detectedScamType = inferScamType(matchedRuleIds, input.categoryHint);

  const recommendedActions: RecommendedAction[] = [];
  if (riskLevel === 'CRITICAL' || riskLevel === 'HIGH') {
    recommendedActions.push(
      {
        priority: 'immediate',
        action: 'Pause & Disengage Immediately',
        details: 'Hang up, close the chat, or stop replying. Do not transfer money, share OTPs/PINs, or install screen-sharing/APK apps.',
      },
      {
        priority: 'verify',
        action: 'Verify Through Official Channels Only',
        details: 'Call your bank using the number on the back of your card, or verify notices directly on official .gov.in portals or via 1930.',
      },
      {
        priority: 'report',
        action: 'Report & Preserve Evidence',
        details: 'Take screenshots and report suspected fraud on cybercrime.gov.in, the Chakshu portal (sancharsaathi.gov.in), or call the National Cyber Crime Helpline 1930.',
      },
    );
  } else {
    recommendedActions.push(
      {
        priority: 'verify',
        action: 'Confirm Sender Identity Independently',
        details: 'Do not rely on caller ID or reply links. Contact the supposed sender or organization using a known trusted number or official website.',
      },
      {
        priority: 'immediate',
        action: 'Protect Credentials & Links',
        details: 'Never share OTPs, UPI PINs, or personal documents over unsolicited messages or calls.',
      },
    );
  }

  const suggestedMessage =
    riskLevel === 'CRITICAL' || riskLevel === 'HIGH'
      ? 'Do not send any reply. Block and report the sender. If you must respond in an ongoing call, say: "I am disconnecting now and will verify this directly through official channels."'
      : 'If you know the sender and want to verify safely: "Thank you. For security, I do not verify requests or links over messages. I will check through the official app or call the verified number directly."';

  const suspiciousIndicators = redFlags
    .filter((rf) => rf.indicator_type === 'suspicious_indicator')
    .map((rf) => `${rf.title}: ${rf.explanation}`);

  const verifiedFactsVsClaims = [
    'Unverified Claim: Any sender identity, legal threat, prize, or urgency stated inside the message has NOT been verified.',
    'Fact Check Boundary: PausePoint Demo Fallback checks text and URL patterns locally; it cannot verify live phone numbers, bank accounts, or police records.',
  ];

  const shortSummary =
    riskLevel === 'CRITICAL' || riskLevel === 'HIGH'
      ? `Multiple high-risk scam indicators detected (${suspiciousPhrases.length} flagged phrases/patterns) consistent with ${detectedScamType.toLowerCase()}. Treat all demands as unverified and pause before acting.`
      : riskLevel === 'MEDIUM'
        ? `Moderate risk signals detected. Certain phrases warrant caution and independent verification before clicking links or sharing information.`
        : `Low heuristic risk detected in local pattern checks. No classic high-risk scam triggers matched, though you should still verify unfamiliar senders independently.`;

  return {
    analysis_mode: 'demo_fallback',
    model_used: 'deterministic-heuristic-v1',
    fallback_reason: fallbackReason,
    disclaimer:
      'DEMO FALLBACK MODE: Generated by PausePoint deterministic local heuristic rules because live Gemini AI was unavailable. Heuristic indicators are not proof of fraud or safety.',
    risk_level: riskLevel,
    risk_score: clampedScore,
    short_summary: shortSummary,
    detected_scam_type: detectedScamType,
    suspicious_phrases: suspiciousPhrases.slice(0, 10),
    red_flags: redFlags,
    manipulation_tactics: Array.from(tacticsMap.values()),
    recommended_actions: recommendedActions,
    safe_reply: {
      recommended_stance:
        riskLevel === 'CRITICAL' || riskLevel === 'HIGH' ? 'do_not_reply' : 'verify_independently',
      suggested_message: suggestedMessage,
      notes: 'Never argue with scammers or share personal details to "prove innocence". Disengaging safely is usually best.',
    },
    why_this_is_suspicious: {
      suspicious_indicators:
        suspiciousIndicators.length > 0
          ? suspiciousIndicators
          : ['No strong heuristic triggers matched; exercise standard verification hygiene for unknown contacts.'],
      verified_facts_vs_claims: verifiedFactsVsClaims,
      confidence_note:
        'Deterministic rule-based assessment only. Suspicious indicators show risk patterns, not confirmed proof of fraud.',
    },
    extracted_urls: extractedUrls,
  };
}
