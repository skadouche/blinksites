'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { FORM } from '@/lib/content';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function LeadForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    const formData = new FormData(e.currentTarget);
    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (key) formData.append('access_key', key);
    formData.append('subject', 'New BlinkSites lead');
    formData.append('from_name', 'BlinkSites Website');

    try {
      if (!key) {
        // No backend wired yet — simulate success locally so demo works.
        await new Promise(r => setTimeout(r, 700));
        setStatus('success');
        return;
      }
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      const json = await res.json();
      if (json.success) setStatus('success');
      else {
        setStatus('error');
        setErrorMsg(json.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please try again.');
    }
  }

  return (
    <section id="book" className="section-padding">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-3xl glow-border rounded-3xl"
        >
          <div className="relative rounded-3xl bg-gradient-to-br from-bg-elev to-bg-base p-8 md:p-14">
            <div className="text-center mb-10">
              <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight">
                {FORM.header}
              </h2>
              <p className="mt-4 text-text-muted max-w-xl mx-auto leading-relaxed">{FORM.sub}</p>
            </div>

            {status === 'success' ? (
              <div className="text-center py-10">
                <div className="mx-auto mb-5 h-14 w-14 rounded-full bg-accent-mint/10 border border-accent-mint/40 flex items-center justify-center text-accent-mint">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="font-display font-bold text-2xl mb-2">You're in.</h3>
                <p className="text-text-muted">
                  We'll reach out within 24 hours to lock in your free strategy session.
                </p>
                <p className="mt-4 text-sm text-text-muted">
                  Prefer email?{' '}
                  <a
                    href={`mailto:${FORM.email}`}
                    className="text-accent-mint hover:underline underline-offset-4"
                  >
                    {FORM.email}
                  </a>
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                {/* Honeypot */}
                <input
                  type="text"
                  name="botcheck"
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />
                <Field name="business" label="Business Name" placeholder="Aurora Café" />
                <Field name="name" label="Your Name" placeholder="Jane Doe" />
                <Field
                  name="phone"
                  label="Phone / WhatsApp"
                  placeholder="+91 98xxx xxxxx"
                  type="tel"
                />

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-primary w-full !py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                >
                  {status === 'loading' ? 'Sending…' : FORM.cta}
                  {status !== 'loading' && <ArrowRight className="h-4 w-4" />}
                </button>

                {status === 'error' && (
                  <p className="text-center text-sm text-red-400">{errorMsg}</p>
                )}
                <p className="text-center text-xs text-text-muted/70 pt-2">
                  No spam. No obligations. Just a focused 15-minute conversation.
                </p>
                <p className="text-center text-sm text-text-muted pt-1">
                  Prefer email?{' '}
                  <a
                    href={`mailto:${FORM.email}`}
                    className="text-accent-mint hover:underline underline-offset-4"
                  >
                    {FORM.email}
                  </a>
                </p>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  placeholder,
  type = 'text'
}: {
  name: string;
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-widest text-text-muted">{label}</span>
      <input
        required
        name={name}
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl bg-white/[0.03] border border-white/[0.08] px-4 py-4 text-white placeholder:text-white/30 outline-none focus:border-accent-mint/60 focus:bg-white/[0.05] transition"
      />
    </label>
  );
}
