export default function HeroWireframeFallback() {
  return (
    <div className="hero-3d-fallback" aria-hidden="true">
      <svg viewBox="0 0 320 480" fill="none" xmlns="http://www.w3.org/2000/svg" className="hero-3d-fallback__svg" role="presentation">
        <path d="M160 66 C235 125 225 170 210 198 C195 228 105 255 115 305 C125 352 160 380 168 416" stroke="var(--accent-purple, #a78bfa)" strokeWidth="1.75" strokeOpacity="0.8" />
        <g stroke="var(--accent, #e4e4e7)" strokeOpacity="0.65" strokeWidth="1.1">
          <polygon points="160,34 190,52 190,82 160,100 130,82 130,52" />
          <line x1="160" y1="34" x2="160" y2="100" strokeOpacity="0.3" />
          <circle cx="160" cy="66" r="5" fill="var(--accent-purple, #a78bfa)" stroke="none" />
        </g>
        <g stroke="var(--accent, #e4e4e7)" strokeOpacity="0.65" strokeWidth="1.1">
          <ellipse cx="210" cy="198" rx="30" ry="15" transform="rotate(-28 210 198)" />
          <ellipse cx="210" cy="198" rx="24" ry="11" transform="rotate(34 210 198)" stroke="var(--accent-purple, #a78bfa)" />
        </g>
        <g stroke="var(--accent, #e4e4e7)" strokeOpacity="0.65" strokeWidth="1.1">
          <polygon points="115,274 146,305 115,336 84,305" />
          <polygon points="115,288 132,305 115,322 98,305" stroke="var(--accent-purple, #a78bfa)" />
        </g>
        <g stroke="var(--accent, #e4e4e7)" strokeOpacity="0.5" strokeWidth="1">
          <circle cx="168" cy="416" r="28" strokeDasharray="3 4" />
          <circle cx="168" cy="416" r="16" stroke="var(--accent-purple, #a78bfa)" />
          <circle cx="168" cy="416" r="4.5" fill="var(--accent-purple-bright, #c084fc)" stroke="none" />
        </g>
      </svg>
    </div>
  );
}
