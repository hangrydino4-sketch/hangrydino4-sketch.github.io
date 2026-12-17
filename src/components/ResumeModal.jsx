import { X } from 'lucide-react';

export default function ResumeModal({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm" role="dialog" aria-modal="true">
      <article className="max-h-[92vh] w-full max-w-3xl overflow-y-auto border border-hairline bg-panel p-6 md:p-10">
        <header className="flex justify-between border-b border-hairline pb-5">
          <div><h2 className="font-display text-3xl">Elijah Berg</h2><p className="mt-1 font-mono text-[10px] text-emerald">Longmont, CO · hangrydino4@gmail.com · 303-946-3798</p></div>
          <button onClick={onClose} aria-label="Close resume"><X /></button>
        </header>
        <section className="mt-6">
          <h3 className="font-mono text-xs text-amber">PROFESSIONAL SUMMARY</h3>
          <p className="mt-2 text-sm leading-7 text-bone/70">Cybersecurity student at Aims Community College with hands-on experience teaching Roblox game development and stop-motion animation. Microsoft Office Specialist certified and familiar with AI models, combining strong technical aptitude with communication, problem-solving, and customer service skills built through roles at Chick-fil-A and Code Ninjas. Bilingual in English and Chinese.</p>
        </section>
        <section className="mt-7">
          <h3 className="font-mono text-xs text-amber">EXPERIENCE</h3>
          <div className="mt-3 space-y-5 text-sm">
            <div><strong>Chick-fil-A Team Member · October 2026 – Present</strong><p className="mt-1 text-bone/65">Accurate front-counter ordering and payment, efficient dine-in/carry-out/mobile pickup execution, and compliant clean service areas.</p></div>
            <div><strong>Summer Camp Counselor · Code Ninjas · May 2026 – July 2026</strong><p className="mt-1 text-bone/65">Supervised camper safety, maintained facilities, and taught Roblox game development and stop-motion animation.</p></div>
          </div>
        </section>
        <section className="mt-7 grid gap-5 sm:grid-cols-2">
          <div><h3 className="font-mono text-xs text-amber">EDUCATION</h3><p className="mt-3 text-sm">Aims Community College — Cybersecurity college coursework, in progress<br />Silver Creek High School — Diploma, in progress</p></div>
          <div><h3 className="font-mono text-xs text-emerald">CREDENTIALS</h3><p className="mt-3 text-sm">Microsoft Office Specialist<br />Driver's License</p></div>
        </section>
      </article>
    </div>
  );
}
