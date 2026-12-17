const experience = [
  { period: 'OCT 2026 — PRESENT', role: 'Team Member', org: 'Chick-fil-A Restaurants', detail: 'Accurate front-counter ordering and payments; high-volume pickup and dine-in execution; health and safety standards.' },
  { period: 'MAY — JUL 2026', role: 'Summer Camp Counselor', org: 'Code Ninjas', detail: 'Taught Roblox game development and stop-motion animation while maintaining camper safety and secure, clean facilities.' },
];

const education = [
  ['Aims Community College', 'Cybersecurity college coursework · RaptorTECH P-TECH · In progress'],
  ['Silver Creek High School', 'High School Diploma · In progress'],
];

export default function ExperienceLedger() {
  return (
    <section id="experience" className="py-10">
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-emerald">Operator record</p>
      <h2 className="mt-1 font-display text-3xl font-semibold">Experience & Education</h2>
      <div className="mt-5 border-t border-hairline">
        {experience.map((item) => (
          <article key={item.org} className="grid gap-2 border-b border-hairline py-5 md:grid-cols-[150px_1fr]">
            <time className="font-mono text-[10px] text-amber">{item.period}</time>
            <div><h3 className="font-semibold">{item.role} · {item.org}</h3><p className="mt-2 text-sm leading-6 text-bone/60">{item.detail}</p></div>
          </article>
        ))}
        {education.map(([school, detail]) => (
          <article key={school} className="grid gap-2 border-b border-hairline py-5 md:grid-cols-[150px_1fr]">
            <span className="font-mono text-[10px] text-emerald">IN PROGRESS</span>
            <div><h3 className="font-semibold">{school}</h3><p className="mt-1 text-sm text-bone/60">{detail}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}
