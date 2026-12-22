# Sid's terminal

My portfolio as a terminal. It does more than list projects: **it runs them.** Type `run sensors 61 62 118 60` and the page downloads the engine from my sensor-diagnostics project's live site, runs it in your browser and prints the verdict.

**[Open the terminal](https://siddhantdamre.github.io/Sid-s_terminal/)**, or jump straight to a command:

| Link | What happens |
|---|---|
| [`run sensors 61 62 118 60`](https://siddhantdamre.github.io/Sid-s_terminal/?cmd=run+sensors+61+62+118+60) | Three sensors agree and one does not: act, or check a sensor first? ([DEIC](https://github.com/Siddhantdamre/Wait-a-minute...who-are-you)) |
| [`run witness ...`](https://siddhantdamre.github.io/Sid-s_terminal/?cmd=run+witness+tall+man,+maybe+a+beard,+short+brown+hair) | Splits a witness description into stated, unsure and never mentioned ([sketchAI](https://github.com/Siddhantdamre/sketchAI)) |
| [`run water 7`](https://siddhantdamre.github.io/Sid-s_terminal/?cmd=run+water+7) | Simulates a week of faulty water sensors under two alert policies ([clearWattson](https://github.com/Siddhantdamre/clearWattson)) |
| [`run attacks 3`](https://siddhantdamre.github.io/Sid-s_terminal/?cmd=run+attacks+3) | Hides network attacks in simulated traffic and compares four detectors ([Net.AI](https://github.com/Siddhantdamre/Net.AI)) |
| [`projects`](https://siddhantdamre.github.io/Sid-s_terminal/?cmd=projects) | Twelve projects, one finding each, with code and demo links |

Every command is also a button, so nobody has to type. Tab completes, arrow keys recall history, and the original command names (`showAbout`, `viewProjects`, ...) still work.

## How it works

The engines are not copied here. [`runners.mjs`](runners.mjs) imports each one from the project's own GitHub Pages site when you ask for it, so the terminal always runs the code that project currently ships. The cost is that a change in another repository can break a command here. A weekly CI job therefore runs every example against the live sites and checks every project link.

What you type is parsed, never evaluated, and output is added as text rather than HTML, so `?cmd=` links cannot inject anything.

## Run it locally

```bash
python -m http.server 8080   # then open http://localhost:8080
npm test                     # command parsing and argument checks
npm run check:live           # runs all four engines from their live sites
```

A local server is needed because browsers do not load ES modules from `file://`. The site itself has no dependencies and no build step.

## Limits

- `run` needs a network connection, and `water` and `attacks` use simulated data.
- The one-line findings in [`projects.mjs`](projects.mjs) are written by hand from each project's README. CI checks the links, not the wording.

## License

MIT
