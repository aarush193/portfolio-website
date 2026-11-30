/**
 * Coordinates cursor-tracking spotlight variables (`--spot-x`, `--spot-y`) across
 * `.interactive-panel` elements so hover glow stays synced under a stationary
 * cursor during scroll on desktop and provides a consistent scroll-driven glow
 * on touch devices without cursors.
 */
interface PointerState {
  x: number;
  y: number;
  active: boolean;
}

const nodes = new Set<HTMLElement>();
const pointer: PointerState = { x: 0, y: 0, active: false };
let listenersAttached = false;
let rafId = 0;

function isTouchDevice() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: none), (pointer: coarse)').matches
  );
}

function syncPanels() {
  rafId = 0;
  if (typeof window === 'undefined') return;

  const touch = isTouchDevice();
  const vh = window.innerHeight || 1;

  for (const node of nodes) {
    const rect = node.getBoundingClientRect();

    if (touch) {
      const inViewBand = rect.bottom > -80 && rect.top < vh + 80;
      if (!inViewBand) {
        node.dataset.spotActive = 'false';
        continue;
      }

      const centerRatio = (rect.top + rect.height * 0.5) / vh;
      const yFactor = Math.min(0.85, Math.max(0.15, 0.5 + (0.5 - centerRatio) * 0.45));
      node.style.setProperty('--spot-x', `${Math.round(rect.width * 0.8)}px`);
      node.style.setProperty('--spot-y', `${Math.round(rect.height * yFactor)}px`);
      node.dataset.spotActive = 'true';
      continue;
    }

    if (!pointer.active) {
      node.dataset.spotActive = 'false';
      continue;
    }

    const inside =
      pointer.x >= rect.left &&
      pointer.x <= rect.right &&
      pointer.y >= rect.top &&
      pointer.y <= rect.bottom;

    if (inside) {
      node.style.setProperty('--spot-x', `${Math.round(pointer.x - rect.left)}px`);
      node.style.setProperty('--spot-y', `${Math.round(pointer.y - rect.top)}px`);
      node.dataset.spotActive = 'true';
    } else {
      node.dataset.spotActive = 'false';
    }
  }
}

function scheduleSync() {
  if (typeof window === 'undefined' || rafId) return;
  rafId = requestAnimationFrame(syncPanels);
}

function onPointerMove(e: PointerEvent) {
  if (e.pointerType === 'touch') return;
  pointer.x = e.clientX;
  pointer.y = e.clientY;
  pointer.active = true;
  scheduleSync();
}

function clearPointer() {
  pointer.active = false;
  scheduleSync();
}

function ensureGlobalListeners() {
  if (listenersAttached || typeof window === 'undefined') return;
  listenersAttached = true;
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('scroll', scheduleSync, { passive: true, capture: true });
  window.addEventListener('resize', scheduleSync, { passive: true });
  document.addEventListener('mouseleave', clearPointer);
  window.addEventListener('blur', clearPointer);
}

function teardownGlobalListeners() {
  if (!listenersAttached || typeof window === 'undefined') return;
  listenersAttached = false;
  window.removeEventListener('pointermove', onPointerMove);
  window.removeEventListener('scroll', scheduleSync, { capture: true });
  window.removeEventListener('resize', scheduleSync);
  document.removeEventListener('mouseleave', clearPointer);
  window.removeEventListener('blur', clearPointer);
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
}

export function getSpotlightPointer(): Readonly<PointerState> {
  return pointer;
}

export function spotlight(node: HTMLElement) {
  if (typeof window === 'undefined') return {};

  nodes.add(node);
  ensureGlobalListeners();
  scheduleSync();

  return {
    destroy() {
      nodes.delete(node);
      if (nodes.size === 0) {
        teardownGlobalListeners();
      }
    }
  };
}
