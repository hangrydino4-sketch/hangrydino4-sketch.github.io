import { useEffect, useRef, useState } from 'react';

export default function ScrollRail() {
  const railRef = useRef(null);
  const dragRef = useRef(null);
  const [metrics, setMetrics] = useState({ visible: false, thumbHeight: 0, thumbTop: 0 });

  useEffect(() => {
    const update = () => {
      if (window.innerWidth <= 768) {
        setMetrics({ visible: false, thumbHeight: 0, thumbTop: 0 });
        return;
      }
      const workspace = document.querySelector('[aria-label="Portfolio workspace"]');
      const workspaceScrollable = workspace && workspace.scrollHeight > workspace.clientHeight + 1;
      const scrollHeight = workspaceScrollable ? workspace.scrollHeight : document.documentElement.scrollHeight;
      const clientHeight = workspaceScrollable ? workspace.clientHeight : window.innerHeight;
      const scrollTop = workspaceScrollable ? workspace.scrollTop : window.scrollY;
      const maxScroll = Math.max(1, scrollHeight - clientHeight);
      if (maxScroll <= 1) {
        setMetrics({ visible: false, thumbHeight: 0, thumbTop: 0 });
        return;
      }
      const railHeight = railRef.current?.clientHeight || window.innerHeight;
      const thumbHeight = Math.max(32, Math.min(railHeight, railHeight * (clientHeight / scrollHeight)));
      const thumbTop = (railHeight - thumbHeight) * (scrollTop / maxScroll);
      setMetrics({ visible: true, thumbHeight, thumbTop });
    };

    update();
    const workspace = document.querySelector('[aria-label="Portfolio workspace"]');
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    workspace?.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(document.documentElement);
    if (workspace) observer.observe(workspace);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      workspace?.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, []);

  const getScroller = () => {
    const workspace = document.querySelector('[aria-label="Portfolio workspace"]');
    return workspace && window.innerWidth > 768 && workspace.scrollHeight > workspace.clientHeight + 1
      ? workspace
      : window;
  };

  const scrollToRatio = (ratio) => {
    const scroller = getScroller();
    if (scroller === window) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      window.scrollTo({ top: max * ratio, behavior: 'smooth' });
    } else {
      scroller.scrollTo({ top: (scroller.scrollHeight - scroller.clientHeight) * ratio, behavior: 'smooth' });
    }
  };

  const handleTrackClick = (event) => {
    if (event.target !== railRef.current) return;
    const rect = railRef.current.getBoundingClientRect();
    const railHeight = rect.height;
    const ratio = Math.max(0, Math.min(1, (event.clientY - rect.top - metrics.thumbHeight / 2) / (railHeight - metrics.thumbHeight)));
    scrollToRatio(ratio);
  };

  const handleDragStart = (event) => {
    event.stopPropagation();
    const scroller = getScroller();
    const startScroll = scroller === window ? window.scrollY : scroller.scrollTop;
    dragRef.current = { pointerId: event.pointerId, startY: event.clientY, startScroll };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleDragMove = (event) => {
    if (!dragRef.current || dragRef.current.pointerId !== event.pointerId) return;
    const railHeight = railRef.current?.clientHeight || window.innerHeight;
    const travel = railHeight - metrics.thumbHeight;
    const scroller = getScroller();
    const max = scroller === window
      ? document.documentElement.scrollHeight - window.innerHeight
      : scroller.scrollHeight - scroller.clientHeight;
    const next = dragRef.current.startScroll + ((event.clientY - dragRef.current.startY) / travel) * max;
    if (scroller === window) window.scrollTo({ top: next });
    else scroller.scrollTop = next;
  };

  const handleDragEnd = (event) => {
    if (dragRef.current?.pointerId === event.pointerId) dragRef.current = null;
  };

  if (!metrics.visible) return null;
  return (
    <div
      ref={railRef}
      className="scroll-rail"
      role="scrollbar"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round((metrics.thumbTop / Math.max(1, (railRef.current?.clientHeight || 1) - metrics.thumbHeight)) * 100)}
      onPointerDown={handleTrackClick}
    >
      <div
        className="scroll-rail__thumb"
        style={{
          height: metrics.thumbHeight,
          transform: `translateY(${metrics.thumbTop}px)`,
          '--rail-thumb': '#a78bfa',
          '--rail-thumb-hover': '#c084fc',
        }}
        onPointerDown={handleDragStart}
        onPointerMove={handleDragMove}
        onPointerUp={handleDragEnd}
        onPointerCancel={handleDragEnd}
      />
    </div>
  );
}
