<script lang="ts">
  import { goto } from "$app/navigation";
  import { projects } from "$lib/data/projects";
  import { siteConfig } from "$lib/data/site";
  import { command } from "$lib/stores/command.svelte";
  import { theme } from "$lib/stores/theme.svelte";
  import {
    ArrowUpRight,
    Copy,
    FolderGit2,
    Layers,
    Moon,
    Search,
    Sun,
    Terminal,
    X,
  } from "@lucide/svelte";

  let query = $state("");
  let selectedIndex = $state(0);
  let inputEl = $state<HTMLInputElement | null>(null);

  interface PaletteAction {
    id: string;
    label: string;
    hint: string;
    group: "Navigation" | "Case Studies" | "Actions";
    run: () => void;
  }

  const actions = $derived.by<PaletteAction[]>(() => {
    const items: PaletteAction[] = [
      ...siteConfig.navLinks.map((link) => ({
        id: `nav-${link.id}`,
        label: `Go to ${link.label}`,
        hint: link.href,
        group: "Navigation" as const,
        run: () => {
          command.closePalette();
          goto(link.href);
        },
      })),
      ...projects.map((p) => ({
        id: `proj-${p.slug}`,
        label: p.title,
        hint: p.subtitle,
        group: "Case Studies" as const,
        run: () => {
          command.closePalette();
          goto(`/projects/${p.slug}`);
        },
      })),
      {
        id: "act-copy-email",
        label: "Copy email address",
        hint: siteConfig.email,
        group: "Actions",
        run: async () => {
          try {
            await navigator.clipboard.writeText(siteConfig.email);
            command.notify("Email copied to clipboard");
          } catch {
            command.notify(siteConfig.email);
          }
          command.closePalette();
        },
      },
      {
        id: "act-toggle-theme",
        label:
          theme.current === "dark"
            ? "Switch to Studio Light theme"
            : "Switch to Obsidian Dark theme",
        hint: "Appearance",
        group: "Actions",
        run: () => {
          theme.toggle();
          command.notify(
            `Switched to ${theme.current === "dark" ? "Obsidian Dark" : "Studio Light"}`,
          );
          command.closePalette();
        },
      },
      {
        id: "act-playground-trip",
        label: "Inspect TripPlanner AI in Hero Workbench",
        hint: "Interactive trace",
        group: "Actions",
        run: () => {
          command.selectSystem("tripplanner");
          command.closePalette();
          goto("/#hero-playground");
        },
      },
      {
        id: "act-playground-skillswap",
        label: "Inspect SkillSwap Ledger in Hero Workbench",
        hint: "Interactive trace",
        group: "Actions",
        run: () => {
          command.selectSystem("skillswap");
          command.closePalette();
          goto("/#hero-playground");
        },
      },
      {
        id: "act-github",
        label: "Open GitHub profile",
        hint: "github.com/aarush193",
        group: "Actions",
        run: () => {
          window.open(siteConfig.github, "_blank", "noopener,noreferrer");
          command.closePalette();
        },
      },
    ];

    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  });

  $effect(() => {
    if (command.open) {
      query = "";
      selectedIndex = 0;
      queueMicrotask(() => inputEl?.focus());
    }
  });

  $effect(() => {
    if (selectedIndex >= actions.length) {
      selectedIndex = Math.max(0, actions.length - 1);
    }
  });

  function handleWindowKeydown(e: KeyboardEvent) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      command.togglePalette();
      return;
    }

    if (!command.open) return;

    if (e.key === "Escape") {
      e.preventDefault();
      command.closePalette();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (actions.length > 0)
        selectedIndex = (selectedIndex + 1) % actions.length;
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (actions.length > 0)
        selectedIndex = (selectedIndex - 1 + actions.length) % actions.length;
    } else if (e.key === "Enter" && actions[selectedIndex]) {
      e.preventDefault();
      actions[selectedIndex].run();
    }
  }
</script>

<svelte:window onkeydown={handleWindowKeydown} />

{#if command.open}
  <div
    class="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[12vh] backdrop-blur-xs"
    role="dialog"
    aria-modal="true"
    aria-label="Command palette"
  >
    <button
      type="button"
      class="fixed inset-0 cursor-default"
      aria-label="Close command palette"
      onclick={() => command.closePalette()}
      tabindex="-1"
    ></button>

    <div
      class="relative z-10 w-full max-w-xl overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-elevated)]"
    >
      <div
        class="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3"
      >
        <Search class="h-4 w-4 shrink-0 text-[var(--ink-subtle)]" />
        <input
          bind:this={inputEl}
          bind:value={query}
          type="text"
          placeholder="Search projects, sections, or actions..."
          class="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:outline-none"
        />
        <button
          type="button"
          onclick={() => command.closePalette()}
          class="rounded-sm p-1 text-[var(--ink-subtle)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]"
          aria-label="Close"
        >
          <X class="h-4 w-4" />
        </button>
      </div>

      <div class="max-h-80 overflow-y-auto p-2">
        {#if actions.length === 0}
          <p class="px-3 py-8 text-center text-sm text-[var(--ink-muted)]">
            No matching destinations or actions for "{query}".
          </p>
        {:else}
          <ul class="space-y-0.5" role="listbox">
            {#each actions as action, index}
              <li>
                <button
                  type="button"
                  role="option"
                  aria-selected={selectedIndex === index}
                  onclick={action.run}
                  onmouseenter={() => (selectedIndex = index)}
                  class="flex w-full items-center justify-between rounded-sm px-3 py-2.5 text-left text-sm transition-colors {selectedIndex ===
                  index
                    ? 'bg-[var(--accent-soft)] text-[var(--ink)]'
                    : 'text-[var(--ink-muted)] hover:bg-[var(--bg)]'}"
                >
                  <span
                    class="flex items-center gap-2.5 font-medium text-[var(--ink)]"
                  >
                    {#if action.group === "Case Studies"}
                      <FolderGit2 class="h-4 w-4 text-[var(--accent)]" />
                    {:else if action.id === "act-copy-email"}
                      <Copy class="h-4 w-4 text-[var(--status)]" />
                    {:else if action.id === "act-toggle-theme"}
                      {#if theme.current === "dark"}
                        <Sun class="h-4 w-4 text-[var(--accent)]" />
                      {:else}
                        <Moon class="h-4 w-4 text-[var(--accent)]" />
                      {/if}
                    {:else if action.group === "Navigation"}
                      <Layers class="h-4 w-4 text-[var(--ink-subtle)]" />
                    {:else}
                      <Terminal class="h-4 w-4 text-[var(--accent)]" />
                    {/if}
                    {action.label}
                  </span>
                  <span
                    class="flex items-center gap-1.5 text-xs text-[var(--ink-subtle)]"
                  >
                    <span class="hidden max-w-44 truncate sm:inline"
                      >{action.hint}</span
                    >
                    <ArrowUpRight class="h-3.5 w-3.5" />
                  </span>
                </button>
              </li>
            {/each}
          </ul>
        {/if}
      </div>

      <div
        class="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-[11px] text-[var(--ink-subtle)]"
      >
        <span>Use ↑↓ to navigate, Enter to run</span>
        <kbd
          class="rounded-xs border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5"
          >Esc</kbd
        >
      </div>
    </div>
  </div>
{/if}
