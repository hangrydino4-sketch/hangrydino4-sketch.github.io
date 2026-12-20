export default function PrimaryPaneHero({
  name = 'Elijah Berg',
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
        <h1 id="hero-heading" className="primary-hero__title">{name}</h1>
        <p className="primary-hero__summary">{tagline || summary}</p>
        <div className="primary-hero__actions">
          {primaryCta.onClick ? (
            <button type="button" onClick={primaryCta.onClick} onMouseEnter={() => sound?.playTick()} className="btn-tactile btn-tactile--primary">
              {primaryCta.label}
            </button>
          ) : (
            <a href={primaryCta.href} onMouseEnter={() => sound?.playTick()} onClick={(event) => handleHashClick(event, primaryCta)} className="btn-tactile btn-tactile--primary">{primaryCta.label}</a>
          )}
          {secondaryCta && (
            <a href={secondaryCta.href} onMouseEnter={() => sound?.playTick()} onClick={(event) => handleHashClick(event, secondaryCta)} className="btn-tactile btn-tactile--ghost">{secondaryCta.label}</a>
          )}
        </div>
      </div>
    </section>
  );
}
