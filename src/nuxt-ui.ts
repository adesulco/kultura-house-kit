// Nuxt UI 4 theme from the house tokens: the staff look for back offices (SB-4), on the same
// tokens as the collectors' sites. Two parts:
//   - nuxtUiAppConfig, spread into app.config.ts: Nuxt UI's colour aliases, which name
//     Tailwind palettes and drive its shade utilities;
//   - nuxt-ui.css (emitted from nuxtUiVariables), imported after "@nuxt/ui": it sets the
//     semantic variables Nuxt UI reads (--ui-primary, --ui-text, --ui-bg, --ui-border and so
//     on) to the kit tokens, so text, surfaces, borders and the primary fill follow the kit.
// Light only: consumers set `ui: { colorMode: false }` in nuxt.config.ts, so Nuxt UI never
// adds its .dark class. Checked against Nuxt UI 4.3.0 (kultura-submission-dashboard,
// 15 December 2026).

export interface NuxtUiVariable {
  value: string;
  provisional?: string;
}

/** Nuxt UI semantic variables and the kit value each takes. Light only. */
export const nuxtUiVariables: Readonly<Record<string, NuxtUiVariable>> = {
  "--ui-primary": { value: "var(--k-action)" },
  "--ui-secondary": { value: "var(--k-ink)" },
  "--ui-success": { value: "var(--k-good)" },
  "--ui-warning": { value: "var(--k-wait)" },
  // The house rule: never red for form errors; ink carries validation text.
  "--ui-error": { value: "var(--k-ink)", provisional: "Q-HK-6" },
  "--ui-info": { value: "var(--k-ink)", provisional: "Q-HK-6" },
  "--ui-text-dimmed": { value: "var(--k-ink-quiet)" },
  "--ui-text-muted": { value: "var(--k-ink-quiet)" },
  "--ui-text-toned": { value: "var(--k-ink-quiet)" },
  "--ui-text": { value: "var(--k-ink)" },
  "--ui-text-highlighted": { value: "var(--k-ink)" },
  "--ui-text-inverted": { value: "var(--k-card)" },
  "--ui-bg": { value: "var(--k-card)", provisional: "Q-HK-7" },
  "--ui-bg-muted": { value: "var(--k-paper)", provisional: "Q-HK-7" },
  "--ui-bg-elevated": { value: "var(--k-paper)", provisional: "Q-HK-7" },
  "--ui-bg-accented": { value: "var(--k-bone)", provisional: "Q-HK-7" },
  "--ui-bg-inverted": { value: "var(--k-ink)" },
  "--ui-border": { value: "var(--k-line)" },
  "--ui-border-muted": { value: "var(--k-line)" },
  "--ui-border-accented": { value: "var(--k-field-border)" },
  "--ui-border-inverted": { value: "var(--k-ink)" },
  "--ui-radius": { value: "0.25rem", provisional: "Q-HK-7" },
  "--ui-header-height": { value: "var(--k-header-h)" },
};

/**
 * Spread into app.config.ts: `export default defineAppConfig({ ui: { ...nuxtUiAppConfig.ui } })`.
 * The palettes are Tailwind's own; the kit defines no 50 to 950 scale yet (Q-HK-5).
 */
export const nuxtUiAppConfig = {
  ui: {
    colors: {
      primary: "red",
      secondary: "stone",
      success: "green",
      warning: "amber",
      error: "stone",
      info: "stone",
      neutral: "stone",
    },
  },
} as const;

/** Question id for the app.config palettes above. */
export const nuxtUiAppConfigProvisional = "Q-HK-5";
