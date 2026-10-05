<script lang="ts">
  import '../app.css';
  import Navbar from '$lib/components/Navbar.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import { theme } from '$lib/stores/theme.svelte';

  let { children } = $props();

  $effect(() => {
    theme.init();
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

  <main id="main-content" class="flex-1">
    {@render children()}
  </main>

  <Footer />
</div>
