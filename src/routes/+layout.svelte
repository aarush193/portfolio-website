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

  $effect(() => {
    theme.init();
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
  class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
>
  Skip to content
</a>

<div class="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--ink)]">
  <Navbar />
  <CommandPalette />

  <main id="main-content" class="flex-1">
    {@render children()}
  </main>

  <Footer />
</div>

{#if command.toast}
  <div
    role="status"
    aria-live="polite"
    class="fixed right-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] shadow-[var(--shadow-elevated)]"
  >
    <Check class="h-4 w-4 text-[var(--status)]" />
    {command.toast}
  </div>
{/if}
