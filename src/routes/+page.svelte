<script lang="ts">
  import { siteConfig } from '$lib/data/site';
</script>

<svelte:head>
  <title>{siteConfig.name} — {siteConfig.role}</title>
  <meta name="description" content={siteConfig.summary} />
</svelte:head>
