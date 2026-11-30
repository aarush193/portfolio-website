<script lang="ts">
  import { cubicOut } from 'svelte/easing';
  import { fade, fly } from 'svelte/transition';
  import { achievements, education, experience } from '$lib/data/experience';
  import { scrollMotion } from '$lib/actions/scrollMotion';
  import { spotlight } from '$lib/actions/spotlight';
  import { tilt3d } from '$lib/actions/tilt';
  import {
    Activity,
    Award,
    Briefcase,
    Calendar,
    CheckCircle2,
    GraduationCap,
    MapPin,
    Sparkles
  } from '@lucide/svelte';

  let activeRoleIndex = $state(0);
  let selectedSkill = $state<string | null>(null);
  let hoveredBulletIndex = $state<number | null>(null);
  let activeEduIndex = $state(0);

  const activeRole = $derived(experience[activeRoleIndex] ?? experience[0]);

  const activeHighlightIndex = $derived.by(() => {
    if (hoveredBulletIndex !== null) return hoveredBulletIndex;
    if (selectedSkill !== null && activeRole.skillMap[selectedSkill] !== undefined) {
      return activeRole.skillMap[selectedSkill];
    }
    return null;
  });

  function selectRole(idx: number) {
    activeRoleIndex = idx;
    selectedSkill = null;
    hoveredBulletIndex = null;
  }

  function toggleSkill(tag: string) {
    selectedSkill = selectedSkill === tag ? null : tag;
  }

  // Quick milestone badges for CloudplayXP & Radixcube
  const roleMilestones: Record<
    string,
    { label: string; sub: string; bulletIdx: number }[]
  > = {
    cloudplayxp: [
      { label: '800+ Attendees', sub: 'Live Event Ops', bulletIdx: 4 },
      { label: 'Robo-Arm UI', sub: 'Multi-Event App', bulletIdx: 3 },
      { label: 'Python Automation', sub: 'Tkinter & Audio', bulletIdx: 2 }
    ],
    radixcube: [
      { label: 'Agile Git Workflows', sub: 'Sprint Delivery', bulletIdx: 3 },
      { label: 'Responsive UI', sub: 'Mobile & Desktop', bulletIdx: 1 }
    ]
  };

  const currentMilestones = $derived(roleMilestones[activeRole.id] ?? []);
</script>

