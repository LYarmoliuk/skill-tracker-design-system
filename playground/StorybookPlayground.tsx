
import React, { useState } from "react";
import CourseCard from "../src/CourseCard";
import type { CourseCardStatus } from "../src/types";

type Viewport = 1440 | 1024 | 768 | 480 | 320;

export default function StorybookPlayground() {
  const [viewport, setViewport] = useState<Viewport>(1200);
  const [status, setStatus] = useState<CourseCardStatus>("default");
  const [isDisabled, setIsDisabled] = useState(false);
  const [showBadge, setShowBadge] = useState(true);
  const [title, setTitle] = useState("Python: Основи програмування");
  const [lessonsCompleted, setLessonsCompleted] = useState(6);
  const [lessonsTotal, setLessonsTotal] = useState(12);
  const [weeklyGoal, setWeeklyGoal] = useState(4);
  const [actions, setActions] = useState<string[]>([]);
  const [errorColor, setErrorColor] = useState("#FF8585");

  const logAction = (message: string) => {
    setActions(previous => [
      `${new Date().toLocaleTimeString("uk-UA")} — ${message}`,
      ...previous
    ]);
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: 24,
        background: "#0B1120",
        color: "#FFFFFF",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <style>{`
        :root {
          --color-feedback-error: ${errorColor};
        }

        * { box-sizing: border-box; }

        body { margin: 0; }

        .storybook-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 280px;
          gap: 24px;
          align-items: start;
        }

        .storybook-panel {
          background: #172235;
          border: 1px solid #34445B;
          border-radius: 12px;
          padding: 20px;
        }

        .storybook-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: 16px;
        }

        .storybook-field input,
        .storybook-field select {
          width: 100%;
          min-height: 40px;
          padding: 8px;
          border: 1px solid #64748B;
          border-radius: 6px;
          background: #0B1120;
          color: white;
        }

        .storybook-button {
          min-height: 40px;
          padding: 8px 14px;
          border: 1px solid #64748B;
          border-radius: 6px;
          background: #263B59;
          color: white;
          cursor: pointer;
        }

        .storybook-button[aria-pressed="true"] {
          border-color: #67E8F9;
          background: #164E63;
        }

        .storybook-preview {
          min-width: 0;
          overflow-x: auto;
          padding: 20px;
          background: #111C2E;
          border: 1px solid #34445B;
          border-radius: 12px;
        }

        .storybook-actions {
          max-height: 240px;
          overflow-y: auto;
          overflow-wrap: anywhere;
          padding-left: 18px;
          font-size: 13px;
        }

        @media (max-width: 850px) {
          .storybook-layout {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <header style={{ marginBottom: 24 }}>
        <p style={{ color: "#67E8F9", letterSpacing: 2 }}>
          SKILL TRACKER · DESIGN SYSTEM
        </p>
        <h1>CourseCard Playground</h1>
        <p style={{ color: "#AAB8CC" }}>
          Інтерактивна демонстрація компонента CourseCard
        </p>
      </header>

      <section className="storybook-layout">
        <div>
          <section className="storybook-panel">
            <h2>Stand Selector</h2>
            <p>Ширина області попереднього перегляду</p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {([1440, 1024, 768, 480, 320] as Viewport[]).map(width => (
                <button
                  key={width}
                  className="storybook-button"
                  aria-pressed={viewport === width}
                  onClick={() => setViewport(width)}
                >
                  {width}px
                </button>
              ))}
            </div>
          </section>

          <section className="storybook-preview" style={{ marginTop: 20 }}>
            <div
              style={{
                width: "100%",
                maxWidth: viewport,
                margin: "0 auto",
                transition: "max-width 0.2s"
              }}
            >
              <CourseCard
                id="python"
                title={title}
                language="Python"
                lessonsCompleted={lessonsCompleted}
                lessonsTotal={lessonsTotal}
                weeklyGoal={weeklyGoal}
                status={status}
                isDisabled={isDisabled}
                showBadge={showBadge}
                onContinue={id => logAction(`Продовження курсу: ${id}`)}
                onWeeklyGoalChange={goal => {
                  setWeeklyGoal(goal);
                  logAction(`Тижневу ціль змінено: ${goal}`);
                }}
                onRemove={id => logAction(`Запит на видалення: ${id}`)}
              />
            </div>
            <p style={{ color: "#AAB8CC", textAlign: "center" }}>
              Обрана ширина: {viewport}px
            </p>
          </section>
        </div>

        <aside>
          <section className="storybook-panel">
            <h2>Controls</h2>

            <label className="storybook-field">
              Стан компонента
              <select
                value={status}
                onChange={event =>
                  setStatus(event.target.value as CourseCardStatus)
                }
              >
                <option value="default">Default</option>
                <option value="alert">Alert</option>
                <option value="loading">Loading</option>
              </select>
            </label>

            <label className="storybook-field">
              Назва курсу
              <input
                value={title}
                onChange={event => setTitle(event.target.value)}
              />
            </label>

            <label className="storybook-field">
              Виконано уроків
              <input
                type="number"
                min="0"
                value={lessonsCompleted}
                onChange={event =>
                  setLessonsCompleted(Number(event.target.value))
                }
              />
            </label>

            <label className="storybook-field">
              Усього уроків
              <input
                type="number"
                min="0"
                value={lessonsTotal}
                onChange={event =>
                  setLessonsTotal(Number(event.target.value))
                }
              />
            </label>

            <label className="storybook-field">
              Тижнева ціль
              <input
                type="number"
                min="1"
                max="7"
                value={weeklyGoal}
                onChange={event =>
                  setWeeklyGoal(
                    Math.min(7, Math.max(1, Number(event.target.value)))
                  )
                }
              />
            </label>

            <label className="storybook-field">
              <span>
                <input
                  type="checkbox"
                  checked={isDisabled}
                  onChange={event => setIsDisabled(event.target.checked)}
                />
                {" "}Disabled
              </span>
            </label>

            <label className="storybook-field">
              <span>
                <input
                  type="checkbox"
                  checked={showBadge}
                  onChange={event => setShowBadge(event.target.checked)}
                />
                {" "}Показувати Badge
              </span>
            </label>

            <label className="storybook-field">
              Колір Error Token
              <input
                type="color"
                value={errorColor}
                onChange={event => setErrorColor(event.target.value)}
              />
            </label>
          </section>

          <section className="storybook-panel" style={{ marginTop: 20 }}>
            <h2>Actions Log</h2>
            <button
              className="storybook-button"
              onClick={() => setActions([])}
            >
              Очистити журнал
            </button>

            <ol className="storybook-actions">
              {actions.map((action, index) => (
                <li key={`${index}-${action}`}>{action}</li>
              ))}
            </ol>

            {actions.length === 0 && (
              <p style={{ color: "#AAB8CC" }}>
                Дії користувача з'являться тут
              </p>
            )}
          </section>
        </aside>
      </section>
    </main>
  );
}

