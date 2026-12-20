import { useState } from 'react';
import { ArrowUpRight, Copy, ExternalLink, Play, X } from 'lucide-react';
import useModalFocus from '../hooks/useModalFocus.js';

const demoLabels = {
  'soc-triage-agent': 'Run triage guardrail',
  'rag-threat-hunter': 'Run ATT&CK retrieval',
  'phishing-analyzer': 'Analyze email artifact',
  'linux-ssh-sentinel': 'Run auth-log audit',
  'port-banner-scanner': 'Run recon simulation',
  'fim-hash-guardian': 'Verify integrity baseline',
};

function ProjectModal({ project, onClose }) {
  const [tab, setTab] = useState('Demo');
  const [demoRunning, setDemoRunning] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const panelRef = useModalFocus(Boolean(project), onClose);

  if (!project) return null;

  async function copySource() {
    try {
      await navigator.clipboard.writeText(project.code);
      setCopyStatus('Copied');
    } catch {
      setCopyStatus('Copy unavailable');
    }
  }

  function runDemo() {
    setDemoRunning(true);
  }

  const tabs = ['Demo', 'Source', 'Architecture'];
  function handleTabKeyDown(event) {
    const currentIndex = tabs.indexOf(tab);
    let nextIndex;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
    if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = tabs.length - 1;
    if (nextIndex === undefined) return;
    event.preventDefault();
    const nextTab = tabs[nextIndex];
    setTab(nextTab);
    requestAnimationFrame(() => document.getElementById(`project-tab-${nextTab.toLowerCase()}`)?.focus());
  }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm" role="presentation">
      <div ref={panelRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="project-modal-title" className="modal-panel max-h-[92vh] w-full max-w-5xl overflow-hidden border border-hairline bg-panel">
        <header className="flex items-start justify-between border-b border-hairline p-5">
          <div>
            <p className="font-mono text-[10px] text-[var(--accent-purple)]">{project.index} / {project.badge}</p>
            <h2 id="project-modal-title" className="mt-2 font-display text-2xl">{project.title}</h2>
          </div>
          <div className="flex items-center gap-2">
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} repository in a new tab`} className="flex min-h-11 items-center gap-2 border border-hairline px-3 font-mono text-[10px]">
              <ExternalLink aria-hidden="true" size={14} /> Repository
            </a>
            <button type="button" onClick={onClose} aria-label="Close project" className="min-h-11 min-w-11"><X aria-hidden="true" className="mx-auto" /></button>
          </div>
        </header>
        <nav aria-label="Project inspection tabs" role="tablist" onKeyDown={handleTabKeyDown} className="flex border-b border-hairline">
          {tabs.map((name) => (
            <button id={`project-tab-${name.toLowerCase()}`} key={name} type="button" role="tab" aria-selected={tab === name} aria-controls={`project-panel-${name.toLowerCase()}`} tabIndex={tab === name ? 0 : -1} onClick={() => setTab(name)} className={`min-h-11 border-r border-hairline px-5 font-mono text-[11px] ${tab === name ? 'bg-[var(--accent-purple)] text-obsidian' : 'text-bone/70 hover:text-bone'}`}>{name}</button>
          ))}
        </nav>
        <div className="max-h-[68vh] overflow-y-auto p-5">
          {tab === 'Demo' && (
            <div id="project-panel-demo" role="tabpanel" aria-labelledby="project-tab-demo" className="space-y-5">
              <p className="max-w-3xl text-bone/70">{project.shortDesc}</p>
              <button type="button" onClick={runDemo} className="flex min-h-11 items-center gap-2 bg-[var(--accent-purple)] px-4 font-mono text-[11px] font-bold text-obsidian active:translate-y-px">
                <Play aria-hidden="true" size={14} /> {demoLabels[project.id] ?? 'Run simulated demo'}
              </button>
              <div className="grid gap-3 md:grid-cols-3">
                {project.artifacts?.map((artifact) => (
                  <div key={artifact.title} className="border border-hairline p-4">
                    <p className="font-mono text-[9px] uppercase text-[var(--accent-purple)]">{artifact.stage}</p>
                    <h3 className="mt-2 font-semibold">{artifact.title}</h3>
                    <pre className="mt-3 max-h-52 overflow-auto bg-obsidian p-3 text-[10px] leading-4 text-bone/70">{artifact.code}</pre>
                  </div>
                ))}
              </div>
              {demoRunning && (
                <div aria-live="polite" className="border border-[var(--fg-muted)]/50 bg-obsidian p-4">
                  <p className="font-mono text-[10px] text-[var(--accent-purple)]">SIMULATED RUNTIME / COMPLETE</p>
                  <pre className="mt-3 whitespace-pre-wrap font-mono text-xs text-bone/75">{project.artifacts?.map((artifact) => `${artifact.title}\n${artifact.code}`).join('\n\n') ?? 'Demo execution complete.'}</pre>
                </div>
              )}
              <code className="block border border-hairline p-3 font-mono text-xs text-[var(--accent-purple)]">$ {project.runCmd}</code>
            </div>
          )}
          {tab === 'Source' && (
            <div id="project-panel-source" role="tabpanel" aria-labelledby="project-tab-source">
              <div className="mb-3 flex items-center justify-between">
                <code className="font-mono text-xs text-[var(--accent-purple)]">$ {project.runCmd}</code>
                <button type="button" onClick={copySource} className="flex min-h-11 items-center gap-2 border border-hairline px-3 font-mono text-[10px]"><Copy aria-hidden="true" size={14} /> {copyStatus || 'Copy Python'}</button>
              </div>
              <pre className="overflow-x-auto bg-obsidian p-5 text-xs leading-5 text-bone/75"><code>{project.code}</code></pre>
            </div>
          )}
          {tab === 'Architecture' && (
            <div id="project-panel-architecture" role="tabpanel" aria-labelledby="project-tab-architecture">
              <div className="overflow-x-auto [&_svg]:min-w-[680px]" dangerouslySetInnerHTML={{ __html: project.diagramSvg }} />
              <p className="mt-4 text-sm text-bone/60">{project.diagramCaption}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProjectLedger({ projects, sound }) {
  const [selected, setSelected] = useState(null);
  return (
    <>
      <section id="projects" className="border-b border-hairline py-10" aria-labelledby="projects-title">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-purple)]">Implementation ledger</p>
        <h2 id="projects-title" className="mt-1 font-display text-3xl font-semibold">Selected Projects</h2>
        <div className="mt-5 border-t border-hairline">
          {projects.map((project) => (
            <button
              key={project.id}
              type="button"
              onMouseEnter={() => sound?.playTick()}
              onClick={() => {
                sound?.playClick();
                setSelected(project);
              }}
              aria-haspopup="dialog"
              className="group grid min-h-[76px] w-full grid-cols-[38px_1fr_auto] items-center border-b border-hairline py-5 text-left hover:bg-panel"
            >
              <span className="font-mono text-xs text-[var(--accent-purple)]">{project.index}</span>
              <span>
                <strong className="block font-display text-lg font-semibold">{project.title}</strong>
                <span className="mt-1 block font-mono text-[9px] uppercase tracking-wider text-bone/70">{project.tags.slice(0, 4).join(' · ')}</span>
              </span>
              <ArrowUpRight aria-hidden="true" size={18} className="text-bone/70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-purple)]" />
            </button>
          ))}
        </div>
      </section>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
