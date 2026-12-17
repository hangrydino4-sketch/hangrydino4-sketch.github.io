import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

function ProjectModal({ project, onClose }) {
  const [tab, setTab] = useState('Demo');
  useEffect(() => {
    const close = (event) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [onClose]);

  if (!project) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm" role="dialog" aria-modal="true">
      <div className="max-h-[92vh] w-full max-w-5xl overflow-hidden border border-hairline bg-panel">
        <header className="flex items-start justify-between border-b border-hairline p-5">
          <div><p className="font-mono text-[10px] text-amber">{project.index} / {project.badge}</p><h2 className="mt-2 font-display text-2xl">{project.title}</h2></div>
          <button onClick={onClose} aria-label="Close project"><X /></button>
        </header>
        <nav className="flex border-b border-hairline">
          {['Demo', 'Source', 'Architecture'].map((name) => (
            <button key={name} onClick={() => setTab(name)} className={`border-r border-hairline px-5 py-3 font-mono text-[11px] ${tab === name ? 'bg-amber text-obsidian' : 'text-bone/60'}`}>{name}</button>
          ))}
        </nav>
        <div className="max-h-[68vh] overflow-y-auto p-5">
          {tab === 'Demo' && (
            <div className="space-y-5">
              <p className="max-w-3xl text-bone/70">{project.shortDesc}</p>
              <div className="grid gap-3 md:grid-cols-3">
                {project.artifacts?.map((artifact) => (
                  <div key={artifact.title} className="border border-hairline p-4">
                    <p className="font-mono text-[9px] uppercase text-emerald">{artifact.stage}</p>
                    <h3 className="mt-2 font-semibold">{artifact.title}</h3>
                    <pre className="mt-3 overflow-x-auto bg-obsidian p-3 text-[10px] leading-4 text-bone/70">{artifact.code}</pre>
                  </div>
                ))}
              </div>
              <code className="block border border-hairline p-3 font-mono text-xs text-amber">$ {project.runCmd}</code>
            </div>
          )}
          {tab === 'Source' && <pre className="overflow-x-auto bg-obsidian p-5 text-xs leading-5 text-bone/75">{project.code}</pre>}
          {tab === 'Architecture' && (
            <div>
              <div className="overflow-x-auto [&_svg]:min-w-[680px]" dangerouslySetInnerHTML={{ __html: project.diagramSvg }} />
              <p className="mt-4 text-sm text-bone/60">{project.diagramCaption}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProjectLedger({ projects }) {
  const [selected, setSelected] = useState(null);
  return (
    <>
      <section id="projects" className="border-b border-hairline py-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-emerald">Implementation ledger</p>
        <h2 className="mt-1 font-display text-3xl font-semibold">Selected Projects</h2>
        <div className="mt-5 border-t border-hairline">
          {projects.map((project) => (
            <button key={project.id} onClick={() => setSelected(project)} className="group grid w-full grid-cols-[38px_1fr_auto] items-center border-b border-hairline py-5 text-left hover:bg-panel">
              <span className="font-mono text-xs text-amber">{project.index}</span>
              <span>
                <strong className="block font-display text-lg font-semibold">{project.title}</strong>
                <span className="mt-1 block font-mono text-[9px] uppercase tracking-wider text-bone/45">{project.tags.slice(0, 4).join(' · ')}</span>
              </span>
              <ArrowUpRight size={18} className="text-bone/35 group-hover:text-amber" />
            </button>
          ))}
        </div>
      </section>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
