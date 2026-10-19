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
</svelte:head>

<Hero />
<WorkSection />
<ExperienceSection />
<CapabilitiesSection />
<ContactSection />
