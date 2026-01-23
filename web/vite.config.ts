import path from 'path';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
    base: "./",
    plugins: [tailwindcss(), svelte()],
    build: {
        outDir: "../build",
        emptyOutDir: true,
    },
    resolve: {
        alias: {
            $lib: path.resolve("./src/lib"),
            $types: path.resolve("./src/types"),
            $stores: path.resolve("./src/stores"),
        },
    },
});
