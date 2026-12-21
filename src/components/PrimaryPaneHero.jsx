import { MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { SPRING_SNAPPY, TACTILE_HOVER, TACTILE_TAP } from './MotionPrimitives.jsx';

export default function PrimaryPaneHero({
  name = 'Elijah Berg',
  location,
  role = 'Applied AI & Automation Engineer',
  tagline = 'Shipping applied AI and Python automation for real-world systems.',
  summary,
  primaryCta = { label: 'View Projects', href: '#projects' },
  secondaryCta = { label: 'Contact', href: '#contact' },
  sound,
  onNavigate,
}) {
  function handleHashClick(event, cta) {
    if (!cta?.href?.startsWith('#') || !onNavigate) return;
    event.preventDefault();
    sound?.playClick();
    onNavigate(cta.href.slice(1));
  }

  return (
    <section className="primary-hero" aria-labelledby="hero-heading">
      <div className="primary-hero__copy">
        <p className="primary-hero__eyebrow">{role}</p>
        <div className="primary-hero__identity">
          <h1 id="hero-heading" className="primary-hero__title">{name}</h1>
          {location && (
            <span className="primary-hero__location">
              <MapPin aria-hidden="true" size={12} />
              {location}
            </span>
          )}
        </div>
        <p className="primary-hero__summary">{tagline || summary}</p>
        <div className="primary-hero__actions">
          {primaryCta.onClick ? (
            <motion.button type="button" onClick={primaryCta.onClick} onMouseEnter={() => sound?.playTick()} whileHover={TACTILE_HOVER} whileTap={TACTILE_TAP} transition={SPRING_SNAPPY} className="btn-tactile btn-tactile--primary">
              {primaryCta.label}
            </motion.button>
          ) : (
            <motion.a href={primaryCta.href} onMouseEnter={() => sound?.playTick()} onClick={(event) => handleHashClick(event, primaryCta)} whileHover={TACTILE_HOVER} whileTap={TACTILE_TAP} transition={SPRING_SNAPPY} className="btn-tactile btn-tactile--primary">{primaryCta.label}</motion.a>
          )}
          {secondaryCta && (
            <motion.a href={secondaryCta.href} onMouseEnter={() => sound?.playTick()} onClick={(event) => handleHashClick(event, secondaryCta)} whileHover={TACTILE_HOVER} whileTap={TACTILE_TAP} transition={SPRING_SNAPPY} className="btn-tactile btn-tactile--ghost">{secondaryCta.label}</motion.a>
          )}
        </div>
      </div>
    </section>
  );
}
