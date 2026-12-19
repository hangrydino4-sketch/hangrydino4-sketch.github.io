export default function HeroWireframeFallback() {
  return (
    <div className="hero-3d-fallback" aria-hidden="true">
      <svg
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hero-3d-fallback__svg"
        role="presentation"
      >
        <ellipse cx="160" cy="160" rx="126" ry="46" transform="rotate(-24 160 160)" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 5" />
        <ellipse cx="160" cy="160" rx="108" ry="38" transform="rotate(32 160 160)" stroke="var(--accent, #2563eb)" strokeOpacity="0.45" strokeWidth="1" />
        <g stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.1">
          <polygon points="160,64 242,112 242,208 160,256 78,208 78,112" />
          <polygon points="160,64 214,132 160,192 106,132" strokeOpacity="0.45" />
          <polygon points="160,256 214,188 160,128 106,188" strokeOpacity="0.45" />
          <line x1="78" y1="112" x2="214" y2="132" strokeOpacity="0.3" />
          <line x1="242" y1="112" x2="106" y2="132" strokeOpacity="0.3" />
          <line x1="78" y1="208" x2="214" y2="188" strokeOpacity="0.3" />
          <line x1="242" y1="208" x2="106" y2="188" strokeOpacity="0.3" />
        </g>
        <circle cx="160" cy="160" r="4" fill="var(--accent, #2563eb)" />
        <circle cx="160" cy="160" r="14" stroke="var(--accent, #2563eb)" strokeOpacity="0.5" strokeWidth="1" />
      </svg>
    </div>
  );
}
