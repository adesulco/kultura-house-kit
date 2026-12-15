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

const Q5 = "main session, 15 December 2026 (Q-HK-5)";

export interface NuxtUiVariable {
  value: string;
  provisional?: string;
  decided?: string;
}

/** Nuxt UI semantic variables and the kit value each takes. Light only. */
export const nuxtUiVariables: Readonly<Record<string, NuxtUiVariable>> = {
  "--ui-primary": { value: "var(--k-action)" },
  "--ui-secondary": { value: "var(--k-ink)" },
  "--ui-success": { value: "var(--k-good)" },
  "--ui-warning": { value: "var(--k-wait)" },
  // The house rule: never red for form errors; ink carries validation text. In back offices a
  // failed state is a text label in ink, with no colour of its own (Q-HK-6).
  "--ui-error": { value: "var(--k-ink)", decided: "main session, 15 December 2026 (Q-HK-6)" },
  "--ui-info": { value: "var(--k-ink)", decided: "main session, 15 December 2026 (Q-HK-6)" },
  "--ui-text-dimmed": { value: "var(--k-ink-quiet)" },
  "--ui-text-muted": { value: "var(--k-ink-quiet)" },
  "--ui-text-toned": { value: "var(--k-ink-quiet)" },
  "--ui-text": { value: "var(--k-ink)" },
  "--ui-text-highlighted": { value: "var(--k-ink)" },
  "--ui-text-inverted": { value: "var(--k-card)" },
  // White cards on paper pages (Q-HK-7): --ui-bg is the card, popover and input surface;
  // the page itself is paper (see nuxtUiPageBackground).
  "--ui-bg": { value: "var(--k-card)", decided: "main session, 15 December 2026 (Q-HK-7)" },
  "--ui-bg-muted": { value: "var(--k-paper)", decided: "main session, 15 December 2026 (Q-HK-7)" },
  "--ui-bg-elevated": { value: "var(--k-paper)", decided: "main session, 15 December 2026 (Q-HK-7)" },
  "--ui-bg-accented": { value: "var(--k-bone)", decided: "main session, 15 December 2026 (Q-HK-7)" },
  "--ui-bg-inverted": { value: "var(--k-ink)" },
  "--ui-border": { value: "var(--k-line)" },
  "--ui-border-muted": { value: "var(--k-line)" },
  "--ui-border-accented": { value: "var(--k-field-border)" },
  "--ui-border-inverted": { value: "var(--k-ink)" },
  "--ui-radius": { value: "0.25rem", decided: "main session, 15 December 2026 (Q-HK-7)" },
  // The kit's own scales for Nuxt UI's shade utilities (Q-HK-5). Set here as well as named in
  // app.config, so they hold even where Tailwind does not emit unused theme variables.
  ...Object.fromEntries(
    ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"].flatMap((sh) => [
      [`--ui-color-primary-${sh}`, { value: `var(--k-action-${sh})`, decided: Q5 }],
      [`--ui-color-neutral-${sh}`, { value: `var(--k-neutral-${sh})`, decided: Q5 }],
    ]),
  ),
};

/** Page background for back offices: white cards sit on paper (Q-HK-7). */
export const nuxtUiPageBackground = "var(--k-paper)";

/**
 * Merge into app.config.ts, keeping the app's own aliases:
 * `defineAppConfig({ ui: { colors: { ...nuxtUiAppConfig.ui.colors, ...ownAliases } } })`.
 * Primary and neutral name the kit's own scales (k-action, k-neutral, in theme.css); secondary,
 * error and info use the neutral, as errors are ink (Q-HK-6). Success and warning keep
 * Tailwind's green and amber scales; their main colour comes from --ui-success and --ui-warning.
 */
export const nuxtUiAppConfig = {
  ui: {
    colors: {
      primary: "k-action",
      secondary: "k-neutral",
      success: "green",
      warning: "amber",
      error: "k-neutral",
      info: "k-neutral",
      neutral: "k-neutral",
    },
  },
} as const;

/** The decision behind the app.config palettes above. */
export const nuxtUiAppConfigDecision = Q5;
