<script lang="ts">
  import ProjectSimulator from '$lib/components/ProjectSimulator.svelte';
  import { siteConfig } from '$lib/data/site';
  import SocialIcon from '$lib/components/SocialIcon.svelte';
  import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from '@lucide/svelte';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  const project = $derived(data.project);
</script>

<svelte:head>
  <title>{project.title} — {siteConfig.name}</title>
  <meta name="description" content={project.summary} />
</svelte:head>

<article class="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
  <a
    href="/#work"
    class="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
  >
    <ArrowLeft class="h-4 w-4" />
    Back to Selected Work
  </a>

  <header class="mt-8 border-b border-[var(--border)] pb-8">
    <div class="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-subtle)]">
      <span>{project.year}</span>
      <span class="font-[var(--font-mono)]">{project.domain}</span>
    </div>

    <h1 class="mt-3 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
      {project.title}
    </h1>
    <p class="mt-2 text-lg font-medium text-[var(--ink-muted)]">{project.subtitle}</p>
    <p class="mt-4 max-w-[66ch] text-base leading-relaxed text-[var(--ink-muted)]">
      {project.summary}
    </p>

    <div class="mt-6 flex flex-wrap gap-2">
      {#each project.tech as item}
        <span class="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink)]">
          {item}
        </span>
      {/each}
    </div>

    <div class="mt-6 flex flex-wrap gap-3">
      <a
        href={project.demo}
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--accent)] px-4 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
      >
        Open Live Deployment
        <ExternalLink class="h-3.5 w-3.5" />
      </a>
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--ink)] hover:border-[var(--border-strong)]"
      >
        <SocialIcon name="github" class="h-3.5 w-3.5" />
        View Repository
      </a>
    </div>
  </header>

  <!-- Interactive Playground Embedded Directly in Case Study -->
  <section class="mt-10">
    <h2 class="text-lg font-bold text-[var(--ink)]">Interactive System Preview</h2>
    <div class="mt-3">
      <ProjectSimulator {project} />
    </div>
  </section>

  <!-- Case Study Body -->
  <div class="mt-12 space-y-10">
    <section>
      <h2 class="text-2xl font-bold text-[var(--ink)]">Problem</h2>
      <p class="mt-3 max-w-[68ch] text-base leading-relaxed text-[var(--ink-muted)]">
        {project.caseStudy.problem}
      </p>
    </section>

    <section>
      <h2 class="text-2xl font-bold text-[var(--ink)]">System Architecture</h2>
      <ul class="mt-4 space-y-3">
        {#each project.caseStudy.architecture as step, i}
          <li class="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <span class="font-[var(--font-mono)] text-xs font-bold text-[var(--accent)]">
              0{i + 1}
            </span>
            <p class="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">{step}</p>
          </li>
        {/each}
      </ul>
    </section>

    <section>
      <h2 class="text-2xl font-bold text-[var(--ink)]">Key Engineering Decisions</h2>
      <div class="mt-4 grid gap-4 sm:grid-cols-2">
        {#each project.caseStudy.engineeringDecisions as decision}
          <div class="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h3 class="text-base font-bold text-[var(--ink)]">{decision.title}</h3>
            <p class="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{decision.detail}</p>
          </div>
        {/each}
      </div>
    </section>

    <section class="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
      <div class="flex items-center gap-2 text-sm font-bold text-[var(--status)]">
        <CheckCircle2 class="h-4 w-4" />
        Verification & Reliability
      </div>
      <p class="mt-2 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
        {project.caseStudy.verification}
      </p>
    </section>
  </div>

  <!-- Next / Prev Navigation -->
  <nav
    aria-label="Case study pagination"
    class="mt-14 grid gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2"
  >
    <a
      href={`/projects/${data.prevProject.slug}`}
      class="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--border-strong)]"
    >
      <span class="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-subtle)]">
        <ArrowLeft class="h-3.5 w-3.5" />
        Previous
      </span>
      <p class="mt-1 font-[var(--font-display)] text-base font-bold text-[var(--ink)] group-hover:text-[var(--accent)]">
        {data.prevProject.title}
      </p>
    </a>

    <a
      href={`/projects/${data.nextProject.slug}`}
      class="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-right transition-colors hover:border-[var(--border-strong)]"
    >
      <span class="inline-flex items-center justify-end gap-1 text-xs font-medium text-[var(--ink-subtle)]">
        Next
        <ArrowRight class="h-3.5 w-3.5" />
      </span>
      <p class="mt-1 font-[var(--font-display)] text-base font-bold text-[var(--ink)] group-hover:text-[var(--accent)]">
        {data.nextProject.title}
      </p>
    </a>
  </nav>
</article>
