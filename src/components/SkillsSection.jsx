import { skillCategories } from '../data/skills.js';

export default function SkillsSection() {
  return (
    <section id="skills" className="border-b border-hairline py-10" aria-labelledby="skills-heading">
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-purple)]">Technical inventory</p>
      <h2 id="skills-heading" className="mt-1 font-display text-3xl font-semibold">Skills</h2>
      <div className="mt-5 grid gap-px border border-hairline bg-hairline md:grid-cols-2">
        {skillCategories.map((category) => (
          <article key={category.title} className="bg-obsidian p-5">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-purple)]">{category.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <li key={skill} className="border border-hairline px-3 py-2 font-mono text-xs text-bone/80">{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
