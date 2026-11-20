import { browser } from '$app/env';

export type ThemeMode = 'light' | 'dark';

class ThemeState {
  current = $state<ThemeMode>('dark');

  init() {
    if (!browser) return;
    const attr = document.documentElement.dataset.theme;
    this.current = attr === 'light' ? 'light' : 'dark';
  }

  set(mode: ThemeMode) {
    this.current = mode;
    if (!browser) return;
    document.documentElement.dataset.theme = mode;
    document.documentElement.classList.toggle('dark', mode === 'dark');
    try {
      localStorage.setItem('portfolio-monochrome-v1', mode);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', mode === 'dark' ? '#080809' : '#F6F3EC');
    }
  }

  toggle() {
    this.set(this.current === 'dark' ? 'light' : 'dark');
  }
}

export const theme = new ThemeState();
