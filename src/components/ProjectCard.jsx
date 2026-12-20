import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SPRING_SNAPPY, TACTILE_HOVER, TACTILE_TAP } from './MotionPrimitives.jsx';

export default function ProjectCard({ project, index, sound, onSelect }) {
  const indexLabel = String(index + 1).padStart(2, '0');

  return (
    <motion.button
      type="button"
      onMouseEnter={() => sound?.playTick()}
      onClick={() => {
        sound?.playClick();
        onSelect(project);
      }}
      aria-haspopup="dialog"
      className="group grid min-h-[76px] w-full grid-cols-[38px_1fr_auto] items-center border-b border-hairline py-5 text-left hover:bg-panel"
      whileHover={{ ...TACTILE_HOVER, x: 3 }}
      whileTap={TACTILE_TAP}
      transition={SPRING_SNAPPY}
    >
      <span className="font-mono text-xs text-[var(--accent-purple)]">{indexLabel}</span>
      <span className="min-w-0 pr-4">
        <strong className="block font-display text-lg font-semibold">{project.title}</strong>
        <span className="mt-1 block text-sm leading-5 text-bone/75">{project.impactSummary || project.summary}</span>
        <span className="mt-1 block font-mono text-[9px] uppercase tracking-wider text-bone/70">{project.tags.slice(0, 4).join(' · ')}</span>
      </span>
      <ArrowUpRight aria-hidden="true" size={18} className="text-bone/70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-purple)]" />
    </motion.button>
  );
}
