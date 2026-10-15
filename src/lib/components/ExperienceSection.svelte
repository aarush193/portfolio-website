<script lang="ts">
  import { education, experience } from '$lib/data/experience';
  import { Briefcase, Calendar, GraduationCap, MapPin } from '@lucide/svelte';
</script>

<section id="experience" class="border-b border-[var(--border)] py-16 sm:py-24">
  <div class="mx-auto max-w-6xl px-4 sm:px-6">
    <div class="grid gap-12 lg:grid-cols-12">
      <!-- Left: Background & Experience -->
      <div class="lg:col-span-7">
        <h2 class="text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">Experience & Background</h2>
        <p class="mt-2 max-w-[60ch] text-base text-[var(--ink-muted)]">
          Hands-on internship experience paired with end-to-end full-stack engineering across React, Next.js, Node.js, and PostgreSQL.
        </p>

        <div class="mt-8 space-y-6">
          {#each experience as item}
            <article class="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div class="flex flex-wrap items-start justify-between gap-4">
                <div class="flex items-start gap-3.5">
                  <span class="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Briefcase class="h-5 w-5" />
                  </span>
                  <div>
                    <h3 class="text-lg font-bold text-[var(--ink)]">{item.role}</h3>
                    <p class="text-sm font-semibold text-[var(--accent)]">{item.company}</p>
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

              <ul class="mt-4 space-y-2 border-t border-[var(--border)] pt-4 text-sm text-[var(--ink-muted)]">
                {#each item.highlights as bullet}
                  <li class="flex items-start gap-2.5">
                    <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--status)]"></span>
                    <span>{bullet}</span>
                  </li>
                {/each}
              </ul>

              <div class="mt-4 flex flex-wrap gap-1.5">
                {#each item.stack as tag}
                  <span class="rounded-md bg-[var(--surface-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--ink-muted)]">
                    {tag}
                  </span>
                {/each}
              </div>
            </article>
          {/each}
        </div>
      </div>

      <!-- Right: Education & Credentials -->
      <div class="lg:col-span-5">
        <h3 class="text-xl font-bold text-[var(--ink)]">Education & Credentials</h3>
        <p class="mt-1 text-sm text-[var(--ink-muted)]">Academic foundation and verified coursework.</p>

        <div class="mt-6 divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
          {#each education as edu}
            <div class="p-6">
              <div class="flex items-start justify-between gap-3">
                <div class="flex items-start gap-3">
                  <span class="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]">
                    <GraduationCap class="h-4 w-4" />
                  </span>
                  <div>
                    <h4 class="text-base font-bold text-[var(--ink)]">{edu.degree}</h4>
                    <p class="text-sm font-medium text-[var(--accent)]">{edu.field}</p>
                  </div>
                </div>
                <span class="shrink-0 rounded-md bg-[var(--surface-subtle)] px-2 py-1 text-xs font-medium text-[var(--ink-muted)]">
                  {edu.period}
                </span>
              </div>

              <div class="mt-3 pl-12 text-sm text-[var(--ink-muted)]">
                <p class="font-medium text-[var(--ink)]">{edu.institution}</p>
                {#if edu.university}
                  <p class="text-xs text-[var(--ink-muted)]">{edu.university}</p>
                {/if}
                {#if edu.location}
                  <p class="mt-1 inline-flex items-center gap-1 text-xs text-[var(--ink-subtle)]">
                    <MapPin class="h-3 w-3" />
                    {edu.location}
                  </p>
                {/if}
              </div>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>
