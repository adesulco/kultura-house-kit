import { CardKind, Sheen } from './elements.cjs';

declare const KIT_VERSION = "0.2.0";
type TokenGroup = "colour" | "scale" | "alias" | "type" | "size" | "radius" | "space" | "layer" | "motion";
interface TokenDef {
    value: string;
    group: TokenGroup;
    /** What the token is for, written into tokens.css as a comment. */
    use: string;
    /**
     * For a v0.1 name kept in v0.2: the v0.2 token it now points to. tokens.css writes var(),
     * and `value` is empty here; read the resolved colour from `tokens`.
     */
    aliasOf?: string;
    /** Question id in STATUS.md when the value was not decided. */
    provisional?: string;
    /** Who settled a value the doc did not give, and when, with the question id. */
    decided?: string;
    /** Value under prefers-reduced-motion: reduce. */
    reduced?: string;
}
declare const definitions: {
    readonly "red-500": {
        readonly value: "";
        readonly group: "alias";
        readonly aliasOf: "signal";
        readonly use: "v0.1 name: fills, large type, ecosystem strip";
    };
    readonly "red-700": {
        readonly value: "";
        readonly group: "alias";
        readonly aliasOf: "action";
        readonly use: "v0.1 name: links, red button fills";
    };
    readonly "red-800": {
        readonly value: "";
        readonly group: "alias";
        readonly aliasOf: "action-press";
        readonly use: "v0.1 name: pressed state, focus ring";
    };
    readonly surface: {
        readonly value: "";
        readonly group: "alias";
        readonly aliasOf: "bone";
        readonly use: "v0.1 name: quiet bands";
    };
    readonly muted: {
        readonly value: "";
        readonly group: "alias";
        readonly aliasOf: "ink-quiet";
        readonly use: "v0.1 name: meta text";
    };
    readonly "amber-text": {
        readonly value: "";
        readonly group: "alias";
        readonly aliasOf: "wait";
        readonly use: "v0.1 name: warning text";
    };
    readonly green: {
        readonly value: "";
        readonly group: "alias";
        readonly aliasOf: "good";
        readonly use: "v0.1 name: success text";
    };
    readonly font: {
        readonly value: "\"Outfit\",system-ui,sans-serif";
        readonly group: "type";
        readonly use: "every text";
    };
    readonly mono: {
        readonly value: "\"JetBrains Mono\",ui-monospace,monospace";
        readonly group: "type";
        readonly use: "cert and order numbers only";
    };
    readonly "num-price": {
        readonly value: "tabular-nums";
        readonly group: "type";
        readonly use: "font-variant-numeric for prices (Outfit)";
    };
    readonly "text-display": {
        readonly value: "34px";
        readonly group: "type";
        readonly use: "phone scale: display";
    };
    readonly "text-title": {
        readonly value: "28px";
        readonly group: "type";
        readonly use: "phone scale: title";
    };
    readonly "text-section": {
        readonly value: "22px";
        readonly group: "type";
        readonly use: "phone scale: section";
    };
    readonly "text-body": {
        readonly value: "17px";
        readonly group: "type";
        readonly use: "phone scale: body";
    };
    readonly "text-label": {
        readonly value: "15px";
        readonly group: "type";
        readonly use: "phone scale: label";
    };
    readonly "text-caption": {
        readonly value: "13px";
        readonly group: "type";
        readonly use: "phone scale: caption";
    };
    readonly "text-floor-phone": {
        readonly value: "13px";
        readonly group: "type";
        readonly use: "nothing smaller on a phone";
    };
    readonly "text-floor-desktop": {
        readonly value: "12px";
        readonly group: "type";
        readonly use: "nothing smaller on desktop";
    };
    readonly "tracking-display": {
        readonly value: "-0.01em";
        readonly group: "type";
        readonly use: "28 px and above; none below except labels";
    };
    readonly "tracking-label": {
        readonly value: "0.01em";
        readonly group: "type";
        readonly use: "labels: 15 px at weight 500 or more";
    };
    readonly "text-desktop-display": {
        readonly value: "40px";
        readonly group: "type";
        readonly use: "desktop: display";
        readonly decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)";
    };
    readonly "leading-desktop-display": {
        readonly value: "46px";
        readonly group: "type";
        readonly use: "";
        readonly decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)";
    };
    readonly "text-desktop-title": {
        readonly value: "34px";
        readonly group: "type";
        readonly use: "desktop: title";
        readonly decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)";
    };
    readonly "leading-desktop-title": {
        readonly value: "40px";
        readonly group: "type";
        readonly use: "";
        readonly decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)";
    };
    readonly "text-desktop-section": {
        readonly value: "28px";
        readonly group: "type";
        readonly use: "desktop: section";
        readonly decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)";
    };
    readonly "leading-desktop-section": {
        readonly value: "34px";
        readonly group: "type";
        readonly use: "";
        readonly decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)";
    };
    readonly "text-desktop-subsection": {
        readonly value: "22px";
        readonly group: "type";
        readonly use: "desktop: subsection";
        readonly decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)";
    };
    readonly "leading-desktop-subsection": {
        readonly value: "28px";
        readonly group: "type";
        readonly use: "";
        readonly decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)";
    };
    readonly "text-desktop-lead": {
        readonly value: "20px";
        readonly group: "type";
        readonly use: "desktop: lead";
        readonly decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)";
    };
    readonly "leading-desktop-lead": {
        readonly value: "26px";
        readonly group: "type";
        readonly use: "";
        readonly decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)";
    };
    readonly "text-desktop-body": {
        readonly value: "17px";
        readonly group: "type";
        readonly use: "desktop: body";
        readonly decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)";
    };
    readonly "leading-desktop-body": {
        readonly value: "24px";
        readonly group: "type";
        readonly use: "";
        readonly decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)";
    };
    readonly "text-desktop-label": {
        readonly value: "15px";
        readonly group: "type";
        readonly use: "desktop: label";
        readonly decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)";
    };
    readonly "leading-desktop-label": {
        readonly value: "20px";
        readonly group: "type";
        readonly use: "";
        readonly decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)";
    };
    readonly "text-desktop-caption": {
        readonly value: "13px";
        readonly group: "type";
        readonly use: "desktop: caption";
        readonly decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)";
    };
    readonly "leading-desktop-caption": {
        readonly value: "18px";
        readonly group: "type";
        readonly use: "";
        readonly decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)";
    };
    readonly "weight-head": {
        readonly value: "600";
        readonly group: "type";
        readonly use: "heads";
        readonly decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)";
    };
    readonly "weight-body": {
        readonly value: "400";
        readonly group: "type";
        readonly use: "body and lead";
        readonly decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)";
    };
    readonly "weight-label": {
        readonly value: "500";
        readonly group: "type";
        readonly use: "labels";
        readonly decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)";
    };
    readonly "header-h": {
        readonly value: "56px";
        readonly group: "size";
        readonly use: "shell header";
    };
    readonly target: {
        readonly value: "44px";
        readonly group: "size";
        readonly use: "smallest hit area";
    };
    readonly "btn-primary-h-phone": {
        readonly value: "48px";
        readonly group: "size";
        readonly use: "primary button on phones";
    };
    readonly "btn-primary-h": {
        readonly value: "44px";
        readonly group: "size";
        readonly use: "primary button elsewhere";
    };
    readonly "radius-pill": {
        readonly value: "9999px";
        readonly group: "radius";
        readonly use: "buttons on collectors' sites";
    };
    readonly "radius-console": {
        readonly value: "8px";
        readonly group: "radius";
        readonly use: "consoles";
    };
    readonly "radius-card": {
        readonly value: "12px";
        readonly group: "radius";
        readonly use: "cards";
    };
    readonly "space-1": {
        readonly value: "4px";
        readonly group: "space";
        readonly use: "";
        readonly decided: "main session, 15 December 2026 (Q-HK-2)";
    };
    readonly "space-2": {
        readonly value: "8px";
        readonly group: "space";
        readonly use: "";
        readonly decided: "main session, 15 December 2026 (Q-HK-2)";
    };
    readonly "space-3": {
        readonly value: "12px";
        readonly group: "space";
        readonly use: "";
        readonly decided: "main session, 15 December 2026 (Q-HK-2)";
    };
    readonly "space-4": {
        readonly value: "16px";
        readonly group: "space";
        readonly use: "phone gutter";
        readonly decided: "main session, 15 December 2026 (Q-HK-2)";
    };
    readonly "space-5": {
        readonly value: "24px";
        readonly group: "space";
        readonly use: "";
        readonly decided: "main session, 15 December 2026 (Q-HK-2)";
    };
    readonly "space-6": {
        readonly value: "32px";
        readonly group: "space";
        readonly use: "desktop gutter";
        readonly decided: "main session, 15 December 2026 (Q-HK-2)";
    };
    readonly "space-7": {
        readonly value: "48px";
        readonly group: "space";
        readonly use: "";
        readonly decided: "main session, 15 December 2026 (Q-HK-2)";
    };
    readonly "space-8": {
        readonly value: "64px";
        readonly group: "space";
        readonly use: "";
        readonly decided: "main session, 15 December 2026 (Q-HK-2)";
    };
    readonly "layer-raised": {
        readonly value: "10";
        readonly group: "layer";
        readonly use: "sticky action bar";
        readonly decided: "main session, 15 December 2026 (Q-HK-3)";
    };
    readonly "layer-header": {
        readonly value: "20";
        readonly group: "layer";
        readonly use: "shell header";
        readonly decided: "main session, 15 December 2026 (Q-HK-3)";
    };
    readonly "layer-tabbar": {
        readonly value: "30";
        readonly group: "layer";
        readonly use: "bottom tabs";
        readonly decided: "main session, 15 December 2026 (Q-HK-3)";
    };
    readonly "layer-sheet": {
        readonly value: "40";
        readonly group: "layer";
        readonly use: "sheets, drawers, popovers";
        readonly decided: "main session, 15 December 2026 (Q-HK-3)";
    };
    readonly "layer-toast": {
        readonly value: "50";
        readonly group: "layer";
        readonly use: "toasts, above the tab bar";
        readonly decided: "main session, 15 December 2026 (Q-HK-3)";
    };
    readonly fast: {
        readonly value: "120ms";
        readonly group: "motion";
        readonly use: "v0.1";
    };
    readonly base: {
        readonly value: "200ms";
        readonly group: "motion";
        readonly use: "v0.1";
    };
    readonly slow: {
        readonly value: "320ms";
        readonly group: "motion";
        readonly use: "v0.1";
    };
    readonly ease: {
        readonly value: "cubic-bezier(.2,.7,.2,1)";
        readonly group: "motion";
        readonly use: "v0.1";
    };
    readonly press: {
        readonly value: "80ms";
        readonly group: "motion";
        readonly use: "touch-down feedback, 0 to 80 ms";
        readonly reduced: "0ms";
    };
    readonly "press-scale": {
        readonly value: "0.97";
        readonly group: "motion";
        readonly use: "scale on touch-down";
        readonly reduced: "1";
    };
    readonly release: {
        readonly value: "120ms";
        readonly group: "motion";
        readonly use: "release, with ease-standard";
    };
    readonly "ease-standard": {
        readonly value: "cubic-bezier(0.2, 0, 0, 1)";
        readonly group: "motion";
        readonly use: "release and shared element";
    };
    readonly shared: {
        readonly value: "280ms";
        readonly group: "motion";
        readonly use: "shared element transition";
        readonly reduced: "120ms";
    };
    readonly "sheet-open": {
        readonly value: "320ms";
        readonly group: "motion";
        readonly use: "sheet open";
        readonly reduced: "120ms";
    };
    readonly "ease-sheet-open": {
        readonly value: string;
        readonly group: "motion";
        readonly use: "critically damped spring, no overshoot";
        readonly reduced: "linear";
    };
    readonly "sheet-close": {
        readonly value: "220ms";
        readonly group: "motion";
        readonly use: "sheet close";
        readonly reduced: "120ms";
    };
    readonly "ease-sheet-close": {
        readonly value: "cubic-bezier(0.4, 0, 1, 1)";
        readonly group: "motion";
        readonly use: "sheet close";
        readonly reduced: "linear";
    };
    readonly "reveal-turn": {
        readonly value: "600ms";
        readonly group: "motion";
        readonly use: "Buka nilai: slab turns back to front";
        readonly reduced: "0ms";
    };
    readonly "reveal-settle": {
        readonly value: "200ms";
        readonly group: "motion";
        readonly use: "Buka nilai: grade label settles";
        readonly reduced: "120ms";
    };
    readonly "ease-reveal": {
        readonly value: "cubic-bezier(0.2, 0, 0, 1)";
        readonly group: "motion";
        readonly use: "Buka nilai";
        readonly decided: "main session, 15 December 2026 (Q-HK-4)";
    };
    readonly "fade-reduced": {
        readonly value: "120ms";
        readonly group: "motion";
        readonly use: "the cross-fade under reduced motion";
    };
    readonly "tilt-max": {
        readonly value: "6deg";
        readonly group: "motion";
        readonly use: "slab viewer tilt";
        readonly reduced: "0deg";
    };
    readonly "neutral-50": TokenDef;
    readonly "neutral-100": TokenDef;
    readonly "neutral-200": TokenDef;
    readonly "neutral-300": TokenDef;
    readonly "neutral-400": TokenDef;
    readonly "neutral-500": TokenDef;
    readonly "neutral-600": TokenDef;
    readonly "neutral-700": TokenDef;
    readonly "neutral-800": TokenDef;
    readonly "neutral-900": TokenDef;
    readonly "neutral-950": TokenDef;
    readonly "action-50": TokenDef;
    readonly "action-100": TokenDef;
    readonly "action-200": TokenDef;
    readonly "action-300": TokenDef;
    readonly "action-400": TokenDef;
    readonly "action-500": TokenDef;
    readonly "action-600": TokenDef;
    readonly "action-700": TokenDef;
    readonly "action-800": TokenDef;
    readonly "action-900": TokenDef;
    readonly "action-950": TokenDef;
    readonly paper: {
        readonly value: "#F7F4F0";
        readonly group: "colour";
        readonly use: "page background";
    };
    readonly card: {
        readonly value: "#FFFFFF";
        readonly group: "colour";
        readonly use: "tiles, sheets, inputs";
    };
    readonly bone: {
        readonly value: "#EDE9DE";
        readonly group: "colour";
        readonly use: "slab photo backdrop, quiet bands, footer";
    };
    readonly ink: {
        readonly value: "#151716";
        readonly group: "colour";
        readonly use: "text, icons, secondary buttons";
    };
    readonly "ink-quiet": {
        readonly value: "#5F5E5A";
        readonly group: "colour";
        readonly use: "meta text and captions";
    };
    readonly action: {
        readonly value: "#C21F32";
        readonly group: "colour";
        readonly use: "the one primary button, links in running text, sale price";
    };
    readonly "action-press": {
        readonly value: "#A11A2A";
        readonly group: "colour";
        readonly use: "pressed action red (board canvas name: action-red-pressed), focus ring";
        readonly decided: "Ade, 15 December 2026 (Q-HK-1, shell board approval)";
    };
    readonly signal: {
        readonly value: "#ED3341";
        readonly group: "colour";
        readonly use: "wordmark and graphic marks only, never text";
    };
    readonly line: {
        readonly value: "#D6D1C4";
        readonly group: "colour";
        readonly use: "dividers only (decorative)";
    };
    readonly "field-border": {
        readonly value: "#857F73";
        readonly group: "colour";
        readonly use: "inputs and checkboxes (3:1)";
    };
    readonly good: {
        readonly value: "#1F7A4D";
        readonly group: "colour";
        readonly use: "Tersedia, Lunas, grades back";
    };
    readonly wait: {
        readonly value: "#9A5B00";
        readonly group: "colour";
        readonly use: "Menunggu pembayaran, Di PSA";
    };
    readonly "amber-tint": {
        readonly value: "#FFF4DE";
        readonly group: "colour";
        readonly use: "warning band behind wait text (v0.1)";
    };
    readonly "amber-line": {
        readonly value: "#F2DCA8";
        readonly group: "colour";
        readonly use: "warning band border (v0.1)";
    };
    readonly "green-tint": {
        readonly value: "#E9F8EF";
        readonly group: "colour";
        readonly use: "success band behind good text (v0.1)";
    };
    readonly "warning-text-aaa": {
        readonly value: "#6B4500";
        readonly group: "colour";
        readonly use: "warning text at AAA (UD-03), Gelar and Loyalty";
    };
};
type TokenName = keyof typeof definitions;
declare const tokenDefinitions: Readonly<Record<TokenName, TokenDef>>;
/** Every token and its resolved value. v0.1 names are kept and carry their v0.2 values. */
declare const tokens: Record<TokenName, string>;
/** Tokens whose values were not decided, with the STATUS.md question that settles each. */
declare const provisionalTokens: Partial<Record<TokenName, string>>;
/** Text and icon pairs from the direction doc (15 December 2026), each with the ratio it must reach. */
interface ContrastPair {
    fg: TokenName | "#FFFFFF";
    bg: TokenName;
    kind: "text" | "icon" | "border";
    /** Ratio quoted in the doc, where it quotes one. */
    doc?: number;
}
declare const contrastPairs: readonly ContrastPair[];
/**
 * Pairs that must never carry text. Signal red is 4.1:1 on white (doc); good and wait fall
 * under 4.5:1 on bone, so status words sit on paper, card or their own tint.
 */
