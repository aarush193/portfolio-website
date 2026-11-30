<script lang="ts">
  import type { ProjectItem } from '$lib/data/projects';

  let { project }: { project: ProjectItem } = $props();
</script>

<div class="relative h-full w-full overflow-hidden bg-[var(--bg)] p-3.5 text-xs select-none sm:p-4">
  {#if project.simulatorType === 'tripplanner'}
    <!-- TripPlanner AI UI Miniature -->
    <div class="grid h-full grid-cols-12 gap-2.5">
      <div class="col-span-7 flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
        <div class="flex items-center justify-between gap-2">
          <span class="font-[var(--font-display)] text-xs font-semibold text-[var(--ink)]">Tokyo · Day 01</span>
          <span class="rounded bg-[var(--plus-soft)] px-1.5 py-0.5 font-[var(--font-mono)] text-[10px] font-semibold text-[var(--plus-text)]">
            GEMINI VISION
          </span>
        </div>

        <div class="my-2 space-y-1.5">
          <div class="flex items-center gap-2">
            <span class="h-2 w-2 shrink-0 rounded-full bg-[var(--plus)]"></span>
            <div class="flex flex-1 items-center justify-between rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-1 text-[11px]">
              <span class="truncate font-medium text-[var(--ink)]">09:00 Senso-ji Temple</span>
              <span class="font-[var(--font-mono)] text-[10px] text-[var(--ink-subtle)]">Start</span>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ink-muted)]"></span>
            <div class="flex flex-1 items-center justify-between rounded-md border border-[var(--border)] px-2 py-1 text-[11px]">
              <span class="truncate text-[var(--ink-muted)]">11:15 Ueno Park</span>
              <span class="font-[var(--font-mono)] text-[10px] text-[var(--ink-subtle)]">+1.8 km</span>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ink-muted)]"></span>
            <div class="flex flex-1 items-center justify-between rounded-md border border-[var(--border)] px-2 py-1 text-[11px]">
              <span class="truncate text-[var(--ink-muted)]">18:00 Tokyo Skytree</span>
              <span class="font-[var(--font-mono)] text-[10px] text-[var(--ink-subtle)]">+3.2 km</span>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between font-[var(--font-mono)] text-[10px] text-[var(--ink-subtle)]">
          <span>2-Opt Haversine</span>
          <span class="text-[var(--status)]">36 Tests Pass</span>
        </div>
      </div>

      <div class="col-span-5 flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-3">
        <div class="flex items-center justify-between font-[var(--font-mono)] text-[10px] text-[var(--ink-subtle)]">
          <span>ROUTE MAP</span>
          <span class="text-[var(--plus-text)]">OPT</span>
        </div>
        <svg viewBox="0 0 120 90" class="my-1 h-24 w-full" aria-hidden="true">
          <path
            d="M16,66 C36,62 42,26 64,30 C84,34 94,16 106,22"
            fill="none"
            stroke="var(--plus)"
            stroke-width="2"
            stroke-dasharray="4 3"
          />
          <circle cx="16" cy="66" r="4.5" fill="var(--plus)" />
          <circle cx="64" cy="30" r="3.5" fill="var(--ink)" />
          <circle cx="106" cy="22" r="4.5" fill="var(--plus)" />
        </svg>
        <div class="flex items-center justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-[var(--font-mono)] text-[10px]">
          <span class="text-[var(--ink-muted)]">Total</span>
          <span class="font-semibold text-[var(--plus-text)]">6.4 km</span>
        </div>
      </div>
    </div>
  {:else if project.simulatorType === 'skillswap'}
    <!-- SkillSwap Atomic Ledger UI Miniature -->
    <div class="flex h-full flex-col justify-between gap-2.5">
      <div class="grid flex-1 grid-cols-11 items-stretch gap-2">
        <div class="col-span-5 flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
          <span class="font-[var(--font-mono)] text-[10px] text-[var(--ink-subtle)]">OFFERING</span>
          <div>
            <div class="font-[var(--font-display)] text-xs font-semibold text-[var(--ink)] sm:text-sm">
              Next.js Architecture
            </div>
            <p class="mt-0.5 text-[11px] text-[var(--ink-muted)]">SSR &amp; hydration audit</p>
          </div>
          <span class="w-fit rounded bg-[var(--plus-soft)] px-2 py-0.5 font-[var(--font-mono)] text-[10px] font-semibold text-[var(--plus-text)]">
            2.0 CREDITS
          </span>
        </div>

        <div class="col-span-1 flex items-center justify-center font-[var(--font-mono)] text-sm font-bold text-[var(--plus-text)]">
          ⇄
        </div>

        <div class="col-span-5 flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
          <span class="font-[var(--font-mono)] text-[10px] text-[var(--ink-subtle)]">REQUESTING</span>
          <div>
            <div class="font-[var(--font-display)] text-xs font-semibold text-[var(--ink)] sm:text-sm">
              PostgreSQL RLS
            </div>
            <p class="mt-0.5 text-[11px] text-[var(--ink-muted)]">Query plan tuning</p>
          </div>
          <span class="w-fit rounded border border-[var(--border-strong)] bg-[var(--status-soft)] px-2 py-0.5 font-[var(--font-mono)] text-[10px] font-semibold text-[var(--status)]">
            ESCROW LOCKED
          </span>
        </div>
      </div>

      <div class="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-2 font-[var(--font-mono)] text-[10px]">
        <span class="truncate text-[var(--ink-muted)]">RPC execute_exchange(session_id)</span>
        <span class="shrink-0 font-semibold text-[var(--plus-text)]">COMMIT · ACID</span>
      </div>
    </div>
  {:else if project.simulatorType === 'express'}
    <!-- Express Gym Platform UI Miniature -->
    <div class="flex h-full flex-col justify-between gap-2.5">
      <div class="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5">
        <div>
          <div class="font-[var(--font-display)] text-xs font-bold tracking-wide text-[var(--ink)] sm:text-sm">
            EXPRESS GYM
          </div>
          <div class="text-[11px] text-[var(--ink-muted)]">Strength · HIIT · Personal Coaching</div>
        </div>
        <span class="rounded-full bg-[var(--plus)] px-3 py-1 text-[10px] font-semibold text-white">
          Membership
        </span>
      </div>

      <div class="grid flex-1 grid-cols-3 gap-2">
        <div class="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2.5">
          <span class="font-[var(--font-mono)] text-[10px] text-[var(--ink-subtle)]">06:00 AM</span>
          <div>
            <div class="text-xs font-semibold text-[var(--ink)]">Hypertrophy</div>
            <div class="text-[10px] text-[var(--ink-muted)]">Coach R. Verma</div>
          </div>
        </div>
        <div class="flex flex-col justify-between rounded-xl border border-[var(--plus)] bg-[var(--surface-elevated)] p-2.5">
          <span class="font-[var(--font-mono)] text-[10px] font-semibold text-[var(--plus-text)]">05:30 PM</span>
          <div>
            <div class="text-xs font-semibold text-[var(--ink)]">MetCon Pro</div>
            <div class="text-[10px] text-[var(--ink-muted)]">14 / 16 spots</div>
          </div>
        </div>
        <div class="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2.5">
          <span class="font-[var(--font-mono)] text-[10px] text-[var(--ink-subtle)]">07:30 PM</span>
          <div>
            <div class="text-xs font-semibold text-[var(--ink)]">Mobility</div>
            <div class="text-[10px] text-[var(--ink-muted)]">Recovery Lab</div>
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between font-[var(--font-mono)] text-[10px] text-[var(--ink-subtle)]">
        <span>Express Router · /services · /contact</span>
        <span class="text-[var(--status)]">200 OK</span>
      </div>
    </div>
  {:else if project.simulatorType === 'todo'}
    <!-- Todo List App UI Miniature -->
    <div class="flex h-full flex-col justify-between gap-2.5">
      <div class="flex items-center justify-between">
        <span class="font-[var(--font-display)] text-xs font-semibold text-[var(--ink)] sm:text-sm">Today's Queue</span>
        <span class="rounded bg-[var(--plus-soft)] px-2 py-0.5 font-[var(--font-mono)] text-[10px] font-semibold text-[var(--plus-text)]">
          2 / 3 DONE
        </span>
      </div>

      <div class="space-y-2">
        <div class="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2">
          <div class="flex items-center gap-2.5">
            <span class="flex h-4 w-4 items-center justify-center rounded bg-[var(--plus)] text-[10px] font-bold text-white">
              ✓
            </span>
            <span class="text-xs text-[var(--ink-muted)] line-through opacity-70">Serialize nested subtasks</span>
          </div>
          <span class="font-[var(--font-mono)] text-[10px] text-[var(--ink-subtle)]">LOW</span>
        </div>

        <div class="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2">
          <div class="flex items-center gap-2.5">
            <span class="flex h-4 w-4 items-center justify-center rounded bg-[var(--plus)] text-[10px] font-bold text-white">
              ✓
            </span>
            <span class="text-xs text-[var(--ink-muted)] line-through opacity-70">Wire live search filter</span>
          </div>
          <span class="font-[var(--font-mono)] text-[10px] text-[var(--ink-subtle)]">MED</span>
        </div>

        <div class="flex items-center justify-between rounded-lg border border-[var(--plus)] bg-[var(--surface-elevated)] px-3 py-2">
          <div class="flex items-center gap-2.5">
            <span class="h-4 w-4 rounded border border-[var(--plus)]"></span>
            <span class="text-xs font-medium text-[var(--ink)]">Deploy updated portfolio build</span>
          </div>
          <span class="rounded bg-[var(--plus-soft)] px-1.5 py-0.5 font-[var(--font-mono)] text-[10px] text-[var(--plus-text)]">
            1/2 SUB
          </span>
        </div>
      </div>

      <div class="flex items-center justify-between font-[var(--font-mono)] text-[10px] text-[var(--ink-subtle)]">
        <span>localStorage.tasks synced</span>
        <span>0 dependencies</span>
      </div>
    </div>
  {:else}
    <!-- Notes App UI Miniature -->
    <div class="flex h-full flex-col justify-between gap-2.5">
      <div class="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5">
        <span class="text-xs text-[var(--ink-subtle)]">Search notes by title or keyword...</span>
        <kbd class="rounded border border-[var(--border)] bg-[var(--code-bg)] px-1.5 py-0.5 font-[var(--font-mono)] text-[10px] text-[var(--plus-text)]">
          ⌘K
        </kbd>
      </div>

      <div class="grid flex-1 grid-cols-2 gap-2.5">
        <div class="flex flex-col justify-between rounded-xl border border-[var(--plus)] bg-[var(--surface)] p-3">
          <div>
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold text-[var(--ink)]">API Rate Limits</span>
              <span class="h-1.5 w-1.5 rounded-full bg-[var(--plus)]"></span>
            </div>
            <p class="mt-1.5 text-[11px] leading-snug text-[var(--ink-muted)]">
              Token bucket middleware for Express routes with sliding window counters.
            </p>
          </div>
          <span class="font-[var(--font-mono)] text-[10px] text-[var(--plus-text)]">#backend</span>
        </div>

        <div class="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-3">
          <div>
            <div class="text-xs font-semibold text-[var(--ink)]">React Hook Notes</div>
            <p class="mt-1.5 text-[11px] leading-snug text-[var(--ink-muted)]">
              Compute derived filter lists on render instead of mirroring state arrays.
            </p>
          </div>
          <span class="font-[var(--font-mono)] text-[10px] text-[var(--ink-subtle)]">#hooks</span>
        </div>
      </div>

      <div class="flex items-center justify-between font-[var(--font-mono)] text-[10px] text-[var(--ink-subtle)]">
        <span>useLocalStorage("notes")</span>
        <span class="text-[var(--status)]">HYDRATED</span>
      </div>
    </div>
  {/if}
</div>
