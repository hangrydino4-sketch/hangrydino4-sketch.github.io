export default function OverviewSection({ onNavigate, sound }) {
  function handleNavigate(event, sectionId) {
    if (!onNavigate) return;
    event.preventDefault();
    sound?.playClick();
    onNavigate(sectionId);
  }

  return (
    <section id="overview" className="border-b border-hairline py-10" aria-labelledby="overview-heading">
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-purple)]">Applied AI & Automation Engineer</p>
      <h1 id="overview-heading" className="mt-3 max-w-3xl font-display text-5xl font-semibold leading-[0.95] tracking-tight lg:text-6xl">
        Elijah Berg
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-7 text-bone/70">
        Shipping applied AI and Python automation for real-world systems.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <a href="#projects" onClick={(event) => handleNavigate(event, 'projects')} className="btn-tactile btn-tactile--primary">View Projects</a>
        <a href="#contact" onClick={(event) => handleNavigate(event, 'contact')} className="btn-tactile btn-tactile--ghost">Contact</a>
      </div>
    </section>
  );
}
