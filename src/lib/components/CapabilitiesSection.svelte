<script lang="ts">
  import { capabilityDomains } from '$lib/data/experience';
  import { spotlight } from '$lib/actions/spotlight';
  import { ArrowUpRight } from '@lucide/svelte';

  let selectedDomainId = $state(capabilityDomains[0].id);
  let selectedSkill = $state<string | null>(null);

  const selectedDomain = $derived(
    capabilityDomains.find((d) => d.id === selectedDomainId) ?? capabilityDomains[0]
  );

  const skillContext: Record<string, { detail: string; href: string; label: string }> = {
    'Next.js 16': {
      detail: 'App Router & SSR architecture powering TripPlanner AI, SkillSwap, and CloudplayXP web platforms.',
      href: '/projects/skillswap',
      label: 'SkillSwap Case Study'
    },
    'React 19': {
      detail: 'Interactive client state and multimodal itinerary editing in TripPlanner AI.',
      href: '/projects/tripplanner-ai',
      label: 'TripPlanner Case Study'
    },
    'SvelteKit / Svelte 5': {
      detail: 'Runes-driven reactivity, View Transitions, and static prerendering for this portfolio.',
      href: '/#work',
      label: 'Selected Work'
    },
    TypeScript: {
      detail: 'End-to-end strict typing across geospatial routing, CloudplayXP platforms, and UI components.',
      href: '/projects/tripplanner-ai',
      label: 'TripPlanner Case Study'
    },
    'Framer Motion': {
      detail: 'Interactive UI transitions and motion choreography in React-based applications.',
      href: '/#work',
      label: 'Selected Work'
    },
    PostgreSQL: {
      detail: 'Normalized schemas, transactional RPCs, and Row-Level Security across SkillSwap & TripPlanner AI.',
      href: '/projects/skillswap',
      label: 'SkillSwap Case Study'
    },
    'Supabase (Auth & RLS)': {
      detail: 'Row-Level Security policies isolating saved itineraries and user escrow balances.',
      href: '/projects/skillswap',
      label: 'SkillSwap Case Study'
    },
    MongoDB: {
      detail: 'Document storage and event photo tracking workflows inside the CloudplayXP photobooth platform.',
      href: '/#experience',
      label: 'Experience'
    },
    'PL/pgSQL': {
      detail: 'Single-transaction PostgreSQL RPCs and triggers enforcing dual-sign-off atomic escrow settlement.',
      href: '/projects/skillswap',
      label: 'SkillSwap Case Study'
    },
    SQL: {
      detail: 'Schema constraints, query optimization, and relational integrity guards across PostgreSQL projects.',
      href: '/projects/skillswap',
      label: 'SkillSwap Case Study'
    },
    'Express.js': {
      detail: 'Modular server routing and validated form handlers in the Express Gym Platform.',
      href: '/projects/express-gym',
      label: 'Express Gym Case Study'
    },
    'Gemini Vision': {
      detail: 'Multimodal structured JSON landmark extraction from uploaded travel screenshots.',
      href: '/projects/tripplanner-ai',
      label: 'TripPlanner Case Study'
    },
    '2-Opt Local Search': {
      detail: 'Deterministic edge-swap optimizer eliminating zig-zag crossings across multi-day routes.',
      href: '/projects/tripplanner-ai',
      label: 'TripPlanner Case Study'
    },
    'K-Means / Medoids': {
      detail: 'Spatial clustering partitioning extracted points of interest cleanly into daily stops.',
      href: '/projects/tripplanner-ai',
      label: 'TripPlanner Case Study'
    },
    Python: {
      detail: 'Built a desktop automation suite for magnet flashing, MP3 conversion, and audio trimming at CloudplayXP.',
      href: '/#experience',
      label: 'Experience'
    },
    Tkinter: {
      detail: 'Cross-platform desktop GUI automating media pipelines and hardware workflows at CloudplayXP.',
      href: '/#experience',
      label: 'Experience'
    },
    'Blender 3D': {
      detail: 'Created 3D visual assets integrated into an interactive corporate training simulation at CloudplayXP.',
      href: '/#experience',
      label: 'Experience'
    },
    'Claude Code': {
      detail: 'AI-assisted refactoring, architecture verification, and rapid debugging workflows.',
      href: '/#capabilities',
      label: 'Capabilities'
    },
    'OpenAI Codex': {
      detail: 'AI-assisted code generation, test iteration, and engineering productivity.',
      href: '/#capabilities',
      label: 'Capabilities'
    },
    Antigravity: {
      detail: 'Agentic full-stack workflow orchestration across codebase inspection, design, and deployment.',
      href: '/#capabilities',
      label: 'Capabilities'
    }
  };

  const activeSkillNote = $derived(selectedSkill ? skillContext[selectedSkill] ?? null : null);

  function selectDomain(id: string) {
    selectedDomainId = id;
    selectedSkill = null;
  }
