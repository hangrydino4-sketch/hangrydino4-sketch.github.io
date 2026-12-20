import { Component, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import TelemetryRail from './components/TelemetryRail.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import SkillsSection from './components/SkillsSection.jsx';
import ExperienceLedger from './components/ExperienceLedger.jsx';
import ContactSection from './components/ContactSection.jsx';
import OverviewSection from './components/OverviewSection.jsx';
import ThreatSandbox from './components/ThreatSandbox.jsx';
import ResumeModal from './components/ResumeModal.jsx';
import ScrollRail from './components/ScrollRail.jsx';
import { RevealBlock, SplitProgressRail } from './components/MotionPrimitives.jsx';
import { useSoundEngine } from './hooks/useSoundEngine.js';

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
  const workspaceRef = useRef(null);
  const sound = useSoundEngine();

  useEffect(() => {
    const container = workspaceRef.current;
    if (!container) return undefined;
    const desktop = window.matchMedia('(min-width: 1024px)').matches;
    const sections = ['overview', 'projects', 'skills', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const root = desktop ? container : null;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]?.target.id) {
        setActiveSection(visible[0].target.id === 'overview' ? 'hero' : visible[0].target.id);
      }
    }, { root, rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.15, 0.35, 0.6] });
    sections.forEach((section) => observer.observe(section));

    const handleScroll = () => {
      if (desktop && container.scrollTop < 80) setActiveSection('hero');
    };
    container.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const initialSection = window.location.hash.slice(1);
    if (['overview', 'projects', 'skills', 'contact'].includes(initialSection)) {
      setActiveSection(initialSection === 'overview' ? 'hero' : initialSection);
      requestAnimationFrame(() => {
        const target = document.getElementById(initialSection);
        if (!target) return;
        if (desktop) {
          const top = container.scrollTop + target.getBoundingClientRect().top - container.getBoundingClientRect().top - 24;
          container.scrollTo({ top, behavior: 'auto' });
        } else {
          target.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      });
    }
    return () => {
      observer.disconnect();
      container.removeEventListener('scroll', handleScroll);
    };
  }, []);

  function navigateTo(sectionId) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = reducedMotion ? 'auto' : 'smooth';
    const container = workspaceRef.current;
    const targetId = sectionId === 'hero' ? 'overview' : sectionId;
    requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      if (targetId === 'overview' && container && window.matchMedia('(min-width: 1024px)').matches) {
        container.scrollTo({ top: 0, behavior });
      } else if (target && container && window.matchMedia('(min-width: 1024px)').matches) {
        const top = container.scrollTop + target.getBoundingClientRect().top - container.getBoundingClientRect().top - 24;
        container.scrollTo({ top, behavior });
      } else if (target) {
        target.scrollIntoView({ behavior, block: 'start' });
      }
    });
    const url = sectionId === 'hero'
      ? `${window.location.pathname}${window.location.search}`
      : `#${sectionId}`;
    window.history.pushState(null, '', url);
    setActiveSection(sectionId);
  }

  return (
    <MotionConfig reducedMotion="user">
      <ScrollRail />
      <SplitProgressRail containerRef={workspaceRef} />
      <PortfolioErrorBoundary>
        <main className="min-h-screen bg-obsidian text-bone lg:grid lg:grid-cols-[36%_64%]">
          <TelemetryRail
            onResume={() => setResumeOpen(true)}
            activeSection={activeSection}
            onSectionChange={setActiveSection}
            onNavigate={navigateTo}
            sound={sound}
          />
          <div ref={workspaceRef} className="min-w-0 lg:col-start-2 px-6 md:px-10 lg:h-screen lg:overflow-y-auto lg:px-12 xl:px-16" role="region" aria-label="Portfolio workspace">
            <RevealBlock onMouseEnter={() => setActiveSection('hero')}><OverviewSection onNavigate={navigateTo} sound={sound} /></RevealBlock>
            <RevealBlock onMouseEnter={() => setActiveSection('skills')}><ThreatSandbox /></RevealBlock>
            <RevealBlock onMouseEnter={() => setActiveSection('projects')}><ProjectsSection sound={sound} /></RevealBlock>
            <RevealBlock onMouseEnter={() => setActiveSection('skills')}><SkillsSection /></RevealBlock>
            <RevealBlock onMouseEnter={() => setActiveSection('contact')}><ExperienceLedger /></RevealBlock>
            <RevealBlock onMouseEnter={() => setActiveSection('contact')}><ContactSection sound={sound} /></RevealBlock>
          </div>
          <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        </main>
      </PortfolioErrorBoundary>
    </MotionConfig>
  );
}