declare const notForText: readonly {
    fg: TokenName | "#FFFFFF";
    bg: TokenName;
}[];
type ProductKey = "kultura" | "kult" | "kios" | "fancon" | "floorpass" | "gelar" | "fangir" | "fanhub";
interface AccentPreset {
    /** Value of --k-accent. */
    accent: string;
    /** Value of --k-on-accent. */
    onAccent: string;
    /**
     * The pair that carries text at body and button sizes. For the red presets the accent
     * (signal red) is a fill and large-type colour only; text-size red uses action red.
     */
    textPair: {
        bg: string;
        fg: string;
    };
}
declare const productPresets: Record<Exclude<ProductKey, "fanhub">, AccentPreset> & {
    fanhub: null;
};
/** Retired colours (with their leading #) and the v0.2 token that replaces each. */
declare const legacyColourMap: Record<string, TokenName>;

interface RetiredColour {
    /** Six hex digits, upper case, no #. */
    hex: string;
    /** Where it was used. */
    was: string;
    /** The v0.2 token that replaces it. */
    replacement: string;
}
declare const RETIRED_COLOURS: readonly RetiredColour[];
interface RetiredColourFinding {
    line: number;
    hex: string;
    found: string;
}
interface FindRetiredOptions {
    /**
     * Read 3 and 4 digit hex (the short form of the retired grey). Default true. The sweeps
     * turn it off for Markdown, where an issue number of three nines would read as a colour.
     */
    shortForms?: boolean;
}
/** Text files where a short hex is prose (an issue number), not a colour. */
declare const PROSE_FILE: RegExp;
/** Every retired colour in `text`, written as #hex (any case, short or with alpha) or rgb(). */
declare function findRetiredColours(text: string, opts?: FindRetiredOptions): RetiredColourFinding[];

