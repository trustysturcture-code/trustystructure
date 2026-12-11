// 스터디 우수답안 거푸집·데크 — 형식: data/SCHEMA_WR.md
window.MO = window.MO || {};
(function () {
var S = function (b) { return '<svg viewBox="0 0 300 150">' + b + '</svg>'; };
// ── 1301 거푸집 안전성 검토 ──
var aV = S('<line x1="30" y1="130" x2="200" y2="130" class="ln"/>' +
  '<rect x="40" y="70" width="60" height="60" class="conc"/><rect x="40" y="62" width="60" height="8" class="bx2"/><rect x="40" y="30" width="60" height="32" class="bx3"/>' +
  '<text x="110" y="50" class="s2">작업 2.5</text>' +
  '<text x="110" y="70" class="s2">거푸집 0.4</text>' +
  '<text x="110" y="105" class="s2">RC 4.8kN/㎡</text>' +
  '<text x="110" y="125" class="s2">t = 0.2m</text>' +
  '<text x="190" y="50" class="r">합계 7.7kN/㎡</text>' +
  '<text x="180" y="75" class="s2">최소 5.0kN/㎡ 이상</text>');
var aP = S('<line x1="40" y1="125" x2="270" y2="125" class="ar"/><line x1="40" y1="125" x2="40" y2="10" class="ar"/>' +
  '<path d="M40,125 Q70,75 95,80 Q140,90 190,112" class="bl"/>' +
  '<path d="M40,125 Q100,30 150,38 Q200,50 250,95" class="rd"/>' +
  '<line x1="40" y1="38" x2="150" y2="38" class="ln2 dash"/><line x1="40" y1="80" x2="95" y2="80" class="ln2 dash"/>' +
  '<text x="48" y="16" class="s2">측압</text>' +
  '<text x="10" y="42" class="s2">2.5</text>' +
  '<text x="10" y="84" class="s2">1.0</text>' +
  '<text x="160" y="30" class="s2 r">기둥 2.5t/㎡</text>' +
  '<text x="105" y="75" class="s2">벽 1.0t/㎡</text>' +
  '<text x="200" y="145" class="s2">타설높이(m)</text>');
var aD = S('<line x1="40" y1="25" x2="240" y2="25" class="ln2"/>' +
  '<line x1="60" y1="25" x2="60" y2="55" class="ar"/><line x1="100" y1="25" x2="100" y2="55" class="ar"/><line x1="140" y1="25" x2="140" y2="55" class="ar"/><line x1="180" y1="25" x2="180" y2="55" class="ar"/><line x1="220" y1="25" x2="220" y2="55" class="ar"/>' +
  '<line x1="40" y1="60" x2="240" y2="60" class="ln"/><polygon points="40,60 32,74 48,74" class="ln"/><polygon points="240,60 232,74 248,74" class="ln"/>' +
  '<path d="M40,62 Q140,110 240,62" class="rd dash"/>' +
  '<text x="135" y="18" class="s2">w</text>' +
  '<text x="120" y="112" class="r">δmax</text>' +
  '<text x="200" y="135" class="r">5wL⁴/384EI</text>' +
  '<text x="136" y="140" class="s2">L</text>');
var aM = S('<line x1="40" y1="18" x2="200" y2="18" class="ln2"/>' +
  '<line x1="60" y1="18" x2="60" y2="36" class="ar"/><line x1="100" y1="18" x2="100" y2="36" class="ar"/><line x1="140" y1="18" x2="140" y2="36" class="ar"/><line x1="180" y1="18" x2="180" y2="36" class="ar"/>' +
  '<line x1="40" y1="40" x2="200" y2="40" class="ln"/><polygon points="40,40 32,54 48,54" class="ln"/><polygon points="200,40 192,54 208,54" class="ln"/>' +
  '<line x1="40" y1="60" x2="200" y2="60" class="ln2"/><path d="M40,60 Q120,130 200,60" class="bl"/>' +
  '<text x="212" y="30" class="s2">w</text>' +
  '<text x="115" y="85" class="s2">+</text>' +
  '<text x="200" y="95" class="s2 r">Mmax = wL²/8</text>' +
  '<text x="200" y="125" class="s2">Vmax = wL/2</text>');
// ── 1302 안전성 검토 절차·붕괴 ──
var bL = S('<rect x="80" y="40" width="130" height="90" class="ln"/>' +
  '<line x1="120" y1="10" x2="120" y2="36" class="ar"/><line x1="160" y1="10" x2="160" y2="36" class="ar"/>' +
  '<polygon points="212,50 212,130 250,130" class="bx3"/>' +
  '<line x1="20" y1="72" x2="76" y2="72" class="ar"/><line x1="95" y1="112" x2="150" y2="112" class="ar"/>' +
  '<text x="175" y="22" class="s2">고정·작업하중</text>' +
  '<text x="255" y="110" class="s2">측압</text>' +
  '<text x="15" y="60" class="s2">풍하중</text>' +
  '<text x="95" y="100" class="s2">수평하중</text>');
var bS = S('<rect x="150" y="15" width="40" height="120" class="conc"/>' +
  '<line x1="140" y1="55" x2="200" y2="55" class="ln2 dash"/><line x1="140" y1="95" x2="200" y2="95" class="ln2 dash"/>' +
  '<polygon points="148,95 148,135 118,135" class="bx3"/><line x1="100" y1="135" x2="230" y2="135" class="ln"/>' +
  '<text x="205" y="40" class="s2">3차</text>' +
  '<text x="205" y="80" class="s2">2차</text>' +
  '<text x="205" y="120" class="s2">1차</text>' +
  '<text x="20" y="60" class="r">측압 저감</text>');
var bT = S('<rect x="100" y="10" width="20" height="30" class="bx2"/>' +
  '<rect x="30" y="40" width="160" height="18" class="conc"/><rect x="30" y="82" width="160" height="6" class="conc"/><rect x="30" y="110" width="160" height="6" class="conc"/>' +
  '<line x1="20" y1="135" x2="195" y2="135" class="ln"/>' +
  '<path d="M55,58 V82 M95,58 V82 M135,58 V82 M175,58 V82 M55,88 V110 M95,88 V110 M135,88 V110 M175,88 V110 M55,116 V135 M95,116 V135 M135,116 V135 M175,116 V135" class="ln2"/>' +
  '<text x="200" y="54" class="s2">전이층</text>' +
  '<text x="200" y="80" class="s2">System 동바리</text>' +
  '<text x="200" y="105" class="s2">Jack Support</text>' +
  '<text x="30" y="148" class="s2 r">하부 3개층 동바리</text>');
// ── 1303 존치기간·해체·재설치 ──
var cA = S('<rect x="40" y="20" width="24" height="110" class="conc"/><rect x="64" y="20" width="150" height="16" class="conc"/>' +
  '<line x1="20" y1="130" x2="260" y2="130" class="ln"/><line x1="66" y1="105" x2="74" y2="105" class="ld"/>' +
  '<text x="100" y="56" class="s2">밑면 2/3 fck·fck</text>' +
  '<text x="100" y="76" class="s2 r">최소 14MPa</text>' +
  '<text x="75" y="110" class="s2">측면 5MPa</text>' +
  '<text x="150" y="120" class="s2">공시체 압축강도</text>');
var cB = S('<rect x="10" y="12" width="210" height="118" class="ln"/><line x1="10" y1="50" x2="220" y2="50" class="ln2"/><line x1="10" y1="90" x2="220" y2="90" class="ln2"/><line x1="90" y1="12" x2="90" y2="130" class="ln2"/>' +
  '<text x="20" y="35" class="s2">평균기온</text>' +
  '<text x="100" y="35" class="s2">조강 · 보통 · 혼합</text>' +
  '<text x="20" y="75" class="s2">20℃↑</text>' +
  '<text x="100" y="75" class="s2 r">2일 · 4일 · 5일</text>' +
  '<text x="20" y="115" class="s2">10℃↑</text>' +
  '<text x="100" y="115" class="s2 r">3일 · 6일 · 8일</text>' +
  '<text x="228" y="75" class="s2">측면 적용</text>');
var cC = S('<rect x="20" y="30" width="260" height="14" class="conc"/><rect x="40" y="44" width="14" height="80" class="conc"/><rect x="246" y="44" width="14" height="80" class="conc"/>' +
  '<line x1="110" y1="44" x2="110" y2="124" class="ln2"/><line x1="150" y1="44" x2="150" y2="124" class="ln2"/><line x1="190" y1="44" x2="190" y2="124" class="ln2"/>' +
  '<line x1="10" y1="124" x2="290" y2="124" class="ln"/>' +
  '<line x1="140" y1="22" x2="80" y2="22" class="ar"/><line x1="160" y1="22" x2="220" y2="22" class="ar"/>' +
  '<text x="130" y="14" class="s2">슬래브</text>' +
  '<text x="60" y="142" class="s2 r">수직 → 수평</text>' +
  '<text x="170" y="142" class="s2">중앙 → 단부</text>');
var cD = S('<rect x="20" y="20" width="200" height="8" class="conc"/><rect x="20" y="65" width="200" height="8" class="conc"/><rect x="20" y="110" width="200" height="8" class="conc"/>' +
  '<line x1="60" y1="28" x2="60" y2="65" class="ln"/><line x1="120" y1="28" x2="120" y2="65" class="ln"/><line x1="180" y1="28" x2="180" y2="65" class="ln"/>' +
  '<line x1="120" y1="73" x2="120" y2="110" class="bl"/><line x1="120" y1="118" x2="120" y2="145" class="bl"/>' +
  '<text x="228" y="28" class="s2">타설층</text>' +
  '<text x="130" y="95" class="s2 bl">재설치 동바리</text>' +
  '<text x="130" y="138" class="s2">동일 위치</text>');
var cE = S('<rect x="30" y="50" width="90" height="10" class="bx2"/><rect x="120" y="50" width="60" height="10" class="bx3"/><rect x="180" y="50" width="90" height="10" class="bx2"/>' +
  '<rect x="130" y="60" width="40" height="6" class="bx"/><line x1="150" y1="66" x2="150" y2="140" class="ln"/>' +
  '<text x="105" y="35" class="s2 r">Filler 거푸집</text>' +
  '<text x="30" y="85" class="s2">거푸집널</text>' +
  '<text x="160" y="110" class="s2">동바리 (존치)</text>');
// ── 1304 제치장 콘크리트 ──
var dA = S('<rect x="20" y="15" width="150" height="120" class="ln"/><line x1="70" y1="15" x2="70" y2="135" class="ln2"/><line x1="120" y1="15" x2="120" y2="135" class="ln2"/><line x1="20" y1="55" x2="170" y2="55" class="ln2"/><line x1="20" y1="95" x2="170" y2="95" class="ln2"/>' +
  '<line x1="95" y1="75" x2="35" y2="75" class="ar"/><line x1="95" y1="75" x2="155" y2="75" class="ar"/><line x1="95" y1="128" x2="95" y2="25" class="ar"/>' +
  '<text x="178" y="60" class="s2">수평: 중앙→단부</text>' +
  '<text x="178" y="95" class="s2">수직: 바닥→위</text>' +
  '<text x="178" y="125" class="s2 r">개구부 고려</text>');
var dB = S('<rect x="90" y="40" width="110" height="70" class="bx"/>' +
  '<line x1="75" y1="55" x2="105" y2="25" class="rd"/><line x1="185" y1="25" x2="215" y2="55" class="rd"/><line x1="75" y1="95" x2="105" y2="125" class="rd"/><line x1="185" y1="125" x2="215" y2="95" class="rd"/>' +
  '<text x="225" y="40" class="s2 r">사보강근</text>' +
  '<text x="125" y="80" class="s2">개구부</text>' +
  '<text x="80" y="145" class="s2">사인장 균열 방지</text>');
var dC = S('<rect x="110" y="30" width="60" height="110" class="ln"/><line x1="120" y1="30" x2="120" y2="140" class="ln2 dash"/><line x1="160" y1="30" x2="160" y2="140" class="ln2 dash"/>' +
  '<rect x="135" y="10" width="10" height="110" class="bx2"/>' +
  '<rect x="40" y="60" width="30" height="80" class="ln2 dash"/>' +
  '<text x="180" y="25" class="s2">트레미관</text>' +
  '<text x="180" y="80" class="s2 r">피복두께 준수</text>' +
  '<text x="30" y="50" class="s2">헛기둥</text>');
var dD = S('<rect x="10" y="20" width="55" height="26" class="bx"/><rect x="80" y="20" width="55" height="26" class="bx"/><rect x="150" y="20" width="55" height="26" class="bx"/><rect x="220" y="20" width="72" height="26" class="bx"/>' +
  '<line x1="65" y1="33" x2="78" y2="33" class="ar"/><line x1="135" y1="33" x2="148" y2="33" class="ar"/><line x1="205" y1="33" x2="218" y2="33" class="ar"/>' +
  '<line x1="20" y1="60" x2="160" y2="60" class="ln2"/><line x1="165" y1="60" x2="285" y2="60" class="ln2"/>' +
  '<text x="24" y="38" class="s2">비빔</text>' +
  '<text x="94" y="38" class="s2">운반</text>' +
  '<text x="164" y="38" class="s2">타설</text>' +
  '<text x="230" y="38" class="s2">이어치기</text>' +
  '<text x="20" y="80" class="s2">25℃↑ 90분</text>' +
  '<text x="20" y="100" class="s2">미만 120분</text>' +
  '<text x="165" y="80" class="s2 r">25℃ 초과 120분</text>' +
  '<text x="165" y="100" class="s2 r">이하 150분</text>');
var dE = S('<rect x="60" y="15" width="150" height="120" class="ln"/><rect x="61" y="95" width="148" height="39" class="conc"/>' +
  '<rect x="100" y="8" width="8" height="78" class="bx2"/><rect x="160" y="8" width="8" height="78" class="bx2"/>' +
  '<line x1="190" y1="86" x2="190" y2="95" class="rd"/>' +
  '<text x="215" y="30" class="s2">트레미관</text>' +
  '<text x="215" y="80" class="s2 r">1.5m 이내</text>' +
  '<text x="215" y="120" class="s2">고주파 진동기</text>');
// ── 1305 데크플레이트 ──
var eA = S('<polyline points="20,50 50,50 60,30 90,30 100,50 130,50 140,30 170,30 180,50 210,50" class="ln"/>' +
  '<line x1="20" y1="110" x2="210" y2="110" class="ln"/><polyline points="20,110 50,110 60,128 90,128 100,110 130,110 140,128 170,128 180,110 210,110" class="ln2"/>' +
  '<text x="225" y="40" class="s2 r">골형</text>' +
  '<text x="225" y="60" class="s2">동바리 생략</text>' +
  '<text x="225" y="115" class="s2 r">평형</text>' +
  '<text x="225" y="135" class="s2">거푸집 역할</text>');
var eB = S('<polyline points="20,70 45,70 55,50 80,50 90,70 115,70 125,50 150,50 160,70 170,70" class="ln"/>' +
  '<line x1="67" y1="50" x2="67" y2="25" class="rd"/><line x1="137" y1="50" x2="137" y2="25" class="rd"/>' +
  '<line x1="20" y1="95" x2="170" y2="95" class="ln"/><line x1="20" y1="135" x2="170" y2="135" class="ln"/>' +
  '<polyline points="20,135 45,95 70,135 95,95 120,135 145,95 170,135" class="ln2"/>' +
  '<text x="185" y="45" class="s2 r">합성 (Stud)</text>' +
  '<text x="185" y="110" class="s2 r">트러스형</text>' +
  '<text x="185" y="130" class="s2">철근트러스 일체</text>');
var eC = S('<polyline points="40,125 70,125 80,110 110,110 120,125 150,125 160,110 190,110 200,125 230,125 240,110 260,110" class="ln"/>' +
  '<circle cx="150" cy="20" r="4" class="dotf"/><line x1="150" y1="20" x2="75" y2="115" class="ln"/><line x1="150" y1="20" x2="225" y2="115" class="ln"/>' +
  '<text x="200" y="50" class="s2 r">2점 걸기</text>' +
  '<text x="40" y="145" class="s2">풍속 10m/s 이상 금지</text>' +
  '<text x="190" y="145" class="s2">Deck Plate</text>');
var eD = S('<rect x="20" y="15" width="160" height="120" class="ln"/><line x1="100" y1="15" x2="100" y2="135" class="ln2"/><line x1="20" y1="75" x2="180" y2="75" class="ln2"/>' +
  '<path d="M48,58 A16,16 0 1 1 64,60" class="ar"/><path d="M128,58 A16,16 0 1 1 144,60" class="ar"/><path d="M48,118 A16,16 0 1 1 64,120" class="ar"/><path d="M128,118 A16,16 0 1 1 144,120" class="ar"/>' +
  '<text x="26" y="30" class="s2">1</text>' +
  '<text x="106" y="30" class="s2">2</text>' +
  '<text x="26" y="90" class="s2">3</text>' +
  '<text x="106" y="90" class="s2">4</text>' +
  '<text x="190" y="50" class="s2 r">돌림타설</text>' +
  '<text x="190" y="90" class="s2">낙하고 1.5m 이하</text>');
var eE = S('<rect x="100" y="35" width="80" height="80" class="bx"/>' +
  '<line x1="85" y1="50" x2="115" y2="20" class="rd"/><line x1="165" y1="20" x2="195" y2="50" class="rd"/><line x1="85" y1="100" x2="115" y2="130" class="rd"/><line x1="165" y1="130" x2="195" y2="100" class="rd"/>' +
  '<line x1="20" y1="60" x2="280" y2="60" class="ln2 dash"/>' +
  '<text x="205" y="35" class="s2 r">보강근</text>' +
  '<text x="120" y="85" class="s2">개구부</text>' +
  '<text x="40" y="145" class="s2">설비 Sleeve 간섭 방지</text>');

// ---------- 1306 거푸집 시공계획·공법선정 (NotebookLM 스터디 답안) ----------
var gProc = S('<rect x="20" y="8" width="110" height="24" class="bx"/><rect x="20" y="44" width="110" height="24" class="bx"/>' +
  '<rect x="20" y="80" width="110" height="24" class="bx"/><rect x="20" y="116" width="110" height="24" class="bx"/>' +
  '<line x1="75" y1="32" x2="75" y2="43" class="ar"/><line x1="75" y1="68" x2="75" y2="79" class="ar"/><line x1="75" y1="104" x2="75" y2="115" class="ar"/>' +
  '<line x1="146" y1="38" x2="80" y2="38" class="ld"/><line x1="146" y1="74" x2="80" y2="74" class="ld"/><line x1="146" y1="110" x2="80" y2="110" class="ld"/>' +
  '<text x="75" y="25" text-anchor="middle" class="s2">도면·마감 검토</text>' +
  '<text x="75" y="61" text-anchor="middle" class="s2">시공조건 파악</text>' +
  '<text x="75" y="97" text-anchor="middle" class="s2">제작도면 작성</text>' +
  '<text x="75" y="133" text-anchor="middle" class="s2 b">본 시공</text>' +
  '<text x="150" y="42" class="s2">형상·동선·Span</text>' +
  '<text x="150" y="78" class="s2 r">공법 선정</text>' +
  '<text x="150" y="114" class="s2">Sample 시공</text>');
var gQty = S('<line x1="30" y1="10" x2="30" y2="130" class="ln"/><line x1="30" y1="130" x2="280" y2="130" class="ln"/>' +
  '<rect x="50" y="105" width="40" height="25" class="bx3"/><rect x="130" y="80" width="40" height="50" class="bx3"/><rect x="210" y="34" width="40" height="96" class="bx3"/>' +
  '<text x="70" y="98" text-anchor="middle" class="s2 r">10~15㎡</text>' +
  '<text x="150" y="73" text-anchor="middle" class="s2 r">20~30㎡</text>' +
  '<text x="230" y="27" text-anchor="middle" class="s2 r">40~60㎡</text>' +
  '<text x="70" y="146" text-anchor="middle" class="s2">목재</text>' +
  '<text x="150" y="146" text-anchor="middle" class="s2">AL·System</text>' +
  '<text x="230" y="146" text-anchor="middle" class="s2">Deck</text>' +
  '<text x="38" y="20" class="s2">1인 1일</text>');
var gSel = S('<circle cx="150" cy="75" r="28" class="ln"/>' +
  '<rect x="10" y="10" width="84" height="26" class="bx"/><rect x="206" y="10" width="84" height="26" class="bx"/>' +
  '<rect x="10" y="112" width="84" height="26" class="bx"/><rect x="108" y="118" width="84" height="26" class="bx"/><rect x="206" y="112" width="84" height="26" class="bx"/>' +
  '<line x1="94" y1="30" x2="127" y2="60" class="ln2"/><line x1="206" y1="30" x2="173" y2="60" class="ln2"/>' +
  '<line x1="94" y1="118" x2="127" y2="90" class="ln2"/><line x1="150" y1="103" x2="150" y2="118" class="ln2"/><line x1="206" y1="118" x2="173" y2="90" class="ln2"/>' +
  '<text x="150" y="80" text-anchor="middle" class="s2 r">선정</text>' +
  '<text x="52" y="28" text-anchor="middle" class="s2">구조·하중</text>' +
  '<text x="248" y="28" text-anchor="middle" class="s2">시공·작업성</text>' +
  '<text x="52" y="130" text-anchor="middle" class="s2">경제성</text>' +
  '<text x="150" y="136" text-anchor="middle" class="s2">안전·품질</text>' +
  '<text x="248" y="130" text-anchor="middle" class="s2">공정관리</text>');

window.MO['st3'] = { title: '스터디 우수답안 · 거푸집·데크', items: [
// ───────── 1301 거푸집 설치시 안전성 검토 ─────────
{ no: 1301, topic: '거푸집 안전성 검토', ss: 24,
  q: '최근 건설현장의 고층화, 대형화 됨에 따라 거푸집의 안전성 검토가 중요시 되고 있다. 거푸집 설치시 안전성 검토에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 안전성 검토 절차(인허가·구조계산) → 안전성 검토(하중계산·응력계산) → 결론)',
  tip: '절차(인허가 + 구조계산 하중→응력→단면)와 하중 5종 수치(5.0kN/㎡·2%·1.5kN/m·W·H)를 그림·공식으로',
  key: ['연직하중 5.0kN/㎡ 이상', '24kN/㎥ + 0.4kN/㎡', '작업하중 2.5kN/㎡', '수평 2%·1.5kN/m', '측압 p = W·H', 'Concrete Head', '처짐 5wL⁴/384EI', '휨 wL²/8 · 전단 wL/2'],
  wwh: ['고층·대형 거푸집 안전성 검토', '측압·하중 과다 붕괴 예방', '하중→응력→단면·간격 계산'],
  flow: ['하중계산', '응력계산', '단면·간격 결정', '설계안전성검토', '안전관리계획서', '시공상세도'],
  figT: '거푸집 작용하중 5종', svg: '<svg viewBox="0 0 480 280"><line x1="20" y1="240" x2="460" y2="240" class="ln"/><rect x="110" y="80" width="230" height="16" class="conc"/><rect x="340" y="80" width="14" height="160" class="bx2"/><polygon points="356,100 356,240 410,240" class="bx3"/><line x1="160" y1="35" x2="160" y2="75" class="ar"/><line x1="220" y1="35" x2="220" y2="75" class="ar"/><line x1="280" y1="35" x2="280" y2="75" class="ar"/><line x1="150" y1="96" x2="150" y2="240" class="ln"/><line x1="210" y1="96" x2="210" y2="240" class="ln"/><line x1="270" y1="96" x2="270" y2="240" class="ln"/><line x1="40" y1="150" x2="140" y2="150" class="ar"/><text x="150" y="26" class="r">연직 ≥ 5.0kN/㎡</text><text x="20" y="138" class="b">수평 2%</text><text x="20" y="174" class="s2">1.5kN/m</text><text x="362" y="92" class="b">측압 p = W·H</text><text x="190" y="262" class="b">동바리</text><text x="20" y="262" class="s2">풍하중·편심하중</text><text x="125" y="50" class="n">①</text><text x="420" y="200" class="n">②</text><text x="118" y="192" class="n">③</text></svg>',
  read: '①콘크리트·거푸집·작업하중(연직) → ②타설높이에 비례한 측압 → ③동바리 수평하중 → 응력·단면 검토',
  code: '절차 하·응·단 / 하중 연·수·측·풍·특',
  ov: ['① 고층·대형화로 장스팬·높은 층고·Transfer Girder·고강도 콘크리트 증가 → 측압 과다 붕괴사고',
       '② 하중계산·응력계산·단면배치·간격계산으로 붕괴요인을 사전 검토 필요'],
  tree: { h: '안전성 검토 절차 (구조계산)', cols: [
      { h: '하중 계산', k: ['연직하중', '수평하중·측압', '풍·특수하중'] },
      { h: '응력 계산', k: ['전단강도', '휨응력', '최대처짐'] },
      { h: '단면·간격', k: ['멍에 규격·간격', '동바리 규격·간격', '폼타이 간격'] }],
    to: '하중 → 응력 → 단면·간격 순으로 구조계산' },
  blocks: [
    { h: '안전성 검토 절차', subs: [
      { t: '인허가 절차',
        steps: ['계획: 기본안전보건대장', '설계: 설계안전성검토', '착공 전: 안전관리계획서', '공사 전: 시공상세도 작성'] },
      { t: '구조계산 절차',
        box: [ { h: '하중계산', k: ['연직·수평', '풍·특수하중'] }, { h: '응력계산', k: ['전단·휨', '처짐'] }, { h: '단면·간격', k: ['멍에·장선', '동바리·폼타이'] } ],
        to: '구조계산 결과 → 조립도·시공상세도 반영' }
    ] },
    { h: '안전성 검토 ① 하중계산', subs: [
      { t: '연직하중', fig: aV,
        pts: ['고정: 24kN/㎥ × t + 거푸집 0.4kN/㎡', '작업하중 2.5kN/㎡', '최소 5.0kN/㎡ 이상'] },
      { t: '수평하중·풍하중',
        box: [ { h: '동바리', k: ['고정하중의 2%', '1.5kN/m 중 큰 값'] }, { h: '거푸집 측면', k: ['풍압 0.5kN/㎡ 이상'] } ],
        to: '풍하중: 재현기간 1년 이하 중요도계수 0.6' },
      { t: '측압 (콘크리트 헤드)', fig: aP,
        pts: ['p = W·H (W: 굳지 않은 콘크리트 중량)', 'Head: 벽 0.5m, 기둥 1.0m', '최대측압: 벽 1.0, 기둥 2.5t/㎡'] }
    ] },
    { h: '안전성 검토 ② 응력계산', subs: [
      { t: '처짐 검토', fig: aD,
        pts: ['단순보 등분포하중 w', 'δmax = 5wL⁴/384EI (E·I)'] },
      { t: '휨·전단 검토', fig: aM,
        pts: ['휨모멘트 Mmax = wL²/8', '전단 Vmax = wL/2'] },
      { t: '단면배치·간격계산',
        box: [ { h: '거푸집널·장선', k: ['규격·간격'] }, { h: '멍에·동바리', k: ['규격·간격'] } ],
        to: '특수하중: 비대칭 편심하중·진동 고려' }
    ] }
  ],
  end: '사전 안전성 검토로 적정 부재·두께·간격을 시공관리하여 측압·부재 오시공에 의한 붕괴 방지'
},
// ───────── 1302 안전성 검토 절차·붕괴원인·방지대책 ─────────
{ no: 1302, topic: '거푸집 안전성 검토', ss: 28,
  q: '최근 건설현장이 고층화·대형화 됨에 따라 거푸집 안전성 검토가 중요시 되고있다. 거푸집 설치시 안전성검토 절차, 거푸집 붕괴원인 및 방지대책을 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 안전성 검토 절차(인허가·구조계산·하중·응력) → 붕괴원인(거푸집·동바리·타설) → 방지대책 10가지 → 결론)',
  tip: '대제목 3개(검토 절차 / 붕괴원인 / 방지대책)를 문구 순서대로. 대책은 존치·분할타설·전이층·Deck·Gang·ACS 공법별로',
  key: ['DFS 설계안전성검토', '높이 5m 이상', '하중→응력→단면', '존치기간', '분할타설(측압 저감)', '설계변경 관리', '전이층 하부 3개층 동바리', 'Deck 걸침 50·30mm', 'ACS 10MPa 인양'],
  wwh: ['안전성 검토 절차·붕괴 대책', '고층·대형 거푸집 붕괴 예방', '절차 준수·공법별 대책'],
  flow: ['설계안전성검토', '안전관리계획서', '시공상세도', '하중·응력·단면 계산', '분할타설·감시'],
  figT: '거푸집 붕괴원인 (거푸집·동바리·타설)', svg: '<svg viewBox="0 0 480 280"><line x1="20" y1="240" x2="460" y2="240" class="ln"/><rect x="60" y="70" width="14" height="170" class="bx2"/><polygon points="76,90 76,240 126,240" class="bx3"/><rect x="74" y="70" width="330" height="16" class="conc"/><rect x="230" y="20" width="40" height="26" class="bx"/><line x1="250" y1="46" x2="250" y2="66" class="ar"/><line x1="170" y1="86" x2="170" y2="240" class="ln"/><path d="M240,86 Q262,163 240,240" class="rd"/><path d="M320,86 L295,240" class="rd"/><line x1="380" y1="86" x2="380" y2="240" class="ln"/><line x1="170" y1="165" x2="380" y2="165" class="ln2 dash"/><text x="282" y="38" class="r">집중타설·다짐과다</text><text x="20" y="262" class="b">측압 과다</text><text x="258" y="135" class="b">좌굴</text><text x="322" y="205" class="b">전도</text><text x="170" y="262" class="s2">수평연결재·가새 누락</text><text x="205" y="40" class="n">①</text><text x="132" y="228" class="n">②</text><text x="212" y="120" class="n">③</text></svg>',
  read: '①집중타설·다짐과다로 하중 집중 → ②측압 과다로 거푸집 변형 → ③동바리 좌굴·전도 → 붕괴',
  code: '절차 DFS·안·시 / 원인 거·동·타 / 대책 존·설·분·전·공',
  ov: ['① 고층·대형 건축물의 높은 층고·장스팬·부재 대형화로 거푸집 안전성 검토가 중요',
       '② 가설 핀접합 구조의 현장조립은 붕괴위험 → 사전 검토 후 시공에 반영'],
  tree: { h: '거푸집 붕괴원인', cols: [
      { h: '거푸집', k: ['구조계산 미비', '수직·수평 불량', '손상·연결재 불량'] },
      { h: '동바리', k: ['수직·수평 불량', '사용높이 기준', '수평연결재·가새'] },
      { h: '타설', k: ['집중타설', '다짐과다', '작업하중'] }],
    to: '거푸집·동바리·타설 관리 미흡 → 붕괴' },
  blocks: [
    { h: '안전성 검토 절차', subs: [
      { t: '인허가 검토 절차',
        box: [ { h: 'DFS 대상', k: ['작업발판 일체형 거푸집', '높이 5m 이상 거푸집·동바리'] }, { h: '절차', k: ['설계안전성검토(DFS)', '안전관리계획서(필요시 개정)', '시공상세도'] } ],
        to: 'DFS → 안전관리계획서 → 시공상세도' },
      { t: '구조계산 절차',
        steps: ['하중계산: 동바리 작용하중', '응력계산: 부재 발생응력', '단면·간격: 안전한 배치간격'] },
      { t: '하중·응력 기준', fig: bL,
        pts: ['고정 24kN/㎥ + 거푸집 0.4kN/㎡', '작업 2.5kN/㎡ · 측압 p = W·H', '수평: 측면 0.5kN/㎡, 동바리 2%'] }
    ] },
    { h: '거푸집 붕괴원인', subs: [
      { t: '거푸집·동바리·타설',
        box: [ { h: '거푸집', k: ['구조계산 미비', '손상·연결재 불량'] }, { h: '동바리', k: ['수직·수평 불량', '수평연결재·가새'] }, { h: '타설', k: ['집중타설', '다짐과다'] } ],
        to: '원인 복합 → 동바리 좌굴·전도 → 붕괴' }
    ] },
    { h: '방지대책 ① 계획·관리', subs: [
      { t: '존치기간 준수',
        box: [ { h: '시험 無 (20℃↑)', k: ['조강 2일·보통 4일', '혼합 5일'] }, { h: '시험 有', k: ['측면 5MPa 이상', '밑면 단층 2/3 fck', '다층 fck, 최소 14MPa'] } ],
        to: '조기 해체에 의한 붕괴 방지' },
      { t: '설계변경·감시자',
        box: [ { h: '설계변경', k: ['구조변경 시 사전검토', '구조계산 실시·승인'] }, { h: '타설 중', k: ['하부 동바리 감시자', '이상 시 타설 중지'] } ],
        to: '임의 구조변경 시공 금지 (Slab 변경 붕괴 사례)' }
    ] },
    { h: '방지대책 ② 시공·공법별', subs: [
      { t: '분할타설 실시', fig: bS,
        pts: ['층고 높음·단면 큼·고유동 콘크리트', '분할타설로 측압 저감'] },
      { t: '전이층·취약부 보강', fig: bT,
        pts: ['전이층: System 동바리·Jack Support', '취약부: 높고 큰 기둥·경사부·모서리', '콘크리트 분할타설'] },
      { t: '공법별 유의사항',
        box: [ { h: 'Deck', k: ['걸침 골 50·폭 30mm', '폭방향 돌림타설'] }, { h: 'Gang Form', k: ['앵커·볼트 체결 확인', '인양 전 강도 확인'] }, { h: 'ACS', k: ['10MPa 이상 인양', '유압장치 주기 점검'] } ],
        to: '지하 합벽: 구조계산·앙카 길이·자재 적정성' }
    ] }
  ],
  end: '거푸집 설치 전 안전성 검토로 원인을 파악하고 시공 시 공법별 대책을 수립하여 붕괴사고 방지'
},
// ───────── 1303 존치기간·해체 시·동바리 재설치 ─────────
{ no: 1303, topic: '거푸집 존치·해체', ss: 27,
  q: '콘크리트공사의 거푸집 존치기간, 거푸집 해체 시 준수사항과 동바리 재설치 시 준수사항에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 존치기간(시험 有·無) → 해체 시 준수사항(전·중·후) → 동바리 재설치 준수사항 → 결론)',
  tip: '대제목 3개: 존치기간(시험 有·無 표) / 해체 시(전·중·후) / 동바리 재설치. 수치표와 해체순서가 채점 포인트',
  key: ['측면 5MPa 이상', '단층 fcu ≥ 2/3 fck', '다층 fcu ≥ fck', '최소 14MPa', '조강 2일·보통 4일·혼합 5일', '수직 → 수평 부재', '중앙 → 단부', '설계+시공하중 ≤ 허용하중', 'Filler 처리'],
  wwh: ['거푸집 탈형·동바리 재설치', '균열·처짐·붕괴 방지', '존치기간·해체순서·재설치 기준'],
  flow: ['압축강도 확인', '책임기술자 승인', '수직부재 해체', '수평부재 해체', '동바리 재설치'],
  figT: '해체 순서와 동바리 재설치', svg: '<svg viewBox="0 0 480 280"><rect x="40" y="40" width="400" height="14" class="conc"/><rect x="40" y="140" width="400" height="14" class="conc"/><rect x="40" y="54" width="16" height="191" class="conc"/><rect x="424" y="54" width="16" height="191" class="conc"/><line x1="20" y1="245" x2="460" y2="245" class="ln"/><line x1="140" y1="54" x2="140" y2="140" class="ln"/><line x1="240" y1="54" x2="240" y2="140" class="ln"/><line x1="340" y1="54" x2="340" y2="140" class="ln"/><line x1="240" y1="154" x2="240" y2="245" class="bl"/><line x1="220" y1="200" x2="120" y2="200" class="ar"/><line x1="260" y1="200" x2="360" y2="200" class="ar"/><text x="60" y="32" class="b">타설층</text><text x="250" y="232" class="bl">재설치 동바리</text><text x="250" y="125" class="s2">동일 위치</text><text x="130" y="190" class="s2">중앙 → 단부</text><text x="60" y="268" class="s2">수직 → 수평 부재</text><text x="60" y="80" class="n">①</text><text x="180" y="232" class="n">②</text><text x="255" y="80" class="n">③</text></svg>',
  read: '①기둥·벽 측면(수직부재) 먼저 → ②슬래브 중앙에서 단부로 해체 → ③재설치 동바리는 상·하층 동일 위치',
  code: '존(시험 有·無) · 해(전·중·후) · 재(불허·하중·동일·순차·Filler)',
  ov: ['① 굳지 않은 콘크리트를 지지하는 거푸집·동바리의 존치기간·해체기준 미준수 → 균열·처짐·붕괴',
       '② 강도 확인 후 탈형시기 결정, 해체순서 준수, 동바리 재설치 기준 확립'],
  tree: { h: '거푸집 존치기간', cols: [
      { h: '시험 有 (측면)', k: ['5MPa 이상'] },
      { h: '시험 有 (밑면)', k: ['단층 2/3 fck', '다층 fck 이상', '최소 14MPa'] },
      { h: '시험 無 (측면)', k: ['20℃↑ 2·4·5일', '10℃↑ 3·6·8일'] }],
    to: '강도 확인 후 책임기술자 승인 → 해체' },
  blocks: [
    { h: '거푸집 존치기간', subs: [
      { t: '압축강도 시험할 경우', fig: cA,
        pts: ['기초·기둥·벽·보 측면: 5MPa 이상', '밑면: 단층 2/3 fck, 다층 fck 이상', '최소 14MPa 이상'] },
      { t: '시험하지 않을 경우', fig: cB,
        pts: ['기초·보·기둥·벽 측면에 적용', '평균기온·시멘트 종류별 기준'] }
    ] },
    { h: '거푸집 해체 시 준수사항', subs: [
      { t: '해체 전',
        box: [ { h: '강도 확인', k: ['현장 동일조건 공시체', '책임기술자 승인'] }, { h: '작업구역', k: ['출입통제·위험표지판', '낙하물 방지망'] } ],
        to: '해체 전 강도·작업구역 안전 확인' },
      { t: '해체 순서 준수', fig: cC,
        pts: ['수직부재(측면) → 수평부재(밑면)', '위 → 아래, 슬래브 중앙 → 단부'] },
      { t: '구조물 손상 방지',
        box: [ { h: '전용공구', k: ['과도한 변형·충격 금지'] }, { h: '충격하중 방지', k: ['해체자재 분산 적치'] } ],
        to: '조기 해체 시 온도 보양, 박리제로 자재 변형 저감' },
      { t: '해체 후',
        box: [ { h: '결함부 보수', k: ['Cold Joint·곰보·균열'] }, { h: '자재 정리', k: ['폼·타이 재사용 정리'] } ],
        to: '결함부 보수와 자재 재사용 정리' }
    ] },
    { h: '동바리 재설치 시 준수사항', subs: [
      { t: '재설치 원칙',
        steps: ['원칙적으로 재설치 불허', '책임기술자 승인 후 실시', '설계하중+시공하중 ≤ 허용하중'] },
      { t: '재설치 방법', fig: cD,
        pts: ['각 층 동일 위치 → 지지력 연속성', '신속히, 한 부분씩 순차 진행', '라멘조 큰 보(Girder) 재설치 금지'] },
      { t: 'Filler 처리', fig: cE,
        pts: ['동바리 재설치를 사전에 방지', 'Filler 부분 존치 → 하부 동바리 유지'] }
    ] }
  ],
  end: '거푸집 탈형시기와 동바리 재설치는 공기 단축보다 구조물 안전성과 품질을 최우선으로 결정'
},
// ───────── 1304 제치장 콘크리트 ─────────
{ no: 1304, topic: '제치장 콘크리트', ss: 41,
  q: '제치장 콘크리트(Exposed Concrete)의 거푸집설치, 철근배근 및 콘크리트 타설 시 유의사항에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 일반사항(개요·시공계획 Flow) → 거푸집 설치 → 철근 배근 → 콘크리트 타설 → 결론)',
  tip: '대제목 3개(거푸집설치 / 철근배근 / 타설)를 문구 순서대로. 시공계획 Flow(Shop Dwg→Mock-up) + 배합·시간 수치',
  key: ['Shop Drawing (점·선·면)', 'Mock-up Test', '합판 나누기', 'Form Tie·Cone Packing Tape', '개구부 사보강근', '스테인리스 결속선', 'Gmax 20mm·24MPa', 'Slump 150~210mm', '타설높이 1.5m'],
  wwh: ['노출 마감면 콘크리트', '색채균일·충전성·내구성', '계획→거푸집→철근→타설 관리'],
  flow: ['Shop Dwg', 'Mock-up Test', '거푸집 설치', '철근 배근', '타설·양생', '해체·보강'],
  figT: '제치장 거푸집 Form Tie·Cone 상세', svg: '<svg viewBox="0 0 480 280"><rect x="164" y="30" width="152" height="220" class="conc"/><rect x="150" y="30" width="14" height="220" class="bx2"/><rect x="316" y="30" width="14" height="220" class="bx2"/><rect x="120" y="125" width="28" height="30" class="bx"/><rect x="332" y="125" width="28" height="30" class="bx"/><line x1="90" y1="140" x2="390" y2="140" class="ln"/><polygon points="164,128 164,152 200,146 200,134" class="bx3"/><polygon points="316,128 316,152 280,146 280,134" class="bx3"/><line x1="166" y1="124" x2="166" y2="156" class="rd"/><line x1="314" y1="124" x2="314" y2="156" class="rd"/><line x1="150" y1="90" x2="164" y2="90" class="rd"/><line x1="114" y1="108" x2="162" y2="126" class="ld"/><line x1="122" y1="56" x2="150" y2="56" class="ld"/><line x1="338" y1="56" x2="324" y2="90" class="ld"/><text x="395" y="145">Form Tie</text><text x="180" y="118" class="b">Cone</text><text x="10" y="112" class="r">Packing Tape</text><text x="60" y="60">코팅합판</text><text x="340" y="60" class="s2">조인트 Film</text><text x="100" y="272" class="b">시멘트 페이스트 누출 방지</text><text x="20" y="92" class="n">①</text><text x="222" y="120" class="n">②</text><text x="420" y="60" class="n">③</text></svg>',
  read: '①Form Tie·Cone 사이 Packing Tape → ②Cone으로 Tie 구멍 정리 → ③합판 조인트 Film 부착 → 페이스트 누출 방지',
  code: '계획(Shop·Mock) → 거(나누기·누출·3겹) 철(사보강·트레미·녹물) 타(배합·연속·다짐·오염)',
  ov: ['① 제치장 콘크리트는 탈형 후 별도 마감 없이 콘크리트면을 마감면으로 사용',
       '② 색채 균일성·내균열성·충전성·내구성 확보를 위해 시공단계별 유의사항 준수'],
  tree: { h: '제치장 콘크리트 시공계획', cols: [
      { h: '시공 계획', k: ['Shop Drawing', 'Mock-up Test'] },
      { h: '시공 단계', k: ['거푸집 설치', '철근 배근', '타설·양생'] },
      { h: '시공 후', k: ['해체·보강', '표면코팅·보수'] }],
    to: '단계별 시공계획 수립 → 요구성능 확보' },
  blocks: [
    { h: '거푸집 설치 시 유의사항', subs: [
      { t: '합판 나누기 기준', fig: dA,
        pts: ['수평: 중앙 → 단부, 수직: 바닥 → 위', 'Shop Dwg 검토, 개구부 위치 고려'] },
      { t: '페이스트 누출 방지',
        box: [ { h: 'Form Tie·Cone', k: ['사이에 Packing Tape'] }, { h: '합판 조인트', k: ['Film 부착'] } ],
        to: 'Cement Paste 누출 방지' },
      { t: '거푸집널 3겹 제작',
        steps: ['일반합판', '실링퍼티 (조인트 면처리)', '코팅합판 → 표면 미관 극대화'] }
    ] },
    { h: '철근 배근 시 유의사항', subs: [
      { t: '균열예상부 보강', fig: dB,
        pts: ['개구부 주변 사인장 균열 방지', '사보강근 배근하여 보강'] },
      { t: '트레미관 고려 배근', fig: dC,
        pts: ['트레미관 설치 고려 피복두께 준수', '설치 불가 시 헛기둥 설치'] },
      { t: '녹물 유출 방지',
        box: [ { h: '결속선', k: ['스테인리스'] }, { h: '결속 방향', k: ['내부 방향 시공'] } ],
        to: '철근 녹물에 의한 노출면 오염 방지' }
    ] },
    { h: '콘크리트 타설 시 유의사항', subs: [
      { t: '재료·배합기준',
        box: [ { h: '재료', k: ['동일 회사 시멘트', '동일 산지 골재'] }, { h: '배합', k: ['Gmax 20mm·24MPa↑', 'W/B 50% 이하', 'Slump 150~210mm'] } ],
        to: '고성능 감수제 사용, 표면 색상 균일' },
      { t: '연속타설 (Cold Joint)', fig: dD,
        pts: ['비빔~타설: 25℃↑ 90분, 미만 120분', '이어치기: 25℃ 초과 120분, 이하 150분', '고온·주변여건 파악, 레미콘 수급'] },
      { t: '타설·다짐기준', fig: dE,
        pts: ['기둥·벽체 트레미관 이용', '고주파 진동기 다짐', '타설높이 1.5m 이내 → 재료분리 방지'] },
      { t: '최상층 오염 방지',
        box: [ { h: '보양', k: ['PE 필름'] }, { h: '세척', k: ['고압살수기'] } ],
        to: '최상부층 벽체 오염 방지' }
    ] }
  ],
  end: '거푸집(나누기·누출방지)·철근(보강·녹물)·타설(배합·연속·다짐) 단계별 관리로 제치장 품질 확보'
},
// ───────── 1305 데크플레이트 종류·시공 유의사항 ─────────
{ no: 1305, topic: '데크플레이트', ss: 53,
  q: '데크플레이트(Deck plate)의 종류 및 시공시 유의사항에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 종류 및 특징(골형·평형·합성·트러스형) → 시공 유의사항(준비·반입 / 설치·접합 / 타설 / 안전·품질) → 결론)',
  tip: '종류 4가지 단면도 + 시공 유의사항을 준비·설치·타설·안전 단계별로. 걸침 50·30mm, 가용접 600mm 수치',
  key: ['골형·평형·합성·트러스형', '걸침 골방향 50·폭방향 30mm', '2점 걸기 양중', '풍속 10m/s 인양 금지', '받침재 6mm 이상', '가용접 600mm 간격', '분산·돌림타설', '개구부 보강근', 'End Closure'],
  wwh: ['Slab 거푸집 겸 구조재', '공기단축·품질 균일', '걸침·고정·분산타설 관리'],
  flow: ['시공상세도', '양중(2점 걸기)', '설치·가용접', '용접 검사', '분산타설', '안전·방청'],
  figT: '데크플레이트 걸침·고정 상세', svg: '<svg viewBox="0 0 480 280"><rect x="30" y="80" width="420" height="50" class="conc"/><line x1="30" y1="95" x2="450" y2="95" class="ln2 dash"/><polyline points="30,150 60,150 70,130 100,130 110,150 140,150 150,130 180,130 190,150 228,150" class="ln"/><polyline points="252,150 290,150 300,130 330,130 340,150 370,150 380,130 410,130 420,150 450,150" class="ln"/><rect x="180" y="150" width="120" height="8" class="bx2"/><rect x="236" y="158" width="8" height="80" class="bx2"/><rect x="180" y="238" width="120" height="8" class="bx2"/><line x1="240" y1="150" x2="240" y2="100" class="ln"/><line x1="232" y1="100" x2="248" y2="100" class="ln"/><line x1="228" y1="130" x2="228" y2="150" class="rd"/><line x1="252" y1="130" x2="252" y2="150" class="rd"/><line x1="258" y1="62" x2="242" y2="100" class="ld"/><line x1="335" y1="192" x2="256" y2="146" class="ld"/><line x1="205" y1="256" x2="212" y2="152" class="ld"/><text x="100" y="272" class="r">골방향 걸침 50mm 이상</text><text x="260" y="60">Stud Bolt</text><text x="40" y="60">Wire Mesh</text><text x="340" y="205">End Closure</text><text x="110" y="225">H형강 보</text><text x="360" y="174" class="b">Deck Plate</text><text x="186" y="200" class="n">①</text><text x="345" y="62" class="n">②</text><text x="445" y="232" class="n">③</text></svg>',
  read: '①보 위 걸침길이 50mm 확보 → ②Stud Bolt로 보와 일체화 → ③End Closure로 콘크리트 누출 방지',
  code: '종류 골·평·합·트 / 준비(상세·양중·받침) 설치(가용접·용접·걸침) 타설(분산·진동·동바리·개구부)',
  ov: ['① Deck Plate는 Slab 거푸집과 구조재를 겸하는 공업화 공법 → 시공성·경제성 향상',
       '② 구조검토 미비·걸침 부족·집중타설 시 처짐·붕괴 → 단계별 품질관리 중요'],
  tree: { h: 'Deck Plate 종류', cols: [
      { h: '골형', k: ['골 리브 단면', '거푸집 겸용·탈형 無'] },
      { h: '평형·합성', k: ['평형: 거푸집 역할', '합성: Stud 병용'] },
      { h: '트러스형', k: ['데크+철근트러스', '장스팬·동바리 최소'] }],
    to: '기타: 단열 Deck, 탈형 Deck' },
  blocks: [
    { h: 'Deck Plate의 종류 및 특징', subs: [
      { t: '골형·평형', fig: eA,
        pts: ['골형: 거푸집 겸용, 동바리 생략·최소화', '평형: 거푸집 역할, 소규모·임시'] },
      { t: '합성·트러스형', fig: eB,
        pts: ['합성: Shear Connector 보강, 중·대형', '트러스형: 장스팬, 공장제작 품질 우수'] }
    ] },
    { h: '시공 시 유의사항 ① 준비·반입', subs: [
      { t: '시공상세도 작성',
        box: [ { h: '걸침길이', k: ['골방향 50mm', '폭방향 30mm'] }, { h: 'Support 위치', k: ['간격·위치·수량'] } ],
        to: '명확한 상세도로 혼란 방지·안전 확보' },
      { t: '양중 시 2점 걸기', fig: eC,
        pts: ['변형 쉬움 → 2점 걸기로 변형 최소화', '풍속 10m/s 이상 시 인양 금지'] },
      { t: '설치부위 사전준비',
        steps: ['강재·보 청소 → 수분 제거', 'Deck 받침재 장착 확인', '받침재 판두께 6mm 이상', '보 상부 설치부 먹매김'] }
    ] },
    { h: '시공 시 유의사항 ② 설치·접합', subs: [
      { t: '가용접·용접품질',
        steps: ['판재 설치와 동시 가용접', '600mm 간격 이내 고정', '용접공 숙련도·외관·비파괴 검사', '걸침길이 50mm 이상 확인'] }
    ] },
    { h: '시공 시 유의사항 ③ 타설·안전', subs: [
      { t: '분산·돌림타설', fig: eD,
        pts: ['자중 분산 → 집중하중 방지', '낙하고 1.5m 이하'] },
      { t: '진동다짐·동바리',
        box: [ { h: '다짐', k: ['Deck 직접 접촉 금지'] }, { h: '동바리', k: ['Span 큰 구간 중앙 설치', '3.5m 초과 시 2m마다 수평연결재'] } ],
        to: '구조검토 의뢰 및 결과 반영' },
      { t: '개구부·설비 간섭', fig: eE,
        pts: ['개구부 위치 사전 검토', '보강근·보강 플레이트 설치'] },
      { t: '안전·품질관리',
        box: [ { h: '안전', k: ['단부 안전난간'] }, { h: '부식 방지', k: ['용접·도장 손상부 보수'] } ],
        to: '작업 중 낙하·전도 방지, 부식 방지' }
    ] }
  ],
  end: 'Deck Plate는 공기단축·품질균일성에 유리한 공법으로 구조검토와 시공관리로 안전성·경제성 확보'
},
// ───────── 1306 거푸집 시공계획·공법선정 ─────────
{ no: 1306, topic: '거푸집 시공계획·공법선정', ss: 22,
  q: '거푸집의 시공계획 및 공법선정에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요·부위별 거푸집 선정 그림 → 시공계획(수립절차·세부 고려사항) → 공법선정(분류·선정 고려사항) → 결론)',
  tip: '부위별(고층·기준층·저층·지하층) 거푸집 단면도 + 수립절차 4단계 + 분류(재료·전용·특수 System) + 선정 고려사항 5요소',
  key: ['부위별 거푸집 선정', 'Rail Climbing (ACS·RCS)', 'Slip Form', 'AL Form', 'Table Form·Deck Plate', 'Tie-less Form', '수립절차 4단계', '1인 1일 작업량', '선정 고려사항 5요소'],
  wwh: ['부위별 최적 거푸집 계획·선정', '구체 품질·안전·공기·원가 좌우', '수립절차 → 분류 → 선정 고려사항'],
  flow: ['도면·마감 검토', '시공조건 파악', '공법 선정', '제작도면 작성', 'Sample 시공', '본 시공'],
  figT: '부위별 거푸집 선정 (고층·기준층·지하층)', svg: '<svg viewBox="0 0 480 280"><line x1="20" y1="200" x2="460" y2="200" class="ln"/><rect x="190" y="30" width="100" height="170" class="bx"/><rect x="226" y="22" width="28" height="178" class="ln2 dash"/><line x1="190" y1="70" x2="290" y2="70" class="ln2"/><line x1="190" y1="110" x2="290" y2="110" class="ln2"/><rect x="130" y="150" width="220" height="50" class="bx"/><rect x="130" y="200" width="220" height="50" class="conc"/><line x1="138" y1="45" x2="188" y2="50" class="ld"/><line x1="100" y1="100" x2="188" y2="100" class="ld"/><line x1="128" y1="230" x2="140" y2="226" class="ld"/><text x="20" y="50" class="bl">Rail Climbing</text><text x="20" y="105" class="bl">AL Form</text><text x="20" y="235" class="bl">Tie-less Form</text><text x="300" y="55" class="b">고층: 풍하중</text><text x="300" y="130" class="b">기준층: 반복</text><text x="360" y="235" class="b">지하: 측압</text><text x="300" y="30" class="n">①</text><text x="300" y="100" class="n">②</text><text x="360" y="268" class="n">③</text></svg>',
  read: '①고층부 풍하중·전용성 → Rail Climbing → ②기준층 동일 평면 반복 → AL Form 전용 → ③지하층 측압·높은 층고 → Tie-less Form',
  code: '절차 도·시·제·본 / 선정 구·시·경·안·공',
  ov: ['① 거푸집 공사는 구조체 품질·안전을 좌우 → 체계적 시공계획과 공법선정이 핵심',
       '② 구조특성·시공성·경제성·안전을 종합 검토하여 최적의 거푸집 System 적용'],
  tree: { h: '부위별 거푸집 선정', cols: [
      { h: '고층·기준층', k: ['Rail Climbing', 'AL Form 전용', '풍하중 영향'] },
      { h: '저층', k: ['다양한 용도', '가변성 요구', '특수제작 Form'] },
      { h: '지하층', k: ['측압·높은 층고', 'Tie-less Form', '안전성 고려'] }],
    to: '부위 특성별 최적 거푸집 System 조합' },
  blocks: [
    { h: '부위별 거푸집 선정 및 역할', subs: [
      { t: '부위별 거푸집 선정',
        box: [ { h: '외벽·코어', k: ['Rail Climbing', 'Slip Form'] }, { h: '내벽', k: ['AL Form'] }, { h: '바닥', k: ['AL·Table Form', 'Deck Plate'] } ],
        to: '지하 합벽: Tie-less Form' },
      { t: '거푸집의 역할',
        box: [ { h: '구조적 역할', k: ['형상·치수 유지', '측압·하중 안전', '콘크리트 강도 확보'] }, { h: '마감 바탕 역할', k: ['수직·수평도 확보', '탈형면 품질', '개구부 정밀도'] } ],
        to: '구조체 품질·마감 정밀도 동시 확보' }
    ] },
    { h: '거푸집의 시공계획', subs: [
      { t: '시공계획 수립절차', fig: gProc,
        pts: ['형상·동선·층고·Span·마감 특징 파악', '시공조건 파악 → 공법 선정', '제작도면 → Sample 시공 → 본 시공'] },
      { t: '1인 1일 작업량', fig: gQty,
        pts: ['목재 10~15㎡, AL·System 20~30㎡', 'Deck Plate 40~60㎡', '작업량 기준 인력·공정 산정'] },
      { t: '세부 고려사항',
        steps: ['타 공사와의 간섭사항 확인', '자재 반입·양중 장비 검토', '타설·양생 → 진동·적재하중 검토', '마감 선검토, 공정·품질·원가·안전'] }
    ] },
    { h: '거푸집 공사 공법선정', subs: [
      { t: '재료·전용 System',
        box: [ { h: '재료', k: ['목재·철강재·AL', 'Plastic·종이·EPS'] }, { h: '벽', k: ['Gang·Climbing', 'Slip Form'] }, { h: '바닥·일체', k: ['Table·Deck·Waffle', 'Tunnel·Traveling'] } ],
        to: '합벽: Tie-less Form' },
      { t: '특수 System',
        box: [ { h: 'Drop·비탈형', k: ['AL Form·Sky Deck', 'PC·EPS·Rib Lath'] }, { h: '마감·노출', k: ['Textile Form', 'Stay-in-place'] }, { h: '무지주', k: ['Bow Beam', 'Pecco Beam'] } ],
        to: '공기·품질·안전 목표에 맞춰 System 선택' },
      { t: '공법 선정 고려사항', fig: gSel,
        pts: ['구조·하중 검토, 시공성·작업성', '경제성·자원관리, 안전·품질관리', '공정관리 종합 검토'] }
    ] }
  ],
  end: '거푸집 시공계획·공법선정은 구조특성·시공성·경제성·안전 종합 검토로 공기·품질 최적화'
}
] };
})();
