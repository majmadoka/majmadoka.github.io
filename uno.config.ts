import {
  defineConfig,
  presetAttributify,
  presetWind3,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss';

export default defineConfig({
  presets: [
    presetWind3({
      dark: {
        dark: '[data-theme="dark"]',
        light: '[data-theme="light"]',
      },
    }),
    presetAttributify(),
  ],
  transformers: [transformerDirectives(), transformerVariantGroup()],
  theme: {
    colors: {
      bg: 'var(--c-bg)',
      subtle: 'var(--c-subtle)',
      ink: 'var(--c-ink)',
      muted: 'var(--c-muted)',
      faint: 'var(--c-faint)',
      line: 'var(--c-line)',
      accent: 'var(--c-accent)',
      cobalt: 'var(--c-cobalt)',
    },
    fontFamily: {
      sans: 'var(--font-sans)',
      serif: 'var(--font-serif)',
      mono: 'var(--font-mono)',
    },
  },
});