interface NuxtUiVariable {
    value: string;
    provisional?: string;
    decided?: string;
}
/** Nuxt UI semantic variables and the kit value each takes. Light only. */
declare const nuxtUiVariables: Readonly<Record<string, NuxtUiVariable>>;
/** Page background for back offices: white cards sit on paper (Q-HK-7). */
declare const nuxtUiPageBackground = "var(--k-paper)";
/**
 * Merge into app.config.ts, keeping the app's own aliases:
 * `defineAppConfig({ ui: { colors: { ...nuxtUiAppConfig.ui.colors, ...ownAliases } } })`.
 * Primary and neutral name the kit's own scales (k-action, k-neutral, in theme.css); secondary,
 * error and info use the neutral, as errors are ink (Q-HK-6). Success and warning keep
 * Tailwind's green and amber scales; their main colour comes from --ui-success and --ui-warning.
 */
declare const nuxtUiAppConfig: {
    readonly ui: {
        readonly colors: {
            readonly primary: "k-action";
            readonly secondary: "k-neutral";
            readonly success: "green";
            readonly warning: "amber";
            readonly error: "k-neutral";
            readonly info: "k-neutral";
            readonly neutral: "k-neutral";
        };
    };
};
/** The decision behind the app.config palettes above. */
declare const nuxtUiAppConfigDecision = "main session, 15 December 2026 (Q-HK-5)";

