/* 암기마스터 🎧 음성 듣기 — listen.js (app.js·ai.js 다음에 로드)
 * 🎧 듣기 탭: 서술 답안(답안지 3장 분량)을 화면에 그림을 그려 가며 소리 내어 읽고, 부분마다 설명을 덧붙임
 *   - 읽기만 / 읽기+설명(앱 내장 해설) / AI 강의(AI 키가 있으면 부분별 강의 원고를 만들어 저장)
 *   - 문단 강조·자동 스크롤, 그림은 선을 따라 그려짐, 속도·목소리·연속 듣기
 * #listen        : 공정별 듣기 목록 (공정 연속 듣기)
 * #listen/issue  : 예상문제 — 최근 이슈 → 출제 예상 문구 + 관련 답안, 출제 주기로 본 "나올 차례" 문항
 * 음성: 브라우저 speechSynthesis, 오닉스 앱(1.2 이상)은 안드로이드 TTS 연결(window.AmgiTTS)
 */
(function () {
  'use strict';
  const A = window.AMG; if (!A) return;
  const $ = (s, el = document) => el.querySelector(s);
  const main = $('#main');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const arr = v => v == null ? [] : Array.isArray(v) ? v : [v];
  const LSG = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const SSG = { get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { if (v == null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) {} } };
  const AIM = () => window.AIM || null;
  const SETL = A.SETN || {};
  const isEink = () => document.documentElement.classList.contains('eink');
  const OPT_DEF = { rate: 1.0, mode: 'exp', cont: true, voice: '', term: false, draw: true };
  const opt = () => Object.assign({}, OPT_DEF, LSG.get('amg_ls', {}));
  const setOpt = o => LSG.set('amg_ls', Object.assign(opt(), o));

  // ---------- 음성 엔진 ----------
  const NAT = () => window.AmgiTTS && typeof window.AmgiTTS.speak === 'function' ? window.AmgiTTS : null;
  const natOk = () => { try { return String(NAT().ok()) === '1'; } catch (e) { return false; } };
  const WEB = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
  const oldApp = /AmgiMasterApp\/1\.[01]\b/.test(navigator.userAgent);
  function engine() {
    if (NAT()) return natOk() ? 'native' : 'native-nokr';
    if (WEB) return 'web';
    return oldApp ? 'oldapp' : 'none';
  }
  let ttsSeq = 0; const pend = {};
  window.__amgTTS = (id, st) => { const p = pend[id]; if (!p) return; delete pend[id]; if (st === 'done') p.res(); else p.rej(new Error(st || 'tts')); };
  const koVoices = () => WEB ? speechSynthesis.getVoices().filter(v => /^ko/i.test(v.lang)) : [];
  if (WEB) try { speechSynthesis.getVoices(); speechSynthesis.addEventListener('voiceschanged', () => { const s = $('#lsVoice'); if (s && !s.options.length) fillVoices(s); }); } catch (e) {}
  function pickVoice() { const V = koVoices(), n = opt().voice; return V.find(v => v.name === n) || V.find(v => /google/i.test(v.name)) || V[0] || null; }
  // 긴 글은 문장 단위로 잘라 읽음 (브라우저가 15초 넘는 문장을 끊는 문제 방지)
  function chunks(t) {
    const out = [];
    String(t || '').split(/(?<=[.!?。])\s+|\n+/).forEach(s => {
      s = s.replace(/^[\s,.:;]+/, '').trim(); if (!/[0-9A-Za-z가-힣]/.test(s)) return;
      while (s.length > 150) { let k = s.lastIndexOf(',', 150); if (k < 60) k = s.lastIndexOf(' ', 150); if (k < 60) k = 150; out.push(s.slice(0, k + 1).trim()); s = s.slice(k + 1).trim(); }
      if (s) out.push(s);
    });
    return out;
  }
  let gen = 0; const STOP = new Error('stop');
  function sayOne(c, rate) {
    return new Promise((res, rej) => {
      const N = NAT();
      if (N) { const id = 'u' + (++ttsSeq); pend[id] = { res, rej }; try { N.speak(c, String(rate), id); } catch (e) { delete pend[id]; rej(e); } return; }
      const u = new SpeechSynthesisUtterance(c); u.lang = 'ko-KR'; u.rate = rate; const v = pickVoice(); if (v) u.voice = v;
      let done = false, started = false; const t0 = Date.now();
      const fin = err => { if (done) return; done = true; clearInterval(w); err ? rej(err) : res(); };
      u.onstart = () => { started = true; };
      u.onend = () => fin();
      u.onerror = e => fin(e.error === 'interrupted' || e.error === 'canceled' ? null : new Error(e.error || 'tts'));
      speechSynthesis.speak(u);
      // 일부 브라우저가 onend 를 빠뜨리는 경우 대비
      const w = setInterval(() => { if (speechSynthesis.speaking) started = true; else if (started) fin(); else if (Date.now() - t0 > 6000) { try { speechSynthesis.cancel(); } catch (e) {} fin(new Error('not-allowed')); } }, 300); // 6초 안에 소리가 시작 안 되면 자동재생 차단으로 봄
    });
  }
  async function say(text, my) {
    for (const c of chunks(text)) { if (my !== gen) throw STOP; await sayOne(c, opt().rate); }
    if (my !== gen) throw STOP;
  }
  function hush() {
    gen++;
    const N = NAT(); if (N) { try { N.stop(); } catch (e) {} Object.keys(pend).forEach(k => window.__amgTTS(k, 'done')); }
    else if (WEB) try { speechSynthesis.cancel(); } catch (e) {}
  }

  // ---------- 화면 글 → 읽기 좋은 말 ----------
  const NB = '(?![A-Za-z0-9])';
  const UNITS = [[/(\d)\s*kgf?\s*\/\s*(cm²|㎠|cm2)/g, '$1킬로그램 퍼 제곱센티미터'], [/(\d)\s*kN\s*\/\s*(mm²|㎟|mm2)/g, '$1킬로뉴턴 퍼 제곱밀리미터'], [/(\d)\s*N\s*\/\s*(mm²|㎟|mm2)/g, '$1뉴턴 퍼 제곱밀리미터'], [/(\d)\s*kN\s*\/\s*(m²|㎡|m2)/g, '$1킬로뉴턴 퍼 제곱미터'],
    ['(\\d)\\s*(㎜|mm)' + NB, '$1밀리미터'], ['(\\d)\\s*(㎝|cm)' + NB, '$1센티미터'], ['(\\d)\\s*(㎡|m²|m2)' + NB, '$1제곱미터'], ['(\\d)\\s*(㎥|m³|m3)' + NB, '$1세제곱미터'],
    ['(\\d)\\s*(㎞|km)' + NB, '$1킬로미터'], ['(\\d)\\s*m' + NB, '$1미터'], ['(\\d)\\s*MPa' + NB, '$1메가파스칼'], ['(\\d)\\s*kN' + NB, '$1킬로뉴턴'], ['(\\d)\\s*(kgf|kg)' + NB, '$1킬로그램'],
    [/(\d)\s*(℃|°C|°)/g, '$1도'], ['(\\d)\\s*dB\\s*\\(?A\\)?', '$1데시벨'], [/\bdB\s*\(A\)/g, '데시벨'], ['(\\d)\\s*hr?' + NB, '$1시간'], ['(\\d)\\s*min' + NB, '$1분'],
    [/W\/C/g, '물시멘트비'], [/W\/B/g, '물결합재비'], [/S\/a/g, '잔골재율'], [/\bWhat\b/g, ' 무엇, '], [/\bWhy\b/g, ' 왜, '], [/\bHow\b/g, ' 어떻게, '], [/\bProcess\b/g, ' 절차, ']]
    .map(([re, to]) => [typeof re === 'string' ? new RegExp(re, 'g') : re, to]);
  function spoken(s) {
    s = String(s || '');
    UNITS.forEach(([re, to]) => { s = s.replace(re, to); });
    s = s.replace(/[①-⑳]/g, m => (m.charCodeAt(0) - 0x245F) + '번, ')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu, ' ')
      .replace(/(\d)\s*[~∼〜]\s*(\d)/g, '$1에서 $2').replace(/[~∼〜]/g, ' ')
      .replace(/≥|⩾/g, ' 이상 ').replace(/≤|⩽/g, ' 이하 ').replace(/±/g, ' 플러스마이너스 ').replace(/×/g, ' 곱하기 ').replace(/≒|≈/g, ' 약 ')
      .replace(/→|⇒|➡|⟶|↓|↑|⇔|↔/g, ', ').replace(/[·•▪■□◆◇○●▶▷►★☆✓✔※┃│|]/g, ', ')
      .replace(/[\[\]{}<>「」『』《》"“”‘’]/g, ' ').replace(/[(（]/g, ', ').replace(/[)）]/g, ', ')
      .replace(/(\D)\/(\D)/g, '$1, $2').replace(/\s+/g, ' ')
      .replace(/\s*,\s*(,\s*)+/g, ', ').replace(/,\s*\./g, '.').replace(/^\s*[,.]\s*/, '').trim();
    return s;
  }
  const BLOCK = /^(P|DIV|LI|H1|H2|H3|H4|UL|OL|TR|TABLE|SECTION|ARTICLE)$/;
  function textOf(node) {
    if (node.nodeType === 3) return node.nodeValue;
    if (node.nodeType !== 1) return '';
    const tg = node.tagName.toUpperCase();
    if (tg === 'SVG' || tg === 'BUTTON' || tg === 'SCRIPT' || tg === 'STYLE' || tg === 'A' || node.classList.contains('wrtg')) return '';
    let s = ''; node.childNodes.forEach(c => { s += textOf(c); });
    if (tg === 'I' && /^[→↓]$/.test(s.trim())) return ', ';
    return BLOCK.test(tg) ? s.trim() + (/[.!?。:]$/.test(s.trim()) ? '\n' : '.\n') : s + ' ';
  }

  // ---------- 답안 → 읽기 부분(세그먼트) ----------
  function segment(art) {
    const segs = []; let cur = { kind: 'q', title: '문제', els: [] };
    [...art.children].forEach(el => {
      if (el.matches('h3.wrh')) {
        if (cur.els.length) segs.push(cur);
        const t = el.textContent.replace(/^\s*\d+\.\s*/, '').trim();
        cur = { kind: /^(개요|정의)/.test(t) ? 'ov' : /^결론/.test(t) ? 'end' : 'blk', title: t, els: [el] };
      } else if (el.matches('.spcode')) { if (cur.els.length) segs.push(cur); cur = { kind: 'code', title: '암기코드', els: [el] }; }
      else if (el.matches('.wrrel, .wrnote, .wrend2')) { /* 링크·안내는 읽지 않음 */ }
      else cur.els.push(el);
    });
    if (cur.els.length) segs.push(cur);
    segs.forEach((s, i) => {
      s.i = i; s.figs = s.els.flatMap(e => [...e.querySelectorAll('svg')]).filter(v => !v.closest('button'));
      if (s.kind === 'blk' && s.els.some(e => e.matches('.wrbig'))) s.kind = 'fig';
      s.subs = s.els.filter(e => e.matches('.wrsub')).length;
      s.text = spoken(s.els.map(e => e.matches('h3.wrh') ? '' : textOf(e)).join('\n'));
      s.els.forEach(e => { e.classList.add('lsseg'); e.dataset.lsi = i; });
    });
    return segs;
  }
  const ORD = ['첫', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열'];
  function explain(s, S, x) {
    const blks = S.filter(u => u.kind === 'blk'), bi = blks.indexOf(s);
    const tree = s.els.find(e => e.matches('.wrtree'));
    switch (s.kind) {
      case 'q': return (SETL[A.SET] || '') + ' ' + x.no + '번 문제입니다. 지금부터 답안을 그림과 함께 읽고, 부분마다 쓰는 요령을 설명하겠습니다. 이 답안은 모두 ' + (S.length - 1) + '개 부분으로 되어 있습니다.';
      case 'ov': return /^정의/.test(s.title) ? '먼저 정의입니다. 한두 줄 안에 무엇인지, 왜 하는지를 정확한 용어로 씁니다.' : '먼저 개요입니다. 첫 줄은 정의, 다음 줄은 필요성과 문제의식을 짧게 쓰고, 출제 문구의 핵심단어를 그대로 넣어 채점자 눈에 띄게 합니다.';
      case 'fig': return '다음은 ' + s.title + '입니다. 화면에 그림을 그리면서 읽겠습니다. 답안지에서는 그림을 크게, 부재 명칭과 치수, 화살표로 힘이나 물의 흐름을 같이 표시해야 점수가 납니다.' +
        (tree ? ' 그림 아래 트리는 ' + spoken([...tree.querySelectorAll('.wrcols > div > b')].map(b => b.textContent).join(', ')) + ', 이렇게 세 갈래로 정리해 한눈에 보이게 합니다.' : '');
      case 'blk': return (bi >= 0 && bi < ORD.length ? ORD[bi] + ' 번째' : '다음') + ' 대제목, ' + spoken(s.title) + '입니다.' + (s.subs > 1 ? ' 소제목 ' + s.subs + '개로 나눠, 소제목마다 핵심단어를 먼저 쓰고 결과를 화살표로 잇습니다.' : ' 핵심단어 위주로 짧게, 수치가 있으면 반드시 적습니다.') + (s.figs.length ? ' 작은 그림도 함께 그립니다.' : '');
      case 'end': return '마지막으로 결론입니다. 앞 내용을 되풀이하지 말고, 개선 방향과 기술사로서의 의견으로 마무리합니다.';
      case 'code': return '끝으로 암기 코드입니다. 앞 글자를 따서 대제목 순서를 외워 두세요.';
    }
    return '';
  }

  // ---------- 그림 그리기 애니메이션 ----------
  let drawT = [];
  function clearDraw() { drawT.forEach(clearTimeout); drawT = []; document.querySelectorAll('.lsdraw').forEach(sv => resetSvg(sv)); }
  function resetSvg(sv) { sv.classList.remove('lsdraw'); sv.querySelectorAll('[data-lsd]').forEach(e => { e.style.transition = e.style.strokeDasharray = e.style.strokeDashoffset = e.style.opacity = ''; delete e.dataset.lsd; }); }
  function draw(sv, ms) {
    if (!opt().draw || isEink() || !sv.getBBox) return;
    const shapes = [...sv.querySelectorAll('path,line,polyline,polygon,rect,circle,ellipse')].filter(e => !e.closest('defs,marker,pattern,clipPath,mask,symbol'));
    const texts = [...sv.querySelectorAll('text')];
    if (!shapes.length && !texts.length) return;
    sv.classList.add('lsdraw');
    shapes.forEach(e => { let L = 0; try { L = e.getTotalLength(); } catch (er) {} e.dataset.lsd = 1; e.style.transition = 'none'; e.style.opacity = '0';
      if (L > 0) { e.style.strokeDasharray = L + ' ' + L; e.style.strokeDashoffset = L; } });
    texts.forEach(e => { e.dataset.lsd = 1; e.style.transition = 'none'; e.style.opacity = '0'; });
    // 큰 것부터: 순서대로 선을 긋고, 글자는 그림 절반쯤부터 차례로
    const n = shapes.length, per = Math.max(60, Math.min(700, ms * 0.7 / Math.max(1, n)));
    shapes.forEach((e, k) => drawT.push(setTimeout(() => { e.style.transition = 'stroke-dashoffset ' + per * 1.6 + 'ms linear, opacity 200ms'; e.style.opacity = '1'; e.style.strokeDashoffset = 0; }, 40 + k * per)));
    const t0 = Math.min(ms * 0.35, n * per * 0.6), tp = Math.max(40, (ms * 0.9 - t0) / Math.max(1, texts.length));
    texts.forEach((e, k) => drawT.push(setTimeout(() => { e.style.transition = 'opacity 300ms'; e.style.opacity = '1'; }, t0 + k * tp)));
    drawT.push(setTimeout(() => resetSvg(sv), ms + per * 2 + 800));
  }

  // ---------- 플레이어 ----------
  let P = null; // { x, segs, i, playing, lec }
  const curKey = () => P && P.x ? A.SET + ':' + P.x.no : '';
  function lecOf(key) { return (LSG.get('amg_lec', {})[key] || {}).segs || null; }
  function saveLec(key, segs) { const L = LSG.get('amg_lec', {}); L[key] = { t: Date.now(), segs }; const ks = Object.keys(L).sort((a, b) => L[a].t - L[b].t); while (ks.length > 80) delete L[ks.shift()]; LSG.set('amg_lec', L); }
  function setNow(i) {
    document.querySelectorAll('.lsnow').forEach(e => e.classList.remove('lsnow'));
    if (!P || !P.segs[i]) return;
    P.segs[i].els.forEach(e => e.classList.add('lsnow'));
    const top = P.segs[i].els[0].getBoundingClientRect().top + window.scrollY - stickH() - 12;
    window.scrollTo({ top: Math.max(0, top), behavior: isEink() ? 'auto' : 'smooth' });
    bar();
  }
  // 위에 붙는 머리글·재생바·설명 줄 높이만큼 비켜서 스크롤
  function stickH() { const hd = document.querySelector('header.top'), b = $('#lsbar'), x = $('#lsExp'); let h = hd && getComputedStyle(hd).position === 'sticky' ? hd.offsetHeight : 0;
    if (b && getComputedStyle(b).position === 'sticky') h += b.offsetHeight; if (x && !x.hidden && getComputedStyle(x).position === 'sticky') h += x.offsetHeight + 8; return h; }
  function placeBar() { const hd = document.querySelector('header.top'), b = $('#lsbar'), x = $('#lsExp'); if (!b) return; const hh = hd && getComputedStyle(hd).position === 'sticky' ? hd.offsetHeight : 0;
    b.style.top = hh + 'px'; if (x) x.style.top = (hh + b.offsetHeight + 4) + 'px'; }
  function bar() {
    const b = $('#lsbar'); if (!b || !P) return;
    const s = P.segs[P.i] || {};
    $('#lsPlay', b).textContent = P.playing ? '⏸' : '▶';
    $('#lsPlay', b).title = P.playing ? '멈춤' : '재생';
    $('#lsNow', b).textContent = (P.i + 1) + '/' + P.segs.length + ' · ' + (s.title || '');
  }
  async function playFrom(i) {
    if (!P) return;
    const eg = engine(); if (eg !== 'web' && eg !== 'native') { msg(noEngineMsg(eg)); return; }
    hush(); clearDraw(); const my = gen; P.playing = true; P.i = Math.max(0, Math.min(i, P.segs.length - 1)); SSG.set('amg_lsauto', null);
    LSG.set('amg_ls_last', { set: A.SET, no: P.x.no, title: P.x.title, i: P.i, t: Date.now() });
    try {
      for (; P.i < P.segs.length; P.i++) {
        const s = P.segs[P.i], mode = opt().mode; setNow(P.i); msg('');
        LSG.set('amg_ls_last', { set: A.SET, no: P.x.no, title: P.x.title, i: P.i, t: Date.now() });
        const ex = mode === 'read' ? '' : mode === 'ai' && P.lec && P.lec[P.i] ? P.lec[P.i] : explain(s, P.segs, P.x);
        const body = s.kind === 'q' ? spoken(P.x.title) : s.text;
        if (s.figs.length) { const est = (ex.length + body.length) * 95 / opt().rate; s.figs.forEach(f => draw(f, Math.max(3500, Math.min(est, 16000)))); }
        if (mode === 'ai' && s.kind !== 'q') { await say(body, my); if (ex) { showExp(ex); await say('설명. ' + ex, my); } }
        else { if (ex) { showExp(ex); await say(ex, my); } await say(body, my); }
        showExp('');
      }
      P.playing = false; P.i = 0; bar(); setNow(-1);
      if (opt().cont) nextItem(); else msg('✅ 끝까지 들었습니다.');
    } catch (e) {
      if (e === STOP) return;
      P.playing = false; bar();
      msg(/not-allowed/.test(e.message) ? '🔈 브라우저가 자동 재생을 막았습니다. ▶ 를 눌러 이어 들으세요.' : '음성 오류: ' + esc(e.message) + ' — ▶ 를 다시 눌러 보세요.');
    }
  }
  function pause() { if (!P) return; hush(); clearDraw(); P.playing = false; bar(); showExp(''); }
  function showExp(t) { const e = $('#lsExp'); if (!e) return; e.hidden = !t; e.textContent = t ? '🎙 ' + t : ''; }
  function msg(h) { const e = $('#lsMsg'); if (e) { e.innerHTML = h; e.hidden = !h; } }
  function noEngineMsg(eg) {
    if (eg === 'oldapp') return '📲 이 오닉스 앱 버전은 음성 읽기를 지원하지 않습니다. <a class="btn p" href="https://github.com/trustysturcture-code/trustystructure/raw/main/amgi.apk">새 앱(1.2) 받기</a>';
    if (eg === 'native-nokr') return '🔇 기기에 한국어 음성(TTS) 엔진이 없거나 준비 중입니다. 기기 설정 → 언어 및 입력 → 텍스트 음성 변환(TTS)에서 한국어 음성을 설치·선택한 뒤 다시 여세요. (Google 음성 엔진 권장)';
    return '🔇 이 브라우저는 음성 읽기를 지원하지 않습니다. 크롬·엣지·삼성 인터넷에서 열어 주세요.';
  }
  // 다음 문항: 듣기목록에서 만든 재생목록이 있으면 그 순서, 없으면 현재 목록의 다음 문항
  function nextItem() {
    let q = null; try { q = JSON.parse(SSG.get('amg_lsq') || 'null'); } catch (e) {}
    if (q && q.keys && q.keys.length) {
      const k = q.keys.indexOf(A.SET + ':' + P.x.no), nk = q.keys[k + 1];
      if (k >= 0 && nk) { const [s, n] = nk.split(':'); SSG.set('amg_lsauto', '1'); msg('⏭ 다음 답안으로 넘어갑니다 — ' + esc(q.name || '')); setTimeout(() => A.goRecent(s, +n, 'listen'), 900); return; }
      SSG.set('amg_lsq', null); msg('✅ 「' + esc(q.name || '재생목록') + '」 끝까지 들었습니다.'); return;
    }
    const L = A.filtered(), k = L.findIndex(x => x.no === P.x.no), nx = L[k + 1];
    if (nx) { SSG.set('amg_lsauto', '1'); msg('⏭ 다음 문항으로 넘어갑니다.'); setTimeout(() => A.open(nx.no), 900); }
    else msg('✅ 목록 끝까지 들었습니다.');
  }
  function fillVoices(sel) {
    const V = koVoices(), cur = opt().voice;
    sel.innerHTML = V.length ? V.map(v => '<option value="' + esc(v.name) + '"' + (v.name === cur ? ' selected' : '') + '>' + esc(v.name.replace(/Microsoft |Google /, '').slice(0, 22)) + '</option>').join('') : '<option value="">기본 목소리</option>';
  }
  async function makeLec(btn) {
    const M = AIM(); if (!P || !M || !M.hasKey()) return;
    btn.disabled = true; const t0 = btn.textContent; btn.textContent = '⏳ AI 강의 원고 만드는 중…';
    const parts = P.segs.map((s, i) => i + '. [' + s.title + '] ' + (s.kind === 'q' ? P.x.title : s.text).slice(0, 700)).join('\n');
    const system = '당신은 건축시공기술사 시험 대비 명강사입니다. 학생이 이어폰으로 듣는 강의 원고를 씁니다. 화면에는 답안지가 있고 각 부분을 읽은 직후 당신의 설명이 나옵니다.';
    const prompt = '아래 답안의 각 부분(번호)에 대해, 귀로 들어 이해되는 설명을 2~4문장씩 써 주세요.\n- 무엇을 뜻하는지 쉽게 풀고, 왜 이 순서·이 내용을 쓰는지, 채점자가 보는 포인트, 자주 틀리는 수치·용어, 그림이 있으면 그림 어디에 무엇을 그리는지.\n- 말하듯 자연스러운 존댓말, 기호·괄호·영문 약어 남발 금지(필요하면 한글로 읽는 법), 답안 문장을 그대로 반복하지 말 것.\n- 0번(문제)은 이 문제가 무엇을 묻는지와 답안 전체 구성을 한 번에 소개.\n반드시 JSON 만: {"segs":["0번 설명","1번 설명",...]} (부분 수 ' + P.segs.length + '개와 같게)\n\n문제: ' + P.x.title + '\n' + parts;
    try {
      const out = await M.llm({ system, msgs: [{ role: 'user', text: prompt }], json: true });
      const j = M.pjson(out); const segs = j && arr(j.segs).map(s => spoken(s));
      if (!segs || !segs.length) throw new Error('AI 응답을 읽지 못했습니다.');
      saveLec(curKey(), segs); P.lec = segs; setOpt({ mode: 'ai' }); const m = $('#lsMode'); if (m) m.value = 'ai';
      btn.textContent = '✅ AI 강의 준비됨 — ▶ 재생'; msg('');
    } catch (e) { btn.disabled = false; btn.textContent = t0; msg('AI 강의 원고 오류: ' + esc(e.message)); }
  }
  function view() {
    hush(); clearDraw();
    const x = A.cur; if (!x) { main.innerHTML = '<div class="panel">데이터가 없습니다.</div>'; return; }
    const o = opt(), M = AIM(), eg = engine(), key = A.SET + ':' + x.no, lec = lecOf(key);
    main.innerHTML = '<div id="lsbar" class="lsbar">' +
      '<button class="btn" id="lsPrev" title="이전 부분">⏮</button><button class="btn p lsplay" id="lsPlay" title="재생">▶</button><button class="btn" id="lsNext" title="다음 부분">⏭</button>' +
      '<span id="lsNow" class="lsnowt"></span>' +
      '<select id="lsMode" title="듣기 방식"><option value="exp"' + (o.mode === 'exp' ? ' selected' : '') + '>읽기+설명</option><option value="read"' + (o.mode === 'read' ? ' selected' : '') + '>답안만 읽기</option><option value="ai"' + (o.mode === 'ai' ? ' selected' : '') + '>🤖 AI 강의</option></select>' +
      '<select id="lsRate" title="속도">' + [0.8, 0.9, 1.0, 1.1, 1.2, 1.35, 1.5, 1.75].map(r => '<option value="' + r + '"' + (Math.abs(r - o.rate) < .01 ? ' selected' : '') + '>' + r + '×</option>').join('') + '</select>' +
      (eg === 'web' ? '<select id="lsVoice" title="목소리"></select>' : '') +
      '<label class="lschk" title="끝나면 다음 문항 자동 재생"><input type="checkbox" id="lsCont"' + (o.cont ? ' checked' : '') + '> 연속</label>' +
      '<label class="lschk" title="그림을 선을 따라 그리기"><input type="checkbox" id="lsDraw"' + (o.draw ? ' checked' : '') + '> 그리기</label>' +
      '<a class="btn" href="#listen" title="공정별 듣기 목록">📋 목록</a>' +
      '</div>' +
      '<div id="lsMsg" class="ainote" hidden></div>' +
      (o.mode === 'ai' && !lec ? '<div class="ainote">🤖 AI 강의 원고가 아직 없습니다. ' + (M && M.hasKey() ? '<button class="btn p" id="lsLec">AI 강의 원고 만들기</button> (한 번 만들면 이 기기에 저장)' : '<a href="#ai/set">⚙ AI 설정</a>에서 키를 넣으면 만들 수 있습니다. 지금은 앱 내장 설명으로 읽습니다.') + '</div>'
        : (M && M.hasKey() && o.mode !== 'read' ? '<div class="lstool"><button class="btn" id="lsLec">' + (lec ? '🔄 AI 강의 원고 다시 만들기' : '🤖 AI 강의 원고 만들기') + '</button></div>' : '')) +
      '<div id="lsExp" class="lsexp" hidden></div>' +
      '<div id="lsDoc">' + A.wrCard(x) + '</div>' + A.navBtns();
    const art = $('#lsDoc article'); if (!art) return;
    P = { x, segs: segment(art), i: 0, playing: false, lec };
    const vs = $('#lsVoice'); if (vs) fillVoices(vs);
    bar(); placeBar();
    const eg2 = engine(); if (eg2 !== 'web' && eg2 !== 'native') msg(noEngineMsg(eg2));
    if (SSG.get('amg_lsauto') === '1') setTimeout(() => playFrom(0), 350);
    else { const last = LSG.get('amg_ls_last', null); if (last && last.set === A.SET && last.no === x.no && last.i > 0 && last.i < P.segs.length) { P.i = last.i; bar(); msg('🕘 지난번 ' + (last.i + 1) + '번째 부분(' + esc(P.segs[last.i].title) + ')까지 들었습니다. ▶ 를 누르면 거기서 이어집니다. <button class="btn" id="lsFromTop">처음부터</button>'); } }
  }

  // ---------- 공정별 목록 / 예상문제 ----------
  const LSETS = ['ss', 'mo', 'st'], TSETS = ['dw', 'sw'];
  function listDocs() {
    const M = AIM(); if (!M) return [];
    const sets = LSETS.concat(opt().term ? TSETS : []);
    return M.docs().filter(d => sets.includes(d.set) && (opt().term || d.kind === '서술'));
  }
  const PICK = d => d.set + ':' + d.no;
  function rowBtn(d, q) {
    return '<button class="lsrow" data-goset="' + esc(d.set) + ':' + (+d.no) + ':listen" data-lsq="' + esc(q || '') + '"><span class="aitg">' + esc(SETL[d.set] || d.set) + ' ' + esc(d.no) + '</span> ' + esc(d.title) + '</button>';
  }
  let QS = {}; // 재생목록 후보: 이름 → 키 목록
  function head(sub) {
    const last = LSG.get('amg_ls_last', null);
    return '<div class="aihead"><div class="ainav"><a href="#listen"' + (sub === 'list' ? ' class="on"' : '') + '>🎧 공정별 듣기</a><a href="#listen/issue"' + (sub === 'issue' ? ' class="on"' : '') + '>🎯 예상문제·이슈</a><a href="#ai">🤖 AI 학습실</a></div></div>' +
      (last ? '<div class="ainote">🕘 이어 듣기: ' + '<button class="btn p" data-goset="' + esc(last.set) + ':' + (+last.no) + ':listen">' + esc(SETL[last.set] || last.set) + ' ' + esc(last.no) + ' ' + esc(String(last.title || '').slice(0, 30)) + '</button></div>' : '');
  }
  function listPage() {
    const M = AIM(); if (!M) { main.innerHTML = '<div class="panel">AI 모듈을 불러오지 못했습니다.</div>'; return; }
    const o = opt(), D = listDocs(), G = {}; M.PG.forEach(g => { G[g] = []; });
    D.forEach(d => { (G[d.g] || (G[d.g] = [])).push(d); });
    // 세트를 덜 바꾸도록 세트 → 번호 순서
    const so = s => (LSETS.concat(TSETS)).indexOf(s);
    Object.values(G).forEach(L => L.sort((a, b) => so(a.set) - so(b.set) || a.no - b.no));
    QS = {};
    const eg = engine();
    let h = head('list') + '<div class="panel lspage"><h2>🎧 공정별 음성 듣기</h2>' +
      '<p class="kbd-hint">서술 답안(답안지 3장 분량)을 화면에 <b>그림을 그려 가며</b> 소리 내어 읽고, 부분마다 <b>쓰는 요령을 설명</b>합니다. 출퇴근길엔 「▶ 공정 연속 듣기」로 한 공정을 이어서 들으세요. 문항 화면에서는 상단 <b>🎧 듣기</b> 탭으로 바로 들을 수 있습니다.</p>' +
      (eg !== 'web' && eg !== 'native' ? '<div class="ainote">' + noEngineMsg(eg) + '</div>' : '') +
      '<div class="lsfilt"><input id="lsQ" type="search" placeholder="제목 검색 (예: 흙막이, 균열)"><label class="lschk"><input type="checkbox" id="lsTerm"' + (o.term ? ' checked' : '') + '> 용어(용어250·스터디 용어)도 보기</label><span class="kbd-hint">총 ' + D.length + '편</span></div>' +
      '<div id="lsGroups">';
    M.PG.forEach((g, gi) => {
      const L = G[g] || []; if (!L.length) return;
      const qn = 'g' + gi; QS[qn] = { name: g + ' 연속 듣기', keys: L.map(PICK) };
      h += '<details class="lsgrp"' + (gi < 2 ? ' open' : '') + '><summary><b>' + esc(g) + '</b> <span class="kbd-hint">' + L.length + '편</span> <button class="btn p lsall" data-goset="' + esc(L[0].set) + ':' + (+L[0].no) + ':listen" data-lsq="' + qn + '">▶ 공정 연속 듣기</button></summary>' +
        '<div class="lsrows">' + L.map(d => rowBtn(d, qn)).join('') + '</div></details>';
    });
    main.innerHTML = h + '</div></div>';
  }
  function filterList(q) {
    q = String(q || '').trim().toLowerCase();
    document.querySelectorAll('#lsGroups .lsgrp').forEach(g => {
      let n = 0; g.querySelectorAll('.lsrow').forEach(r => { const ok = !q || r.textContent.toLowerCase().includes(q); r.hidden = !ok; if (ok) n++; });
      g.hidden = !n; if (q && n) g.open = true;
    });
  }

  // 최근 건설 이슈 → 출제 예상 (공정, 이슈, 왜 나오나, 예상 문구, 관련 답안 찾기어)
  const ISSUES = [
    { g: '콘크리트', t: '무량판 구조 전단보강근 누락', why: '아파트 지하주차장 붕괴·무량판 단지 전수조사 이후 철근 누락·전단보강이 핵심 이슈', q: ['무량판 구조 슬래브의 전단보강 방법과 시공 시 품질관리 방안', '철근콘크리트 공사에서 철근 누락 방지를 위한 감리·검측 강화 방안'], s: '무량판 전단 펀칭 철근 배근 검측' },
    { g: '거푸집·동바리', t: '고층 공동주택 타설 중 붕괴', why: '동절기 양생 부족·하부층 동바리 조기 해체로 인한 연쇄 붕괴 사고 이후 동바리 존치·강도 확인 강화', q: ['고층 건축물 슬래브 타설 시 동바리 존치 기간과 해체 기준', '거푸집·동바리 붕괴 원인과 방지 대책'], s: '동바리 존치 해체 붕괴 거푸집' },
    { g: '콘크리트', t: '한중·동절기 콘크리트 양생', why: '겨울철 초기동해·강도 미달이 붕괴 사고 원인으로 지목되며 적산온도·보온양생 관리 중요', q: ['한중 콘크리트의 초기 동해 방지 대책과 적산온도 관리', '동절기 콘크리트 타설 시 강도 확인 방법(조기 강도 판정)'], s: '한중 콘크리트 초기동해 적산온도 양생' },
    { g: '콘크리트', t: '레미콘 품질·가수(물타기) 관리', why: '현장 가수·운반시간 초과·강도 미달 논란 → 받아들이기 검사·품질관리 강화', q: ['레미콘 받아들이기 검사 항목과 현장 가수 방지 대책', '콘크리트 압축강도 시험 결과 판정 기준과 강도 미달 시 조치'], s: '레미콘 받아들이기 검사 슬럼프 강도 판정' },
    { g: '토공사', t: '도심 굴착 지반침하(싱크홀)', why: '도심 대형 지반침하 사고 이후 굴착공사 지하안전·계측관리 강화', q: ['도심지 깊은 굴착 시 주변 지반침하 원인과 방지 대책', '흙막이 계측관리 항목과 관리기준'], s: '지반침하 흙막이 계측 지하수 굴착' },
    { g: '토공사', t: '해빙기·우기 흙막이 붕괴', why: '해빙기 동결융해·집중호우 시 토압 증가로 흙막이 사고 반복', q: ['해빙기 굴착공사 안전점검 항목과 대책', '집중호우 시 흙막이 가시설 붕괴 방지 대책'], s: '흙막이 붕괴 해빙기 히빙 보일링' },
    { g: '가설·양중', t: '타워크레인·건설장비 사고', why: '설치·해체·상승 작업 중 사고와 무인(소형) 타워크레인 안전 문제', q: ['타워크레인 설치·상승(Climbing)·해체 시 안전관리 방안', '건설기계 전도·협착 사고 방지 대책'], s: '타워크레인 Climbing 해체 안전' },
    { g: '가설·양중', t: '추락·낙하 재해(중대재해 1순위)', why: '건설 사망사고의 절반 이상이 추락 — 시스템 비계·작업발판·안전난간 의무 강화', q: ['시스템 비계의 특징과 설치 시 유의사항', '고소작업 추락재해 방지를 위한 안전시설'], s: '시스템비계 추락 작업발판 안전난간' },
    { g: '총론·안전·환경', t: '중대재해처벌법 확대 적용', why: '소규모 현장까지 적용 확대 → 안전보건관리체계·위험성평가 실무가 출제 단골', q: ['중대재해처벌법에 따른 건설현장 안전보건관리체계 구축 방안', '위험성평가 절차와 건설현장 적용 방안'], s: '중대재해 위험성평가 안전보건관리체계' },
    { g: '총론·안전·환경', t: '폭염·한파 근로자 건강보호', why: '기후 변화로 폭염 일수 증가 → 온열질환 예방 기준·작업중지 기준 강화', q: ['혹서기 건설현장 온열질환 예방 대책', '서중 콘크리트 타설 시 품질관리와 근로자 보호'], s: '서중콘크리트 서중 타설 온도 냉각' },
    { g: '총론·안전·환경', t: '스마트 건설·BIM 의무화', why: '공공 BIM 단계적 의무화·스마트 안전장비 확산 → 디지털 시공관리 출제 증가', q: ['BIM 기반 시공관리(4D·5D) 활용 방안과 문제점', '스마트 건설기술(드론·IoT·AI)을 활용한 현장 안전관리'], s: 'BIM 스마트건설 드론 IoT' },
    { g: '초고층·PC·모듈러', t: 'OSC·모듈러 건축 확대', why: '인력난·공기 단축 대응으로 탈현장 건설(OSC) 정책 지원 → 접합부·내화·차음 품질 이슈', q: ['모듈러 건축의 공법 종류와 시공 시 품질관리 방안', 'PC 공사 접합부 누수·구조 성능 확보 방안'], s: '모듈러 OSC PC 접합부' },
    { g: '초고층·PC·모듈러', t: '초고층 기둥축소·코어 선행', why: '초고층 주거·복합건물 증가 → Column Shortening·코어 선행 공법·양중 계획', q: ['초고층 건축물 기둥축소(Column Shortening) 원인과 보정 방법', '초고층 코어 선행 공법의 특징과 시공 관리'], s: '기둥축소 Column Shortening 코어 초고층' },
    { g: '마감·방수·커튼월', t: '층간소음 사후확인제', why: '공동주택 바닥충격음 사후 성능 확인 시행 → 바닥 구조·완충재 시공 품질', q: ['공동주택 층간소음 저감을 위한 바닥 구조와 시공 관리', '바닥충격음 차단 성능 사후확인 제도와 대응 방안'], s: '층간소음 바닥충격음 완충재' },
    { g: '마감·방수·커튼월', t: '외장재 화재 확산 방지', why: '물류창고·고층 외벽 화재 이후 준불연 외장재·샌드위치 패널 기준 강화', q: ['건축물 외벽 마감재 화재 확산 방지 대책', '샌드위치 패널의 화재 취약성과 개선 방안'], s: '외벽 화재 준불연 샌드위치패널 방화' },
    { g: '마감·방수·커튼월', t: '지하주차장·옥상 누수, 결로', why: '입주 후 하자 분쟁 1~2위 — 방수 공법 선정·결로 방지 상세', q: ['지하주차장 상부 슬래브 방수 공법과 누수 방지 대책', '공동주택 결로 발생 원인과 방지 대책'], s: '방수 누수 결로 지하주차장 옥상' },
    { g: '철골·강구조', t: '철골 용접·고력볼트 품질', why: '대형 물류·공장 철골 증가 → 용접 결함 검사·볼트 조임 관리, 내화피복', q: ['철골 용접 결함의 종류와 비파괴 검사 방법', '고력볼트 조임 방법과 검사'], s: '용접 결함 비파괴 고력볼트 조임' },
    { g: '총론·안전·환경', t: '탄소중립·제로에너지건축물', why: 'ZEB 인증 의무 대상 확대·저탄소 자재 정책 → 친환경 시공 출제', q: ['제로에너지건축물(ZEB)의 요소기술과 시공 시 유의사항', '건설 현장 탄소 배출 저감 방안(저탄소 콘크리트 등)'], s: '제로에너지 탄소 친환경 저탄소' },
    { g: '총론·안전·환경', t: '적정 공사기간·공사비 상승', why: '자재비·인건비 상승, 무리한 공기 단축이 품질·안전 사고로 이어짐', q: ['적정 공사기간 산정 방법과 공기 지연 대책', '공사비 상승 시 원가관리(VE·LCC) 방안'], s: '공기 지연 원가 VE LCC 공정관리' }
  ];
  const NEXT = 141; // 다음 시험 회차 (출제 기록 자료는 60~134회)
  function issuePage() {
    const M = AIM(); if (!M) { main.innerHTML = '<div class="panel">AI 모듈을 불러오지 못했습니다.</div>'; return; }
    const hk = M.hasKey(), sets = new Set(LSETS.concat(TSETS));
    QS = {};
    let h = head('issue') + '<div class="panel lspage"><h2>🎯 예상문제 — 최근 이슈 검토</h2>' +
      '<p class="kbd-hint">최근 건설 사고·제도 변화로 출제가 예상되는 주제입니다. 예상 문구로 대제목을 먼저 떠올려 본 뒤 <b>관련 답안 듣기</b>로 확인하세요. 관련 답안이 약하면 🤖 AI로 새 답안 구성을 받아 「자료 → 카드」로 저장할 수 있습니다. (이슈는 일반적인 경향 정리이며, 법령 수치는 최신 고시로 확인하세요)</p><div class="lsissues">';
    ISSUES.forEach((it, k) => {
      const rel = M.search(it.s + ' ' + it.t, 4, d => sets.has(d.set));
      const qn = 'i' + k; if (rel.length) QS[qn] = { name: it.t + ' 관련 답안', keys: rel.map(PICK) };
      h += '<div class="aicard lsissue"><div><span class="aitg">' + esc(it.g) + '</span> <b>' + esc(it.t) + '</b></div><p class="kbd-hint">' + esc(it.why) + '</p>' +
        '<ol>' + it.q.map(q => '<li>' + esc(q) + '에 대하여 설명하시오.' + (hk ? ' <button class="btn" data-lsask="' + esc(q) + '">🤖 답안 구성</button>' : '') + '</li>').join('') + '</ol>' +
        (rel.length ? '<div class="lsrel"><b>관련 답안</b> ' + rel.map(d => rowBtn(d, qn)).join('') + '</div>' : '<div class="lsrel">⚠ 앱에 관련 답안이 없습니다 — <a href="#ai/gen">🧩 자료 → 카드</a>로 만들어 두세요.</div>') + '</div>';
    });
    h += '</div>';
    // 출제 주기: 여러 번 나온 서술 주제 중 마지막 출제 후 평균 주기 이상 지난 것
    const F = (window.FREQ || {}).s || {}, SS = window.SS || {}, rows = [];
    Object.keys(F).forEach(no => {
      const r = arr(F[no].r).slice().sort((a, b) => a - b); if (r.length < 2) return;
      const gap = (r[r.length - 1] - r[0]) / (r.length - 1), last = r[r.length - 1], due = (NEXT - last) / Math.max(1, gap);
      rows.push({ no: +no, r, gap, last, due, sc: r.length * Math.min(2.2, due), title: (SS[no] && SS[no].title) || F[no].xl });
    });
    rows.sort((a, b) => b.sc - a.sc);
    h += '<h2 style="margin-top:18px">📊 출제 주기로 본 「나올 차례」 서술 주제</h2><p class="kbd-hint">60~134회 출제 기록 기준. 여러 번 나왔고, 마지막 출제 후 평균 출제 간격만큼 지난 주제일수록 위에 있습니다. (다음 시험 ' + NEXT + '회 기준)</p>' +
      '<div class="lsdue">' + rows.slice(0, 16).map(r => '<div class="lsduer">' + (SS[r.no] ? '<button class="lsrow" data-goset="ss:' + r.no + ':listen"><span class="aitg">서술100 ' + r.no + '</span> ' + esc(r.title) + '</button>' : '<span>' + esc(r.title) + '</span>') +
        '<span class="kbd-hint">' + r.r.length + '회 출제 (' + r.r.join('·') + ') · 평균 ' + Math.round(r.gap) + '회마다 · 마지막 ' + r.last + '회</span>' + (r.due >= 1 ? '<span class="lsbadge">나올 차례</span>' : '') + '</div>').join('') + '</div></div>';
    main.innerHTML = h;
  }
  function page(h) {
    hush(); clearDraw(); P = null;
    if (h.indexOf('#listen/issue') === 0) issuePage(); else listPage();
  }

  // ---------- 이벤트 ----------
  // data-goset 이동(app.js) 전에 재생목록·자동재생 표시
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-goset]'); if (!g || !/:listen$/.test(g.dataset.goset)) return;
    const qn = g.dataset.lsq; SSG.set('amg_lsq', qn && QS[qn] ? JSON.stringify(QS[qn]) : null);
    SSG.set('amg_lsauto', '1');
    if (g.closest('summary')) e.preventDefault(); // details 열고닫기 방지
  }, true);
  document.addEventListener('click', e => {
    const t = e.target, id = t.id;
    if (id === 'lsPlay') { if (P && P.playing) pause(); else if (P) playFrom(P.i); return; }
    if (id === 'lsPrev') { if (P) { const p = P.playing; if (p) playFrom(P.i - 1); else { P.i = Math.max(0, P.i - 1); setNow(P.i); } } return; }
    if (id === 'lsNext') { if (P) { const p = P.playing; if (p) playFrom(P.i + 1); else { P.i = Math.min(P.segs.length - 1, P.i + 1); setNow(P.i); } } return; }
    if (id === 'lsFromTop') { msg(''); if (P) playFrom(0); return; }
    if (id === 'lsLec') return makeLec(t);
    const sk = t.dataset && t.dataset.lsask;
    if (sk && AIM()) { AIM().pre = '「' + sk + '」 문제의 기술사 답안을 대제목 구성(개요·도해·본론 3~4개·결론), 핵심단어·수치, 그릴 그림 위주로 작성해줘'; location.hash = '#ai/ask'; return; }
    // 답안 부분을 누르면 거기부터 듣기 (그림 확대·버튼 클릭은 제외)
    const sg = t.closest('#lsDoc .lsseg');
    if (sg && P && !t.closest('button, a, svg')) { playFrom(+sg.dataset.lsi); }
  });
  document.addEventListener('change', e => {
    const id = e.target.id;
    if (id === 'lsRate') setOpt({ rate: +e.target.value });
    if (id === 'lsMode') { setOpt({ mode: e.target.value }); if (P && !P.playing) view(); }
    if (id === 'lsVoice') setOpt({ voice: e.target.value });
    if (id === 'lsCont') setOpt({ cont: e.target.checked });
    if (id === 'lsDraw') { setOpt({ draw: e.target.checked }); if (!e.target.checked) clearDraw(); }
    if (id === 'lsTerm') { setOpt({ term: e.target.checked }); listPage(); }
  });
  document.addEventListener('input', e => { if (e.target.id === 'lsQ') filterList(e.target.value); });
  document.addEventListener('keydown', e => {
    if (!P || !$('#lsbar') || /INPUT|TEXTAREA|SELECT/.test((e.target.tagName || ''))) return;
    if (e.key === 'k' || e.key === 'K') { e.preventDefault(); $('#lsPlay').click(); }
  });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && P && P.playing && !NAT() && /iPhone|iPad/.test(navigator.userAgent)) pause(); });

  window.LSN = { view, page, stop: () => { if (P && P.playing) pause(); else { hush(); clearDraw(); } }, spoken, segment, engine, ISSUES };
  if (location.hash.indexOf('#listen') === 0) A.route();
  else if (A.tab === 'listen' && !A.isPrint()) view();
})();
