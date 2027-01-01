import { execSync } from 'node:child_process';
import { resolve } from 'path';
import { defineConfig } from 'vite';

import vue from '@vitejs/plugin-vue';

// Set by CI to a semver tag (e.g. "v1.2.3") when building a release to deploy.
// Outside of that, falls back to "dev-<commit sha>".
function resolveAppVersion(): string {
    if (process.env.VITE_APP_VERSION) {
        return process.env.VITE_APP_VERSION;
    }
    try {
        const sha = execSync('git rev-parse --short HEAD').toString().trim();
        return `dev-${sha}`;
    } catch {
        return 'dev-unknown';
    }
}

export default defineConfig({
    base: './',
    clearScreen: false,
    define: {
        __APP_VERSION__: JSON.stringify(resolveAppVersion()),
    },
    build: {
        sourcemap: true,
        rollupOptions: {
            input: {
                main: resolve(import.meta.dirname, 'index.html'),
            },
            output: {
                manualChunks(id) {
                    if (id.includes('node_modules/vue') || id.includes('node_modules/vuex')) {
                        return 'vue';
                    }
                },
            },
        },
        chunkSizeWarningLimit: 600,
    },
    server: {
        open: true,
    },
    plugins: [
        vue(),
    ],
    resolve: {
        alias: {
            'vue': 'vue/dist/vue.esm-bundler',
        },
    }
});
