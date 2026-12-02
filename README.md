# How Harnesses Work

An animated slide deck that explains **agent harnesses**, the software around a language model that turns it into an agent. It walks through TinyAgent, pi, OpenCode, Hermes and OpenClaw, one concept per slide, with simple animated diagrams: numbers, charts and icons instead of paragraphs.

The content follows Maarten Grootendorst's post [A Visual Guide to Agent Harnesses](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-agent-harnesses). All diagrams here are redrawn from scratch; none of the post's figures are copied.

Companion project: [how_agent_works](https://github.com/gangtao/how_agent_works).

## Slides

38 slides in seven sections, with a cover slide first and a closing recap last. Each harness section opens with an architecture slide (stats on the left, how the pieces connect on the right).

| Section | Slides |
|---|---|
| Basics | cover, the idea in one picture, same model / four agents, what an agent does, model + harness = agent, code size drawn to scale, coding core vs assistant layer |
| TinyAgent | architecture (six modules), the ReAct loop, one loop in five stages |
| pi | architecture, compaction (184k / 20k), session tree, one-line edits, log truncation (15,000 → 2,000 lines), steering vs follow-up |
| OpenCode | architecture, server + SQLite session, Code Mode, Plan vs Build, subagents (40k → ~200 tokens) |
| Hermes | architecture, self-written memory, lazy-loaded skills (30 vs 1,200 tokens), learned skills, parallel subagents |
| OpenClaw | architecture, gateway with private and group sessions, 30-minute heartbeat, memory flush and dreaming, hybrid search |
| Compare | Turn 1 tokens, when each compacts, where memory lives, best fit and trade-off, shared core vs extras, complete anatomy, closing recap |

## Use

The deck is in English and Chinese. Press the `中文` / `EN` button to switch, or open it with `?lang=zh`. The choice is remembered in the browser.


Open `index.html` in a browser (or the GitHub Pages site). Keys: `←` `→` to move, `R` to replay. Swipe works on phones. `Auto-play` steps through the whole deck. Deep link to a slide with `#n`, and speed up with `?speed=2`.

`styles/` holds the three style samples the clay style was chosen from.

## Build

The page is a single self-contained HTML file built from `src/`:

```
python3 tools/build.py
```

- `src/deck.html` page shell and CSS
- `src/engine.js` clay drawing helpers (blocks, nodes, pills, docs) and the animation runner
- `src/slides1.js` … `slides4.js` one `slide({id,...})` call per slide; a later slide with the same id replaces an earlier one, and `ORDER` at the end of `slides4.js` sets the running order
- `src/boot.js` navigation and the language switch
- `src/i18n.js` + `src/zh.json` Chinese text: every label goes through `T()`, so slide code stays in English
- `src/icons.json` [Lucide](https://lucide.dev) icon paths (ISC license)
- `src/logos/` project logos, taken from each project's own site or repo ([pi](https://pi.dev), [OpenCode](https://github.com/sst/opencode), [Hermes Agent](https://github.com/NousResearch/hermes-agent), [OpenClaw](https://github.com/openclaw/openclaw)); they belong to their projects and are used only to identify them

## License

MIT
