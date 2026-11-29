<script lang="ts">
  import ProjectSimulator from '$lib/components/ProjectSimulator.svelte';
  import { spotlight } from '$lib/actions/spotlight';
  import { siteConfig } from '$lib/data/site';
  import { buildJsonLdScript, OG_IMAGE } from '$lib/seo';
  import SocialIcon from '$lib/components/SocialIcon.svelte';
  import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from '@lucide/svelte';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  const project = $derived(data.project);
  const canonicalUrl = $derived(`${siteConfig.url}/projects/${project.slug}`);
  const pageTitle = $derived(`${project.title} — ${siteConfig.name}`);

  const structuredData = $derived(
    buildJsonLdScript({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          name: project.title,
          applicationCategory: 'WebApplication',
          operatingSystem: 'Web',
          description: project.summary,
          url: project.demo,
          codeRepository: project.github,
          keywords: project.tech.join(', '),
          author: {
            '@type': 'Person',
            name: siteConfig.name,
            url: siteConfig.url
          }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: siteConfig.url
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: project.title,
              item: canonicalUrl
            }
          ]
        }
      ]
    })
  );

  const sections = [
    { id: 'preview', label: 'Interactive Preview' },
    { id: 'problem', label: 'Problem' },
    { id: 'architecture', label: 'System Architecture' },
    { id: 'decisions', label: 'Engineering Decisions' },
    { id: 'verification', label: 'Verification' }
  ] as const;

  let activeSection = $state<string>('preview');
  let readProgress = $state(0);
  let activeArchStep = $state(0);

  $effect(() => {
    activeArchStep = 0;

    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      readProgress = docHeight > 0 ? Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100))) : 0;

      for (const sec of [...sections].reverse()) {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= 160) {
          activeSection = sec.id;
          break;
        }
      }
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  });
</script>

<svelte:head>
  <title>{pageTitle}</title>
  <meta name="description" content={project.summary} />
  <meta name="robots" content="index, follow" />
  <meta name="keywords" content={project.tech.join(', ')} />
  <link rel="canonical" href={canonicalUrl} />

  <meta property="og:site_name" content={siteConfig.name} />
  <meta property="og:type" content="article" />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:title" content={pageTitle} />
  <meta property="og:description" content={project.summary} />
  <meta property="og:image" content={OG_IMAGE.url} />
  <meta property="og:image:width" content={OG_IMAGE.width} />
  <meta property="og:image:height" content={OG_IMAGE.height} />
  <meta property="og:image:alt" content={`${project.title} — ${project.subtitle}`} />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={pageTitle} />
  <meta name="twitter:description" content={project.summary} />
  <meta name="twitter:image" content={OG_IMAGE.url} />
  <meta name="twitter:image:alt" content={`${project.title} — ${project.subtitle}`} />

  {@html structuredData}
</svelte:head>

