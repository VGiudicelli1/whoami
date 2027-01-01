import { resolve } from 'path';
import { defineConfig } from 'vite';

import vue from '@vitejs/plugin-vue';

export default defineConfig({
    base: './',
    clearScreen: false,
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
