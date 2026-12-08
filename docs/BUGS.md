# Design QA Bug Register

Проєкт: Skill Tracker Design System  
Компонент: CourseCard

## BUG-001 — Недостатній розмір інтерактивних зон
- Category: Accessibility
- Severity: High
- Проблема: інтерактивні елементи не гарантували мінімальну область натискання 44×44 px.
- Виправлення: використано `--size-touch-min`.
- Перевірка: MC-DQA-03.

## BUG-002 — Недостатня видимість клавіатурного фокусу
- Category: Accessibility
- Severity: High
- Проблема: не було єдиного виразного стилю клавіатурного фокусу.
- Виправлення: `:focus-visible`, токен `--course-card-focus-ring`, доступні назви кнопок та `aria-busy`.
- Перевірка: MC-DQA-04.

## BUG-003 — Responsive overflow
- Category: Responsive
- Severity: Medium
- Проблема: компонента потребувала адаптації для вузьких контейнерів.
- Виправлення: container queries для 447 px та 320 px, перенесення дій, обмеження заголовка двома рядками.
- Перевірка: MC-DQA-05.

## BUG-004 — Hardcoded design values
- Category: Token fidelity
- Severity: Medium
- Проблема: кольори, відступи та радіуси могли задаватися безпосередньо в стилях.
- Виправлення: використання CSS custom properties з трирівневої системи токенів.
- Перевірка: MC-DQA-02.

## CR-001 — Оновлення error color для v1.1.0
- Category: Design Tokens
- Зміна: primitive `coral.400` оновлено до `#FF8585`.
- Вплив: каскадне оновлення залежних semantic і component tokens.
- Перевірка: MC-DQA-01, MC-DQA-02.
