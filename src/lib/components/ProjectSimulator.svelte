<script lang="ts">
  import type { ProjectItem } from "$lib/data/projects";
  import {
    AlertTriangle,
    CheckCircle2,
    Image,
    Play,
    RotateCcw,
    ShieldCheck,
    Sparkles,
  } from "@lucide/svelte";

  let { project }: { project: ProjectItem } = $props();

  // TripPlanner AI Simulator State
  let tripStep = $state(2);
  let tripRunning = $state(false);
  let tripOptimized = $state(true);
  let selectedStop = $state(0);
  let tripTimers: ReturnType<typeof setTimeout>[] = [];

  const stops = [
    { name: "Senso-ji Temple", time: "09:00", dist: "Start", x: 240, y: 36 },
    { name: "Ueno Park", time: "11:15", dist: "+1.8 km", x: 148, y: 28 },
    {
      name: "Akihabara District",
      time: "13:30",
      dist: "+1.4 km",
      x: 196,
      y: 78,
    },
    { name: "Tokyo Skytree", time: "18:00", dist: "+3.2 km", x: 298, y: 66 },
  ];

  const naiveIndices = [0, 2, 1, 3];
  const optIndices = [1, 0, 3, 2];

  const activePath = $derived(
    (tripOptimized ? optIndices : naiveIndices)
      .map((i) => `${stops[i].x},${stops[i].y}`)
      .join(" "),
  );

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
      }, 900),
      setTimeout(() => {
        tripStep = 2;
        tripOptimized = true;
        tripRunning = false;
      }, 1900),
    );
  }

  // SkillSwap Escrow Simulator State
  let learnerBalance = $state(10.0);
  let mentorBalance = $state(4.0);
  let escrowAmount = $state(0.0);
  let swapState = $state<"idle" | "escrow" | "settled" | "blocked">("idle");
  let swapLogs = $state<string[]>([
    "Session #402 verified by Learner & Mentor",
    "Ready to lock 2.0 Time Credits in escrow",
  ]);
  let swapTimer: ReturnType<typeof setTimeout> | null = null;

  function triggerEscrowSettlement() {
    if (swapState === "escrow") return;
    if (learnerBalance < 2.0) {
      swapState = "blocked";
      swapLogs = [
        "BLOCKED: 409 CHECK (balance >= 0)",
        "Available balance < 2.0h; overdraft prevented",
      ];
      return;
    }
    if (swapTimer) clearTimeout(swapTimer);

    swapState = "escrow";
    escrowAmount = 2.0;
    learnerBalance = +(learnerBalance - 2.0).toFixed(1);
    swapLogs = [
      "1. Escrow Lock: 2.0 hrs reserved from Learner",
      "2. Awaiting PostgreSQL RPC confirmation...",
    ];

    swapTimer = setTimeout(() => {
      escrowAmount = 0.0;
      mentorBalance = +(mentorBalance + 2.0).toFixed(1);
      swapState = "settled";
      swapLogs = [
        "1. Escrow Lock: 2.0 hrs verified",
        "2. Dual Confirmation: Signature OK",
        "3. RPC execute_exchange() committed (64ms)",
      ];
    }, 850);
  }

  function testOverdraftGuard() {
    if (swapTimer) clearTimeout(swapTimer);
    escrowAmount = 0.0;
    swapState = "blocked";
    swapLogs = [
      "Attempted lock: 12.0h > available " + learnerBalance.toFixed(1) + "h",
      "ROLLBACK: PostgreSQL CHECK (balance >= 0) blocked overdraft",
    ];
  }

  function resetSkillSwap() {
    if (swapTimer) clearTimeout(swapTimer);
    learnerBalance = 10.0;
    mentorBalance = 4.0;
    escrowAmount = 0.0;
    swapState = "idle";
    swapLogs = [
      "Session #402 verified by Learner & Mentor",
      "Ready to lock 2.0 Time Credits in escrow",
    ];
  }

  $effect(() => {
    return () => {
      clearTripTimers();
      if (swapTimer) clearTimeout(swapTimer);
    };
  });
