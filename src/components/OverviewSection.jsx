import { motion } from 'framer-motion';

export default function OverviewSection({ onNavigate, sound }) {
  return (
    <motion.section id="overview" className="border-b border-hairline py-10" aria-labelledby="overview-heading" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-purple)]">Executive brief // AI security</p>
      <h1
        id="overview-heading"
        className="mt-3 max-w-4xl font-display font-semibold leading-[0.95]"
        style={{ fontSize: 'clamp(2.75rem, 6vw, 5.75rem)', letterSpacing: '-0.04em' }}
      >
        Practical AI &amp; Python tools for real-world workflows.
      </h1>
      <p className="mt-6 max-w-3xl text-base leading-7 text-bone/80">
        I build AI-powered security tools and Python automation scripts for real-world workflows. My projects use RAG, agentic triage, and built-in guardrails to turn raw logs and alerts into clear, reliable actions.
      </p>
      <div className="mt-7 grid border border-hairline sm:grid-cols-3">
        {[
          ['Live', 'Local Heuristic Engine'],
          ['6', 'Shipped Security / AI Systems'],
          ['P-TECH', 'Dual-Enrollment Cybersecurity'],
        ].map(([value, label], index) => (
          <div key={label} className={`px-4 py-4 ${index > 0 ? 'border-t border-hairline sm:border-l sm:border-t-0' : ''}`}>
            <strong className="block font-mono text-sm text-[var(--accent-purple)]">{value}</strong>
            <span className="mt-1 block font-mono text-[9px] uppercase leading-4 tracking-[0.12em] text-bone/70">{label}</span>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
