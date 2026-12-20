import { useEffect, useRef, useState } from 'react';

const EMAIL = 'elijahbergwork@gmail.com';

export default function ContactSection({ sound }) {
  const [copyStatus, setCopyStatus] = useState('Copy Email');
  const resetTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      sound?.playClick();
      setCopyStatus('Copied!');
    } catch {
      setCopyStatus('Copy unavailable');
    }
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopyStatus('Copy Email'), 1600);
  }

  return (
    <section id="contact" className="border-t border-hairline py-10" aria-labelledby="contact-title">
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-purple)]">Direct channel</p>
      <h2 id="contact-title" className="mt-1 font-display text-3xl font-semibold">Contact</h2>
      <dl className="mt-5 grid gap-4 border-t border-hairline pt-5">
        <div>
          <dt className="font-mono text-[10px] uppercase text-bone/60">Email</dt>
          <dd className="mt-2 flex flex-wrap items-center gap-3">
            <a href={`mailto:${EMAIL}`} className="font-mono text-sm text-[var(--accent-purple)]">{EMAIL}</a>
            <button type="button" onClick={copyEmail} className="min-h-11 border border-hairline px-3 font-mono text-[10px] text-bone">{copyStatus}</button>
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] uppercase text-bone/60">GitHub</dt>
          <dd className="mt-1"><a href="https://github.com/hangrydino4-sketch" target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-[var(--accent-purple)]">https://github.com/hangrydino4-sketch</a></dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] uppercase text-bone/60">Location</dt>
          <dd className="mt-1 font-mono text-sm">Longmont, CO</dd>
        </div>
      </dl>
    </section>
  );
}
