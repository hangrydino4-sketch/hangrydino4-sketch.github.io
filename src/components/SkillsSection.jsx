import { motion } from 'framer-motion';
import { skillCategories } from '../data/skills.js';
import { EASE_OUT_EXPO } from './MotionPrimitives.jsx';

export default function SkillsSection() {
  return (
    <motion.section id="skills" className="border-b border-hairline py-10" aria-labelledby="skills-heading" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}>
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-purple)]">Technical inventory</p>
      <h2 id="skills-heading" className="mt-1 font-display text-3xl font-semibold">Skills</h2>
      <div className="mt-5 grid gap-px border border-hairline bg-hairline md:grid-cols-2">
        {skillCategories.map((category, index) => (
          <motion.article key={category.title} className="bg-obsidian p-5" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.35, delay: index * 0.06, ease: EASE_OUT_EXPO }}>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-purple)]">{category.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <li key={skill} className="border border-hairline px-3 py-2 font-mono text-xs text-bone/80">{skill}</li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
