import { defineConfig } from 'vite';

export default defineConfig({
  // Relative base so the built dist/ works from any sub-path (static hosts, previews).
  base: './',
  build: {
    // Three.js is one large library chunk; this is expected for a 3D game.
    chunkSizeWarningLimit: 900,
  },
});