<div class="relative">
  <div class="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
    <a
      href="/#work"
      class="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
    >
      <ArrowLeft class="h-4 w-4" />
      Back to Selected Work
    </a>

    <div class="mt-8 grid gap-12 lg:grid-cols-12">
      <!-- Sticky Monochrome Reading Rail (Desktop) -->
      <aside class="hidden lg:col-span-3 lg:block">
        <div class="sticky top-24 space-y-6 border-t border-[var(--border)] pt-5">
          <div>
            <div class="flex items-center justify-between text-xs font-medium text-[var(--ink-muted)]">
              <span>Reading progress</span>
              <span class="font-[var(--font-mono)] text-[var(--plus)]">{readProgress}%</span>
            </div>
            <div class="mt-2 h-px w-full bg-[var(--border)]">
              <div
                class="h-0.5 bg-[var(--plus)] transition-[width] duration-150"
                style="width: {readProgress}%;"
              ></div>
            </div>
          </div>

          <nav aria-label="Case study sections" class="space-y-1">
            {#each sections as sec}
              <a
                href={`#${sec.id}`}
                class="block border-l-2 py-1.5 pl-3 text-xs font-medium transition-colors {activeSection === sec.id
                  ? 'border-l-[var(--plus)] text-[var(--ink)]'
                  : 'border-l-transparent text-[var(--ink-subtle)] hover:text-[var(--ink)]'}"
              >
                {sec.label}
              </a>
            {/each}
          </nav>
        </div>
      </aside>

      <!-- Case Study Monograph Content -->
      <article class="lg:col-span-9">
        <header class="border-b border-[var(--border)] pb-8">
          <div class="flex flex-wrap items-center gap-2.5 text-xs text-[var(--ink-subtle)]">
            <span class="rounded-full bg-[var(--plus-soft)] px-2.5 py-0.5 font-semibold text-[var(--plus-text)]">
              {project.year}
            </span>
            <span class="font-[var(--font-mono)]">{project.domain}</span>
          </div>

          <h1 class="mt-3 text-3xl font-normal tracking-tight text-[var(--ink)] sm:text-5xl">
            {project.title}
          </h1>
          <p class="mt-2 text-lg font-medium text-[var(--ink-muted)]">{project.subtitle}</p>
          <p class="mt-4 max-w-[66ch] text-base leading-[1.72] text-[var(--ink-muted)]">
            {project.summary}
          </p>

          <div class="mt-6 flex flex-wrap gap-1.5">
            {#each project.tech as item}
              <span class="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--ink)]">
                {item}
              </span>
            {/each}
          </div>

          <div class="mt-6 flex flex-wrap gap-3">
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--accent)] px-5 text-xs font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
            >
              Open Live Deployment
              <ExternalLink class="h-3.5 w-3.5" />
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--ink)]"
            >
              <SocialIcon name="github" class="h-3.5 w-3.5" />
              View Repository
            </a>
          </div>
        </header>

        <!-- Interactive Playground -->
        <section id="preview" class="mt-10 scroll-mt-24">
          <h2 class="text-lg font-semibold text-[var(--ink)]">Interactive System Preview</h2>
          <div class="mt-3">
            <ProjectSimulator {project} />
          </div>
        </section>

        <!-- Case Study Body -->
        <div class="mt-12 space-y-10">
          <section id="problem" class="scroll-mt-24">
            <h2 class="text-2xl font-medium text-[var(--ink)]">Problem</h2>
            <p class="mt-3 max-w-[68ch] text-base leading-[1.72] text-[var(--ink-muted)]">
              {project.caseStudy.problem}
            </p>
          </section>

          <section id="architecture" class="scroll-mt-24">
            <h2 class="text-2xl font-medium text-[var(--ink)]">System Architecture</h2>
            <div class="mt-4 divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
              {#each project.caseStudy.architecture as step, i}
                <button
                  type="button"
                  onclick={() => (activeArchStep = i)}
                  class="flex w-full items-start gap-4 p-4 text-left transition-colors sm:p-5 {activeArchStep === i
                    ? 'bg-[var(--surface-elevated)]'
                    : 'hover:bg-[var(--surface-elevated)]/60'}"
                >
                  <span
                    class="font-[var(--font-mono)] text-xs font-bold {activeArchStep === i
                      ? 'text-[var(--plus-text)]'
                      : 'text-[var(--ink-subtle)]'}"
                  >
                    0{i + 1}
                  </span>
                  <p class="text-[15px] leading-[1.7] text-[var(--ink-muted)] sm:text-base">{step}</p>
                </button>
              {/each}
            </div>
          </section>

          <section id="decisions" class="scroll-mt-24">
            <h2 class="text-2xl font-medium text-[var(--ink)]">Key Engineering Decisions</h2>
            <div class="mt-4 grid gap-4 sm:grid-cols-2">
              {#each project.caseStudy.engineeringDecisions as decision}
                <div
                  use:spotlight
                  class="interactive-panel rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <div class="relative z-10">
                    <h3 class="text-base font-semibold text-[var(--ink)]">{decision.title}</h3>
                    <p class="mt-2 text-[15px] leading-[1.68] text-[var(--ink-muted)]">{decision.detail}</p>
                  </div>
                </div>
              {/each}
            </div>
          </section>

          <section
            id="verification"
            use:spotlight
            class="interactive-panel scroll-mt-24 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
          >
            <div class="relative z-10">
              <div class="flex items-center gap-2 text-sm font-semibold text-[var(--status)]">
                <CheckCircle2 class="h-4 w-4" />
                Verification & Reliability
              </div>
              <p class="mt-2 text-[15px] leading-[1.7] text-[var(--ink-muted)] sm:text-base">
                {project.caseStudy.verification}
              </p>
            </div>
          </section>
        </div>

        <!-- Next / Prev Navigation -->
        <nav
          aria-label="Case study pagination"
          class="mt-14 grid gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2"
        >
          <a
            href={`/projects/${data.prevProject.slug}`}
            class="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--border-strong)]"
          >
            <span class="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-subtle)]">
              <ArrowLeft class="h-3.5 w-3.5" />
              Previous
            </span>
            <p class="mt-1 font-[var(--font-display)] text-base font-semibold text-[var(--ink)] group-hover:text-[var(--plus)]">
              {data.prevProject.title}
            </p>
          </a>

          <a
            href={`/projects/${data.nextProject.slug}`}
            class="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-right transition-colors hover:border-[var(--border-strong)]"
          >
            <span class="inline-flex items-center justify-end gap-1 text-xs font-medium text-[var(--ink-subtle)]">
              Next
              <ArrowRight class="h-3.5 w-3.5" />
            </span>
            <p class="mt-1 font-[var(--font-display)] text-base font-semibold text-[var(--ink)] group-hover:text-[var(--plus)]">
              {data.nextProject.title}
            </p>
          </a>
        </nav>
      </article>
    </div>
  </div>
</div>
