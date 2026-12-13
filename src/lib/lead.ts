import { contact } from '../contact';

export const leadSubject = 'Yêu cầu tư vấn vật liệu';

export type LeadStatus = 'sent' | 'fallback' | 'error';

/** Plain-text version of a lead, used for email, Zalo and the clipboard. */
export function leadText(fields: Record<string, string>) {
  return Object.entries(fields).map(([label, value]) => `${label}: ${value}`).join('\n');
}

export function leadMailto(fields: Record<string, string>) {
  return `mailto:${contact.email}?subject=${encodeURIComponent(leadSubject)}&body=${encodeURIComponent(leadText(fields))}`;
}

/**
 * Sends a lead to VITE_LEAD_ENDPOINT when it is configured (any service that
 * accepts a JSON POST, such as Formspree). Without an endpoint, or when the
 * request fails, the caller shows other ways to send it (Zalo, phone, email),
 * so a visitor without an email app is never left with nothing.
 */
export async function submitLead(fields: Record<string, string>): Promise<LeadStatus> {
  const endpoint = import.meta.env.VITE_LEAD_ENDPOINT;
  if (!endpoint) return 'fallback';
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _subject: leadSubject, ...fields }),
    });
    return response.ok ? 'sent' : 'error';
  } catch {
    return 'error';
  }
}

/** Copies the lead so the visitor can paste it into Zalo. Returns false when the browser refuses. */
export async function copyLead(fields: Record<string, string>) {
  try {
    await navigator.clipboard.writeText(leadText(fields));
    return true;
  } catch {
    return false;
  }
}
