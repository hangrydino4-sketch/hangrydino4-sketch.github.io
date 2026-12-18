import { Github, Linkedin, Mail, MapPin, Radio } from 'lucide-react';

export default function TelemetryRail({ onResume }) {
  return (
    <aside className="lg:sticky lg:top-0 lg:h-screen overflow-y-auto border-b lg:border-b-0 lg:border-r border-hairline bg-obsidian px-6 py-7 lg:px-10 lg:py-10">
      <div className="mb-10 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-emerald">● Telemetry // Live</span>
        <Radio aria-hidden="true" size={16} className="text-amber" />
      </div>
      <div className="max-w-xl">
        <p className="font-mono text-xs text-amber">ELIJAH BERG / 0xEB</p>
        <h1 className="mt-4 font-display text-5xl leading-[0.92] font-semibold tracking-tight text-bone lg:text-6xl xl:text-7xl">
          Security engineering for machine-speed threats.
        </h1>
        <p className="mt-7 max-w-lg text-base leading-7 text-bone/70">
          Cybersecurity P-TECH student and Python builder focused on AI-assisted defense,
          deterministic guardrails, threat hunting, and practical blue-team automation.
        </p>
        <div className="mt-8 flex items-center gap-2 font-mono text-xs text-bone/70">
          <MapPin aria-hidden="true" size={14} /> Longmont, CO · EN / 中文
        </div>
        <nav aria-label="Portfolio sections" className="mt-8 flex gap-5 border-y border-hairline font-mono text-[10px] uppercase text-bone/70">
          <a href="#sandbox" className="flex min-h-11 items-center hover:text-amber">Sandbox</a>
          <a href="#projects" className="flex min-h-11 items-center hover:text-amber">Projects</a>
          <a href="#experience" className="flex min-h-11 items-center hover:text-amber">Experience</a>
        </nav>
        <div className="mt-8 grid grid-cols-3 border border-hairline">
          {[['06', 'Projects'], ['PY', 'Primary'], ['AI', 'Security']].map(([value, label]) => (
            <div key={label} className="border-r border-hairline px-3 py-4 last:border-r-0">
              <strong className="block font-mono text-lg text-bone">{value}</strong>
              <span className="font-mono text-[9px] uppercase tracking-widest text-bone/70">{label}</span>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={onResume} className="min-h-11 bg-amber px-4 font-mono text-xs font-bold text-obsidian">
            VIEW RESUME
          </button>
          <a href="https://github.com/hangrydino4-sketch" target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2 border border-hairline px-4 font-mono text-xs text-bone">
            <Github aria-hidden="true" size={14} /> GITHUB
          </a>
          <a href="https://www.linkedin.com/in/elijah-berg-3b345b3b5" target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2 border border-hairline px-4 font-mono text-xs text-bone">
            <Linkedin aria-hidden="true" size={14} /> LINKEDIN
          </a>
          <a href="mailto:hangrydino4@gmail.com" className="flex min-h-11 items-center gap-2 border border-hairline px-4 font-mono text-xs text-bone">
            <Mail aria-hidden="true" size={14} /> CONTACT
          </a>
        </div>
      </div>
    </aside>
  );
}
