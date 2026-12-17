import { Github, Mail, MapPin, Radio } from 'lucide-react';

export default function TelemetryRail({ onResume }) {
  return (
    <aside className="lg:sticky lg:top-0 lg:h-screen overflow-hidden border-b lg:border-b-0 lg:border-r border-hairline bg-obsidian px-6 py-7 lg:px-10 lg:py-10">
      <div className="mb-10 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-emerald">● Telemetry // Live</span>
        <Radio size={16} className="text-amber" />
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
        <div className="mt-8 flex items-center gap-2 font-mono text-xs text-bone/55">
          <MapPin size={14} /> Longmont, CO · EN / 中文
        </div>
        <div className="mt-8 grid grid-cols-3 border border-hairline">
          {[['06', 'Projects'], ['PY', 'Primary'], ['AI', 'Security']].map(([value, label]) => (
            <div key={label} className="border-r border-hairline px-3 py-4 last:border-r-0">
              <strong className="block font-mono text-lg text-bone">{value}</strong>
              <span className="font-mono text-[9px] uppercase tracking-widest text-bone/45">{label}</span>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={onResume} className="bg-amber px-4 py-2.5 font-mono text-xs font-bold text-obsidian">
            VIEW RESUME
          </button>
          <a href="https://github.com/hangrydino4-sketch" target="_blank" rel="noreferrer" className="flex items-center gap-2 border border-hairline px-4 py-2.5 font-mono text-xs text-bone">
            <Github size={14} /> GITHUB
          </a>
          <a href="mailto:hangrydino4@gmail.com" className="flex items-center gap-2 border border-hairline px-4 py-2.5 font-mono text-xs text-bone">
            <Mail size={14} /> CONTACT
          </a>
        </div>
      </div>
    </aside>
  );
}
