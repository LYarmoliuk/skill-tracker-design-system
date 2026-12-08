import React, { useEffect, useRef, useState } from "react";
import type { CourseCardProps } from "./types";
import "./CourseCard.css";

const pluralLessons = (count: number): string => {
  const mod10 = count % 10;
  const mod100 = count % 100;

  if (mod10 === 1 && mod100 !== 11) return "урок";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return "уроки";
  }

  return "уроків";
};

export function CourseCard({
  id,
  title,
  language,
  lessonsCompleted,
  lessonsTotal,
  weeklyGoal,
  status = "default",
  isDisabled = false,
  showBadge = true,
  onContinue,
  onWeeklyGoalChange,
  onRemove
}: CourseCardProps) {
  const [goal, setGoal] = useState(weeklyGoal);
  const [containerWidth, setContainerWidth] = useState(1200);
  const containerRef = useRef<HTMLDivElement>(null);

  const safeTotal = Math.max(0, lessonsTotal);
  const safeCompleted = Math.min(
    safeTotal,
    Math.max(0, lessonsCompleted)
  );
  const safeGoal = Math.min(7, Math.max(1, weeklyGoal));

  const progress =
    safeTotal === 0 ? 0 : (safeCompleted / safeTotal) * 100;

  const isLoading = status === "loading";
  const isAlert = status === "alert";
  const disabled = isDisabled || isLoading;

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new ResizeObserver(entries => {
      setContainerWidth(entries[0].contentRect.width);
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setGoal(safeGoal);
  }, [safeGoal]);

  const compact = containerWidth < 448;

  const handleGoalChange = (nextGoal: number) => {
    const value = Math.min(7, Math.max(1, nextGoal));
    setGoal(value);
    onWeeklyGoalChange?.(value);
  };

  return (
    <article
      ref={containerRef}
      className={`course-card ${isAlert ? "course-card--alert" : ""} ${
        disabled ? "course-card--disabled" : ""
      }`}
      data-status={status}
      aria-busy={isLoading}
      aria-label={`Курс ${title}`}
    >
      {isLoading ? (
        <div className="course-card__skeleton" aria-label="Завантаження">
          <div className="skeleton-line skeleton-line--title" />
          <div className="skeleton-line" />
          <div className="skeleton-line skeleton-line--short" />
        </div>
      ) : (
        <>
          <header className="course-card__header">
            <div>
              <p className="course-card__language">{language}</p>
              <h2 className="course-card__title">{title}</h2>
            </div>

            {showBadge && isAlert && (
              <span className="course-card__badge">Потрібна увага</span>
            )}
          </header>

          <section
            className="course-card__progress"
            aria-label="Прогрес навчання"
          >
            <div className="course-card__progress-info">
              <span>
                {safeCompleted} із {safeTotal}{" "}
                {pluralLessons(safeTotal)}
              </span>
              <span>{Math.round(progress)}%</span>
            </div>

            <div
              className="course-card__progress-track"
              role="progressbar"
              aria-valuenow={safeCompleted}
              aria-valuemin={0}
              aria-valuemax={safeTotal || 1}
              aria-label="Виконані уроки"
            >
              <div
                className="course-card__progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </section>

          <section className="course-card__goal">
            <label htmlFor={`weekly-goal-${id}`}>
              Тижнева ціль
            </label>

            <div className="course-card__goal-controls">
              <button
                type="button"
                aria-label="Зменшити тижневу ціль"
                disabled={disabled || goal <= 1}
                onClick={() => handleGoalChange(goal - 1)}
              >
                −
              </button>

              <output>{goal}</output>

              <button
                type="button"
                aria-label="Збільшити тижневу ціль"
                disabled={disabled || goal >= 7}
                onClick={() => handleGoalChange(goal + 1)}
              >
                +
              </button>

              {!compact && <span>уроків на тиждень</span>}
            </div>

            <input
              id={`weekly-goal-${id}`}
              className="course-card__goal-input"
              type="range"
              min="1"
              max="7"
              value={goal}
              disabled={disabled}
              aria-label="Змінити кількість уроків на тиждень"
              onChange={event =>
                handleGoalChange(Number(event.target.value))
              }
            />
          </section>

          <footer className="course-card__actions">
            <button
              type="button"
              className="course-card__continue"
              disabled={disabled}
              onClick={() => onContinue?.(id)}
            >
              Продовжити навчання
            </button>

            {onRemove && (
              <button
                type="button"
                className="course-card__remove"
                disabled={disabled}
                aria-label={`Видалити курс ${title}`}
                onClick={() => onRemove(id)}
              >
                Видалити
              </button>
            )}
          </footer>
        </>
      )}
    </article>
  );
}

export default CourseCard;


