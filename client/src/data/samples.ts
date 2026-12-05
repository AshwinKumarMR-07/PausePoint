import type { CategoryHint, ChannelType } from '../types/scam';

export interface SampleScenario {
  id: string;
  label: string;
  shortTag: string;
  badgeColor: 'critical' | 'high' | 'medium' | 'low';
  channel: ChannelType;
  categoryHint: CategoryHint;
  senderInfo: string;
  content: string;
}

export const SAMPLE_SCENARIOS: SampleScenario[] = [
  {
    id: 'digital-arrest-fedex',
    label: 'Digital Arrest (CBI + Courier)',
    shortTag: 'Call Transcript',
    badgeColor: 'critical',
    channel: 'call_transcript',
    categoryHint: 'digital_arrest',
    senderInfo: '+91-98201-XXXXX (Caller claims Mumbai Crime Branch)',
    content: `Caller: "This is Inspector R. Deshmukh from Mumbai Cyber Crime Cell, transferred from FedEx Customs. A parcel booked using your Aadhaar card to Taiwan was seized with 5 passports and 400g of narcotics. An FIR has been registered and a non-bailable warrant is issued. You are now under Digital Arrest. Do not disconnect this Skype video call and do not tell anyone in your family—this is a confidential CBI investigation. Transfer ₹1,85,000 as a refundable verification escrow amount to the RBI clearance account within 45 minutes or local police will arrest you."`,
  },
  {
    id: 'bank-kyc-sms',
    label: 'Bank KYC Block Threat',
    shortTag: 'SMS / WhatsApp',
    badgeColor: 'high',
    channel: 'sms_whatsapp',
    categoryHint: 'bank_kyc',
    senderInfo: 'VM-SBIKYC / +91-70441-XXXXX',
    content: `URGENT ALERT: Dear Customer, your SBI netbanking & YONO account will be SUSPENDED today at 6:00 PM because your PAN KYC update is pending. Update immediately via http://sbi-kyc-verify-portal.xyz/pan-update and enter your OTP and ATM PIN to avoid permanent freeze.`,
  },
  {
    id: 'courier-apk',
    label: 'India Post + Malicious APK',
    shortTag: 'WhatsApp',
    badgeColor: 'critical',
    channel: 'sms_whatsapp',
    categoryHint: 'courier_customs',
    senderInfo: 'IndiaPost-Support (+91-81002-XXXXX)',
    content: `Your India Post parcel IN88291042 cannot be delivered due to an incomplete address. Your package will be returned within 12 hours. Download and install the official verification app immediately to confirm address and pay ₹25 redelivery fee: https://indiapost-track-verify.top/IndiaPost_Verify.apk`,
  },
  {
    id: 'task-job-telegram',
    label: 'WhatsApp Paid Task Job',
    shortTag: 'WhatsApp',
    badgeColor: 'high',
    channel: 'sms_whatsapp',
    categoryHint: 'fake_job',
    senderInfo: 'HR Neha Sharma (+44 / +91 Business WA)',
    content: `Hello! I am HR from an international digital marketing agency. Work from home part-time job: earn ₹3,500 to ₹8,000 daily just by liking YouTube videos and rating hotels! No experience required. Join our Telegram reception group and complete your first 3 tasks—after the initial ₹1,000 security deposit task, you receive instant ₹1,300 return via UPI!`,
  },
  {
    id: 'vip-ipo-investment',
    label: 'VIP Stock / Crypto Return Group',
    shortTag: 'Email / WA',
    badgeColor: 'high',
    channel: 'email',
    categoryHint: 'investment_crypto',
    senderInfo: 'institutional-desk@wealth-alpha-vip.online',
    content: `Congratulations! You have been selected for our SEBI-registered VIP Institutional Trading & Guaranteed IPO Allotment Desk. Members are earning 40% guaranteed weekly profit with zero risk. Deposit minimum ₹50,000 today into our private institutional pool before market close. Keep this invitation confidential—spots expire tonight.`,
  },
  {
    id: 'cloned-voice-relative',
    label: 'Cloned Voice Family Emergency',
    shortTag: 'Call Transcript',
    badgeColor: 'high',
    channel: 'call_transcript',
    categoryHint: 'impersonation_relative',
    senderInfo: 'Unknown Number (+91-93112-XXXXX)',
    content: `"Papa/Bhaiya, it's me Rohan! My phone fell and broke, I'm calling from a stranger's number. I just met with a minor bike accident near Indiranagar and the other rider is demanding ₹35,000 cash right now at the hospital or he will call the police. Please don't call Mom or my old number—just send ₹35,000 to his friend's UPI ID immediately, I will pay you back tonight!"`,
  },
  {
    id: 'legitimate-control-sample',
    label: 'Legitimate Bank Alert (Control)',
    shortTag: 'Control Test',
    badgeColor: 'low',
    channel: 'sms_whatsapp',
    categoryHint: 'auto',
    senderInfo: 'AD-HDFCBK',
    content: `HDFC Bank: Rs 1,240.00 spent on HDFC Bank Card xx4821 at SWIGGY BANGALORE on 05-12-26. Avl Lmt: Rs 84,320.00. If not done by you, call 18002586161 or report via HDFC Bank MobileBanking app. Do not share OTP/PIN with anyone.`,
  },
];

export const SAMPLE_URLS = [
  {
    label: 'Suspicious Bank Lookalike',
    url: 'http://sbi-kyc-verify-portal.xyz/pan-update?otp=true',
  },
  {
    label: 'Malicious APK Courier Bait',
    url: 'https://indiapost-track-verify.top/IndiaPost_Verify.apk',
  },
  {
    label: 'Shortened SMS Link',
    url: 'https://bit.ly/3x-rbi-refund-claim',
  },
  {
    label: 'Official Gov Portal',
    url: 'https://cybercrime.gov.in',
  },
];
