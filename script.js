import { PROJECTS, EARLIER } from "./projects.mjs";
import { RUNNERS, execute } from "./runners.mjs";
import { COMMANDS, parse, suggest, complete } from "./commands.mjs";

const BANNER = `
      ____  _   _ _____ ____ ____  _  __
     |  _ \\| | | | ____/ ___/ ___|| |/ /
     | | | | | | |  _| \\___ \\___ \\| ' / 
     | |_| | |_| | |___ ___) |___) | . \\ 
     |____/ \\___/|_____|____/____/|_|\\_\\
                                              
    Siddhant Damre
    Full Stack Developer and competitive programmer
    `;
const PICTURE = `
      .-''''-.
     /        \\
    |          |
    |  .--.  .-|
    | (    )(  )
    |  '--'  '--'
     \\        /
      '-.__.-'
    `;
const ABOUT = `
About Me
Who am I?
I am a Full Stack Developer. Currently pursuing my B.Tech in Computer Science and Engineering at SRM Institute of Science and Technology, I have a strong foundation in engineering principles and a deep curiosity for emerging technologies. I am a quick learner, actively seeking opportunities to grow through real-world applications and innovative challenges. From web development to quantum computing, I thrive on building impactful solutions that blend creativity with code.

What are my skills?
I have hands-on experience with a wide range of programming languages and technologies, including Python, Java, C++, JavaScript, HTML, CSS, React, Next.js, Angular, Tailwind CSS, Node.js, Express.js, MongoDB, MySQL, Firebase, and Git. I’m also proficient in developing RESTful APIs, working with WebSockets, and integrating secure authentication systems. I’ve built applications involving real-time chat, stock analysis dashboards, technical indicators, and encrypted communication systems. I’m always looking to deepen my skills and apply them creatively to solve real-world problems through innovative and scalable solutions.

What are my goals?
My goal is to continue to learn and grow as a developer and to work on projects that challenge me and allow me to use my skills to make a positive impact on the world. I am always looking for new opportunities to learn and grow and I am excited to see where my career takes me.

What are my strengths?
My strengths include my ability to learn quickly, my attention to detail, my problem-solving skills, and my ability to work well with others. I am always looking for new ways to improve my skills and I am excited to see where my career takes me.

What are my accomplishments?
Some of my accomplishments include winning hackathons, completing projects, and receiving awards for my work. I am always looking for new ways to challenge myself and I am excited to see where my career takes me.

That’s the gist of who I am—part code wizard, part snack enthusiast, and full-time internet explorer (not the browser, though). If you’re still reading this, congrats—you’ve unlocked the secret level of my life story! Do check out my previous works and resume to see what I’ve been up to. Now, let’s connect and create something amazing… or at least trade bad tech jokes. Your call!
`;
const SKILLS = `
Skills:
-------
- Programming Languages: Python, C, C++, Java, JavaScript
- Web Development: MERN stack, MEAN stack, Django
- Tools & Platforms: GitHub, Terminal UI
- Operating Systems: Windows, Linux
- Databases: MySQL, MongoDB, Firebase
- Cloud Platforms: AWS, Google Cloud
- Multimedia: Adobe Photoshop, After Effects, Fl Studio
`;

const $ = (id) => document.getElementById(id);
const output = $("output"), input = $("terminal-input"), prompt = document.querySelector(".prompt"), terminal = $("terminal");
const history = [];
let position = 0, context = "portfolio", confirmingExit = false, printing = null;

