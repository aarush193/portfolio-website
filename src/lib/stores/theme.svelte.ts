import { browser } from '$app/env';

export type ThemeMode = 'light' | 'dark';

class ThemeState {
  current = $state<ThemeMode>('light');

  init() {
    if (!browser) return;
    const attr = document.documentElement.dataset.theme;
    this.current = attr === 'dark' ? 'dark' : 'light';
  }

  set(mode: ThemeMode) {
    this.current = mode;
    if (!browser) return;
    document.documentElement.dataset.theme = mode;
    document.documentElement.classList.toggle('dark', mode === 'dark');
    try {
      localStorage.setItem('portfolio-theme', mode);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', mode === 'dark' ? '#111317' : '#F5F7FA');
    }
  }

  toggle() {
    this.set(this.current === 'light' ? 'dark' : 'light');
  }
}

export const theme = new ThemeState();
