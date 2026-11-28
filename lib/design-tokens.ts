/**
 * Design tokens extracted strictly from the 7 approved Northeast Rider Festival mockups
 * and PRD.md. Used as the single source of truth alongside app/globals.css.
 */

export const COLORS = {
  /** Base dark midnight canvas (#070B14) */
  bgBase: "#070B14",
  /** Deep slate blue atmospheric shadow */
  bgDeep: "#0C1526",
  /** Elevated dark card fallback when backdrop-filter is unsupported */
  bgFallback: "rgba(10, 16, 30, 0.94)",
  /** Warm amber CTA, headlamp glow, Most Popular rim */
  amber: "#FFB347",
  amberDeep: "#F5820D",
  /** Neon magenta banner, headline underline bar, accent stripe */
  magenta: "#FF2E88",
  /** Electric teal/cyan rim light, active tab glow, FAQ/card indicator */
  teal: "#2EE6D6",
  /** Primary crisp off-white display & body text */
  textPrimary: "#F5F7FA",
  /** Secondary cool slate body text */
  textSecondary: "#B6C4D8",
  /** Muted label / uppercase tracking text */
  textMuted: "#7E90A8",
} as const;

export const TYPOGRAPHY = {
  displayFontVar: "--font-display",
  bodyFontVar: "--font-sans",
  displayTracking: "0.06em",
  labelTracking: "0.14em",
} as const;

export const RADIUS = {
  nav: "20px",
  card: "18px",
  tile: "14px",
  pill: "9999px",
  button: "12px",
} as const;

export const GLASS_SPEC = {
  blurDesktopPx: 14,
  blurMobilePx: 8,
  blurMobileFallbackPx: 6,
  maxPanelsInView: 4,
  floatDistancePx: 6,
  floatDurationSec: 6,
  maxTiltDeg: 6,
  borderDefault: "rgba(255, 255, 255, 0.18)",
  borderTopHighlight: "rgba(255, 255, 255, 0.38)",
  innerScrim: "rgba(7, 11, 20, 0.56)",
} as const;

export const HEADER_LAYOUT = {
  maxWidth: "1320px",
  heightDesktopPx: 68,
  topOffsetPx: 18,
  tabGapPx: 28,
} as const;

export const SECTION_GRADIENT_FALLBACKS = {
  hero:
    "radial-gradient(ellipse 75% 55% at 72% 62%, rgba(255, 179, 71, 0.24) 0%, transparent 60%), radial-gradient(ellipse 55% 45% at 88% 28%, rgba(255, 46, 136, 0.18) 0%, transparent 65%), radial-gradient(ellipse 80% 70% at 25% 20%, rgba(46, 230, 214, 0.16) 0%, transparent 65%), linear-gradient(180deg, #070B14 0%, #0B1528 52%, #070B14 100%)",
  festival:
    "radial-gradient(ellipse 65% 50% at 62% 52%, rgba(255, 46, 136, 0.22) 0%, transparent 62%), radial-gradient(ellipse 55% 45% at 32% 48%, rgba(46, 230, 214, 0.18) 0%, transparent 60%), radial-gradient(ellipse 40% 35% at 78% 72%, rgba(255, 179, 71, 0.16) 0%, transparent 60%), linear-gradient(180deg, #070B14 0%, #0D162B 55%, #070B14 100%)",
  experiences:
    "radial-gradient(ellipse 60% 45% at 85% 60%, rgba(255, 46, 136, 0.22) 0%, transparent 60%), radial-gradient(ellipse 55% 45% at 18% 68%, rgba(255, 179, 71, 0.16) 0%, transparent 60%), radial-gradient(ellipse 70% 50% at 52% 20%, rgba(46, 230, 214, 0.15) 0%, transparent 65%), linear-gradient(180deg, #070B14 0%, #0B172A 55%, #070B14 100%)",
  routes:
    "radial-gradient(ellipse 65% 55% at 58% 48%, rgba(255, 179, 71, 0.18) 0%, transparent 60%), radial-gradient(ellipse 75% 60% at 35% 30%, rgba(46, 230, 214, 0.16) 0%, transparent 65%), linear-gradient(180deg, #070B14 0%, #091826 50%, #070B14 100%)",
  camp:
    "radial-gradient(ellipse 55% 45% at 68% 78%, rgba(255, 179, 71, 0.24) 0%, transparent 58%), radial-gradient(ellipse 45% 40% at 48% 82%, rgba(255, 46, 136, 0.22) 0%, transparent 60%), radial-gradient(ellipse 75% 50% at 30% 22%, rgba(46, 230, 214, 0.12) 0%, transparent 65%), linear-gradient(180deg, #070B14 0%, #0C1526 55%, #070B14 100%)",
  tickets:
    "radial-gradient(ellipse 65% 45% at 64% 34%, rgba(255, 46, 136, 0.22) 0%, transparent 62%), radial-gradient(ellipse 55% 45% at 36% 78%, rgba(255, 179, 71, 0.18) 0%, transparent 62%), radial-gradient(ellipse 50% 40% at 22% 40%, rgba(46, 230, 214, 0.14) 0%, transparent 60%), linear-gradient(180deg, #070B14 0%, #0B1324 52%, #070B14 100%)",
  info:
    "radial-gradient(ellipse 75% 55% at 50% 24%, rgba(46, 230, 214, 0.14) 0%, transparent 65%), radial-gradient(ellipse 55% 40% at 76% 62%, rgba(255, 179, 71, 0.12) 0%, transparent 60%), linear-gradient(180deg, #060A12 0%, #091322 55%, #05080F 100%)",
} as const;
