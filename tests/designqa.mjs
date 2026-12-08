import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const css = fs.readFileSync(path.join(root, "dist/tokens.css"), "utf8");
const componentCss = fs.readFileSync(path.join(root, "src/CourseCard.css"), "utf8");
const component = fs.readFileSync(path.join(root, "src/CourseCard.tsx"), "utf8");
const tokens = fs.readFileSync(path.join(root, "tokens/tokens.json"), "utf8");
const resolvedTokens = JSON.parse(fs.readFileSync(path.join(root, "dist/tokens.resolved.json"), "utf8"));
const playground = fs.readFileSync(path.join(root, "playground/StorybookPlayground.tsx"), "utf8");

const tests = [
  {
    id: "MC-DQA-01",
    name: "W3C Design Tokens: три рівні та згенеровані CSS-змінні",
    pass: ["color", "space", "radius", "size", "font", "spacing", "typography", "course-card"].every(key => JSON.parse(tokens)[key]) &&
      (css.match(/--[\w-]+\s*:/g) || []).length === 75
  },
  {
    id: "MC-DQA-02",
    name: "Token fidelity: CourseCard використовує дизайн-токени",
    pass: componentCss.includes("var(--course-card-bg)") &&
      componentCss.includes("var(--course-card-padding)") &&
      componentCss.includes("var(--course-card-radius)") &&
      !/#(?:[0-9a-fA-F]{3,8})\b|rgba?\(/.test(componentCss)
  },
  {
    id: "MC-DQA-03",
    name: "Touch targets: інтерактивні елементи мають мінімум 44px",
    pass: /min-width:\s*var\(--size-touch-min\)/.test(componentCss) &&
      /min-height:\s*var\(--size-touch-min\)/.test(componentCss)
  },
  {
    id: "MC-DQA-04",
    name: "Accessibility: клавіатурний фокус та доступні назви",
    pass: componentCss.includes(":focus-visible") &&
      component.includes("aria-label") &&
      component.includes("aria-busy")
  },
  {
    id: "MC-DQA-05",
    name: "Responsive: адаптивність, ResizeObserver та обрізання заголовка",
    pass: componentCss.includes("@container (max-width: 447px)") &&
      componentCss.includes("@container (max-width: 320px)") &&
      component.includes("ResizeObserver") &&
      componentCss.includes("-webkit-line-clamp: 2")
  },
  {
    id: "MC-DQA-06",
    name: "Component behavior: стани, обмеження цілі та Playground",
    pass: ["default", "alert", "loading"].every(state => component.includes(state)) &&
      component.includes("Math.min(7") &&
      component.includes("Math.max(1") &&
      playground.includes("errorColor") &&
      /1200/.test(playground) &&
      /288/.test(playground)
  },
  {
    id: "MC-DQA-07",
    name: "Error token: resolved feedback color is #FF8585",
    pass: JSON.stringify(resolvedTokens).toUpperCase().includes("#FF8585")
  },];

const results = tests.map(test => ({
  id: test.id,
  name: test.name,
  status: test.pass ? "PASS" : "FAIL"
}));

const passed = results.filter(test => test.status === "PASS").length;
const report = {
  project: "Skill Tracker Design System",
  version: "1.1.0",
  executedAt: new Date().toISOString(),
  summary: {
    total: results.length,
    passed,
    failed: results.length - passed,
    result: passed === results.length ? "PASS" : "FAIL"
  },
  tests: results
};

const output = process.argv[2] || "docs/qa-run-v1.1.json";
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, JSON.stringify(report, null, 2) + "\n");

for (const test of results) {
  console.log(`${test.status.padEnd(4)} ${test.id} · ${test.name}`);
}

console.log(`\nDesign QA: ${passed}/${results.length} PASS`);
console.log(`Report: ${output}`);

if (passed !== results.length) process.exitCode = 1;


