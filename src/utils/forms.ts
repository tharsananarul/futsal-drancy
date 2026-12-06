export const fieldLimits = { name: 80, email: 254, phone: 32, message: 3000 } as const;

export function isEmail(value: string) {
  const email = value.trim();
  return email.length <= fieldLimits.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isPhone(value: string) {
  if (value.length > fieldLimits.phone || !/^\+?[\d\s().-]+$/.test(value)) return false;
  const number = value.replace(/[\s().-]/g, '');
  return /^(?:0[1-9]\d{8}|(?:\+|00)[1-9]\d{7,14})$/.test(number);
}

type EmailDraft = { address: string; subject: string; body: string };

export async function submitForm(id: string | undefined, fields: Record<string, string>, form: HTMLFormElement, fallback: EmailDraft) {
  const honeypot = String(new FormData(form).get('_gotcha') ?? '');

  if (!id) {
    if (honeypot) throw new Error('Champ anti-spam renseigné');
    const subject = `mailto:${fallback.address}?subject=${encodeURIComponent(fallback.subject)}`;
    const draft = `${subject}&body=${encodeURIComponent(fallback.body)}`;
    const fitsInEmail = draft.length <= 1800;
    window.location.assign(fitsInEmail ? draft : subject);
    return fitsInEmail ? 'email' : 'copy';
  }

  if (!/^[a-z0-9]+$/i.test(id)) throw new Error('Identifiant de formulaire invalide');

  const response = await fetch(`https://formspree.io/f/${id}`, {
    method: 'POST',
    mode: 'cors',
    credentials: 'omit',
    referrerPolicy: 'strict-origin-when-cross-origin',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...fields, _gotcha: honeypot }),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`Formspree HTTP ${response.status}`);
  return 'success';
}
