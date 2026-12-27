import { execSync } from 'node:child_process';
import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import babel from '@rolldown/plugin-babel';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import UnoCSS from 'unocss/vite';
import { defineConfig, type Plugin } from 'vite';
import { gardenContentPlugin } from './vite/gardenContent.ts';

const gitHash = (() => {
  try {
    return execSync('git rev-parse --short=7 HEAD', {
      encoding: 'utf8',
    }).trim();
  } catch {
    return 'dev';
  }
})();

const spaFallbackPlugin = (): Plugin => ({
  name: 'garden-spa-404',
  closeBundle: () => {
    const outDir = resolve(import.meta.dirname, 'dist');
    const indexHtml = resolve(outDir, 'index.html');
    const notFoundHtml = resolve(outDir, '404.html');
    if (existsSync(indexHtml)) {
      copyFileSync(indexHtml, notFoundHtml);
    }
  },
});

export default defineConfig({
  define: {
    __GIT_HASH__: JSON.stringify(gitHash),
  },
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, 'src'),
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: 'assets',
  },
  plugins: [
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: true,
      routesDirectory: './src/routes',
      generatedRouteTree: './src/routeTree.gen.ts',
      quoteStyle: 'single',
    }),
    babel({
      include: /\.[jt]sx?$/,
      presets: [reactCompilerPreset()],
    }),
    react(),
    UnoCSS(),
    gardenContentPlugin(),
    spaFallbackPlugin(),
  ],
});
