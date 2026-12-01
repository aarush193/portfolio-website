<script lang="ts">
  import { page } from "$app/state";
  import { siteConfig } from "$lib/data/site";
  import { theme } from "$lib/stores/theme.svelte";
  import { command } from "$lib/stores/command.svelte";
  import { Command, Menu, Moon, Sun, X } from "@lucide/svelte";

  let mobileOpen = $state(false);
  let scrolled = $state(false);

  $effect(() => {
    const onScroll = () => {
      scrolled = window.scrollY > 12;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  });

  function closeMobile() {
    mobileOpen = false;
  }

  function handleNavClick(e: MouseEvent, id: string) {
    closeMobile();
    if (page.url.pathname === '/') {
      e.preventDefault();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      if (window.location.hash) history.replaceState(null, '', '/');
    }
  }
</script>

<header
  class="sticky top-0 z-40 w-full border-b transition-colors duration-200 {scrolled
    ? 'border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-xl'
    : 'border-[var(--border)]/60 bg-[var(--bg)]/70 backdrop-blur-md'}"
>
  <div
    class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
  >
    <a
      href="/"
      class="group flex items-center gap-2.5 font-[var(--font-display)] text-base font-bold tracking-tight text-[var(--ink)]"
    >
      <span
        class="relative inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-xs font-bold text-[var(--ink)] transition-transform duration-200 group-hover:-translate-y-0.5"
      >
        AS
        <span
          class="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[var(--accent)]"
        ></span>
      </span>
      <span>{siteConfig.name}</span>
    </a>

    <nav
      aria-label="Primary navigation"
      class="hidden items-center gap-1 md:flex"
    >
      {#each siteConfig.navLinks as link}
        <a
          href={link.href}
          onclick={(e) => handleNavClick(e, link.id)}
          class="rounded-lg px-3 py-1.5 text-sm font-medium text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)]"
          aria-current={page.url.pathname === "/" &&
          page.url.hash === `#${link.id}`
            ? "page"
            : undefined}
        >
          {link.label}
        </a>
      {/each}
    </nav>

    <div class="flex items-center gap-2">
      <button
        type="button"
        onclick={() => command.openPalette()}
        class="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
        aria-label="Open command palette"
      >
        <Command class="h-3.5 w-3.5 text-[var(--accent)]" />
        <span class="hidden sm:inline">Command</span>
        <kbd
          class="hidden rounded border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--ink-subtle)] sm:inline"
        >
          ⌘K
        </kbd>
      </button>

      <button
        type="button"
        onclick={() => theme.toggle()}
        class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
        aria-label={theme.current === "dark"
          ? "Switch to light theme"
          : "Switch to dark theme"}
        title={theme.current === "dark"
          ? "Switch to light theme"
          : "Switch to dark theme"}
      >
        {#if theme.current === "dark"}
          <Sun class="h-4 w-4" />
        {:else}
          <Moon class="h-4 w-4" />
        {/if}
      </button>

      <button
        type="button"
        onclick={() => (mobileOpen = !mobileOpen)}
        class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] md:hidden"
        aria-label={mobileOpen
          ? "Close navigation menu"
          : "Open navigation menu"}
        aria-expanded={mobileOpen}
      >
        {#if mobileOpen}
          <X class="h-4 w-4" />
        {:else}
          <Menu class="h-4 w-4" />
        {/if}
      </button>
    </div>
  </div>

  {#if mobileOpen}
    <div
      class="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-4 md:hidden"
    >
      <nav aria-label="Mobile navigation" class="flex flex-col gap-1">
        {#each siteConfig.navLinks as link}
          <a
            href={link.href}
            onclick={(e) => handleNavClick(e, link.id)}
            class="rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--ink-muted)] hover:bg-[var(--bg)] hover:text-[var(--ink)]"
          >
            {link.label}
          </a>
        {/each}
      </nav>
    </div>
  {/if}
</header>
