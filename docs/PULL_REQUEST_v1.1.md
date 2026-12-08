# Pull Request — v1.1.0

## Title
feat(course-card): release Design System v1.1.0

## Summary
Оновлено primitive token `coral.400` з `#FF7F7F` до `#FF8585`.
Значення поширюється через semantic та component рівні токенів.
Компонент CourseCard не потребував зміни бізнес-логіки.

## Change classification
- Product: без змін.
- Design: оновлення кольору feedback error.
- Engineering: оновлення автоматизованих Design QA-перевірок та release pipeline.

## Validation
- W3C token compiler: 75 tokens, 0 cycles, 0 hierarchy violations.
- TypeScript: passed.
- Vite production build: passed.
- Design QA: 6/6 PASS.

## Release
Target: main  
Version: v1.1.0
