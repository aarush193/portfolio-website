<script lang="ts">
  import { projects, type ProjectCategory } from "$lib/data/projects";
  import { spotlight } from "$lib/actions/spotlight";
  import ProjectSimulator from "$lib/components/ProjectSimulator.svelte";
  import SocialIcon from "$lib/components/SocialIcon.svelte";
  import { ArrowUpRight, ExternalLink } from "@lucide/svelte";

  let activeFilter = $state<ProjectCategory>("all");
  let expandedSlug = $state<string | null>(null);

  const categories: { id: ProjectCategory; label: string }[] = [
    { id: "all", label: "All Work" },
    { id: "ai", label: "AI & Algorithms" },
    { id: "fullstack", label: "Full-Stack" },
    { id: "frontend", label: "Frontend" },
  ];

  const filteredProjects = $derived(
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter),
  );

  const flagshipProjects = $derived(filteredProjects.filter((p) => p.flagship));
  const archiveProjects = $derived(filteredProjects.filter((p) => !p.flagship));

  function toggleArchiveRow(slug: string) {
    expandedSlug = expandedSlug === slug ? null : slug;
  }
</script>

<section id="work" class="border-b border-[var(--border)] py-16 sm:py-24">
  <div class="mx-auto max-w-6xl px-4 sm:px-6">
    <div
      class="flex flex-col justify-between gap-6 border-b border-[var(--border)] pb-8 md:flex-row md:items-end"
    >
      <div>
        <h2 class="text-3xl font-medium tracking-tight text-[var(--ink)] sm:text-4xl">Selected Work</h2>
        <p class="mt-2.5 max-w-[60ch] text-base leading-[1.7] text-[var(--ink-muted)]">
          Production systems and full-stack builds. Interact with the live
          sandboxes or open each architectural case study.
        </p>
      </div>

      <div
        class="flex flex-wrap gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1"
        role="tablist"
        aria-label="Filter projects by category"
      >
        {#each categories as cat}
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === cat.id}
            onclick={() => (activeFilter = cat.id)}
            class="rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors {activeFilter ===
            cat.id
              ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'}"
          >
            {cat.label}
          </button>
        {/each}
      </div>
    </div>

    <!-- Flagship Interactive Panels -->
    {#if flagshipProjects.length > 0}
      <div class="mt-10 space-y-8">
        {#each flagshipProjects as project}
          <article
            use:spotlight
            class="interactive-panel rounded-2xl border border-[var(--border)] bg-[var(--surface)]/85 p-6 backdrop-blur-sm transition-colors hover:border-[var(--border-strong)] sm:p-8"
          >
            <div
              class="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center"
            >
              <div class="lg:col-span-6">
                <div
                  class="flex flex-wrap items-center gap-2.5 text-xs text-[var(--ink-subtle)]"
                >
                  <span class="inline-flex items-center gap-1.5 rounded-full bg-[var(--plus-soft)] px-2.5 py-0.5 font-semibold text-[var(--plus-text)]">
                    <span class="h-1.5 w-1.5 rounded-full bg-[var(--plus)]"></span>
                    Flagship
                  </span>
                  <span>{project.year}</span>
                  <span class="font-[var(--font-mono)]">{project.domain}</span>
                </div>

                <h3
                  class="mt-3 text-2xl font-semibold text-[var(--ink)] sm:text-3xl"
                >
                  <a
                    href={`/projects/${project.slug}`}
                    class="transition-colors hover:text-[var(--plus-text)]"
                  >
                    {project.title}
                  </a>
                </h3>
                <p class="mt-1 text-sm font-medium text-[var(--ink-muted)]">
                  {project.subtitle}
                </p>
                <p
                  class="mt-4 max-w-[58ch] text-[15px] leading-[1.7] text-[var(--ink-muted)] sm:text-base"
                >
                  {project.summary}
                </p>

                <ul class="mt-4 space-y-1.5 text-sm text-[var(--ink-muted)]">
                  {#each project.highlights.slice(0, 3) as point}
                    <li class="flex items-start gap-2.5">
                      <span
                        class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--plus)]"
                      ></span>
                      <span>{point}</span>
                    </li>
                  {/each}
                </ul>

                <div class="mt-5 flex flex-wrap gap-1.5">
                  {#each project.tech as item}
                    <span
                      class="rounded-full border border-[var(--border)] bg-[var(--code-bg)] px-2.5 py-1 text-xs font-medium text-[var(--ink-muted)]"
                    >
                      {item}
                    </span>
                  {/each}
                </div>

                <div class="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`/projects/${project.slug}`}
                    class="inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--accent)] px-5 text-xs font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    Read Case Study
                    <ArrowUpRight class="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-4 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                  >
                    Live App
                    <ExternalLink class="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 text-xs font-semibold text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                  >
                    <SocialIcon name="github" class="h-3.5 w-3.5" />
                    Source
                  </a>
                </div>
              </div>

              <div class="lg:col-span-6">
                <ProjectSimulator {project} />
              </div>
            </div>
          </article>
        {/each}
      </div>
    {/if}

    <!-- Secondary Projects Hairline Ledger -->
    {#if archiveProjects.length > 0}
      <div
        class="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]"
      >
        {#each archiveProjects as project}
          {@const isExpanded = expandedSlug === project.slug}
          <article
            class="transition-colors {isExpanded
              ? 'bg-[var(--surface)]'
              : 'hover:bg-[var(--surface)]/50'}"
          >
            <div class="grid gap-6 py-6 lg:grid-cols-12 lg:items-center">
              <div class="lg:col-span-7">
                <div class="flex flex-wrap items-center gap-2.5">
                  <h3 class="text-lg font-semibold text-[var(--ink)]">
                    <a
                      href={`/projects/${project.slug}`}
                      class="transition-colors hover:text-[var(--plus-text)]"
                    >
                      {project.title}
                    </a>
                  </h3>
                  <span class="text-xs text-[var(--ink-subtle)]"
                    >{project.subtitle}</span
                  >
                  <span
                    class="font-[var(--font-mono)] text-xs text-[var(--ink-subtle)]"
                    >{project.year}</span
                  >
                </div>
                <p
                  class="mt-2 max-w-[64ch] text-[15px] leading-[1.68] text-[var(--ink-muted)]"
                >
                  {project.summary}
                </p>
                <div class="mt-3 flex flex-wrap items-center gap-1.5">
                  {#each project.tech as item}
                    <span
                      class="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--ink-muted)]"
                    >
                      {item}
                    </span>
                  {/each}
                </div>
              </div>

              <div class="flex flex-col gap-3 lg:col-span-5">
                <ProjectSimulator {project} />
                <div
                  class="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold"
                >
                  <button
                    type="button"
                    onclick={() => toggleArchiveRow(project.slug)}
                    class="text-[var(--ink-subtle)] hover:text-[var(--ink)]"
                  >
                    {isExpanded
                      ? "Hide architecture note"
                      : "Inspect architecture note"}
                  </button>

                  <div class="flex items-center gap-4">
                    <a href={`/projects/${project.slug}`} class="text-[var(--plus-text)] hover:underline">
                      Case Study
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      class="text-[var(--ink)] hover:underline"
                    >
                      Live Demo
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      class="text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {#if isExpanded}
              <div
                class="mb-4 rounded-xl border border-[var(--border)] bg-[var(--code-bg)] px-5 py-3.5 text-sm text-[var(--ink-muted)]"
              >
                <span class="font-semibold text-[var(--ink)]"
                  >Key decision:</span
                >
                {project.caseStudy.engineeringDecisions[0]?.title} — {project
                  .caseStudy.engineeringDecisions[0]?.detail}
              </div>
            {/if}
          </article>
        {/each}
      </div>
    {/if}
  </div>
</section>
