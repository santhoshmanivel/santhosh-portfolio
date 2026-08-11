import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    // A relative base ("./") means the built asset paths never assume a fixed
    // domain or sub-path. That makes the same build work unmodified on:
    //   - Vercel / Netlify (served from the domain root)
    //   - GitHub Pages project sites (served from /<repo-name>/)
    base: './',
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
    build: {
        outDir: 'dist',
        sourcemap: false,
        // Split heavy, rarely-changing vendor code from app code so browsers
        // can cache it across deploys — improves repeat-visit performance.
        rollupOptions: {
            output: {
                manualChunks: {
                    vendor: ['react', 'react-dom'],
                    motion: ['framer-motion'],
                },
            },
        },
    },
});