</script>

<section id="capabilities" class="border-b border-[var(--border)] py-16 sm:py-24">
  <div class="mx-auto max-w-6xl px-4 sm:px-6">
    <div class="max-w-2xl">
      <h2
        class="text-3xl font-medium tracking-tight text-[var(--ink)] sm:text-4xl"
      >
        Technical Capabilities
      </h2>
      <p class="mt-2.5 text-base leading-[1.7] text-[var(--ink-muted)]">
        Select a layer and click any technology to inspect how it is applied in production.
      </p>
    </div>

    <div class="mt-10 grid gap-6 lg:grid-cols-12">
      <!-- Left Domain Selector List -->
      <div class="space-y-2 lg:col-span-5" role="tablist" aria-label="Capability domains">
        {#each capabilityDomains as domain}
          <button
            type="button"
            role="tab"
            aria-selected={selectedDomainId === domain.id}
            onclick={() => selectDomain(domain.id)}
            class="flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all {selectedDomainId ===
            domain.id
              ? 'border-[var(--border-strong)] bg-[var(--surface-elevated)]'
              : 'border-[var(--border)] bg-[var(--surface)]/60 hover:border-[var(--border-strong)] hover:bg-[var(--surface)]'}"
          >
            <div>
              <p class="font-[var(--font-display)] text-sm font-semibold text-[var(--ink)]">{domain.name}</p>
              <p class="mt-0.5 text-xs text-[var(--ink-muted)]">{domain.skills.length} core technologies</p>
            </div>
            <span
              class="h-2 w-2 rounded-full transition-colors {selectedDomainId === domain.id
                ? 'bg-[var(--plus)]'
                : 'bg-[var(--border-strong)]'}"
            ></span>
          </button>
        {/each}
      </div>

      <!-- Right Interactive Detail Workbench -->
      <div
        use:spotlight
        class="interactive-panel mono-grid rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 p-6 sm:p-8 lg:col-span-7"
      >
        <div class="relative z-10">
          <h3 class="text-2xl font-semibold text-[var(--ink)]">{selectedDomain.name}</h3>
          <p class="mt-2 max-w-[60ch] text-[15px] leading-[1.7] text-[var(--ink-muted)] sm:text-base">
            {selectedDomain.focus}
          </p>

          <div class="mt-6 flex flex-wrap gap-2">
            {#each selectedDomain.skills as skill}
              <button
                type="button"
                onclick={() => (selectedSkill = selectedSkill === skill ? null : skill)}
                aria-pressed={selectedSkill === skill}
                class="rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors {selectedSkill === skill
                  ? 'border-[var(--plus)] bg-[var(--plus-soft)] text-[var(--ink)]'
                  : 'border-[var(--border)] bg-[var(--code-bg)] text-[var(--ink)] hover:border-[var(--border-strong)]'}"
              >
                {skill}
              </button>
            {/each}
          </div>

          <div class="mt-6 border-t border-[var(--border)] pt-4 text-xs">
            {#if activeSkillNote}
              <div class="flex flex-wrap items-center justify-between gap-3">
                <p class="text-[var(--ink-muted)]">
                  <span class="font-semibold text-[var(--ink)]">{selectedSkill}:</span>
                  {activeSkillNote.detail}
                </p>
                <a
                  href={activeSkillNote.href}
                  class="inline-flex items-center gap-1 font-semibold text-[var(--plus-text)] hover:underline"
                >
                  {activeSkillNote.label}
                  <ArrowUpRight class="h-3.5 w-3.5" />
                </a>
              </div>
            {:else if selectedSkill}
              <p class="text-[var(--ink-muted)]">
                <span class="font-semibold text-[var(--ink)]">{selectedSkill}:</span>
                Part of the core {selectedDomain.name.toLowerCase()} production workflow.
              </p>
            {:else}
              <p class="text-[var(--ink-subtle)]">
                Click any skill pill above to see where it is used in the portfolio.
              </p>
            {/if}
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
