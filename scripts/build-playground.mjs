import fs from "node:fs";
import path from "node:path";

const source = "playground/build";
const target = "playground/dist";

if (!fs.existsSync(source)) {
  throw new Error("Спочатку виконайте npm run build");
}

fs.rmSync(target, { recursive: true, force: true });
fs.mkdirSync(target, { recursive: true });

function copyFiles(dir, relative = "") {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = path.join(relative, entry.name);
    const from = path.join(dir, entry.name);
    const to = path.join(target, rel);

    if (entry.isDirectory()) {
      fs.mkdirSync(to, { recursive: true });
      copyFiles(from, rel);
    } else {
      fs.copyFileSync(from, to);
    }
  }
}

copyFiles(source);
console.log("Playground copied to playground/dist");
