/**
 * Subtle 3D perspective tilt that follows fine pointer movement and settles
 * smoothly back to neutral on pointer leave.
 */
export function tilt3d(node: HTMLElement, maxDeg = 2.5) {
  if (typeof window === 'undefined') return {};
  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !window.matchMedia('(pointer: fine)').matches
  ) {
    return {};
  }

  let rafId = 0;
  let targetRx = 0;
  let targetRy = 0;
  let rx = 0;
  let ry = 0;
  let hovering = false;

  const animate = () => {
    rafId = 0;
    rx += (targetRx - rx) * 0.14;
    ry += (targetRy - ry) * 0.14;
    node.style.transform = `perspective(1000px) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg)`;

    if (hovering || Math.abs(targetRx - rx) > 0.01 || Math.abs(targetRy - ry) > 0.01) {
      rafId = requestAnimationFrame(animate);
    } else {
      node.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    }
  };

  const onMove = (e: PointerEvent) => {
    const rect = node.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetRx = -ny * maxDeg * 2;
    targetRy = nx * maxDeg * 2;
    if (!rafId) rafId = requestAnimationFrame(animate);
  };

  const onEnter = () => {
    hovering = true;
  };

  const onLeave = () => {
    hovering = false;
    targetRx = 0;
    targetRy = 0;
    if (!rafId) rafId = requestAnimationFrame(animate);
  };

  node.addEventListener('pointerenter', onEnter, { passive: true });
  node.addEventListener('pointermove', onMove, { passive: true });
  node.addEventListener('pointerleave', onLeave, { passive: true });

  return {
    destroy() {
      node.removeEventListener('pointerenter', onEnter);
      node.removeEventListener('pointermove', onMove);
      node.removeEventListener('pointerleave', onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    }
  };
}
