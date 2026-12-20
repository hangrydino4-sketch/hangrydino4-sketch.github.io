export default function OverviewSection({ onNavigate, sound }) {
  return (
    <section id="overview" className="border-b border-hairline py-10" aria-labelledby="overview-heading">
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-purple)]">Executive brief // AI security</p>
      <h1
        id="overview-heading"
        className="mt-3 max-w-4xl font-display font-semibold leading-[0.95]"
        style={{ fontSize: 'clamp(2.75rem, 6vw, 5.75rem)', letterSpacing: '-0.04em' }}
      >
        Applied AI for faster, safer defenses.
      </h1>
      <p className="mt-6 max-w-3xl text-base leading-7 text-bone/80">
        Elijah Berg builds AI-assisted security workflows and deterministic Python tools for real operational environments.
        His work combines retrieval, agentic triage, and guardrails to turn noisy technical signals into inspectable action.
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
    </section>
  );
}
