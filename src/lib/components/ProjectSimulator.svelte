<script lang="ts">
  import type { ProjectItem } from '$lib/data/projects';
  import { CheckCircle2, Image, Play, RotateCcw, ShieldCheck } from '@lucide/svelte';

  let { project }: { project: ProjectItem } = $props();

  // TripPlanner AI Simulator State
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

  // SkillSwap Escrow Simulator State
  let learnerBalance = $state(10.0);
  let mentorBalance = $state(4.0);
  let escrowAmount = $state(0.0);
  let swapState = $state<'idle' | 'escrow' | 'settled'>('idle');
  let swapLogs = $state<string[]>([
    'Session #402 verified by Learner & Mentor',
    'Ready to lock 2.0 Time Credits in escrow'
  ]);
  let swapTimer: ReturnType<typeof setTimeout> | null = null;

  function triggerEscrowSettlement() {
    if (learnerBalance < 2.0 || swapState === 'escrow') return;
    if (swapTimer) clearTimeout(swapTimer);

    swapState = 'escrow';
    escrowAmount = 2.0;
    learnerBalance = +(learnerBalance - 2.0).toFixed(1);
    swapLogs = [
      '1. Escrow Lock: 2.0 hrs reserved from Learner',
      '2. Awaiting PostgreSQL RPC confirmation...'
    ];

    swapTimer = setTimeout(() => {
      escrowAmount = 0.0;
      mentorBalance = +(mentorBalance + 2.0).toFixed(1);
      swapState = 'settled';
      swapLogs = [
        '1. Escrow Lock: 2.0 hrs verified',
        '2. Dual Confirmation: Signature OK',
        '3. RPC execute_exchange() committed (64ms)'
      ];
    }, 900);
  }

  function resetSkillSwap() {
    if (swapTimer) clearTimeout(swapTimer);
    learnerBalance = 10.0;
    mentorBalance = 4.0;
    escrowAmount = 0.0;
    swapState = 'idle';
    swapLogs = [
      'Session #402 verified by Learner & Mentor',
      'Ready to lock 2.0 Time Credits in escrow'
    ];
  }

  $effect(() => {
    return () => {
      clearTripTimers();
      if (swapTimer) clearTimeout(swapTimer);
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
{:else if project.simulatorType === 'skillswap'}
  <div class="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
      <div class="flex items-center gap-2 text-xs font-semibold text-[var(--ink)]">
        <ShieldCheck class="h-4 w-4 text-[var(--status)]" />
        Time-Bank Escrow Sandbox
      </div>

      <div class="flex items-center gap-2">
        <button
          type="button"
          onclick={triggerEscrowSettlement}
          disabled={learnerBalance < 2 || swapState === 'escrow'}
          class="rounded-md bg-[var(--accent)] px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-50"
        >
          {swapState === 'escrow' ? 'Locking...' : 'Settle 2.0 Credits'}
        </button>
        <button
          type="button"
          onclick={resetSkillSwap}
          class="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
          aria-label="Reset ledger simulation"
          title="Reset balances"
        >
          <RotateCcw class="h-3.5 w-3.5" />
        </button>
      </div>
    </div>

    <div class="mt-3 grid grid-cols-3 gap-2">
      <div class="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5">
        <p class="text-[11px] text-[var(--ink-subtle)]">Learner</p>
        <p class="font-[var(--font-mono)] text-sm font-bold text-[var(--ink)]">{learnerBalance.toFixed(1)}h</p>
      </div>
      <div class="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5">
        <p class="text-[11px] text-[var(--ink-subtle)]">Escrow</p>
        <p class="font-[var(--font-mono)] text-sm font-bold text-[var(--accent)]">{escrowAmount.toFixed(1)}h</p>
      </div>
      <div class="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5">
        <p class="text-[11px] text-[var(--ink-subtle)]">Mentor</p>
        <p class="font-[var(--font-mono)] text-sm font-bold text-[var(--status)]">{mentorBalance.toFixed(1)}h</p>
      </div>
    </div>

    <div class="mt-2.5 rounded-lg border border-[var(--border)] bg-[var(--code-bg)] p-2.5 font-[var(--font-mono)] text-[11px] text-[var(--ink-muted)]">
      {#each swapLogs as log}
        <p class="leading-relaxed">{log}</p>
      {/each}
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
