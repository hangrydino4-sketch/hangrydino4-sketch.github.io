import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE_OUT_EXPO, SPRING_SNAPPY, TACTILE_HOVER, TACTILE_TAP } from './MotionPrimitives.jsx';

const EMAIL = 'elijahbergwork@gmail.com';
const PHONE = '303-946-3798';

export default function ContactSection({ sound }) {
  const [emailCopyStatus, setEmailCopyStatus] = useState('Copy Email');
  const [phoneCopyStatus, setPhoneCopyStatus] = useState('Copy Phone');
  const emailTimer = useRef(null);
  const phoneTimer = useRef(null);

  useEffect(() => () => {
    window.clearTimeout(emailTimer.current);
    window.clearTimeout(phoneTimer.current);
  }, []);

  async function copyValue(value, setStatus, timerRef, defaultStatus) {
    try {
      await navigator.clipboard.writeText(value);
      sound?.playClick();
      setStatus('Copied!');
    } catch {
      setStatus('Copy unavailable');
    }
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setStatus(defaultStatus), 1600);
  }

  return (
    <motion.section id="contact" className="border-t border-hairline py-10" aria-labelledby="contact-title" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}>
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-purple)]">Direct channel</p>
      <h2 id="contact-title" className="mt-1 font-display text-3xl font-semibold">Contact</h2>
      <dl className="mt-5 grid gap-4 border-t border-hairline pt-5">
        <div>
          <dt className="font-mono text-[10px] uppercase text-bone/60">Email</dt>
          <dd className="mt-2 flex flex-wrap items-center gap-3">
            <a href={`mailto:${EMAIL}`} className="font-mono text-sm text-[var(--accent-purple)]">{EMAIL}</a>
            <motion.button layout type="button" onClick={() => copyValue(EMAIL, setEmailCopyStatus, emailTimer, 'Copy Email')} whileHover={TACTILE_HOVER} whileTap={TACTILE_TAP} transition={SPRING_SNAPPY} className="min-h-11 min-w-24 border border-hairline px-3 font-mono text-[10px] text-bone">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={emailCopyStatus} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}>{emailCopyStatus}</motion.span>
              </AnimatePresence>
            </motion.button>
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] uppercase text-bone/60">Phone</dt>
          <dd className="mt-2 flex flex-wrap items-center gap-3">
            <a href="tel:+13039463798" className="font-mono text-sm text-[var(--accent-purple)]">{PHONE}</a>
            <motion.button layout type="button" onClick={() => copyValue(PHONE, setPhoneCopyStatus, phoneTimer, 'Copy Phone')} whileHover={TACTILE_HOVER} whileTap={TACTILE_TAP} transition={SPRING_SNAPPY} className="min-h-11 min-w-24 border border-hairline px-3 font-mono text-[10px] text-bone">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={phoneCopyStatus} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}>{phoneCopyStatus}</motion.span>
              </AnimatePresence>
            </motion.button>
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] uppercase text-bone/60">GitHub</dt>
          <dd className="mt-1"><a href="https://github.com/hangrydino4-sketch" target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-[var(--accent-purple)]">https://github.com/hangrydino4-sketch</a></dd>
        </div>
      </dl>
    </motion.section>
  );
}
