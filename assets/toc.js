/* ainote site-wide table of contents: fixed left sidebar on wide screens, drawer on narrow ones.
   Add a chapter: append to CH with its path and [section id, label] pairs. */
(() => {
  const CH = [
    { title: '计算机系统', href: '/systems', items: [
      ['gates', '晶体管与逻辑门'], ['adder', '组合电路'], ['seq', '时序电路'], ['ram', '内存阵列'],
      ['lc4', 'LC4 CPU'], ['translate', '高级语言 → 指令'], ['layout', '程序内存布局'], ['cache', '存储层级与缓存'],
      ['xpu', 'CPU、GPU 与总线'], ['vm', '虚拟内存'], ['proc', '进程与线程'], ['io', '文件与 I/O'],
      ['net', '网络'], ['recap', '总结']] },
    { title: 'AI 架构', href: '/ai', items: [
      ['tok', '分词与采样'], ['mm', '多模态输入'], ['attn', '注意力'], ['kv', 'KV cache'],
      ['sparse', '稀疏注意力'], ['moe', '混合专家 MoE'], ['params', '参数规模'], ['prec', '数值精度'],
      ['para', '分布式训练'], ['stages', '训练流程'], ['rl', '后训练'], ['serve', '推理服务'],
      ['link', '与系统课的交汇'], ['map', '知识地图']] }
  ];
  const m = location.pathname.match(/\/(systems|ai)(?:\/(?:index\.html)?|\.html)?$/);
  const cur = m ? '/' + m[1] : null;

  const st = document.createElement('style');
  st.textContent = `
.toc{position:fixed;top:0;bottom:0;left:0;width:252px;overflow-y:auto;background:var(--bg);border-right:1px solid var(--line);padding:18px 14px 90px;z-index:20;font:14px/1.45 "Familjen Grotesk","PingFang SC","Hiragino Sans GB","Noto Sans SC","Microsoft YaHei",system-ui,sans-serif}
.toc-home{display:block;font:500 22px "Familjen Grotesk","Familjen Grotesk",sans-serif;letter-spacing:-.02em;color:var(--ink);text-decoration:none;padding:4px 8px 14px}
.toc-ch{margin-bottom:16px}
.toc-ct{display:block;font-weight:500;color:var(--ink);text-decoration:none;padding:7px 8px;border-radius:8px}
.toc-ct:hover{background:var(--soft)}
.toc-ch.here .toc-ct{background:var(--inv);color:var(--invk)}
.toc ol{list-style:none;margin:6px 0 0 8px;padding:0 0 0 10px;border-left:1px solid var(--line)}
.toc ol a{display:block;padding:5px 8px;border-radius:0 6px 6px 0;transition:background-color 120ms,color 120ms;color:var(--mute);text-decoration:none}
.toc ol a:hover{background:var(--soft);color:var(--ink)}
.toc ol a[aria-current]{color:var(--ink);font-weight:500;background:var(--soft);box-shadow:inset 2px 0 0 var(--mint)}
.toc a:focus-visible,.toc-btn:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.toc-btn,.toc-bd{display:none}
@media(min-width:1100px){body.has-toc{padding-left:252px}}
@media(max-width:1099px){
.toc{width:min(300px,86vw);transform:translateX(-105%);transition:transform .2s ease}
body.toc-open .toc{transform:none}
.toc-btn{display:block;position:fixed;left:max(16px,env(safe-area-inset-left,0px));bottom:max(16px,env(safe-area-inset-bottom,0px));z-index:21;min-height:44px;padding:0 18px;border-radius:var(--r-btn,8px);border:1px solid var(--mint);background:var(--mint);color:var(--mk);font:500 15px "Familjen Grotesk","PingFang SC","Microsoft YaHei",sans-serif;cursor:pointer;box-shadow:0 8px 20px rgba(17,17,17,.18)}
body.toc-open .toc-bd{display:block;position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:19}}
@media (prefers-reduced-motion:reduce){.toc{transition:none}}`;
  document.head.appendChild(st);

  const nav = document.createElement('nav');
  nav.className = 'toc'; nav.id = 'toc'; nav.setAttribute('aria-label', '全站目录');
  let h = '<a class="toc-home" href="/">ainote</a>';
  for (const c of CH) {
    const here = c.href === cur;
    h += `<div class="toc-ch${here ? ' here' : ''}"><a class="toc-ct" href="${c.href}">${c.title}</a><ol>` +
      c.items.map(([id, t]) => `<li><a href="${here ? '' : c.href}#${id}"${here ? ` data-id="${id}"` : ''}>${t}</a></li>`).join('') +
      '</ol></div>';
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