</script>

{#if project.simulatorType === "tripplanner"}
  <div
    class="mono-grid rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4"
  >
    <div
      class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3"
    >
      <div
        class="flex flex-wrap gap-1"
        role="tablist"
        aria-label="TripPlanner pipeline steps"
      >
        {#each ["1. Intake", "2. Vision Scan", "3. 2-Opt Route"] as label, idx}
          <button
            type="button"
            role="tab"
            aria-selected={tripStep === idx}
            onclick={() => {
              clearTripTimers();
              tripRunning = false;
              tripStep = idx;
            }}
            class="rounded-full px-3 py-1 text-xs font-medium transition-colors {tripStep ===
            idx
              ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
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
        class="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)] disabled:opacity-60"
      >
        <Play class="h-3 w-3 text-[var(--plus)]" />
        {tripRunning ? "Running..." : "Run Pipeline"}
      </button>
    </div>

    <div
      class="mt-3 min-h-[162px] rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5"
    >
      {#if tripStep === 0}
        <div class="flex items-center gap-3 pt-2">
          <span
            class="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--plus-soft)] text-[var(--plus)]"
          >
            <Image class="h-5 w-5" />
          </span>
          <div>
            <p
              class="font-[var(--font-mono)] text-xs font-semibold text-[var(--ink)]"
            >
              tokyo_saved_reel.png
            </p>
            <p class="text-xs text-[var(--ink-muted)]">
              2.4 MB screenshot queued for multimodal landmark extraction
            </p>
          </div>
        </div>
      {:else if tripStep === 1}
        <p class="font-[var(--font-mono)] text-xs font-medium text-[var(--plus-text)]">
          POST /api/extract-landmarks · Gemini 3.7 Vision
        </p>
        <div class="mt-3 flex flex-wrap gap-2">
          {#each stops as stop, idx}
            <button
              type="button"
              onclick={() => (selectedStop = idx)}
              class="rounded-full border px-3 py-1 text-xs font-medium transition-colors {selectedStop ===
              idx
                ? 'border-[var(--plus)] bg-[var(--plus-soft)] text-[var(--ink)]'
                : 'border-[var(--border)] bg-[var(--code-bg)] text-[var(--ink-muted)] hover:text-[var(--ink)]'}"
            >
              {stop.name}
            </button>
          {/each}
        </div>
        <p class="mt-3 font-[var(--font-mono)] text-xs text-[var(--ink-muted)]">
          Selected POI: {stops[selectedStop].name} ({stops[selectedStop].time} target slot)
        </p>
      {:else}
        <div class="flex items-center justify-between gap-2">
          <p class="font-[var(--font-mono)] text-xs font-medium text-[var(--plus-text)]">
            {tripOptimized ? '2-Opt Optimized (6.4 km)' : 'Unoptimized Zig-Zag (11.2 km)'}
          </p>
          <button
            type="button"
            onclick={() => (tripOptimized = !tripOptimized)}
            class="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--code-bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--plus)]"
          >
            <Sparkles class="h-3 w-3 text-[var(--plus)]" />
            {tripOptimized ? "Show Zig-Zag" : "Apply 2-Opt"}
          </button>
        </div>

        <svg
          viewBox="0 0 340 105"
          class="mt-2 h-24 w-full"
          role="img"
          aria-label="2-Opt route path"
        >
          <polyline
            points={activePath}
            fill="none"
            stroke={tripOptimized ? "var(--plus)" : "var(--ink-subtle)"}
            stroke-width="2"
            stroke-dasharray={tripOptimized ? "none" : "5 4"}
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          {#each stops as stop, idx}
            <g
              class="cursor-pointer"
              role="button"
              tabindex="0"
              aria-label={`Select ${stop.name}`}
              onclick={() => (selectedStop = idx)}
              onkeydown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  selectedStop = idx;
                }
              }}
            >
              <circle
                cx={stop.x}
                cy={stop.y}
                r={selectedStop === idx ? 7 : 5}
                fill="var(--surface)"
                stroke={selectedStop === idx ? "var(--plus)" : "var(--ink)"}
                stroke-width="2"
              />
              <text
                x={stop.x}
                y={stop.y + 18}
                text-anchor="middle"
                fill={selectedStop === idx ? "var(--ink)" : "var(--ink-muted)"}
                class="font-[var(--font-sans)] text-[9.5px] font-medium"
              >
                {stop.name.split(" ")[0]}
              </text>
            </g>
          {/each}
        </svg>
      {/if}
    </div>
  </div>
{:else if project.simulatorType === "skillswap"}
  <div
    class="mono-grid rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4"
  >
    <div
      class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3"
    >
      <div
        class="flex items-center gap-2 text-xs font-semibold text-[var(--ink)]"
      >
        <ShieldCheck class="h-4 w-4 text-[var(--plus)]" />
        Time-Bank Escrow Sandbox
      </div>

      <div class="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onclick={triggerEscrowSettlement}
          disabled={swapState === "escrow"}
          class="rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-50"
        >
          {swapState === "escrow" ? "Locking..." : "Settle 2.0h"}
        </button>
        <button
          type="button"
          onclick={testOverdraftGuard}
          class="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--danger)] hover:bg-[var(--danger-soft)]"
        >
          <AlertTriangle class="h-3 w-3" />
          Overdraft
        </button>
        <button
          type="button"
          onclick={resetSkillSwap}
          class="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
          aria-label="Reset ledger simulation"
          title="Reset balances"
        >
          <RotateCcw class="h-3.5 w-3.5" />
        </button>
      </div>
    </div>

    <div class="mt-3 grid grid-cols-3 gap-2">
      <div
        class="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5"
      >
        <p class="text-xs text-[var(--ink-subtle)]">Learner</p>
        <p class="font-[var(--font-mono)] text-sm font-bold text-[var(--ink)]">
          {learnerBalance.toFixed(1)}h
        </p>
      </div>
      <div
        class="rounded-lg border p-2.5 transition-colors {swapState === 'escrow'
          ? 'border-[var(--plus)] bg-[var(--plus-soft)]'
          : swapState === 'blocked'
            ? 'border-[var(--danger)] bg-[var(--danger-soft)]'
            : 'border-[var(--border)] bg-[var(--surface)]'}"
      >
        <p class="text-xs text-[var(--ink-subtle)]">Escrow</p>
        <p class="font-[var(--font-mono)] text-sm font-bold text-[var(--plus-text)]">
          {escrowAmount.toFixed(1)}h
        </p>
      </div>
      <div
        class="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5"
      >
        <p class="text-xs text-[var(--ink-subtle)]">Mentor</p>
        <p
          class="font-[var(--font-mono)] text-sm font-bold text-[var(--status)]"
        >
          {mentorBalance.toFixed(1)}h
        </p>
      </div>
    </div>

    <div
      class="mt-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 font-[var(--font-mono)] text-xs text-[var(--ink-muted)]"
    >
      {#each swapLogs as log}
        <p class="leading-relaxed">{log}</p>
      {/each}
    </div>
  </div>
{:else}
  <div
    class="rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-3.5"
  >
    <div
      class="flex items-center justify-between gap-2 font-[var(--font-mono)] text-xs"
    >
      <span class="font-semibold text-[var(--ink)]">
        {project.trace.method}
        {project.trace.endpoint}
      </span>
      <span class="inline-flex items-center gap-1 rounded-full bg-[var(--plus-soft)] px-2.5 py-0.5 font-semibold text-[var(--plus-text)]">
        <CheckCircle2 class="h-3 w-3" />
        {project.trace.status}
      </span>
    </div>
    <p class="mt-1.5 text-xs text-[var(--ink-muted)]">
      {project.trace.guarantee} · {project.trace.latency}
    </p>
  </div>
{/if}
