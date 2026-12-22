import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { COMMANDS, parse, suggest, complete } from "../commands.mjs";
import { RUNNERS, execute } from "../runners.mjs";
import { PROJECTS } from "../projects.mjs";

test("old command names still work, in any case", () => {
  for (const [old, now] of [["showAbout", "about"], ["viewProjects", "projects"], ["getResume", "resume"], ["getSkills", "skills"], ["contactMe", "contact"], ["clearConsole", "clear"], ["showTime", "time"], ["whoAmI", "whoami"], ["list", "help"], ["terminateSession", "exit"]])
    assert.equal(parse(old).name, now);
  assert.equal(parse("  HELP ").name, "help");
});
test("names from Object.prototype are not commands", async () => {
  assert.equal(parse("constructor").name, null);
  await assert.rejects(execute("constructor", [], async () => ({})), /nothing called/);
});
test("typos get a suggestion, nonsense does not", () => {
  assert.equal(suggest("projcts", COMMANDS), "projects");
  assert.equal(suggest("xylophone", COMMANDS), null);
  assert.equal(suggest("<img", COMMANDS), null);
});
test("tab completion", () => {
  const second = { run: ["sensors", "witness", "water"] };
  assert.equal(complete("proj", second), "projects ");
  assert.equal(complete("run se", second), "run sensors ");
  assert.equal(complete("run w", second), "run w", "ambiguous stays as typed");
});
test("every runner belongs to a project with a demo", () => {
  for (const r of Object.values(RUNNERS)) assert.ok(PROJECTS.find((p) => p.key === r.project)?.demo);
  assert.equal(new Set(PROJECTS.map((p) => p.key)).size, PROJECTS.length);
});
test("bad arguments are explained before the engine is called", async () => {
  const load = async () => ({});
  await assert.rejects(execute("sensors", ["1", "x", "3"], load), /3 to 12 numbers/);
  await assert.rejects(execute("water", ["-2"], load), /seed/);
  await assert.rejects(execute("witness", [], load), /describe/);
});
test("resume file exists", () => assert.ok(existsSync(new URL("../Resume1.pdf", import.meta.url))));
