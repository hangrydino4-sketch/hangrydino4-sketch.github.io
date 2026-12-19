import { Suspense, lazy, useCallback, useMemo, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import HeroWireframeFallback from './HeroWireframeFallback.jsx';
import '../styles/spatial-polish.css';

const SpatialRigScene = lazy(() => import('./SpatialRigScene.jsx'));

function detectWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    return false;
  }
}

export default function SpatialRigBackdrop({ activeSection = 'hero' }) {
  const prefersReducedMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const supported = useMemo(() => detectWebGL(), []);
  const handleFail = useCallback(() => setFailed(true), []);
  const canRender3D = !prefersReducedMotion && supported && !failed;

  return (
    <div className="spatial-rig-backdrop" aria-hidden="true">
      {canRender3D ? (
        <Suspense fallback={<HeroWireframeFallback />}>
          <SpatialRigScene activeSection={activeSection} onWebGLFail={handleFail} />
        </Suspense>
      ) : (
        <HeroWireframeFallback />
      )}
      <div className="spatial-rig-backdrop__scrim" />
    </div>
  );
}
