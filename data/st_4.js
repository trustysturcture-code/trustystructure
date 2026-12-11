// 스터디 우수답안 콘크리트·미장 — 형식: data/SCHEMA_WR.md
window.MO = window.MO || {};
(function () {
var F = {};
// ---------- 1401 초기균열 ----------
F.settle = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="50" width="260" height="90" class="conc"/>' +
  '<line x1="20" y1="38" x2="280" y2="38" class="ln2 dash"/>' +
  '<line x1="60" y1="24" x2="60" y2="46" class="ar"/>' +
  '<circle cx="120" cy="80" r="10" class="bx3"/>' +
  '<polyline points="120,50 115,58 122,66" class="rd"/>' +
  '<line x1="30" y1="132" x2="30" y2="104" class="ar"/>' +
  '<text x="150" y="32" class="s2">타설 초기 높이</text>' +
  '<text x="140" y="64" class="s2 r">침하균열</text>' +
  '<text x="136" y="96" class="s2">철근</text>' +
  '<text x="40" y="124" class="s2 bl">Bleeding</text>' +
  '</svg>';
F.vib = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="60" width="260" height="80" class="conc"/>' +
  '<line x1="20" y1="100" x2="280" y2="100" class="ln2 dash"/>' +
  '<line x1="70" y1="30" x2="70" y2="112" class="ln"/><line x1="150" y1="30" x2="150" y2="112" class="ln"/><line x1="230" y1="30" x2="230" y2="112" class="ln"/>' +
  '<line x1="70" y1="50" x2="230" y2="50" class="ln2"/>' +
  '<text x="110" y="44" text-anchor="middle" class="s2 r">500mm</text>' +
  '<text x="190" y="44" text-anchor="middle" class="s2 r">500mm</text>' +
  '<text x="26" y="84" class="s2">상층</text>' +
  '<text x="26" y="124" class="s2">하층</text>' +
  '<text x="222" y="130" text-anchor="end" class="s2 r">100mm 관입</text>' +
  '</svg>';
F.tamp = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="70" width="260" height="60" class="conc"/>' +
  '<line x1="120" y1="30" x2="170" y2="62" class="ln"/>' +
  '<rect x="150" y="62" width="50" height="8" class="bx3"/>' +
  '<line x1="210" y1="50" x2="250" y2="50" class="ar"/>' +
  '<polyline points="232,70 236,80 240,70" class="rd"/>' +
  '<text x="20" y="40" class="s2">Tamping 장비</text>' +
  '<text x="214" y="40" class="s2 r">초결 전</text>' +
  '<text x="30" y="110" class="s2">표면 균열 폐색</text>' +
  '</svg>';
F.wet = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="110" width="260" height="30" class="conc"/>' +
  '<line x1="60" y1="110" x2="60" y2="82" class="ln2"/><line x1="120" y1="110" x2="120" y2="82" class="ln2"/>' +
  '<path d="M30,110 Q60,60 90,110" class="ln2 dash"/><path d="M90,110 Q120,60 150,110" class="ln2 dash"/>' +
  '<line x1="170" y1="50" x2="258" y2="50" class="ln2 dash"/>' +
  '<rect x="250" y="50" width="8" height="60" class="bx2"/>' +
  '<text x="20" y="40" class="s2">살수·Mist 분무</text>' +
  '<text x="170" y="42" class="s2">햇빛가리개</text>' +
  '<text x="180" y="96" class="s2">바람막이</text>' +
  '</svg>';
// ---------- 1402 압송배관 막힘 ----------
F.pMech = '<svg viewBox="0 0 300 150">' +
  '<line x1="40" y1="20" x2="40" y2="130" class="ln"/><line x1="40" y1="130" x2="280" y2="130" class="ln"/>' +
  '<line x1="40" y1="40" x2="270" y2="128" class="rd"/>' +
  '<text x="48" y="18" class="s2">관내 압력</text>' +
  '<text x="60" y="38" class="s2 r">펌프측 최대</text>' +
  '<text x="26" y="147" class="s2">펌프</text>' +
  '<text x="120" y="147" class="s2">배관 길이</text>' +
  '<text x="250" y="147" class="s2">선단</text>' +
  '</svg>';
F.pDia = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="30" width="120" height="40" class="bx"/><rect x="172" y="30" width="110" height="40" class="bx"/>' +
  '<rect x="20" y="90" width="120" height="40" class="bx"/><rect x="172" y="90" width="110" height="40" class="bx"/>' +
  '<line x1="140" y1="50" x2="170" y2="50" class="ar"/><line x1="140" y1="110" x2="170" y2="110" class="ar"/>' +
  '<text x="80" y="55" text-anchor="middle" class="s2">골재 20·25mm</text>' +
  '<text x="227" y="55" text-anchor="middle" class="s2 r">관경 100mm↑</text>' +
  '<text x="80" y="115" text-anchor="middle" class="s2">골재 40mm</text>' +
  '<text x="227" y="115" text-anchor="middle" class="s2 r">관경 125mm↑</text>' +
  '</svg>';
F.pSim = '<svg viewBox="0 0 300 150">' +
  '<polyline points="250,130 60,130 60,100 250,100 250,70 60,70 60,40 250,40" class="ln"/>' +
  '<text x="80" y="26" class="s2">배관 길이별 Simulation</text>' +
  '<text x="258" y="134" class="s2">200m</text>' +
  '<text x="258" y="90" class="s2">450m</text>' +
  '<text x="258" y="46" class="s2 r">600m</text>' +
  '</svg>';
F.pMortar = '<svg viewBox="0 0 300 150">' +
  '<line x1="40" y1="20" x2="40" y2="130" class="ln"/><line x1="40" y1="130" x2="280" y2="130" class="ln"/>' +
  '<line x1="40" y1="130" x2="220" y2="40" class="ln2"/><line x1="40" y1="130" x2="220" y2="60" class="ln2"/>' +
  '<line x1="40" y1="130" x2="220" y2="80" class="ln2"/><line x1="40" y1="130" x2="220" y2="100" class="ln2"/>' +
  '<line x1="220" y1="30" x2="220" y2="130" class="ln2 dash"/>' +
  '<text x="48" y="18" class="s2">필요량 (L)</text>' +
  '<text x="226" y="44" class="s2 r">150A</text>' +
  '<text x="226" y="64" class="s2">125A</text>' +
  '<text x="226" y="84" class="s2">100A</text>' +
  '<text x="226" y="104" class="s2">75A</text>' +
  '<text x="120" y="147" class="s2">배관 길이 (m)</text>' +
  '</svg>';
// ---------- 1403 타설 전 관리·압송장비 ----------
F.zone = '<svg viewBox="0 0 300 150">' +
  '<rect x="30" y="30" width="60" height="70" class="bx"/><rect x="90" y="30" width="60" height="70" class="bx"/>' +
  '<rect x="150" y="30" width="60" height="70" class="bx"/><rect x="210" y="30" width="60" height="70" class="bx"/>' +
  '<text x="60" y="70" text-anchor="middle" class="b">1</text><text x="120" y="70" text-anchor="middle" class="b">2</text>' +
  '<text x="180" y="70" text-anchor="middle" class="b">3</text><text x="240" y="70" text-anchor="middle" class="b">4</text>' +
  '<line x1="40" y1="108" x2="200" y2="108" class="ar"/>' +
  '<rect x="230" y="116" width="40" height="20" class="bx3"/>' +
  '<text x="20" y="128" class="s2">먼 곳 → 가까운 곳</text>' +
  '<text x="186" y="133" class="s2">펌프</text>' +
  '</svg>';
F.pTab = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="20" width="260" height="110" class="bx"/>' +
  '<line x1="20" y1="60" x2="280" y2="60" class="ln"/><line x1="20" y1="95" x2="280" y2="95" class="ln2"/>' +
  '<line x1="150" y1="20" x2="150" y2="130" class="ln"/>' +
  '<text x="85" y="46" text-anchor="middle" class="s2">굵은골재 최대치수</text>' +
  '<text x="215" y="46" text-anchor="middle" class="s2">압송관 관경</text>' +
  '<text x="85" y="84" text-anchor="middle" class="s2">20·25mm</text>' +
  '<text x="215" y="84" text-anchor="middle" class="s2 r">100mm 이상</text>' +
  '<text x="85" y="118" text-anchor="middle" class="s2">40mm</text>' +
  '<text x="215" y="118" text-anchor="middle" class="s2 r">125mm 이상</text>' +
  '</svg>';
F.bend = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="118" width="260" height="22" class="conc"/>' +
  '<polyline points="80,10 80,110 200,110" class="ln"/>' +
  '<circle cx="80" cy="110" r="14" class="ln2 dash"/>' +
  '<line x1="80" y1="34" x2="40" y2="20" class="ln2"/>' +
  '<text x="96" y="40" class="s2">이탈방지 와이어</text>' +
  '<text x="96" y="66" class="s2">고무패킹</text>' +
  '<text x="104" y="96" class="s2 r">90° 곡관 = 직관 3~6m</text>' +
  '</svg>';
F.valve = '<svg viewBox="0 0 300 150">' +
  '<rect x="200" y="100" width="80" height="30" class="bx3"/>' +
  '<polyline points="200,110 150,110 150,30 60,30 60,140" class="ln"/>' +
  '<rect x="144" y="56" width="12" height="16" class="bx2"/>' +
  '<rect x="88" y="24" width="14" height="12" class="bx2"/>' +
  '<text x="70" y="16" class="s2">Diversion Valve</text>' +
  '<text x="70" y="58" class="s2 r">라인 분기</text>' +
  '<text x="162" y="68" class="s2">Shut Off Valve</text>' +
  '<text x="162" y="90" class="s2 r">낙하 방지</text>' +
  '<text x="222" y="147" class="s2">펌프카</text>' +
  '</svg>';
// ---------- 1404 서중콘크리트 ----------
F.cool = '<svg viewBox="0 0 300 150">' +
  '<line x1="20" y1="130" x2="280" y2="130" class="ln"/>' +
  '<path d="M40,130 Q150,40 260,130" class="ln2"/>' +
  '<line x1="150" y1="16" x2="150" y2="62" class="ln2"/>' +
  '<line x1="140" y1="66" x2="132" y2="78" class="ln2 dash"/><line x1="160" y1="66" x2="168" y2="78" class="ln2 dash"/>' +
  '<text x="160" y="30" class="s2">액체질소</text>' +
  '<text x="24" y="40" class="s2">차양막</text>' +
  '<text x="116" y="118" class="s2 r">골재 냉각</text>' +
  '</svg>';
F.haul = '<svg viewBox="0 0 300 150">' +
  '<rect x="10" y="60" width="60" height="30" class="bx"/><rect x="85" y="60" width="60" height="30" class="bx"/>' +
  '<rect x="160" y="60" width="60" height="30" class="bx"/><rect x="235" y="60" width="60" height="30" class="bx"/>' +
  '<line x1="70" y1="75" x2="83" y2="75" class="ar"/><line x1="145" y1="75" x2="158" y2="75" class="ar"/><line x1="220" y1="75" x2="233" y2="75" class="ar"/>' +
  '<line x1="40" y1="40" x2="190" y2="40" class="ln2"/><line x1="40" y1="40" x2="40" y2="58" class="ln2"/><line x1="190" y1="40" x2="190" y2="58" class="ln2"/>' +
  '<line x1="40" y1="110" x2="265" y2="110" class="ln2"/><line x1="40" y1="92" x2="40" y2="110" class="ln2"/><line x1="265" y1="92" x2="265" y2="110" class="ln2"/>' +
  '<text x="40" y="80" text-anchor="middle" class="s2">비빔</text>' +
  '<text x="115" y="80" text-anchor="middle" class="s2">현장도착</text>' +
  '<text x="190" y="80" text-anchor="middle" class="s2">타설시작</text>' +
  '<text x="265" y="80" text-anchor="middle" class="s2">타설종료</text>' +
  '<text x="115" y="32" text-anchor="middle" class="s2">90분 (KS F 4009)</text>' +
  '<text x="152" y="130" text-anchor="middle" class="s2 r">25°C↑ 90분 / 미만 120분</text>' +
  '</svg>';
F.preWet = '<svg viewBox="0 0 300 150">' +
  '<rect x="40" y="20" width="30" height="100" class="conc"/>' +
  '<rect x="70" y="100" width="210" height="20" class="conc"/>' +
  '<line x1="210" y1="50" x2="210" y2="94" class="ar"/><line x1="250" y1="50" x2="250" y2="94" class="ar"/>' +
  '<line x1="86" y1="76" x2="72" y2="96" class="ld"/>' +
  '<text x="90" y="40" class="s2">거푸집·철근 살수</text>' +
  '<text x="90" y="76" class="s2 r">시공이음부 습윤</text>' +
  '<text x="90" y="141" class="s2">기타설 콘크리트</text>' +
  '</svg>';
F.pipeC = '<svg viewBox="0 0 300 150">' +
  '<polyline points="260,30 40,30 40,70 240,70 240,110 30,110" class="ln"/>' +
  '<line x1="292" y1="30" x2="264" y2="30" class="ar"/><line x1="30" y1="110" x2="10" y2="110" class="ar"/>' +
  '<text x="170" y="20" class="s2">냉각수 유입</text>' +
  '<text x="80" y="96" class="s2">콘크리트 내부</text>' +
  '<text x="10" y="136" class="s2">배출</text>' +
  '</svg>';
// ---------- 1405 바닥미장 균열 ----------
F.base = '<svg viewBox="0 0 300 150">' +
  '<path d="M70,30 L230,30 L280,130 L20,130 Z" class="ln2"/>' +
  '<polyline points="175,62 180,70 186,60 192,70" class="rd"/>' +
  '<text x="150" y="20" class="s2">물축임 (1일 전)</text>' +
  '<text x="80" y="70" class="s2">레이턴스 제거</text>' +
  '<text x="110" y="110" class="s2 r">돌출부 제거</text>' +
  '</svg>';
F.layer = '<svg viewBox="0 0 300 150">' +
  '<line x1="20" y1="30" x2="220" y2="30" class="ln"/>' +
  '<rect x="20" y="32" width="200" height="30" class="bx"/>' +
  '<circle cx="70" cy="50" r="5" class="ln2"/><circle cx="130" cy="50" r="5" class="ln2"/><circle cx="190" cy="50" r="5" class="ln2"/>' +
  '<rect x="20" y="62" width="200" height="30" class="bx2"/>' +
  '<rect x="20" y="92" width="200" height="10" class="bx3"/>' +
  '<rect x="20" y="102" width="200" height="30" class="conc"/>' +
  '<text x="20" y="20" class="s2 r">평활도 7mm/3m</text>' +
  '<text x="228" y="52" class="s2">마감 40mm</text>' +
  '<text x="228" y="82" class="s2">경량기포</text>' +
  '<text x="228" y="104" class="s2">차음재</text>' +
  '<text x="228" y="126" class="s2">Slab</text>' +
  '</svg>';
F.corner = '<svg viewBox="0 0 300 150">' +
  '<polyline points="20,40 150,40 150,140" class="ln"/>' +
  '<line x1="115" y1="44" x2="115" y2="80" class="ln2"/><line x1="125" y1="44" x2="125" y2="80" class="ln2"/>' +
  '<line x1="135" y1="44" x2="135" y2="80" class="ln2"/><line x1="145" y1="44" x2="145" y2="80" class="ln2"/>' +
  '<line x1="110" y1="50" x2="146" y2="50" class="ln2"/><line x1="110" y1="60" x2="146" y2="60" class="ln2"/>' +
  '<line x1="110" y1="70" x2="146" y2="70" class="ln2"/><line x1="110" y1="80" x2="146" y2="80" class="ln2"/>' +
  '<text x="160" y="30" class="s2">벽체 모서리</text>' +
  '<text x="160" y="80" class="s2">인장응력 집중</text>' +
  '<text x="60" y="106" class="s2 r">Wire Mesh</text>' +
  '</svg>';
F.level = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="110" width="260" height="30" class="conc"/>' +
  '<rect x="60" y="60" width="220" height="50" class="bx"/>' +
  '<rect x="40" y="60" width="20" height="50" class="bx2"/>' +
  '<line x1="200" y1="56" x2="200" y2="110" class="ln"/>' +
  '<circle cx="110" cy="100" r="6" class="ln2"/><circle cx="150" cy="100" r="6" class="ln2"/>' +
  '<text x="206" y="54" class="s2">레벨봉</text>' +
  '<text x="70" y="82" class="s2 r">두께 40~50mm</text>' +
  '<text x="206" y="100" class="s2">피복 확보</text>' +
  '</svg>';

// ---------- 큰 그림 (480x280) ----------
var SVG1 = '<svg viewBox="0 0 480 280">' +
  '<line x1="20" y1="240" x2="470" y2="240" class="ln"/>' +
  '<rect x="20" y="130" width="280" height="110" class="conc"/>' +
  '<line x1="20" y1="112" x2="300" y2="112" class="ln2 dash"/>' +
  '<line x1="60" y1="114" x2="60" y2="128" class="ar"/>' +
  '<circle cx="100" cy="160" r="11" class="bx3"/>' +
  '<polyline points="100,130 95,138 102,146" class="rd"/>' +
  '<line x1="190" y1="126" x2="190" y2="96" class="ar"/><line x1="230" y1="126" x2="230" y2="96" class="ar"/><line x1="270" y1="126" x2="270" y2="96" class="ar"/>' +
  '<polyline points="210,130 214,142 218,130" class="rd"/><polyline points="250,130 254,144 258,130" class="rd"/>' +
  '<line x1="150" y1="222" x2="150" y2="172" class="ar"/>' +
  '<rect x="360" y="50" width="40" height="190" class="conc"/>' +
  '<path d="M408,50 L408,120 Q432,150 408,180 L408,240" class="ln2"/>' +
  '<polyline points="372,130 380,140 374,150" class="rd"/>' +
  '<line x1="110" y1="76" x2="102" y2="126" class="ld"/>' +
  '<text x="24" y="106" class="s2">타설 초기 높이</text>' +
  '<text x="80" y="70" class="r">침하균열</text>' +
  '<text x="170" y="70" class="r">소성수축균열</text>' +
  '<text x="282" y="96" class="s2">수분 증발</text>' +
  '<text x="118" y="178" class="s2">철근</text>' +
  '<text x="160" y="214" class="s2 bl">Bleeding</text>' +
  '<text x="380" y="262" text-anchor="middle" class="s2">거푸집 변형</text>' +
  '<text x="70" y="156" class="n">①</text><text x="226" y="164" class="n">②</text><text x="440" y="156" class="n">③</text>' +
  '</svg>';
var SVG2 = '<svg viewBox="0 0 480 280">' +
  '<line x1="20" y1="250" x2="470" y2="250" class="ln"/>' +
  '<rect x="40" y="70" width="160" height="180" class="ln2"/>' +
  '<line x1="40" y1="130" x2="200" y2="130" class="ln2 dash"/><line x1="40" y1="190" x2="200" y2="190" class="ln2 dash"/>' +
  '<rect x="330" y="222" width="70" height="28" class="bx3"/>' +
  '<polyline points="330,236 250,236 250,60 120,60 120,78" class="ln"/>' +
  '<circle cx="250" cy="60" r="14" class="ln2 dash"/><circle cx="250" cy="236" r="14" class="ln2 dash"/>' +
  '<text x="270" y="40" class="s2 r">Slump 과소·W/C 부족</text>' +
  '<text x="270" y="82" class="s2">다수·급격한 굴곡</text>' +
  '<text x="262" y="150" class="s2">관내 재료분리</text>' +
  '<text x="262" y="176" class="s2">압송관 직경 부적정</text>' +
  '<text x="330" y="210" class="s2">Screen 미설치</text>' +
  '<text x="330" y="272" class="s2">출력 부족·고장</text>' +
  '<text x="54" y="104" class="s2">초고층</text>' +
  '<text x="150" y="50" class="n">①</text><text x="222" y="120" class="n">②</text><text x="410" y="244" class="n">③</text>' +
  '</svg>';
var SVG3 = '<svg viewBox="0 0 480 280">' +
  '<line x1="20" y1="200" x2="470" y2="200" class="ln"/>' +
  '<rect x="150" y="200" width="180" height="60" class="bx"/>' +
  '<rect x="180" y="60" width="120" height="140" class="ln2"/>' +
  '<line x1="180" y1="130" x2="300" y2="130" class="ln2 dash"/>' +
  '<line x1="260" y1="46" x2="260" y2="60" class="ln"/><line x1="260" y1="36" x2="220" y2="36" class="ln"/><line x1="260" y1="36" x2="260" y2="46" class="ln"/>' +
  '<rect x="40" y="176" width="70" height="24" class="bx3"/>' +
  '<polyline points="110,192 316,192 316,46 262,46" class="ln"/>' +
  '<polyline points="140,192 140,244 172,244" class="ln"/>' +
  '<text x="196" y="30" class="s2">CPB</text>' +
  '<text x="326" y="120" class="s2">압송관 (상향)</text>' +
  '<text x="30" y="262" class="s2">압송관 (하향)</text>' +
  '<text x="50" y="168" class="s2">펌프카</text>' +
  '<text x="214" y="100" class="s2">고층부</text>' +
  '<text x="214" y="168" class="s2">저층부</text>' +
  '<text x="214" y="236" class="s2">지하층</text>' +
  '<text x="276" y="30" class="n">①</text><text x="326" y="84" class="n">②</text><text x="114" y="232" class="n">③</text>' +
  '</svg>';
var SVG4 = '<svg viewBox="0 0 480 280">' +
  '<rect x="20" y="20" width="200" height="40" class="bx"/>' +
  '<line x1="280" y1="20" x2="280" y2="90" class="ln"/><line x1="280" y1="90" x2="460" y2="90" class="ln"/>' +
  '<path d="M290,28 Q320,80 450,84" class="rd"/>' +
  '<line x1="120" y1="60" x2="120" y2="130" class="ln2"/><line x1="80" y1="130" x2="380" y2="130" class="ln2"/>' +
  '<line x1="80" y1="130" x2="80" y2="178" class="ar"/><line x1="230" y1="130" x2="230" y2="178" class="ar"/><line x1="380" y1="130" x2="380" y2="178" class="ar"/>' +
  '<rect x="20" y="180" width="120" height="36" class="bx2"/><rect x="170" y="180" width="120" height="36" class="bx2"/><rect x="320" y="180" width="120" height="36" class="bx2"/>' +
  '<text x="120" y="46" text-anchor="middle" class="b">고온 → 급격한 수화</text>' +
  '<text x="286" y="14" class="s2">공기량</text>' +
  '<text x="440" y="108" class="s2">온도</text>' +
  '<text x="290" y="122" class="s2 r">10°C↑ → 공기량 20%↓</text>' +
  '<text x="80" y="204" text-anchor="middle">장기강도 저하</text>' +
  '<text x="230" y="204" text-anchor="middle">균열 발생</text>' +
  '<text x="380" y="204" text-anchor="middle">Slump 저하</text>' +
  '<text x="226" y="48" class="n">①</text><text x="380" y="58" class="n">②</text><text x="446" y="206" class="n">③</text>' +
  '</svg>';
var SVG5 = '<svg viewBox="0 0 480 280">' +
  '<rect x="120" y="20" width="240" height="110" class="ln2"/>' +
  '<line x1="20" y1="250" x2="120" y2="130" class="ln2"/><line x1="460" y1="250" x2="360" y2="130" class="ln2"/>' +
  '<line x1="20" y1="250" x2="460" y2="250" class="ln"/>' +
  '<rect x="210" y="40" width="60" height="40" class="bx"/>' +
  '<line x1="240" y1="80" x2="220" y2="150" class="ld"/>' +
  '<polyline points="90,200 100,210 96,220 108,232" class="rd"/>' +
  '<polyline points="230,190 240,196 236,204 250,210" class="rd"/>' +
  '<path d="M300,160 L420,160 Q440,175 420,190 L300,190" class="ln2 dash"/>' +
  '<polyline points="320,175 350,171 380,178" class="rd"/>' +
  '<line x1="80" y1="258" x2="96" y2="234" class="ld"/><line x1="230" y1="258" x2="240" y2="212" class="ld"/><line x1="366" y1="258" x2="356" y2="180" class="ld"/>' +
  '<text x="280" y="110" class="s2">직사광선</text>' +
  '<text x="130" y="60" class="s2">통풍</text>' +
  '<text x="300" y="150" class="s2">온수파이프</text>' +
  '<text x="40" y="272" class="s2 r">건조수축균열</text>' +
  '<text x="190" y="272" class="s2 r">소성수축균열</text>' +
  '<text x="340" y="272" class="s2 r">침하균열</text>' +
  '<text x="180" y="70" class="n">①</text><text x="112" y="204" class="n">②</text><text x="420" y="150" class="n">③</text>' +
  '</svg>';

// ---------- 1406 콘크리트 구조물 누수 (NotebookLM 스터디 답안) ----------
F.lkJoint = '<svg viewBox="0 0 300 150">' +
  '<rect x="40" y="70" width="220" height="40" class="conc"/>' +
  '<rect x="150" y="10" width="40" height="60" class="conc"/>' +
  '<line x1="150" y1="70" x2="150" y2="110" class="ln2 dash"/>' +
  '<line x1="150" y1="76" x2="150" y2="104" class="rd"/>' +
  '<rect x="164" y="64" width="12" height="6" class="bx3"/>' +
  '<line x1="200" y1="34" x2="174" y2="62" class="ld"/>' +
  '<line x1="140" y1="122" x2="70" y2="122" class="ar"/><line x1="160" y1="122" x2="230" y2="122" class="ar"/>' +
  '<text x="204" y="34" class="s2 r">지수재</text>' +
  '<text x="158" y="96" class="s2 r">지수판</text>' +
  '<text x="100" y="142" text-anchor="middle" class="s2">2차 타설</text>' +
  '<text x="200" y="142" text-anchor="middle" class="s2">1차 타설</text>' +
  '</svg>';
F.lkTie = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="10" width="30" height="110" class="bx2"/>' +
  '<rect x="50" y="10" width="24" height="110" class="conc"/>' +
  '<line x1="78" y1="10" x2="78" y2="120" class="ln"/>' +
  '<line x1="78" y1="30" x2="104" y2="30" class="ln2"/><line x1="78" y1="60" x2="104" y2="60" class="ln2"/><line x1="78" y1="90" x2="104" y2="90" class="ln2"/>' +
  '<line x1="82" y1="40" x2="200" y2="120" class="ln"/>' +
  '<rect x="20" y="120" width="260" height="10" class="conc"/>' +
  '<line x1="62" y1="112" x2="62" y2="128" class="rd"/>' +
  '<line x1="150" y1="30" x2="108" y2="30" class="ld"/>' +
  '<line x1="96" y1="142" x2="66" y2="128" class="ld"/>' +
  '<text x="154" y="35" class="s2">합벽타이</text>' +
  '<text x="154" y="62" class="s2 r">측압 지지</text>' +
  '<text x="22" y="146" class="s2">CIP</text>' +
  '<text x="100" y="146" class="s2 r">지수판</text>' +
  '<text x="230" y="146" class="s2">기초</text>' +
  '</svg>';
F.lkSleeve = '<svg viewBox="0 0 300 150">' +
  '<rect x="130" y="10" width="40" height="130" class="conc"/>' +
  '<rect x="20" y="62" width="260" height="26" class="bx"/>' +
  '<rect x="170" y="48" width="6" height="54" class="bx2"/>' +
  '<rect x="176" y="54" width="10" height="8" class="bx3"/><rect x="176" y="88" width="10" height="8" class="bx3"/>' +
  '<line x1="176" y1="40" x2="176" y2="48" class="bl"/><line x1="176" y1="102" x2="176" y2="140" class="bl"/>' +
  '<line x1="112" y1="22" x2="168" y2="48" class="ld"/>' +
  '<line x1="214" y1="42" x2="186" y2="56" class="ld"/>' +
  '<line x1="86" y1="116" x2="130" y2="90" class="ld"/>' +
  '<line x1="208" y1="124" x2="180" y2="124" class="ld"/>' +
  '<text x="10" y="22" class="s2">Flange Sleeve</text>' +
  '<text x="216" y="40" class="s2 r">코킹</text>' +
  '<text x="10" y="128" class="s2">Back-up재</text>' +
  '<text x="212" y="128" class="s2 bl">도막방수</text>' +
  '</svg>';
F.lkDrain = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="10" width="14" height="103" class="conc"/>' +
  '<rect x="34" y="95" width="250" height="18" class="conc"/>' +
  '<polyline points="34,80 193,94" class="bl"/><polyline points="207,94 284,86" class="bl"/>' +
  '<rect x="193" y="86" width="14" height="50" class="bx2"/>' +
  '<line x1="80" y1="74" x2="150" y2="80" class="ar"/><line x1="270" y1="76" x2="230" y2="80" class="ar"/>' +
  '<line x1="200" y1="46" x2="200" y2="84" class="ld"/>' +
  '<text x="40" y="24" class="s2">파라펫</text>' +
  '<text x="150" y="20" class="s2 r">30mm 낮게 설치</text>' +
  '<text x="150" y="40" class="s2">반경 300mm 구배</text>' +
  '<text x="212" y="146" class="s2 bl">도막방수 보강</text>' +
  '</svg>';
F.lkPond = '<svg viewBox="0 0 300 150">' +
  '<rect x="30" y="20" width="14" height="110" class="conc"/><rect x="256" y="20" width="14" height="110" class="conc"/>' +
  '<rect x="30" y="116" width="240" height="14" class="conc"/>' +
  '<line x1="44" y1="70" x2="256" y2="70" class="bl"/><line x1="44" y1="80" x2="256" y2="80" class="bl dash"/>' +
  '<line x1="150" y1="70" x2="150" y2="116" class="ln2"/>' +
  '<rect x="100" y="116" width="12" height="14" class="bx3"/>' +
  '<line x1="66" y1="34" x2="46" y2="110" class="ld"/>' +
  '<text x="180" y="60" class="s2 bl">담수</text>' +
  '<text x="158" y="104" class="s2 r">5cm 이상</text>' +
  '<text x="40" y="146" class="s2">드레인 밀봉</text>' +
  '<text x="68" y="34" class="s2">모서리·이음부 체크</text>' +
  '</svg>';

window.MO['st4'] = { title: '스터디 우수답안 · 콘크리트·미장', items: [
  // ===== 1401 =====
  { no: 1401, topic: '초기균열', ss: 35,
    q: '콘크리트 타설 후 경화하기 전에 발생하는 콘크리트의 수축균열(Shrinkage Crack)의 종류 및 그 각각의 원인과 대책을 설명하시오.',
    src: '스터디 우수답안 요약 (구성: 개요 → 종류 그림 → 원인 3종 → 대책 공통·침하·소성수축 → 결론)',
    tip: '종류 3가지(침하·소성수축·거푸집 변형)를 그림 1개로 → 원인 각각 → 대책은 공통사항 + 종류별',
    key: ['침하균열', '소성수축균열', '거푸집 변형 균열', 'Bleeding < 증발속도', 'Tamping', '진동봉 간격 500mm·100mm 관입', '타설속도 30분당 1~1.5m', '습윤·피막 양생'],
    wwh: ['경화 전 초기 수축균열', '내구성·강도 저하', '배합·타설·양생 단계 관리'],
    flow: ['타설', 'Bleeding·침하', '수분 증발', '인장응력', '균열 발생'],
    figT: '경화 전 수축균열의 종류 (침하·소성수축·거푸집 변형)', svg: SVG1,
    read: '①Bleeding으로 상면 침하, 철근 위 침하균열 → ②증발이 블리딩보다 빨라 소성수축균열 → ③거푸집 변형으로 균열',
    code: '침·소·거 / 공통 W/B·Slump·주변공정 / 침 다짐·Tamping·속도 / 소 습윤·피막 / 거 강성·감시',
    ov: ['① 경화 전 초기균열은 침하균열·소성수축균열·거푸집 변형 균열 등 → 내구성·강도에 악영향',
         '② 재료·시공·양생 단계별 원인을 파악하고 방지대책을 수립하여 균열 발생 최소화'],
    tree: { h: '경화 전 수축균열의 원인', cols: [
        { h: '침하균열', k: ['Bleeding 상면 침하', '철근 위 구속', '단위수량 과다'] },
        { h: '소성수축균열', k: ['증발 > Bleeding', '건조·바람', '고강도·고유동'] },
        { h: '거푸집 변형', k: ['거푸집 누수·변형', '지보공 침하', '바람·진동'] }],
      to: 'Bleeding·급속 증발·거푸집 변형 → 경화 전 균열' },
    blocks: [
      { h: '경화 전 수축균열의 종류별 원인', subs: [
        { t: '침하균열', fig: F.settle, pts: ['Bleeding → 상면 침하', '철근·단차부 구속 → 인장균열'] },
        { t: '소성수축균열', steps: ['Bleeding < 증발속도', '수분 손실', '체적 감소 → 소성수축균열'] },
        { t: '거푸집 변형 균열', steps: ['바람 → 데크 진동·지보공 변형', '경화 전 하중 변화 → 인장응력', '국부 단차·장방향 균열'] }
      ] },
      { h: '방지대책 (공통·침하균열)', subs: [
        { t: '공통사항',
          box: [ { h: '배합', k: ['W/B 낮게', 'Slump 낮은 배합'] }, { h: '혼화제', k: ['AE제·감수제', '적정 배합·시험'] }, { h: '주변 공정', k: ['항타·진동 작업 금지', '최소 거리 이격'] } ],
          to: '배합 + 주변 공정 관리로 초기균열 공통 억제' },
        { t: '진동다짐 기준 준수', fig: F.vib, pts: ['진동봉 간격 500mm 이하', '하층 100mm 정도 관입', '시멘트 풀이 표면에 뜰 때까지'] },
        { t: 'Tamping 실시', fig: F.tamp, pts: ['초결 전 Tamping으로 균열 제거', '나무흙손·쇠흙손·피니셔', '과도한 Tamping 금지 → 재료분리'] },
        { t: '타설 높이·속도', steps: ['타설속도: 30분당 1~1.5m', '낙하높이 1.5m 이하', '벽·기둥 침하 후 슬래브 타설'] }
      ] },
      { h: '방지대책 (소성수축·거푸집 변형)', subs: [
        { t: '습윤양생·바람막이', fig: F.wet, pts: ['표면 Mist 분무·수시 살수', '햇빛가리개·바람막이 → 풍속 저하'] },
        { t: '피막 양생', box: [ { h: '피막', k: ['PE 필름·양생포', '피막양생제 도포'] }, { h: '보온', k: ['이중 버블시트', 'Sponge Roll'] } ],
          to: '표면 수분증발·급격한 온도저하 방지' },
        { t: '거푸집·동바리 강성', box: [ { h: '거푸집', k: ['강성·긴결 확보', '누수 방지 실링'] }, { h: '동바리', k: ['지반 침하 방지', '타설 중 변형 감시'] } ],
          to: '경화 전 거푸집 변형·침하 → 즉시 보정' }
      ] }
    ],
    end: '배합·타설·양생 단계별 관리 + IoT 센서(내부온도·수분) 연계 자동분무·차광막으로 초기균열 예방'
  },
  // ===== 1402 =====
  { no: 1402, topic: '압송관 막힘', ss: 31,
    q: '초고층 콘크리트 타설시 배관의 막힘 현상 원인과 방지대책에 대하여 설명하시오.',
    src: '스터디 우수답안 요약 (구성: 개요 → 위치별 원인 그림·3분류 → 대책 9개 → 결론, Mechanism·막힘 시 조치 보충)',
    tip: '초고층(고압·장거리) 특성 + 원인 3분류(재료·배합/배관·장비/시공·환경) → 대책을 배합·장비·배관·선송·관리 순',
    key: ['Plug 현상', '수분 탈수·재료분리', '굵은골재 25mm 이하', 'W/B 40~65%', 'Slump 120~180mm', '관경 100·125mm', '선송 Mortar 30~40% 고강도', '역압송·배관 청소'],
    wwh: ['압송배관 막힘(Plug)', '공기지연·품질저하', '배합·장비·배관 관리'],
    flow: ['수분·골재 분리', '압송부하 증가', '관내 유동 불가', 'Plug 발생'],
    figT: '초고층 압송배관 막힘 원인 (위치별)', svg: SVG2,
    read: '①Slump 과소·W/C 부족 콘크리트 → ②굴곡부·장거리 배관에서 탈수·재료분리 → ③압송부하 증가, 출력 부족 시 Plug',
    code: '원인 재·배·시 / 대책 배합·장비·배관·Simul·설치·선송·노후·기후·전후',
    ov: ['① 배관 막힘(Plug)은 수분증발·Slump 저하로 유동성을 잃어 배관 내부가 폐색되는 현상',
         '② 초고층은 고압·장거리 압송으로 공기지연·품질저하 위험 → 원인별 대책 필요'],
    tree: { h: '압송배관 막힘 원인', cols: [
        { h: '재료·배합', k: ['Slump 과소', 'W/C 부족', 'S/a 과소·과대'] },
        { h: '배관·장비', k: ['다수·급격한 굴곡', '이물질·Screen 미설치', '관경 부적정'] },
        { h: '시공·환경', k: ['장시간 정지', '한중 동결', '서중 건조'] }],
      to: '수분 탈수·재료분리 → 압송부하 증가 → Plug' },
    blocks: [
      { h: '막힘 원인 (Mechanism·징후)', subs: [
        { t: '관내 압력 분포', fig: F.pMech, pts: ['펌프측 최대 압력 → 선단 0', '수분·페이스트 분리 → 압송부하 증가'] },
        { t: '막힘 징후', steps: ['압송압력 급상승', '배관 맥동(Surging) 증가', '즉시 압송 중지·점검'] }
      ] },
      { h: '방지대책 (배합·장비·배관)', subs: [
        { t: '배합 검토·변경',
          box: [ { h: '골재', k: ['굵은골재 25mm 이하', '잔골재 조립률 낮게'] }, { h: 'W/B·Slump', k: ['W/B 40~65%', 'Slump 120~180mm'] } ],
          to: '시공성 범위 내 Slump 크게 → 압송성 확보' },
        { t: '적정 장비 선정', steps: ['발생압력: 배관 전체길이·이음 개수', '시간당 타설량: 작업효율 고려', '장비출력 = 0.04×타설량×압력'] },
        { t: '적정 배관 선정', fig: F.pDia, pts: ['굵은골재 20·25mm → 100mm 이상', '굵은골재 40mm → 125mm 이상'] },
        { t: '배관 Simulation', fig: F.pSim, pts: ['배관 길이별 Simulation', '유동성·작업성 확인, 곡선부 부하', '굴곡부 최소화·짧고 직선 배관'] }
      ] },
      { h: '방지대책 (타설·관리)', subs: [
        { t: '선송 Mortar 타설', fig: F.pMortar, pts: ['사용 콘크리트보다 강도 30~40% 높게', '배관 내 부착량 고려 3배 정도', '윤활작용 → 압송부하 저감'] },
        { t: '기후·환경 조건 관리',
          box: [ { h: '서중', k: ['배관 햇빛가리개', '타설온도 35°C 이하'] }, { h: '한중', k: ['배관 보온재', '동해 방지'] } ],
          to: '온도에 의한 배관 폐색 억제' },
        { t: '배관 전·후 관리', steps: ['타설 전: 이물질 확인·호퍼 Screen', '막힘 시: 역압송 2~3회', '해소 안 되면 배관 분리·청소', '타설 후: 역타설 운전 잔여물 제거'] }
      ] }
    ],
    end: '콘크리트 수분관리 + 재료·배관·장비·환경 관리로 Plug 예방, IoT 압력 모니터링으로 막힘 조기 감지'
  },
  // ===== 1403 =====
  { no: 1403, topic: '타설 전 관리·압송장비', ss: 30,
    q: '타설 전 관리사항 및 압송장비 운용방법에 대하여 설명하시오.',
    src: '스터디 우수답안 요약 (구성: 개요·위치별 압송 그림 → 타설 전 관리사항 → 압송장비 선정·설치·유지관리 → 결론, 압력손실 기준 보충)',
    tip: '대제목 2개(타설 전 관리사항 / 압송장비 운용방법) 그대로 → 위치별 압송 그림 + 장비선정 3단계·배관표·밸브',
    key: ['위치별 타설구획', '거푸집·철근·타설부위', '발생압력→타설량→출력', '0.04×타설량×압력', '관경 100·125mm', '관두께 고압 7.1mm·저압 4mm', 'Shut Off·Diversion Valve', '수평거리 10~15%', '시험압송'],
    wwh: ['고층·대형화 압송 콘크리트', '장거리·고압 압송 → 품질·안전', '타설 전 준비 + 장비 선정·운용'],
    flow: ['타설 준비', '타설구획 결정', '장비 선정', '배관 설치', '시험압송·유지관리'],
    figT: '위치별 콘크리트 압송 및 타설관리', svg: SVG3,
    read: '①고층부는 CPB로 분배 타설 → ②상향 압송관은 고압·장거리, 장비·관두께 선정 → ③지하층 하향 압송은 자유낙하 방지',
    code: '전: 준비(거·철·부)·구획·계획 / 운: 선정(압·량·출)·배관(관경·두께)·설치(곡·밸·상하)·유지(시험·계절)',
    ov: ['① 건축물 고층화·대형화로 콘크리트 압송 고압·장거리화 → 압송장비의 체계적 운용 요구',
         '② 타설 전 철저한 사전 준비와 압송부하 관리로 콘크리트 품질·시공성·안전 확보'],
    tree: { h: '타설 준비 사항', cols: [
        { h: '거푸집·지보공', k: ['치수·선형 유지', '청소상태 확인', '지보공 안전성'] },
        { h: '철근', k: ['이음길이·순간격', '피복두께 확보', '결속상태 확인'] },
        { h: '타설 부위', k: ['시공이음부 처리', '매립물 고정 확인', '전기배관 매립'] }],
      to: '시방·구조검토 사항 준수로 품질·안전 확보' },
    blocks: [
      { h: '타설 전 관리사항', subs: [
        { t: '타설 구획 결정',
          box: [ { h: '검토 항목', k: ['장비 타설능력', '거푸집 전용계획', '건축물 형상·인력'] }, { h: '결정', k: ['구획 작을수록 유리', '공정·품질 확보'] } ],
          to: '타설구획·순서 결정 → Cold Joint 방지' },
        { t: '타설 계획·공정', fig: F.zone, pts: ['구획·층별 타설량 검토', '타설 순서: 먼 곳 → 가까운 곳', 'Cold Joint 방지계획 수립'] },
        { t: '구조·거푸집·동바리', steps: ['고층부 수평력·진동 검토', '반복 타설 누적하중 검토', '슬래브·코어벽 지지 검토'] }
      ] },
      { h: '압송장비 운용방법 (선정·배관)', subs: [
        { t: '압송장비 선정', steps: ['발생압력: 배관길이·이음 개수', '시간당 타설량: 작업효율 75%', '장비출력: 0.04×타설량×압력'] },
        { t: '배관 선정 (관경·두께)', fig: F.pTab, pts: ['관두께: 고압 7.1mm·저압 4mm 이상', '일반: 관경 125mm·두께 4mm·3m'] },
        { t: '압력손실 산정',
          box: [ { h: '배관', k: ['수직관 1bar/4m', 'Friction 1bar/100m'] }, { h: '곡관', k: ['90° 1bar/1ea', '45° 1bar/2ea'] }, { h: '기타', k: ['초기 배출 20bar', 'CPB 6bar'] } ],
          to: '배관길이·이음 개수 고려 소요압력 합산' }
      ] },
      { h: '압송장비 운용방법 (설치·유지관리)', subs: [
        { t: '굴곡관 사용 최소화', fig: F.bend, pts: ['이탈방지 와이어·고무패킹 → 누출 방지', '90° 곡관 1개 = 직관 3~6m 저항', '하부 곡관 사용 최소화'] },
        { t: 'Valve 조립부 관리', fig: F.valve, pts: ['Shut Off: 낙하 방지', 'Diversion: 타설라인 분기', '펌프 가까울수록 두꺼운 배관'] },
        { t: '상향·하향 수직관', steps: ['상향: 수평거리 = 수직의 10~15%', '상향: S형 배관 지양 → 압력 저감', '하향: 펌프 정지 시 폐쇄', '하향: 자유낙하·재료분리 방지'] },
        { t: '시험압송·계절 관리',
          box: [ { h: '시험압송', k: ['펌프 상태·압송부하', '배관 두께 정기 측정'] }, { h: '계절', k: ['서중: 햇빛가리개', '한중: 배관 보온·열선'] } ],
          to: '초고층·장거리 타설 전 압송부하 사전 확인' }
      ] }
    ],
    end: '현장 여건에 맞는 압송장비 적정 용량 선정과 배관 유지관리, 압송압력 모니터링으로 품질·안전 확보'
  },
  // ===== 1404 =====
  { no: 1404, topic: '서중콘크리트', ss: 38,
    q: '서중콘크리트 시공 시 발생하는 영향과 각종 재료준비, 운반, 타설, 양생과정에 대하여 설명하시오.',
    src: '스터디 우수답안 요약 (구성: 개요 → 영향 → 재료준비 → 운반 → 타설 → 양생 → 결론 현장사례)',
    tip: '출제 항목 5개(영향·재료준비·운반·타설·양생) 순서 그대로 → 적용기준 25°C·30°C, 운반 90분, 타설온도 35°C 이하',
    key: ['일평균 25°C 초과', '일최고 30°C 초과', 'Pre-cooling', '중용열 시멘트', 'KS F 4009 90분', '25°C 이상 90분·미만 120분', '타설 장소 35°C 이하', '선송 Mortar', 'Pipe-cooling'],
    wwh: ['고온기 타설 콘크리트', 'Slump 저하·급격한 증발 → 품질 저하', '재료·운반·타설·양생 관리'],
    flow: ['재료 준비(Pre-cooling)', '운반시간 관리', '타설온도 35°C 이하', '습윤·피막 양생'],
    figT: '서중콘크리트 시공 시 발생하는 영향', svg: SVG4,
    read: '①고온으로 시멘트 수화 급격 → ②온도 10°C 상승 시 공기량 약 20% 감소 → ③장기강도 저하·균열·Slump 저하',
    code: '영 강·균·슬 / 재 Pre-cool·혼화·중용열 / 운 90분·35°C / 타 1회량·살수·선송 / 양 습윤·Pipe·피막',
    ov: ['① 일평균기온 25°C 초과 또는 타설 후 24시간 내 일최고기온 30°C 초과 예상 시 적용',
         '② 고온으로 Slump 저하·급격한 증발 → 재료·운반·타설·양생 과정의 철저한 대비 필요'],
    tree: { h: '서중콘크리트 시공 시 영향', cols: [
        { h: '장기강도 저하', k: ['수화물 조성 불량', '이후 수화반응 방해', '초기 발열량 급증'] },
        { h: '균열 발생', k: ['건조수축', 'Cold Joint', '소성수축균열'] },
        { h: 'Slump 저하', k: ['압송관 폐색', 'Workability 저하'] }],
      to: '여름철 높은 온도 → 콘크리트 품질 불량 초래' },
    blocks: [
      { h: '각종 재료준비', subs: [
        { t: 'Pre-cooling 실시', fig: F.cool, pts: ['콘크리트 1°C 저하 = 시멘트 8°C', '또는 골재 2°C·물 4°C 저하', '골재 냉각이 온도 저하에 큰 영향'] },
        { t: '혼화재료 사용',
          box: [ { h: 'AE 감수제(지연형)', k: ['응결지연', 'Slump 손실 저감'] }, { h: 'Fly ash·고로 Slag', k: ['유동성 증대', '수화열·시멘트량 저감'] } ],
          to: '응결지연·수화열 저감 → Cold Joint·균열 억제' },
        { t: '저발열 시멘트', steps: ['중용열 포틀랜드 시멘트', '초기 온도 제어'] }
      ] },
      { h: '운반과정', subs: [
        { t: '운반시간 관리', fig: F.haul, pts: ['KS F 4009: 90분', 'KCS 14 20 10: 외기 25°C 이상 90분', '외기 25°C 미만 120분'] },
        { t: '온도·차량 관리', steps: ['발주 시 콘크리트 온도 명시', '타설 장소에서 35°C 이하', '차량 차양·Drum 살수', '세척수 혼입 금지 → 강도저하 방지'] }
      ] },
      { h: '타설과정', subs: [
        { t: '타설 전 온도 저하', fig: F.preWet, pts: ['거푸집·철근 등 살수 조치', '시공이음부: 타설 전 습윤 유지'] },
        { t: '연속 타설·표면 관리', steps: ['1회 타설량 제한 → Cold Joint 방지', '선송 Mortar → 압송관 막힘 방지', '경화 전 표면균열 → Tamping', '고인 물 반드시 제거'] }
      ] },
      { h: '양생과정', subs: [
        { t: '습윤양생·바람막이', fig: F.wet, pts: ['살수·햇빛가리개·바람막이', '표면 양생관리 → 급격한 증발 방지'] },
        { t: 'Pipe-cooling', fig: F.pipeC, pts: ['냉각수 또는 액화질소 사용', '내부 온도 상승 억제'] },
        { t: '피막양생', steps: ['타설·마감 직후 피막양생제 살포', '살포량 기준 준수'] }
      ] }
    ],
    end: '재료 Pre-cooling·혼화재 → 운반 90분 이내 → 타설온도 35°C 이하 → 습윤양생 단계별 온도관리'
  },
  // ===== 1405 =====
  { no: 1405, topic: '바닥미장 균열', ss: 67,
    q: '공동주택 바닥미장 공사에서 시멘트 모르타르 미장균열의 원인과 저감대책에 대하여 설명하시오.',
    src: '스터디 우수답안 요약 (구성: 개요 → 균열 종류 투시도·원인 3분류 → 저감대책 시공 전·중·후 → 결론, 첨삭본 누름미장 단계 보충)',
    tip: '균열 종류(건조수축·침하·소성수축·양생)를 실내 그림 1장에 → 원인 3분류 → 저감대책을 시공 전·중·후로',
    key: ['건조수축균열', '소성수축균열', 'W/C 60% 이내', '압축강도 21MPa 이상', '평활도 7mm/3m', 'Wire Mesh 보강', '블리딩수 제거·누름미장', '측면 완충재·신축줄눈', '습윤양생 3~7일'],
    wwh: ['공동주택 온돌바닥 미장', '하자분쟁 → 품질 직결', '재료·시공·양생 단계별 관리'],
    flow: ['바탕 청소·물축이기', '배합 관리', '타설·누름미장', '완충재·신축줄눈', '습윤·온도 양생'],
    figT: '바닥미장 균열의 종류와 발생 위치', svg: SVG5,
    read: '①직사광선·통풍으로 표면 급속 건조 → ②건조수축·소성수축 균열 → ③온수파이프 위 두께 부족부 침하균열',
    code: '원인 재·시·환 / 전 청소·배합·평활·모서리 / 중 미장·두께·완충 / 후 양생·온도·보수',
    ov: ['① 공동주택 온돌바닥 미장공사는 바닥마감 품질과 직결 → 균열 발생 시 하자분쟁 가능성 큼',
         '② 재료·시공·양생 전 단계에 걸친 체계적 품질관리와 균열 저감대책 필수'],
    tree: { h: '바닥미장 균열의 원인', cols: [
        { h: '재료·배합', k: ['W/C 과다', '시멘트량 과다', '재료분리'] },
        { h: '시공·구조', k: ['바탕면 처리 불량', '보강재 배치 오류', '취약부 보강 미흡'] },
        { h: '환경·양생', k: ['초기 건조환경', '통풍·직사광선', '양생부족·과재하'] }],
      to: '재료·배합·시공·환경 분야별 균열 원인 발생' },
    blocks: [
      { h: '균열 저감대책 (시공 전)', subs: [
        { t: '바탕면 청소·물축이기', fig: F.base, pts: ['1일 전 물축임 → Dry out 방지', '레이턴스·이물질·돌출부 제거', '프라이머 도포 → 부착력 증대'] },
        { t: '배합 시스템 표준화',
          box: [ { h: '배합', k: ['레미탈 사용', 'W/C 60% 이내'] }, { h: '강도', k: ['압축강도 21MPa 이상', '전용 혼화제'] } ],
          to: '균일 품질 확보·건조수축 균열 억제' },
        { t: '바탕면 강도·평활도', fig: F.layer, pts: ['경량기포 콘크리트 두께 균일', '차음재 부착성 향상', '평활도 확보 → 미장두께 균일'] },
        { t: '벽체 모서리 보강', fig: F.corner, pts: ['모서리 인장응력 집중 → 균열', 'Wire Mesh 설치로 균열 보강'] }
      ] },
      { h: '균열 저감대책 (시공 중)', subs: [
        { t: '단계별 누름미장', steps: ['타설: 실 중앙 → 가장자리', '고름질: 자막대·평활도 확보', '1차 미장: 1~2시간 내 블리딩수 제거', '2~3차: 누름미장으로 잉여수 배출'] },
        { t: '두께·품질 확보', fig: F.level, pts: ['레벨봉 → 미장두께 균일 유지', '배관 상부 피복두께 확보', '쇠흙손 과다 사용 금지'] },
        { t: '측면 완충재·신축줄눈',
          box: [ { h: '측면 완충재', k: ['벽 하단 설치', '신축·팽창 흡수'] }, { h: '신축줄눈', k: ['균열 유도', '대면적 분할'] } ],
          to: '완충재·줄눈으로 건조수축·팽창 변형 흡수' }
      ] },
      { h: '균열 저감대책 (시공 후)', subs: [
        { t: '초기 양생', steps: ['습윤양생 3~7일, 충격·진동 금지', '초기 3일 출입 통제', '10MPa 이상 강도 발현 후 후속공정'] },
        { t: '건조·온도 관리',
          box: [ { h: '온도', k: ['7일간 5°C 이상 유지', '난방 단계적 가동'] }, { h: '건조', k: ['급속건조 방지', '차광막·방풍막'] } ],
          to: '적정 온·습도 유지로 건조수축 억제' },
        { t: '유지관리·보수', steps: ['미세균열 → 침투형 보수재', '구조균열 → 보강공법', '타 공종 투입 전 충분한 건조'] }
      ] }
    ],
    end: '재료·시공·환경 복합 요인 → 시공 전·중·후 단계별 품질관리, 현장 가수 금지·초기 습윤양생으로 균열 최소화'
  },
  // ===== 1406 콘크리트 구조물 누수 =====
  { no: 1406, topic: '콘크리트 구조물 누수', ss: 70,
    q: '콘크리트 구조물의 누수발생의 원인 및 방지대책에 대하여 설명하시오.',
    src: '스터디 우수답안 요약 (구성: 개요 → 누수 원인(지상·지하 단면 그림·3분류) → 방지대책(설계·시공·작업환경/관리 단계) → 결론)',
    tip: '누수 = 물 + 틈 + 압력차 3요소. 지상·지하 단면 그림에 누수 부위, 대책은 설계·시공·작업환경/관리 단계별 상세 그림',
    key: ['물·틈·압력차', 'Shop Drawing 수밀 검토', '단위수량 최소화', '이어치기 지수판·지수재', '합벽 Form-Tie 구멍', 'Flange Sleeve·코킹', 'Drain 30mm 낮게', '함수율 10% 이하', '담수 Test 48시간'],
    wwh: ['균열·조인트 결함부 통한 누수', '내구성·사용성 저하, 보수 어려움', '설계·시공·관리 단계별 방지'],
    flow: ['Shop Dwg 검토', '재료·배합 관리', '이어치기·관통부 처리', 'Drain·방수 시공', '담수 Test', '보수·유지관리'],
    figT: '콘크리트 구조물 누수 발생 부위 (지상·지하)', svg: '<svg viewBox="0 0 480 280"><line x1="20" y1="150" x2="460" y2="150" class="ln2 dash"/><rect x="170" y="46" width="140" height="8" class="conc"/><rect x="170" y="30" width="8" height="16" class="conc"/><rect x="302" y="30" width="8" height="16" class="conc"/><rect x="170" y="54" width="8" height="178" class="conc"/><rect x="302" y="54" width="8" height="178" class="conc"/><line x1="178" y1="98" x2="302" y2="98" class="ln2"/><line x1="178" y1="142" x2="302" y2="142" class="ln2"/><rect x="150" y="232" width="180" height="14" class="conc"/><rect x="300" y="72" width="12" height="16" class="bx3"/><rect x="270" y="186" width="90" height="6" class="bx2"/><polyline points="240,46 236,50 242,54" class="rd"/><line x1="170" y1="274" x2="170" y2="250" class="ar"/><line x1="310" y1="274" x2="310" y2="250" class="ar"/><line x1="254" y1="28" x2="242" y2="44" class="ld"/><line x1="120" y1="36" x2="168" y2="38" class="ld"/><line x1="326" y1="86" x2="314" y2="80" class="ld"/><line x1="112" y1="196" x2="168" y2="200" class="ld"/><text x="256" y="24" class="b">옥상 슬래브 균열</text><text x="20" y="40">파라펫 조인트</text><text x="330" y="92">창호 주변 코킹</text><text x="365" y="195">관통 배관</text><text x="20" y="200">지하 합벽 CJ</text><text x="240" y="272" text-anchor="middle" class="r">지하수위 상승</text><text x="222" y="40" class="n">①</text><text x="184" y="190" class="n">②</text><text x="318" y="226" class="n">③</text></svg>',
    read: '①옥상 슬래브·파라펫 균열과 조인트로 우수 침투 → ②지하 합벽 CJ·관통 배관 틈새 → ③지하수위 상승 수압으로 누수',
    code: '원인 물·틈·압력차 / 대책 설계(Shop·배합) 시공(지수판·Tie·Sleeve·Drain) 관리(바탕·담수)',
    ov: ['① 누수는 설계·재료·시공·양생 등 복합 원인 → 균열·조인트 결함 부위를 통해 발생',
         '② 사후 보수비용 크고 완벽한 복구 어려움 → 원인 파악 후 단계별 방지대책 수립'],
    tree: { h: '누수발생 원인', cols: [
        { h: '재료·배합', k: ['배합수량 과다', '건조수축 균열', '불량자재 사용'] },
        { h: '시공', k: ['이어치기 불량', '배관·덕트 관통부', '지수판 시공불량'] },
        { h: '환경·양생', k: ['지하수위 상승', '담수 Test 미실시', '양생 불량'] }],
      to: '물 + 틈 + 압력차 공존 → 누수 발생' },
    blocks: [
      { h: '방지대책 ① 설계단계 (배합단계)', subs: [
        { t: 'Shop Dwg 작성',
          box: [ { h: '지하수위', k: ['지반조사 보고서 검토', 'Joint 위치 결정'] }, { h: '수밀 취약부위', k: ['외벽 합벽구간 등', '적정 방수공법 결정'] } ],
          to: 'Shop Dwg 단계에서 누수 취약부 사전 반영' },
        { t: '적정 재료·배합비',
          box: [ { h: '단위수량 최소', k: ['고성능 감수제 사용', '작업성·수밀성 확보'] }, { h: '불량자재 금지', k: ['조립·염분 골재 미사용', '슬럼프·공기량·염화물 시험'] } ],
          to: '배합 관리로 건조수축 균열 억제' }
      ] },
      { h: '방지대책 ② 시공단계', subs: [
        { t: '이어치기 지수판·지수재', fig: F.lkJoint,
          pts: ['이어치기 부위 청소 철저', '수직·수평 조인트 부위 설치'] },
        { t: '지하외벽 Form-Tie', fig: F.lkTie,
          pts: ['합벽타이 → Form-Tie 없이 측압 지지', 'Form-Tie 구멍 누수 방지', '기초부 조인트 지수판 설치'] },
        { t: '외벽 관통 Sleeve', fig: F.lkSleeve,
          pts: ['Flange Sleeve 설치 필수', 'Back-up재 + 코킹 실시', '외부 도막방수 보강'] },
        { t: 'Drain 주위 방수', fig: F.lkDrain,
          pts: ['드레인 주위 30mm 낮게 설치', '반경 300mm 전후 구배', '도막방수 보강 (신축 대응)'] }
      ] },
      { h: '방지대책 ③ 작업환경·관리단계', subs: [
        { t: '바탕면·작업온도',
          box: [ { h: '바탕면 처리', k: ['표면 물기·요철 제거', '함수율 10% 이하'] }, { h: '작업 온도관리', k: ['동절기 5°C 이하 중단', '하절기 폭염 시 중단'] } ],
          to: '방수 바탕·작업환경 조건 확보' },
        { t: '담수 Test', fig: F.lkPond,
          pts: ['모서리·이음부·코너부 집중 체크', '48시간 담수 후 누수부위 보수'] }
      ] }
    ],
    end: '누수는 물 + 틈 + 압력차 공존 시 발생 → 1가지 요소만 제거해도 방지 가능, 단계별 관리로 사전 방지'
  }
] };
})();
