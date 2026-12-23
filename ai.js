/* 암기마스터 AI 학습실 — ai.js (app.js 다음에 로드)
 * 💬 AI 질의응답(앱 답안 근거·출처 표시) / ✍ AI 채점·첨삭(사진·타자) / 📈 맞춤 학습·추천 / 🧩 자료 → 카드 자동 생성
 * + Ctrl+K 전체 검색(모든 세트).  API 키는 이 기기 브라우저(localStorage)에만 저장, 요청은 기기 → Google/Anthropic 으로 직접 전송.
 */
(function () {
  'use strict';
  const A = window.AMG; if (!A) return;
  const $ = (s, el = document) => el.querySelector(s);
  const main = $('#main');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const plain = s => String(s == null ? '' : s).replace(/\[\[|\]\]|\{\{|\}\}|\*\*/g, '');
  const arr = v => v == null ? [] : Array.isArray(v) ? v : [v];
  const LSG = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

  // ---------- 설정 ----------
  const DEF = { prov: 'gemini', gkey: '', gmodel: 'gemini-3.5-flash', ckey: '', cmodel: 'claude-opus-5-5', effort: 'medium' };
  const cfg = () => Object.assign({}, DEF, LSG.get('amg_ai', {}));
  const keyOf = c => c.prov === 'claude' ? c.ckey : c.gkey;
  const hasKey = () => !!keyOf(cfg());
  const provName = c => c.prov === 'claude' ? 'Claude · ' + c.cmodel : 'Gemini · ' + c.gmodel;

  // ---------- 공정 분류 ----------
  const PG = ['가설·양중', '토공사', '기초', '거푸집·동바리', '콘크리트', '철골·강구조', '초고층·PC·모듈러', '마감·방수·커튼월', '총론·안전·환경'];
  const CATMAP = { '가설·건설기계': 0, '토공·지반': 1, '기초': 2, '거푸집': 3, '철근': 4, '콘크리트 재료·배합': 4, '줄눈·양생': 4, '특수콘크리트': 4, '콘크리트 시공·품질': 4, '구조·내진': 4,
    '강구조': 5, 'PC·모듈러': 6, '초고층·커튼월': 6, '마감(타일·방수·목재)': 7, '창호·유리': 7, '단열·결로·실내환경': 7, '스마트건설·친환경': 8, '안전·환경': 8, '계약·제도·CM': 8, '공정·원가관리': 8 };
  const GRX = [
    [0, /가설|비계|양중|타워|크레인|리프트|호이스트|건설기계|동력|가시설|작업발판|안전난간|낙하물/],
    [1, /흙막이|토공|지반|어스앵커|Earth|지하수|배수|굴착|히빙|보일링|파이핑|CIP|SCW|Slurry|지하연속벽|탑다운|Top.?down|계측|그라우팅|토압|흙/i],
    [2, /기초|말뚝|파일|Pile|부력|부상|기성|현장타설|PHC|선행하중|지내력|매트/i],
    [3, /거푸집|동바리|데크|Deck|Form|갱폼|알폼|슬립폼|클라이밍|측압|잭서포트|Jack/i],
    [5, /철골|강구조|용접|볼트|고력|앵커볼트|주각|내화피복|강재|Stud|스터드|도장.*철골/i],
    [6, /초고층|PC|모듈러|OSC|프리캐스트|커튼월.*초고층|피난안전|Column Shortening|기둥축소|Core|코어/i],
    [7, /방수|커튼월|CW|실링|타일|석재|석공사|미장|도장|창호|유리|단열|결로|ALC|조적|마감|지붕|옥상|누수|실내공기|층간소음|바닥/i],
    [4, /콘크리트|철근|배합|양생|균열|타설|줄눈|블리딩|크리프|건조수축|서중|한중|매스|고강도|고유동|중성화|염해|알칼리|폭렬|레미콘|시멘트|이음|정착/],
    [8, /안전|위험|환경|공해|폐기물|CM|계약|공정|원가|품질|BIM|스마트|LCC|VE|클레임|리모델링|하도급|방화|화재|사고|중대재해|친환경|탄소|제로에너지/i]];
  // NotebookLM 카탈로그(cat_*.js)가 답안에 붙여 둔 공정을 먼저 씀 (번호 범위로 세트 바로잡기는 app.js catData 와 같음)
  const CATG = {};
  (window.CAT || []).forEach(b => { if (!PG.includes(b.g)) return; arr(b.items).forEach(it => arr(it.app).forEach(x => {
    const [p, n0] = String(x).split(':'), n = +n0, k = p === 'ss' ? x : n >= 2000 ? 'sw:' + n : n >= 1000 ? 'st:' + n : n < 200 && p !== 'mo' ? 'ss:' + n : 'mo:' + n;
    if (!CATG[k]) CATG[k] = b.g; })); });
  function gOf(cat, title, body, key) {
    if (key && CATG[key]) return CATG[key];
    if (cat != null && CATMAP[cat] != null) return PG[CATMAP[cat]];
    for (const t of [title, body]) for (const [i, re] of GRX) if (re.test(t || '')) return PG[i];
    return PG[8];
  }

  // ---------- 지식 베이스: 모든 세트의 답안을 한 목록으로 ----------
  function flat(o, out, depth) {
    if (o == null || depth > 7) return out;
    if (typeof o === 'string') { const s = plain(o).trim(); if (s && !/^<svg/i.test(s)) out.push(s); return out; }
    if (typeof o === 'number') { out.push(String(o)); return out; }
    if (Array.isArray(o)) { o.forEach(v => flat(v, out, depth + 1)); return out; }
    if (typeof o === 'object') for (const k of Object.keys(o)) { if (/^(svg|img|ref|no|ss|full|term|s|app)$/.test(k)) continue; flat(o[k], out, depth + 1); }
    return out;
  }
  const SETL = Object.assign({ my: '내 카드' }, A.SETN || {});
  const tabFor = set => (set === 'mo' || set === 'st' || set === 'sw') ? 'wr' : 'simple';
  let DOCS = null, IDX = null;
  function docs() {
    if (DOCS) return DOCS;
    const D = [], W = window.Q || [], DW = window.DW || {}, SS = window.SS || {}, used = {};
    const push = (set, no, title, kind, cat, body, extra) => D.push(Object.assign({ key: set + ':' + no, set, no, title: plain(title), kind, g: gOf(cat, plain(title), body.slice(0, 300), set + ':' + no), text: body }, extra || {}));
    Object.keys(DW).map(Number).sort((a, b) => a - b).forEach(no => {
      const w = DW[no]; let src = w;
      if (w.ref) { src = W.find(x => x.no === w.ref); if (!src) return; used[w.ref] = 1; }
      push('dw', no, w.title || src.title, '용어', src.cat, flat(src, [], 0).join(' '), { figT: src.figT || '' });
    });
    W.forEach(x => { if (!used[x.no]) push('week', x.no, x.title, '용어', x.cat, flat(x, [], 0).join(' '), { figT: x.figT || '' }); });
    Object.keys(SS).map(Number).sort((a, b) => a - b).forEach(no => { const w = SS[no]; push('ss', no, w.title, '서술', w.cat, flat(w, [], 0).join(' '), { figT: w.figT || '' }); });
    Object.keys(window.MO || {}).forEach(g => arr(window.MO[g].items).forEach(it => {
      const set = it.no < 1000 ? 'mo' : it.no < 2000 ? 'st' : 'sw';
      push(set, it.no, it.q, it.term || it.no >= 2000 ? '용어' : '서술', null, flat(it, [], 0).join(' '), { figT: it.figT || '', grp: window.MO[g].title || g, ssno: it.ss, g: it.g && PG.includes(it.g) ? it.g : undefined });
    }));
    LSG.get('amg_mycards', []).forEach(c => push('my', c.id, c.title, c.type || '용어', null, flat(c, [], 0).join(' '), { card: c, g: c.g && PG.includes(c.g) ? c.g : null }));
    D.forEach(d => { if (!d.g) d.g = gOf(null, d.title, d.text.slice(0, 300)); });
    DOCS = D; IDX = null; return D;
  }
  const resetDocs = () => { DOCS = null; IDX = null; };
  // 한글 2글자 묶음(bigram) + 단어 단위 BM25 검색 — 형태소 분석 없이도 한국어 검색이 잘 됨
  function toks(s) {
    const out = [];
    String(s || '').toLowerCase().split(/[^0-9a-z가-힣]+/).forEach(w => {
      if (!w) return; if (w.length > 1 || /[a-z0-9]/.test(w)) out.push(w);
      if (/[가-힣]/.test(w) && w.length > 2) for (let i = 0; i < w.length - 1; i++) out.push(w.slice(i, i + 2));
    });
    return out;
  }
  function index() {
    if (IDX) return IDX;
    const D = docs(), df = {}, tf = [], len = [];
    D.forEach((d, i) => {
      const m = {}, tt = toks(d.title), bt = toks(d.text);
      tt.forEach(t => m[t] = (m[t] || 0) + 4); bt.forEach(t => m[t] = (m[t] || 0) + 1);
      tf[i] = m; len[i] = tt.length * 4 + bt.length; Object.keys(m).forEach(t => df[t] = (df[t] || 0) + 1);
    });
    const avg = len.reduce((a, b) => a + b, 0) / Math.max(1, len.length);
    IDX = { df, tf, len, avg, N: D.length }; return IDX;
  }
  function search(q, k, filt) {
    const D = docs(), I = index(), qt = Array.from(new Set(toks(q))); if (!qt.length) return [];
    const sc = [];
    D.forEach((d, i) => {
      if (filt && !filt(d)) return;
      let s = 0; const m = I.tf[i];
      qt.forEach(t => { const f = m[t]; if (!f) return; const idf = Math.log(1 + (I.N - I.df[t] + .5) / (I.df[t] + .5)); s += idf * f * 2.2 / (f + 1.2 * (.25 + .75 * I.len[i] / I.avg)); });
      if (s > 0) { if (d.title.toLowerCase().includes(String(q).toLowerCase().trim())) s += 6; sc.push([s, d]); }
    });
    return sc.sort((a, b) => b[0] - a[0]).slice(0, k || 8).map(x => x[1]);
  }
  const byKey = k => docs().find(d => d.key === k);
  const goBtn = (d, label) => d.set === 'my' ? '<a class="btn" href="#ai/gen/' + esc(d.no) + '">' + (label || '🧩 내 카드 열기') + '</a>'
    : '<button class="btn" data-goset="' + esc(d.set) + ':' + (+d.no) + ':' + tabFor(d.set) + '">' + (label || '▶ 답안 열기') + '</button>';
  const tagOf = d => '<span class="aitg">' + esc(SETL[d.set] || d.set) + ' ' + esc(d.no) + '</span>';

  // ---------- LLM 호출 (스트리밍) ----------
  async function sse(res, onEvt) {
    const rd = res.body.getReader(), dec = new TextDecoder(); let buf = '';
    for (;;) {
      const { done, value } = await rd.read(); if (done) break;
      buf += dec.decode(value, { stream: true });
      let i; while ((i = buf.indexOf('\n\n')) >= 0) {
        const ev = buf.slice(0, i); buf = buf.slice(i + 2);
        const data = ev.split('\n').filter(l => l.startsWith('data:')).map(l => l.slice(5).trim()).join('');
        if (data && data !== '[DONE]') { try { onEvt(JSON.parse(data)); } catch (e) {} }
      }
    }
  }
  async function errMsg(res) {
    let t = ''; try { t = await res.text(); } catch (e) {}
    let m = t; try { const j = JSON.parse(t); m = (j.error && (j.error.message || j.error.type)) || t; } catch (e) {}
    const hint = res.status === 401 || res.status === 403 ? ' — API 키를 확인하세요' : res.status === 429 ? ' — 사용량 한도/잠시 후 다시' : res.status === 404 ? ' — 모델 이름을 확인하세요' : '';
    return 'AI 오류 ' + res.status + hint + ': ' + String(m).slice(0, 300);
  }
  /** msgs: [{role:'user'|'assistant', text, files:[{mime,b64}]}] */
  async function llm({ system, msgs, json, onText, signal }) {
    const c = cfg(), key = keyOf(c); if (!key) throw new Error('설정에서 API 키를 먼저 넣어 주세요.');
    let out = '', stop = '';
    const emit = t => { if (!t) return; out += t; if (onText) onText(out); };
    if (c.prov === 'claude') {
      const body = { model: c.cmodel, max_tokens: 16000, stream: true, system, thinking: { type: 'adaptive' },
        messages: msgs.map(m => ({ role: m.role, content: arr(m.files).map(f => f.mime === 'application/pdf'
          ? { type: 'document', source: { type: 'base64', media_type: f.mime, data: f.b64 } }
          : { type: 'image', source: { type: 'base64', media_type: f.mime, data: f.b64 } }).concat([{ type: 'text', text: m.text || '.' }]) })) };
      if (/^claude-(haiku|opus|sonnet|fable)-5/.test(c.cmodel)) body.output_config = { effort: c.effort || 'medium' };
      const fb = /^claude-(opus-5|sonnet-5-5|fable-5)/.test(c.cmodel);
      const go = withFb => fetch('https://api.anthropic.com/v1/messages', { method: 'POST', signal,
        headers: Object.assign({ 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' }, withFb ? { 'anthropic-beta': 'server-side-fallback-2026-07-01' } : {}),
        body: JSON.stringify(withFb ? Object.assign({ fallbacks: 'default' }, body) : body) });
      let res; try { res = await go(fb); } catch (e) { if (!fb || (e && e.name === 'AbortError')) throw e; res = await go(false); }
      if (!res.ok && fb && res.status === 400) res = await go(false); // 자동 대체 모델 기능을 못 쓰는 계정이면 기본 요청으로
      if (!res.ok) throw new Error(await errMsg(res));
      await sse(res, e => {
        if (e.type === 'content_block_delta' && e.delta && e.delta.type === 'text_delta') emit(e.delta.text);
        if (e.type === 'message_delta' && e.delta && e.delta.stop_reason) stop = e.delta.stop_reason;
        if (e.type === 'error') throw new Error('AI 오류: ' + ((e.error || {}).message || ''));
      });
      if (stop === 'refusal') emit('\n\n(⚠ 이 요청은 AI 안전 정책으로 답변이 중단되었습니다.)');
    } else {
      const body = { systemInstruction: { parts: [{ text: system }] },
        contents: msgs.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: arr(m.files).map(f => ({ inline_data: { mime_type: f.mime, data: f.b64 } })).concat([{ text: m.text || '.' }]) })),
        generationConfig: Object.assign({ maxOutputTokens: 16000 }, json ? { responseMimeType: 'application/json' } : {}) };
      const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(c.gmodel) + ':streamGenerateContent?alt=sse', { method: 'POST', signal,
        headers: { 'content-type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body) });
      if (!res.ok) throw new Error(await errMsg(res));
      await sse(res, e => { const cd = (e.candidates || [])[0]; if (cd && cd.content) arr(cd.content.parts).forEach(p => { if (p.text && !p.thought) emit(p.text); }); if (cd && cd.finishReason && cd.finishReason !== 'STOP') stop = cd.finishReason; });
      if (stop === 'SAFETY') emit('\n\n(⚠ 안전 정책으로 답변이 중단되었습니다.)');
    }
    return out;
  }
  function pjson(t) {
    let s = String(t || '').replace(/```(?:json)?/gi, '').trim();
    const a = s.indexOf('{'), b = s.lastIndexOf('}'); if (a < 0 || b < a) return null;
    try { return JSON.parse(s.slice(a, b + 1)); } catch (e) { return null; }
  }

  // ---------- 화면 조각 ----------
  function md(s, cites) {
    const L = esc(s).split('\n'); let h = '', inUl = false, inOl = false, inTb = false;
    const close = () => { if (inUl) h += '</ul>'; if (inOl) h += '</ol>'; if (inTb) h += '</table>'; inUl = inOl = inTb = false; };
    const il = t => t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\[(\d{1,2})\]/g, (m, n) => cites && cites[+n - 1] ? '<sup class="aicite" data-cite="' + n + '" title="' + esc(cites[+n - 1].title) + '">' + n + '</sup>' : m);
    L.forEach(l => {
      let m;
      if (/^\s*\|.*\|\s*$/.test(l)) { if (/^\s*\|[\s:\-|]+\|\s*$/.test(l)) return; if (!inTb) { close(); h += '<table class="t aitb">'; inTb = true; } h += '<tr>' + l.trim().slice(1, -1).split('|').map(c => '<td>' + il(c.trim()) + '</td>').join('') + '</tr>'; return; }
      if ((m = l.match(/^\s*[-*•]\s+(.*)/))) { if (!inUl) { close(); h += '<ul>'; inUl = true; } h += '<li>' + il(m[1]) + '</li>'; return; }
      if ((m = l.match(/^\s*(\d+)[.)]\s+(.*)/))) { if (!inOl) { close(); h += '<ol>'; inOl = true; } h += '<li>' + il(m[2]) + '</li>'; return; }
      close();
      if ((m = l.match(/^(#{1,4})\s+(.*)/))) h += '<h4>' + il(m[2]) + '</h4>';
      else if (l.trim()) h += '<p>' + il(l) + '</p>';
    });
    close(); return h;
  }
  function cleanSvg(s) {
    if (!s || !/<svg/i.test(s)) return '';
    try {
      const doc = new DOMParser().parseFromString(String(s).slice(s.search(/<svg/i)), 'image/svg+xml'), svg = doc.documentElement;
      if (!svg || svg.nodeName.toLowerCase() !== 'svg' || doc.querySelector('parsererror')) return '';
      svg.querySelectorAll('script,foreignObject,iframe,image,use,a,style,animate,set').forEach(n => n.remove());
      svg.querySelectorAll('*').forEach(n => [...n.attributes].forEach(at => { if (/^on/i.test(at.name) || /javascript:|url\(\s*['"]?(?!#)/i.test(at.value) || /href$/i.test(at.name)) n.removeAttribute(at.name); }));
      [...svg.attributes].forEach(at => { if (/^on/i.test(at.name)) svg.removeAttribute(at.name); });
      if (!svg.getAttribute('viewBox')) svg.setAttribute('viewBox', '0 0 480 280');
      svg.removeAttribute('width'); svg.removeAttribute('height');
      return new XMLSerializer().serializeToString(svg);
    } catch (e) { return ''; }
  }
  const NAV = [['ask', '💬 AI 질문'], ['grade', '✍ AI 첨삭'], ['coach', '📈 맞춤 학습'], ['gen', '🧩 자료→카드'], ['set', '⚙ AI 설정']];
  function head(cur) {
    const c = cfg(), k = hasKey();
    return '<div class="panel aihead"><div class="aihrow"><h2>🤖 AI 학습실</h2><span class="aistat ' + (k ? 'on' : '') + '">' + (k ? '● ' + esc(provName(c)) : '○ AI 키 없음 — 검색·통계만') + '</span><span style="flex:1"></span><a class="btn" href="#" id="backApp">← 프로그램으로</a></div>' +
      '<nav class="ainav"><a href="#ai" class="' + (!cur ? 'on' : '') + '">🏠</a>' + NAV.map(([k2, t]) => '<a href="#ai/' + k2 + '" class="' + (cur === k2 ? 'on' : '') + '">' + t + '</a>').join('') + '</nav></div>';
  }
  const needKey = what => hasKey() ? '' : '<div class="ainote">🔑 ' + what + ' AI 키가 필요합니다. <a href="#ai/set">⚙ AI 설정</a>에서 Gemini 또는 Claude 키를 넣으세요. (키 없이도 아래 기능은 검색 위주로 동작합니다)</div>';

  // ---------- 🏠 홈 ----------
  function home() {
    const D = docs(), G = LSG.get('amg_ai_grades', []), my = LSG.get('amg_mycards', []);
    main.innerHTML = head('') + needKey('AI 답변·첨삭·카드 생성에는') +
      '<div class="aigrid">' +
      card('ask', '💬 AI 질문', '앱에 있는 답안 ' + D.length + '개를 근거로 답하고, 어느 답안에서 왔는지 번호로 보여 줍니다. "답안 형식으로", "비교표로"도 가능.') +
      card('grade', '✍ AI 채점·첨삭', '손으로 쓴 답안 사진이나 타자 답안을 모범답안과 비교해 점수·빠진 키워드·대제목·그림·수치를 짚어 줍니다. 지금까지 ' + G.length + '회.') +
      card('coach', '📈 맞춤 학습·추천', '공정별 진도·약점·기출 빈도로 오늘 공부할 문항을 고르고, AI가 시험일까지 계획과 예상문제를 만들어 줍니다.') +
      card('gen', '🧩 자료 → 카드', '새 자료(글·사진·PDF)를 넣으면 정의·WWH·대제목·핵심단어·그림까지 앱 카드로 정리합니다. 내 카드 ' + my.length + '개.') +
      '</div><div class="panel"><h3>⌨ 빠른 찾기</h3><p>어느 화면에서든 <b>Ctrl+K</b> 또는 위쪽 🔍 버튼 → 모든 세트(용어250·서술100·모의고사·스터디·내 카드)에서 한 번에 찾아 바로 열기.</p>' +
      '<p class="kbd-hint">🔒 AI 키는 이 기기 브라우저에만 저장됩니다. 질문·답안 사진은 이 기기에서 선택한 AI 회사(Google 또는 Anthropic)로만 직접 보내지고, 이 웹사이트 서버에는 저장되지 않습니다.</p></div>';
    function card(k, t, d) { return '<a class="aicard" href="#ai/' + k + '"><b>' + t + '</b><span>' + d + '</span></a>'; }
  }

  // ---------- ⚙ 설정 ----------
  function setPage() {
    const c = cfg();
    main.innerHTML = head('set') + '<div class="panel aiset"><h3>AI 연결</h3>' +
      '<p><label><input type="radio" name="aiprov" value="gemini" ' + (c.prov !== 'claude' ? 'checked' : '') + '> <b>Google Gemini</b></label> &nbsp; <label><input type="radio" name="aiprov" value="claude" ' + (c.prov === 'claude' ? 'checked' : '') + '> <b>Anthropic Claude</b></label></p>' +
      '<fieldset><legend>Gemini</legend><label>API 키 <input id="aiGkey" type="password" autocomplete="off" value="' + esc(c.gkey) + '" placeholder="AIza…"></label>' +
      '<label>모델 <input id="aiGmodel" list="aiGml" value="' + esc(c.gmodel) + '"></label><datalist id="aiGml"><option>gemini-3.5-flash</option><option>gemini-3.1-pro-preview</option><option>gemini-3.1-flash-lite</option><option>gemini-flash-latest</option></datalist>' +
      '<small>키 만들기: Google AI Studio (aistudio.google.com) → Get API key</small></fieldset>' +
      '<fieldset><legend>Claude</legend><label>API 키 <input id="aiCkey" type="password" autocomplete="off" value="' + esc(c.ckey) + '" placeholder="sk-ant-…"></label>' +
      '<label>모델 <input id="aiCmodel" list="aiCml" value="' + esc(c.cmodel) + '"></label><datalist id="aiCml"><option>claude-opus-5-5</option><option>claude-sonnet-5-5</option><option>claude-haiku-5-5</option></datalist>' +
      '<label>생각 깊이 <select id="aiEffort">' + ['low', 'medium', 'high'].map(e => '<option ' + (c.effort === e ? 'selected' : '') + '>' + e + '</option>').join('') + '</select></label>' +
      '<small>키 만들기: Claude Console (platform.claude.com) → API Keys. 생각 깊이 low = 빠르고 저렴, high = 꼼꼼함.</small></fieldset>' +
      '<p><button class="btn p" id="aiSave">저장</button> <button class="btn" id="aiTest">연결 시험</button> <button class="btn r" id="aiClear">키 지우기</button> <span id="aiMsg" class="kbd-hint"></span></p>' +
      '<p class="kbd-hint">🔒 키는 이 기기 브라우저(localStorage)에만 저장되고 다른 곳으로 보내지지 않습니다. 공용 PC에서는 다 쓴 뒤 "키 지우기"를 누르세요. 사용 요금은 본인 키 계정에 청구됩니다.</p></div>';
  }
  function saveSet() {
    const v = id => ($('#' + id) || {}).value || '';
    const p = (document.querySelector('input[name=aiprov]:checked') || {}).value || 'gemini';
    LSG.set('amg_ai', { prov: p, gkey: v('aiGkey').trim(), gmodel: v('aiGmodel').trim() || DEF.gmodel, ckey: v('aiCkey').trim(), cmodel: v('aiCmodel').trim() || DEF.cmodel, effort: v('aiEffort') || 'medium' });
  }

  // ---------- 💬 질문 ----------
  const SYS_TUTOR = '당신은 건축시공기술사 시험 대비 튜터입니다. 한국어로 답합니다.\n' +
    '- 아래 [참고 답안]은 학습자의 앱에 들어 있는 답안입니다. 가능한 한 이것을 근거로 답하고, 근거로 쓴 문장 끝에 [1] 처럼 참고 번호를 붙이세요.\n' +
    '- 참고 답안에 없는 내용은 일반 지식으로 보충하되 "(참고 답안 외)"라고 밝히세요. KCS·법령 수치가 확실하지 않으면 "확인 필요"라고 쓰세요. 지어내지 마세요.\n' +
    '- 기술사 답안 습관에 맞게: 정의(What·Why·How), 대제목 번호, 핵심단어 굵게, 수치는 단위와 함께. 표는 마크다운 표로.\n' +
    '- 답안 형식을 요청받으면: 용어 = 1.정의 2.원리/도해(그림 설명) 3.특징 4.유의사항 5.개선방안, 서술 = 1.개요(Process) 2~4.출제 문구 순서의 대제목 5.결론.';
  let chatAbort = null;
  function chatHist() { return LSG.get('amg_ai_chat', []); }
  function askPage(pre) {
    const H = chatHist();
    main.innerHTML = head('ask') + needKey('AI 답변에는') + '<div class="panel aichat"><div id="aiLog">' +
      (H.length ? H.map(bubble).join('') : '<div class="aiempty">예) "흙막이 어스앵커 천공 시 유의사항을 답안 형식으로"<br>"서중 콘크리트와 한중 콘크리트 비교표"<br>"리프트 설치 기준 수치만 모아줘"<br>"방금 본 답안의 암기코드를 만들어줘"</div>') +
      '</div><div class="aiquick">' + [['답안 형식으로 써줘', '답안'], ['비교표로 정리해줘', '비교표'], ['쉽게 원리부터 설명해줘', '쉽게'], ['외우기 쉬운 암기코드를 만들어줘', '암기코드'], ['이 주제의 예상 출제 문구 3개와 대제목 구성', '예상문제']].map(q => '<button class="btn" data-aiq="' + esc(q[0]) + '">' + q[1] + '</button>').join('') +
      '<span style="flex:1"></span><button class="btn" id="aiClearChat">대화 지우기</button></div>' +
      '<div class="aiin"><textarea id="aiQ" rows="2" placeholder="질문을 입력하세요 (Enter 보내기 · Shift+Enter 줄바꿈)">' + esc(pre || '') + '</textarea><button class="btn p" id="aiSend">보내기</button></div></div>';
    const lg = $('#aiLog'); lg.scrollTop = lg.scrollHeight; const q = $('#aiQ'); if (q && !('ontouchstart' in window)) q.focus();
  }
  function srcList(keys) {
    const L = arr(keys).map(byKey).filter(Boolean); if (!L.length) return '';
    return '<div class="aisrc"><b>참고 답안</b>' + L.map((d, i) => '<span class="aisrci" data-srci="' + (i + 1) + '">[' + (i + 1) + '] ' + tagOf(d) + ' ' + esc(d.title.slice(0, 40)) + ' ' + goBtn(d, '열기') + '</span>').join('') + '</div>';
  }
  function bubble(m) {
    const cites = arr(m.src).map(byKey).filter(Boolean);
    return '<div class="aimsg ' + (m.role === 'user' ? 'u' : 'a') + '" data-src="' + esc(arr(m.src).join(',')) + '">' + (m.role === 'user' ? '<p>' + esc(m.text).replace(/\n/g, '<br>') + '</p>' : md(m.text, cites) + srcList(m.src)) + '</div>';
  }
  async function send(text) {
    text = String(text || '').trim(); if (!text) return;
    const H = chatHist(), ctx = window.AIM.ctx;
    const prevQ = H.filter(m => m.role === 'user').slice(-1).map(m => m.text).join(' ');
    let hits = search(text + ' ' + (text.length < 25 ? prevQ : ''), 6);
    if (ctx && /이 (답안|문항|주제|용어)|방금|여기/.test(text)) { const d = byKey(ctx.key); if (d) hits = [d].concat(hits.filter(x => x !== d)).slice(0, 6); }
    H.push({ role: 'user', text });
    const am = { role: 'assistant', text: '', src: hits.map(d => d.key) }; H.push(am);
    LSG.set('amg_ai_chat', H.slice(-40)); askPage();
    const el = [...document.querySelectorAll('#aiLog .aimsg.a')].pop();
    if (!hasKey()) {
      am.text = hits.length ? 'AI 키가 없어 **관련 답안만 찾았습니다.** 아래 번호를 눌러 여세요.\n\n' + hits.map((d, i) => (i + 1) + '. ' + d.title + ' — ' + d.text.slice(d.title.length, d.title.length + 90) + '…').join('\n') : '관련 답안을 찾지 못했습니다. 다른 단어로 검색해 보세요.';
      LSG.set('amg_ai_chat', H.slice(-40)); el.innerHTML = md(am.text) + srcList(am.src); return;
    }
    const refs = hits.map((d, i) => '[' + (i + 1) + '] (' + (SETL[d.set] || d.set) + ' ' + d.no + ' · ' + d.kind + ') ' + d.title + '\n' + d.text.slice(0, 1600)).join('\n\n');
    const msgs = H.slice(0, -2).slice(-8).map(m => ({ role: m.role, text: m.text })).filter(m => m.text);
    msgs.push({ role: 'user', text: '[참고 답안]\n' + (refs || '(관련 답안 없음)') + '\n\n[질문]\n' + text });
    chatAbort = new AbortController(); el.innerHTML = '<p class="aiwait">생각 중… <button class="btn" id="aiStop">중지</button></p>';
    let raf = 0; const cites = hits;
    try {
      await llm({ system: SYS_TUTOR, msgs, signal: chatAbort.signal, onText: t => { am.text = t; if (!raf) raf = requestAnimationFrame(() => { raf = 0; el.innerHTML = md(t, cites) + '<p class="aiwait"><button class="btn" id="aiStop">중지</button></p>'; }); } });
    } catch (e) { am.text = (am.text ? am.text + '\n\n' : '') + '⚠ ' + (e.name === 'AbortError' ? '중지했습니다.' : e.message); }
    cancelAnimationFrame(raf); chatAbort = null;
    LSG.set('amg_ai_chat', H.slice(-40)); el.innerHTML = md(am.text, cites) + srcList(am.src);
  }

  // ---------- ✍ 채점·첨삭 ----------
  let G = { key: '', free: '', text: '', files: [], res: null, busy: false };
  async function toFile(f) {
    if (f.type === 'application/pdf') { if (f.size > 15e6) throw new Error('PDF가 15MB를 넘습니다.'); return { mime: f.type, b64: await b64(f), name: f.name }; }
    const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = URL.createObjectURL(f); });
    const s = Math.min(1, 1800 / Math.max(img.width, img.height)), cv = document.createElement('canvas');
    cv.width = Math.round(img.width * s); cv.height = Math.round(img.height * s); cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
    const url = cv.toDataURL('image/jpeg', .85); URL.revokeObjectURL(img.src);
    return { mime: 'image/jpeg', b64: url.split(',')[1], name: f.name, thumb: url };
  }
  function b64(f) { return new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = no; r.readAsDataURL(f); }); }
  const maxOf = d => d && d.kind === '서술' ? 25 : 10;
  function gradePage() {
    const d = G.key ? byKey(G.key) : null, title = d ? d.title : G.free;
    main.innerHTML = head('grade') + needKey('사진 판독과 AI 첨삭에는') + '<div class="panel aigr">' +
      '<h3>① 문제 고르기</h3>' + (title ? '<div class="aipick">' + (d ? tagOf(d) + ' ' : '<span class="aitg">직접 입력</span> ') + '<b>' + esc(title) + '</b> <small>(' + (d ? d.kind : '서술') + ' · ' + maxOf(d || { kind: '서술' }) + '점 만점)</small> ' + (d ? goBtn(d, '모범답안') : '') + ' <button class="btn" id="grRe">바꾸기</button></div>'
        : '<input id="grQ" type="search" placeholder="문제·용어 검색 (예: 어스앵커, 서중콘크리트, 커튼월 누수)"><div id="grHits"></div><p class="kbd-hint">앱에 없는 문제는 검색창에 문제 문구를 다 쓰고 <button class="btn" id="grFree">이 문구로 직접 출제</button></p>') +
      '<h3>② 내 답안</h3><div class="aiup"><label class="btn p">📷 답안 사진 찍기/올리기<input id="grFile" type="file" accept="image/*,application/pdf" multiple hidden></label> <span class="kbd-hint">여러 장 가능 · 손글씨 OK · PDF 가능</span></div>' +
      '<div class="aithumbs">' + G.files.map((f, i) => '<span>' + (f.thumb ? '<img src="' + f.thumb + '">' : '📄 ' + esc(f.name)) + '<button data-grdel="' + i + '">✕</button></span>').join('') + '</div>' +
      '<textarea id="grText" rows="7" placeholder="또는 여기에 답안을 타자로 입력 (대제목 번호부터)">' + esc(G.text) + '</textarea>' +
      '<p><button class="btn p" id="grGo" ' + (G.busy ? 'disabled' : '') + '>' + (G.busy ? '첨삭 중…' : '✍ AI 첨삭 받기') + '</button> <span id="grMsg" class="kbd-hint"></span></p></div>' +
      '<div id="grRes">' + (G.res ? gradeView(G.res, d) : '') + '</div>' + gradeHist();
  }
  function gradeHist() {
    const H = LSG.get('amg_ai_grades', []); if (!H.length) return '';
    return '<div class="panel"><h3>첨삭 기록 (최근 ' + Math.min(15, H.length) + ')</h3><table class="t"><tr><th>날짜</th><th>문제</th><th>점수</th><th></th></tr>' + H.slice(-15).reverse().map(h => {
      const d = h.key ? byKey(h.key) : null, p = Math.round(h.score / h.max * 100);
      return '<tr><td>' + new Date(h.t).toLocaleDateString('ko-KR') + '</td><td>' + esc(h.title.slice(0, 50)) + '</td><td><b class="' + (p >= 70 ? 'okc' : p >= 55 ? 'mid' : 'bad') + '">' + h.score + '/' + h.max + '</b></td><td>' + (h.key ? '<button class="btn" data-grkey="' + esc(h.key) + '">다시 연습</button>' : '') + (d ? ' ' + goBtn(d, '모범답안') : '') + '</td></tr>';
    }).join('') + '</table></div>';
  }
  function gradeView(r, d) {
    if (r.raw) return '<div class="panel">' + md(r.raw) + '</div>';
    const p = Math.round((+r.score || 0) / (+r.max || 1) * 100), cls = p >= 70 ? 'okc' : p >= 55 ? 'mid' : 'bad';
    return '<div class="panel aires"><div class="aiscore ' + cls + '"><b>' + esc(r.score) + '</b><span>/ ' + esc(r.max) + '점</span><i>' + esc(r.grade || '') + '</i></div><p class="aisum">' + esc(r.summary || '') + '</p>' +
      (arr(r.scores).length ? '<div class="aibars">' + arr(r.scores).map(s => { const q = Math.round((+s.s || 0) / (+s.m || 1) * 100); return '<div><span>' + esc(s.k) + '</span><em><i style="width:' + q + '%" class="' + (q >= 70 ? 'okc' : q >= 50 ? 'mid' : 'bad') + '"></i></em><b>' + esc(s.s) + '/' + esc(s.m) + '</b><small>' + esc(s.c || '') + '</small></div>'; }).join('') + '</div>' : '') +
      (arr(r.good).length ? '<h4>👍 잘한 점</h4><ul>' + arr(r.good).map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '') +
      (arr(r.missing).length ? '<h4>❗ 빠진 핵심단어·수치</h4><div class="keys">' + arr(r.missing).map(k => '<span class="key">' + esc(k) + '</span>').join('') + '</div>' : '') +
      (arr(r.wrong).length ? '<h4>✏ 고칠 곳</h4><table class="t"><tr><th>내 답안</th><th>바르게</th><th>이유</th></tr>' + arr(r.wrong).map(w => '<tr><td>' + esc(w.q) + '</td><td><b>' + esc(w.fix) + '</b></td><td>' + esc(w.why || '') + '</td></tr>').join('') + '</table>' : '') +
      (r.fig ? '<h4>🖼 그림</h4><p>' + esc(r.fig) + '</p>' : '') +
      (arr(r.rewrite).length ? '<h4>📐 이렇게 다시 쓰기 (대제목 구성)</h4><ol>' + arr(r.rewrite).map(x => '<li>' + esc(String(x).replace(/^\d+[.)]\s*/, '')) + '</li>').join('') + '</ol>' : '') +
      (r.next ? '<p class="ainote">➡ ' + esc(r.next) + '</p>' : '') +
      (r.read ? '<details><summary>AI가 읽은 내 답안</summary><p class="kbd-hint">' + esc(r.read) + '</p></details>' : '') +
      '<p>' + (d ? goBtn(d, '📘 모범답안과 비교') + ' ' : '') + '<button class="btn" id="grAgain">같은 문제 다시 쓰기</button></p></div>';
  }
  async function gradeGo() {
    G.text = ($('#grText') || {}).value || G.text;
    const d = G.key ? byKey(G.key) : null, title = d ? d.title : G.free, msg = $('#grMsg');
    if (!title) { msg.textContent = '먼저 문제를 고르세요.'; return; }
    if (!G.text.trim() && !G.files.length) { msg.textContent = '답안 사진을 올리거나 답안을 입력하세요.'; return; }
    const max = maxOf(d || { kind: '서술' });
    if (!hasKey()) { // 키 없음: 키워드 회상률만
      if (!d) { msg.textContent = 'AI 키 없이는 앱에 있는 문제만 키워드 채점됩니다.'; return; }
      const kws = Array.from(new Set(d.text.match(/[가-힣A-Za-z0-9·]{3,}/g) || [])).slice(0, 400), typed = G.text.replace(/\s/g, '');
      const hit = kws.filter(k => typed.includes(k)).length, tot = kws.length || 1;
      const sc = Math.min(max, Math.round(hit / tot * max * 2.2));
      G.res = { score: sc, max, grade: '키워드 일치(참고용)', summary: 'AI 키가 없어 모범답안 단어와 겹치는 정도만 셌습니다. 사진 판독·첨삭은 ⚙ AI 설정에서 키를 넣으면 됩니다.' };
      gradePage(); return;
    }
    G.busy = true; gradePage();
    const model = d ? '[모범답안 요약 — ' + (SETL[d.set] || d.set) + ' ' + d.no + ']\n' + d.text.slice(0, 3800) : '[모범답안 없음 — 참고 답안]\n' + search(title, 3).map(x => x.title + ': ' + x.text.slice(0, 1000)).join('\n\n');
    const sys = '당신은 건축시공기술사 2차 필기 채점위원 출신 첨삭 강사입니다. 한국어로, 엄격하지만 구체적으로 채점합니다.\n' +
      '채점 기준(만점 ' + max + '점): 구성(출제 문구 순서의 대제목·소제목), 정의(What·Why·How), 도해(그림·지시선·번호), 수치·기준(KCS·법령, 단위), 핵심 키워드·공학 용어, 결론·차별화(개선방안·최신 경향).\n' +
      '사진이면 손글씨를 먼저 판독하고, 판독이 애매한 부분은 추측하지 말고 "판독 불가"로 두세요. 모범답안에 없는 내용이라도 기술적으로 맞으면 인정합니다. 틀린 수치는 반드시 지적하세요.\n' +
      '반드시 JSON 하나만 출력: {"read":"판독한 내 답안 요약(200자)","score":숫자,"max":' + max + ',"grade":"합격권|보완 필요|재작성","summary":"한 줄 총평",' +
      '"scores":[{"k":"구성·대제목","s":숫자,"m":숫자,"c":"짧은 평"},{"k":"정의(WWH)"…},{"k":"도해·지시선"…},{"k":"수치·기준"…},{"k":"핵심 키워드"…},{"k":"결론·차별화"…}],' +
      '"good":["잘한 점"],"missing":["빠진 핵심단어나 수치"],"wrong":[{"q":"내 답안 표현","fix":"바른 내용","why":"이유"}],"fig":"그림에 대한 피드백(없으면 어떤 그림을 그려야 하는지)","rewrite":["추천 대제목 1","2","…"],"next":"다음 연습에서 할 한 가지"}. scores 의 m 합계는 ' + max + '.';
    const t0 = Date.now(); let n = 0;
    try {
      const out = await llm({ system: sys, json: true, msgs: [{ role: 'user', files: G.files, text: '[문제] ' + title + '\n\n' + model + '\n\n[수험생 답안]\n' + (G.text.trim() || '(첨부한 답안 사진 참조)') }],
        onText: t => { n = t.length; const e = $('#grMsg'); if (e) e.textContent = 'AI가 채점 중… ' + n + '자 · ' + Math.round((Date.now() - t0) / 1000) + '초'; } });
      const r = pjson(out) || { raw: out };
      if (!r.raw) { r.max = r.max || max; const H = LSG.get('amg_ai_grades', []); H.push({ key: G.key || '', title, g: d ? d.g : gOf(null, title), score: +r.score || 0, max: +r.max || max, t: Date.now() }); LSG.set('amg_ai_grades', H.slice(-300)); }
      G.res = r;
    } catch (e) { G.res = { raw: '⚠ ' + e.message }; }
    G.busy = false; gradePage(); const rr = $('#grRes'); if (rr) rr.scrollIntoView({ behavior: 'smooth' });
  }

  // ---------- 📈 맞춤 학습 ----------
  function progress() {
    const D = docs(), now = Date.now(), lk = (k, set) => LSG.get(set === 'week' ? k : k + '_' + set, {});
    const S = {}, E = {}; ['dw', 'ss', 'mo', 'st', 'sw', 'week'].forEach(s => { S[s] = lk('amg_srs', s); E[s] = lk('amg_exam', s); });
    const GR = {}; LSG.get('amg_ai_grades', []).forEach(h => { if (h.key) { const p = h.score / h.max * 100; GR[h.key] = GR[h.key] ? Math.max(GR[h.key], p) : p; } });
    const F = window.FREQ || {}, ST = LSG.get('amg_star', {});
    return D.map(d => {
      const s = (S[d.set] || {})[d.no], e = (E[d.set] || {})[d.no];
      const fr = d.set === 'dw' ? (F.d || {})[d.no] : d.set === 'week' ? (F.w || {})[d.no] : d.set === 'ss' ? (F.s || {})[d.no] : d.ssno ? (F.s || {})[d.ssno] : null;
      return { d, box: s ? s.box || 0 : 0, seen: !!s, due: !!(s && s.due <= now), ex: e ? e.best : null, ai: GR[d.key] != null ? Math.round(GR[d.key]) : null, fq: fr && fr.n ? fr.n : 0, star: !!ST[d.set + ':' + d.no] };
    });
  }
  function coachPage(aiOut) {
    const P = progress(), byG = {};
    PG.forEach(g => byG[g] = { n: 0, seen: 0, box: 0, long: 0, ai: [], fq: 0 });
    P.forEach(p => { const b = byG[p.d.g]; b.n++; if (p.seen) b.seen++; b.box += p.box; if (p.box >= 4) b.long++; if (p.ai != null) b.ai.push(p.ai); if (p.ex != null) b.ai.push(p.ex); b.fq += p.fq; });
    const rows = PG.map(g => { const b = byG[g], cov = b.n ? b.seen / b.n : 0, avg = b.ai.length ? b.ai.reduce((a, c) => a + c, 0) / b.ai.length : null;
      const weak = (1 - cov) * .55 + (avg == null ? .25 : (1 - avg / 100) * .45) + (b.n ? (1 - b.long / b.n) * .2 : 0); return { g, b, cov, avg, weak }; });
    const wG = rows.slice().sort((a, b) => b.weak - a.weak).slice(0, 3).map(r => r.g);
    const score = p => (p.due ? 5 : 0) + (p.ai != null && p.ai < 70 ? 5 : 0) + (p.ex != null && p.ex < 80 ? 3 : 0) + Math.min(p.fq, 6) * 1.2 + (!p.seen ? 1.5 : 0) + (wG.includes(p.d.g) ? 2.5 : 0) + (p.star ? 1 : 0) - p.box * .8;
    const why = p => [p.due && '복습 시기', p.ai != null && p.ai < 70 && 'AI 첨삭 ' + p.ai + '점', p.ex != null && p.ex < 80 && '모의시험 ' + p.ex + '%', p.fq && '기출 ' + p.fq + '회', !p.seen && '아직 안 외움', wG.includes(p.d.g) && '약한 공정'].filter(Boolean).join(' · ');
    const pick = P.filter(p => p.d.set !== 'my').map(p => [score(p), p]).sort((a, b) => b[0] - a[0]).slice(0, 8).map(x => x[1]);
    const ed = ['dw', 'ss', 'mo', 'st', 'sw'].map(s => LSG.get('amg_examdate_' + s, '')).concat([LSG.get('amg_examdate', '')]).find(Boolean) || '';
    const dd = ed ? Math.ceil((new Date(ed + 'T09:00:00') - Date.now()) / 864e5) : null;
    const tot = P.length, seen = P.filter(p => p.seen).length, lng = P.filter(p => p.box >= 4).length, nG = LSG.get('amg_ai_grades', []).length;
    main.innerHTML = head('coach') +
      '<div class="panel"><div class="kpi"><div><b>' + (dd == null ? '—' : dd > 0 ? 'D-' + dd : 'D-DAY') + '</b><span>시험일 ' + (ed ? esc(ed) : '(🏠 오늘 탭에서 입력)') + '</span></div><div><b>' + seen + '/' + tot + '</b><span>외우기 시작한 문항</span></div><div><b>' + lng + '</b><span>장기기억(4~5단계)</span></div><div><b>' + nG + '</b><span>AI 첨삭 횟수</span></div></div>' +
      '<h3>공정별 실력 지도</h3><table class="t aigt"><tr><th>공정</th><th>문항</th><th>진도</th><th>점수(첨삭·모의)</th><th>기출</th></tr>' + rows.map(r => '<tr class="' + (wG.includes(r.g) ? 'weak' : '') + '"><td><b>' + esc(r.g) + '</b>' + (wG.includes(r.g) ? ' <span class="aitg bad">약점</span>' : '') + '</td><td>' + r.b.n + '</td><td><em class="aibar"><i style="width:' + Math.round(r.cov * 100) + '%"></i></em> ' + Math.round(r.cov * 100) + '%</td><td>' + (r.avg == null ? '<small>기록 없음</small>' : Math.round(r.avg) + '점') + '</td><td>' + r.b.fq + '</td></tr>').join('') + '</table></div>' +
      '<div class="panel"><h3>🎯 오늘 추천 8문항 <small>복습 시기·약점·기출 빈도로 고름</small></h3><ol class="aipicks">' + pick.map(p => '<li>' + tagOf(p.d) + ' <b>' + esc(p.d.title.slice(0, 60)) + '</b> <small>' + esc(why(p)) + '</small><span>' + goBtn(p.d, '외우기') + ' <a class="btn" href="#ai/grade" data-grkey="' + esc(p.d.key) + '">✍ 써보고 첨삭</a></span></li>').join('') + '</ol></div>' +
      '<div class="panel"><h3>🤖 AI 코치</h3>' + needKey('AI 학습계획·예상문제에는') + '<p><button class="btn p" id="coPlan" ' + (hasKey() ? '' : 'disabled') + '>시험일까지 학습계획 받기</button> <button class="btn" id="coPred" ' + (hasKey() ? '' : 'disabled') + '>약한 공정 예상문제 5개</button></p><div id="coOut">' + (aiOut || '') + '</div></div>';
    window.AIM._coach = { rows, wG, pick, dd, tot, seen, lng };
  }
  async function coachAI(kind) {
    const C = window.AIM._coach, out = $('#coOut'); if (!C) return;
    const stat = C.rows.map(r => r.g + ': 문항 ' + r.b.n + ', 진도 ' + Math.round(r.cov * 100) + '%, 점수 ' + (r.avg == null ? '없음' : Math.round(r.avg)) + ', 기출합 ' + r.b.fq).join('\n');
    let sys = SYS_TUTOR, prompt, hits = [];
    if (kind === 'plan') prompt = '시험까지 ' + (C.dd == null ? '날짜 미정(4주로 가정)' : C.dd + '일') + ' 남았습니다. 전체 ' + C.tot + '문항 중 ' + C.seen + '개 시작, 장기기억 ' + C.lng + '개.\n공정별 현황:\n' + stat + '\n약한 공정: ' + C.wG.join(', ') +
      '\n오늘 추천 문항: ' + C.pick.map(p => p.d.title.slice(0, 30)).join(' / ') + '\n\n하루 2~3시간 기준으로 시험일까지의 학습 계획을 주차별 표로, 그리고 오늘 할 일을 시간 순서로 짧게. 약한 공정 우선, 매일 복습카드 + 쓰기 1~2문항 + 첨삭 포함. 과장 없이 현실적으로.';
    else {
      hits = C.wG.flatMap(g => docs().filter(d => d.g === g && d.set !== 'my').sort(() => Math.random() - .5).slice(0, 4));
      prompt = '약한 공정: ' + C.wG.join(', ') + '\n[참고 답안]\n' + hits.map((d, i) => '[' + (i + 1) + '] ' + d.title + ' — ' + d.text.slice(0, 500)).join('\n') +
        '\n\n이 공정들에서 최근 출제 경향(기출 반복 주제, 최근 법령·안전 이슈)을 고려한 예상문제 5개를 기술사 출제 문구 그대로 쓰고, 각 문제마다 "왜 나올지 1줄" + "대제목 구성 4~5개" + 관련 참고 번호를 달아 주세요.';
    }
    out.innerHTML = '<p class="aiwait">AI가 만드는 중…</p>'; let raf = 0;
    try {
      const t = await llm({ system: sys, msgs: [{ role: 'user', text: prompt }], onText: t => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; out.innerHTML = md(t, hits); }); } });
      cancelAnimationFrame(raf); const h = md(t, hits) + (hits.length ? srcList(hits.map(d => d.key)) : ''); out.innerHTML = h; LSG.set('amg_ai_coach', { kind, h, t: Date.now() });
    } catch (e) { cancelAnimationFrame(raf); out.innerHTML = '<p class="ainote">⚠ ' + esc(e.message) + '</p>'; }
  }

  // ---------- 🧩 자료 → 카드 ----------
  let GEN = { files: [], text: '', type: '용어', card: null, busy: false };
  const SVG_GUIDE = 'svg 는 <svg viewBox="0 0 480 280"> 하나, 선·도형·글자만(스크립트·이미지·style 금지). 클래스: 선 ln, 얇은선 ln2, 상자 bx/bx2/bx3, 흙 soil, 콘크리트 conc, 빨간강조선 rd, 파란선 bl, 화살표 ar, 점선 ld, 강조글자 <text class="r">, 굵은글자 class="b". 글자는 12px 기준, 서로 겹치지 않게, 라벨 5~8개, 지시선(ld)으로 부재를 가리키기. 자료에 그림이 있으면 그 구도(단면/입면/그래프 축, 부재 배치·화살표 방향)를 그대로 따라 깨끗하게 다시 그리기.';
  function genPage(id) {
    const my = LSG.get('amg_mycards', []);
    if (id) { const c = my.find(x => String(x.id) === String(id)); main.innerHTML = head('gen') + (c ? cardView(c, true) : '<div class="panel">카드를 찾을 수 없습니다.</div>'); return; }
    main.innerHTML = head('gen') + needKey('카드 자동 생성에는') + '<div class="panel aigr"><h3>새 자료 넣기</h3>' +
      '<div class="aiup"><label class="btn p">📎 사진·PDF 올리기<input id="genFile" type="file" accept="image/*,application/pdf" multiple hidden></label> <span class="kbd-hint">교재 쪽·필기·기사 캡처 등 (본인 학습용)</span></div>' +
      '<div class="aithumbs">' + GEN.files.map((f, i) => '<span>' + (f.thumb ? '<img src="' + f.thumb + '">' : '📄 ' + esc(f.name)) + '<button data-gendel="' + i + '">✕</button></span>').join('') + '</div>' +
      '<textarea id="genText" rows="6" placeholder="또는 글을 붙여넣기 / 만들 주제만 써도 됩니다 (예: 제로에너지건축물 인증 의무화)">' + esc(GEN.text) + '</textarea>' +
      '<p>형식 <label><input type="radio" name="gentype" value="용어" ' + (GEN.type === '용어' ? 'checked' : '') + '> 용어(10점)</label> <label><input type="radio" name="gentype" value="서술" ' + (GEN.type === '서술' ? 'checked' : '') + '> 서술(25점)</label> &nbsp; <button class="btn p" id="genGo" ' + (GEN.busy || !hasKey() ? 'disabled' : '') + '>' + (GEN.busy ? '만드는 중…' : '🧩 AI로 카드 만들기') + '</button> <span id="genMsg" class="kbd-hint"></span></p></div>' +
      (GEN.card ? cardView(GEN.card, false) : '') +
      '<div class="panel"><h3>내 카드 ' + my.length + '개</h3>' + (my.length ? '<ul class="aimy">' + my.slice().reverse().map(c => '<li><a href="#ai/gen/' + esc(c.id) + '"><span class="aitg">' + esc(c.g || '') + '</span> ' + esc(c.title) + '</a> <small>' + new Date(c.t).toLocaleDateString('ko-KR') + '</small> <button class="btn" data-mydel="' + esc(c.id) + '">삭제</button></li>').join('') + '</ul>' : '<p class="kbd-hint">아직 없습니다. 만든 카드는 Ctrl+K 검색과 AI 질문의 근거에도 포함됩니다.</p>') +
      '<p><button class="btn" id="myExp">내보내기(JSON)</button> <label class="btn">가져오기<input id="myImp" type="file" accept=".json,application/json" hidden></label></p></div>';
  }
  function cardView(c, saved) {
    const sv = cleanSvg(c.svg);
    return '<div class="panel sheet aicardv"><div class="aipick"><span class="aitg">' + esc(c.type || '용어') + '</span> <span class="aitg">' + esc(c.g || '') + '</span> <b style="font-size:18px">' + esc(c.title) + '</b></div>' +
      (c.def ? '<p class="def"><b>정의</b> ' + esc(c.def) + '</p>' : '') +
      (arr(c.wwh).length ? '<div class="aiwwh">' + ['What', 'Why', 'How'].map((k, i) => '<div><b>' + k + '</b>' + esc(arr(c.wwh)[i] || '') + '</div>').join('') + '</div>' : '') +
      (sv ? '<figure><div class="svgw">' + sv + '</div><figcaption>[도해] ' + esc(c.figT || '') + '</figcaption></figure>' : '') +
      arr(c.heads).map((h, i) => '<div class="sec"><h4>' + (i + 1) + '. ' + esc(h.h) + '</h4><ul>' + arr(h.pts).map(p => '<li>' + esc(p) + '</li>').join('') + '</ul></div>').join('') +
      (arr(c.key).length ? '<div class="keys">' + arr(c.key).map(k => '<span class="key">' + esc(k) + '</span>').join('') + '</div>' : '') +
      (arr(c.nums).length ? '<p><b>수치</b> ' + arr(c.nums).map(n => '<span class="num">' + esc(n) + '</span>').join(' · ') + '</p>' : '') +
      (c.code ? '<div class="mnemo"><b>암기코드 ▶</b> ' + esc(c.code) + '</div>' : '') +
      (c.check ? '<p class="ainote">🔎 확인 필요: ' + esc(c.check) + '</p>' : '') +
      '<p>' + (saved ? '<a class="btn" href="#ai/gen">← 목록</a> <a class="btn p" href="#ai/grade" data-grkey="my:' + esc(c.id) + '">✍ 써보고 첨삭</a> <a class="btn" href="#ai/ask" data-askk="my:' + esc(c.id) + '">💬 이 카드로 질문</a> <button class="btn r" data-mydel="' + esc(c.id) + '">삭제</button>'
        : '<button class="btn p" id="genSave">💾 내 카드로 저장</button> <button class="btn" id="genGo2">다시 만들기</button>') + '</p></div>';
  }
  async function genGo() {
    GEN.text = ($('#genText') || {}).value || GEN.text; GEN.type = (document.querySelector('input[name=gentype]:checked') || {}).value || '용어';
    if (!GEN.text.trim() && !GEN.files.length) { $('#genMsg').textContent = '자료를 올리거나 글/주제를 입력하세요.'; return; }
    GEN.busy = true; genPage(); const t0 = Date.now();
    const rel = search(GEN.text.slice(0, 200) || '', 3);
    const sys = '당신은 건축시공기술사 합격자이자 답안 정리 전문가입니다. 주어진 자료를 기술사 ' + GEN.type + ' 답안 카드로 정리합니다. 한국어.\n' +
      '- 자료 문장을 그대로 베끼지 말고 키워드 중심으로 요약. 수치·기준은 자료에 있는 것만, 불확실하면 check 에 적기.\n' +
      '- ' + (GEN.type === '용어' ? 'heads 는 3~4개(원리/특징/시공 유의사항/개선방안 등), 각 pts 3~4개.' : 'heads 는 출제 문구 순서의 대제목 4~5개(개요 Process 먼저, 마지막 결론), 각 pts 3~5개.') + '\n- ' + SVG_GUIDE + '\n' +
      '- g 는 다음 중 하나: ' + PG.join(', ') + '\n' +
      'JSON 하나만 출력: {"title":"","type":"' + GEN.type + '","g":"","def":"정의 한 문장(What·Why·How 포함)","wwh":["What","Why","How"],"heads":[{"h":"","pts":[""]}],"key":["핵심단어 6~10개"],"nums":["수치·기준"],"code":"암기코드(두문자)","figT":"그림 제목","svg":"<svg …>","check":"확인 필요 사항(없으면 빈 문자열)"}';
    try {
      const out = await llm({ system: sys, json: true, msgs: [{ role: 'user', files: GEN.files, text: '[자료]\n' + (GEN.text.trim() || '(첨부 자료 참조)') + (rel.length ? '\n\n[앱에 이미 있는 관련 답안 — 중복은 피하고 형식만 참고]\n' + rel.map(d => d.title).join('\n') : '') }],
        onText: t => { const e = $('#genMsg'); if (e) e.textContent = '정리 중… ' + t.length + '자 · ' + Math.round((Date.now() - t0) / 1000) + '초'; } });
      const c = pjson(out); if (!c || !c.title) throw new Error('카드 형식으로 받지 못했습니다. 다시 시도하세요.');
      c.svg = cleanSvg(c.svg); GEN.card = c;
    } catch (e) { GEN.busy = false; genPage(); $('#genMsg').textContent = '⚠ ' + e.message; return; }
    GEN.busy = false; genPage();
  }

  // ---------- Ctrl+K 전체 검색 ----------
  function palette(open) {
    let pv = $('#aipal');
    if (!open) { if (pv) pv.remove(); return; }
    if (!pv) { document.body.insertAdjacentHTML('beforeend', '<div id="aipal"><div class="aipalbox"><input id="aipalQ" type="search" placeholder="모든 세트에서 찾기 — 용어·서술·모의고사·스터디·내 카드 (Esc 닫기)"><div id="aipalR"></div></div></div>'); pv = $('#aipal'); }
    const q = $('#aipalQ'); q.focus(); palRender();
  }
  let palSel = 0;
  function palRender() {
    const q = ($('#aipalQ') || {}).value || '', R = q.trim() ? search(q, 12) : [], r = $('#aipalR'); if (!r) return;
    palSel = Math.min(palSel, R.length);
    r.innerHTML = (q.trim() ? '<div class="aipali ' + (palSel === 0 ? 'on' : '') + '" data-pali="ask">🤖 AI에게 묻기: <b>' + esc(q) + '</b></div>' : '<p class="kbd-hint" style="padding:8px">예) 어스앵커 · 서중 · 커튼월 누수 · 리프트 · 위험성평가</p>') +
      R.map((d, i) => '<div class="aipali ' + (palSel === i + 1 ? 'on' : '') + '" data-pali="' + esc(d.key) + '">' + tagOf(d) + ' <b>' + esc(d.title.slice(0, 70)) + '</b> <small>' + esc(d.g) + '</small></div>').join('');
  }
  function palGo(k) {
    const q = ($('#aipalQ') || {}).value || ''; palette(false);
    if (k === 'ask') { window.AIM.pre = q; location.hash = '#ai/ask'; if (location.hash === '#ai/ask') render('#ai/ask'); return; }
    const d = byKey(k); if (!d) return;
    if (d.set === 'my') { location.hash = '#ai/gen/' + d.no; return; }
    const b = document.createElement('button'); b.dataset.goset = d.set + ':' + d.no + ':' + tabFor(d.set); b.style.display = 'none'; document.body.appendChild(b);
    if (!A.isPrint()) { history.replaceState(null, '', '#ai'); A.route(); } // goset 은 인쇄/AI 화면에서 세트를 바꿔 여는 경로
    b.click(); b.remove();
  }

  // ---------- 떠 있는 🤖 버튼 (현재 문항으로 첨삭·질문) ----------
  function fab() {
    if ($('#aifab')) return;
    document.body.insertAdjacentHTML('beforeend', '<div id="aifab"><button id="aifabB" title="AI">🤖</button><div id="aifabM" hidden><button data-fab="grade">✍ 이 문항 써보고 AI 첨삭</button><button data-fab="ask">💬 이 문항 AI에게 질문</button><button data-fab="coach">📈 오늘 뭐 공부하지?</button><button data-fab="home">🤖 AI 학습실</button></div></div>');
    const tb = $('#themeBtn'); if (tb && !$('#aiFind')) tb.insertAdjacentHTML('beforebegin', '<button id="aiFind" class="icon-btn" title="전체 검색 (Ctrl+K)">🔍</button>');
  }
  function curCtx() { const x = A.cur; return x ? { key: A.SET + ':' + x.no, title: x.title } : null; }

  // ---------- 라우팅 ----------
  function render(h) {
    const p = h.replace(/^#ai\/?/, '').split('/');
    if (p[0] === 'set') setPage();
    else if (p[0] === 'ask') { askPage(window.AIM.pre || ''); window.AIM.pre = ''; }
    else if (p[0] === 'grade') gradePage();
    else if (p[0] === 'coach') { const c = LSG.get('amg_ai_coach', null); coachPage(c && Date.now() - c.t < 864e5 * 3 ? c.h : ''); }
    else if (p[0] === 'gen') genPage(p[1] ? decodeURIComponent(p[1]) : '');
    else home();
  }
  window.AIM = { render, ctx: null, pre: '', search, docs, llm, hasKey, pjson, PG, gOf, provName: () => provName(cfg()) };

  document.addEventListener('click', async e => {
    const t = e.target, c = t.closest('[id],[data-aiq],[data-grkey],[data-grdel],[data-gendel],[data-mydel],[data-cite],[data-fab],[data-pali],[data-askk]');
    if (!c) { const m = $('#aifabM'); if (m && !t.closest('#aifab')) m.hidden = true; return; }
    const id = c.id;
    if (id === 'aifabB') { const m = $('#aifabM'); m.hidden = !m.hidden; return; }
    if (c.dataset.fab) {
      $('#aifabM').hidden = true; const k = c.dataset.fab, x = curCtx(); window.AIM.ctx = x;
      if (k === 'grade' && x) { G = { key: x.key, free: '', text: '', files: [], res: null, busy: false }; }
      if (k === 'ask' && x) window.AIM.pre = '이 답안(' + x.title.slice(0, 30) + ')의 핵심을 대제목·핵심단어·수치 위주로 정리하고, 자주 틀리는 부분을 알려줘';
      location.hash = k === 'home' ? '#ai' : '#ai/' + k; return;
    }
    if (id === 'aiFind') return palette(true);
    if (c.dataset.pali) return palGo(c.dataset.pali);
    if (id === 'aipal') return palette(false);
    if (c.dataset.grkey) { e.preventDefault(); G = { key: c.dataset.grkey, free: '', text: '', files: [], res: null, busy: false }; if (location.hash === '#ai/grade') gradePage(); else location.hash = '#ai/grade'; window.scrollTo(0, 0); return; }
    if (c.dataset.askk) { e.preventDefault(); const d = byKey(c.dataset.askk); window.AIM.ctx = d ? { key: d.key, title: d.title } : null; window.AIM.pre = d ? '이 카드(' + d.title + ')에서 시험에 나올 핵심을 정리해줘' : ''; location.hash = '#ai/ask'; return; }
    if (c.dataset.cite) { const m = c.closest('.aimsg'), ks = ((m && m.dataset.src) || '').split(','), d = byKey(ks[+c.dataset.cite - 1]); if (d) { const el = m.querySelector('[data-srci="' + c.dataset.cite + '"]'); if (el) { el.classList.add('hl'); el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); setTimeout(() => el.classList.remove('hl'), 1500); } } return; }
    if (c.dataset.aiq) { const q = $('#aiQ'); const base = (q.value || '').trim() || (window.AIM.ctx ? window.AIM.ctx.title : ''); return send(base ? base + ' — ' + c.dataset.aiq : c.dataset.aiq); }
    if (id === 'aiSend') return send($('#aiQ').value);
    if (id === 'aiStop' && chatAbort) return chatAbort.abort();
    if (id === 'aiClearChat') { LSG.set('amg_ai_chat', []); window.AIM.ctx = null; return askPage(); }
    if (id === 'aiSave') { saveSet(); $('#aiMsg').textContent = '저장했습니다.'; return; }
    if (id === 'aiClear') { LSG.set('amg_ai', Object.assign(cfg(), { gkey: '', ckey: '' })); setPage(); $('#aiMsg').textContent = '키를 지웠습니다.'; return; }
    if (id === 'aiTest') { saveSet(); const m = $('#aiMsg'); m.textContent = '시험 중…'; try { const r = await llm({ system: '짧게 답하세요.', msgs: [{ role: 'user', text: '"연결 성공"이라고만 답하세요.' }] }); m.textContent = '✅ ' + r.trim().slice(0, 40) + ' (' + provName(cfg()) + ')'; } catch (er) { m.textContent = '❌ ' + er.message; } return; }
    if (id === 'grRe') { G.key = ''; G.free = ''; G.res = null; return gradePage(); }
    if (id === 'grFree') { const v = ($('#grQ') || {}).value || ''; if (v.trim().length < 6) return; G.free = v.trim(); G.key = ''; return gradePage(); }
    if (c.dataset.grdel) { G.text = ($('#grText') || {}).value || G.text; G.files.splice(+c.dataset.grdel, 1); return gradePage(); }
    if (id === 'grGo') return gradeGo();
    if (id === 'grAgain') { G.text = ''; G.files = []; G.res = null; gradePage(); window.scrollTo(0, 0); return; }
    if (id === 'coPlan') return coachAI('plan');
    if (id === 'coPred') return coachAI('pred');
    if (id === 'genGo' || id === 'genGo2') return genGo();
    if (c.dataset.gendel) { GEN.text = ($('#genText') || {}).value || GEN.text; GEN.files.splice(+c.dataset.gendel, 1); return genPage(); }
    if (id === 'genSave' && GEN.card) { const my = LSG.get('amg_mycards', []), cd = Object.assign({ id: Date.now(), t: Date.now() }, GEN.card); my.push(cd); LSG.set('amg_mycards', my); GEN = { files: [], text: '', type: GEN.type, card: null, busy: false }; resetDocs(); location.hash = '#ai/gen/' + cd.id; return; }
    if (c.dataset.mydel) {
      if (!c.dataset.armed) { c.dataset.armed = '1'; c.textContent = '한 번 더 누르면 삭제'; setTimeout(() => { if (c.isConnected) { delete c.dataset.armed; c.textContent = '삭제'; } }, 3000); return; }
      LSG.set('amg_mycards', LSG.get('amg_mycards', []).filter(x => String(x.id) !== c.dataset.mydel)); resetDocs(); if (location.hash === '#ai/gen') genPage(); else location.hash = '#ai/gen'; return;
    }
    if (id === 'myExp') { const b = new Blob([JSON.stringify(LSG.get('amg_mycards', []), null, 1)], { type: 'application/json' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = '암기마스터_내카드.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); return; }
  });
  document.addEventListener('input', e => {
    if (e.target.id === 'grQ') { const R = search(e.target.value, 8), h = $('#grHits'); if (h) h.innerHTML = R.map(d => '<div class="aipali" data-grkey="' + esc(d.key) + '">' + tagOf(d) + ' <b>' + esc(d.title.slice(0, 70)) + '</b> <small>' + d.kind + '</small></div>').join(''); }
    if (e.target.id === 'aipalQ') { palSel = 0; palRender(); }
  });
  document.addEventListener('change', async e => {
    const t = e.target;
    if (t.id === 'grFile' || t.id === 'genFile') {
      const S = t.id === 'grFile' ? G : GEN, msg = $(t.id === 'grFile' ? '#grMsg' : '#genMsg');
      S.text = ($(t.id === 'grFile' ? '#grText' : '#genText') || {}).value || S.text;
      for (const f of t.files) { try { if (S.files.length < 8) S.files.push(await toFile(f)); } catch (er) { if (msg) msg.textContent = '⚠ ' + (er.message || '파일을 읽지 못했습니다'); } }
      return t.id === 'grFile' ? gradePage() : genPage();
    }
    if (t.id === 'myImp' && t.files[0]) {
      try { const L = JSON.parse(await t.files[0].text()); if (!Array.isArray(L)) throw 0; const my = LSG.get('amg_mycards', []), ids = new Set(my.map(x => String(x.id)));
        L.filter(c => c && c.title && !ids.has(String(c.id))).forEach(c => { c.svg = cleanSvg(c.svg); my.push(c); }); LSG.set('amg_mycards', my); resetDocs(); genPage(); } catch (er) { alert('가져오기 실패: 암기마스터 내 카드 JSON 파일이 아닙니다.'); }
    }
  });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); return palette(!$('#aipal')); }
    if ($('#aipal')) {
      if (e.key === 'Escape') return palette(false);
      const n = document.querySelectorAll('#aipal .aipali').length;
      if (e.key === 'ArrowDown') { e.preventDefault(); palSel = Math.min(n - 1, palSel + 1); palRender(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); palSel = Math.max(0, palSel - 1); palRender(); }
      if (e.key === 'Enter') { e.preventDefault(); const it = document.querySelectorAll('#aipal .aipali')[palSel]; if (it) palGo(it.dataset.pali); }
      e.stopPropagation(); return;
    }
    if (e.target.id === 'aiQ' && e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(e.target.value); }
  }, true);

  fab();
  if (location.hash.indexOf('#ai') === 0) A.route();
})();
