<script lang="ts">
  import { siteConfig } from '$lib/data/site';
  import { command } from '$lib/stores/command.svelte';
  import SocialIcon from '$lib/components/SocialIcon.svelte';
  import { ArrowUpRight, Check, Copy, MapPin } from '@lucide/svelte';

  let copiedEmail = $state(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      copiedEmail = true;
      command.notify('Email copied to clipboard');
      setTimeout(() => (copiedEmail = false), 1800);
    } catch {
      command.notify(siteConfig.email);
    }
  }
</script>

<section class="border-b border-[var(--border)] py-14 sm:py-20">
  <div class="mx-auto max-w-6xl px-4 sm:px-6">
    <div class="max-w-2xl">
      <div
        class="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--ink-muted)]"
      >
        <span class="relative flex h-2 w-2">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--status)] opacity-60"></span>
          <span class="relative inline-flex h-2 w-2 rounded-full bg-[var(--status)]"></span>
        </span>
        {siteConfig.availability}
      </div>

      <h1 class="text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
        {siteConfig.headline}
      </h1>

      <p class="mt-5 max-w-[62ch] text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
        {siteConfig.summary}
      </p>

      <div class="mt-7 flex flex-wrap items-center gap-3">
        <a
          href="/#work"
          class="inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--accent)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
        >
          Explore Selected Work
          <ArrowUpRight class="h-4 w-4" />
        </a>

        <button
          type="button"
          onclick={copyEmail}
          class="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]"
        >
          {#if copiedEmail}
            <Check class="h-4 w-4 text-[var(--status)]" />
            Copied email
          {:else}
            <Copy class="h-4 w-4 text-[var(--ink-subtle)]" />
            {siteConfig.email}
          {/if}
        </button>
      </div>

      <div class="mt-8 flex flex-wrap items-center gap-5 border-t border-[var(--border)] pt-6 text-sm text-[var(--ink-muted)]">
        <span class="inline-flex items-center gap-1.5">
          <MapPin class="h-4 w-4 text-[var(--ink-subtle)]" />
          {siteConfig.location}
        </span>

        <a
          href={siteConfig.github}
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
        >
          <SocialIcon name="github" class="h-4 w-4" />
          GitHub
        </a>

        <a
          href={siteConfig.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
        >
          <SocialIcon name="linkedin" class="h-4 w-4" />
          LinkedIn
        </a>
      </div>
    </div>
  </div>
</section>
