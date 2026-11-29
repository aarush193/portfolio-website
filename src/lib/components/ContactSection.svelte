<script lang="ts">
  import { siteConfig } from "$lib/data/site";
  import { spotlight } from "$lib/actions/spotlight";
  import { command } from "$lib/stores/command.svelte";
  import SocialIcon from "$lib/components/SocialIcon.svelte";
  import { Check, Copy, Mail, MapPin, Send } from "@lucide/svelte";

  let name = $state("");
  let senderEmail = $state("");
  let message = $state("");
  let selectedTopic = $state<string | null>(null);
  let error = $state("");
  let copied = $state(false);

  const topics = [
    {
      label: "Full-Stack Role",
      template:
        "Hi Aarush, we are reaching out regarding a Full-Stack / Software Engineer role...",
    },
    {
      label: "Frontend / Svelte",
      template:
        "Hi Aarush, we liked your SvelteKit & TypeScript architecture and would love to connect...",
    },
    {
      label: "Collaboration",
      template:
        "Hi Aarush, I would like to discuss collaborating on a web or AI project...",
    },
  ] as const;

  const completedFields = $derived(
    (name.trim() ? 1 : 0) +
      (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim()) ? 1 : 0) +
      (message.trim() ? 1 : 0),
  );

  function applyTopic(topic: (typeof topics)[number]) {
    selectedTopic = topic.label;
    if (!message.trim() || topics.some((t) => t.template === message)) {
      message = topic.template;
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      copied = true;
      command.notify("Email copied to clipboard");
      setTimeout(() => (copied = false), 2000);
    } catch {
      command.notify(siteConfig.email);
    }
  }

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    error = "";

    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      error =
        "Fill in your name, email address, and a brief message before opening your mail client.";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      error = "Enter a valid email address so I know where to reply.";
      return;
    }

    const subject = encodeURIComponent(
      selectedTopic
        ? `${selectedTopic} — ${name.trim()}`
        : `Portfolio inquiry from ${name.trim()}`,
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`,
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    command.notify("Opening email draft");
  }
</script>

<section id="contact" class="py-16 sm:py-24">
  <div class="mx-auto max-w-6xl px-4 sm:px-6">
    <div class="grid gap-10 lg:grid-cols-12">
      <div class="lg:col-span-5">
        <h2 class="text-3xl font-medium tracking-tight text-[var(--ink)] sm:text-4xl">Get in Touch</h2>
        <p class="mt-3 max-w-[52ch] text-base leading-[1.7] text-[var(--ink-muted)]">
          {siteConfig.lookingFor}
        </p>

        <div class="mt-8 space-y-3">
          <button
            type="button"
            onclick={copyEmail}
            class="flex w-full items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 text-left transition-colors hover:border-[var(--border-strong)]"
          >
            <span class="flex items-center gap-3">
              <Mail class="h-4 w-4 text-[var(--plus)]" />
              <span class="text-sm font-medium text-[var(--ink)]"
                >{siteConfig.email}</span
              >
            </span>
            <span
              class="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-muted)]"
            >
              {#if copied}
                <Check class="h-3.5 w-3.5 text-[var(--status)]" />
                Copied
              {:else}
                <Copy class="h-3.5 w-3.5" />
                Copy
              {/if}
            </span>
          </button>

          <div
            class="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 text-sm text-[var(--ink-muted)]"
          >
            <MapPin class="h-4 w-4 text-[var(--ink-subtle)]" />
            <span>{siteConfig.location} (Open to remote & relocation)</span>
          </div>
        </div>

        <div class="mt-6 flex items-center gap-3">
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--ink)] hover:border-[var(--border-strong)]"
          >
            <SocialIcon name="github" class="h-4 w-4" />
            GitHub
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--ink)] hover:border-[var(--border-strong)]"
          >
            <SocialIcon name="linkedin" class="h-4 w-4" />
            LinkedIn
          </a>
        </div>
      </div>

      <div class="lg:col-span-7">
        <form
          use:spotlight
          onsubmit={handleSubmit}
          novalidate
          class="interactive-panel rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 p-6 sm:p-8"
        >
          <div class="relative z-10">
            <div
              class="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4"
            >
              <div class="flex flex-wrap gap-1.5">
                {#each topics as topic}
                  <button
                    type="button"
                    onclick={() => applyTopic(topic)}
                    class="rounded-full border px-3 py-1 text-xs font-medium transition-colors {selectedTopic ===
                    topic.label
                      ? 'border-[var(--plus)] bg-[var(--plus-soft)] text-[var(--ink)]'
                      : 'border-[var(--border)] bg-[var(--code-bg)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'}"
                  >
                    {topic.label}
                  </button>
                {/each}
              </div>

              <span class="font-[var(--font-mono)] text-xs text-[var(--ink-subtle)]">
                {completedFields}/3 ready
              </span>
            </div>

            <div class="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  for="contact-name"
                  class="block text-xs font-semibold text-[var(--ink)]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  bind:value={name}
                  type="text"
                  placeholder="Jane Doe"
                  class="mt-1.5 h-11 w-full rounded-lg border border-[var(--border)] bg-[var(--code-bg)] px-3.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--plus)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  for="contact-email"
                  class="block text-xs font-semibold text-[var(--ink)]"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  bind:value={senderEmail}
                  type="email"
                  placeholder="jane@company.com"
                  class="mt-1.5 h-11 w-full rounded-lg border border-[var(--border)] bg-[var(--code-bg)] px-3.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--plus)] focus:outline-none"
                />
              </div>
            </div>

            <div class="mt-4">
              <label
                for="contact-message"
                class="block text-xs font-semibold text-[var(--ink)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                bind:value={message}
                rows={4}
                placeholder="Role details, project idea, or interview availability..."
                class="mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--code-bg)] p-3.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--plus)] focus:outline-none"
              ></textarea>
            </div>

            {#if error}
              <p
                role="alert"
                class="mt-3 text-xs font-medium text-[var(--danger)]"
              >
                {error}
              </p>
            {/if}

            <div class="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p class="text-xs text-[var(--ink-subtle)]">
                Opens a pre-filled draft in your email app.
              </p>
              <button
                type="submit"
                class="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
              >
                <Send class="h-4 w-4" />
                Draft Email
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
</section>
