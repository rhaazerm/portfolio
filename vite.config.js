import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    // Relative base so the build works on Vercel, Netlify, and GitHub Pages sub-paths alike.
    base: './',
    plugins: [tailwindcss()],
    build: {
        outDir: 'dist',
        cssMinify: true,
    },
});
