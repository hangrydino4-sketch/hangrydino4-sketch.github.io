import { Github, Linkedin, Mail, MapPin, Radio } from 'lucide-react';
import PrimaryPaneHero from './PrimaryPaneHero.jsx';
import SpatialRigBackdrop from './SpatialRigBackdrop.jsx';
import SoundToggle from './SoundToggle.jsx';
import { TactileNav } from './MotionPrimitives.jsx';
import { projects } from '../data/projects.js';

const NAV_ITEMS = [
  { id: 'hero', label: 'Overview', href: '#overview' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function TelemetryRail({ onResume, activeSection, onSectionChange, onNavigate, sound }) {
  return (
    <aside id="hero" className="primary-pane-spatial lg:col-start-1 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto border-b lg:border-b-0 lg:border-r border-hairline bg-obsidian px-6 py-7 lg:px-10 lg:py-10">
      <SpatialRigBackdrop activeSection={activeSection} />
      <div className="mb-10 flex items-center justify-between lg:mb-0">
        <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--accent-purple)]">● Telemetry // Live</span>
        <div className="flex items-center gap-3">
          <Radio aria-hidden="true" size={16} className="text-[var(--accent-purple)]" />
          <SoundToggle enabled={sound.enabled} onToggle={sound.toggle} />
        </div>
      </div>
      <div className="max-w-xl">
        <PrimaryPaneHero
          name="Elijah Berg"
          role="Applied AI & Automation Engineer"
          tagline="Shipping applied AI and Python automation for real-world systems."
          primaryCta={{ label: 'View Projects', href: '#projects' }}
          secondaryCta={{ label: 'Contact', href: '#contact' }}
          sound={sound}
          onNavigate={onNavigate}
        />
        <div className="mt-5 flex items-center gap-2 font-mono text-xs text-bone/70">
          <MapPin aria-hidden="true" size={14} /> Longmont, CO · EN / 中文
        </div>
        <TactileNav items={NAV_ITEMS} activeId={activeSection} onSelect={onSectionChange} onNavigate={onNavigate} sound={sound} />
        <div className="mt-8 grid grid-cols-3 border border-hairline">
          {[[String(projects.length).padStart(2, '0'), 'Projects'], ['PY', 'Primary'], ['AI', 'Security']].map(([value, label]) => (
            <div key={label} className="border-r border-hairline px-3 py-4 last:border-r-0">
              <strong className={`block font-mono text-lg ${label === 'Projects' ? 'text-[var(--accent-purple)]' : 'text-bone'}`}>{value}</strong>
              <span className="font-mono text-[9px] uppercase tracking-widest text-bone/70">{label}</span>
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" onClick={onResume} className="flex min-h-11 items-center gap-2 border border-hairline px-4 font-mono text-xs text-bone">RESUME</button>
          <a href="https://github.com/hangrydino4-sketch" target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 border border-hairline px-4 font-mono text-xs text-bone">
            <Github aria-hidden="true" size={14} /> GITHUB
          </a>
          <a href="https://www.linkedin.com/in/elijah-berg-3b345b3b5" target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 border border-hairline px-4 font-mono text-xs text-bone">
            <Linkedin aria-hidden="true" size={14} /> LINKEDIN
          </a>
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              onNavigate?.('contact');
            }}
            className="flex min-h-11 items-center gap-2 border border-hairline px-4 font-mono text-xs text-bone"
          >
            <Mail aria-hidden="true" size={14} /> CONTACT
          </a>
        </div>
      </div>
    </aside>
  );
}
