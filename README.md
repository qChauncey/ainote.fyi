# ainote

Source for [ainote.fyi](https://ainote.fyi): interactive study notes, plain static HTML deployed on Vercel.

- `index.html`: home page, one card per note
- `systems/index.html`: 计算机系统 (five parts: logic, processor, memory, processes, I/O)
- `ai/index.html`: AI 架构 (five parts plus an appendix; MiniMax-M4 report as the case study; part 6 = training and evaluation methods as general concepts; part 7 = a Qwen3-0.6B math training run as a case study)
- `models/index.html`: 模型架构对比 (13 open models compared part by part; five parts plus an appendix)
- `assets/toc.js`: site-wide left sidebar, chapter → part → section
- `assets/site.css`: the shared look, dealt with [tasteskill](https://github.com/Leonxlnx/taste-skill) (Familjen Grotesk + IBM Plex Mono, soft radius, hover and press layer; the mint palette is ainote's own); every page loads it last

Add a note: create `<name>/index.html`, add a card to `index.html`, add its parts and sections to `CH` in `assets/toc.js`, push to `main`. Vercel redeploys automatically.
