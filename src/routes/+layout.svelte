<script lang="ts">
  import '../app.css';
  import { onNavigate } from '$app/navigation';
  import Navbar from '$lib/components/Navbar.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import CommandPalette from '$lib/components/CommandPalette.svelte';
  import { theme } from '$lib/stores/theme.svelte';
  import { command } from '$lib/stores/command.svelte';
  import { Check } from '@lucide/svelte';

  let { children } = $props();
  let ambientX = $state(50);
  let ambientY = $state(20);

  $effect(() => {
    theme.init();

    const onPointerMove = (e: PointerEvent) => {
      ambientX = Math.round((e.clientX / window.innerWidth) * 100);
      ambientY = Math.round((e.clientY / window.innerHeight) * 100);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  });

  onNavigate((navigation) => {
    if (!document.startViewTransition) return;
    if (navigation.from?.url.pathname === navigation.to?.url.pathname) return;

    return new Promise((resolve) => {
      document.startViewTransition(async () => {
        resolve();
        await navigation.complete;
      });
    });
  });
</script>

<a
  href="#main-content"
  class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--plus)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
>
  Skip to content
</a>

<div class="relative flex min-h-screen flex-col bg-[var(--bg)] text-[var(--ink)]">
  <!-- Global subtle ambient Signal Vermilion cursor field -->
  <div
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 z-0 transition-[background] duration-300"
    style="background: radial-gradient(720px circle at {ambientX}% {ambientY}%, color-mix(in srgb, var(--plus) 5%, transparent), transparent 65%);"
  ></div>

  <Navbar />
  <CommandPalette />

  <main id="main-content" class="relative z-10 flex-1">
    {@render children()}
  </main>

  <Footer />
</div>

{#if command.toast}
  <div
    role="status"
    aria-live="polite"
    class="fixed right-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 py-2 text-xs font-medium text-[var(--ink)] shadow-[var(--shadow-elevated)]"
  >
    <Check class="h-3.5 w-3.5 text-[var(--plus)]" />
    {command.toast}
  </div>
{/if}