/** `from` mixed toward `to` by t (0 keeps `from`), in OKLab. */
declare function mix(from: string, to: string, t: number): string;
declare const SHADES: readonly ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"];
type Shade = (typeof SHADES)[number];
/** Action red: 600 is action, 700 is action-press; lighter shades toward white, darker toward ink. */
declare function actionScale(action: string, press: string, ink: string): Record<Shade, string>;
/** Warm neutral through paper (50), bone (100), line (200), field border (400), quiet ink (600) and ink (900). */
declare function neutralScale(c: {
    paper: string;
    bone: string;
    line: string;
    field: string;
    quiet: string;
    ink: string;
}): Record<Shade, string>;

/** tokens.css: custom properties, the reduced-motion values and the product presets. */
declare function emitTokensCss(): string;
/** theme.css: tokens.css plus a Tailwind 4 `@theme inline` block that maps utilities to them. */
declare function emitTailwindTheme(): string;
/** nuxt-ui.css: tokens.css plus the Nuxt UI 4 variables set to the kit tokens. */
declare function emitNuxtUiCss(): string;

declare function hexToRgb(hex: string): [number, number, number];
declare function relativeLuminance(hex: string): number;
declare function contrastRatio(a: string, b: string): number;
/** AA thresholds: 4.5 for body text, 3 for large text (24 px, or 18.66 px bold) and UI fills. */
declare const AA_TEXT = 4.5;
declare const AA_LARGE = 3;

