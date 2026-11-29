<script lang="ts">
  import { siteConfig } from "$lib/data/site";
  import { command } from "$lib/stores/command.svelte";
  import SocialIcon from "$lib/components/SocialIcon.svelte";
  import { ArrowUpRight, Check, Copy, MapPin } from "@lucide/svelte";

  let copiedEmail = $state(false);
  let pointerX = $state(0);
  let pointerY = $state(0);
  let heroEl = $state<HTMLElement | null>(null);

  // Precomputed topographic wave contour paths across the hero field
  const waveContours = Array.from({ length: 16 }, (_, i) => {
    const yBase = 340 + i * 16;
    const amp = 75 + i * 4;
    return `M -40 ${yBase} C 260 ${yBase - amp}, 520 ${yBase + amp * 0.55}, 820 ${yBase - amp * 0.65} S 1220 ${yBase - amp * 1.15}, 1480 ${yBase - amp * 0.45}`;
  });

  $effect(() => {
    const el = heroEl;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      pointerX = Math.round(nx * 24);
      pointerY = Math.round(ny * 18);
    };

    const onLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  });

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      copiedEmail = true;
      command.notify("Email copied to clipboard");
      setTimeout(() => (copiedEmail = false), 1800);
    } catch {
      command.notify(siteConfig.email);
    }
  }
</script>

<section
  bind:this={heroEl}
  class="relative overflow-hidden border-b border-[var(--border)] bg-[var(--bg)] py-20 sm:py-28 lg:py-32"
>
  <!-- Cinematic Topographic Terrain & Orbital Crosshair Reticle -->
  <div
    class="pointer-events-none absolute inset-0 overflow-hidden"
    aria-hidden="true"
  >
    <div
      class="absolute inset-0"
      style="background: radial-gradient(circle at 74% 46%, color-mix(in srgb, var(--plus) 8%, transparent), transparent 48%);"
    ></div>

    <svg
      viewBox="0 0 1440 620"
      preserveAspectRatio="xMidYMid slice"
      class="h-full w-full opacity-90"
    >
      <defs>
        <linearGradient id="terrain-fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="var(--ink)" stop-opacity="0.02" />
          <stop offset="48%" stop-color="var(--ink)" stop-opacity="0.14" />
          <stop offset="100%" stop-color="var(--ink)" stop-opacity="0.22" />
        </linearGradient>
      </defs>

      <!-- Topographic contour ridges -->
      <g fill="none" stroke="url(#terrain-fade)" stroke-width="1">
        {#each waveContours as d}
          <path {d} />
        {/each}
      </g>

      <!-- Precision Orbital Reticle (tracks cursor subtly) -->
      <g
        style="transform: translate3d({pointerX}px, {pointerY}px, 0); transition: transform 360ms cubic-bezier(0.16, 1, 0.3, 1);"
      >
        <line
          x1="1060"
          y1="40"
          x2="1060"
          y2="520"
          stroke="var(--border-strong)"
          stroke-width="0.9"
        />
        <line
          x1="820"
          y1="260"
          x2="1320"
          y2="260"
          stroke="var(--border-strong)"
          stroke-width="0.9"
        />

        <circle
          cx="1060"
          cy="260"
          r="142"
          fill="none"
          stroke="var(--border-strong)"
          stroke-width="1"
        />
        <circle
          cx="1060"
          cy="260"
          r="64"
          fill="none"
          stroke="var(--border)"
          stroke-width="0.9"
          stroke-dasharray="3 5"
        />

        <!-- Surgical Signal Vermilion Beacon -->
        <circle cx="942" cy="338" r="7" fill="var(--plus-soft)" />
        <circle cx="942" cy="338" r="3" fill="var(--plus)" />
      </g>
    </svg>
  </div>

  <!-- Foreground Editorial Content -->
  <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
    <div class="hero-enter max-w-2xl">
      <div
        class="mb-6 flex items-center gap-2.5 text-xs font-medium text-[var(--ink-muted)]"
      >
        <span class="relative flex h-2 w-2">
          <span
            class="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--plus)] opacity-65"
          ></span>
          <span
            class="relative inline-flex h-2 w-2 rounded-full bg-[var(--plus)]"
          ></span>
        </span>
        <span>{siteConfig.role}</span>
        <span class="text-[var(--border-strong)]">/</span>
        <span>{siteConfig.availability}</span>
      </div>

      <h1
        class="text-4xl font-normal tracking-tight text-[var(--ink)] sm:text-6xl lg:text-[4rem] lg:leading-[1.08]"
      >
        {siteConfig.headline}
      </h1>

      <p
        class="mt-6 max-w-[56ch] text-base leading-[1.7] text-[var(--ink-muted)] sm:text-lg"
      >
        {siteConfig.summary}
      </p>

      <div class="mt-8 flex flex-wrap items-center gap-3">
        <a
          href="/#work"
          class="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
        >
          Explore Work
          <ArrowUpRight class="h-4 w-4" />
        </a>

        <button
          type="button"
          onclick={copyEmail}
          class="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 px-5 text-sm font-medium text-[var(--ink)] backdrop-blur-sm transition-colors hover:border-[var(--ink)]"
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
    </div>

    <!-- Bottom Location, Socials & Agra GPS Coordinates -->
    <div
      class="hero-enter-delay mt-16 flex flex-col justify-between gap-6 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-end"
    >
      <div
        class="flex flex-wrap items-center gap-6 text-xs font-medium text-[var(--ink-muted)]"
      >
        <span class="inline-flex items-center gap-1.5">
          <MapPin class="h-3.5 w-3.5 text-[var(--plus)]" />
          {siteConfig.location}
        </span>
        <a
          href={siteConfig.github}
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--ink)]"
        >
          <SocialIcon name="github" class="h-3.5 w-3.5" />
          GitHub
        </a>
        <a
          href={siteConfig.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--ink)]"
        >
          <SocialIcon name="linkedin" class="h-3.5 w-3.5" />
          LinkedIn
        </a>
      </div>

      <div
        class="text-right font-[var(--font-mono)] text-xs leading-snug text-[var(--ink-subtle)]"
      >
        <div>28.4089° N</div>
        <div>77.3178° E</div>
      </div>
    </div>
  </div>
</section>
