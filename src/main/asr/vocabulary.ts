import type { ProfilePreset } from '@shared/types'

// Terms an interview type adds to the user's own list. Only the spelling of a word that was recognized changes, so they are
// single words, and none of them is an ordinary word in a language that is spoken.
const TERMS: Partial<Record<ProfilePreset, string[]>> = {
  web_pentest:
    'OWASP SQLi XSS CSRF SSRF XXE SSTI IDOR RCE LFI RFI JWT OAuth SAML CORS CSP WAF CVE CVSS PTES WSTG HttpOnly SameSite Nmap sqlmap ffuf Gobuster Nuclei Nessus Nikto Metasploit GraphQL'.split(' ')
}

export function vocabularyFor(preset: ProfilePreset, own: string[]): string[] {
  const known = new Set(own.map((w) => w.toLowerCase()))
  return [...own, ...(TERMS[preset] ?? []).filter((w) => !known.has(w.toLowerCase()))]
}
