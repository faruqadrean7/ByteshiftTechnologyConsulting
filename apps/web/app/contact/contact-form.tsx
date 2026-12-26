'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import type { Locale } from '@/lib/public-cms';

export function ContactForm({ locale, privacyNote }: { locale: Locale; privacyNote: string }) {
  const en = locale === 'en'; const prefix = en ? '/en' : '';
  const [state, setState] = useState<'idle'|'sending'|'success'|'error'>('idle');
  const [error, setError] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const payload = Object.fromEntries(['name','email','whatsapp','topic','message'].map(key => [key,String(data.get(key) || '').trim()]));
    if (Object.values(payload).some(value => !value)) { setError(en ? 'Complete every field.' : 'Lengkapi semua kolom.'); return; }
    setState('sending'); setError('');
    try {
      const response = await fetch('/api/v1/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
      if (!response.ok) {
        if (response.status === 429) { setState('error'); setError(en ? 'Too many messages have been sent. Please try again later.' : 'Terlalu banyak pesan dikirim. Silakan coba lagi nanti.'); return; }
        throw new Error('submit failed');
      }
      form.reset(); setState('success');
    } catch {
      setState('error'); setError(en ? 'Your message could not be sent. Please try again later.' : 'Pesan belum berhasil dikirim. Coba lagi nanti.');
    }
  }
  return <form className="contact-form" onSubmit={submit} noValidate={false}><div className="form-row"><label>{en ? 'Full name' : 'Nama lengkap'} <input type="text" name="name" placeholder={en ? 'Your name' : 'Nama Anda'} autoComplete="name" required maxLength={120} /></label><label>Email <input type="email" name="email" placeholder="nama@perusahaan.com" autoComplete="email" required maxLength={254} /></label></div><div className="form-row"><label>{en ? 'WhatsApp number' : 'Nomor WhatsApp'}<input type="tel" name="whatsapp" placeholder="+628123456789" autoComplete="tel" required pattern="\+[0-9]{8,16}" title={en ? "Use + followed by 8–16 digits" : "Gunakan + diikuti 8–16 angka"} maxLength={17} /></label><label>{en ? 'Topic' : 'Topik'} <select name="topic" defaultValue="" required><option value="" disabled>{en ? 'Choose a topic' : 'Pilih topik'}</option><option value="general">{en ? 'General discussion' : 'Diskusi umum'}</option><option value="partnership">{en ? 'Partnership opportunity' : 'Peluang kerja sama'}</option><option value="other">{en ? 'Other question' : 'Pertanyaan lainnya'}</option></select></label></div><label>{en ? 'Message' : 'Pesan'} <textarea name="message" rows={5} placeholder={en ? 'Tell us about your inquiry...' : 'Ceritakan secara singkat...'} required minLength={10} maxLength={5000} /></label><p className="form-privacy">{privacyNote} {en ? 'Read our ' : 'Baca '}<Link href={`${prefix}/privacy`}>{en ? 'privacy information' : 'informasi privasi'}</Link>.</p><div aria-live="polite" role="status">{state === 'success' && <p className="form-success">{en ? 'Your message has been sent.' : 'Pesan Anda berhasil dikirim.'}</p>}{error && <p className="form-error">{error}</p>}</div><button type="submit" disabled={state === 'sending'} className="form-submit">{state === 'sending' ? (en ? 'Sending…' : 'Mengirim…') : (en ? 'Send message' : 'Kirim pesan')} <span aria-hidden="true">+</span></button></form>;
}
