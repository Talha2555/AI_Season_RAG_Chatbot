---
name: Lumina Synthetica
colors:
  surface: '#0f131c'
  surface-dim: '#0f131c'
  surface-bright: '#353943'
  surface-container-lowest: '#0a0e17'
  surface-container-low: '#181b25'
  surface-container: '#1c1f29'
  surface-container-high: '#262a34'
  surface-container-highest: '#31353f'
  on-surface: '#dfe2ef'
  on-surface-variant: '#c7c4d7'
  inverse-surface: '#dfe2ef'
  inverse-on-surface: '#2c303a'
  outline: '#908fa0'
  outline-variant: '#464554'
  surface-tint: '#c0c1ff'
  primary: '#c0c1ff'
  on-primary: '#1000a9'
  primary-container: '#8083ff'
  on-primary-container: '#0d0096'
  inverse-primary: '#494bd6'
  secondary: '#4edea3'
  on-secondary: '#003824'
  secondary-container: '#00a572'
  on-secondary-container: '#00311f'
  tertiary: '#d0bcff'
  on-tertiary: '#3c0091'
  tertiary-container: '#a078ff'
  on-tertiary-container: '#340080'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#e9ddff'
  tertiary-fixed-dim: '#d0bcff'
  on-tertiary-fixed: '#23005c'
  on-tertiary-fixed-variant: '#5516be'
  background: '#0f131c'
  on-background: '#dfe2ef'
  surface-variant: '#31353f'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  code-sm:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  gutter: 20px
  margin-mobile: 16px
  margin-desktop: 64px
---

## Brand & Style
The design system embodies a professional, technical aesthetic tailored for the AI Season Knowledge Assistant. The brand personality is precise, intelligent, and authoritative, evoking an emotional response of clarity and cutting-edge reliability. 

The style is a fusion of **Modern Corporate** and **Geist-inspired Minimalism**, focusing on high-density information layouts that remain legible and breathable. Visual interest is generated through purposeful color accents rather than decorative flourishes. The interface prioritizes the "developer-centric" feel, utilizing monospaced-adjacent proportions and a structured grid to signal algorithmic precision.

## Colors
The palette is anchored in a deep **Slate-950** (#090d16) background to maximize contrast for the primary **Indigo** (#6366f1) and **Emerald** (#10b981) accents. 

- **Primary (Indigo):** Used for primary actions, focus states, and active AI processing indicators.
- **Secondary (Emerald):** Reserved for success states, completed knowledge syncs, and positive growth metrics.
- **Surface (Slate-800):** Defined for card backgrounds and elevated containers to provide a subtle lift from the base layer.
- **Typography:** Uses high-contrast Off-White (#f8fafc) for headings and Slate-300 (#cbd5e1) for body text to ensure maximum readability in low-light environments.

## Typography
This design system utilizes **Geist** across all levels to maintain a cohesive, technical feel. The typeface’s geometric purity and generous x-height support the high-contrast requirements of the AI Knowledge Assistant. 

Headlines utilize tighter letter spacing and heavier weights to command attention. Labels and small metadata should use the uppercase styling with slight tracking to differentiate from body copy. For AI-generated snippets or data values, ensure the use of the font's more technical features (tabular numerals) where available.

## Layout & Spacing
The layout follows a **Fluid Grid** system with a focus on logical containment. 

- **Desktop:** 12-column grid with a maximum content width of 1440px. 
- **Tablet:** 8-column grid with 24px margins.
- **Mobile:** 4-column grid with 16px margins.

Spacing follows a strict 4px / 8px baseline rhythm to reinforce the technical nature of the product. Vertical rhythm is critical; use `lg` (24px) spacing between distinct content sections and `md` (16px) for internal card padding.

## Elevation & Depth
In this dark-themed system, depth is communicated through **Tonal Layers** and **Low-contrast Outlines** rather than heavy shadows.

- **Level 0 (Background):** #090d16 - The base canvas.
- **Level 1 (Cards/Panels):** #1e293b - Subtly elevated with a 1px solid border of #334155.
- **Level 2 (Modals/Popovers):** #1e293b - Elevated with a soft, 20% opacity black shadow (0px 10px 30px) and a slightly brighter border (#475569).

Interactive elements like buttons should feel "set into" or "raised from" the surface using 1px internal strokes (top-light) to simulate a technical, machined finish.

## Shapes
Following the "ROUND_FOUR" requirement, the design system utilizes a **Rounded** shape language.

- **Standard Components:** 0.5rem (8px) for buttons, input fields, and small tags.
- **Large Components:** 1rem (16px) for cards and main content containers.
- **Extra Large:** 1.5rem (24px) for featured hero sections or oversized promotional modals.

This roundedness softens the technical edge of the dark theme, making the AI assistant feel more accessible and user-friendly.

## Components

### Buttons
- **Primary:** Solid Indigo (#6366f1) with white text. High-contrast hover state with a slight brightness increase.
- **Secondary:** Ghost style with #334155 border and #f8fafc text.
- **Success:** Solid Emerald (#10b981) for final confirmations or "Complete" actions.

### Input Fields
Background should match the surface color (#1e293b) with a 1px border (#334155). On focus, the border transitions to Primary Indigo with a subtle 2px outer glow.

### Cards
Cards are the primary organizational unit. They feature the #1e293b background and a #334155 border. For AI-generated insight cards, use a 2px left-accent border in Indigo.

### Badges/Chips
Small, rounded-full components. Use Emerald backgrounds with dark-slate text for "Knowledge Synced" and Indigo for "Active Processing."

### Lists
Lists should feature 1px Slate-800 dividers. Hover states for list items should use a subtle background shift to #2d3748.

### Progress Indicators
Use thin, 4px height bars. The track should be Slate-800 and the indicator should be a gradient from Indigo to Emerald to signify "processing to completion."