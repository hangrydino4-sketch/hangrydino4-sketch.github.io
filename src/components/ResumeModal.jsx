import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Printer, X } from 'lucide-react';
import useModalFocus from '../hooks/useModalFocus.js';
import { SPRING_SNAPPY, TACTILE_HOVER, TACTILE_TAP } from './MotionPrimitives.jsx';

const resumeText = `Elijah Berg
Longmont, CO 80503 | (303) 946-3798 | elijahbergwork@gmail.com
github.com/hangrydino4-sketch | linkedin.com/in/elijah-berg-3b345b3b5

Professional Summary
Cybersecurity student at Aims Community College with hands-on experience teaching Roblox game development and stop-motion animation. Microsoft Office Specialist certified and familiar with AI models, combining strong technical aptitude with communication, problem-solving, and customer service skills built through roles at Chick-fil-A and Code Ninjas. Bilingual in English and Chinese.

Experience
Chick-fil-A Team Member — Chick-fil-A Restaurants, Longmont, CO — October 2026 to Present
• Deliver welcoming customer service and process payments efficiently.
• Assemble, package, and verify dine-in, carry-out, and mobile pickup orders.
• Maintain clean, organized, and well-stocked service areas.

Summer Camp Counselor — Code Ninjas, Louisville, CO — May 2026 to July 2026
• Ensured camper safety and maintained a secure environment.
• Maintained clean and healthy camp facilities.
• Taught campers Roblox game development and stop-motion animation.

Education
Aims Community College — Cybersecurity college coursework, in progress
Silver Creek High School — High school diploma, in progress

Certifications
Microsoft Office Specialist
Valid Driver’s License

Languages
English — Fluent
Chinese (中文) — Fluent`;

export default function ResumeModal({ open, onClose }) {
  const [copyStatus, setCopyStatus] = useState('');
  const panelRef = useModalFocus(open, onClose);
  if (!open) return null;

  async function copyResume() {
    try {
      await navigator.clipboard.writeText(resumeText);
      setCopyStatus('Copied');
    } catch {
      setCopyStatus('Copy unavailable');
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm" role="presentation">
      <article ref={panelRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="resume-title" className="modal-panel max-h-[92vh] w-full max-w-3xl overflow-y-auto border border-hairline bg-panel p-6 md:p-10">
        <header className="flex justify-between gap-4 border-b border-hairline pb-5">
          <div>
            <h2 id="resume-title" className="font-display text-3xl">Elijah Berg</h2>
            <p className="mt-1 font-mono text-[10px] text-[var(--accent-purple)]">Longmont, CO · elijahbergwork@gmail.com · 303-946-3798</p>
          </div>
          <div className="flex items-center gap-2">
            <motion.button type="button" onClick={copyResume} whileHover={TACTILE_HOVER} whileTap={TACTILE_TAP} transition={SPRING_SNAPPY} className="flex min-h-11 items-center gap-2 border border-hairline px-3 font-mono text-[10px]"><Copy aria-hidden="true" size={14} /> {copyStatus || 'Copy'}</motion.button>
            <motion.button type="button" onClick={() => window.print()} whileHover={TACTILE_HOVER} whileTap={TACTILE_TAP} transition={SPRING_SNAPPY} className="flex min-h-11 items-center gap-2 border border-hairline px-3 font-mono text-[10px]"><Printer aria-hidden="true" size={14} /> Print</motion.button>
            <motion.button type="button" onClick={onClose} aria-label="Close resume" whileHover={TACTILE_HOVER} whileTap={TACTILE_TAP} transition={SPRING_SNAPPY} className="min-h-11 min-w-11"><X aria-hidden="true" className="mx-auto" /></motion.button>
          </div>
        </header>
        <section className="mt-6">
          <h3 className="font-mono text-xs text-[var(--accent-purple)]">PROFESSIONAL SUMMARY</h3>
          <p className="mt-2 text-sm leading-7 text-bone/70">Cybersecurity student at Aims Community College with hands-on experience teaching Roblox game development and stop-motion animation. Microsoft Office Specialist certified and familiar with AI models, combining strong technical aptitude with communication, problem-solving, and customer service skills built through roles at Chick-fil-A and Code Ninjas. Bilingual in English and Chinese.</p>
        </section>
        <section className="mt-7">
          <h3 className="font-mono text-xs text-[var(--accent-purple)]">EXPERIENCE</h3>
          <div className="mt-3 space-y-5 text-sm">
            <div><strong>Chick-fil-A Team Member · October 2026 – Present</strong><p className="mt-1 text-bone/65">Accurate front-counter ordering and payment, efficient dine-in/carry-out/mobile pickup execution, and compliant clean service areas.</p></div>
            <div><strong>Summer Camp Counselor · Code Ninjas · May 2026 – July 2026</strong><p className="mt-1 text-bone/65">Supervised camper safety, maintained facilities, and taught Roblox game development and stop-motion animation.</p></div>
          </div>
        </section>
        <section className="mt-7 grid gap-5 sm:grid-cols-2">
          <div><h3 className="font-mono text-xs text-[var(--accent-purple)]">EDUCATION</h3><p className="mt-3 text-sm">Aims Community College — Cybersecurity college coursework, in progress<br />Silver Creek High School — Diploma, in progress</p></div>
          <div><h3 className="font-mono text-xs text-[var(--accent-purple)]">CREDENTIALS & LANGUAGES</h3><p className="mt-3 text-sm">Microsoft Office Specialist<br />Driver's License<br />English — Fluent<br />Chinese (中文) — Fluent</p></div>
        </section>
      </article>
    </div>
  );
}
