import type { UrlCheckResult, UrlFinding } from '../types.js';

const URL_SHORTENERS = new Set([
  'bit.ly',
  'tinyurl.com',
  't.co',
  'rb.gy',
  'cutt.ly',
  'is.gd',
  'shorturl.at',
  'tiny.cc',
  'ow.ly',
  'goo.gl',
  'buff.ly',
  'rebrand.ly',
  's.id',
  'v.gd',
  'short.io',
]);

const HIGH_ABUSE_TLDS = new Set([
  'xyz',
  'top',
  'click',
  'tk',
  'ml',
  'ga',
  'cf',
  'gq',
  'buzz',
  'icu',
  'cam',
  'loan',
  'win',
  'shop',
  'online',
  'site',
  'vip',
  'work',
  'rest',
  'cfd',
  'sbs',
]);

const BRAND_IMPERSONATION_TARGETS: Array<{
  keyword: string;
  label: string;
  officialDomains: string[];
}> = [
  { keyword: 'sbi', label: 'State Bank of India (SBI)', officialDomains: ['sbi.co.in', 'onlinesbi.sbi'] },
  { keyword: 'hdfc', label: 'HDFC Bank', officialDomains: ['hdfcbank.com'] },
  { keyword: 'icici', label: 'ICICI Bank', officialDomains: ['icicibank.com'] },
  { keyword: 'axis', label: 'Axis Bank', officialDomains: ['axisbank.com'] },
  { keyword: 'kotak', label: 'Kotak Mahindra Bank', officialDomains: ['kotak.com'] },
  { keyword: 'rbi', label: 'Reserve Bank of India (RBI)', officialDomains: ['rbi.org.in'] },
  { keyword: 'npci', label: 'NPCI / UPI', officialDomains: ['npci.org.in'] },
  { keyword: 'paytm', label: 'Paytm', officialDomains: ['paytm.com'] },
  { keyword: 'phonepe', label: 'PhonePe', officialDomains: ['phonepe.com'] },
  { keyword: 'uidai', label: 'UIDAI / Aadhaar', officialDomains: ['uidai.gov.in'] },
  { keyword: 'aadhaar', label: 'UIDAI / Aadhaar', officialDomains: ['uidai.gov.in'] },
  { keyword: 'epfo', label: 'EPFO', officialDomains: ['epfindia.gov.in'] },
  { keyword: 'incometax', label: 'Income Tax India', officialDomains: ['incometax.gov.in'] },
  { keyword: 'indiapost', label: 'India Post', officialDomains: ['indiapost.gov.in'] },
  { keyword: 'fedex', label: 'FedEx', officialDomains: ['fedex.com'] },
  { keyword: 'bluedart', label: 'Blue Dart', officialDomains: ['bluedart.com'] },
  { keyword: 'delhivery', label: 'Delhivery', officialDomains: ['delhivery.com'] },
  { keyword: 'trai', label: 'TRAI', officialDomains: ['trai.gov.in'] },
  { keyword: 'cbi', label: 'CBI', officialDomains: ['cbi.gov.in'] },
  { keyword: 'parivahan', label: 'Parivahan / e-Challan', officialDomains: ['parivahan.gov.in'] },
  { keyword: 'amazon', label: 'Amazon', officialDomains: ['amazon.in', 'amazon.com'] },
  { keyword: 'flipkart', label: 'Flipkart', officialDomains: ['flipkart.com'] },
];

const SUSPICIOUS_PATH_TERMS = [
  'kyc',
  'verify',
  'verification',
  'update',
  'suspend',
  'suspended',
  'blocked',
  'refund',
  'claim',
  'reward',
  'bonus',
  'otp',
  'pin',
  'login',
  'signin',
  'secure',
  'challan',
  'customs',
  'parcel',
  'pan-link',
  'aadhaar',
  're-kyc',
];

const DANGEROUS_EXTENSIONS = ['.apk', '.exe', '.bat', '.cmd', '.msi', '.scr', '.vbs', '.ps1', '.zip', '.rar'];

function isIpAddress(hostname: string): boolean {
  const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
  const ipv6Regex = /^\[?[0-9a-fA-F:]+\]?$/;
  if (ipv4Regex.test(hostname)) {
    return hostname.split('.').every((octet) => Number(octet) >= 0 && Number(octet) <= 255);
  }
  return hostname.includes(':') && ipv6Regex.test(hostname);
}

function matchesOfficialDomain(hostname: string, officialDomains: string[]): boolean {
  const cleanHost = hostname.toLowerCase();
  return officialDomains.some((domain) => cleanHost === domain || cleanHost.endsWith(`.${domain}`));
}

