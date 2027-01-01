// Ghost 관리자 화면에서 실행: 글의 lexical에서 Blocks 문단만 새 문단으로 바꾼다.
window.vzRun = async (D, L, slugs, save) => {
  const api = '/ghost/api/admin/posts/', H = { 'Accept-Version': 'v5.0', 'Content-Type': 'application/json' };
  const txt = n => n.text || (n.children || []).map(txt).join('');
  const T = t => ({ detail: 0, format: 0, mode: 'normal', style: '', text: t, type: 'extended-text', version: 1 });
  const nodes = md => md.split(/(\[[^\]]+\]\([^)]+\))/).filter(Boolean).map(s => {
    const m = s.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? { children: [T(m[1])], direction: 'ltr', format: '', indent: 0, type: 'link', version: 1, rel: null, target: null, title: null, url: m[2] } : T(s);
  });
  const out = [], isB = s => /Vizney Blocks/.test(s);
  for (const slug of slugs) {
    const p = (await (await fetch(api + 'slug/' + slug + '/?formats=lexical', { headers: H, credentials: 'include' })).json()).posts[0];
    const doc = JSON.parse(p.lexical), ch = doc.root.children, before = ch.map(c => JSON.stringify(c)), changed = [];
    const setP = (i, md) => { changed.push(i); ch[i] = { ...ch[i], children: nodes(md) }; };
    let removed = [];
    if (D.charts[slug]) {
      const hit = ch.map((c, i) => [c, i]).filter(([c]) => c.type === 'paragraph' && isB(txt(c)));
      if (hit.length !== 1 || ch[hit[0][1] + 1]?.type !== 'html') { out.push([slug, 'shape', hit.map(h => h[1]), ch.map(c => c.type)]); continue; }
      setP(hit[0][1], D.charts[slug][L]);
    } else {
      const W = D.why[L], a = ch.findIndex(c => c.type === 'paragraph' && txt(c).includes(W.from));
      const r = ch.findIndex((c, i) => i > a && c.type === 'paragraph' && isB(txt(c)));
      if (a < 0 || r < 0 || !/npx skills add/.test(before[r + 1]) || !/contact-us/.test(before[r + 2])) { out.push([slug, 'shape', a, r, ch.map(c => c.type)]); continue; }
      setP(a, txt(ch[a]).replace(W.from, W.to)); setP(r + 2, W.end); removed = ch.splice(r, 2).map(c => c.type);
    }
    const rec = { slug, status: p.status, n: [before.length, ch.length], changed, removed, left: ch.filter(c => c.type !== 'html' && isB(JSON.stringify(c))).length, was: changed.map(i => JSON.parse(before[i]).children.map(c => c.type + (c.format ? ':' + c.format : '')).join()) };
    if (save) {
      const r = await fetch(api + p.id + '/?save_revision=true&formats=lexical', { method: 'PUT', headers: H, credentials: 'include', body: JSON.stringify({ posts: [{ lexical: JSON.stringify(doc), updated_at: p.updated_at }] }) });
      rec.http = r.status; const q = (await r.json()).posts?.[0];
      rec.same = !!q && q.status === p.status && q.published_at === p.published_at && JSON.parse(q.lexical).root.children.length === ch.length;
    }
    out.push(rec);
  }
  return JSON.stringify(out);
};
