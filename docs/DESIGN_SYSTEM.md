# Design System

## Creative direction

An editorial digital workshop: precise, technical and expressive without looking like a generic developer template. Use asymmetric compositions, strong typography, fine rules, quiet depth and a restrained interactive centerpiece.

## Tokens

- Background: deep forest charcoal `#09110D`.
- Secondary surface: `#101B14`.
- Primary text: `#F1F5EE`.
- Muted text: `#A6B4A7`.
- Primary accent: vivid SentinelWeb-associated green `#A5EF32`.
- Secondary accent: restrained signal red `#FF4C4C`.
- Borders: translucent neutral white.
- Display type: system sans with a restrained serif italic contrast.
- Persian type: locally bundled Estedad font with system fallback.

## Layout

- Maximum content width: 1180px.
- Desktop: editorial two-column layouts and asymmetric project grid.
- Tablet: collapse multi-column intro and vehicle layouts.
- Mobile: single-column project cards, compact navigation and touch-friendly controls.
- Header remains sticky but does not hijack scrolling.

## Motion

- Reveal transitions use IntersectionObserver only when motion is allowed.
- No continuous parallax or scroll hijacking.
- 3D auto-rotation is disabled when reduced motion is requested.
- 3D runtime and model are not loaded until the visitor chooses to activate the viewer.
- All controls have visible focus and keyboard operation.

## Component principles

- Prefer semantic sections and article elements over generic card grids.
- Project visuals must have meaningful alternative text.
- Use one clear CTA hierarchy per section.
- Keep interactive controls explicit and functional.
- Maintain readable contrast and avoid green/red as the sole way to convey meaning.
