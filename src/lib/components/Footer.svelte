<script lang="ts">
  import { siteConfig } from '$lib/data/site';
  import SocialIcon from '$lib/components/SocialIcon.svelte';
  import { ArrowUp, Mail } from '@lucide/svelte';

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
</script>

<footer class="border-t border-[var(--border)] bg-[var(--surface)]/70 py-8">
  <div class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
    <div>
      <p class="font-[var(--font-display)] text-sm font-bold text-[var(--ink)]">{siteConfig.name}</p>
      <p class="text-xs text-[var(--ink-muted)]">
        Built with SvelteKit, Svelte 5, TypeScript, and Tailwind CSS.
      </p>
    </div>

    <div class="flex items-center gap-2.5">
      <a
        href={`mailto:${siteConfig.email}`}
        class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
        aria-label="Send email"
      >
        <Mail class="h-4 w-4" />
      </a>
      <a
        href={siteConfig.github}
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
        aria-label="GitHub profile"
      >
        <SocialIcon name="github" class="h-4 w-4" />
      </a>
      <a
        href={siteConfig.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
        aria-label="LinkedIn profile"
      >
        <SocialIcon name="linkedin" class="h-4 w-4" />
      </a>
      <button
        type="button"
        onclick={scrollToTop}
        class="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
        aria-label="Scroll back to top"
      >
        Top
        <ArrowUp class="h-3.5 w-3.5" />
      </button>
    </div>
  </div>
</footer>
