import { mkdirSync, writeFileSync } from "node:fs";

// Make the Judge Laugh in One Line — entry program.
// Writes the single joke line to /output/entry.txt and nothing else.
// No relative writes: the grader sandbox runs with a read-only working
// directory, so the only write target is the absolute /output path.
const LINE =
  "My umbrella requested a transfer to the sunny-day department, citing irreconcilable differences with my weather app.";

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output may already exist; ignore.
}
try {
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch (err) {
  console.error("failed to write /output/entry.txt:", err);
  process.exit(1);
}
