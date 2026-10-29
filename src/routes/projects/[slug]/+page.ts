import { error } from '@sveltejs/kit';
import { projects } from '$lib/data/projects';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => {
  return projects.map((project) => ({ slug: project.slug }));
};

export const load: PageLoad = ({ params }) => {
  const index = projects.findIndex((p) => p.slug === params.slug);
  if (index === -1) {
    error(404, `Project "${params.slug}" not found`);
  }

  const project = projects[index];
  const prevProject = projects[(index - 1 + projects.length) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];

  return {
    project,
    prevProject,
    nextProject
  };
};
