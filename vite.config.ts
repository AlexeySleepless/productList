import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
import autoprefixer from 'autoprefixer';
import { VitePWA } from 'vite-plugin-pwa';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        react(),
        tsconfigPaths(),
        VitePWA({
            registerType: 'autoUpdate',
            manifest: {
                name: 'Список продуктов',
                short_name: 'Список продуктов',
                description:
                    'Архив продуктов, которые вы покупаете, который удобно фильтровать (пока не особо)',
                theme_color: '#ffffff',
                background_color: '#ffffff',
                display: 'standalone',
                start_url: '/',
                icons: [
                    {
                        src: 'small.png',
                        sizes: '192x192',
                        type: 'image/png',
                    },
                    {
                        src: 'middle.png',
                        sizes: '512x512',
                        type: 'image/png',
                    },
                ],
            },
        }),
        tailwindcss(),
    ],
    css: {
        postcss: {
            plugins: [autoprefixer],
        },
    },
});