<section id="experience" class="border-b border-[var(--border)] py-16 sm:py-24">
  <div class="mx-auto max-w-6xl px-4 sm:px-6">
    <!-- Top Band: Experience Header + Present/Prior Role Switcher -->
    <div class="max-w-2xl">
      <h2
        class="text-3xl font-medium tracking-tight text-[var(--ink)] sm:text-4xl"
      >
        Experience &amp; Background
      </h2>
      <p class="mt-2.5 text-base leading-[1.7] text-[var(--ink-muted)]">
        Full-stack internship work spanning AI-powered platforms, interactive 3D
        browser simulations, and Python automation tools.
      </p>
    </div>

    <div class="mt-8 grid gap-6 lg:grid-cols-12">
      <!-- Role Selector Timeline Rail (Present -> Prior) -->
      <div
        use:scrollMotion
        class="relative space-y-3 pl-5 lg:col-span-4"
        role="tablist"
        aria-label="Engineering internships"
      >
        <div
          aria-hidden="true"
          class="absolute top-5 bottom-5 left-1.5 w-px overflow-hidden bg-[var(--border)]"
        >
          <div
            class="h-full w-full origin-top bg-[var(--plus)]"
            style="transform: scaleY(var(--scroll-progress, 1));"
          ></div>
        </div>
        {#each experience as item, idx}
          {@const isSelected = activeRoleIndex === idx}
          <button
            type="button"
            role="tab"
            aria-selected={isSelected}
            use:spotlight
            onclick={() => selectRole(idx)}
            class="interactive-panel relative block w-full rounded-2xl border p-4 text-left transition-all duration-300 {isSelected
              ? 'border-[var(--plus)]/80 bg-[var(--surface)] shadow-[var(--shadow-elevated)] sm:translate-x-1'
              : 'border-[var(--border)] bg-[var(--surface)]/50 hover:border-[var(--border-strong)] hover:bg-[var(--surface)]'}"
          >
            <!-- Timeline Pin Beacon with Animated Ripple Ping on Active Role -->
            <span
              class="absolute top-6 -left-[19px] flex h-2.5 w-2.5 items-center justify-center"
              aria-hidden="true"
            >
              {#if isSelected}
                <span class="absolute inline-flex h-4 w-4 animate-ping rounded-full bg-[var(--plus)] opacity-60"></span>
              {/if}
              <span
                class="relative h-2.5 w-2.5 rounded-full border-2 border-[var(--bg)] transition-colors {isSelected
                  ? 'bg-[var(--plus)]'
                  : 'bg-[var(--border-strong)]'}"
              ></span>
            </span>

            <div class="relative z-10">
              <div class="flex items-center justify-between gap-2">
                <span
                  class="rounded-full px-2.5 py-0.5 text-xs font-semibold {item.status ===
                  'Present'
                    ? 'bg-[var(--plus-soft)] text-[var(--plus-text)]'
                    : 'border border-[var(--border)] bg-[var(--code-bg)] text-[var(--ink-muted)]'}"
                >
                  {item.status}
                </span>
                <span
                  class="font-[var(--font-mono)] text-xs text-[var(--ink-subtle)]"
                >
                  {item.duration}
                </span>
              </div>

              <h3 class="mt-2.5 text-base font-semibold text-[var(--ink)]">
                {item.company}
              </h3>
              <p class="mt-0.5 text-sm text-[var(--ink-muted)]">{item.role}</p>
            </div>
          </button>
        {/each}
      </div>

      <!-- Active Role Deliverable Inspector -->
      <article
        use:spotlight
        use:tilt3d={1.8}
        class="interactive-panel rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 p-6 backdrop-blur-sm sm:p-7 lg:col-span-8 shadow-[var(--shadow-elevated)]"
      >
        <div class="relative z-10">
          {#key activeRole.id}
            <div
              in:fly={{ y: 8, duration: 240, easing: cubicOut }}
              out:fade={{ duration: 120 }}
            >
              <div class="flex flex-wrap items-start justify-between gap-4">
                <div class="flex items-start gap-3.5">
                  <span
                    class="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--code-bg)] text-[var(--plus)]"
                  >
                    <Briefcase class="h-4 w-4" />
                  </span>
                  <div>
                    <h3 class="text-xl font-semibold text-[var(--ink)]">
                      {activeRole.role}
                    </h3>
                    <p class="text-sm font-medium text-[var(--plus-text)]">
                      {activeRole.company}
                    </p>
                  </div>
                </div>

                <div class="flex flex-wrap gap-3 text-xs text-[var(--ink-muted)]">
                  <span class="inline-flex items-center gap-1.5">
                    <Calendar class="h-3.5 w-3.5" />
                    {activeRole.duration}
                  </span>
                  <span class="inline-flex items-center gap-1.5">
                    <MapPin class="h-3.5 w-3.5" />
                    {activeRole.location}
                  </span>
                </div>
              </div>

              <p class="mt-4 text-[15px] leading-[1.7] text-[var(--ink-muted)]">
                {activeRole.summary}
              </p>

              <!-- Interactive Milestone Telemetry Chips -->
              {#if currentMilestones.length > 0}
                <div class="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-4">
                  <span class="font-[var(--font-mono)] text-[10px] text-[var(--ink-subtle)] uppercase tracking-wider">
                    Key Highlights:
                  </span>
                  {#each currentMilestones as ms}
                    {@const isMsActive = activeHighlightIndex === ms.bulletIdx}
                    <button
                      type="button"
                      onpointerenter={() => (hoveredBulletIndex = ms.bulletIdx)}
                      onpointerleave={() => {
                        if (hoveredBulletIndex === ms.bulletIdx) hoveredBulletIndex = null;
                      }}
                      onclick={() =>
                        (hoveredBulletIndex = hoveredBulletIndex === ms.bulletIdx ? null : ms.bulletIdx)}
                      class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-all {isMsActive
                        ? 'border-[var(--plus)] bg-[var(--plus-soft)] text-[var(--plus-text)] font-medium shadow-sm'
                        : 'border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'}"
                    >
                      <Sparkles class="h-3 w-3 {isMsActive ? 'text-[var(--plus)]' : 'text-[var(--ink-subtle)]'}" />
                      <span>{ms.label}</span>
                      <span class="font-[var(--font-mono)] text-[10px] opacity-75">({ms.sub})</span>
                    </button>
                  {/each}
                </div>
              {/if}

              <!-- Highlights with Magnetic Stack Illumination -->
              <ul
                class="mt-4 space-y-2 border-t border-[var(--border)] pt-4 text-[15px] leading-[1.68]"
              >
                {#each activeRole.highlights as bullet, idx}
                  {@const isHighlighted = activeHighlightIndex === idx}
                  <li
                    class="group relative flex items-start gap-2.5 rounded-lg px-2.5 py-2 transition-all duration-200 {isHighlighted
                      ? 'border-l-2 border-[var(--plus)] bg-[var(--plus-soft)]/90 text-[var(--ink)] font-medium shadow-xs'
                      : activeHighlightIndex !== null
                        ? 'text-[var(--ink-subtle)] opacity-55'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'}"
                  >
                    <span
                      class="mt-2 flex h-2 w-2 shrink-0 items-center justify-center"
                      aria-hidden="true"
                    >
                      {#if isHighlighted}
                        <span class="absolute h-3 w-3 animate-ping rounded-full bg-[var(--plus)] opacity-70"></span>
                      {/if}
                      <span
                        class="h-1.5 w-1.5 rounded-full transition-colors {isHighlighted
                          ? 'bg-[var(--plus)]'
                          : 'bg-[var(--border-strong)]'}"
                      ></span>
                    </span>
                    <span class="flex-1">{bullet}</span>
                    {#if isHighlighted}
                      <span class="shrink-0 font-[var(--font-mono)] text-[10px] font-semibold text-[var(--plus-text)]">
                        [ACTIVE]
                      </span>
                    {/if}
                  </li>
                {/each}
              </ul>

              <!-- Interactive Stack Pills with Live Crosslink -->
              <div class="mt-5 flex flex-wrap items-center gap-1.5 border-t border-[var(--border)] pt-4">
                <span class="mr-1 font-[var(--font-mono)] text-[10px] text-[var(--ink-subtle)] uppercase tracking-wider">
                  Stack Map:
                </span>
                {#each activeRole.stack as tag}
                  {@const isTagActive = selectedSkill === tag}
                  <button
                    type="button"
                    onpointerenter={() => (selectedSkill = tag)}
                    onpointerleave={() => {
                      if (selectedSkill === tag) selectedSkill = null;
                    }}
                    onclick={() => toggleSkill(tag)}
                    aria-pressed={isTagActive}
                    class="rounded-full border px-3 py-1 text-xs font-medium transition-all duration-200 {isTagActive
                      ? 'border-[var(--plus)] bg-[var(--plus)] text-white shadow-xs'
                      : 'border-[var(--border)] bg-[var(--code-bg)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)] hover:scale-[1.03]'}"
                  >
                    {tag}
                  </button>
                {/each}
              </div>
            </div>
          {/key}
        </div>
      </article>
    </div>

    <!-- Bottom Band: Balanced Education & Achievements -->
    <div
      class="mt-14 grid gap-10 border-t border-[var(--border)] pt-12 lg:grid-cols-2"
    >
      <!-- Left: Education & Credentials -->
      <div>
        <h3 class="text-xl font-semibold text-[var(--ink)]">
          Education &amp; Credentials
        </h3>
        <p class="mt-1 text-sm text-[var(--ink-muted)]">
          Select a credential to inspect details.
        </p>

        <div use:scrollMotion class="relative mt-6 space-y-3 pl-5">
          <div
            aria-hidden="true"
            class="absolute top-4 bottom-4 left-1.5 w-px overflow-hidden bg-[var(--border)]"
          >
            <div
              class="h-full w-full origin-top bg-[var(--plus)]"
              style="transform: scaleY(var(--scroll-progress, 1));"
            ></div>
          </div>
          {#each education as edu, idx}
            {@const isActive = activeEduIndex === idx}
            <button
              type="button"
              use:spotlight
              onclick={() => (activeEduIndex = idx)}
              aria-pressed={isActive}
              class="interactive-panel relative block w-full rounded-2xl border p-5 text-left transition-colors {isActive
                ? 'border-[var(--border-strong)] bg-[var(--surface)]'
                : 'border-[var(--border)] bg-[var(--surface)]/50 hover:border-[var(--border-strong)] hover:bg-[var(--surface)]'}"
            >
              <span
                class="absolute top-6 -left-[19px] h-2.5 w-2.5 rounded-full border-2 border-[var(--bg)] transition-colors {isActive
                  ? 'bg-[var(--plus)]'
                  : 'bg-[var(--border-strong)]'}"
                aria-hidden="true"
              ></span>

              <div class="relative z-10">
                <div class="flex items-start justify-between gap-3">
                  <div class="flex items-start gap-3">
                    <span
                      class="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--code-bg)] text-[var(--ink)]"
                    >
                      <GraduationCap class="h-4 w-4" />
                    </span>
                    <div>
                      <h4 class="text-base font-semibold text-[var(--ink)]">
                        {edu.degree}
                      </h4>
                      <p class="text-sm font-medium text-[var(--plus-text)]">
                        {edu.field}
                      </p>
                    </div>
                  </div>
                  <span
                    class="shrink-0 rounded-full border border-[var(--border)] bg-[var(--code-bg)] px-2.5 py-0.5 font-[var(--font-mono)] text-xs font-medium text-[var(--ink-muted)]"
                  >
                    {edu.period}
                  </span>
                </div>

                <div class="mt-3 pl-11 text-sm text-[var(--ink-muted)]">
                  <p class="font-medium text-[var(--ink)]">{edu.institution}</p>
                  {#if isActive}
                    {#if edu.university}
                      <p class="mt-0.5 text-xs text-[var(--ink-muted)]">
                        {edu.university}
                      </p>
                    {/if}
                    {#if edu.location}
                      <p
                        class="mt-1 inline-flex items-center gap-1 text-xs text-[var(--ink-subtle)]"
                      >
                        <MapPin class="h-3 w-3" />
                        {edu.location}
                      </p>
                    {/if}
                  {/if}
                </div>
              </div>
            </button>
          {/each}
        </div>
      </div>

      <!-- Right: Achievements & Leadership -->
      <div>
        <h3 class="text-xl font-semibold text-[var(--ink)]">
          Achievements &amp; Leadership
        </h3>
        <p class="mt-1 text-sm text-[var(--ink-muted)]">
          Hackathons, campus leadership, and peer mentorship.
        </p>

        <div class="mt-6 space-y-3">
          {#each achievements as item}
            <article
              use:spotlight
              class="interactive-panel rounded-2xl border border-[var(--border)] bg-[var(--surface)]/85 p-5 transition-colors hover:border-[var(--border-strong)]"
            >
              <div class="relative z-10">
                <div class="flex flex-wrap items-start justify-between gap-3">
                  <div class="flex items-start gap-3">
                    <span
                      class="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--code-bg)] text-[var(--plus)]"
                    >
                      <Award class="h-4 w-4" />
                    </span>
                    <div>
                      <h4 class="text-base font-semibold text-[var(--ink)]">
                        {item.title}
                      </h4>
                      <p class="text-sm font-medium text-[var(--plus-text)]">
                        {item.role}
                      </p>
                    </div>
                  </div>
                  <span
                    class="rounded-full border border-[var(--border)] bg-[var(--code-bg)] px-2.5 py-0.5 font-[var(--font-mono)] text-xs font-medium text-[var(--ink-muted)]"
                  >
                    {item.metric}
                  </span>
                </div>

                <p
                  class="mt-3 pl-11 text-sm leading-[1.68] text-[var(--ink-muted)]"
                >
                  {item.detail}
                </p>
              </div>
            </article>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>
