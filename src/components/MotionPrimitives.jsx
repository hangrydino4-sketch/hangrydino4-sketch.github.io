import { motion, useScroll, useSpring } from 'framer-motion';

export const SPRING_SNAPPY = { type: 'spring', stiffness: 400, damping: 30 };
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];
export const PANEL_TRANSITION = { duration: 0.2, ease: EASE_OUT_EXPO };
export const TACTILE_HOVER = { scale: 1.03 };
export const TACTILE_TAP = { scale: 0.96 };

export function SplitProgressRail() {
  const { scrollYProgress } = useScroll();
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
      transition={{ duration: 0.55, delay, ease: EASE_OUT_EXPO }}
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
                transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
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
