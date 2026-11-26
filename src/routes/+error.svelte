<script lang="ts">
  import { page } from '$app/state';
  import { ArrowLeft } from '@lucide/svelte';
</script>

<section class="mx-auto flex max-w-3xl flex-col items-start px-4 py-24 sm:px-6">
  <p class="font-[var(--font-mono)] text-sm font-semibold text-[var(--plus)]">
    {page.status}
  </p>
  <h1 class="mt-2 text-3xl font-light text-[var(--ink)] sm:text-4xl">
    {page.status === 404 ? 'Page not found' : 'Something went wrong'}
  </h1>
  <p class="mt-3 max-w-[56ch] text-base text-[var(--ink-muted)]">
    {page.error?.message || 'The requested route does not exist or may have moved during the portfolio revamp.'}
  </p>
  <a
    href="/"
    class="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
  >
    <ArrowLeft class="h-4 w-4" />
    Return home
  </a>
</section>
