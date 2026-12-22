// Findings are copied from each project's README on its main branch.
export const PAGES = "https://siddhantdamre.github.io";
const GH = "https://github.com/Siddhantdamre";
const p = (key, name, finding, repo, demo) => ({ key, name, finding, repo: `${GH}/${repo}`, demo: demo === null ? null : `${PAGES}/${repo}/${demo ?? ""}` });

export const PROJECTS = [
  p("holup", "When the Model Says Holup", "On a 40-task commit / abstain / escalate benchmark, the top model's 75% ties a rule that never looks at the evidence.", "When-the-Model-Says-Holup"),
  p("deic", "DEIC sensor diagnostics", "Redundant sensors disagree: commit to a reading, abstain, or say which sensor to check first.", "Wait-a-minute...who-are-you"),
  p("netai", "Net.AI", "The original per-packet features catch 0% of port scans, exfiltration and DNS tunnels. Per-host features catch 90-100%.", "Net.AI"),
  p("water", "clearWattson", "On a real German waterworks record, physical sensor checks cut false water alerts to 0.48 a week, from 1.44.", "clearWattson"),
  p("reservoir", "Water.DRIE", "Reservoir dry-up probabilities on 12 California reservoirs: Brier skill 0.49 at 30 days.", "Water.DRIE"),
  p("sketch", "sketchAI", "Turns a witness description into a sketch prompt while keeping what the witness was unsure about.", "sketchAI"),
  p("kathakaar", "Kathakaar", "A claim linter tested against its own mutation benchmark: single-fact errors caught went from 8/25 to 25/25.", "Kathakaar", "linter.html"),
  p("stones", "Healing Stones", "3D fragment registration for broken Mayan artifacts, with a benchmark that runs in the browser.", "GSoC-2026-HumanAI-Healing-Stones"),
  p("saamc", "SAAMC", "A negative result on my own design: the gated safety kernel leaves 85.5% of shifted-map episodes in lava, versus 85.6% with no kernel.", "SAAMC"),
  p("privacy", "DP-SGD audit", "An empirical audit that catches a private-training bug: claims epsilon 2, true value about 62.", "AI_scalable_data_privacy", null),
  p("dhvanishield", "DhvaniShield", "An on-device scam-call guard that never says \"safe\".", "dhvanishield", null),
  p("lunarland", "LunarLand", "All 10 DQN seeds print \"solved\"; only 6 of 10 saved checkpoints average 200 on fresh episodes. PyTorch.", "lunarland", null),
];

// Earlier work, in the original wording. Linked only where a repository exists.
export const EARLIER = [
  ["Mental Health Support Platform", "A mental well-being platform featuring mood tracking, and mental health resources.", "MEAN Stack"],
  ["Stock Market Dashboard", "A full-featured stock analysis tool with technical indicators (MACD, Aroon, Supertrend, RSI), buy/sell signals, profit/loss, risk management, and historical charts for NIFTY 100.", "Streamlit, yFinance, pandas-ta, Plotly"],
  ["Tax Invoice Software", "A PHP & MySQL-powered invoice management system with login, client management, and company details modules.", "PHP, MySQL, HTML, CSS"],
  ["Encrypted Chat Application", "A secure chat application using Django Channels, AES encryption, FrodoKEM, and XMSS for quantum-resistant communication.", "Django, WebSockets, Python, Cryptography"],
  ["Bio Pellet Plant Locator", "A MERN stack web app to locate bio pellet plants using pincode search, integrated with PayPal payments and map services.", "MongoDB, Express.js, React.js, Node.js", `${GH}/Bio-Pellet`],
  ["Flash Card Generator", "A study tool to generate customizable flashcards for quick revision and spaced repetition learning.", "MongoDB, Express.js, React.js, Node.js", `${GH}/Flash`],
  ["Air Quality Management System (IoT)", "An IoT-based model to monitor air pollution with real-time data and alert systems for hazardous environments.", "IoT Sensors, Python, Embedded Systems"],
  ["Background Remover Tool", "A web tool to remove image backgrounds using ML/CV techniques, wrapped in a clean MERN stack interface.", "MongoDB, Express.js, React.js, Node.js"],
  ["BioPellet Plant Website", "A full-stack web application developed for a bio-pellet manufacturing plant, featuring responsive design, smooth content integration, and scalable architecture.", "React.js, Node.js, JavaScript, HTML, CSS"],
].map(([name, about, tech, link]) => ({ name, about, tech, link }));