export function extractUrlsFromText(text: string): string[] {
  const matches = text.match(/(?:https?:\/\/|www\.)[^\s<>"')\]}]+/gi) ?? [];
  const cleaned = matches.map((m) => m.replace(/[.,;!?]+$/, ''));
  return Array.from(new Set(cleaned)).slice(0, 10);
}

export function inspectUrlStructure(rawInput: string): UrlCheckResult {
  const trimmed = rawInput.trim();
  const hasExplicitScheme = /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(trimmed);
  const candidate = hasExplicitScheme ? trimmed : `https://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new Error('The input could not be parsed as a valid URL structure.');
  }

  if (!parsed.hostname || !parsed.hostname.includes('.') && !isIpAddress(parsed.hostname) && parsed.hostname !== 'localhost') {
    throw new Error('The URL does not contain a recognizable domain name or IP address.');
  }

  const findings: UrlFinding[] = [];
  let score = 0;

  const hostname = parsed.hostname.toLowerCase();
  const parts = hostname.split('.').filter(Boolean);
  const tld = parts.length > 1 ? parts[parts.length - 1] : '';
  const subdomainCount = Math.max(0, parts.length - 2);
  const fullPathAndQuery = `${parsed.pathname}${parsed.search}`.toLowerCase();

  // 1. Scheme check
  if (!hasExplicitScheme) {
    score += 5;
    findings.push({
      check: 'Missing URL Scheme',
      status: 'info',
      detail: 'No http:// or https:// prefix was provided; inspected assuming https:// for structural parsing.',
    });
  } else if (parsed.protocol === 'http:') {
    score += 20;
    findings.push({
      check: 'Unencrypted HTTP Protocol',
      status: 'warning',
      detail: 'Uses unencrypted http:// instead of https://. Legitimate banking, government, and payment portals require HTTPS.',
    });
  } else if (parsed.protocol === 'https:') {
    findings.push({
      check: 'Transport Protocol',
      status: 'pass',
      detail: 'Uses https:// scheme. Note: HTTPS only encrypts transit and does NOT prove the domain owner is legitimate.',
    });
  } else {
    score += 25;
    findings.push({
      check: 'Unusual URL Protocol',
      status: 'danger',
      detail: `Uses non-standard protocol "${parsed.protocol}", which is uncommon for standard web verification links.`,
    });
  }

  // 2. Credential userinfo (@) deception
  if (parsed.username || parsed.password || trimmed.includes('@')) {
    score += 35;
    findings.push({
      check: 'Userinfo (@) Deception Pattern',
      status: 'danger',
      detail: 'Contains "@" before the true destination host, a classic trick to make a scam link look like an official domain.',
    });
  }

  // 3. Raw IP address host
  if (isIpAddress(hostname)) {
    score += 40;
    findings.push({
      check: 'Direct IP Address Host',
      status: 'danger',
      detail: 'Links directly to a numeric IP address rather than a registered domain name — strongly atypical for legitimate organizations.',
    });
  }

  // 4. Punycode / IDN / Non-ASCII lookalike check
  if (hostname.includes('xn--') || /[^\x20-\x7E]/.test(trimmed)) {
    score += 30;
    findings.push({
      check: 'Punycode / Non-ASCII Characters',
      status: 'danger',
      detail: 'Contains Punycode ("xn--") or non-ASCII characters, which can be used in homoglyph lookalike domain attacks.',
    });
  }

  // 5. URL shortener
  if (URL_SHORTENERS.has(hostname)) {
    score += 25;
    findings.push({
      check: 'URL Shortener Detected',
      status: 'warning',
      detail: `Uses "${hostname}", which hides the final destination URL. Avoid clicking shortened links in unexpected SMS/WhatsApp messages.`,
    });
  }

  // 6. Excessive subdomains or hyphenation
  if (subdomainCount >= 3) {
    score += 20;
    findings.push({
      check: 'Excessive Subdomains',
      status: 'warning',
      detail: `Contains ${subdomainCount} subdomain levels (${hostname}). Phishing kits often stack brand names as subdomains before an unrelated root domain.`,
    });
  }
  const hyphenCount = (hostname.match(/-/g) ?? []).length;
  if (hyphenCount >= 3) {
    score += 15;
    findings.push({
      check: 'Heavy Domain Hyphenation',
      status: 'warning',
      detail: `Hostname contains ${hyphenCount} hyphens, a frequent pattern in lookalike phishing domains (e.g., sbi-kyc-update-online.*).`,
    });
  }

  // 7. Brand impersonation heuristic
  for (const target of BRAND_IMPERSONATION_TARGETS) {
    const inHost = hostname.includes(target.keyword);
    const inPath = parsed.pathname.toLowerCase().includes(target.keyword);
    if ((inHost || inPath) && !matchesOfficialDomain(hostname, target.officialDomains)) {
      score += inHost ? 38 : 18;
      findings.push({
        check: `Possible ${target.label} Lookalike`,
        status: 'danger',
        detail: `References "${target.keyword}" while the host "${hostname}" does not match known official domains (${target.officialDomains.join(', ')}).`,
      });
      break;
    }
  }

  // 8. Suspicious / high-abuse TLD
  if (HIGH_ABUSE_TLDS.has(tld)) {
    score += 20;
    findings.push({
      check: 'High-Abuse Top-Level Domain',
      status: 'warning',
      detail: `Uses the ".${tld}" TLD, which is frequently seen in disposable phishing campaigns and rarely used by Indian banks or government agencies.`,
    });
  } else if (hostname.endsWith('.gov.in') || hostname.endsWith('.nic.in')) {
    findings.push({
      check: 'Government Domain Suffix',
      status: 'info',
      detail: `Ends with ".${parts.slice(-2).join('.')}", which is reserved for Indian government entities, though you should still verify the exact full spelling.`,
    });
  }

  // 9. Non-standard port
  if (parsed.port && parsed.port !== '80' && parsed.port !== '443') {
    score += 20;
    findings.push({
      check: 'Non-Standard Port',
      status: 'warning',
      detail: `Specifies custom port :${parsed.port}, which is unusual for public consumer portals.`,
    });
  }

  // 10. Dangerous file download extension
  const matchedExt = DANGEROUS_EXTENSIONS.find((ext) => parsed.pathname.toLowerCase().endsWith(ext));
  if (matchedExt) {
    score += 40;
    findings.push({
      check: 'Direct Executable / Archive Download',
      status: 'danger',
      detail: `Points directly to a "${matchedExt}" file. Malicious .apk files disguised as bank, courier, or e-challan apps are a major fraud vector in India.`,
    });
  }

  // 11. Suspicious path/query lure keywords
  const matchedTerms = SUSPICIOUS_PATH_TERMS.filter((term) => fullPathAndQuery.includes(term));
  if (matchedTerms.length > 0) {
    score += Math.min(24, matchedTerms.length * 8);
    findings.push({
      check: 'Lure Keywords in Path or Query',
      status: 'warning',
      detail: `Contains common social-engineering path terms: ${matchedTerms.slice(0, 5).map((t) => `"${t}"`).join(', ')}.`,
    });
  }

  // 12. Excessive percent encoding or very long URL
  const encodedMatches = trimmed.match(/%[0-9A-Fa-f]{2}/g) ?? [];
  if (encodedMatches.length >= 6 || trimmed.length > 140) {
    score += 12;
    findings.push({
      check: 'Obfuscation or Abnormal Length',
      status: 'warning',
      detail: `URL length (${trimmed.length} chars) or percent-encoding (${encodedMatches.length} sequences) may obscure redirect targets or tracking parameters.`,
    });
  }

  if (findings.every((f) => f.status === 'pass' || f.status === 'info')) {
    findings.push({
      check: 'No Obvious Structural Red Flags',
      status: 'info',
      detail: 'No common structural phishing markers (IP host, Punycode, shortener, dangerous extension, or known brand mismatch) were detected in the URL syntax alone.',
    });
  }

  const clampedScore = Math.max(0, Math.min(100, score));
  let structural_risk_level: UrlCheckResult['structural_risk_level'] = 'NO_OBVIOUS_RED_FLAGS';
  if (clampedScore >= 60) {
    structural_risk_level = 'HIGH_RISK';
  } else if (clampedScore >= 30) {
    structural_risk_level = 'SUSPICIOUS';
  } else if (clampedScore > 0) {
    structural_risk_level = 'LOW_CONCERN';
  }

  return {
    submitted_input: trimmed,
    normalized_url: parsed.toString(),
    parsed_components: {
      protocol: parsed.protocol,
      hostname,
      port: parsed.port || (parsed.protocol === 'https:' ? '443 (default)' : parsed.protocol === 'http:' ? '80 (default)' : 'none'),
      pathname: parsed.pathname || '/',
      query: parsed.search || '',
      tld: tld ? `.${tld}` : 'none',
      subdomain_count: subdomainCount,
    },
    structural_risk_level,
    structural_risk_score: clampedScore,
    findings,
    limitation_notice:
      'Structural & lexical inspection only. PausePoint does NOT query live WHOIS records, SSL certificate chains, DNS history, or external domain reputation databases. Absence of structural red flags does NOT mean a URL is safe.',
  };
}
