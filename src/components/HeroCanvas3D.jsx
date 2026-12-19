import { Suspense, lazy, useCallback, useMemo, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import HeroWireframeFallback from './HeroWireframeFallback.jsx';
import '../styles/hero-3d.css';

const HeroCanvas3DScene = lazy(() => import('./HeroCanvas3DScene.jsx'));

function detectWebGLSupport() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    return false;
  }
}

export default function HeroCanvas3D({ label = 'Interactive architectural wireframe rig' }) {
  const prefersReducedMotion = useReducedMotion();
  const [webglFailed, setWebglFailed] = useState(false);
  const webglSupported = useMemo(() => detectWebGLSupport(), []);
  const handleWebGLFail = useCallback(() => setWebglFailed(true), []);
  const shouldRender3D = !prefersReducedMotion && webglSupported && !webglFailed;

  return (
    <figure className="hero-3d-frame" aria-label={label}>
      <span className="hero-3d-tick hero-3d-tick--tl" aria-hidden="true" />
      <span className="hero-3d-tick hero-3d-tick--tr" aria-hidden="true" />
      <span className="hero-3d-tick hero-3d-tick--bl" aria-hidden="true" />
      <span className="hero-3d-tick hero-3d-tick--br" aria-hidden="true" />
      <div className="hero-3d-viewport">
        {shouldRender3D ? (
          <Suspense fallback={<HeroWireframeFallback />}>
            <HeroCanvas3DScene onWebGLFail={handleWebGLFail} />
          </Suspense>
        ) : (
          <HeroWireframeFallback />
        )}
      </div>
      <figcaption className="hero-3d-meta" aria-hidden="true">
        <span>FIG. 01 // WIREFRAME RIG</span>
        <span>{shouldRender3D ? 'WEBGL · LIVE' : 'STATIC · SVG'}</span>
      </figcaption>
    </figure>
  );
}