type ButtonSize = "hero" | "default" | "compact";
type ButtonVariant = "primary" | "secondary" | "ghost" | "accent" | "danger";
type ButtonShape = "pill" | "console";
interface ButtonClassOptions {
    size?: ButtonSize;
    variant?: ButtonVariant;
    shape?: ButtonShape;
    /** Mono caps label. Only takes effect with the compact size. */
    mono?: boolean;
}
declare const BUTTON_SIZES: ButtonSize[];
declare const BUTTON_VARIANTS: ButtonVariant[];
declare const BUTTON_SHAPES: ButtonShape[];
declare function buttonClass({ size, variant, shape, mono }?: ButtonClassOptions): string;

interface EcosystemLink {
    key: string;
    label: string;
    href: string;
}
interface FooterStripOptions {
    /** Key of the product rendering the strip; its own link is hidden. */
    current?: string | null;
    /** Legal entity line, e.g. "PT Kultura Digital Kreasi, Jakarta". */
    entity?: string | null;
    /** "id" (default) or "en". */
    lang?: string | null;
    /** "bone" puts the strip on bone with ink text (store and grading, Q-HK-9). Default: signal red. */
    band?: string | null;
}
/** Strip bands other than the signal red default. */
type FooterStripBand = "bone";
declare function normaliseBand(band: string | null | undefined): FooterStripBand | null;
interface FooterStripModel {
    lang: "id" | "en";
    line: string;
    navLabel: string;
    links: EcosystemLink[];
    entity: string | null;
}
declare const ecosystemLinks: readonly EcosystemLink[];
declare function normaliseLang(lang: string | null | undefined): "id" | "en";
declare function footerStripModel(opts?: FooterStripOptions): FooterStripModel;
/** Inner markup of the strip. Used by the element and by server renderers outside React. */
declare function renderFooterStripInner(model: FooterStripModel): string;
/** Full element markup, ready for server rendering. */
declare function renderFooterStripHTML(opts?: FooterStripOptions): string;

