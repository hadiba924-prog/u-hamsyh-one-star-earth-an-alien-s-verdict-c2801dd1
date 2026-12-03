// One-Star Earth: An Alien's Verdict
// Entrypoint (program/v1): writes the one-star review to /output/entry.txt.
// Deterministic, Node standard library only. The review is the entry itself:
// a disappointed alien tourist's two-sentence verdict on planet Earth.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Check-in took four hours because my passport was issued on another planet and the clerk insisted on one from Earth. " +
  "One star; in four hundred worlds, no front desk has ever questioned my existence before.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
