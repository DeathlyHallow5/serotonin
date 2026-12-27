import type { InterviewType, Profile, ProfilePreset } from '@shared/types'

// Terms an interview type adds to the user's own list. Only the spelling of a word that was recognized changes, so they are
// single words, and none of them is an ordinary word in a language that is spoken.
const TERMS: Partial<Record<ProfilePreset, string[]>> = {
  web_pentest:
    'OWASP SQLi XSS CSRF SSRF XXE SSTI IDOR RCE LFI RFI JWT OAuth SAML CORS CSP WAF CVE CVSS PTES WSTG HttpOnly SameSite Nmap sqlmap ffuf Gobuster Nuclei Nessus Nikto Metasploit GraphQL'.split(
      ' '
    )
}

export function vocabularyFor(preset: Profile['preset'], own: string[], types: InterviewType[] = []): string[] {
  const known = new Set(own.map((w) => w.toLowerCase()))
  return [...own, ...(types.find((x) => x.id === preset)?.terms ?? TERMS[preset as ProfilePreset] ?? []).filter((w) => !known.has(w.toLowerCase()))]
}
