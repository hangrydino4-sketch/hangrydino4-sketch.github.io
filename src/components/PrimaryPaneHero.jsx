import HeroCanvas3D from './HeroCanvas3D.jsx';

export default function PrimaryPaneHero({
  name,
  role,
  summary,
  primaryCta,
  secondaryCta,
}) {
  return (
    <section className="primary-hero" aria-labelledby="hero-heading">
      <div className="primary-hero__copy">
        <p className="primary-hero__eyebrow">{role}</p>
        <h1 id="hero-heading" className="primary-hero__title">{name}</h1>
        <p className="primary-hero__summary">{summary}</p>
        <div className="primary-hero__actions">
          {primaryCta.onClick ? (
            <button type="button" onClick={primaryCta.onClick} className="btn-tactile btn-tactile--primary">
              {primaryCta.label}
            </button>
          ) : (
            <a href={primaryCta.href} className="btn-tactile btn-tactile--primary">{primaryCta.label}</a>
          )}
          {secondaryCta && (
            <a href={secondaryCta.href} className="btn-tactile btn-tactile--ghost">{secondaryCta.label}</a>
          )}
        </div>
      </div>
      <HeroCanvas3D />
    </section>
  );
}
