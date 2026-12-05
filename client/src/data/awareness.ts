export interface AwarenessCardData {
  id: string;
  categoryHint:
    | 'digital_arrest'
    | 'bank_kyc'
    | 'courier_customs'
    | 'fake_job'
    | 'investment_crypto'
    | 'impersonation_relative';
  title: string;
  threatBadge: string;
  hookSummary: string;
  howItWorks: string[];
  redFlags: string[];
  preventionTips: string[];
  sampleId: string;
}

export const AWARENESS_CARDS: AwarenessCardData[] = [
  {
    id: 'digital-arrest',
    categoryHint: 'digital_arrest',
    title: 'Digital Arrest & Fake Police Scams',
    threatBadge: 'Critical Threat',
    hookSummary:
      'Scammers pose as CBI, NCB, ED, TRAI, or Mumbai/Delhi Police over video calls, claiming your Aadhaar or SIM is tied to drugs or money laundering.',
    howItWorks: [
      'Initial automated IVR or courier call warns of a seized parcel or SIM disconnection within 2 hours.',
      'Call is "transferred" to fake uniformed officers on Skype/WhatsApp video with staged police backdrops.',
      'Victims are ordered to stay on camera ("digital arrest") and transfer funds to "RBI verification accounts".',
    ],
    redFlags: [
      'Claims that law enforcement conducts interrogations or arrests via video call.',
      'Strict secrecy orders: "Do not disconnect, do not inform family or local police."',
      'Demands for refundable "escrow" or "clearance" transfers to prove innocence.',
    ],
    preventionTips: [
      'Indian law enforcement NEVER conducts "digital arrests" or collects bail/verification money online.',
      'Disconnect the call immediately and verify with your local police station or call 1930.',
      'Never stay isolated on a video call—involve a trusted family member right away.',
    ],
    sampleId: 'digital-arrest-fedex',
  },
  {
    id: 'bank-kyc',
    categoryHint: 'bank_kyc',
    title: 'Fake Bank, PAN & KYC Fraud',
    threatBadge: 'High Frequency',
    hookSummary:
      'Urgent SMS or WhatsApp alerts threaten same-day account freeze, SIM deactivation, or electricity cut unless you click a lookalike link or share an OTP.',
    howItWorks: [
      'Sends a ticking-clock warning ("Account suspended at 6 PM today") with a lookalike URL.',
      'Captures netbanking credentials, debit card details, and live OTPs or installs remote-access apps.',
      'Drains savings or authorizes unauthorized UPI mandates within seconds.',
    ],
    redFlags: [
      'Links using .xyz, .top, bit.ly, or hyphenated domains like sbi-kyc-update.* instead of official bank domains.',
      'Requests to install AnyDesk, TeamViewer, QuickSupport, or unknown .apk files.',
      'Asking for OTP, ATM PIN, CVV, or UPI PIN to "block" a fraudulent transaction.',
    ],
    preventionTips: [
      'Never click KYC links in SMS/WhatsApp—open your bank’s official app directly from your phone.',
      'Remember: receiving money or completing KYC NEVER requires entering a UPI PIN or sharing an OTP.',
      'Report suspicious headers and numbers on the Chakshu portal (sancharsaathi.gov.in).',
    ],
    sampleId: 'bank-kyc-sms',
  },
  {
    id: 'courier-customs',
    categoryHint: 'courier_customs',
    title: 'Courier, Customs & Malicious APK Scams',
    threatBadge: 'High Threat',
    hookSummary:
      'Fake FedEx, DHL, Blue Dart, or India Post messages claim a parcel needs a ₹20–₹50 fee or contains illegal contraband linked to your ID.',
    howItWorks: [
      'Sends a tracking link asking for a tiny redelivery fee (to harvest card details) or an .apk app download.',
      'Installing the APK grants SMS-reading permissions so scammers silently intercept bank OTPs.',
      'Alternatively escalates into a fake customs/police call threatening arrest.',
    ],
    redFlags: [
      'Download links ending in .apk sent over WhatsApp or SMS.',
      'Small nominal fee requests (₹10–₹50) on unfamiliar domains.',
      'Claims of international parcels containing passports, drugs, or laptops you never sent.',
    ],
    preventionTips: [
      'NEVER install .apk files sent via WhatsApp, Telegram, or SMS—disable "Install unknown apps".',
      'Track deliveries only on the official courier website you type manually.',
      'Real customs issues are never settled over personal UPI IDs or instant video calls.',
    ],
    sampleId: 'courier-apk',
  },
  {
    id: 'fake-job',
    categoryHint: 'fake_job',
    title: 'Fake Job & Prepaid Task Scams',
    threatBadge: 'Widespread',
    hookSummary:
      'WhatsApp or Telegram recruiters offer ₹3,000–₹8,000/day for liking YouTube videos or reviewing hotels, then escalate into prepaid "merchant tasks".',
    howItWorks: [
      'Pays small amounts (₹150–₹500) upfront to build trust and prove the scheme "works".',
      'Moves victims into Telegram groups and unlocks higher-paying "prepaid tasks" requiring deposits.',
      'Freezes fake dashboard earnings and demands larger "tax" or "credit score" deposits to withdraw.',
    ],
    redFlags: [
      'Unsolicited work-from-home offers via WhatsApp/Telegram promising huge pay for zero skill.',
      'Requirement to pay a "security deposit" or "upgrade fee" to unlock salary or task payouts.',
      'Using personal UPI IDs or mule accounts for "merchant task" transfers.',
    ],
    preventionTips: [
      'Legitimate employers NEVER ask candidates to deposit money to earn wages.',
      'Stop immediately the moment any "job" asks you to transfer funds, even if earlier payouts worked.',
      'Check recruiter domains and verify job postings on official company career pages.',
    ],
    sampleId: 'task-job-telegram',
  },
  {
    id: 'investment-crypto',
    categoryHint: 'investment_crypto',
    title: 'VIP Stock, IPO & Crypto Investment Scams',
    threatBadge: 'High Loss Value',
    hookSummary:
      'Fake WhatsApp/Telegram trading groups impersonate SEBI-registered analysts or institutional desks promising guaranteed IPO allotments and 40%+ returns.',
    howItWorks: [
      'Adds victims to noisy groups filled with bot/shill accounts posting fabricated profit screenshots.',
      'Directs victims to download fake trading apps showing manipulated rising balances.',
      'Blocks withdrawals when large capital is deposited and demands extra "SEBI tax" fees.',
    ],
    redFlags: [
      'Promises of "guaranteed returns", "zero risk", or "guaranteed VIP IPO allotment".',
      'Downloading trading apps via direct links instead of official Play Store/App Store listings.',
      'Transferring investment funds to unrelated personal or shell company bank accounts.',
    ],
    preventionTips: [
      'Verify any advisor’s SEBI registration directly on sebi.gov.in before investing a rupee.',
      'No legitimate institutional desk guarantees fixed high returns in equities or crypto.',
      'Never transfer investment capital to personal bank accounts or unknown UPI handles.',
    ],
    sampleId: 'vip-ipo-investment',
  },
  {
    id: 'impersonation-relative',
    categoryHint: 'impersonation_relative',
    title: 'Cloned Voice & Relative/Boss Impersonation',
    threatBadge: 'AI-Powered',
    hookSummary:
      'AI voice cloning or WhatsApp profile-photo spoofing impersonates a family member in an accident or a CEO needing urgent transfers or gift cards.',
    howItWorks: [
      'Scrapes short voice clips from social media or spam calls to synthesize a familiar voice.',
      'Calls from an unknown number claiming a broken phone, medical emergency, or police trouble.',
      'Pressures immediate UPI payment while explicitly warning you not to call their regular number.',
    ],
    redFlags: [
      'Urgent plea for money from an unknown number with an excuse for why you cannot verify.',
      'Insistence on paying a stranger’s UPI ID or buying gift cards within minutes.',
      'Short, scripted audio that avoids answering personal verification questions.',
    ],
    preventionTips: [
      'Always hang up and call your relative or colleague on their saved, known phone number.',
      'Establish a family safe-word or verification question for emergencies.',
      'Verify any workplace payment request through a second independent channel (in-person or corporate directory).',
    ],
    sampleId: 'cloned-voice-relative',
  },
];
