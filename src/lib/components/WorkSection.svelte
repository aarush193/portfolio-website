<script lang="ts">
  import { cubicOut } from 'svelte/easing';
  import { fade, fly } from 'svelte/transition';
  import { projects, type ProjectCategory } from '$lib/data/projects';
  import { scrollMotion } from '$lib/actions/scrollMotion';
  import { getSpotlightPointer, spotlight } from '$lib/actions/spotlight';
  import { tilt3d } from '$lib/actions/tilt';
  import ProjectMiniature from '$lib/components/ProjectMiniature.svelte';
  import SocialIcon from '$lib/components/SocialIcon.svelte';
  import { ArrowUpRight, ExternalLink } from '@lucide/svelte';

  let activeFilter = $state<ProjectCategory>('all');
  let selectedSlug = $state<string | null>(null);
  let listEl = $state<HTMLElement | null>(null);

  const categories: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'ai', label: 'AI' },
    { id: 'fullstack', label: 'Full-Stack' },
    { id: 'frontend', label: 'Frontend' }
  ];

  const filteredProjects = $derived(
    activeFilter === 'all' ? projects : projects.filter((p) => p.category === activeFilter)
  );

  const activeProject = $derived(
    filteredProjects.find((p) => p.slug === selectedSlug) ?? filteredProjects[0] ?? null
  );

  const activeIndex = $derived(
    activeProject ? filteredProjects.findIndex((p) => p.slug === activeProject.slug) : -1
  );

  function formatNum(value: number) {
    return String(Math.max(0, value)).padStart(2, '0');
  }

  // On scroll, prefer whichever row sits under a fine pointer; otherwise track viewport center.
  $effect(() => {
    const container = listEl;
    const count = filteredProjects.length;
    if (!container || count === 0 || typeof window === 'undefined') return;

    let rafId = 0;

    const syncFromScroll = () => {
      rafId = 0;
      const items = container.querySelectorAll<HTMLElement>('[data-project-slug]');
      if (!items.length) return;

      const ptr = getSpotlightPointer();
      if (ptr.active) {
        for (const el of items) {
          const rect = el.getBoundingClientRect();
          if (
            ptr.x >= rect.left &&
            ptr.x <= rect.right &&
            ptr.y >= rect.top &&
            ptr.y <= rect.bottom
          ) {
            const underCursor = el.dataset.projectSlug;
            if (underCursor && underCursor !== selectedSlug) {
              selectedSlug = underCursor;
            }
            return;
          }
        }
      }

      const focalY = window.innerHeight * 0.44;
      let closestSlug = filteredProjects[0].slug;
      let minDist = Infinity;

      for (const el of items) {
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height * 0.5;
        const dist = Math.abs(center - focalY);
        if (dist < minDist) {
          minDist = dist;
          closestSlug = el.dataset.projectSlug ?? closestSlug;
        }
      }

      if (closestSlug !== selectedSlug) {
        selectedSlug = closestSlug;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(syncFromScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  });
</script>

<section id="work" class="overflow-x-clip border-b border-[var(--border)] py-16 sm:py-24">
  <div class="mx-auto max-w-6xl px-4 sm:px-6">
    <div class="grid gap-10 lg:grid-cols-12 lg:items-start">
      <!-- Left Sticky Column: Work Heading, Filters & Live Miniature Preview Stage -->
      <div class="lg:sticky lg:top-24 lg:col-span-5">
        <div class="flex items-baseline justify-between gap-4">
          <h2 class="text-3xl font-medium tracking-tight text-[var(--ink)] sm:text-4xl">Work</h2>
          {#if activeProject}
            <span class="font-[var(--font-mono)] text-xs font-medium text-[var(--plus-text)]">
              {formatNum(activeIndex + 1)} / {formatNum(filteredProjects.length)}
            </span>
          {/if}
        </div>

        <p class="mt-2 max-w-[44ch] text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
          Full-stack builds and frontend interfaces. Hover or scroll through a project to preview it.
        </p>

        <!-- Category Filter Pills -->
        <div
          class="mt-5 inline-flex flex-wrap gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1"
          role="tablist"
          aria-label="Filter work by category"
        >
          {#each categories as cat}
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === cat.id}
              onclick={() => {
                activeFilter = cat.id;
                selectedSlug = null;
              }}
              class="rounded-full px-3 py-1 text-xs font-medium transition-colors {activeFilter === cat.id
                ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'}"
            >
              {cat.label}
            </button>
          {/each}
        </div>

        <!-- Sticky Framed Browser Preview Stage (Desktop) -->
        {#if activeProject}
          <div
            use:tilt3d={2.0}
            use:spotlight
            class="interactive-panel mt-6 hidden overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)]/95 shadow-[var(--shadow-elevated)] backdrop-blur-md lg:block"
          >
            <!-- Browser Window Chrome -->
            <div class="relative z-10 flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2.5">
              <div class="flex items-center gap-1.5" aria-hidden="true">
                <span class="h-2.5 w-2.5 rounded-full bg-[var(--plus)]"></span>
                <span class="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]"></span>
                <span class="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]"></span>
              </div>

              <a
                href={activeProject.demo}
                target="_blank"
                rel="noopener noreferrer"
                class="max-w-[210px] truncate font-[var(--font-mono)] text-[11px] text-[var(--ink-subtle)] transition-colors hover:text-[var(--ink)]"
              >
                {activeProject.domain}
              </a>

              <span class="rounded bg-[var(--plus-soft)] px-2 py-0.5 font-[var(--font-mono)] text-[10px] font-semibold text-[var(--plus-text)]">
                PREVIEW
              </span>
            </div>

            <!-- Seamless Overlapping UI Miniature Viewport -->
            <div class="relative z-10 grid h-[250px] overflow-hidden xl:h-[268px]">
              {#key activeProject.slug}
                <div
                  class="col-start-1 row-start-1 h-full w-full"
                  in:fly={{ y: 12, duration: 280, easing: cubicOut }}
                  out:fade={{ duration: 150 }}
                >
                  <ProjectMiniature project={activeProject} />
                </div>
              {/key}
            </div>

            <!-- Footer Stage Bar -->
            <div class="relative z-10 flex items-center justify-between gap-3 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3">
              <div class="min-w-0">
                <div class="truncate text-sm font-semibold text-[var(--ink)]">{activeProject.title}</div>
                <div class="truncate font-[var(--font-mono)] text-[11px] text-[var(--ink-subtle)]">
                  {activeProject.tech.slice(0, 3).join(' · ')}
                </div>
              </div>

              <div class="flex shrink-0 items-center gap-2">
                <a
                  href={`/projects/${activeProject.slug}`}
                  class="inline-flex h-8 items-center gap-1 rounded-full border border-[var(--border-strong)] px-3 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                >
                  Details
                  <ArrowUpRight class="h-3.5 w-3.5" />
                </a>
                <a
                  href={activeProject.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex h-8 items-center gap-1 rounded-full bg-[var(--accent)] px-3 text-xs font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Live
                  <ExternalLink class="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        {/if}
      </div>

      <!-- Right Column: Line-by-Line Hovering Projects -->
      <div bind:this={listEl} class="space-y-4 lg:col-span-7">
        {#each filteredProjects as project, idx (project.slug)}
          {@const isActive = activeProject?.slug === project.slug}
          <div use:scrollMotion data-project-slug={project.slug} class="scroll-card">
            <article
              use:spotlight
              onpointerenter={(e) => {
                if (e.pointerType !== 'touch') selectedSlug = project.slug;
              }}
              onfocusin={() => (selectedSlug = project.slug)}
              class="interactive-panel work-row rounded-2xl border p-5 backdrop-blur-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-6 {isActive
                ? 'border-[var(--plus)]/70 bg-[var(--surface)] shadow-[var(--shadow-elevated)] lg:-translate-x-1.5'
                : 'border-[var(--border)] bg-[var(--surface)]/55 hover:border-[var(--border-strong)] hover:bg-[var(--surface)] lg:hover:-translate-x-1'}"
            >
              <div class="relative z-10">
                <!-- Line 1: Index + Title + Year + Arrow -->
                <div class="flex items-start justify-between gap-4">
                  <div class="flex min-w-0 items-baseline gap-3.5">
                    <span
                      class="font-[var(--font-mono)] text-xs font-medium transition-colors {isActive
                        ? 'text-[var(--plus-text)]'
                        : 'text-[var(--ink-subtle)]'}"
                    >
                      {formatNum(idx + 1)}
                    </span>
                    <div class="min-w-0">
                      <h3 class="text-xl font-semibold tracking-tight text-[var(--ink)] sm:text-2xl">
                        <a
                          href={`/projects/${project.slug}`}
                          class="transition-colors hover:text-[var(--plus-text)]"
                        >
                          {project.title}
                        </a>
                      </h3>
                      <p class="mt-1 text-sm text-[var(--ink-muted)]">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  <div class="flex shrink-0 items-center gap-2.5 pt-1">
                    <span class="font-[var(--font-mono)] text-xs text-[var(--ink-subtle)]">{project.year}</span>
                    <span
                      class="inline-flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300 {isActive
                        ? 'translate-x-0.5 -translate-y-0.5 border-[var(--plus)]/50 bg-[var(--plus-soft)] text-[var(--plus-text)]'
                        : 'border-[var(--border)] text-[var(--ink-subtle)]'}"
                      aria-hidden="true"
                    >
                      <ArrowUpRight class="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>

                <!-- Stack Tags + Action Links Row -->
                <div class="mt-4 flex flex-wrap items-center justify-between gap-3 pl-7">
                  <div class="flex flex-wrap gap-1.5">
                    {#each project.tech.slice(0, 4) as item}
                      <span class="rounded-full border border-[var(--border)] bg-[var(--code-bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--ink-muted)]">
                        {item}
                      </span>
                    {/each}
                  </div>

                  <div class="flex flex-wrap items-center gap-3 text-xs font-semibold">
                    <a
                      href={`/projects/${project.slug}`}
                      class="inline-flex items-center gap-1 text-[var(--plus-text)] hover:underline"
                    >
                      Case Study
                      <ArrowUpRight class="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-1 text-[var(--ink)] hover:underline"
                    >
                      Live App
                      <ExternalLink class="h-3 w-3" />
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-1 text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    >
                      <SocialIcon name="github" class="h-3.5 w-3.5" />
                      Source
                    </a>
                  </div>
                </div>

                <!-- Mobile & Tablet Inline UI Miniature Preview -->
                <div class="mt-5 overflow-hidden rounded-xl border border-[var(--border)] lg:hidden">
                  <div class="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-1.5">
                    <div class="flex items-center gap-1" aria-hidden="true">
                      <span class="h-2 w-2 rounded-full bg-[var(--plus)]"></span>
                      <span class="h-2 w-2 rounded-full bg-[var(--border-strong)]"></span>
                    </div>
                    <span class="truncate font-[var(--font-mono)] text-[10px] text-[var(--ink-subtle)]">
                      {project.domain}
                    </span>
                    <span class="font-[var(--font-mono)] text-[10px] text-[var(--plus-text)]">PREVIEW</span>
                  </div>
                  <div class="h-[220px]">
                    <ProjectMiniature {project} />
                  </div>
                </div>
              </div>
            </article>
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>
