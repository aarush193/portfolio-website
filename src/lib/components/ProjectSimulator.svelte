<script lang="ts">
  import type { ProjectItem } from '$lib/data/projects';
  import { CheckCircle2, Image, Play } from '@lucide/svelte';

  let { project }: { project: ProjectItem } = $props();

  let tripStep = $state(1);
  let tripRunning = $state(false);
  let tripTimers: ReturnType<typeof setTimeout>[] = [];

  function clearTripTimers() {
    for (const t of tripTimers) clearTimeout(t);
    tripTimers = [];
  }

  function runTripPipeline() {
    clearTripTimers();
    tripRunning = true;
    tripStep = 0;
    tripTimers.push(
      setTimeout(() => {
        tripStep = 1;
      }, 950),
      setTimeout(() => {
        tripStep = 2;
        tripRunning = false;
      }, 2100)
    );
  }

  $effect(() => {
    return () => {
      clearTripTimers();
    };
  });
</script>

{#if project.simulatorType === 'tripplanner'}
  <div class="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
      <div class="flex flex-wrap gap-1.5" role="tablist" aria-label="TripPlanner pipeline steps">
        {#each ['1. Intake', '2. Vision Scan', '3. 2-Opt Route'] as label, idx}
          <button
            type="button"
            role="tab"
            aria-selected={tripStep === idx}
            onclick={() => {
              clearTripTimers();
              tripRunning = false;
              tripStep = idx;
            }}
            class="rounded-md px-2.5 py-1 text-xs font-medium transition-colors {tripStep === idx
              ? 'bg-[var(--accent)] text-white'
              : 'bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'}"
          >
            {label}
          </button>
        {/each}
      </div>

      <button
        type="button"
        onclick={runTripPipeline}
        disabled={tripRunning}
        class="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--border-strong)] disabled:opacity-60"
      >
        <Play class="h-3 w-3 text-[var(--accent)]" />
        {tripRunning ? 'Running...' : 'Run Pipeline'}
      </button>
    </div>

    <div class="mt-3 min-h-[128px] rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5">
      {#if tripStep === 0}
        <div class="flex items-center gap-3">
          <span class="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
            <Image class="h-5 w-5" />
          </span>
          <div>
            <p class="font-[var(--font-mono)] text-xs font-semibold text-[var(--ink)]">tokyo_saved_reel.png</p>
            <p class="text-xs text-[var(--ink-muted)]">2.4 MB screenshot queued for multimodal extraction</p>
          </div>
        </div>
      {:else if tripStep === 1}
        <p class="font-[var(--font-mono)] text-[11px] font-medium text-[var(--status)]">
          POST /api/extract-landmarks • Gemini 3.7 Vision
        </p>
        <div class="mt-2.5 flex flex-wrap gap-2">
          {#each ['Senso-ji Temple', 'Akihabara District', 'Tokyo Skytree'] as poi}
            <span class="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs font-medium text-[var(--ink)]">
              {poi}
            </span>
          {/each}
        </div>
      {:else}
        <p class="font-[var(--font-mono)] text-[11px] font-medium text-[var(--accent)]">
          Haversine + K-Means + 2-Opt Route Order
        </p>
        <ol class="mt-2.5 space-y-1.5 text-xs">
          <li class="flex items-center justify-between rounded bg-[var(--bg)] px-2.5 py-1.5">
            <span class="font-medium text-[var(--ink)]">09:00 — Senso-ji Temple</span>
            <span class="font-[var(--font-mono)] text-[var(--ink-subtle)]">Start</span>
          </li>
          <li class="flex items-center justify-between rounded bg-[var(--bg)] px-2.5 py-1.5">
            <span class="font-medium text-[var(--ink)]">13:30 — Akihabara District</span>
            <span class="font-[var(--font-mono)] text-[var(--ink-subtle)]">+1.4 km</span>
          </li>
          <li class="flex items-center justify-between rounded bg-[var(--bg)] px-2.5 py-1.5">
            <span class="font-medium text-[var(--ink)]">18:00 — Tokyo Skytree</span>
            <span class="font-[var(--font-mono)] text-[var(--ink-subtle)]">+3.2 km</span>
          </li>
        </ol>
      {/if}
    </div>
  </div>
{:else}
  <div class="rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-3.5">
    <div class="flex items-center justify-between gap-2 font-[var(--font-mono)] text-xs">
      <span class="font-semibold text-[var(--ink)]">
        {project.trace.method} {project.trace.endpoint}
      </span>
      <span class="inline-flex items-center gap-1 rounded bg-[var(--status-soft)] px-2 py-0.5 font-semibold text-[var(--status)]">
        <CheckCircle2 class="h-3 w-3" />
        {project.trace.status}
      </span>
    </div>
    <p class="mt-1.5 text-xs text-[var(--ink-muted)]">
      {project.trace.guarantee} • {project.trace.latency}
    </p>
  </div>
{/if}
