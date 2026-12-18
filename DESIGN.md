# Matpriser web – design system

Source of truth for values: `tokens/tokens.json` (DTCG). Generated output: `src/styles/tokens.css` (`pnpm tokens`; never edit by hand). `scripts/check-tokens.mjs` fails the build when code references an undefined `--ds-*` variable.

## 1. Brand and personality

| Input | Value |
|---|---|
| Accent | Matpriser orange `#f37920` (app primary `hsl(22.93 92.59% 52.35%)`) |
| Secondary | Peach `#ffdeae`, brown `#7a5a3a` (app auth screen) |
| Neutrals | Warm "sand", never pure grey |
| Font | Manrope Variable (OFL), self-hosted via Fontsource, metric-matched Arial fallback |
| Theme | Light only |
| Materials | Glass for floating chrome; solid surfaces for content |
| Platforms | Static web (Astro → GitHub Pages) |

Adjectives: **warm, clear, quick, trustworthy, a little playful.**

Dials:
- **Energy: calm–medium.** Springs without bounce, except `snappy` (0.1). Motion is felt, not noticed.
- **Softness: high.** Large radii (`xl`–`3xl` on cards and panels), pill buttons.
- **Depth: low–medium.** Hairline plus soft warm shadows. Glass only on chrome.
- **Density: airy.** Section rhythm of 80/128px, content width 1160px.
- **Color: restrained.** Sand carries the page. Orange marks actions, emphasis, glow and one hero panel per page.

## 2. Principles

1. Product first: real app screenshots carry the story. Decoration never competes with them.
2. One accent moment per viewport (hero glow, the CTA panel, a warm card), not everywhere.
3. Content is readable without JS and without motion. Reveals only enhance.
4. Every value comes from a token. If a value is missing, add a token.

## 3. Foundations

- **Color**: 12-step `sand` and `orange` scales, plus `peach` and `green`. Use semantic roles (`color.text.secondary`, `color.accent.text`, …) in components.
  - Orange text uses `accent.text` (orange-11, ≥ 4.5:1 on sand-1).
  - Text on orange is `text.onAccent` (sand-12, ≥ 5:1 across the orange gradient). White on orange-9 is 2.8:1 and is never used.
- **Type** (Manrope):
  - Display 44–88px/800 with −0.045em tracking, fluid with `clamp`.
  - Headings lg/md/sm.
  - Body 17/450/1.6. Lead is fluid at 18–21px.
  - Eyebrow 13/700, uppercase, +0.09em.
  - Tabular figures for numbers.
- **Space**: 4px base (`space.0–14`), with semantic `inset`, `stack`, `gutter` and `section` roles.
- **Radius**: `xs 4` → `3xl 40`, plus `full`. Cards use `2xl`, big panels use `3xl`, buttons use `full`. Nested radius = outer − padding.
- **Shadow**: `sm`, `md` and `lg` are layered warm shadows with a 1px ring. `glow` is the orange halo for CTAs.

## 4. Materials

| Material | Recipe | Use | Fallback |
|---|---|---|---|
| `glass.regular` | blur 20 · saturate 1.6 · sand tint 82% · white 65% edge · `shadow.md` | Floating header pill | `glass.fallback.regular` (sand 95%) |
| `glass.thin` | blur 14 · saturate 1.4 · white 55% · `shadow.lg` | Floating chips over the phone stack | white 94% |

Rules:
- Apply glass with `.glass` / `.glass-thin` only.
- The `@supports` and `prefers-reduced-transparency` fallbacks are built in.
- Never put glass on glass. The mobile menu opens from the glass header, so it uses a solid `surface.default` with `shadow.lg`.
- Never use glass for reading surfaces such as FAQ panels or prose. Those use `surface.default`.
- The header tint is 82% so that nav text keeps ≥ 4.5:1 over the dark Community panel.

### Panels

| Panel | Use |
|---|---|
| Accent panel (orange gradient, `shadow.glow`) | One per page: the download CTA. Focus rings inside it use `text.onAccent`. |
| Inverse panel (`surface.inverse`) | Gives a section contrast and rhythm on long pages (Community). Text uses `text.onInverse` and `text.onInverseMuted`. |
| Warm card (`surface.warm` + `accent.wash`) | At most one per grid, for the lead feature. |

