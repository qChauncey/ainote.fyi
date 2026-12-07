# ainote

Source for [ainote.fyi](https://ainote.fyi): interactive study notes, plain static HTML deployed on Vercel.

- `index.html`: home page, one card per note
- `systems/index.html`: 计算机系统全景 (CIT 591 / 593 / 595)
- `ai/index.html`: AI 架构 (MiniMax-M4 report as the case study)
- `assets/toc.js`: site-wide left sidebar; add a chapter's sections to `CH` there

Add a note: create `<name>/index.html`, add a card to `index.html`, add its sections to `assets/toc.js`, push to `main`. Vercel redeploys automatically.
