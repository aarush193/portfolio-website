import adapter from '@sveltejs/adapter-vercel';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

const libDir = decodeURIComponent(new URL('./src/lib', import.meta.url).pathname).replace(
  /^\/([A-Za-z]:)/,
  '$1'
);

export default defineConfig({
  plugins: [tailwindcss(), sveltekit({ adapter: adapter() })],
  resolve: {
    alias: {
      $lib: libDir
    }
  }
});