## 5. Motion

| Role | Token |
|---|---|
| Press | `scale.press` 0.97 with `spring.micro` |
| Hover lift / arrows | `spring.snappy` with `distance.lift` / `distance.sm` |
| Accordion, card media | `spring.smooth` (height via `interpolate-size`) |
| Header morph | `duration.morph` and `easing.inOut`. The shape changes first; the glass fades in after `duration.quick`. This is a deliberate exception to "transform and opacity only": one element, triggered once per scroll direction change. |
| Heading reveal | Per character, split at build time (`SplitChars`): blur `motion.blur.enter` → 0, `distance.md` rise, `duration.reveal`, `easing.enter`, staggered by `staggerChar` with the index capped at 24 |
| Block reveal | `up` (`distance.lg`) or `rise` (`distance.xl` and `scale.enter`, no blur on images), staggered by `stagger` and capped at 6. Put `data-reveal` on a wrapper when the element has its own transitions (cards, FAQ items). |
| Page transitions | Cross-document View Transitions: crossfade plus `distance.md`. The logo and header persist (`view-transition-name`). |
| Ambient | Hero blobs drift (`duration.ambient`), chips float (`duration.float`), store marquee (`duration.marquee`, with a pause button and hover pause) |
| Scroll-linked | Hero phones get parallax through `animation-timeline: scroll()` (feature-detected). It uses only `translate` and `rotate`, so it composes with reveals. |
| Feature story | Desktop only (`.js-story`, set before first paint, skipped for reduced motion). The section pins, and scroll progress is scrubbed by `src/scripts/feature-story.ts`. Each step holds, then the next raw screen slides up inside a fixed device frame (`bezel.png` + `screen-mask.png`) while the device moves between one 3D pose per chapter. Two steps push in on a focus point and show a glass chip. Text flips with hysteresis so scroll jitter doesn't flicker. Transforms only. |

Reduced motion:
- `.js-reveal` is never set, so all content is visible at once.
- When the reveal script fails, a 2.5 s fallback in the head removes `.js-reveal`.
- Durations collapse to 1ms.
- Parallax, the marquee and the ambient loops stop. The marquee becomes a wrapped logo grid.
- The feature story does not pin. It shows the same cards as mobile.

Springs are defined as `{ duration, bounce }`. They are generated to `linear()` easings plus settle durations (`--ds-motion-spring-*-duration`).

## 6. Components

| Component | File | Notes |
|---|---|---|
| Header | `src/components/Header.astro` | Transparent at the top. It becomes a glass pill on scroll (hysteresis 24/8px). The mobile menu uses `<details>`. |
| Footer | `src/components/Footer.astro` | Sunken surface |
| Logo | `src/components/Logo.astro` | App icon plus wordmark |
| Button | `.btn`, `.btn--ghost`, `.btn--sm` in `global.css` | Dark pill as primary. Orange is reserved for panels and glow. |
| Store badges | `src/components/StoreBadges.astro` | Official Apple and Google badges per language. Do not restyle them. |
| Phone | `src/components/Phone.astro` | Screenshot exports already include the device frame and shadow on a transparent background. Responsive WebP; `priority` only for the LCP image. |
| Feature story | `src/components/home/Features.astro` | Mobile, tablet, no JS and reduced motion: sticky cards that stack under the header. Desktop: pinned scroll story with a layered device (edge layers, masked display with raw screens, frame on top). |
| FAQ | `src/components/FaqList.astro` | Animated `<details>`, optional exclusive group, hash deep links |
| Page header | `src/components/PageHeader.astro` | Warm gradient intro for subpages |
| Eyebrow / text styles | `.eyebrow`, `.t-*` in `global.css` | |

## 7. Do / don't

- **Do** use `t-heading-*` / `t-display`. **Don't** set font sizes inline.
- **Do** put one orange "moment" per section. **Don't** make every card warm.
- **Do** use glass on chrome that floats over imagery. **Don't** use it on cards, FAQ items or prose.
- **Do** keep hover effects under `(hover: hover) and (pointer: fine)`. Touch devices get press feedback.
- **Don't** use white text on orange-9 (2.8:1).
