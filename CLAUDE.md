# Payment Scheduler — Prototype

A mobile credit card payment scheduling flow built as a learning exercise.

## Viewport
- Target: 375x812 (iPhone-sized, rendered inside a phone frame)
- All layouts should work within this constraint

## Design Tokens
This project uses a subset of Design System Labs tokens (`--sds-*` prefix).
- **Never hardcode colors** — use `--sds-*` custom properties from `styles.css`
- **Never hardcode spacing** — use `--sds-space-*` tokens
- **Never hardcode font sizes** — use `--sds-type-*` tokens
- Token reference: see `:root` block in `styles.css`

## Screen System
- Each screen is a `<div class="screen" id="screen-name">` inside `<div id="app">`
- Only one screen is visible at a time (has `.active` class)
- Navigate between screens with `showScreen('screen-id')`
- Available screens are built progressively during exercises

## Available Components
- `.sds-card` — bordered card container
- `.sds-btn--primary` — primary action button (full-width by default)
- `.sds-btn--secondary` — secondary action button
- `.sds-btn--ghost` — text-only button
- `.text-display`, `.text-heading`, `.text-subheading`, `.text-body`, `.text-label`, `.text-caption`, `.text-overline` — typography helpers

## State
- App state is in the `state` object in `app.js`
- Includes realistic financial data (balance, minimum payment, due date)
- Selection state (amount, date) is tracked here

## Dev Server
Serve with: `npx serve . -l 8200`
