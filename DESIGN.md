# Design Brief: JEE LMS SaaS — Premium Glassmorphism

## Purpose & Tone
Premium exam prep for ambitious JEE students. Aspirational, focused, sophisticated. Conveys mastery, progression, and achievement. Visual language emphasizes clarity and intention over decoration.

## Differentiation
Luxury glassmorphism with frosted glass cards, layered transparency, and refined typography. Purple/indigo gradients establish authority; cyan accents signal success and progression. Dark mode only — deep charcoal (L 0.09) backgrounds create premium depth. Every surface has intentional blur and transparency hierarchy.

## Color Palette (OKLCH, Dark Mode)

| Role | Token | Value | Usage |
|------|-------|-------|-------|
| Background | `--background` | `0.09 0 0` | Deep charcoal page base |
| Foreground | `--foreground` | `0.95 0 0` | High-contrast text |
| Card | `--card` | `0.15 0.02 260` | Frosted glass cards, 30% opacity base |
| Primary | `--primary` | `0.65 0.25 280` | Bright purple — CTAs, highlights, badges |
| Secondary | `--secondary` | `0.55 0.2 265` | Deep purple — headers, accents |
| Accent | `--accent` | `0.7 0.2 180` | Cyan — streaks, success, progress bars |
| Destructive | `--destructive` | `0.65 0.19 22` | Red — warnings, rejections |
| Border | `--border` | `0.25 0.02 260` | Subtle purple-tinted borders |

## Typography

| Layer | Font | Scale | Usage |
|-------|------|-------|-------|
| Display | General Sans | 2.5rem–3rem | Headers, achievement badges, CTAs |
| Body | Lora | 1rem–1.125rem | Question text, descriptions, long-form content |
| Mono | JetBrains Mono | 0.875rem–1rem | Code snippets, question IDs, timestamps, numbers |

## Structural Zones

| Zone | Treatment | Details |
|------|-----------|---------|
| Header/Nav | Glass (30% opacity) | `bg-card/30 backdrop-blur-md`, purple border-bottom, elevated shadow |
| Content Cards | Glass (40% opacity) | `bg-card/40 backdrop-blur-lg`, interactive hover states with primary glow |
| Input Fields | Glass (20% opacity) | `bg-card/20 backdrop-blur-sm`, purple focus ring |
| Footer | Muted (10% opacity) | `bg-muted/10 backdrop-blur-sm`, minimal visual weight |
| Modals/Popovers | Glass (40% opacity) | `bg-card/40 backdrop-blur-lg`, elevated shadow-glass-elevated |

## Spacing & Rhythm
Density increases with interaction depth. Padding: 1rem (sm cards), 1.5rem (md containers), 2rem (lg sections). Gaps: 0.5rem (tight), 1rem (standard), 1.5rem (breathing). Border-radius: 16–24px on cards, 8–12px on inputs, full on badges.

## Component Patterns
- **Buttons**: Primary (gradient-primary), secondary (glass + purple text), ghost (text only). All use transition-smooth on hover.
- **Cards**: Glass base with hover elevation (shadow-glass-elevated), optional border highlight on focus.
- **Progress Bars**: Gradient from secondary to accent, subtle pulse-glow animation.
- **Badges**: Display font, small caps, gradient background with white text.
- **Tables**: Alternating row backgrounds (card/10, card/5), glass headers with sticky positioning.

## Motion & Animation
- **Entrance**: fade-in (0.3s) on page load, slide-up (0.4s) on card reveal.
- **Micro-interactions**: 0.2s transitions on hover (opacity, shadow lift, color shift).
- **Continuous**: pulse-glow (2s loop) on active progress, new achievement badges.
- **Choreography**: Staggered animations for lists (100ms offset per item).

## Constraints
- No grayscale palettes or neutral-only designs — every surface carries color identity.
- No heavy shadows or neon glows — subtlety over noise.
- No arbitrary animations — every motion serves user feedback.
- Mobile-first responsive (sm, md, lg breakpoints).
- Dark mode only; no light mode variant.

## Signature Detail
Glassmorphism hierarchy: Each layer (background → card → input → popover) has progressively higher opacity (30% → 40% → 50%) and blur intensity. Purple chroma varies subtly by depth. This creates premium visual depth without gaudiness. Combined with smooth transitions and intentional spacing, the result is premium, focused, and distinctly not generic.
