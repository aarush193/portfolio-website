<script lang="ts">
  import { capabilityDomains } from '$lib/data/experience';

  let selectedDomainId = $state(capabilityDomains[0].id);

  const selectedDomain = $derived(
    capabilityDomains.find((d) => d.id === selectedDomainId) ?? capabilityDomains[0]
  );
</script>

<section id="capabilities" class="border-b border-[var(--border)] py-16 sm:py-24">
  <div class="mx-auto max-w-6xl px-4 sm:px-6">
    <div class="max-w-2xl">
      <h2 class="text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">Technical Capabilities</h2>
      <p class="mt-2 text-base text-[var(--ink-muted)]">
        Select a layer to inspect the tools and engineering patterns I use in production.
      </p>
    </div>

    <div class="mt-10 grid gap-6 lg:grid-cols-12">
      <!-- Left Domain Selector List -->
      <div class="space-y-2 lg:col-span-5" role="tablist" aria-label="Capability domains">
        {#each capabilityDomains as domain}
          <button
            type="button"
            role="tab"
            aria-selected={selectedDomainId === domain.id}
            onclick={() => (selectedDomainId = domain.id)}
            class="flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all {selectedDomainId ===
            domain.id
              ? 'border-[var(--accent)] bg-[var(--surface)] shadow-xs'
              : 'border-[var(--border)] bg-transparent hover:bg-[var(--surface)]'}"
          >
            <div>
              <p class="font-[var(--font-display)] text-sm font-bold text-[var(--ink)]">{domain.name}</p>
              <p class="mt-0.5 text-xs text-[var(--ink-muted)]">{domain.skills.length} core technologies</p>
            </div>
            <span
              class="h-2.5 w-2.5 rounded-full transition-colors {selectedDomainId === domain.id
                ? 'bg-[var(--accent)]'
                : 'bg-[var(--border-strong)]'}"
            ></span>
          </button>
        {/each}
      </div>

      <!-- Right Detail Workbench -->
      <div class="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:col-span-7">
        <h3 class="text-2xl font-bold text-[var(--ink)]">{selectedDomain.name}</h3>
        <p class="mt-2 max-w-[60ch] text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
          {selectedDomain.focus}
        </p>

        <div class="mt-6 flex flex-wrap gap-2">
          {#each selectedDomain.skills as skill}
            <span
              class="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm font-medium text-[var(--ink)]"
            >
              {skill}
            </span>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>
