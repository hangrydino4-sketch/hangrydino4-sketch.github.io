import { Github, Linkedin, Radio } from 'lucide-react';
import { motion } from 'framer-motion';
import PrimaryPaneHero from './PrimaryPaneHero.jsx';
import SpatialRigBackdrop from './SpatialRigBackdrop.jsx';
import SoundToggle from './SoundToggle.jsx';
import { SPRING_SNAPPY, TACTILE_HOVER, TACTILE_TAP } from './MotionPrimitives.jsx';

export default function TelemetryRail({ onResume, activeSection, onSectionChange, onNavigate, sound }) {
  return (
    <aside id="hero" className="primary-pane-spatial flex flex-col lg:col-start-1 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto border-b lg:border-b-0 lg:border-r border-hairline bg-obsidian px-6 py-7 lg:px-10 lg:py-10">
      <SpatialRigBackdrop activeSection={activeSection} />
      <div className="mb-10 flex items-center justify-between lg:mb-0">
        <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--accent-purple)]">● Telemetry // Live</span>
        <div className="flex items-center gap-3">
          <Radio aria-hidden="true" size={16} className="text-[var(--accent-purple)]" />
          <SoundToggle enabled={sound.enabled} onToggle={sound.toggle} />
        </div>
      </div>
      <div className="mt-8 flex min-h-0 flex-1 flex-col max-w-xl">
        <PrimaryPaneHero
          name="Elijah Berg"
          location="Longmont, CO"
          role="Applied AI & Automation Engineer"
          tagline="Shipping applied AI and Python automation for real-world systems."
          primaryCta={{ label: 'View Projects', href: '#projects' }}
          secondaryCta={{ label: 'Contact', href: '#contact' }}
          sound={sound}
          onNavigate={onNavigate}
        />
        <div className="mt-auto flex flex-wrap gap-3 pt-8">
          <motion.button type="button" onClick={onResume} whileHover={TACTILE_HOVER} whileTap={TACTILE_TAP} transition={SPRING_SNAPPY} className="flex min-h-11 items-center gap-2 border border-hairline px-4 font-mono text-xs text-bone">RESUME</motion.button>
          <motion.a href="https://github.com/hangrydino4-sketch" target="_blank" rel="noopener noreferrer" whileHover={TACTILE_HOVER} whileTap={TACTILE_TAP} transition={SPRING_SNAPPY} className="flex min-h-11 items-center gap-2 border border-hairline px-4 font-mono text-xs text-bone">
            <Github aria-hidden="true" size={14} /> GITHUB
          </motion.a>
          <motion.a href="https://www.linkedin.com/in/elijah-berg-3b345b3b5" target="_blank" rel="noopener noreferrer" whileHover={TACTILE_HOVER} whileTap={TACTILE_TAP} transition={SPRING_SNAPPY} className="flex min-h-11 items-center gap-2 border border-hairline px-4 font-mono text-xs text-bone">
            <Linkedin aria-hidden="true" size={14} /> LINKEDIN
          </motion.a>
        </div>
      </div>
    </aside>
  );
}
