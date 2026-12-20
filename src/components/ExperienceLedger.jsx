const experience = [
  { period: 'OCT 2026 — PRESENT', role: 'Team Member', org: 'Chick-fil-A Restaurants', detail: 'Deliver welcoming customer service and accurate front-counter ordering and payments. Assemble, package, and verify dine-in, carry-out, and mobile pickup orders; maintain clean, organized, and well-stocked service areas.' },
  { period: 'MAY — JUL 2026', role: 'Summer Camp Counselor', org: 'Code Ninjas', detail: 'Ensured camper safety and maintained a secure environment. Maintained camp facilities and taught campers Roblox game development and stop-motion animation.' },
];

const education = [
  ['Aims Community College & Silver Creek High School', 'Dual-enrollment Cybersecurity Major · RaptorTECH P-TECH · In progress (2024–2028)'],
];

export default function ExperienceLedger() {
  return (
    <section id="experience" className="py-10" aria-labelledby="experience-title">
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-purple)]">Operator record</p>
      <h2 id="experience-title" className="mt-1 font-display text-3xl font-semibold">Experience & Education</h2>
      <div className="mt-5 border-t border-hairline">
        {experience.map((item) => (
          <article key={item.org} className="grid gap-2 border-b border-hairline py-5 md:grid-cols-[150px_1fr]">
            <time className="font-mono text-[10px] text-[var(--accent-purple)]">{item.period}</time>
            <div><h3 className="font-semibold">{item.role} · {item.org}</h3><p className="mt-2 text-sm leading-6 text-bone/60">{item.detail}</p></div>
          </article>
        ))}
        {education.map(([school, detail]) => (
          <article key={school} className="grid gap-2 border-b border-hairline py-5 md:grid-cols-[150px_1fr]">
            <span className="font-mono text-[10px] text-[var(--accent-purple)]">IN PROGRESS</span>
            <div><h3 className="font-semibold">{school}</h3><p className="mt-1 text-sm text-bone/60">{detail}</p></div>
          </article>
        ))}
        <article className="grid gap-2 border-b border-hairline py-5 md:grid-cols-[150px_1fr]">
          <span className="font-mono text-[10px] text-[var(--accent-purple)]">CREDENTIALS</span>
          <div><h3 className="font-semibold">Microsoft Office Specialist · Valid Driver’s License</h3><p className="mt-1 text-sm text-bone/60">Languages: English (Fluent) · Chinese (中文) (Fluent)</p></div>
        </article>
      </div>
    </section>
  );
}
