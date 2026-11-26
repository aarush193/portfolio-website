<script lang="ts">
  import { education, experience } from '$lib/data/experience';
  import { spotlight } from '$lib/actions/spotlight';
  import { Briefcase, Calendar, GraduationCap, MapPin } from '@lucide/svelte';

  let selectedSkill = $state<string | null>(null);
  let activeEduIndex = $state(0);

  const skillHighlightMap: Record<string, number> = {
    HTML5: 0,
    CSS3: 0,
    JavaScript: 0,
    'Responsive UI': 1,
    Git: 3
  };

  function toggleSkill(tag: string) {
    selectedSkill = selectedSkill === tag ? null : tag;
  }
</script>

<section id="experience" class="border-b border-[var(--border)] py-16 sm:py-24">
  <div class="mx-auto max-w-6xl px-4 sm:px-6">
    <div class="grid gap-12 lg:grid-cols-12">
      <!-- Left: Interactive Internship & Engineering Experience -->
      <div class="lg:col-span-7">
        <h2 class="text-3xl font-light tracking-tight text-[var(--ink)] sm:text-4xl">Experience & Background</h2>
        <p class="mt-2 max-w-[60ch] text-base text-[var(--ink-muted)]">
          Hands-on internship experience paired with end-to-end full-stack
          engineering across React, Next.js, Node.js, and PostgreSQL.
        </p>

        <div class="mt-8 space-y-6">
          {#each experience as item}
            <article
              use:spotlight
              class="interactive-panel rounded-2xl border border-[var(--border)] bg-[var(--surface)]/85 p-6 backdrop-blur-sm transition-colors hover:border-[var(--border-strong)]"
            >
              <div class="relative z-10">
                <div class="flex flex-wrap items-start justify-between gap-4">
                  <div class="flex items-start gap-3.5">
                    <span class="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--code-bg)] text-[var(--plus)]">
                      <Briefcase class="h-4 w-4" />
                    </span>
                    <div>
                      <h3 class="text-lg font-semibold text-[var(--ink)]">{item.role}</h3>
                      <p class="text-sm font-medium text-[var(--plus)]">{item.company}</p>
                    </div>
                  </div>

                  <div class="flex flex-wrap gap-3 text-xs text-[var(--ink-muted)]">
                    <span class="inline-flex items-center gap-1">
                      <Calendar class="h-3.5 w-3.5" />
                      {item.duration}
                    </span>
                    <span class="inline-flex items-center gap-1">
                      <MapPin class="h-3.5 w-3.5" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <p class="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">{item.summary}</p>

                <ul class="mt-4 space-y-2 border-t border-[var(--border)] pt-4 text-sm">
                  {#each item.highlights as bullet, idx}
                    {@const isHighlighted =
                      selectedSkill !== null && (skillHighlightMap[selectedSkill] ?? 2) === idx}
                    <li
                      class="flex items-start gap-2.5 rounded-lg px-2 py-1 transition-colors {isHighlighted
                        ? 'bg-[var(--plus-soft)] text-[var(--ink)]'
                        : selectedSkill !== null
                          ? 'text-[var(--ink-subtle)]'
                          : 'text-[var(--ink-muted)]'}"
                    >
                      <span
                        class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full {isHighlighted
                          ? 'bg-[var(--plus)]'
                          : 'bg-[var(--border-strong)]'}"
                      ></span>
                      <span>{bullet}</span>
                    </li>
                  {/each}
                </ul>

                <div class="mt-4 flex flex-wrap items-center gap-1.5">
                  {#each item.stack as tag}
                    <button
                      type="button"
                      onclick={() => toggleSkill(tag)}
                      aria-pressed={selectedSkill === tag}
                      class="rounded-full border px-3 py-1 text-xs font-medium transition-colors {selectedSkill === tag
                        ? 'border-[var(--plus)] bg-[var(--plus-soft)] text-[var(--ink)]'
                        : 'border-[var(--border)] bg-[var(--code-bg)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'}"
                    >
                      {tag}
                    </button>
                  {/each}
                </div>
              </div>
            </article>
          {/each}
        </div>
      </div>

      <!-- Right: Interactive Education & Credentials Timeline -->
      <div class="lg:col-span-5">
        <h3 class="text-xl font-semibold text-[var(--ink)]">Education & Credentials</h3>
        <p class="mt-1 text-sm text-[var(--ink-muted)]">Select a credential to inspect details.</p>

        <div class="relative mt-6 space-y-3 pl-5 before:absolute before:top-4 before:bottom-4 before:left-1.5 before:w-px before:bg-[var(--border)]">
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
                    <span class="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--code-bg)] text-[var(--ink)]">
                      <GraduationCap class="h-4 w-4" />
                    </span>
                    <div>
                      <h4 class="text-base font-semibold text-[var(--ink)]">{edu.degree}</h4>
                      <p class="text-sm font-medium text-[var(--plus)]">{edu.field}</p>
                    </div>
                  </div>
                  <span class="shrink-0 rounded-full border border-[var(--border)] bg-[var(--code-bg)] px-2.5 py-0.5 font-[var(--font-mono)] text-xs font-medium text-[var(--ink-muted)]">
                    {edu.period}
                  </span>
                </div>

                <div class="mt-3 pl-11 text-sm text-[var(--ink-muted)]">
                  <p class="font-medium text-[var(--ink)]">{edu.institution}</p>
                  {#if isActive}
                    {#if edu.university}
                      <p class="mt-0.5 text-xs text-[var(--ink-muted)]">{edu.university}</p>
                    {/if}
                    {#if edu.location}
                      <p class="mt-1 inline-flex items-center gap-1 text-xs text-[var(--ink-subtle)]">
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
    </div>
  </div>
</section>
