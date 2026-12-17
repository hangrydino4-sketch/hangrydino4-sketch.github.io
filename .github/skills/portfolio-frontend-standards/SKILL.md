---
name: portfolio-frontend-standards
description: Unified frontend engineering, React/Next.js architecture, WCAG 2.2 accessibility, Framer Motion/CSS micro-interactions, and coding standards.
---

# Portfolio Frontend & Engineering Standards

## Coding Standards
- Use descriptive, intent-revealing names and focused functions.
- Never mutate props, state objects, or arrays directly.
- Prefer const, strict equality, optional chaining, explicit errors, and extracted constants.
- Keep components focused and avoid prop drilling beyond two levels.
- Comments explain why, not what.

## React & Frontend Patterns
- Separate data, presentation, and layout orchestration.
- Keep state local and derive values during render.
- Clean up listeners and timers.
- Use semantic controls and explicit labels.
- Guard interactive widgets with graceful fallback UI.

## Micro-Interactions & Motion
- Animate GPU-composited transform and opacity properties.
- Use 120-180ms hover/press feedback, 180-260ms tabs, and 220-320ms modals.
- Respect prefers-reduced-motion and avoid layout shift.

## Accessibility
- Prefer native semantic elements and strict heading order.
- Support Tab, Enter/Space, and Escape.
- Trap focus in open modals and restore trigger focus on close.
- Keep visible high-contrast focus indicators.
- Maintain at least 4.5:1 text contrast and 24px targets (44px on touch/mobile).
- Label icon controls and decorative icons appropriately.

## Portfolio Design
- Use a permanent ~36%/64% desktop split that stacks on mobile/tablet.
- Palette: obsidian #090A0D, panel #101217, hairline #212531, bone #F2F4F7, amber #F59E0B, emerald #10B981.
- Typography: Instrument Sans display, IBM Plex Sans body, JetBrains Mono code/data.
