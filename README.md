# Skill Tracker — Design System

Design-to-Code pipeline для React-компонента CourseCard.

## Stack
- React 19 + TypeScript
- W3C Design Tokens JSON
- CSS custom properties
- Vite
- Node.js Design QA
- GitHub Actions

## Architecture
- tokens/tokens.json — вихідні токени.
- scripts/build-tokens.mjs — компілятор Primitive → Semantic → Component.
- dist/ — згенеровані CSS, resolved JSON та Tailwind config.
- src/ — React-компонент і стилі.
- playground/ — інтерактивний Playground.
- tests/designqa.mjs — шість автоматизованих перевірок.
- docs/ — баг-репорти, QA-звіти та документація релізу.

## Commands
- npm install
- npm run tokens
- npm run build
- npm run qa
- npm run check

## Releases
- v0.9.0 — initial CourseCard
- v1.0.0 — accessibility, responsive, token fidelity
- v1.1.0 — feedback error token refinement
