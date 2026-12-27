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
      paper: 'var(--c-bg)',
      surface: 'var(--c-surface)',
      tint: 'var(--c-tint)',
      ink: 'var(--c-ink)',
      muted: 'var(--c-muted)',
      faint: 'var(--c-faint)',
      prussian: {
        DEFAULT: 'var(--c-prussian)',
        deep: 'var(--c-prussian-deep)',
        soft: 'var(--c-prussian-soft)',
      },
      sakura: {
        DEFAULT: 'var(--c-sakura)',
        soft: 'var(--c-sakura-soft)',
      },
      ochre: 'var(--c-ochre)',
      rule: 'var(--c-rule)',
    },
    fontFamily: {
      serif: 'var(--font-serif)',
      sans: 'var(--font-sans)',
      mono: 'var(--font-mono)',
    },
  },
});
