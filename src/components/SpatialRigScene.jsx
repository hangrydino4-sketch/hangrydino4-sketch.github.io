import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const SECTION_T = { hero: 0, projects: 0.34, skills: 0.67, contact: 1 };

function readToken(varName, fallback) {
  if (typeof window === 'undefined') return fallback;
  return getComputedStyle(document.documentElement).getPropertyValue(varName).trim() || fallback;
}

export default function SpatialRigScene({ activeSection = 'hero', onWebGLFail }) {
  const containerRef = useRef(null);
  const activeSectionRef = useRef(activeSection);

  useEffect(() => { activeSectionRef.current = activeSection; }, [activeSection]);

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
      mat(new THREE.LineBasicMaterial({ color: brightPurple, transparent: true, opacity: 0.9 }))
    ));
    scene.add(new THREE.Mesh(
      geo(new THREE.TubeGeometry(curve, 120, 0.045, 8, false)),
      mat(new THREE.MeshBasicMaterial({ color: purple, transparent: true, opacity: 0.24, blending: THREE.AdditiveBlending, depthWrite: false }))
    ));

    const whiteWire = mat(new THREE.LineBasicMaterial({ color: white, transparent: true, opacity: 0.62 }));
    const purpleWire = mat(new THREE.LineBasicMaterial({ color: purple, transparent: true, opacity: 0.78 }));

    const neuralHub = new THREE.Group();
    neuralHub.position.copy(stations[0]);
    neuralHub.add(new THREE.LineSegments(geo(new THREE.EdgesGeometry(geo(new THREE.IcosahedronGeometry(1.05, 1)))), whiteWire));
    neuralHub.add(new THREE.LineSegments(geo(new THREE.EdgesGeometry(geo(new THREE.IcosahedronGeometry(0.42, 0)))), purpleWire));
    scene.add(neuralHub);

    const automationPipeline = new THREE.Group();
    automationPipeline.position.copy(stations[1]);
    automationPipeline.add(new THREE.LineSegments(geo(new THREE.WireframeGeometry(geo(new THREE.TorusKnotGeometry(0.72, 0.17, 76, 10, 2, 3)))), whiteWire));
    const innerLoop = new THREE.LineSegments(geo(new THREE.WireframeGeometry(geo(new THREE.TorusGeometry(0.56, 0.045, 8, 48)))), purpleWire);
    innerLoop.rotation.x = Math.PI * 0.35;
    automationPipeline.add(innerLoop);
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
      const ringMat = mat(new THREE.MeshBasicMaterial({ color: i % 2 ? purple : white, side: THREE.DoubleSide, transparent: true, opacity: 0.7 }));
      const ring = new THREE.Mesh(geo(new THREE.RingGeometry(0.55, 0.585, 64)), ringMat);
      ring.rotation.x = Math.PI * 0.38;
      ring.rotation.y = i * Math.PI / 8;
      signalBeacon.add(ring);
      beaconRings.push({ ring, ringMat, phase: i * 0.25 });
    }
    scene.add(signalBeacon);

    const pulseGroup = new THREE.Group();
    pulseGroup.add(new THREE.Mesh(geo(new THREE.SphereGeometry(0.11, 16, 16)), mat(new THREE.MeshBasicMaterial({ color: brightPurple }))));
    const pulseHaloMat = mat(new THREE.MeshBasicMaterial({ color: purple, transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false }));
    const pulseHalo = new THREE.Mesh(geo(new THREE.SphereGeometry(0.24, 16, 16)), pulseHaloMat);
    pulseGroup.add(pulseHalo);
    scene.add(pulseGroup);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const lookTarget = stations[0].clone();
    let targetT = SECTION_T[activeSectionRef.current] ?? 0;
    let currentT = targetT;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let rafId = null;
    const clock = new THREE.Clock();
    let elapsed = 0;

    const updateScrollTarget = () => {
      const workspace = document.querySelector('[aria-label="Portfolio workspace"]');
      if (workspace && workspace.scrollHeight > workspace.clientHeight + 20) {
        const workspaceMax = workspace.scrollHeight - workspace.clientHeight;
        targetT = workspaceMax > 20 ? Math.min(1, Math.max(0, workspace.scrollTop / workspaceMax)) : (SECTION_T[activeSectionRef.current] ?? 0);
        return;
      }
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      targetT = maxScroll > 20 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : (SECTION_T[activeSectionRef.current] ?? 0);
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
      const workspaceScrollable = workspace && workspace.scrollHeight > workspace.clientHeight + 20;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (!workspaceScrollable && maxScroll <= 20) targetT = SECTION_T[activeSectionRef.current] ?? 0;
      currentT += (targetT - currentT) * 0.065;
      const nodePos = curve.getPointAt(Math.min(1, Math.max(0, currentT)));
      pulseGroup.position.copy(nodePos);
      const heartbeat = 1 + Math.sin(elapsed * 4.2) * 0.25;
      pulseHalo.scale.setScalar(heartbeat);
      pulseHaloMat.opacity = 0.22 + (Math.sin(elapsed * 4.2) + 1) * 0.14;
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;
      camera.position.x += (nodePos.x + 0.35 + pointer.x * 0.45 - camera.position.x) * 0.055;
      camera.position.y += (nodePos.y + 0.2 + pointer.y * 0.32 - camera.position.y) * 0.055;
      camera.position.z += (nodePos.z + 4.85 - camera.position.z) * 0.055;
      lookTarget.lerp(nodePos, 0.08);
      camera.lookAt(lookTarget);
      neuralHub.rotation.y += delta * 0.16;
      neuralHub.rotation.x += delta * 0.07;
      automationPipeline.rotation.y += delta * 0.22;
      innerLoop.rotation.z -= delta * 0.32;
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

  return <div ref={containerRef} className="spatial-rig__canvas" aria-hidden="true" />;
}