// Output is built from strings and {text, href} or {text, cmd} parts, never from HTML.
const link = (text, href) => ({ text, href }), chip = (cmd) => ({ text: cmd, cmd });
function node(part) {
  if (typeof part === "string") return document.createTextNode(part);
  if (part.href) { const a = document.createElement("a"); a.href = part.href; a.textContent = part.text; if (!part.href.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener"; } return a; }
  const b = document.createElement("button"); b.type = "button"; b.className = "cmd"; b.textContent = part.text; b.onclick = () => submit(part.cmd); return b;
}
// Follow new output, but stop once the command that produced it reaches the top,
// so a long answer is read from its beginning.
let echo = null;
const scroll = () => { output.scrollTop = Math.min(output.scrollHeight, echo ? echo.offsetTop - output.offsetTop : Infinity); };
const print = (...parts) => { output.append(...parts.map(node)); scroll(); };

// Types text out quickly; any key, or a reduced-motion setting, shows it at once.
async function type(parts) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return print(...parts, "\n");
  const job = (printing = { skip: false });
  for (const part of parts) {
    if (typeof part !== "string" || job.skip) { print(part); continue; }
    const target = output.appendChild(document.createTextNode(""));
    for (let i = 0; i < part.length; i += 12) {
      if (job.skip) { target.data += part.slice(i); break; }
      target.data += part.slice(i, i + 12); scroll();
      await new Promise((r) => setTimeout(r, 8));
    }
  }
  print("\n"); printing = null;
}

const find = (key) => PROJECTS.find((p) => p.key === key?.toLowerCase());
const VIEWS = {
  start: () => [BANNER, "\n", PICTURE, "\nTry ", chip("projects"), " or ", chip("run sensors 61 62 118 60"), "\n"],
  about: () => [ABOUT],
  projects: () => ["\nProjects\n--------\n", ...PROJECTS.flatMap((p) => [`\n${p.name}\n  ${p.finding}\n  `, link("code", p.repo), ...(p.demo ? ["  ", link("live demo", p.demo)] : []), "\n"]), "\nRun four of them here: ", chip("run"), "   Older projects: ", chip("earlier"), "\n"],
  earlier: () => ["\nEarlier projects\n----------------\n", ...EARLIER.flatMap((p) => [`\n${p.name}\n  ${p.about}\n  Technologies: ${p.tech}\n`, ...(p.link ? ["  ", link("code", p.link), "\n"] : [])])],
  resume: () => ["\n", link("Open my resume (PDF)", "Resume1.pdf"), "\n"],
  skills: () => [SKILLS],
  contact: () => ["\nLinkedIn:  ", link("siddhant-damre-4327b7371", "https://www.linkedin.com/in/siddhant-damre-4327b7371"), "\nGitHub:    ", link("Siddhantdamre", "https://github.com/Siddhantdamre"), "\nInstagram: ", link("siddh_antdamre", "https://www.instagram.com/siddh_antdamre/"), "\nEmail:     ", link("siddhantdamre11@gmail.com", "mailto:siddhantdamre11@gmail.com"), "\n"],
  time: () => [new Date().toString(), "\n"],
  whoami: () => ["Portfolio@viewer\n"],
  help: () => ["\n", ...[["projects", "what I built and what I found"], ["run", "run a project's engine in this terminal"], ["open <name>", "open a project's demo, for example: open holup"], ["about", "who I am"], ["skills", "languages and tools"], ["resume", "my resume (PDF)"], ["contact", "email, LinkedIn, GitHub"], ["earlier", "older projects"], ["time", "date and time"], ["whoami", "who you are"], ["clear", "clear the screen"], ["exit", "end the session"]].flatMap(([c, d]) => [c.includes("<") ? c : chip(c), `${" ".repeat(Math.max(1, 14 - c.length))}${d}\n`]), "\nTab completes, up and down recall earlier commands.\n"],
  run: () => ["\nEach of these downloads the project's engine from its live site and runs it in your browser.\n", ...Object.values(RUNNERS).flatMap((r) => ["\n", chip(r.example), `\n  ${r.about}\n`])],
};

async function answer(line) {
  if (confirmingExit) {
    const reply = line.toLowerCase();
    if (reply === "y") { output.replaceChildren(); $("input-container").hidden = true; return ["Thank you for visiting my Portfolio Website.\n~Siddhant Damre\nSession terminated. Reload the page to start again.\n"]; }
    if (reply !== "n") return ["Please enter y or n.\n"];
    confirmingExit = false; context = "portfolio"; return ["Exit cancelled. You may continue.\n"];
  }
  const { word, name, args } = parse(line);
  if (!word) return [];
  if (!name) { const s = suggest(word, COMMANDS); return [`Command not found: ${word}\n`, ...(s ? ["Did you mean ", chip(s), "?\n"] : ["Type ", chip("help"), " for the list.\n"])]; }
  if (name === "clear") { output.replaceChildren(); context = "portfolio"; return []; }
  if (name === "exit") { confirmingExit = true; context = "exit"; return ["Are you sure you want to exit? (y/n)\n"]; }
  if (name === "open") {
    const p = find(args[0]);
    if (!p) return [`Names: ${PROJECTS.map((x) => x.key).join(", ")}\n`];
    return [`${p.name}: `, link(p.demo ? "open the live demo" : "open the code", p.demo ?? p.repo), "\n"];
  }
  if (name === "run" && args.length) {
    const key = args[0].toLowerCase(), runner = Object.hasOwn(RUNNERS, key) ? RUNNERS[key] : null;
    if (!runner) return [`Nothing called "${args[0]}" to run. Type `, chip("run"), " for the list.\n"];
    context = key; print(`Loading ${runner.module} ...\n`);
    try { const p = find(runner.project); return [await execute(key, args.slice(1)), "\n", link("Code", p.repo), "  ", link("Full demo", p.demo), "\n"]; }
    catch (error) { return [`Could not run it: ${error.message}\n`]; }
  }
  context = name; return VIEWS[name]();
}

let busy = false;
async function submit(line) {
  if (busy) { if (printing) printing.skip = true; return; }
  busy = true;
  const text = line.trim();
  if (text) history.push(text);
  position = history.length;
  echo = output.appendChild(document.createElement("span"));
  echo.textContent = `${prompt.textContent} ${text}\n`; scroll();
  input.value = "";
  try { await type(await answer(text)); }
  finally { busy = false; prompt.textContent = `Siddhant@${context}:~$`; input.focus({ preventScroll: true }); }
}

const names = { open: PROJECTS.map((p) => p.key), run: Object.keys(RUNNERS) };
document.addEventListener("keydown", (e) => { if (printing && !["Shift", "Control", "Alt", "Meta"].includes(e.key)) printing.skip = true; });
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") submit(input.value);
  else if (e.key === "Tab" && input.value.trim()) { e.preventDefault(); input.value = complete(input.value, names); }
  else if (e.key === "ArrowUp" && position > 0) { e.preventDefault(); input.value = history[--position]; }
  else if (e.key === "ArrowDown") { position = Math.min(history.length, position + 1); input.value = history[position] ?? ""; }
});
// Clicking empty space focuses the input, unless the visitor is selecting text.
terminal.addEventListener("click", (e) => { if (!e.target.closest("a,button") && !String(getSelection())) input.focus({ preventScroll: true }); });

prompt.textContent = "Siddhant@portfolio:~$";
await type(["Welcome to Siddhant's Terminal Portfolio!\nI build AI systems and measure where they fail quietly.\n\n", chip("projects"), "  ", chip("run"), "  ", chip("about"), "  ", chip("resume"), "  ", chip("contact"), "  ", chip("help"), "\n"]);
// Shareable links: ?cmd=run+sensors+61+62+118+60
const wanted = new URLSearchParams(location.search).get("cmd");
if (wanted) submit(wanted.slice(0, 200));
