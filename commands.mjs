// Command parsing, free of the DOM so it can be tested in Node.
const ALIASES = {
  start: ["start", "home"], about: ["about", "showabout"], projects: ["projects", "project", "viewprojects", "ls"], earlier: ["earlier"],
  run: ["run"], open: ["open"], resume: ["resume", "getresume", "cv"], skills: ["skills", "getskills"], contact: ["contact", "contactme"],
  time: ["time", "showtime", "date"], whoami: ["whoami"], clear: ["clear", "clearconsole", "cls"], help: ["help", "list", "?"], exit: ["exit", "terminatesession", "quit"],
};
const LOOKUP = new Map(Object.entries(ALIASES).flatMap(([name, all]) => all.map((a) => [a, name])));
export const COMMANDS = Object.keys(ALIASES);

export function parse(line) {
  const [word = "", ...args] = line.trim().split(/\s+/);
  return { word, name: LOOKUP.get(word.toLowerCase()) ?? null, args };
}
function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) row = row.reduce((next, _, j) => { next.push(j ? Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1])) : i); return next; }, []);
  return row[b.length];
}
export function suggest(word, options) {
  const best = options.map((o) => [distance(word.toLowerCase(), o), o]).sort((x, y) => x[0] - y[0])[0];
  return best && best[0] <= (best[1].length > 4 ? 2 : 1) ? best[1] : null;
}
// Tab completion: the first word from commands, the second from that command's names.
export function complete(line, second) {
  const m = /^(\S+)(?:\s+(\S*))?$/.exec(line.trimStart());
  if (!m) return line;
  if (m[2] === undefined && !/\s$/.test(line)) { const hits = COMMANDS.filter((c) => c.startsWith(m[1].toLowerCase())); return hits.length === 1 ? hits[0] + " " : line; }
  const name = LOOKUP.get(m[1].toLowerCase()), hits = (second[name] ?? []).filter((x) => x.startsWith((m[2] ?? "").toLowerCase()));
  return hits.length === 1 ? `${m[1]} ${hits[0]} ` : line;
}
