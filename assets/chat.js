// "Ask about Ashok" chat assistant.
// Hybrid: confident matches are answered instantly from window.CHAT_KB; everything else goes to
// /api/chat (Workers AI, grounded in his profile). If the AI is unavailable, the closest local answer is used.
(() => {
  const KB = window.CHAT_KB || [], SUGGEST = window.CHAT_SUGGEST || [];
  const EMAIL = 'ashokexplore@yahoo.co.in';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- local matcher ----------
  const STOP = new Set(('a an the is are was were be been being am do does did doing done have has had having he his him himself she her ' +
    'ashok ashoks kumar venkatesan i me my we our you your it its this that these those of in on at to for from with by about as into ' +
    'over what which who whom whose when where why how can could would should will shall may might must tell please show give know any some ' +
    'much many more most there their them they or and but if so than then also just get got like s anything something thing things ' +
    'explain describe detail details share list okay ok yes no not').split(' '));
  const PHRASES = [
    [/\bibm\s*i\b|\bas\s*\/?\s*400\b|\bi\s*series\b|\bisystem\b/g, ' ibmi '],
    [/\bci\s*\/?\s*cd\b/g, ' cicd '], [/\breal[\s-]*time\b/g, ' realtime '],
    [/\bneuro\s*x\b/g, ' neurox '], [/\bvideo[\s-]*to[\s-]*world\b/g, ' videotoworld '],
    [/\bship\s*lens\b/g, ' shiplens '], [/\bclip\s*vault\b/g, ' clipvault '], [/\bneat\s*desk\b/g, ' neatdesk '],
    [/\bgreen\s*screen\b/g, ' greenscreen '], [/\bopen[\s-]*source\b/g, ' opensource '],
    [/\bgen\s*ai\b|\bchat\s*gpt\b|\bgpt\b/g, ' ai llm '], [/\bk8s\b/g, ' kubernetes '], [/\bc\.?v\.?\b/g, ' resume ']
  ];
  const norm = s => { s = ' ' + String(s).toLowerCase().replace(/[’']/g, '') + ' '; for (const [re, to] of PHRASES) s = s.replace(re, to); return s; };
  const toks = s => norm(s).split(/[^a-z0-9]+/).filter(w => w && !STOP.has(w))
    .map(w => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w).slice(0, 6));

  const entries = KB.map(e => ({ ...e, set: new Set(toks(e.k)) }));
  const df = new Map();
  entries.forEach(e => e.set.forEach(t => df.set(t, (df.get(t) || 0) + 1)));
  const N = entries.length, idf = t => Math.log((N + 1) / ((df.get(t) || 0) + 0.5));

  function match(q) {
    const raw = norm(q), Q = [...new Set(toks(q))];
    if (!Q.length) {
      if (/\b(who|what|about|he|him|his|ashok)\b/.test(raw)) return { e: entries.find(e => e.id === 'who'), score: 1, gap: 1 };
      return { e: null, score: 0, gap: 0 };
    }
    const total = Q.reduce((s, t) => s + idf(t), 0);
    const ranked = entries.map(e => ({ e, score: Q.reduce((s, t) => s + (e.set.has(t) ? idf(t) : 0), 0) / total }))
      .sort((a, b) => b.score - a.score);
    return { e: ranked[0].e, score: ranked[0].score, gap: ranked[0].score - (ranked[1] ? ranked[1].score : 0) };
  }

  // ---------- rendering ----------
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const inline = s => esc(s)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(((?:https:\/\/|mailto:)[^)\s]+)\)/g, (m, t, u) => `<a href="${u}" ${u.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${t}</a>`)
    .replace(/(^|[\s(])((?:https:\/\/)[^\s<)]+)/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>')
    .replace(/(^|[\s(])([a-z0-9._-]+@[a-z0-9.-]+\.[a-z]{2,})(?![^<]*<\/a>)/gi, '$1<a href="mailto:$2">$2</a>');
  function md(src) {
    const out = []; let list = null, para = [];
    const flush = () => { if (para.length) { out.push('<p>' + para.map(inline).join('<br>') + '</p>'); para = []; } };
    for (const line of src.replace(/\r/g, '').split('\n')) {
      const li = line.match(/^\s*(?:[-•*]|\d+[.)])\s+(.*)$/);
      if (li) { flush(); if (!list) { list = []; } list.push('<li>' + inline(li[1]) + '</li>'); continue; }
      if (list) { out.push('<ul>' + list.join('') + '</ul>'); list = null; }
      if (!line.trim()) flush(); else para.push(line.trim());
    }
    flush(); if (list) out.push('<ul>' + list.join('') + '</ul>');
    return out.join('');
  }
  // Render a growing prefix without showing half-written formatting.
  function safePrefix(src, n) {
    let p = src.slice(0, n);
    const lb = p.lastIndexOf('['); if (lb > p.lastIndexOf(')') ) p = p.slice(0, lb);
    if ((p.match(/\*\*/g) || []).length % 2) p += '**';
    return p;
  }

  // ---------- UI ----------
  const root = document.createElement('div');
  root.className = 'cb';
  root.innerHTML = `
    <div class="cb-teaser" id="cb-teaser" hidden><button type="button" class="cb-teaser-x" aria-label="Dismiss">×</button>
      <b>Have a question about Ashok?</b><span>Ask his assistant about his work, skills or projects.</span></div>
    <button type="button" class="cb-launch" id="cb-launch" aria-expanded="false" aria-controls="cb-panel" aria-label="Ask about Ashok">
      <svg class="cb-i-chat" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.6c-.5.4-1.3.1-1.3-.6V16A2.5 2.5 0 0 1 4 13.5z" fill="currentColor"/><circle cx="8.5" cy="9.5" r="1.2" fill="#fff"/><circle cx="12" cy="9.5" r="1.2" fill="#fff"/><circle cx="15.5" cy="9.5" r="1.2" fill="#fff"/></svg>
      <svg class="cb-i-x" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
      <span class="cb-dot" aria-hidden="true"></span>
    </button>
    <div class="cb-panel" id="cb-panel" role="dialog" aria-modal="false" aria-labelledby="cb-title" hidden>
      <div class="cb-head">
        <img src="/img/ashok.jpg" alt="" width="40" height="40">
        <div><h2 id="cb-title">Ask about Ashok</h2><p><span class="cb-live" aria-hidden="true"></span>AI assistant · from his profile</p></div>
        <button type="button" class="cb-reset" id="cb-reset" title="Start over" aria-label="Start a new conversation"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <button type="button" class="cb-close" id="cb-close" aria-label="Close chat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
      </div>
      <div class="cb-log" id="cb-log" aria-live="polite"></div>
      <div class="cb-sug" id="cb-sug"></div>
      <form class="cb-form" id="cb-form" autocomplete="off">
        <label class="cb-sr" for="cb-in">Your question</label>
        <input id="cb-in" type="text" maxlength="500" placeholder="Ask about his experience, projects…" enterkeyhint="send">
        <button type="submit" aria-label="Send"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l15-7-5 15-2.5-6.5z" fill="currentColor"/></svg></button>
      </form>
      <p class="cb-note">AI can make mistakes. Please confirm important details with Ashok.</p>
    </div>`;
  document.body.appendChild(root);

  const $ = id => root.querySelector('#' + id);
  const launch = $('cb-launch'), panel = $('cb-panel'), log = $('cb-log'), sug = $('cb-sug'), form = $('cb-form'), input = $('cb-in'), teaser = $('cb-teaser');
  let history = [], busy = false, started = false;

  const scroll = () => { log.scrollTop = log.scrollHeight; };
  function bubble(role, html, src) {
    const d = document.createElement('div');
    d.className = 'cb-msg cb-' + role; if (src) d.dataset.src = src;
    d.innerHTML = html; log.appendChild(d); scroll(); return d;
  }
  function typeOut(el, src) {
    return new Promise(res => {
      if (reduceMotion) { el.innerHTML = md(src); scroll(); return res(); }
      let n = 0; const step = Math.max(3, Math.round(src.length / 90));
      const t = setInterval(() => {
        n = Math.min(src.length, n + step);
        el.innerHTML = md(safePrefix(src, n)); scroll();
        if (n >= src.length) { clearInterval(t); el.innerHTML = md(src); res(); }
      }, 16);
    });
  }
  function chips(list) {
    sug.innerHTML = '';
    list.forEach(([q, id]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = q; b.onclick = () => ask(q, id); sug.appendChild(b); });
    sug.hidden = !list.length;
    scroll();
  }
  function greet() {
    log.innerHTML = ''; history = [];
    bubble('bot', md("Hi, I'm Ashok's assistant. Ask me about his **experience**, **architecture case studies**, **skills**, **certifications** or **GitHub projects**."), 'greet');
    chips(SUGGEST);
  }

  async function askAI() {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 20000);
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: history.slice(-8) }), signal: ctl.signal });
      if (!r.ok) return null;
      const j = await r.json();
      return typeof j.answer === 'string' && j.answer.trim() ? j.answer.trim() : null;
    } catch { return null; } finally { clearTimeout(timer); }
  }

  async function ask(q, id) {
    q = String(q || '').trim().slice(0, 500);
    if (!q || busy) return;
    busy = true; input.value = ''; chips([]);
    bubble('user', esc(q));
    const prior = history.some(m => m.role === 'user');
    history.push({ role: 'user', content: q });
    const m = id ? { e: entries.find(e => e.id === id), score: 1, gap: 1 } : match(q);
    const followUp = !id && prior && /\b(that|it|this|those|them|more|elaborate|why|how so|which one|and)\b/i.test(q) && m.score < 0.85;
    const confident = m.e && m.score >= 0.6 && m.gap >= 0.12 && !followUp;

    const typing = bubble('bot cb-typing', '<span></span><span></span><span></span>');
    let answer, src;
    if (confident) {
      await new Promise(r => setTimeout(r, reduceMotion ? 0 : 450));
      answer = m.e.a; src = 'local';
    } else {
      answer = await askAI(); src = 'ai';
      if (!answer) {
        src = 'fallback';
        answer = m.e && m.score >= 0.3 ? m.e.a
          : `I don't have that detail here. Ashok is happy to answer directly: email [${EMAIL}](mailto:${EMAIL}) or message him on [LinkedIn](https://www.linkedin.com/in/ashokkumar1983/).`;
      }
    }
    typing.remove();
    const el = bubble('bot', '', src);
    await typeOut(el, answer);
    history.push({ role: 'assistant', content: answer });
    if (history.length > 16) history = history.slice(-16);
    const rest = SUGGEST.filter(([s]) => !history.some(h => h.content === s));
    chips(rest.slice(0, 3));
    busy = false; input.focus({ preventScroll: true });
  }

  function open() {
    panel.hidden = false; root.classList.add('cb-open'); launch.setAttribute('aria-expanded', 'true');
    teaser.hidden = true; sessionStorage.setItem('cb-seen', '1');
    if (!started) { started = true; greet(); }
    setTimeout(() => input.focus({ preventScroll: true }), 50);
  }
  function close() {
    root.classList.remove('cb-open'); launch.setAttribute('aria-expanded', 'false');
    setTimeout(() => { if (!root.classList.contains('cb-open')) panel.hidden = true; }, 200);
    launch.focus({ preventScroll: true });
  }
  launch.onclick = () => (root.classList.contains('cb-open') ? close() : open());
  $('cb-close').onclick = close;
  $('cb-reset').onclick = () => { if (!busy) greet(); };
  form.onsubmit = e => { e.preventDefault(); ask(input.value); };
  root.addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('cb-open')) close(); });
  teaser.querySelector('.cb-teaser-x').onclick = e => { e.stopPropagation(); teaser.hidden = true; sessionStorage.setItem('cb-seen', '1'); };
  teaser.onclick = open;
  document.querySelectorAll('[data-open-chat]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); open(); }));

  if (!sessionStorage.getItem('cb-seen')) setTimeout(() => { if (!root.classList.contains('cb-open')) teaser.hidden = false; }, 6000);

  window.__chat = { match, ask, open }; // handy for testing in the console
})();
