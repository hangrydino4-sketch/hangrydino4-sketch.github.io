import { motion, useScroll, useSpring } from 'framer-motion';

export function SplitProgressRail({ containerRef }) {
  const { scrollYProgress } = useScroll(containerRef ? { container: containerRef } : undefined);
  const scaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 26, restDelta: 0.001 });

  return (
    <div className="split-progress-track" aria-hidden="true">
      <motion.div className="split-progress-fill" style={{ scaleY }} />
    </div>
  );
}

export function RevealBlock({ children, delay = 0, className = '', onMouseEnter }) {
  return (
    <motion.div
      className={className}
      onMouseEnter={onMouseEnter}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: 'spring', stiffness: 240, damping: 28, delay }}
    >
      {children}
    </motion.div>
  );
}

export function TactileNav({ items, activeId, onSelect, onNavigate, sound }) {
  return (
    <nav className="tactile-nav" aria-label="Primary sections">
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <a
            key={item.id}
            href={item.href || `#${item.id}`}
            className="tactile-nav__link"
            aria-current={isActive ? 'location' : undefined}
            onMouseEnter={() => sound?.playTick()}
            onFocus={() => sound?.playTick()}
            onClick={(event) => {
              event.preventDefault();
              sound?.playSectionShift();
              onSelect?.(item.id);
              onNavigate?.(item.id);
            }}
          >
            {isActive && (
              <motion.span
                layoutId="active-nav-pill"
                className="tactile-nav__pill"
                transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                aria-hidden="true"
              />
            )}
            <span className="tactile-nav__label">{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
