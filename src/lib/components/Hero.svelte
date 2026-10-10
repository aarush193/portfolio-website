<script lang="ts">
  import { siteConfig } from '$lib/data/site';
  import { command } from '$lib/stores/command.svelte';
  import SocialIcon from '$lib/components/SocialIcon.svelte';
  import { ArrowUpRight, Check, Copy, Cpu, Database, MapPin, Play, ShieldCheck } from '@lucide/svelte';

  let copiedEmail = $state(false);
  let activeTier = $state(0);

  const systemProfiles = {
    tripplanner: {
      title: 'TripPlanner AI',
      subtitle: 'Gemini 3.7 Vision + Geospatial 2-Opt Pipeline',
      slug: '/projects/tripplanner-ai',
      tiers: [
        {
          label: 'Vision Intake',
          spec: 'Gemini 3.7 Multimodal',
          endpoint: 'POST /api/extract-landmarks',
          latency: '142ms',
          status: '200 OK',
          note: 'Parses screenshots into structured POI JSON with confidence tags.'
        },
        {
          label: 'Geospatial Engine',
          spec: 'K-Means + 2-Opt Search',
          endpoint: 'optimizeRoute(pois, days)',
          latency: '11ms',
          status: '36/36 TESTS',
          note: 'Clusters stops via Haversine distance and removes route crossings.'
        },
        {
          label: 'Persistence & Auth',
          spec: 'Supabase PostgreSQL + RLS',
          endpoint: 'INSERT itineraries (RLS)',
          latency: '18ms',
          status: 'VERIFIED',
          note: 'Row-Level Security restricts saved routes to authenticated owners.'
        }
      ]
    },
    skillswap: {
      title: 'SkillSwap Ledger',
      subtitle: 'Next.js 16 SSR + Atomic Time-Bank Escrow',
      slug: '/projects/skillswap',
      tiers: [
        {
          label: 'SSR App Layer',
          spec: 'Next.js 16 App Router',
          endpoint: 'GET /dashboard (SSR)',
          latency: '42ms',
          status: '200 OK',
          note: 'Server-rendered user ledger with cookie-backed Supabase SSR auth.'
        },
        {
          label: 'Escrow Settlement',
          spec: 'PL/pgSQL RPC Transaction',
          endpoint: 'POST /rpc/execute_exchange',
          latency: '64ms',
          status: 'COMMITTED',
          note: 'Reserves Time Credits on accept and settles atomically on dual sign-off.'
        },
        {
          label: 'Ledger Integrity',
          spec: 'PostgreSQL Constraints + RLS',
          endpoint: 'CHECK (balance >= 0)',
          latency: '8ms',
          status: 'ACID SAFE',
          note: 'Database triggers and constraints block concurrent overdrafts.'
        }
      ]
    }
  } as const;

  const currentProfile = $derived(systemProfiles[command.activeSystem]);
  const currentTier = $derived(currentProfile.tiers[activeTier] ?? currentProfile.tiers[0]);

  function switchSystem(target: 'tripplanner' | 'skillswap') {
    command.selectSystem(target);
    activeTier = 0;
  }

  function stepNextTier() {
    activeTier = (activeTier + 1) % currentProfile.tiers.length;
  }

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
  <div class="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12">
    <!-- Left Column: Crisp Editorial Positioning -->
    <div class="lg:col-span-6">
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

    <!-- Right Column: Signature Interactive Architecture Workbench -->
    <div id="hero-playground" class="lg:col-span-6">
      <div
        class="workbench-grid overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-elevated)]"
      >
        <!-- Workbench Top Bar -->
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3">
          <div class="flex items-center gap-1 rounded-lg bg-[var(--surface-subtle)] p-1" role="tablist" aria-label="Select flagship system">
            <button
              type="button"
              role="tab"
              aria-selected={command.activeSystem === 'tripplanner'}
              onclick={() => switchSystem('tripplanner')}
              class="rounded-md px-3 py-1.5 text-xs font-semibold transition-colors {command.activeSystem ===
              'tripplanner'
                ? 'bg-[var(--surface)] text-[var(--ink)] shadow-xs'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'}"
            >
              TripPlanner AI
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={command.activeSystem === 'skillswap'}
              onclick={() => switchSystem('skillswap')}
              class="rounded-md px-3 py-1.5 text-xs font-semibold transition-colors {command.activeSystem ===
              'skillswap'
                ? 'bg-[var(--surface)] text-[var(--ink)] shadow-xs'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'}"
            >
              SkillSwap Ledger
            </button>
          </div>

          <button
            type="button"
            onclick={stepNextTier}
            class="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]"
          >
            <Play class="h-3 w-3 text-[var(--accent)]" />
            Step Trace
          </button>
        </div>

        <!-- Architecture Tiers -->
        <div class="space-y-2.5 p-4 sm:p-5">
          <div class="flex items-center justify-between gap-2 pb-1">
            <div>
              <p class="font-[var(--font-display)] text-sm font-bold text-[var(--ink)]">{currentProfile.title}</p>
              <p class="text-xs text-[var(--ink-muted)]">{currentProfile.subtitle}</p>
            </div>
            <a
              href={currentProfile.slug}
              class="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
            >
              Case study
              <ArrowUpRight class="h-3.5 w-3.5" />
            </a>
          </div>

          <div class="space-y-2">
            {#each currentProfile.tiers as tier, idx}
              <button
                type="button"
                onclick={() => (activeTier = idx)}
                class="flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-all {activeTier ===
                idx
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                  : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]'}"
              >
                <div class="flex items-center gap-3">
                  <span
                    class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)]"
                  >
                    {#if idx === 0}
                      <Cpu class="h-4 w-4" />
                    {:else if idx === 1}
                      <ShieldCheck class="h-4 w-4" />
                    {:else}
                      <Database class="h-4 w-4" />
                    {/if}
                  </span>
                  <div>
                    <div class="text-sm font-semibold text-[var(--ink)]">{tier.label}</div>
                    <div class="text-xs text-[var(--ink-muted)]">{tier.spec}</div>
                  </div>
                </div>

                <span class="rounded-md bg-[var(--surface-subtle)] px-2 py-1 font-[var(--font-mono)] text-[11px] font-medium text-[var(--ink-muted)]">
                  {tier.latency}
                </span>
              </button>
            {/each}
          </div>

          <!-- Live Trace Console -->
          <div class="mt-3 rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2 font-[var(--font-mono)] text-xs">
              <span class="font-semibold text-[var(--ink)]">{currentTier.endpoint}</span>
              <span class="rounded bg-[var(--status-soft)] px-2 py-0.5 font-semibold text-[var(--status)]">
                {currentTier.status}
              </span>
            </div>
            <p class="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
              {currentTier.note}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
