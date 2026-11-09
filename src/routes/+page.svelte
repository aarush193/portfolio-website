<script lang="ts">
  import Hero from '$lib/components/Hero.svelte';
  import WorkSection from '$lib/components/WorkSection.svelte';
  import ExperienceSection from '$lib/components/ExperienceSection.svelte';
  import CapabilitiesSection from '$lib/components/CapabilitiesSection.svelte';
  import ContactSection from '$lib/components/ContactSection.svelte';
  import { siteConfig } from '$lib/data/site';
</script>

<svelte:head>
  <title>{siteConfig.name} — {siteConfig.role}</title>
  <meta name="description" content={siteConfig.summary} />
  <meta property="og:title" content={`${siteConfig.name} — ${siteConfig.role}`} />
  <meta property="og:description" content={siteConfig.summary} />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="canonical" href={siteConfig.url} />
</svelte:head>

<Hero />
<WorkSection />
<ExperienceSection />
<CapabilitiesSection />
<ContactSection />
