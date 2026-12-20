import { Component, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import TelemetryRail from './components/TelemetryRail.jsx';
import ThreatSandbox from './components/ThreatSandbox.jsx';
import ProjectLedger from './components/ProjectLedger.jsx';
import ExperienceLedger from './components/ExperienceLedger.jsx';
import ContactSection from './components/ContactSection.jsx';
import ResumeModal from './components/ResumeModal.jsx';
import { RevealBlock, SplitProgressRail } from './components/MotionPrimitives.jsx';
import { useSoundEngine } from './hooks/useSoundEngine.js';
import { PROJECTS } from './data/projects.js';

class PortfolioErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <main className="min-h-screen bg-obsidian p-8 text-bone">
          <h1 className="font-display text-3xl">Portfolio unavailable</h1>
          <p className="mt-3 text-bone/70">A portfolio module could not be displayed. Refresh the page or return to the GitHub repository.</p>
          <a className="mt-5 inline-block border border-hairline px-4 py-3" href="https://github.com/hangrydino4-sketch" target="_blank" rel="noopener noreferrer">Open GitHub</a>
        </main>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const sound = useSoundEngine();

  return (
    <MotionConfig reducedMotion="user">
      <SplitProgressRail />
      <PortfolioErrorBoundary>
        <main className="min-h-screen bg-obsidian text-bone lg:grid lg:grid-cols-[36%_64%] lg:items-start">
          <TelemetryRail
            onResume={() => setResumeOpen(true)}
            activeSection={activeSection}
            onSectionChange={setActiveSection}
            sound={sound}
          />
          <div className="min-w-0 px-6 md:px-10 lg:px-12 xl:px-16" role="region" aria-label="Portfolio workspace">
            <RevealBlock onMouseEnter={() => setActiveSection('skills')}><ThreatSandbox /></RevealBlock>
            <RevealBlock onMouseEnter={() => setActiveSection('projects')}><ProjectLedger projects={PROJECTS} sound={sound} /></RevealBlock>
            <RevealBlock onMouseEnter={() => setActiveSection('contact')}><ExperienceLedger /></RevealBlock>
            <RevealBlock onMouseEnter={() => setActiveSection('contact')}><ContactSection sound={sound} /></RevealBlock>
          </div>
          <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        </main>
      </PortfolioErrorBoundary>
    </MotionConfig>
  );
}
