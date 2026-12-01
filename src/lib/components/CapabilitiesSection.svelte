<script lang="ts">
  import { cubicOut } from "svelte/easing";
  import { fade, fly } from "svelte/transition";
  import { capabilityDomains } from "$lib/data/experience";
  import { spotlight } from "$lib/actions/spotlight";
  import { tilt3d } from "$lib/actions/tilt";
  import { ArrowUpRight, Cpu, ShieldCheck, Terminal } from "@lucide/svelte";

  let selectedDomainId = $state(capabilityDomains[0].id);
  let selectedSkill = $state<string | null>(null);
  let hoveredSkill = $state<string | null>(null);

  const activeInspectSkill = $derived(hoveredSkill ?? selectedSkill);

  const selectedDomain = $derived(
    capabilityDomains.find((d) => d.id === selectedDomainId) ??
      capabilityDomains[0],
  );

  interface SkillMeta {
    detail: string;
    href: string;
    label: string;
    runtime: string;
    guarantee: string;
  }

  const skillContext: Record<string, SkillMeta> = {
    "Next.js 16": {
      detail:
        "App Router & SSR architecture powering TripPlanner AI, SkillSwap, and CloudplayXP web platforms.",
      href: "/projects/skillswap",
      label: "SkillSwap Case Study",
      runtime: "Vercel SSR / Node.js 20",
      guarantee: "Zero Hydration Mismatches",
    },
    "React 19": {
      detail:
        "Interactive client state and multimodal itinerary editing in TripPlanner AI.",
      href: "/projects/tripplanner-ai",
      label: "TripPlanner Case Study",
      runtime: "React 19 Concurrent Root",
      guarantee: "Non-blocking UI Transitions",
    },
    "SvelteKit / Svelte 5": {
      detail:
        "Runes-driven reactivity, View Transitions, and static prerendering for this portfolio.",
      href: "/#work",
      label: "Explore Work",
      runtime: "Svelte 5 Runes & Static SSR",
      guarantee: "Sub-50ms Client Hydration",
    },
    TypeScript: {
      detail:
        "End-to-end strict typing across geospatial routing, CloudplayXP platforms, and UI components.",
      href: "/projects/tripplanner-ai",
      label: "TripPlanner Case Study",
      runtime: "TypeScript 5.8 Strict",
      guarantee: "End-to-End Type Safety",
    },
    "Framer Motion": {
      detail:
        "Interactive UI transitions and motion choreography in React-based applications.",
      href: "/#work",
      label: "Explore Work",
      runtime: "GPU Composited rAF Engine",
      guarantee: "60fps Spring Physics",
    },
    PostgreSQL: {
      detail:
        "Normalized schemas, transactional RPCs, and Row-Level Security across SkillSwap & TripPlanner AI.",
      href: "/projects/skillswap",
      label: "SkillSwap Case Study",
      runtime: "PostgreSQL 15 / Supabase",
      guarantee: "ACID Isolation & Row Security",
    },
    "Supabase (Auth & RLS)": {
      detail:
        "Row-Level Security policies isolating saved itineraries and user escrow balances.",
      href: "/projects/skillswap",
      label: "SkillSwap Case Study",
      runtime: "Supabase JWT & Edge RPC",
      guarantee: "Multi-tenant Isolation",
    },
    MongoDB: {
      detail:
        "Document storage and event photo tracking workflows inside the CloudplayXP photobooth platform.",
      href: "/#experience",
      label: "Experience",
      runtime: "MongoDB Atlas Cluster",
      guarantee: "High-throughput Ingestion",
    },
    "PL/pgSQL": {
      detail:
        "Single-transaction PostgreSQL RPCs and triggers enforcing dual-sign-off atomic escrow settlement.",
      href: "/projects/skillswap",
      label: "SkillSwap Case Study",
      runtime: "PostgreSQL Server Engine",
      guarantee: "Zero-overdraft Escrow Lock",
    },
    SQL: {
      detail:
        "Schema constraints, query optimization, and relational integrity guards across PostgreSQL projects.",
      href: "/projects/skillswap",
      label: "SkillSwap Case Study",
      runtime: "Relational Query Planner",
      guarantee: "Index-scanned Lookups",
    },
    "Express.js": {
      detail:
        "Modular server routing and validated form handlers in the Express Gym Platform.",
      href: "/projects/express-gym",
      label: "Express Gym Case Study",
      runtime: "Node.js HTTP Server",
      guarantee: "Validated Request Boundaries",
    },
    "Gemini Vision": {
      detail:
        "Multimodal structured JSON landmark extraction from uploaded travel screenshots.",
      href: "/projects/tripplanner-ai",
      label: "TripPlanner Case Study",
      runtime: "Gemini 3.7 Vision API",
      guarantee: "Structured Schema Extraction",
    },
    "2-Opt Local Search": {
      detail:
        "Deterministic edge-swap optimizer eliminating zig-zag crossings across multi-day routes.",
      href: "/projects/tripplanner-ai",
      label: "TripPlanner Case Study",
      runtime: "Pure TypeScript Engine",
      guarantee: "Deterministic Convergence",
    },
    "K-Means / Medoids": {
      detail:
        "Spatial clustering partitioning extracted points of interest cleanly into daily stops.",
      href: "/projects/tripplanner-ai",
      label: "TripPlanner Case Study",
      runtime: "Geospatial Distance Core",
      guarantee: "Balanced Stop Allocation",
    },
    Python: {
      detail:
        "Built a desktop automation suite for magnet flashing, MP3 conversion, and audio trimming at CloudplayXP.",
      href: "/#experience",
      label: "Experience",
      runtime: "Python 3.11 Runtime",
      guarantee: "Automated Hardware Flashing",
    },
    Tkinter: {
      detail:
        "Cross-platform desktop GUI automating media pipelines and hardware workflows at CloudplayXP.",
      href: "/#experience",
      label: "Experience",
      runtime: "Tk Desktop Windowing",
      guarantee: "Instant Operator Workflow",
    },
    "Blender 3D": {
      detail:
        "Created 3D visual assets integrated into an interactive corporate training simulation at CloudplayXP.",
      href: "/#experience",
      label: "Experience",
      runtime: "Blender 4.x Mesh Pipeline",
      guarantee: "Optimized WebGL Geometry",
    },
    "Claude Code": {
      detail:
        "AI-assisted refactoring, architecture verification, and rapid debugging workflows.",
      href: "/#capabilities",
      label: "Capabilities",
      runtime: "Agentic Developer Harness",
      guarantee: "Architectural Verification",
    },
    "OpenAI Codex": {
      detail:
        "AI-assisted code generation, test iteration, and engineering productivity.",
      href: "/#capabilities",
      label: "Capabilities",
      runtime: "LLM Completion Engine",
      guarantee: "Rapid Prototyping",
    },
    Antigravity: {
      detail:
        "Agentic full-stack workflow orchestration across codebase inspection, design, and deployment.",
      href: "/#capabilities",
      label: "Capabilities",
      runtime: "Multi-Agent System Harness",
      guarantee: "End-to-End Orchestration",
    },
  };

  const activeSkillNote = $derived(
    activeInspectSkill ? (skillContext[activeInspectSkill] ?? null) : null,
  );

  function selectDomain(id: string) {
    selectedDomainId = id;
    selectedSkill = null;
    hoveredSkill = null;
  }
