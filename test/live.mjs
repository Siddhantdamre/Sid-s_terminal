// node test/live.mjs: run every `run` example against the engines on the live
// sites, and check that every project link answers. Needs the network.
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { PAGES, PROJECTS } from "../projects.mjs";
import { RUNNERS, execute } from "../runners.mjs";

const dir = await mkdtemp(join(tmpdir(), "terminal-live-"));
let n = 0, failed = 0;
const load = async (path) => { // Node cannot import https: modules, so save first
  const r = await fetch(`${PAGES}/${path}`); if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`);
  const file = join(dir, `${n++}.mjs`); await writeFile(file, await r.text()); return import(pathToFileURL(file));
};
await Promise.all([
  ...Object.values(RUNNERS).map(async (r) => { const [, name, ...args] = r.example.split(" "); try { const text = await execute(name, args, load); if (/NaN|undefined|\[object/.test(text)) throw new Error(`broken output:\n${text}`); console.log(`$ ${r.example}\n${text}\n`); } catch (e) { failed++; console.log(`FAIL ${r.example}: ${e.message}`); } }),
  ...PROJECTS.flatMap((p) => [p.repo, p.demo].filter(Boolean)).map(async (u) => { const s = (await fetch(u)).status; if (s !== 200) { failed++; console.log(`FAIL ${u}: HTTP ${s}`); } }),
]);
console.log(failed ? `${failed} failed` : "all runners and links OK");
process.exitCode = failed ? 1 : 0;
