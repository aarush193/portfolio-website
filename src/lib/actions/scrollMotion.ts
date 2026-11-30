/**
 * Smoothly interpolates scroll-driven CSS variables on the host element while
 * near the viewport:
 *  - `--scroll-y`: -1 (entering bottom) .. 0 (centered) .. +1 (leaving top)
 *  - `--scroll-abs`: 0 (centered) .. 1 (edges)
 *  - `--scroll-progress`: 0 (top enters viewport) .. 1 (bottom passes center)
 */
export function scrollMotion(node: HTMLElement) {
  if (typeof window === 'undefined') return {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    node.style.setProperty('--scroll-y', '0');
    node.style.setProperty('--scroll-abs', '0');
    node.style.setProperty('--scroll-progress', '1');
    return {};
  }

  let rafId = 0;
  let active = false;
  let currentY = 0;
  let currentProgress = 0;
  let initialized = false;

  const computeTargets = () => {
    const rect = node.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const center = rect.top + rect.height * 0.5;
    const targetY = Math.max(-1, Math.min(1, (vh * 0.5 - center) / (vh * 0.7)));
    const total = vh * 0.7 + rect.height;
    const targetProgress = Math.max(0, Math.min(1, (vh * 0.85 - rect.top) / total));
    return { targetY, targetProgress };
  };

  const applyVars = (y: number, progress: number) => {
    node.style.setProperty('--scroll-y', y.toFixed(4));
    node.style.setProperty('--scroll-abs', Math.abs(y).toFixed(4));
    node.style.setProperty('--scroll-progress', progress.toFixed(4));
  };

  const tick = () => {
    rafId = 0;
    const { targetY, targetProgress } = computeTargets();

    if (!initialized) {
      currentY = targetY;
      currentProgress = targetProgress;
      initialized = true;
      applyVars(currentY, currentProgress);
      return;
    }

    const diffY = targetY - currentY;
    const diffP = targetProgress - currentProgress;
    currentY += diffY * 0.18;
    currentProgress += diffP * 0.18;

    if (Math.abs(diffY) > 0.0008 || Math.abs(diffP) > 0.0008) {
      applyVars(currentY, currentProgress);
      if (active) rafId = requestAnimationFrame(tick);
    } else {
      currentY = targetY;
      currentProgress = targetProgress;
      applyVars(currentY, currentProgress);
    }
  };

  const schedule = () => {
    if (!active || rafId) return;
    rafId = requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      active = entries.some((entry) => entry.isIntersecting);
      if (active) schedule();
    },
    { rootMargin: '160px 0px' }
  );

  observer.observe(node);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  tick();

  return {
    destroy() {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (rafId) cancelAnimationFrame(rafId);
    }
  };
}
