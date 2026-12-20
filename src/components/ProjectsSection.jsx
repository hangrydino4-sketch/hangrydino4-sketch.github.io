import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { projects } from '../data/projects.js';
import ProjectCard from './ProjectCard.jsx';
import { ProjectModal } from './ProjectLedger.jsx';
import { EASE_OUT_EXPO } from './MotionPrimitives.jsx';

export default function ProjectsSection({ sound }) {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <motion.section id="projects" className="border-b border-hairline py-10" aria-labelledby="projects-heading" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}>
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-purple)]">Implementation ledger</p>
        <h2 id="projects-heading" className="mt-1 font-display text-3xl font-semibold">Selected Projects</h2>
        <div className="mt-5 border-t border-hairline">
          {projects.map((project, index) => (
            <motion.div key={project.id} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.35, delay: index * 0.05, ease: EASE_OUT_EXPO }}>
              <ProjectCard project={project} index={index} sound={sound} onSelect={setSelected} />
            </motion.div>
          ))}
        </div>
      </motion.section>
      <AnimatePresence>
        {selected && <ProjectModal key="project-modal" project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </>
  );
}
