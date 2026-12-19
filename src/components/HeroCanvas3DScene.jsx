import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function readThemeColor(varName, fallbackHex) {
  if (typeof window === 'undefined') return fallbackHex;
  const value = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  return value || fallbackHex;
}

export default function HeroCanvas3DScene({ onWebGLFail }) {
  const containerRef = useRef(null);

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

    const bgColor = new THREE.Color(readThemeColor('--bg', '#090A0D'));
    const lineColor = new THREE.Color(readThemeColor('--fg', '#F2F4F7'));
    const accentColor = new THREE.Color(readThemeColor('--accent', '#F59E0B'));

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(bgColor, 0.085);

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 320;
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const rig = new THREE.Group();
    scene.add(rig);

    const icoGeom = new THREE.IcosahedronGeometry(1.75, 1);
    const icoEdges = new THREE.EdgesGeometry(icoGeom);
    const icoMat = new THREE.LineBasicMaterial({ color: lineColor, transparent: true, opacity: 0.42 });
    const icoWire = new THREE.LineSegments(icoEdges, icoMat);
    rig.add(icoWire);

    const knotGeom = new THREE.TorusKnotGeometry(0.72, 0.16, 72, 10, 2, 3);
    const knotWireGeom = new THREE.WireframeGeometry(knotGeom);
    const knotMat = new THREE.LineBasicMaterial({ color: accentColor, transparent: true, opacity: 0.55 });
    const knotWire = new THREE.LineSegments(knotWireGeom, knotMat);
    rig.add(knotWire);

    const outerRingGeom = new THREE.RingGeometry(2.38, 2.4, 96);
    const outerRingMat = new THREE.MeshBasicMaterial({ color: lineColor, side: THREE.DoubleSide, transparent: true, opacity: 0.22 });
    const outerRing = new THREE.Mesh(outerRingGeom, outerRingMat);
    outerRing.rotation.x = Math.PI * 0.36;
    outerRing.rotation.y = Math.PI * 0.12;
    rig.add(outerRing);

    const innerRingGeom = new THREE.RingGeometry(2.08, 2.095, 72);
    const innerRingMat = new THREE.MeshBasicMaterial({ color: accentColor, side: THREE.DoubleSide, transparent: true, opacity: 0.38 });
    const innerRing = new THREE.Mesh(innerRingGeom, innerRingMat);
    innerRing.rotation.x = -Math.PI * 0.28;
    innerRing.rotation.z = Math.PI * 0.18;
    rig.add(innerRing);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollProgress = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let rafId = null;
    const clock = new THREE.Clock();

    const handlePointerMove = (event) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.targetX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
      pointer.targetY = Math.max(-1, Math.min(1, -(((event.clientY - rect.top) / rect.height) * 2 - 1)));
    };

    const handlePointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const handleResize = () => {
      const nextW = container.clientWidth || 320;
      const nextH = container.clientHeight || 320;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(nextW, nextH);
    };

    const renderFrame = () => {
      if (!isVisible || !isTabVisible) {
        rafId = null;
        return;
      }

      const delta = Math.min(clock.getDelta(), 0.05);
      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;
      icoWire.rotation.y += delta * 0.16;
      icoWire.rotation.x += delta * 0.08;
      knotWire.rotation.y -= delta * 0.24;
      knotWire.rotation.z += delta * 0.12;
      outerRing.rotation.z += delta * 0.06;
      innerRing.rotation.z -= delta * 0.09;
      rig.rotation.y = pointer.x * 0.32 + scrollProgress * 0.45;
      rig.rotation.x = -pointer.y * 0.24 + scrollProgress * 0.2;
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

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = Boolean(entry?.isIntersecting);
      syncLoop();
    }, { threshold: 0.05 });
    observer.observe(container);

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      syncLoop();
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    syncLoop();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      icoGeom.dispose();
      icoEdges.dispose();
      icoMat.dispose();
      knotGeom.dispose();
      knotWireGeom.dispose();
      knotMat.dispose();
      outerRingGeom.dispose();
      outerRingMat.dispose();
      innerRingGeom.dispose();
      innerRingMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
    };
  }, [onWebGLFail]);

  return <div ref={containerRef} className="hero-3d-canvas" aria-hidden="true" />;
}
