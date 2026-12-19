import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const STATION_T = { hero: 0, projects: 1 / 3, skills: 2 / 3, contact: 1 };

function readToken(varName, fallback) {
  if (typeof window === 'undefined') return fallback;
  return getComputedStyle(document.documentElement).getPropertyValue(varName).trim() || fallback;
}

export default function SpatialRigScene({ activeSection = 'hero', onWebGLFail }) {
  const containerRef = useRef(null);
  const activeSectionRef = useRef(activeSection);
  const navigateRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      onWebGLFail?.();
      return undefined;
    }

    const geometries = [];
    const materials = [];
    const geo = (geometry) => { geometries.push(geometry); return geometry; };
    const mat = (material) => { materials.push(material); return material; };
    const bg = new THREE.Color(readToken('--bg', '#0a0a0c'));
    const white = new THREE.Color(readToken('--accent', '#e4e4e7'));
    const purple = new THREE.Color(readToken('--accent-purple', '#a78bfa'));
    const brightPurple = new THREE.Color(readToken('--accent-purple-bright', '#c084fc'));
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(bg, 0.068);
    const width = container.clientWidth || 420;
    const height = container.clientHeight || 640;
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0.4, 3.8, 5.4);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const stations = [
      new THREE.Vector3(0, 3.6, 0),
      new THREE.Vector3(1.5, 1.2, -1.8),
      new THREE.Vector3(-1.4, -1.2, -3.5),
      new THREE.Vector3(0.3, -3.6, -5.2),
    ];
    const curve = new THREE.CatmullRomCurve3(stations, false, 'catmullrom', 0.45);
    scene.add(new THREE.Line(
      geo(new THREE.BufferGeometry().setFromPoints(curve.getPoints(160))),
      mat(new THREE.LineBasicMaterial({ color: brightPurple, transparent: true, opacity: 0.55 }))
    ));
    scene.add(new THREE.Mesh(
      geo(new THREE.TubeGeometry(curve, 120, 0.045, 8, false)),
      mat(new THREE.MeshBasicMaterial({ color: purple, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false }))
    ));

    const whiteWire = mat(new THREE.LineBasicMaterial({ color: white, transparent: true, opacity: 0.55 }));
    const purpleWire = mat(new THREE.LineBasicMaterial({ color: purple, transparent: true, opacity: 0.72 }));

    const neuralHub = new THREE.Group();
    neuralHub.position.copy(stations[0]);
    neuralHub.add(new THREE.LineSegments(geo(new THREE.EdgesGeometry(geo(new THREE.IcosahedronGeometry(1.05, 1)))), whiteWire));
    neuralHub.add(new THREE.LineSegments(geo(new THREE.EdgesGeometry(geo(new THREE.IcosahedronGeometry(0.42, 0)))), purpleWire));
    scene.add(neuralHub);

    class RibbonCurve extends THREE.Curve {
      getPoint(t, target = new THREE.Vector3()) {
        const angle = t * Math.PI * 2;
        return target.set(
          (Math.sin(angle) + 2 * Math.sin(2 * angle)) * 0.42,
          (Math.cos(angle) - 2 * Math.cos(2 * angle)) * 0.42,
          -Math.sin(3 * angle) * 0.34
        );
      }
    }

    const ribbonCurve = new RibbonCurve();
    const ribbonShape = new THREE.Shape();
    const halfWidth = 0.12;
    const halfThickness = 0.0275;
    const chamfer = 0.018;
    ribbonShape.moveTo(-halfWidth + chamfer, -halfThickness);
    ribbonShape.lineTo(halfWidth - chamfer, -halfThickness);
    ribbonShape.lineTo(halfWidth, -halfThickness + chamfer);
    ribbonShape.lineTo(halfWidth, halfThickness - chamfer);
    ribbonShape.lineTo(halfWidth - chamfer, halfThickness);
    ribbonShape.lineTo(-halfWidth + chamfer, halfThickness);
    ribbonShape.lineTo(-halfWidth, halfThickness - chamfer);
    ribbonShape.lineTo(-halfWidth, -halfThickness + chamfer);
    ribbonShape.closePath();

    const ribbonGeo = geo(new THREE.ExtrudeGeometry(ribbonShape, {
      depth: 0.055,
      steps: 140,
      bevelEnabled: false,
      extrudePath: ribbonCurve,
    }));
    const ribbonBodyMat = mat(new THREE.MeshBasicMaterial({
      color: bg,
      transparent: true,
      opacity: 0.72,
      polygonOffset: true,
      polygonOffsetFactor: 1,
    }));
    const automationPipeline = new THREE.Group();
    automationPipeline.position.copy(stations[1]);
    automationPipeline.add(new THREE.Mesh(ribbonGeo, ribbonBodyMat));
    automationPipeline.add(new THREE.LineSegments(
      geo(new THREE.EdgesGeometry(ribbonGeo, 18)),
      whiteWire
    ));
    const circuitTrace = new THREE.LineSegments(
      geo(new THREE.WireframeGeometry(geo(new THREE.TorusKnotGeometry(0.66, 0.012, 72, 4, 2, 3)))),
      purpleWire
    );
    circuitTrace.position.z = 0.04;
    circuitTrace.rotation.z = Math.PI / 4;
    automationPipeline.add(circuitTrace);
    scene.add(automationPipeline);

    const modularMatrix = new THREE.Group();
    modularMatrix.position.copy(stations[2]);
    modularMatrix.add(new THREE.LineSegments(geo(new THREE.EdgesGeometry(geo(new THREE.OctahedronGeometry(1.12, 0)))), whiteWire));
    const innerOcta = new THREE.LineSegments(geo(new THREE.EdgesGeometry(geo(new THREE.OctahedronGeometry(0.58, 0)))), purpleWire);
    modularMatrix.add(innerOcta);
    scene.add(modularMatrix);

    const signalBeacon = new THREE.Group();
    signalBeacon.position.copy(stations[3]);
    signalBeacon.add(new THREE.Mesh(geo(new THREE.SphereGeometry(0.18, 16, 16)), mat(new THREE.MeshBasicMaterial({ color: brightPurple }))));
    const beaconRings = [];
    for (let i = 0; i < 4; i += 1) {
      const ringMat = mat(new THREE.MeshBasicMaterial({ color: i % 2 ? purple : white, side: THREE.DoubleSide, transparent: true, opacity: 0.45 }));
      const ring = new THREE.Mesh(geo(new THREE.RingGeometry(0.55, 0.585, 64)), ringMat);
      ring.rotation.x = Math.PI * 0.38;
      ring.rotation.y = i * Math.PI / 8;
      signalBeacon.add(ring);
      beaconRings.push({ ring, ringMat, phase: i * 0.25 });
    }
    scene.add(signalBeacon);

    const pulseGroup = new THREE.Group();
    pulseGroup.add(new THREE.Mesh(geo(new THREE.SphereGeometry(0.055, 16, 16)), mat(new THREE.MeshBasicMaterial({ color: brightPurple }))));
    const pulseHaloMat = mat(new THREE.MeshBasicMaterial({ color: purple, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false }));
    const pulseHalo = new THREE.Mesh(geo(new THREE.SphereGeometry(0.13, 16, 16)), pulseHaloMat);
    pulseGroup.add(pulseHalo);
    scene.add(pulseGroup);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const lookTarget = stations[0].clone();
    let targetT = STATION_T[activeSectionRef.current] ?? 0;
    let currentT = targetT;
    let settleUntil = 0;
    navigateRef.current = (section) => {
      targetT = STATION_T[section] ?? 0;
      settleUntil = performance.now() + 900;
    };
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let rafId = null;
    const clock = new THREE.Clock();
    let elapsed = 0;

    const updateScrollTarget = () => {
      if (performance.now() < settleUntil) return;
      const workspace = document.querySelector('[aria-label="Portfolio workspace"]');
      const workspaceScrollable = workspace && workspace.scrollHeight > workspace.clientHeight + 20;
      let candidates = [
        { key: 'hero', element: document.getElementById('hero') },
        { key: 'skills', element: document.getElementById('sandbox') || document.getElementById('skills') },
        { key: 'projects', element: document.getElementById('projects') },
        { key: 'contact', element: document.getElementById('contact') },
      ].filter(({ element }) => element);
      if (workspaceScrollable && workspace.scrollTop > 100) candidates = candidates.filter(({ key }) => key !== 'hero');
      let nearest = candidates[0];
      let nearestDistance = Infinity;
      candidates.forEach((candidate) => {
        const rect = candidate.element.getBoundingClientRect();
        const workspaceRect = workspace?.getBoundingClientRect();
        const position = workspaceScrollable
          ? (candidate.key === 'hero' ? 0 : rect.top - (workspaceRect?.top ?? 0) + workspace.scrollTop)
          : (candidate.key === 'hero' ? 0 : rect.top + window.scrollY);
        const viewportPosition = workspaceScrollable
          ? workspace.scrollTop + workspace.clientHeight * 0.18
          : window.scrollY + window.innerHeight * 0.18;
        const distance = Math.abs(position - viewportPosition);
        if (distance < nearestDistance) {
          nearest = candidate;
          nearestDistance = distance;
        }
      });
      targetT = STATION_T[nearest.key] ?? 0;
    };
    const handlePointerMove = (event) => {
      pointer.targetX = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    const handleResize = () => {
      const nextW = container.clientWidth || 420;
      const nextH = container.clientHeight || 640;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(nextW, nextH);
    };
    const renderFrame = () => {
      if (!isVisible || !isTabVisible) { rafId = null; return; }
      const delta = Math.min(clock.getDelta(), 0.05);
      elapsed += delta;
      const workspace = document.querySelector('[aria-label="Portfolio workspace"]');
      currentT += (targetT - currentT) * 0.065;
      const nodePos = curve.getPointAt(Math.min(1, Math.max(0, currentT)));
      pulseGroup.position.copy(nodePos);
      const heartbeat = 1 + Math.sin(elapsed * 4.2) * 0.08;
      pulseHalo.scale.setScalar(heartbeat);
      pulseHaloMat.opacity = Math.min(0.24, 0.18 + (Math.sin(elapsed * 4.2) + 1) * 0.025);
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;
      camera.position.x += (nodePos.x + 0.35 + pointer.x * 0.45 - camera.position.x) * 0.055;
      camera.position.y += (nodePos.y + 0.2 + pointer.y * 0.32 - camera.position.y) * 0.055;
      camera.position.z += (nodePos.z + 4.85 - camera.position.z) * 0.055;
      lookTarget.lerp(nodePos, 0.08);
      camera.lookAt(lookTarget);
      neuralHub.rotation.y += delta * 0.16;
      neuralHub.rotation.x += delta * 0.07;
      automationPipeline.rotation.y += delta * 0.24;
      automationPipeline.rotation.x = 0.28 + Math.sin(elapsed * 0.4) * 0.08;
      modularMatrix.rotation.y += delta * 0.15;
      innerOcta.rotation.y -= delta * 0.28;
      beaconRings.forEach(({ ring, ringMat, phase }) => {
        const wave = (elapsed * 0.38 + phase) % 1;
        ring.scale.setScalar(0.45 + wave * 1.95);
        ringMat.opacity = (1 - wave) * 0.72;
      });
      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderFrame);
    };
    const syncLoop = () => {
      if (isVisible && isTabVisible && rafId === null) {
        clock.getDelta();
        rafId = window.requestAnimationFrame(renderFrame);
      } else if ((!isVisible || !isTabVisible) && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };
    const observer = new IntersectionObserver(([entry]) => { isVisible = Boolean(entry?.isIntersecting); syncLoop(); }, { threshold: 0.01 });
    observer.observe(container);
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    const handleVisibility = () => { isTabVisible = !document.hidden; syncLoop(); };
    updateScrollTarget();
    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    const workspace = document.querySelector('[aria-label="Portfolio workspace"]');
    workspace?.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    syncLoop();
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('scroll', updateScrollTarget);
      document.querySelector('[aria-label="Portfolio workspace"]')?.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibility);
      geometries.forEach((item) => item.dispose());
      materials.forEach((item) => item.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
    };
  }, [onWebGLFail]);

  useEffect(() => {
    activeSectionRef.current = activeSection;
    navigateRef.current?.(activeSection);
  }, [activeSection]);

  return <div ref={containerRef} className="spatial-rig__canvas" aria-hidden="true" />;
}
