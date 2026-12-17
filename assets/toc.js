/* ainote site-wide table of contents: fixed left sidebar on wide screens, drawer on narrow ones.
   CH: chapters -> parts [part id, label, [[section id, label], ...]]. A part with no sections is a single link. */
(() => {
  const CH = [{"title": "计算机系统", "href": "/systems", "parts": [["p-logic", "1 数字逻辑", [["gates", "晶体管与逻辑门"], ["adder", "组合电路"], ["seq", "时序电路"]]], ["p-cpu", "2 处理器", [["ram", "内存阵列"], ["lc4", "指令执行：LC4"], ["translate", "从源码到指令"]]], ["p-mem", "3 内存", [["layout", "程序内存布局"], ["cache", "缓存与存储层级"], ["vm", "虚拟内存"]]], ["p-os", "4 进程与并发", [["proc", "进程与信号"], ["thread", "线程与竞态"]]], ["p-io", "5 I/O 与互连", [["io", "文件与 I/O"], ["xpu", "CPU、GPU 与总线"], ["net", "网络与 socket"]]], ["recap", "回顾", []]]}, {"title": "AI 架构", "href": "/ai", "parts": [["p-in", "1 输入与输出", [["tok", "分词与采样"], ["mm", "多模态输入"]]], ["p-attn", "2 注意力与记忆", [["attn", "注意力"], ["kv", "KV cache"], ["sparse", "稀疏注意力"]]], ["p-cap", "3 模型容量", [["moe", "混合专家 MoE"], ["params", "参数规模"], ["prec", "数值精度"]]], ["p-train", "4 训练", [["para", "分布式训练"], ["stages", "训练流程"], ["rl", "后训练"], ["lora", "LoRA 与 QLoRA"]]], ["p-serve", "5 推理部署", [["serve", "推理服务"], ["spec", "加速方式对比"]]], ["p-method", "6 训练与评测的方法", [["m-design", "实验设计"], ["m-eval", "评测长度与截断"], ["m-ci", "置信区间"], ["m-sft", "微调为什么会变差"], ["m-grpo", "GRPO 的损失与截断"], ["m-check", "检查清单"]]], ["p-case", "7 案例：0.6B 数学模型", [["c-setup", "设定与时间线"], ["c-results", "结果与归因"], ["c-grpo", "GRPO 三个版本"], ["c-lessons", "这次踩到的坑"]]], ["p-ref", "附录", [["link", "与计算机系统的联系"], ["map", "知识地图"]]]]}, {"title": "模型架构对比", "href": "/models", "parts": [["p-base", "1 共同骨架", [["base", "一个 decoder 块"], ["lineup", "十三个模型"]]], ["p-kv", "2 注意力与 KV", [["attnv", "注意力的变体"], ["kvcalc", "KV cache 对比"]]], ["p-ffn", "3 前馈与专家", [["moev", "专家怎么分"], ["scale", "总参数与激活参数"]]], ["p-mix", "4 层的排列", [["layers", "每一层用什么"], ["linear", "线性注意力与状态"]]], ["p-detail", "5 细节", [["pos", "位置编码与归一化"], ["extra", "其他小改动"]]], ["p-ref", "附录", [["table", "总表"], ["trend", "趋势"]]]]}];
  const m = location.pathname.match(/\/(systems|ai|models)(?:\/(?:index\.html)?|\.html)?$/);
  const cur = m ? '/' + m[1] : null;

  const st = document.createElement('style');
  st.textContent = `
.toc{position:fixed;top:0;bottom:0;left:0;width:252px;overflow-y:auto;background:var(--bg);border-right:1px solid var(--line);padding:18px 14px 90px;z-index:20;font:14px/1.45 "Familjen Grotesk","PingFang SC","Hiragino Sans GB","Noto Sans SC","Microsoft YaHei",system-ui,sans-serif}
.toc-home{display:block;font:500 22px "Familjen Grotesk","Familjen Grotesk",sans-serif;letter-spacing:-.02em;color:var(--ink);text-decoration:none;padding:4px 8px 14px}
.toc-ch{margin-bottom:16px}
.toc-ct{display:block;font-weight:500;color:var(--ink);text-decoration:none;padding:7px 8px;border-radius:8px}
.toc-ct:hover{background:var(--soft)}
.toc-ch.here .toc-ct{background:var(--inv);color:var(--invk)}
.toc-pt{display:block;margin:12px 0 2px;padding:4px 8px;border-radius:7px;font-weight:500;font-size:13px;color:var(--ink);text-decoration:none}
.toc-pt:hover{background:var(--soft)}
.toc-pt[aria-current]{background:var(--mint);color:#0b0b0b}
.toc ol{list-style:none;margin:2px 0 0 8px;padding:0 0 0 10px;border-left:1px solid var(--line)}
.toc ol a{display:block;padding:5px 8px;border-radius:7px;transition:background-color 120ms,color 120ms;color:var(--mute);text-decoration:none}
.toc ol a:hover{background:var(--soft);color:var(--ink)}
.toc ol a[aria-current]{background:var(--mint);color:#0b0b0b;font-weight:500}
.toc a:focus-visible,.toc-btn:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.toc-btn,.toc-bd{display:none}
@media(min-width:1100px){body.has-toc{padding-left:252px}}
@media(max-width:1099px){
.toc{width:min(300px,86vw);transform:translateX(-105%);transition:transform .2s ease}
body.toc-open .toc{transform:none}
.toc-btn{display:block;position:fixed;left:max(16px,env(safe-area-inset-left,0px));bottom:max(16px,env(safe-area-inset-bottom,0px));z-index:21;min-height:44px;padding:0 18px;border-radius:var(--r-btn,8px);border:1.5px solid #0b0b0b;background:#b8f5d0;color:#0b0b0b;font:500 15px "Familjen Grotesk","PingFang SC","Microsoft YaHei",sans-serif;cursor:pointer;box-shadow:0 2px 0 #0b0b0b}
body.toc-open .toc-bd{display:block;position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:19}}
@media (prefers-reduced-motion:reduce){.toc{transition:none}}`;
  document.head.appendChild(st);

  const nav = document.createElement('nav');
  nav.className = 'toc'; nav.id = 'toc'; nav.setAttribute('aria-label', '全站目录');
  let h = '<a class="toc-home" href="/">ainote</a>';
  for (const c of CH) {
    const here = c.href === cur, pre = here ? '' : c.href;
    h += `<div class="toc-ch${here ? ' here' : ''}"><a class="toc-ct" href="${c.href}">${c.title}</a>`;
    for (const [pid, label, items] of c.parts) {
      h += `<a class="toc-pt" href="${pre}#${pid}"${here ? ` data-id="${pid}"` : ''}>${label}</a>`;
      if (items.length) h += '<ol>' + items.map(([id, t]) => `<li><a href="${pre}#${id}"${here ? ` data-id="${id}"` : ''}>${t}</a></li>`).join('') + '</ol>';
    }
    h += '</div>';
  }
  nav.innerHTML = h;
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'toc-btn'; btn.textContent = '目录';
  btn.setAttribute('aria-controls', 'toc'); btn.setAttribute('aria-expanded', 'false');
  const bd = document.createElement('div'); bd.className = 'toc-bd';
  document.body.prepend(nav); document.body.append(btn, bd); document.body.classList.add('has-toc');

  const open = v => { document.body.classList.toggle('toc-open', v); btn.setAttribute('aria-expanded', String(v)); btn.textContent = v ? '关闭目录' : '目录'; };
  btn.onclick = () => open(!document.body.classList.contains('toc-open'));
  bd.onclick = () => open(false);
  nav.addEventListener('click', e => { if (e.target.closest('a')) open(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') open(false); });

  const links = [...nav.querySelectorAll('a[data-id]')];
  const byId = new Map(links.map(a => [a.dataset.id, a]));
  const secs = links.map(a => document.getElementById(a.dataset.id)).filter(Boolean);
  if (secs.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver(es => {
      for (const e of es) {
        if (!e.isIntersecting) continue;
        const a = byId.get(e.target.id); if (!a) continue;
        links.forEach(x => x.removeAttribute('aria-current'));
        a.setAttribute('aria-current', 'true');
        const top = a.offsetTop, vh = nav.clientHeight;
        if (top < nav.scrollTop + 60 || top > nav.scrollTop + vh - 60) nav.scrollTop = top - vh / 2;
      }
    }, { rootMargin: '-35% 0px -60% 0px' });
    secs.forEach(s => spy.observe(s));
  }
})();