declare const colourNames: readonly ["red-500", "red-700", "red-800", "ink", "paper", "surface", "line", "muted", "amber-text", "amber-tint", "amber-line", "green", "green-tint", "accent", "on-accent", "card", "bone", "ink-quiet", "action", "action-press", "signal", "field-border", "good", "wait", "warning-text-aaa"];
declare const houseKitPreset: {
    theme: {
        extend: {
            colors: {
                k: Record<(typeof colourNames)[number], string>;
            };
            fontFamily: {
                k: string[];
                "k-mono": string[];
            };
            fontSize: {
                "k-display": [string, Record<string, string>];
                "k-display-sm": [string, Record<string, string>];
                "k-h1": [string, Record<string, string>];
                "k-h1-sm": [string, Record<string, string>];
                "k-h2": [string, Record<string, string>];
                "k-h2-sm": [string, Record<string, string>];
                "k-h3": [string, Record<string, string>];
                "k-h3-sm": [string, Record<string, string>];
                "k-body": [string, Record<string, string>];
                "k-body-sm": [string, Record<string, string>];
                "k-small": [string, Record<string, string>];
                "k-label": [string, Record<string, string>];
            };
            borderRadius: {
                "k-pill": string;
                "k-console": string;
                "k-card": string;
            };
            transitionDuration: {
                "k-fast": string;
                "k-base": string;
                "k-slow": string;
            };
            transitionTimingFunction: {
                k: string;
            };
            screens: {
                "k-desktop": string;
            };
        };
    };
};

