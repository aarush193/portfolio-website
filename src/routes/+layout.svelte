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
  let ambientY = $state(24);
  let isTouchEnv = $state(false);
  let scrollShift = $state(0);

  $effect(() => {
    theme.init();

    const mq = window.matchMedia('(hover: none), (pointer: coarse)');
    const updateInputMode = () => {
      isTouchEnv = mq.matches;
    };
    updateInputMode();
    mq.addEventListener('change', updateInputMode);

    let rafId = 0;
    const syncAmbientScroll = () => {
      rafId = 0;
      if (!isTouchEnv) return;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollShift = Math.round((ratio - 0.5) * 18);
    };

    const onScroll = () => {
      if (isTouchEnv && !rafId) {
        rafId = requestAnimationFrame(syncAmbientScroll);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || isTouchEnv) return;
      ambientX = Math.round((e.clientX / window.innerWidth) * 100);
      ambientY = Math.round((e.clientY / window.innerHeight) * 100);
    };

    syncAmbientScroll();
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      mq.removeEventListener('change', updateInputMode);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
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
  <!-- Global subtle ambient Signal Vermilion background field -->
  <div aria-hidden="true" class="pointer-events-none fixed inset-0 z-0 overflow-hidden">
    {#if isTouchEnv}
      <div
        class="h-full w-full transition-transform duration-300 ease-out"
        style="transform: translate3d(0, {scrollShift}vh, 0);"
      >
        <div
          class="ambient-mobile-drift absolute top-1/2 left-1/2 -mt-[340px] -ml-[340px] h-[680px] w-[680px] rounded-full"
          style="background: radial-gradient(circle, color-mix(in srgb, var(--plus) 10%, transparent), transparent 68%);"
        ></div>
      </div>
    {:else}
      <div
        class="absolute -top-[380px] -left-[380px] h-[760px] w-[760px] rounded-full transition-transform duration-200 ease-out"
        style="transform: translate3d({ambientX}vw, {ambientY}vh, 0); background: radial-gradient(circle, color-mix(in srgb, var(--plus) 6.5%, transparent), transparent 68%);"
      ></div>
    {/if}
  </div>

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
