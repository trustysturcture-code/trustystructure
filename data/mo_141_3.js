// 141회 모의고사 3주차 최적 답안 — 형식: data/SCHEMA_WR.md (모의고사 최적 답안)
window.MO = window.MO || {};
(function () {
// ── 공용 작은 그림 (300x150) ──
var F = {};
F.pMech = '<svg viewBox="0 0 300 150">' +
  '<rect x="40" y="6" width="50" height="16" class="bx3"/>' +
  '<rect x="50" y="24" width="30" height="120" class="conc"/>' +
  '<line x1="100" y1="28" x2="100" y2="128" class="ar"/><line x1="122" y1="128" x2="122" y2="28" class="ar"/>' +
  '<line x1="44" y1="96" x2="86" y2="96" class="rd dash"/>' +
  '<text x="140" y="40" class="s2">압축파 → 선단</text>' +
  '<text x="140" y="120" class="s2 r">반사 인장파</text>' +
  '<text x="140" y="82" class="s2">허용응력 초과</text>' +
  '<text x="140" y="100" class="s2 r">→ 횡균열</text>' +
  '</svg>';
F.pType = '<svg viewBox="0 0 300 150">' +
  '<rect x="25" y="26" width="40" height="92" class="conc"/><path d="M30,26 L38,46 M45,26 L50,44 M58,26 L54,42" class="rd"/>' +
  '<rect x="130" y="26" width="40" height="92" class="conc"/><path d="M130,74 L140,68 L150,78 L160,68 L170,74" class="rd"/>' +
  '<rect x="235" y="26" width="40" height="92" class="conc"/><path d="M245,36 L247,108 M255,32 L253,100 M265,40 L266,110" class="rd"/>' +
  '<text x="45" y="140" text-anchor="middle" class="s2">두부 압괴</text>' +
  '<text x="150" y="140" text-anchor="middle" class="s2">중간부 횡균열</text>' +
  '<text x="255" y="140" text-anchor="middle" class="s2">종방향 균열</text>' +
  '<text x="150" y="16" text-anchor="middle" class="s2 r">파손 약 70% 두부</text>' +
  '</svg>';
F.pTrial = '<svg viewBox="0 0 300 150">' +
  '<rect x="18" y="40" width="134" height="20" class="bx"/>' +
  '<line x1="10" y1="76" x2="160" y2="76" class="ln"/>' +
  '<line x1="40" y1="60" x2="40" y2="126" class="ln2"/><line x1="85" y1="60" x2="85" y2="134" class="ln2"/><line x1="130" y1="60" x2="130" y2="122" class="ln2"/>' +
  '<text x="85" y="30" text-anchor="middle" class="s2">15m · 15m</text>' +
  '<text x="178" y="40" class="s2">1,500㎡ → 2본</text>' +
  '<text x="178" y="66" class="s2">3,000㎡ → 3본</text>' +
  '<text x="178" y="100" class="s2 r">최종관입량 기준</text>' +
  '<text x="10" y="146" class="s2">설계 동일 조건 · 연속 항타</text>' +
  '</svg>';
F.pVert = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="132" x2="290" y2="132" class="ln"/>' +
  '<rect x="60" y="22" width="24" height="110" class="conc"/><line x1="72" y1="10" x2="72" y2="142" class="ln2 dash"/>' +
  '<polygon points="140,132 164,132 184,22 160,22" class="bx2"/><line x1="152" y1="10" x2="152" y2="142" class="ln2 dash"/>' +
  '<text x="200" y="40" class="s2 r">경사 1/50 이내</text>' +
  '<text x="200" y="72" class="s2">Tilt 센서</text>' +
  '<text x="186" y="104" class="s2">위치 D/4·100mm</text>' +
  '<text x="10" y="18" class="s2">수직</text>' +
  '</svg>';
F.pHead = '<svg viewBox="0 0 300 150">' +
  '<rect x="110" y="6" width="80" height="26" class="bx3"/>' +
  '<path d="M100,60 L100,40 L200,40 L200,60" class="ln"/>' +
  '<rect x="106" y="44" width="88" height="10" class="bx2"/>' +
  '<rect x="125" y="58" width="50" height="88" class="conc"/>' +
  '<line x1="10" y1="120" x2="290" y2="120" class="ln"/>' +
  '<text x="200" y="24" class="s2">Hammer</text>' +
  '<text x="10" y="50" class="s2">Pile Cap</text>' +
  '<text x="210" y="56" class="s2">Cushion 2겹</text>' +
  '<text x="184" y="96" class="s2 r">1/2 압축 시 교체</text>' +
  '</svg>';
F.pEquip = '<svg viewBox="0 0 300 150">' +
  '<rect x="40" y="10" width="50" height="24" class="bx3"/>' +
  '<line x1="65" y1="38" x2="65" y2="80" class="ar"/>' +
  '<rect x="40" y="84" width="50" height="8" class="bx2"/>' +
  '<rect x="50" y="94" width="30" height="54" class="conc"/>' +
  '<text x="100" y="28" class="s2">Hammer W</text>' +
  '<text x="100" y="64" class="s2">낙하고 H</text>' +
  '<text x="180" y="64" class="r">F = W·H</text>' +
  '<text x="100" y="98" class="s2">Cushion 부족</text>' +
  '<text x="100" y="134" class="s2 r">두부 압괴</text>' +
  '</svg>';
F.pPile = '<svg viewBox="0 0 300 150">' +
  '<rect x="36" y="8" width="40" height="16" class="bx3"/>' +
  '<rect x="60" y="26" width="30" height="58" class="conc"/>' +
  '<polygon points="60,88 90,88 98,146 68,146" class="conc"/>' +
  '<line x1="52" y1="86" x2="100" y2="86" class="rd"/>' +
  '<text x="112" y="22" class="s2">편타 (편심 타격)</text>' +
  '<text x="112" y="62" class="s2">수직도 불량</text>' +
  '<text x="112" y="92" class="s2 r">이음 축선 불일치</text>' +
  '<text x="112" y="132" class="s2">중간부 휨균열</text>' +
  '</svg>';
F.pSoil = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="30" x2="290" y2="30" class="ln"/>' +
  '<polygon points="10,124 290,94 290,150 10,150" class="soil"/>' +
  '<rect x="70" y="30" width="26" height="76" class="conc"/>' +
  '<circle cx="83" cy="114" r="9" class="rf"/>' +
  '<rect x="200" y="30" width="26" height="70" class="conc"/>' +
  '<text x="10" y="70" class="s2 r">전석층</text>' +
  '<text x="110" y="70" class="s2">선단 편심·밀림</text>' +
  '<text x="236" y="70" class="s2">선단</text>' +
  '<text x="140" y="140" class="s2 b">경사 지지층</text>' +
  '</svg>';
F.bMech = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="40" x2="290" y2="40" class="ln"/>' +
  '<line x1="10" y1="62" x2="290" y2="62" class="bl dash"/>' +
  '<rect x="90" y="50" width="120" height="72" class="conc"/>' +
  '<line x1="150" y1="60" x2="150" y2="102" class="ar"/>' +
  '<line x1="120" y1="148" x2="120" y2="126" class="ar"/><line x1="180" y1="148" x2="180" y2="126" class="ar"/>' +
  '<text x="14" y="58" class="s2 bl">▽ 지하수위</text>' +
  '<text x="158" y="90" class="s2">W</text>' +
  '<text x="196" y="146" class="s2 r">B = γw·V</text>' +
  '<text x="220" y="100" class="s2 r">B > W 부상</text>' +
  '<text x="14" y="28" class="s2">Fs = (W+R)/B ≥ 1.2</text>' +
  '</svg>';
F.bAnchor = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="40" x2="290" y2="40" class="ln"/>' +
  '<rect x="40" y="40" width="160" height="30" class="conc"/>' +
  '<polygon points="10,100 290,100 290,150 10,150" class="soil"/>' +
  '<line x1="80" y1="40" x2="80" y2="140" class="rd"/><line x1="160" y1="40" x2="160" y2="140" class="rd"/>' +
  '<text x="210" y="62" class="s2">기초 Slab</text>' +
  '<text x="168" y="88" class="s2 r">Anchor 인장</text>' +
  '<text x="210" y="128" class="s2 b">암반 정착</text>' +
  '<text x="14" y="28" class="s2">B - W 차이 클 때</text>' +
  '</svg>';
F.bWeight = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="30" x2="290" y2="30" class="ln"/>' +
  '<rect x="90" y="30" width="120" height="100" class="bx"/>' +
  '<rect x="60" y="130" width="180" height="14" class="conc"/>' +
  '<rect x="96" y="100" width="108" height="26" class="bx3"/>' +
  '<line x1="75" y1="60" x2="75" y2="126" class="ar"/><line x1="225" y1="60" x2="225" y2="126" class="ar"/>' +
  '<text x="150" y="118" text-anchor="middle" class="s2">자갈·모래 채움</text>' +
  '<text x="150" y="70" text-anchor="middle" class="s2">Slab·벽 두께↑</text>' +
  '<text x="10" y="54" class="s2">흙 하중</text>' +
  '<text x="244" y="146" class="s2 r">기초 확장</text>' +
  '</svg>';
F.bDrain = '<svg viewBox="0 0 300 150">' +
  '<rect x="60" y="14" width="170" height="90" class="bx"/>' +
  '<rect x="50" y="104" width="200" height="14" class="bx3"/>' +
  '<circle cx="90" cy="124" r="5" class="dotf"/><circle cx="150" cy="124" r="5" class="dotf"/><circle cx="210" cy="124" r="5" class="dotf"/>' +
  '<rect x="250" y="96" width="20" height="36" class="bx2"/>' +
  '<text x="145" y="60" text-anchor="middle" class="s2">지하구조물</text>' +
  '<text x="10" y="146" class="s2">배수층 300mm 이상</text>' +
  '<text x="160" y="146" class="s2 r">유공관 구배 1/100</text>' +
  '<text x="240" y="88" class="s2">집수정</text>' +
  '</svg>';
F.bBracket = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="40" x2="290" y2="40" class="ln"/>' +
  '<rect x="110" y="40" width="80" height="100" class="bx"/>' +
  '<polygon points="110,112 78,112 110,92" class="conc"/><polygon points="190,112 222,112 190,92" class="conc"/>' +
  '<line x1="94" y1="56" x2="94" y2="104" class="ar"/><line x1="206" y1="56" x2="206" y2="104" class="ar"/>' +
  '<text x="150" y="90" text-anchor="middle" class="s2">지하층</text>' +
  '<text x="10" y="132" class="s2">Bracket</text>' +
  '<text x="228" y="72" class="s2">상부 흙</text>' +
  '<text x="208" y="134" class="s2 r">흙 하중 이용</text>' +
  '</svg>';
F.bPile = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="30" x2="290" y2="30" class="ln"/>' +
  '<rect x="70" y="30" width="160" height="40" class="conc"/>' +
  '<rect x="95" y="70" width="14" height="72" class="bx2"/><rect x="191" y="70" width="14" height="72" class="bx2"/>' +
  '<line x1="86" y1="84" x2="86" y2="132" class="ar"/><line x1="214" y1="84" x2="214" y2="132" class="ar"/>' +
  '<text x="150" y="55" text-anchor="middle" class="s2">기초판</text>' +
  '<text x="124" y="110" class="s2 r">주면 마찰</text>' +
  '<text x="236" y="100" class="s2">인발 저항</text>' +
  '<text x="10" y="146" class="s2">Micro Pile</text>' +
  '</svg>';
F.sGraph = '<svg viewBox="0 0 300 150">' +
  '<line x1="30" y1="22" x2="290" y2="22" class="ar"/>' +
  '<line x1="30" y1="22" x2="30" y2="146" class="ar"/>' +
  '<path d="M30,22 L36,52 Q90,120 200,128 L285,134" class="rd"/>' +
  '<text x="290" y="14" text-anchor="end" class="s2">시간 t</text>' +
  '<text x="36" y="146" class="s2">침하 S</text>' +
  '<text x="44" y="44" class="s2">즉시(탄성)</text>' +
  '<text x="100" y="80" class="s2 r">1차 압밀</text>' +
  '<text x="200" y="112" class="s2">2차 압밀</text>' +
  '</svg>';
F.sForm = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="40" x2="290" y2="40" class="ln dash"/>' +
  '<rect x="20" y="52" width="70" height="40" class="bx"/>' +
  '<polygon points="115,44 185,60 185,100 115,84" class="bx"/>' +
  '<polygon points="210,44 245,54 280,44 280,84 245,94 210,84" class="bx"/>' +
  '<path d="M245,58 L240,72 L247,86" class="rd"/>' +
  '<text x="10" y="28" class="s2">원지반 Level</text>' +
  '<text x="55" y="120" text-anchor="middle" class="s2">균등침하</text>' +
  '<text x="150" y="120" text-anchor="middle" class="s2">전도(경사)</text>' +
  '<text x="245" y="120" text-anchor="middle" class="s2 r">부등침하</text>' +
  '<text x="150" y="146" text-anchor="middle" class="s2 r">각변위 1/500</text>' +
  '</svg>';
F.sSoft = '<svg viewBox="0 0 300 150">' +
  '<rect x="70" y="22" width="160" height="48" class="bx"/>' +
  '<line x1="10" y1="70" x2="290" y2="70" class="ln"/>' +
  '<polygon points="10,96 290,132 290,150 10,150" class="soil"/>' +
  '<line x1="200" y1="76" x2="200" y2="110" class="ar"/>' +
  '<path d="M190,26 L182,44 L192,64" class="rd"/>' +
  '<text x="130" y="50" text-anchor="middle" class="s2">구조물</text>' +
  '<text x="20" y="88" class="s2">연약층 두께차</text>' +
  '<text x="20" y="142" class="s2 b">경질지반</text>' +
  '<text x="208" y="100" class="s2 r">침하 δ 큼</text>' +
  '<text x="236" y="16" class="s2 r">경사균열</text>' +
  '</svg>';
F.sMix = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="60" x2="290" y2="60" class="ln"/>' +
  '<rect x="40" y="10" width="110" height="50" class="bx"/><rect x="150" y="30" width="110" height="30" class="bx"/>' +
  '<line x1="60" y1="60" x2="60" y2="126" class="ln2"/><line x1="130" y1="60" x2="130" y2="126" class="ln2"/>' +
  '<rect x="160" y="60" width="90" height="10" class="conc"/>' +
  '<line x1="150" y1="10" x2="150" y2="60" class="rd dash"/>' +
  '<text x="70" y="146" class="s2">말뚝기초</text>' +
  '<text x="180" y="94" class="s2">직접기초</text>' +
  '<text x="156" y="22" class="s2 r">E.J</text>' +
  '<text x="170" y="128" class="s2 r">이질기초 혼용</text>' +
  '</svg>';
F.sExc = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="50" x2="150" y2="50" class="ln"/>' +
  '<rect x="40" y="14" width="70" height="36" class="bx"/>' +
  '<rect x="150" y="50" width="6" height="94" class="conc"/>' +
  '<line x1="156" y1="122" x2="290" y2="122" class="ln"/>' +
  '<path d="M10,70 Q100,72 150,104" class="bl dash"/>' +
  '<text x="170" y="40" class="s2">인접 터파기</text>' +
  '<text x="14" y="96" class="s2 bl">수위 저하</text>' +
  '<text x="40" y="136" class="s2 r">압밀·침하</text>' +
  '<text x="170" y="100" class="s2">Heaving·Piping</text>' +
  '</svg>';
F.sHard = '<svg viewBox="0 0 300 150">' +
  '<rect x="50" y="14" width="200" height="36" class="bx"/>' +
  '<line x1="10" y1="50" x2="290" y2="50" class="ln"/>' +
  '<polygon points="10,116 290,116 290,150 10,150" class="soil"/>' +
  '<line x1="70" y1="50" x2="70" y2="130" class="ln2"/><line x1="230" y1="50" x2="230" y2="130" class="ln2"/>' +
  '<text x="150" y="38" text-anchor="middle" class="s2">구조물</text>' +
  '<text x="14" y="84" class="s2">연약층</text>' +
  '<text x="96" y="96" class="s2 r">선단 지지력 확보</text>' +
  '<text x="110" y="142" class="s2 b">경질지반</text>' +
  '</svg>';
F.fLoad = '<svg viewBox="0 0 300 150">' +
  '<rect x="40" y="40" width="200" height="12" class="conc"/>' +
  '<line x1="80" y1="8" x2="80" y2="36" class="ar"/><line x1="140" y1="8" x2="140" y2="36" class="ar"/><line x1="200" y1="8" x2="200" y2="36" class="ar"/>' +
  '<line x1="70" y1="52" x2="70" y2="138" class="ln"/><line x1="140" y1="52" x2="140" y2="138" class="ln"/><line x1="210" y1="52" x2="210" y2="138" class="ln"/>' +
  '<line x1="290" y1="70" x2="246" y2="70" class="ar"/>' +
  '<line x1="10" y1="138" x2="290" y2="138" class="ln"/>' +
  '<text x="10" y="24" class="s2">고정+작업</text>' +
  '<text x="206" y="24" class="s2 r">5.0kN/㎡ 이상</text>' +
  '<text x="218" y="96" class="s2">수평 2%</text>' +
  '<text x="78" y="100" class="s2">동바리</text>' +
  '</svg>';
F.fShore = '<svg viewBox="0 0 300 150">' +
  '<rect x="16" y="14" width="176" height="10" class="conc"/>' +
  '<line x1="30" y1="24" x2="30" y2="140" class="ln"/><line x1="80" y1="24" x2="80" y2="140" class="ln"/><line x1="130" y1="24" x2="130" y2="140" class="ln"/><line x1="180" y1="24" x2="180" y2="140" class="ln"/>' +
  '<line x1="30" y1="70" x2="180" y2="70" class="ln2"/><line x1="30" y1="110" x2="180" y2="110" class="ln2"/>' +
  '<line x1="80" y1="110" x2="130" y2="70" class="ln2 dash"/>' +
  '<line x1="10" y1="140" x2="290" y2="140" class="ln"/>' +
  '<text x="192" y="40" class="s2 r">H 3.5m 초과</text>' +
  '<text x="192" y="74" class="s2">수평연결재</text>' +
  '<text x="192" y="100" class="s2">2m 이내 2방향</text>' +
  '<text x="192" y="128" class="s2 r">가새 40~60°</text>' +
  '</svg>';
F.fPour = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="20" width="160" height="110" class="bx"/>' +
  '<line x1="100" y1="20" x2="100" y2="130" class="ln2 dash"/><line x1="20" y1="75" x2="180" y2="75" class="ln2 dash"/>' +
  '<text x="60" y="54" text-anchor="middle" class="b">1</text><text x="140" y="54" text-anchor="middle" class="b">2</text>' +
  '<text x="140" y="110" text-anchor="middle" class="b">3</text><text x="60" y="110" text-anchor="middle" class="b">4</text>' +
  '<text x="190" y="50" class="s2">기둥·벽 → Slab</text>' +
  '<text x="190" y="80" class="s2 r">돌림·분할타설</text>' +
  '<text x="190" y="110" class="s2">1회 300~600mm</text>' +
  '</svg>';
F.fFail = '<svg viewBox="0 0 300 150">' +
  '<rect x="30" y="30" width="240" height="12" class="conc"/>' +
  '<path d="M110,30 Q150,14 190,30" class="bx3"/>' +
  '<line x1="150" y1="2" x2="150" y2="18" class="ar"/>' +
  '<line x1="60" y1="42" x2="60" y2="128" class="ln"/>' +
  '<path d="M130,42 Q148,86 130,128" class="rd"/>' +
  '<line x1="200" y1="42" x2="180" y2="128" class="rd"/>' +
  '<line x1="250" y1="42" x2="250" y2="140" class="ln"/>' +
  '<line x1="10" y1="128" x2="290" y2="128" class="ln"/>' +
  '<text x="204" y="18" class="s2 r">집중하중</text>' +
  '<text x="148" y="90" class="s2">좌굴</text>' +
  '<text x="200" y="100" class="s2">전도</text>' +
  '<text x="256" y="118" class="s2">침하</text>' +
  '<text x="10" y="146" class="s2">처짐·배부름 → 붕괴</text>' +
  '</svg>';
F.fDeck = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="40" width="16" height="100" class="bx2"/><rect x="264" y="40" width="16" height="100" class="bx2"/>' +
  '<line x1="28" y1="40" x2="272" y2="40" class="ln"/>' +
  '<path d="M36,42 Q150,74 264,42" class="rd dash"/>' +
  '<line x1="150" y1="110" x2="150" y2="140" class="ln2 dash"/>' +
  '<text x="40" y="26" class="s2 r">걸침 50mm 이상</text>' +
  '<text x="170" y="26" class="s2">End Closer</text>' +
  '<text x="150" y="98" text-anchor="middle" class="s2 r">Span 4m 이상 처짐</text>' +
  '<text x="160" y="136" class="s2">중간 동바리</text>' +
  '</svg>';

window.MO['141-3'] = { title: '141회 모의고사 3주차', items: [
// ───────── 311 말뚝 파손 (말뚝기초 일반) ─────────
{ no: 311, topic: '두부파손', ss: 18,
  q: '건축물의 말뚝기초에서 발생하는 말뚝 파손원인 및 방지대책에 대하여 설명하시오.',
  tip: '파손 Mechanism(압축파·인장파)+부위별 형태 → 원인 3분류 → 시공 전·중·후 대책·파손 시 조치',
  key: ['압축파·인장파', '두부파손 약 70%', '과잉 항타', '편타', 'Cushion 1/2 교체', '시항타', '경사 1/50', 'PDA'],
  wwh: ['말뚝 파손', '지지력 저하 방지', '장비·말뚝·지반 관리'],
  flow: ['지반조사', '공법·장비 선정', '시항타·기준 설정', '본항타 관리', '파손 검사·조치'],
  figT: '말뚝 파손 원인과 부위', svg: '<svg viewBox="0 0 480 280"><rect x="20" y="80" width="440" height="190" class="soil"/><line x1="20" y1="80" x2="460" y2="80" class="ln"/><rect x="200" y="10" width="60" height="30" class="bx3"/><rect x="210" y="42" width="40" height="8" class="bx2"/><rect x="215" y="50" width="30" height="200" class="conc"/><line x1="210" y1="150" x2="250" y2="150" class="rd dash"/><text x="270" y="30">Hammer</text><text x="130" y="50" class="s2">Cushion</text><text x="270" y="68">두부파손·편타</text><text x="270" y="155">이음불량·축선</text><text x="270" y="245">선단: 전석·경사</text><text x="40" y="120" class="r">경사 1/50</text><text x="40" y="245" class="s2">지지층</text><text x="375" y="68" class="n">①</text><text x="375" y="155" class="n">②</text><text x="385" y="245" class="n">③</text></svg>',
  read: '①과잉·편타로 두부파손 → ②이음 축선 불일치로 중간부 균열 → ③전석·경사 지반에서 선단 파손',
  code: '해편낙쿠축 → 해머·편타·낙하고·Cushion·축선',
  ov: ['① 말뚝 파손은 타격 시 응력파가 허용응력을 넘어 두부·중간부·선단에 균열이 생기는 현상', '② 파손의 약 70%가 두부 → 장비·말뚝·지반 원인 파악 후 시공 전·중·후 관리'],
  tree: { h: '말뚝 파손 원인', cols: [
      { h: '장비', k: ['Hammer 용량 과다', '과잉 항타·낙하고', 'Cushion 부족'] },
      { h: '말뚝', k: ['편타·수직도 불량', '이음 축선 불일치', '운반·적재 손상'] },
      { h: '지반', k: ['전석층·장애물', '경사 지지층', '단단한 중간층'] }],
    to: '장비·말뚝·지반 원인별 방지대책 수립' },
  blocks: [
    { h: '말뚝 파손원인 (Mechanism·형태)', subs: [
      { t: '타격 응력파 Mechanism', fig: F.pMech,
        pts: ['압축파 → 선단 반사 → 인장파', '연약층 통과 시 인장파 → 횡균열'] },
      { t: '부위별 파손 형태', fig: F.pType,
        pts: ['두부: 과잉 항타·Cushion 부족', '중간부: 인장파·이음부 휨', '선단: 전석층·경사 지반'] }
    ] },
    { h: '방지대책 (시공 전)', subs: [
      { t: '지반조사·공법 선정',
        box: [ { h: '주상도 확인', k: ['N값·지층 분포', '전석층·장애물'] }, { h: '공법 선정', k: ['Pre-boring·SIP', '장애물 사전 제거'] } ],
        to: '타격 최소화 매입공법으로 파손 Risk 저감' },
      { t: '시항타 기준 설정', fig: F.pTrial,
        pts: ['설계와 동일 조건·중단 없이 연속', 'Hammer·낙하고·최종관입량 결정'] }
    ] },
    { h: '방지대책 (시공 중·후)', subs: [
      { t: '수직도 관리', fig: F.pVert,
        pts: ['경사 1/50 이내', '경타 1회 후 Hammer·두부 수직 확인', 'Tilt 센서 실시간 계측'] },
      { t: 'Cushion·Pile Cap', fig: F.pHead,
        pts: ['편타 방지 Pile Cap(강재)', '합판 Cushion 2겹 → 하중 분산', '본래 두께 1/2 이상 압축 시 교체'] },
      { t: '타격에너지·PDA 관리',
        box: [ { h: '타격', k: ['F = W·H 제한', '총 타격횟수 관리'] }, { h: '기록·검수', k: ['PDAM 자동 관입 기록', '반입 시 균열 검사'] } ],
        to: '과잉 항타 차단 + 최종관입량·파손 여부 확인' },
      { t: '파손 시 조치',
        steps: ['경미한 두부 균열: 커팅 후 보강', '중간부·선단: PIT 건전도 확인', '보강 말뚝 추가·내림기초'] }
    ] }
  ],
  end: '말뚝 파손은 시항타로 장비·지반 조건을 걸러내고 수직도·Cushion·타격에너지를 기준대로 관리하며 PDA 기록으로 확인해야 방지'
},
// ───────── 312 기성콘크리트 말뚝 파손 ─────────
{ no: 312, topic: '두부파손', ss: 18,
  q: '기성콘크리트 말뚝 시공 시 말뚝파손의 원인 및 대책에 대하여 설명하시오.',
  tip: '원인을 장비·말뚝·지반 3구분 그림으로, 대책은 시공 전(시항타·자재)·중(Cushion·수직도)·후(조치)',
  key: ['두부파손', '편타', '과잉 항타', 'Cushion', '축선 불일치', '전석층', '시항타', 'PDA'],
  wwh: ['기성말뚝 파손', '내력 확보', '장비·Cushion·정밀도'],
  flow: ['해머 타격', '압축·인장파 전달', '응력 집중', '균열·파손'],
  figT: '기성말뚝 파손 원인과 부위', svg: '<svg viewBox="0 0 480 280"><rect x="20" y="80" width="440" height="190" class="soil"/><line x1="20" y1="80" x2="460" y2="80" class="ln"/><rect x="200" y="10" width="60" height="30" class="bx3"/><rect x="210" y="42" width="40" height="8" class="bx2"/><rect x="215" y="50" width="30" height="200" class="conc"/><line x1="210" y1="150" x2="250" y2="150" class="rd dash"/><text x="270" y="30">Hammer</text><text x="130" y="50" class="s2">Cushion</text><text x="270" y="68">두부파손·편타</text><text x="270" y="155">이음불량·축선</text><text x="270" y="245">선단: 전석·경사</text><text x="40" y="120" class="r">경사 1/50</text><text x="40" y="245" class="s2">지지층</text><text x="375" y="68" class="n">①</text><text x="375" y="155" class="n">②</text><text x="385" y="245" class="n">③</text></svg>',
  read: '①과잉·편타로 두부파손 → ②이음 축선 불일치로 중간부 균열 → ③전석·경사 지반에서 선단 파손',
  code: '원인 장·말·지 / 대책 시·자·쿠·수·P',
  ov: ['① 기성콘크리트 말뚝 파손은 타격 시 응력 집중으로 두부·중간부·선단이 균열·파손되는 하자', '② 파손 원인의 약 70%가 두부 → 시항타·Cushion·수직도 관리로 사전 방지'],
  tree: { h: '파손 Mechanism', cols: [
      { h: '타격', k: ['F = W·H 과대', '편심 타격'] },
      { h: '응력파', k: ['압축파 집중', '반사 인장파'] },
      { h: '파손', k: ['두부 압괴', '중간부 횡균열', '선단 파손'] }],
    to: '응력이 허용치 초과 → 부위별 균열·파손' },
  blocks: [
    { h: '말뚝파손의 원인', subs: [
      { t: '장비 원인', fig: F.pEquip,
        pts: ['Hammer 용량·낙하고 과다', 'Cushion 두께 부족 → 응력 집중'] },
      { t: '말뚝 원인', fig: F.pPile,
        pts: ['편타 → 두부 모서리 파손', '이음 불량 → 중간부 휨'] },
      { t: '지반 원인', fig: F.pSoil,
        pts: ['전석층·장애물 → 선단 편심', '경사 지지층 → 선단 밀림·휨'] }
    ] },
    { h: '말뚝파손의 대책 (시공 전)', subs: [
      { t: '공법 선정·시항타', fig: F.pTrial,
        pts: ['주상도 → Pre-boring·SIP 우선', 'Hammer·낙하고·최종관입량 기준'] },
      { t: '자재 반입·적재',
        box: [ { h: '반입 검사', k: ['균열·강도 확인', '불량품 반출'] }, { h: '운반·적재', k: ['2단 적재·쐐기', '충격 방지'] } ],
        to: '타격 전 손상 말뚝 사용 금지' }
    ] },
    { h: '말뚝파손의 대책 (시공 중·후)', subs: [
      { t: 'Cushion·Pile Cap', fig: F.pHead,
        pts: ['Pile Cap(강재) + 합판 Cushion', '본래 두께 1/2 이상 압축 시 교체'] },
      { t: '수직도·타격 관리', fig: F.pVert,
        pts: ['경사 1/50 이내 · Tilt 센서', '타격에너지·총 타격횟수 제한', 'PDAM 자동 관입 기록'] },
      { t: '파손 시 조치',
        steps: ['두부 균열: 커팅 후 두부 보강', '중간부·선단: PIT 건전도 확인', '보강 말뚝·내림기초'] }
    ] }
  ],
  end: '기성말뚝 파손은 세게보다 바르게 — 시항타 기준, Cushion 교체, 수직도 1/50, 타격에너지 관리로 두부파손을 예방'
},
// ───────── 321 우기철 부상 방지대책 ─────────
{ no: 321, topic: '부력·부상방지', ss: 20,
  q: '우기철 부력을 받는 구조물의 부상 방지대책',
  tip: '부력 Mechanism(B = γw·V)+부상 안전율 → 저항·감소 공법 → 우기철 시공 중 수위·배수 관리',
  key: ['부력 B = γw·V', '양압력', '부상 안전율 1.2', 'Rock Anchor', '자중 증대', '영구배수', 'Dewatering', '집중호우'],
  wwh: ['우기철 구조물 부상', '균열·누수 방지', '저항·감소·수위관리'],
  flow: ['지하수 조사', '부력 산정', '안전율 검토', '공법 선정', '우기철 수위 관리'],
  figT: '부력과 부상방지 원리', svg: '<svg viewBox="0 0 480 280"><line x1="20" y1="60" x2="460" y2="60" class="ln"/><line x1="20" y1="90" x2="150" y2="90" class="bl dash"/><line x1="330" y1="90" x2="460" y2="90" class="bl dash"/><rect x="150" y="60" width="180" height="150" class="conc"/><line x1="240" y1="100" x2="240" y2="150" class="ar"/><line x1="200" y1="245" x2="200" y2="214" class="ar"/><line x1="280" y1="245" x2="280" y2="214" class="ar"/><line x1="170" y1="210" x2="170" y2="270" class="rd"/><line x1="310" y1="210" x2="310" y2="270" class="rd"/><circle cx="345" cy="222" r="6" class="rf"/><text x="20" y="30" class="r">Fs = (W+R)/B ≥ 1.2</text><text x="20" y="84" class="bl">지하수위 ▽</text><text x="240" y="175" text-anchor="middle">건물 자중 W</text><text x="328" y="258" class="r">부력 B = γw·V</text><text x="40" y="255" class="s2">Rock Anchor</text><text x="340" y="130">영구배수 (감소)</text><text x="450" y="258" class="n">①</text><text x="128" y="255" class="n">②</text><text x="450" y="130" class="n">③</text></svg>',
  read: '①지하수위 아래 부력 B가 자중 W보다 크면 부상 → ②Rock Anchor로 저항 → ③영구배수로 수압 감소',
  code: '브라자 인지맹 → Bracket·Rock Anchor·자중·인접긴결·Dewatering·맹암거',
  ov: ['① 우기철 집중호우로 지하수위가 상승하면 부력이 자중보다 커져 구조물이 부상', '② 부상 시 균열·누수·파손 → 저항·감소 공법과 시공 중 수위 관리 병행'],
  tree: { h: '부상 원인', cols: [
      { h: '지하수', k: ['집중호우 수위 상승', '피압수'] },
      { h: '구조물', k: ['자중 부족', '저층 지하구조물'] },
      { h: '시공 관리', k: ['Dewatering 중단', '되메우기 지연'] }],
    to: 'W + R < B → 부상·균열·누수' },
  blocks: [
    { h: '부상 방지대책 (설계 검토)', subs: [
      { t: '부력·안전율 검토', fig: F.bMech,
        pts: ['B = γw·V, U = γw·H·A', 'Fs = (W+R)/B ≥ 1.2', '우기철 최고 수위 기준 산정'] }
    ] },
    { h: '부상 방지대책 (저항·감소 공법)', subs: [
      { t: 'Rock Anchor', fig: F.bAnchor,
        pts: ['암반 정착 인장력으로 저항', '부력-자중 차이 클 때', 'Anchor 두부 방수 취약'] },
      { t: '자중 증대', fig: F.bWeight,
        pts: ['기초판·벽체 두께 증가', 'Slab 사이 자갈·모래 채움', '기초판 외부 확장 → 흙 하중'] },
      { t: '영구배수 (감소)', fig: F.bDrain,
        pts: ['배수판·유공관·집수정', '구배 1/100 · 배수층 300mm 이상'] }
    ] },
    { h: '우기철 시공 중 관리', subs: [
      { t: '수위 계측·배수 유지',
        steps: ['기상예보·지하수위 계측', 'Dewatering 중단 금지', '예비 펌프·정기 점검'] },
      { t: '비상 조치',
        box: [ { h: '자중 부족 단계', k: ['구조물 내 물 유입', '상부 공정 조기 진행'] }, { h: '사후', k: ['균열·누수 점검', 'Anchor 두부 보수'] } ],
        to: '부상 징후 시 즉시 수압 상쇄·보강' }
    ] }
  ],
  end: '우기철 부상방지는 단일 공법보다 저항·감소 공법 병행과 수위 계측이 핵심이며, 모든 계획의 전제는 철저한 지하수 조사'
},
// ───────── 322 부상방지 공법별 특징·중점관리대책 ─────────
{ no: 322, topic: '부력·부상방지', ss: 20,
  q: '건축물 부상방지를 위한 공법별 특징과 중점관리대책',
  tip: '공법을 대응(저항)·상쇄·감소로 나눠 공법별 특징(원리·적용) + 중점관리(안전율·수위·방수)',
  key: ['대응(저항)', '상쇄', '감소', 'Rock Anchor', 'Bracket', '마찰말뚝', '영구배수', '안전율 1.2'],
  wwh: ['부상방지 공법', '공법별 특징 이해', '저항·상쇄·감소'],
  flow: ['부력 산정', '안전율 검토', '공법 선정', '시공·방수', '수위 유지관리'],
  figT: '부력과 부상방지 원리', svg: '<svg viewBox="0 0 480 280"><line x1="20" y1="60" x2="460" y2="60" class="ln"/><line x1="20" y1="90" x2="150" y2="90" class="bl dash"/><line x1="330" y1="90" x2="460" y2="90" class="bl dash"/><rect x="150" y="60" width="180" height="150" class="conc"/><line x1="240" y1="100" x2="240" y2="150" class="ar"/><line x1="200" y1="245" x2="200" y2="214" class="ar"/><line x1="280" y1="245" x2="280" y2="214" class="ar"/><line x1="170" y1="210" x2="170" y2="270" class="rd"/><line x1="310" y1="210" x2="310" y2="270" class="rd"/><circle cx="345" cy="222" r="6" class="rf"/><text x="20" y="30" class="r">Fs = (W+R)/B ≥ 1.2</text><text x="20" y="84" class="bl">지하수위 ▽</text><text x="240" y="175" text-anchor="middle">건물 자중 W</text><text x="328" y="258" class="r">부력 B = γw·V</text><text x="40" y="255" class="s2">Rock Anchor</text><text x="340" y="130">영구배수 (감소)</text><text x="450" y="258" class="n">①</text><text x="128" y="255" class="n">②</text><text x="450" y="130" class="n">③</text></svg>',
  read: '①지하수위 아래 부력 B가 자중 W보다 크면 부상 → ②Rock Anchor로 저항 → ③영구배수로 수압 감소',
  code: '대응 브라자 / 상쇄 마찰 / 감소 디영맹',
  ov: ['① 부상방지공법은 부력 B가 자중 W보다 클 때 저항·상쇄·감소 원리로 부상을 막는 공법', '② 지하수위·지반 조건별 공법 특징을 비교 선정하고 방수·수위를 중점 관리'],
  tree: { h: '부상방지 원리', cols: [
      { h: '대응(저항)', k: ['Rock Anchor', '자중 증대', 'Bracket'] },
      { h: '상쇄', k: ['마찰말뚝', 'Micro Pile', '물 유입(비상)'] },
      { h: '감소', k: ['Dewatering', '영구배수', '맹암거'] }],
    to: 'W + R ≥ B 상태 유지 (Fs ≥ 1.2)' },
  blocks: [
    { h: '공법별 특징 (대응·저항)', subs: [
      { t: 'Rock Anchor', fig: F.bAnchor,
        pts: ['인장력으로 저항, 자중 증가 없음', '부력-자중 차이 클 때 유리', '두부 방수 취약 · 암반 필요'] },
      { t: '자중 증대', fig: F.bWeight,
        pts: ['시공 단순, 별도 유지관리 없음', '차이 작고 수위 낮을 때', '구조물 단면·물량 증가'] },
      { t: 'Bracket', fig: F.bBracket,
        pts: ['지하외벽 Bracket → 상부 흙 하중', '건물이 가볍고 좁은 경우'] }
    ] },
    { h: '공법별 특징 (상쇄·감소)', subs: [
      { t: '마찰말뚝·Micro Pile', fig: F.bPile,
        pts: ['주면 마찰력으로 인발 저항', '암반 깊을 때 · 지지 겸용'] },
      { t: '영구배수 (Dewatering)', fig: F.bDrain,
        pts: ['수위 저하 → 부력·양압력 감소', '구조물 경제적 · 유지관리비 발생'] }
    ] },
    { h: '중점관리대책', subs: [
      { t: '부상 안전율 검토', fig: F.bMech,
        pts: ['Fs = (W+R)/B ≥ 1.2', '최고 수위·피압수 반영'] },
      { t: '시공 중 수위 관리',
        steps: ['자중 부족 단계 Dewatering 유지', '지하수위 계측·기록', '이상 시 물 유입 비상 조치'] },
      { t: '방수·유지관리',
        box: [ { h: 'Anchor 두부', k: ['방수 보강 집중', '누수 점검'] }, { h: '영구배수', k: ['배수판 막힘 점검', '예비 펌프'] } ],
        to: '방수 취약부·배수 시스템 정기 점검' }
    ] }
  ],
  end: '부상방지는 공법별 특징을 비교해 저항·감소 공법을 병행하고, 안전율·수위·방수 취약부를 시공 중·준공 후 중점 관리'
},
// ───────── 331 기초 침하 종류·원인·방지대책 ─────────
{ no: 331, topic: '부동침하', ss: 21,
  q: '기초 침하에 대하여 1) 종류 2) 원인 3) 방지대책을 기술하시오.',
  tip: '1)종류→2)원인→3)대책 순서. 핵심은 침하량 차이(각변위 δ/L), 균등침하와 비교',
  key: ['즉시침하', '1차 압밀', '2차 압밀', '부등침하', '이질지반·이질기초', '허용침하량', '각변위 1/500', '경질지반 지지', '계측관리'],
  wwh: ['기초 침하', '균열·기울기 방지', '조사·지지·계측'],
  flow: ['지반조사', '침하량 검토', '기초형식 결정', '시공 중 계측', '침하 시 보강'],
  figT: '부등침하 Mechanism (연약층 두께차)', svg: '<svg viewBox="0 0 480 280"><polygon points="30,170 450,170 450,250 30,200" class="soil"/><line x1="30" y1="170" x2="450" y2="170" class="ln"/><polygon points="140,60 330,68 330,174 140,166" class="bx"/><path d="M292,72 L282,100 L294,122 L284,150" class="rd"/><line x1="310" y1="182" x2="310" y2="222" class="ar"/><text x="215" y="125" text-anchor="middle" class="t">구조물</text><line x1="410" y1="205" x2="410" y2="160" class="ld"/><text x="360" y="150">연약층 두께차</text><text x="345" y="100" class="r">경사 균열</text><text x="40" y="262" class="b">경질지반</text><text x="252" y="272" class="r">부등침하 δ</text><text x="436" y="236" class="n">①</text><text x="228" y="272" class="n">②</text><text x="262" y="92" class="n">③</text></svg>',
  read: '①연약층 두께가 달라 지반 강성 불균등 → ②한쪽만 더 침하(δ) → ③구조물 경사균열·기울어짐',
  code: '종류 즉·1차·2차 / 원인 지·구·주 / 대책 조사→개량→지지→E.J→계측',
  ov: ['① 기초 침하 중 부등침하(부동침하, Differential Settlement)는 균열·기울기 유발', '② 종류별 침하량 검토 → 원인 제거 → 경질지반 지지·계측관리로 방지'],
  tree: { h: '침하 종류 (발생 원인별)', cols: [
      { h: '즉시(탄성)', k: ['사질토 탄성변형', '재하 즉시 발생'] },
      { h: '1차 압밀', k: ['점성토 간극수 배출', '침하량 최대'] },
      { h: '2차 압밀', k: ['점성토 Creep', '장기 미소 침하'] }],
    to: '종류별 침하량·시간 검토 → 허용침하량 이내' },
  blocks: [
    { h: '1) 침하의 종류', subs: [
      { t: '시간별 (침하-시간)', fig: F.sGraph,
        pts: ['즉시: 하중 제거 시 일부 회복', '1차 압밀: 유효응력 증가, t ∝ H²', '2차 압밀: 하중 일정해도 진행'] },
      { t: '형태별', fig: F.sForm,
        pts: ['균등침하: 구조 영향 작음', '부등침하: 각변위 δ/L → 경사균열', '각변위 1/500 이내 (균열 한계)'] }
    ] },
    { h: '2) 침하의 원인', subs: [
      { t: '지반 원인', fig: F.sSoft,
        pts: ['연약층 두께차·경사지반', '이질지반·매립층'] },
      { t: '구조물 원인', fig: F.sMix,
        pts: ['이질기초 혼용·하중 편재', '증축·고저차, 장스팬 E.J 미설치'] },
      { t: '주변환경 원인', fig: F.sExc,
        pts: ['인접 터파기 · Heaving·Piping', '지하수위 저하 → 압밀', '지하매설물 누수'] }
    ] },
    { h: '3) 방지대책', subs: [
      { t: '설계: 조사·허용침하량',
        box: [ { h: '지반조사', k: ['시추·N치', '지하수위'] }, { h: '허용침하량', k: ['독립 50 / 75mm', '전면 75 / 125mm'] }, { h: '구조', k: ['E.J 분리', '경량화·강성 증대'] } ],
        to: '침하량 산정 → 기초형식·크기 결정' },
      { t: '시공 전: 지반개량',
        box: [ { h: '사질토', k: ['JSP·LW·CGS'] }, { h: '점성토', k: ['배수·탈수·치환'] } ],
        to: '연약층 강성 증대·두께차 해소' },
      { t: '시공: 경질지반 지지', fig: F.sHard,
        pts: ['Pile 선단 지지력 확보', '이질기초 혼용 금지', '평판재하: min(극한/3, 항복/2)'] },
      { t: '계측·사후 보강',
        steps: ['지표침하계·건물경사계·균열계', '관리기준 초과 시 공사중지', 'Underpinning·Micro Pile 보강'] }
    ] }
  ],
  end: '기초 침하는 종류별 침하량을 설계 단계에서 검토하고, 원인별로 경질지반 지지·지반개량·계측관리를 수행하여 부등침하 하자를 예방'
},
// ───────── 332 부등침하 원인·종류·대책 ─────────
{ no: 332, topic: '부동침하', ss: 21,
  q: '토공사에서 기초의 부등침하 원인과 침하의 종류 및 부등침하 대책에 대하여 설명하시오.',
  tip: '원인→종류→대책 순서. 핵심은 침하량 차이(각변위 δ/L), 균등침하와 비교 · 토공사 관점',
  key: ['부등침하', '연약층 두께차', '이질기초', '인접 터파기', '지하수위 저하', '즉시·압밀침하', '허용침하량', '경질지반 지지', '계측관리'],
  wwh: ['기초 부등침하', '균열·기울기 방지', '조사·지지·계측'],
  flow: ['지반조사', '기초형식 결정', '지반개량·지지', '시공 중 계측', '침하 시 보강'],
  figT: '부등침하 Mechanism (연약층 두께차)', svg: '<svg viewBox="0 0 480 280"><polygon points="30,170 450,170 450,250 30,200" class="soil"/><line x1="30" y1="170" x2="450" y2="170" class="ln"/><polygon points="140,60 330,68 330,174 140,166" class="bx"/><path d="M292,72 L282,100 L294,122 L284,150" class="rd"/><line x1="310" y1="182" x2="310" y2="222" class="ar"/><text x="215" y="125" text-anchor="middle" class="t">구조물</text><line x1="410" y1="205" x2="410" y2="160" class="ld"/><text x="360" y="150">연약층 두께차</text><text x="345" y="100" class="r">경사 균열</text><text x="40" y="262" class="b">경질지반</text><text x="252" y="272" class="r">부등침하 δ</text><text x="436" y="236" class="n">①</text><text x="228" y="272" class="n">②</text><text x="262" y="92" class="n">③</text></svg>',
  read: '①연약층 두께가 달라 지반 강성 불균등 → ②한쪽만 더 침하(δ) → ③구조물 경사균열·기울어짐',
  code: '원인 지·구·주 / 종류 즉·1차·2차 / 대책 조사→개량→지지→계측',
  ov: ['① 부등침하(부동침하, Differential Settlement)는 기초가 불균등하게 침하하는 현상', '② 토공사 중 터파기·지하수 영향 크므로 원인별 대책과 계측관리 중요'],
  tree: { h: '부등침하 원인', cols: [
      { h: '지반', k: ['연약·경사지반', '이질지반', '연약층 두께차'] },
      { h: '구조물', k: ['이질기초', '하중 편재(증축)', 'E.J 미설치'] },
      { h: '주변환경', k: ['인접 터파기', '지하수위 변동', '지하매설물'] }],
    to: '지반 강성·하중 불균등 → 부등침하' },
  blocks: [
    { h: '부등침하 원인', subs: [
      { t: '지반 원인', fig: F.sSoft,
        pts: ['연약층 두께차 → 침하량 차이', '경사지 절·성토 경계, 매립층'] },
      { t: '구조물 원인', fig: F.sMix,
        pts: ['말뚝·직접기초 혼용', '증축·고저차, 장스팬 E.J 미설치'] },
      { t: '토공사·주변환경', fig: F.sExc,
        pts: ['터파기 배면 Heaving·Piping', '배수로 수위 저하 → 압밀'] }
    ] },
    { h: '침하의 종류', subs: [
      { t: '발생 원인별', fig: F.sGraph,
        pts: ['즉시: 사질토, 재하 즉시', '1차 압밀: 점성토, 침하량 최대', '2차 압밀: Creep, 장기 진행'] },
      { t: '형태별', fig: F.sForm,
        pts: ['균등침하와 비교: 침하량 차이', '각변위 δ/L ≤ 1/500 (균열 한계)'] }
    ] },
    { h: '부등침하 대책', subs: [
      { t: '설계: 허용침하량·E.J',
        box: [ { h: '허용침하량', k: ['독립 50 / 75mm', '전면 75 / 125mm'] }, { h: '구조', k: ['E.J 분리', '기초 강성 증대'] } ],
        to: '사질토 / 점성토 기준 이내로 기초 결정' },
      { t: '경질지반 지지', fig: F.sHard,
        pts: ['Pile 선단 지지력 확보', '평판재하: min(극한/3, 항복/2)'] },
      { t: '터파기 중 지반·지하수',
        box: [ { h: '차수·개량', k: ['JSP·LW·CGS', '점성토 탈수·치환'] }, { h: '수위 관리', k: ['지하수위계 계측', '과다 양수 금지'] } ],
        to: '배면 지반 이완·압밀 침하 방지' },
      { t: '계측·사후 보강',
        steps: ['지표침하계·건물경사계', '1차·2차 기준 초과 시 중지', 'Underpinning·약액주입'] }
    ] }
  ],
  end: '부등침하는 보수가 어려운 중대 하자 → 원인별 설계·시공 대책과 토공사 중 지하수·계측관리로 이상 징후를 조기 발견'
},
// ───────── 341 거푸집 안전사고 예방 검토사항 (설계·시공단계) ─────────
{ no: 341, topic: '거푸집 붕괴', ss: 24,
  q: '거푸집공사의 안전사고를 예방하기 위한 검토사항을 거푸집 설계 및 시공단계별로 기술하시오.',
  tip: '대제목을 설계단계 / 시공단계로. 설계=하중·구조검토·설치기준, 시공=조립·타설·감시·해체',
  key: ['연직하중 5.0kN/㎡', '수평하중 2%·1.5kN/m', '측압 W·H', '하중→응력→단면', '3.5m·2m 수평연결재', 'System 동바리 4m', '돌림타설', '존치기간'],
  wwh: ['거푸집 안전사고', '붕괴 중대재해 예방', '설계 검토·시공 관리'],
  flow: ['하중 계산', '응력·단면 검토', '조립도·전문가 확인', '조립·타설 관리', '존치 후 해체'],
  figT: '거푸집·동바리 작용하중', svg: '<svg viewBox="0 0 480 280"><line x1="20" y1="230" x2="460" y2="230" class="ln"/><rect x="40" y="60" width="20" height="170" class="bx2"/><polygon points="62,70 62,230 112,230" class="bx3"/><rect x="60" y="60" width="320" height="18" class="conc"/><line x1="120" y1="20" x2="120" y2="55" class="ar"/><line x1="190" y1="20" x2="190" y2="55" class="ar"/><line x1="260" y1="20" x2="260" y2="55" class="ar"/><line x1="140" y1="80" x2="140" y2="230" class="ln"/><line x1="210" y1="80" x2="210" y2="230" class="ln"/><path d="M280,80 Q294,155 280,230" class="rd"/><line x1="350" y1="80" x2="350" y2="230" class="ln"/><line x1="450" y1="95" x2="390" y2="95" class="ar"/><text x="290" y="42" class="r">연직 ≥ 5.0kN/㎡</text><text x="392" y="125">수평 2%</text><text x="392" y="145" class="s2">1.5kN/m</text><text x="62" y="258" class="b">측압 p = W·H</text><text x="245" y="258" class="r">동바리 좌굴</text><text x="95" y="40" class="n">①</text><text x="18" y="150" class="n">②</text><text x="298" y="165" class="n">③</text></svg>',
  read: '①연직·수평하중과 ②측압을 산정 → ③동바리 좌굴·부재 응력 검토 → 단면·배치간격 결정',
  code: '설계 하·응·단 / 시공 조·타·감·해',
  ov: ['① 거푸집 안전사고는 하중 지지 실패로 붕괴·추락 등 중대재해로 직결', '② 설계단계 구조 안전성 검토 → 시공단계 설치기준·타설·해체 관리로 예방'],
  tree: { h: '안전사고 원인', cols: [
      { h: '설계', k: ['하중 산정 미비', '부적합 자재'] },
      { h: '시공', k: ['동바리 간격 불량', '수평연결재 누락'] },
      { h: '관리', k: ['몰림·편타설', '존치기간 미준수'] }],
    to: '설계·시공단계별 검토로 붕괴 예방' },
  blocks: [
    { h: '설계단계 검토사항', subs: [
      { t: '설계하중 검토', fig: F.fLoad,
        pts: ['RC 24kN/㎥ + 거푸집 0.4kN/㎡', '작업 2.5kN/㎡ · 수평 2%·1.5kN/m', '측압 p = W·H'] },
      { t: '구조검토 Process',
        steps: ['하중계산: 연직·수평·측압', '응력: 휨·전단·처짐·좌굴', '단면·배치간격 결정'] },
      { t: '동바리 설치기준 계획', fig: F.fShore,
        pts: ['3.5m 초과 2m마다 2방향', '4m 초과 System 동바리', '가새 40~60°'] },
      { t: '자재·전문가 확인',
        box: [ { h: '자재', k: ['안전인증 제품', '재사용 강도 저하'] }, { h: '확인', k: ['5m 이상 전문가', '조립도 작성'] } ],
        to: '검토 결과를 조립도로 구현' }
    ] },
    { h: '시공단계 검토사항', subs: [
      { t: '조립 상태 점검',
        box: [ { h: '동바리', k: ['간격·수직도', '받침판·지내력'] }, { h: '연결', k: ['수평연결재·가새', '볼트 체결'] } ],
        to: '구조검토서와 실제 조립 일치 확인' },
      { t: '타설 순서·돌림타설', fig: F.fPour,
        pts: ['수직부재 → 수평부재', '분할·돌림 → 집중하중 방지', '1회 높이 300~600mm'] },
      { t: '타설 중 감시', fig: F.fFail,
        pts: ['하부층 감시자 배치', '처짐·좌굴·틈새 감시 → 즉시 중지'] },
      { t: '해체 (존치기간)',
        box: [ { h: '슬래브 밑면', k: ['단층 2/3 fck', '다층 fck 이상'] }, { h: '해체', k: ['강도 확인 후', '단계적·대칭'] } ],
        to: '재설치 동바리 상·하층 동일 위치' }
    ] }
  ],
  end: '거푸집 안전은 설계단계 하중→응력→단면 검토를 시공단계 조립·타설·해체 관리로 그대로 구현하는 것이 핵심'
},
// ───────── 342 거푸집붕괴 원인·대책 ─────────
{ no: 342, topic: '거푸집 붕괴', ss: 28,
  q: '건축현장의 거푸집공사에서 발생되는 거푸집붕괴의 원인과 대책을 설명하시오.',
  tip: '붕괴 Mechanism(외력→하중집중→붕괴) + 일반·Deck 원인 → 타설 전·중·후 대책',
  key: ['붕괴 Mechanism', '집중하중(몰림타설)', '좌굴·전도·침하', 'Deck 걸침 50mm', '수평연결재·가새', 'System Support', '돌림·분할타설', '감시자', '존치기간'],
  wwh: ['거푸집 붕괴사고', '중대재해 예방', '검토·설치·타설'],
  flow: ['하중 작용', '거푸집 변형', '동바리 좌굴·전도', '붕괴'],
  figT: '거푸집 붕괴 Mechanism', svg: '<svg viewBox="0 0 480 280"><rect x="30" y="225" width="420" height="30" class="soil"/><line x1="30" y1="225" x2="450" y2="225" class="ln"/><rect x="60" y="60" width="340" height="18" class="conc"/><path d="M180,60 Q230,36 280,60" class="bx3"/><line x1="200" y1="10" x2="200" y2="44" class="ar"/><line x1="230" y1="8" x2="230" y2="38" class="ar"/><line x1="260" y1="10" x2="260" y2="44" class="ar"/><line x1="100" y1="78" x2="100" y2="225" class="ln"/><path d="M170,78 Q190,150 170,225" class="rd"/><line x1="272" y1="78" x2="245" y2="225" class="rd"/><line x1="350" y1="78" x2="350" y2="240" class="ln"/><text x="290" y="30" class="r">집중하중(몰림타설)</text><text x="190" y="150" class="b">좌굴</text><text x="268" y="172" class="b">전도</text><text x="365" y="247" class="b">침하</text><text x="30" y="274" class="t">하중 → 변형 → 붕괴</text><text x="175" y="30" class="n">①</text><text x="148" y="150" class="n">②</text><text x="330" y="212" class="n">③</text></svg>',
  read: '①몰림타설로 집중하중 → ②동바리 좌굴·전도 → ③지반 침하까지 겹쳐 연쇄 붕괴',
  code: '붕괴 대책 안수간 가수 시스템으로 콘크리트 타설',
  ov: ['① 거푸집 붕괴는 외력·하중 집중으로 처짐·전도·좌굴이 생겨 대형사고로 직결', '② 사전 구조 안전성 검토와 설치·타설 상태 확인으로 붕괴 방지 품질 확보'],
  tree: { h: '붕괴 Mechanism', cols: [
      { h: '외력 발생', k: ['콘크리트 하중·측압', '작업하중', '거푸집 자중'] },
      { h: '하중 집중', k: ['응력 집중', '강성 부족', '설치 미흡'] },
      { h: '붕괴', k: ['처짐', '전도', '좌굴'] }],
    to: '거푸집 설치·타설 시 기준 미준수 → 붕괴' },
  blocks: [
    { h: '거푸집붕괴의 원인', subs: [
      { t: '일반 거푸집', fig: F.fFail,
        pts: ['몰림·편타설 집중하중', '동바리 좌굴·전도, 지반 침하'] },
      { t: 'Deck Plate', fig: F.fDeck,
        pts: ['End Closer 용접 불량', '걸침길이 50mm 부족', 'Span 4m 이상 처짐 미보강'] },
      { t: '설계·시공·관리',
        box: [ { h: '설계', k: ['하중 산정 미비', '부적합 자재'] }, { h: '시공', k: ['간격·결속 불량', '연결재·가새 누락'] }, { h: '관리', k: ['점검 부재', '존치 미준수'] } ],
        to: '복합 부실 → 붕괴' }
    ] },
    { h: '거푸집붕괴의 대책 (타설 전)', subs: [
      { t: '구조 안전성 검토',
        steps: ['하중검토: 24kN/㎥+0.4+2.5', '응력 산정: 수평 2%, 측압 W·H', '단면 크기·Support 간격 결정'] },
      { t: '동바리 설치기준', fig: F.fShore,
        pts: ['3.5m 초과 2m마다 수평연결재', '4m 초과 System 동바리', '받침판·연약지반 보강'] },
      { t: '거푸집 보강',
        box: [ { h: '측압 과대부위', k: ['경사·수평 보강재', '하부 보강재'] }, { h: 'Deck Plate', k: ['걸침 50mm 이상', '중간 동바리'] } ],
        to: '감독 시 설치 상태 점검' }
    ] },
    { h: '거푸집붕괴의 대책 (타설 중·후)', subs: [
      { t: '돌림·분할타설', fig: F.fPour,
        pts: ['수직 → 수평 부재 순서', '집중하중 방지·측압 감소'] },
      { t: '감시자 배치',
        steps: ['하부층 감시자 배치', '처짐·좌굴·틈새 상시 감시', '이상 시 즉시 타설 중지'] },
      { t: '존치기간·해체',
        box: [ { h: '존치', k: ['단층 2/3 fck', '다층 fck 이상'] }, { h: '해체', k: ['강도시험 확인', '단계적·대칭'] } ],
        to: '조기 해체에 의한 붕괴 방지' }
    ] }
  ],
  end: '거푸집 붕괴는 설계(검토)→조립(설치기준)→타설(하중·변형)→해체(존치) 전 단계 관리로 예방하고 필요 시 Smart 계측'
}
] };
})();
// ───────── 313 (전문가 손답안 구성) 기성콘크리트 말뚝 파손 원인 및 대책 ─────────
(function () {
var g = window.MO['141-3'], base = g.items.filter(function (i) { return i.no === 312; })[0] || {};
var T = '<svg viewBox="0 0 300 150">' +
  '<rect x="30" y="20" width="40" height="96" class="conc"/><path d="M36,20 L42,38 M50,20 L52,36 M62,20 L58,34" class="rd"/><path d="M30,70 L70,62" class="rd"/>' +
  '<rect x="130" y="20" width="40" height="96" class="conc"/><path d="M130,52 L170,52" class="rd"/><path d="M140,72 L142,104 M156,74 L154,108" class="rd"/>' +
  '<rect x="230" y="20" width="40" height="96" class="conc"/><path d="M240,116 L262,74" class="rd"/>' +
  '<text x="50" y="138" text-anchor="middle" class="s2">두부파손·전단</text>' +
  '<text x="150" y="138" text-anchor="middle" class="s2">횡·종방향 균열</text>' +
  '<text x="250" y="138" text-anchor="middle" class="s2 r">선단 분할</text>' +
  '<text x="150" y="12" text-anchor="middle" class="s2">말뚝머리 · 중간부 · 선단</text>' +
  '</svg>';
var V = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="30" x2="130" y2="30" class="ln"/>' +
  '<rect x="50" y="22" width="18" height="100" class="conc"/><line x1="59" y1="22" x2="80" y2="122" class="ln2 dash"/>' +
  '<text x="10" y="142" class="s2 r">경사 l/50 이하</text>' +
  '<circle cx="210" cy="56" r="20" class="bx"/><circle cx="226" cy="74" r="20" class="ln2 dash"/>' +
  '<line x1="210" y1="56" x2="226" y2="74" class="rd"/>' +
  '<text x="150" y="122" class="s2 r">위치 D/4·100mm 중 큰 값</text>' +
  '<text x="150" y="142" class="s2">항타 후 두부 확인</text>' +
  '</svg>';
var H = '<svg viewBox="0 0 300 150">' +
  '<rect x="60" y="14" width="80" height="16" class="bx3"/>' +
  '<rect x="66" y="32" width="68" height="8" class="bx2"/>' +
  '<rect x="80" y="42" width="40" height="104" class="conc"/>' +
  '<rect x="82" y="44" width="36" height="30" class="bx"/><rect x="82" y="110" width="36" height="30" class="bx"/>' +
  '<text x="150" y="27" class="s2">Hammer Cap</text>' +
  '<text x="150" y="46" class="s2">Cushion</text>' +
  '<text x="150" y="66" class="s2 r">9mm Plate 보강</text>' +
  '<text x="150" y="128" class="s2">상·하부 300mm</text>' +
  '</svg>';
var R = '<svg viewBox="0 0 300 150">' +
  '<line x1="30" y1="130" x2="200" y2="130" class="ar"/><line x1="30" y1="130" x2="30" y2="10" class="ar"/>' +
  '<polyline points="34,120 50,108 52,114 80,96 82,102 110,84 112,90 140,74 142,80 170,64 172,70 190,60" fill="none" class="rd"/>' +
  '<text x="34" y="20" class="s2">관입량</text>' +
  '<text x="120" y="146" class="s2">타격횟수</text>' +
  '<text x="200" y="56" class="s2">리바운드량</text>' +
  '<text x="200" y="86" class="s2 r">S = 총관입/10</text>' +
  '</svg>';
g.items.push({ no: 313, topic: '두부파손', ss: 18,
  q: '기성콘크리트 말뚝 시공 시 말뚝파손의 원인 및 대책에 대하여 설명하시오.',
  src: '전문가 손답안 구성 요약 (원인·형태 → 대책 7개)',
  tip: '전문가 손답안 구성: 원인(장비·파일·지반)+파손형태(머리·중간·선단) → 대책 7개를 기준 수치로',
  key: ['두부파손', '편타', '해머용량', '낙하고', 'Cushion 교체', '시항타', 'Rebound Check', '이음 정밀도'],
  wwh: base.wwh || ['기성말뚝 파손', '내력 확보', '장비·Cushion·정밀도'],
  flow: ['사전계획', '시항타', '장비·타격 관리', '수직도·Cushion', 'Rebound Check'],
  figT: '말뚝파손 원인 (장비·파일·지반)', svg: base.svg,
  read: base.read, code: '사·시·장·수·두·리·이 (대책 7)',
  ov: ['① 기성콘크리트 말뚝 파손은 타격공법 설치 시 말뚝 상부 균열인 두부파손이 대부분 → 내구성 저하',
       '② 상부구조물 구조 안전에 영향 → 파일·장비·지반조건을 사전 파악하여 파손 방지'],
  tree: { h: '말뚝파손의 원인', cols: [
      { h: '장비', k: ['해머용량 과다', '낙하고 과다', '쿠션재 두께 감소'] },
      { h: '파일', k: ['편타', '수직도 불량', '강도 부족'] },
      { h: '지반', k: ['전석층', '경사지반'] }],
    to: '장비·파일·지반 측면 미고려 시 말뚝 파손' },
  blocks: [
    { h: '말뚝파손의 원인 및 파손형태', subs: [
      { t: '장비 원인 (타격)', fig: base.blocks ? base.blocks[0].subs[0].fig : '', pts: ['해머용량·낙하고 과다', 'Cushion 두께 감소 → 두부 압괴'] },
      { t: '말뚝파손의 형태', fig: T, pts: ['말뚝머리: 두부파손·전단파괴', '중간부: 횡방향·종방향 균열', '선단(말뚝 끝): 분할'] }
    ] },
    { h: '말뚝파손 방지대책 (계획·장비)', subs: [
      { t: '사전계획 수립 철저',
        box: [ { h: '토질주상도 확인', k: ['지반 특성', '지하매설물'] }, { h: '적정공법 선정', k: ['타격·압입', 'Pre-boring·진동'] } ],
        to: '지반에 맞는 공법으로 타격 파손 예방' },
      { t: '시항타 기준 준수', fig: (base.blocks ? base.blocks[1].subs[0].fig : ''), pts: ['실제와 동일한 조건', '중단 없이 연속 항타', '시항타 기준값 준수'] },
      { t: '장비용량·타격기준',
        steps: ['적정 해머 용량 산정', '낙하고 관리: 타격에너지', '총 타격횟수 PHC 3,000회 이내'] }
    ] },
    { h: '말뚝파손 방지대책 (시공 관리)', subs: [
      { t: '수직도·위치오차', fig: V, pts: ['경사도 l/50 이하', '위치오차 D/4·100mm 중 큰 값 이하', '항타 후 Hammer·두부 수직도'] },
      { t: '두부보호·상하부 보강', fig: H, pts: ['Cushion 편마모 방지(두부파손 핵심)', '매 1본마다 두께·상태 점검', '합판 1/2 압축·해머쿠션 25% 감소 시 교체'] },
      { t: 'Rebound Check', fig: R, pts: ['토질별 10~20회 타격 평균 관입량', 'PHC 최종관입량 5mm 이상', '검사기록 = 관입량·파손 증거'] },
      { t: '이음부 시공 정밀도',
        steps: ['수직도·맞댐상태 확인', '용접(볼트) 체결', '개선 2mm·루트간격 4mm 이하'] }
    ] }
  ],
  end: '장비·파일·시공 측면 파손원인 분석·관리, 위치·수직도 오차 발생 시 보강타·기초보강으로 지지력 확보'
});
})();
