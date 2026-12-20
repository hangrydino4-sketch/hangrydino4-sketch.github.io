import { useState } from 'react';
import { projects } from '../data/projects.js';
import ProjectCard from './ProjectCard.jsx';
import { ProjectModal } from './ProjectLedger.jsx';

export default function ProjectsSection({ sound }) {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <section id="projects" className="border-b border-hairline py-10" aria-labelledby="projects-heading">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-purple)]">Implementation ledger</p>
        <h2 id="projects-heading" className="mt-1 font-display text-3xl font-semibold">Selected Projects</h2>
        <div className="mt-5 border-t border-hairline">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} sound={sound} onSelect={setSelected} />
          ))}
        </div>
      </section>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
