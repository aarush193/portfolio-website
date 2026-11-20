/**
 * Tracks cursor coordinates relative to the host element and exposes them
 * as `--spot-x` and `--spot-y` CSS custom properties for subtle surface glow.
 */
export function spotlight(node: HTMLElement) {
  const onMove = (e: PointerEvent) => {
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--spot-x', `${Math.round(e.clientX - rect.left)}px`);
    node.style.setProperty('--spot-y', `${Math.round(e.clientY - rect.top)}px`);
  };

  node.addEventListener('pointermove', onMove, { passive: true });
  return {
    destroy() {
      node.removeEventListener('pointermove', onMove);
    }
  };
}
