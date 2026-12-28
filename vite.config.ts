import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

const GAME_VIRTUAL_ID = 'virtual:game-engine';
const GAME_RESOLVED_ID = `\0${GAME_VIRTUAL_ID}`;

function gameEngineBundlePlugin() {
  return {
    name: 'dragons-game-engine-bundle',
    resolveId(id: string) {
      if (id === GAME_VIRTUAL_ID) return GAME_RESOLVED_ID;
      return null;
    },
    load(this: { addWatchFile: (file: string) => void }, id: string) {
      if (id !== GAME_RESOLVED_ID) return null;
      const manifestPath = path.resolve(__dirname, 'src/game/modules.json');
      this.addWatchFile(manifestPath);
      const moduleFiles: string[] = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      const parts: string[] = ['(() => {', "'use strict';"];
      const ranges: { name: string; startLine: number; endLine: number }[] = [];
      let cursorLine = 3;

      for (const fileName of moduleFiles) {
        const fullPath = path.resolve(__dirname, 'src/game/modules', fileName);
        this.addWatchFile(fullPath);
        const content = fs.readFileSync(fullPath, 'utf8').replace(/\r\n/g, '\n');
        const lineCount = content.split('\n').length;
        parts.push(`// === [module: ${fileName}] ===`);
        cursorLine += 1;
        ranges.push({ name: fileName, startLine: cursorLine, endLine: cursorLine + lineCount - 1 });
        parts.push(content);
        cursorLine += lineCount;
      }
      parts.push('})();');
      const code = parts.join('\n');

      try {
        // Build-time syntax guard so a typo in any module fails loudly with clear info
        new Function(code);
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        throw new Error(`[game-engine] Syntax error in assembled modules: ${msg}\nModules: ${ranges.map((r) => `${r.name}(${r.startLine}-${r.endLine})`).join(', ')}`);
      }
      return { code, map: { mappings: '' } };
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      gameEngineBundlePlugin(),
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'favicon.png',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
        ],
        manifest: {
          id: '/',
          name: '8x8 Dragons',
          short_name: '8x8 Dragons',
          description:
            '8x8 Dragons — Fantasy hybrid block puzzle featuring Helaine and Ban, five evolving elemental dragons, hero buffs, and cinematic dragon powers.',
          theme_color: '#050712',
          background_color: '#050712',
          display: 'standalone',
          orientation: 'portrait',
          start_url: '/',
          scope: '/',
          categories: ['games', 'puzzle'],
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
          globPatterns: ['**/*.{js,css,html,ico,woff,woff2}'],
          globIgnores: ['assets/aistudio/**', 'assets/audio/**', 'assets/game/**', 'src/assets/**'],
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [/^\/api\//],
          runtimeCaching: [
            {
              urlPattern: /^\/api\/.*/i,
              handler: 'NetworkOnly',
            },
            {
              urlPattern: /\/(?:src\/)?assets\/.*\.(?:png|jpg|jpeg|webp|gif|svg|wav|mp3|ogg|mp4)(?:\?.*)?$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'dragons-game-assets',
                expiration: {
                  maxEntries: 350,
                  maxAgeSeconds: 60 * 60 * 24 * 30,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: false,
          type: 'module',
        },
      }),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
