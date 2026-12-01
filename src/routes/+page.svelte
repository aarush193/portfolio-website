<script lang="ts">
  import Hero from '$lib/components/Hero.svelte';
  import WorkSection from '$lib/components/WorkSection.svelte';
  import ExperienceSection from '$lib/components/ExperienceSection.svelte';
  import CapabilitiesSection from '$lib/components/CapabilitiesSection.svelte';
  import ContactSection from '$lib/components/ContactSection.svelte';
  import { siteConfig } from '$lib/data/site';
  import { buildJsonLdScript, OG_IMAGE } from '$lib/seo';

  const pageTitle = `${siteConfig.name} — ${siteConfig.role}`;

  $effect(() => {
    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      history.replaceState(null, '', '/');
    }
  });

  const structuredData = buildJsonLdScript({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: pageTitle,
        url: siteConfig.url,
        description: siteConfig.summary
      },
      {
        '@type': 'Person',
        name: siteConfig.name,
        jobTitle: siteConfig.role,
        url: siteConfig.url,
        email: `mailto:${siteConfig.email}`,
        worksFor: {
          '@type': 'Organization',
          name: 'CloudplayXP'
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Faridabad',
          addressRegion: 'Haryana',
          addressCountry: 'IN'
        },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'Institute of Engineering and Technology (IET), Khandari, DBRAU'
        },
        sameAs: [siteConfig.github, siteConfig.linkedin],
        knowsAbout: [
          'Full-Stack Web Development',
          'Next.js',
          'React',
          'SvelteKit',
          'TypeScript',
          'Node.js',
          'PostgreSQL',
          'Supabase',
          'MongoDB',
          'Python',
          'Tkinter',
          'Multimodal AI'
        ]
      }
    ]
  });
</script>

<svelte:head>
  <title>{pageTitle}</title>
  <meta name="description" content={siteConfig.summary} />
  <meta name="robots" content="index, follow" />
  <meta
    name="keywords"
    content="Aarush Solomon, Full-Stack Web Developer, CloudplayXP, Next.js, React, SvelteKit, TypeScript, PostgreSQL, MongoDB, Python, TripPlanner AI, SkillSwap"
  />
  <link rel="canonical" href={siteConfig.url} />

  <meta property="og:site_name" content={siteConfig.name} />
  <meta property="og:locale" content="en_US" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={siteConfig.url} />
  <meta property="og:title" content={pageTitle} />
  <meta property="og:description" content={siteConfig.summary} />
  <meta property="og:image" content={OG_IMAGE.url} />
  <meta property="og:image:width" content={OG_IMAGE.width} />
  <meta property="og:image:height" content={OG_IMAGE.height} />
  <meta property="og:image:alt" content={OG_IMAGE.alt} />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={pageTitle} />
  <meta name="twitter:description" content={siteConfig.summary} />
  <meta name="twitter:image" content={OG_IMAGE.url} />
  <meta name="twitter:image:alt" content={OG_IMAGE.alt} />

  {@html structuredData}
</svelte:head>

<Hero />
<WorkSection />
<ExperienceSection />
<CapabilitiesSection />
<ContactSection />
