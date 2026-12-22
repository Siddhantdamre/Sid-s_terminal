// `run <name>`: downloads the project's engine from its own live site and runs
// it here, so the terminal always executes the code the project ships.
import { PAGES } from "./projects.mjs";

const pct = (x) => `${Math.round(100 * x)}%`;
const seedFrom = (args) => { const n = Number(args[0] ?? 1); if (!Number.isInteger(n) || n < 0 || n > 1e6) throw new Error("seed must be a whole number from 0 to 1000000"); return n; };

export const RUNNERS = {
  sensors: {
    project: "deic", module: "Wait-a-minute...who-are-you/engine.mjs", example: "run sensors 61 62 118 60",
    about: "3 to 12 temperature readings: act, or check a sensor first?",
    run(engine, args) {
      const values = args.map(Number);
      if (values.length < 3 || values.length > 12 || values.some((v) => !Number.isFinite(v))) throw new Error("give 3 to 12 numbers, for example: run sensors 61 62 118 60");
      const result = engine.diagnoseSensors(values.map((value, i) => ({ id: `S${i + 1}`, value, reliability: 0.9, probeCost: 1 })),
        { unit: "C", warningThreshold: 80, criticalThreshold: 100, expectedNoise: 1, probeBudget: 1 });
      return engine.diagnosticSummary(result) + "\nAssumes warning at 80 C, critical at 100 C, equal sensor reliability 0.9.";
    },
  },
  witness: {
    project: "sketch", module: "sketchAI/witness.mjs", example: "run witness tall man, maybe a beard, short brown hair",
    about: "a witness description: what was stated, unsure or never mentioned?",
    run(engine, args) {
      const text = args.join(" ").slice(0, 500);
      if (!text) throw new Error("describe someone, for example: run witness tall man, maybe a beard, short brown hair");
      const r = engine.compile(text);
      const lines = r.attributes.map((a) => `  ${a.status.padEnd(9)} ${a.slot.replace("_", " ")}: ${a.value}`);
      return [lines.length ? lines.join("\n") : "  no known attributes found",
        `Not mentioned: ${r.unspecified.map((s) => s.replace("_", " ")).join(", ") || "nothing"}`,
        `Contradictions: ${r.contradictions.length}`,
        ...r.variants.map((v, i) => `Sketch ${i + 1}: ${v.prompt}`)].join("\n");
    },
  },
  water: {
    project: "water", module: "clearWattson/engine.mjs", example: "run water 7",
    about: "simulate a week of faulty water sensors (argument: seed)",
    run(engine, args) {
      const seed = seedFrom(args), week = engine.simulate(seed);
      const row = (name, policy) => { const s = engine.score(week, policy(week)); return `  ${name.padEnd(22)} caught ${s.detected} of ${s.events} contaminations, ${s.falseContaminationAlerts} false water alert${s.falseContaminationAlerts === 1 ? "" : "s"}`; };
      return [`Simulated week, seed ${seed}, with sensor faults added:`, row("fixed threshold", engine.thresholdPolicy), row("fault-aware rules", engine.faultAwarePolicy)].join("\n");
    },
  },
  attacks: {
    project: "netai", module: "Net.AI/engine.mjs", example: "run attacks 3",
    about: "hide network attacks in simulated traffic, then hunt them (argument: seed; a few seconds)",
    run(engine, args) {
      const seed = seedFrom(args), r = engine.evaluate({ seed }).results;
      const lines = Object.entries(r).map(([name, v]) => `  ${name.padEnd(16)} ${Object.entries(v.perKind).filter(([k]) => !k.startsWith("_")).map(([k, x]) => `${k} ${pct(x.recall)}`).join("  ")}  (${Math.round(v.falseAlarmsPerHour)} false alarms/h)`);
      return [`Share of attack activity flagged, simulated traffic, seed ${seed}:`, ...lines].join("\n");
    },
  },
};

export const loadLive = (path) => import(`${PAGES}/${path}`);
export async function execute(name, args, load = loadLive) {
  const runner = Object.hasOwn(RUNNERS, name) ? RUNNERS[name] : null;
  if (!runner) throw new Error(`nothing called "${name}" to run`);
  return runner.run(await load(runner.module), args);
}
