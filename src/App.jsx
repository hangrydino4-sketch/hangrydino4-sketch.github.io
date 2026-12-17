import { useState } from 'react';
import TelemetryRail from './components/TelemetryRail.jsx';
import ThreatSandbox from './components/ThreatSandbox.jsx';
import ProjectLedger from './components/ProjectLedger.jsx';
import ExperienceLedger from './components/ExperienceLedger.jsx';
import ResumeModal from './components/ResumeModal.jsx';
import { PROJECTS } from './data/projects.js';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <main className="min-h-screen bg-obsidian text-bone lg:grid lg:grid-cols-[36%_64%]">
      <TelemetryRail onResume={() => setResumeOpen(true)} />
      <div className="min-w-0 px-6 md:px-10 lg:h-screen lg:overflow-y-auto lg:px-12 xl:px-16">
        <ThreatSandbox />
        <ProjectLedger projects={PROJECTS} />
        <ExperienceLedger />
      </div>
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </main>
  );
}