</script>

<section
  id="capabilities"
  class="border-b border-[var(--border)] py-16 sm:py-24"
>
  <div class="mx-auto max-w-6xl px-4 sm:px-6">
    <div class="max-w-2xl">
      <h2
        class="text-3xl font-medium tracking-tight text-[var(--ink)] sm:text-4xl"
      >
        Technical Capabilities
      </h2>
      <p class="mt-2.5 text-base leading-[1.7] text-[var(--ink-muted)]">
        Select a layer and click any technology to inspect how it is applied in
        production.
      </p>
    </div>

    <div class="mt-10 grid gap-6 lg:grid-cols-12">
      <!-- Left Domain Selector List -->
      <div
        class="space-y-2 lg:col-span-5"
        role="tablist"
        aria-label="Capability domains"
      >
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
              <p
                class="font-[var(--font-display)] text-sm font-semibold text-[var(--ink)]"
              >
                {domain.name}
              </p>
              <p class="mt-0.5 text-xs text-[var(--ink-muted)]">
                {domain.skills.length} core technologies
              </p>
            </div>
            <span
              class="h-2 w-2 rounded-full transition-colors {selectedDomainId ===
              domain.id
                ? 'bg-[var(--plus)]'
                : 'bg-[var(--border-strong)]'}"
            ></span>
          </button>
        {/each}
      </div>

      <!-- Right Interactive Detail Workbench -->
      <div
        use:spotlight
        use:tilt3d={1.8}
        class="interactive-panel mono-grid rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 p-6 sm:p-8 lg:col-span-7 shadow-[var(--shadow-elevated)]"
      >
        <div class="relative z-10 grid">
          {#key selectedDomain.id}
            <div
              class="col-start-1 row-start-1"
              in:fly={{ y: 8, duration: 220, delay: 40, easing: cubicOut }}
              out:fade={{ duration: 130 }}
            >
              <div class="flex items-center justify-between gap-3">
                <h3 class="text-2xl font-semibold text-[var(--ink)]">
                  {selectedDomain.name}
                </h3>
                <span
                  class="rounded bg-[var(--plus-soft)] px-2.5 py-0.5 font-[var(--font-mono)] text-[11px] font-semibold text-[var(--plus-text)]"
                >
                  {selectedDomain.skills.length} TECHNOLOGIES
                </span>
              </div>

              <p
                class="mt-2 max-w-[60ch] text-[15px] leading-[1.7] text-[var(--ink-muted)] sm:text-base"
              >
                {selectedDomain.focus}
              </p>

              <!-- Interactive Technology Grid with Live Hover Preview -->
              <div class="mt-6 flex flex-wrap gap-2">
                {#each selectedDomain.skills as skill}
                  {@const isSelected = selectedSkill === skill}
                  {@const isHovered = hoveredSkill === skill}
                  {@const isInspected = isSelected || isHovered}
                  <button
                    type="button"
                    onpointerenter={(e) => {
                      if (e.pointerType !== 'touch') hoveredSkill = skill;
                    }}
                    onpointerleave={() => {
                      if (hoveredSkill === skill) hoveredSkill = null;
                    }}
                    onfocusin={() => (hoveredSkill = skill)}
                    onfocusout={() => {
                      if (hoveredSkill === skill) hoveredSkill = null;
                    }}
                    onclick={() =>
                      (selectedSkill = selectedSkill === skill ? null : skill)}
                    aria-pressed={isSelected}
                    class="rounded-full border px-3.5 py-1.5 text-sm font-medium transition-[transform,background-color,border-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] {isInspected
                      ? '-translate-y-0.5 border-[var(--plus)] bg-[var(--plus)] text-white shadow-xs'
                      : 'border-[var(--border)] bg-[var(--code-bg)] text-[var(--ink)] hover:-translate-y-0.5 hover:border-[var(--border-strong)]'}"
                  >
                    {skill}
                  </button>
                {/each}
              </div>

              <!-- High-Tech System Telemetry HUD (overlapping grid prevents bounce & enables clean fade-out) -->
              <div class="mt-6 grid min-h-[126px] items-start border-t border-[var(--border)] pt-5">
                {#key activeInspectSkill ?? 'idle'}
                  <div
                    class="col-start-1 row-start-1"
                    in:fly={{ y: 6, duration: 200, delay: 25, easing: cubicOut }}
                    out:fade={{ duration: 120 }}
                  >
                    {#if activeSkillNote && activeInspectSkill}
                      <div
                        class="rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-4 shadow-xs"
                      >
                        <!-- Telemetry Header -->
                        <div
                          class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-2.5"
                        >
                          <div class="flex items-center gap-2">
                            <span class="relative flex h-2 w-2 items-center justify-center">
                              <span
                                class="absolute h-3 w-3 animate-ping rounded-full bg-[var(--status)] opacity-70"
                              ></span>
                              <span
                                class="relative h-2 w-2 rounded-full bg-[var(--status)]"
                              ></span>
                            </span>
                            <span
                              class="font-[var(--font-display)] text-sm font-bold text-[var(--ink)]"
                            >
                              {activeInspectSkill}
                            </span>
                            <span
                              class="rounded bg-[var(--status-soft)] px-2 py-0.5 font-[var(--font-mono)] text-[10px] font-semibold text-[var(--status)]"
                            >
                              PRODUCTION VERIFIED
                            </span>
                          </div>

                          <a
                            href={activeSkillNote.href}
                            class="inline-flex items-center gap-1 font-[var(--font-mono)] text-xs font-semibold text-[var(--plus-text)] transition-colors hover:underline"
                          >
                            {activeSkillNote.label}
                            <ArrowUpRight class="h-3.5 w-3.5" />
                          </a>
                        </div>

                        <!-- Telemetry Description -->
                        <p
                          class="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]"
                        >
                          {activeSkillNote.detail}
                        </p>

                        <!-- Telemetry Metrics Bar -->
                        <div
                          class="mt-3 flex flex-wrap items-center gap-2 font-[var(--font-mono)] text-[11px]"
                        >
                          <span
                            class="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[var(--ink-subtle)]"
                          >
                            <Cpu class="h-3 w-3 text-[var(--plus)]" />
                            <span>{activeSkillNote.runtime}</span>
                          </span>
                          <span
                            class="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[var(--ink-subtle)]"
                          >
                            <ShieldCheck class="h-3 w-3 text-[var(--status)]" />
                            <span>{activeSkillNote.guarantee}</span>
                          </span>
                        </div>
                      </div>
                    {:else if activeInspectSkill}
                      <div
                        class="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-4"
                      >
                        <p class="text-sm text-[var(--ink-muted)]">
                          <span class="font-semibold text-[var(--ink)]"
                            >{activeInspectSkill}:</span
                          >
                          Active component of the core {selectedDomain.name.toLowerCase()}
                          architecture.
                        </p>
                      </div>
                    {:else}
                      <div
                        class="flex items-center gap-2.5 py-2 text-xs text-[var(--ink-subtle)]"
                      >
                        <Terminal class="h-4 w-4 shrink-0 text-[var(--plus)]" />
                        <span
                          >Hover or click any technology above to inspect its
                          runtime specs, guarantees, and production case study.</span
                        >
                      </div>
                    {/if}
                  </div>
                {/key}
              </div>
            </div>
          {/key}
        </div>
      </div>
    </div>
  </div>
</section>