interface CardViewerMarkupOptions {
    src: string;
    alt: string;
    back?: string;
    kind?: CardKind;
    sheen?: Sheen;
    maxTilt?: number;
    eager?: boolean;
    /** Slab label text (kind="slab"). */
    label?: string;
    width?: number;
    height?: number;
}
/** Inner HTML of the element: stage, card, front face and (with a back) the back face. */
declare function renderCardViewerInner(o: CardViewerMarkupOptions): string;
/** Host attributes the element would set itself, so upgrading changes nothing visible. */
declare function cardViewerHostAttributes(o: CardViewerMarkupOptions): Record<string, string>;
/** The whole element as an HTML string, for templates that cannot run React. */
declare function renderCardViewerHTML(o: CardViewerMarkupOptions): string;

export { AA_LARGE, AA_TEXT, BUTTON_SHAPES, BUTTON_SIZES, BUTTON_VARIANTS, KIT_VERSION, PROSE_FILE, RETIRED_COLOURS, SHADES, actionScale, buttonClass, cardViewerHostAttributes, contrastPairs, contrastRatio, ecosystemLinks, emitNuxtUiCss, emitTailwindTheme, emitTokensCss, findRetiredColours, footerStripModel, hexToRgb, houseKitPreset, legacyColourMap, mix, neutralScale, normaliseBand, normaliseLang, notForText, nuxtUiAppConfig, nuxtUiAppConfigDecision, nuxtUiPageBackground, nuxtUiVariables, productPresets, provisionalTokens, relativeLuminance, renderCardViewerHTML, renderCardViewerInner, renderFooterStripHTML, renderFooterStripInner, tokenDefinitions, tokens };
export type { AccentPreset, ButtonClassOptions, ButtonShape, ButtonSize, ButtonVariant, CardViewerMarkupOptions, ContrastPair, EcosystemLink, FindRetiredOptions, FooterStripBand, FooterStripModel, FooterStripOptions, NuxtUiVariable, ProductKey, RetiredColour, RetiredColourFinding, Shade, TokenDef, TokenGroup, TokenName };
