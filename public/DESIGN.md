---
name: Sonic Developer Portfolio
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#bbcbb8'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#859583'
  outline-variant: '#3c4a3c'
  surface-tint: '#34e36a'
  primary: '#4cf479'
  on-primary: '#003913'
  primary-container: '#1ed760'
  on-primary-container: '#005721'
  inverse-primary: '#006e2c'
  secondary: '#95ccff'
  on-secondary: '#003352'
  secondary-container: '#0072b0'
  on-secondary-container: '#e7f1ff'
  tertiary: '#97e1fe'
  on-tertiary: '#003544'
  tertiary-container: '#7bc5e1'
  on-tertiary-container: '#005266'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#69ff89'
  primary-fixed-dim: '#34e36a'
  on-primary-fixed: '#002108'
  on-primary-fixed-variant: '#00531f'
  secondary-fixed: '#cde5ff'
  secondary-fixed-dim: '#95ccff'
  on-secondary-fixed: '#001d32'
  on-secondary-fixed-variant: '#004a75'
  tertiary-fixed: '#b8eaff'
  tertiary-fixed-dim: '#87d1ed'
  on-tertiary-fixed: '#001f28'
  on-tertiary-fixed-variant: '#004d61'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display:
    fontFamily: Be Vietnam Pro
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Be Vietnam Pro
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1200px
  gutter: 24px
  margin-edge: 32px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 48px
  section-gap: 120px
---

## Brand & Style

This design system is built on a "Dark Mode First" philosophy, drawing direct inspiration from high-end streaming platforms. The brand persona is high-energy, technical, and rhythmic. It targets tech recruiters and potential clients who value precision and modern aesthetics.

The visual style is a hybrid of **Minimalism** and **Glassmorphism**. It utilizes a deep charcoal foundation to let content "pop" through vibrant accents and subtle depth. The emotional response is intended to be immersive and professional, signaling that Douglas Mateus builds interfaces that are as fluid as a well-curated playlist.

## Colors

The palette is anchored by the deep background (#121212), ensuring a high-contrast environment. The primary brand color is a vibrant green, reserved strictly for primary actions and essential highlights. 

To maintain a link to the user's professional background, the secondary and tertiary blues are utilized for data visualization, technical tags, or subtle hover states, providing a sophisticated range that breaks the monochrome base without sacrificing the "dark mode" immersion.

## Typography

The typography system uses a tiered approach to hierarchy. **Be Vietnam Pro** provides a friendly yet bold editorial feel for large headlines. **Inter** handles the heavy lifting of body copy for maximum readability on screens. **Space Grotesk** is used sparingly for labels and technical metadata, adding a "tech-forward" futuristic touch that aligns with a developer portfolio.

## Layout & Spacing

The layout follows a **Fixed Grid** model for desktop, centered within the viewport to create a focused, "app-like" experience. A 12-column system is used with generous gutters to prevent visual clutter. 

Spacing is governed by an 8px base unit. Section gaps are intentionally large (120px) to give projects and content blocks "room to breathe," mimicking the spaciousness of modern media players.

## Elevation & Depth

Depth is achieved through **Tonal Layers** rather than heavy shadows. 
- **Level 0:** The base background (#121212).
- **Level 1:** Cards and containers use a slightly lighter gray (#181818) with a 1px subtle border (#282828).
- **Level 2:** Hover states utilize a subtle background tint or a backdrop-blur effect (Glassmorphism) when appearing over other content.

Shadows, if used, must be extremely diffused and large (30px+ blur) with very low opacity (0.3) to avoid looking "dirty" on the dark background.

## Shapes

The design system employs a **Rounded** language. Standard UI components like cards and input fields use a 0.5rem radius. Buttons and decorative "tags" (chips) should lean towards pill-shaped (full rounding) to create a friendly, interactive feel that contrasts against the rigid grid.

## Components

### Buttons
- **Primary:** High-contrast Spotify Green (#1ED760) with black text. Pill-shaped. Scale up slightly (1.05x) on hover.
- **Secondary:** Ghost style with a white or green border. 

### Cards
Project cards should have a subtle #181818 background. On hover, the background should transition to #282828, and any nested imagery should subtly scale.

### Chips/Tags
Used for "Tech Stack" items. Small, pill-shaped, with a subtle border and the **Space Grotesk** label font.

### Input Fields
Darker than the card background. Focus states must use the Primary Green for the border color to guide the user during contact form completion.

### Additional Components
- **Progress Bar:** Use a thin Green bar for skill proficiency or scroll-depth indicators.
- **Project Grid:** A dense layout of cards that mimics a "Playlist" view.