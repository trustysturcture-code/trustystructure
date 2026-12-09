// 스터디 우수답안 토공사 — 형식: data/SCHEMA_WR.md
window.MO = window.MO || {};
(function () {
var F = {};
// ── 1101 Earth Anchor 천공 ──
F.ancPos = '<svg viewBox="0 0 300 150">' +
  '<rect x="30" y="10" width="10" height="130" class="conc"/>' +
  '<line x1="40" y1="40" x2="150" y2="40" class="ln2 dash"/>' +
  '<line x1="40" y1="40" x2="280" y2="130" class="ln2"/>' +
  '<circle cx="250" cy="40" r="12" class="ln2"/><line x1="238" y1="40" x2="262" y2="40" class="ln"/><line x1="250" y1="28" x2="250" y2="52" class="ln"/>' +
  '<text x="48" y="22" class="s2">흙막이벽</text>' +
  '<text x="150" y="62" class="s2 r">10~45°</text>' +
  '<text x="200" y="76" class="s2">설계위치</text>' +
  '<text x="50" y="146" class="s2 r">위치편차 100mm 이내</text>' +
  '</svg>';
F.ancCasing = '<svg viewBox="0 0 300 150">' +
  '<rect x="30" y="10" width="10" height="130" class="conc"/>' +
  '<line x1="40" y1="40" x2="200" y2="100" class="ln2"/><line x1="40" y1="56" x2="200" y2="116" class="ln2"/>' +
  '<line x1="200" y1="108" x2="285" y2="140" class="ln dash"/>' +
  '<text x="110" y="40" class="s2">Casing 설치</text>' +
  '<text x="50" y="140" class="s2">안정액 공벽보호</text>' +
  '<text x="150" y="20" class="s2 r">붕괴 → 정착력 저하</text>' +
  '</svg>';
F.ancDepth = '<svg viewBox="0 0 300 150">' +
  '<line x1="20" y1="40" x2="220" y2="120" class="ln"/>' +
  '<polygon points="130,74 222,110 216,128 124,92" class="conc"/>' +
  '<line x1="222" y1="122" x2="256" y2="136" class="rd dash"/>' +
  '<text x="20" y="22" class="s2">부족 시 인발파괴</text>' +
  '<text x="100" y="130" class="s2 bl">정착장</text>' +
  '<text x="190" y="80" class="s2">추가굴착</text>' +
  '<text x="190" y="148" class="s2 r">여유 0.3~0.5m</text>' +
  '</svg>';
F.ancWater = '<svg viewBox="0 0 300 150">' +
  '<rect x="40" y="10" width="10" height="130" class="conc"/>' +
  '<rect x="50" y="44" width="8" height="14" class="bx3"/>' +
  '<line x1="58" y1="51" x2="285" y2="125" class="ln2"/>' +
  '<line x1="150" y1="20" x2="290" y2="84" class="bl dash"/>' +
  '<line x1="250" y1="70" x2="215" y2="78" class="ar"/>' +
  '<text x="200" y="22" class="s2 bl">피압지하수</text>' +
  '<text x="60" y="100" class="s2">지수 Packing</text>' +
  '<text x="120" y="142" class="s2 r">토사유출 → 침하</text>' +
  '</svg>';
F.ancBor = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="24" width="24" height="120" class="bx"/>' +
  '<line x1="20" y1="54" x2="200" y2="54" class="ln2 dash"/><line x1="20" y1="84" x2="200" y2="84" class="ln2 dash"/><line x1="20" y1="114" x2="200" y2="114" class="ln2 dash"/>' +
  '<line x1="130" y1="68" x2="160" y2="68" class="bl"/>' +
  '<text x="20" y="16" class="s2">BH-1</text>' +
  '<text x="80" y="16" class="s2 r">N치·RQD 분석</text>' +
  '<text x="60" y="73" class="s2 bl">지하수위</text>' +
  '<text x="210" y="44" class="s2">매립·풍화토</text>' +
  '<text x="210" y="74" class="s2">풍화암</text>' +
  '<text x="210" y="104" class="s2">연암</text>' +
  '<text x="210" y="134" class="s2">보통암</text>' +
  '</svg>';
F.ancInt = '<svg viewBox="0 0 300 150">' +
  '<rect x="40" y="10" width="10" height="130" class="conc"/>' +
  '<rect x="170" y="10" width="110" height="40" class="bx"/>' +
  '<line x1="240" y1="50" x2="240" y2="146" class="ln"/>' +
  '<line x1="50" y1="40" x2="200" y2="95" class="ln2"/><line x1="50" y1="80" x2="250" y2="140" class="rd"/>' +
  '<circle cx="130" cy="32" r="8" class="bf"/>' +
  '<text x="195" y="36" class="s2">인접건물</text>' +
  '<text x="100" y="14" class="s2">매설물</text>' +
  '<text x="250" y="100" class="s2">Pile</text>' +
  '<text x="90" y="134" class="s2 r">경계침범</text>' +
  '</svg>';
F.ancGrout = '<svg viewBox="0 0 300 150">' +
  '<line x1="20" y1="30" x2="220" y2="110" class="ln"/>' +
  '<polygon points="120,62 230,104 222,122 112,80" class="conc"/>' +
  '<text x="150" y="40" class="s2">3차 필요 시 1~2MPa</text>' +
  '<text x="20" y="140" class="s2 r">1차 저압 0.1~0.5MPa</text>' +
  '<text x="170" y="140" class="s2">2차 0.5~1.0MPa</text>' +
  '</svg>';
var SVG1 = '<svg viewBox="0 0 480 280">' +
  '<line x1="20" y1="50" x2="460" y2="50" class="ln"/>' +
  '<rect x="122" y="50" width="338" height="222" class="soil"/>' +
  '<rect x="110" y="40" width="12" height="220" class="conc"/>' +
  '<line x1="20" y1="240" x2="110" y2="240" class="ln"/>' +
  '<line x1="122" y1="90" x2="400" y2="170" class="ln"/><polygon points="300,129 400,158 400,182 300,153" class="conc"/>' +
  '<line x1="122" y1="150" x2="400" y2="230" class="ln"/><polygon points="300,189 400,218 400,242 300,213" class="conc"/>' +
  '<line x1="440" y1="20" x2="440" y2="272" class="ln2 dash"/>' +
  '<circle cx="250" cy="236" r="10" class="bf"/>' +
  '<line x1="108" y1="165" x2="85" y2="178" class="bl"/>' +
  '<text x="20" y="34">흙막이벽</text>' +
  '<text x="200" y="100" class="bl">자유장</text>' +
  '<text x="315" y="118" class="r">정착장</text>' +
  '<text x="200" y="266">지하매설물</text>' +
  '<text x="355" y="34" class="s2">대지경계선</text>' +
  '<text x="30" y="205">토사유출</text>' +
  '<text x="128" y="78" class="n">①</text><text x="405" y="150" class="n">②</text><text x="70" y="228" class="n">③</text>' +
  '</svg>';

// ── 1102 계측기 종류·용도·위치선정 ──
F.mAround = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="70" x2="290" y2="70" class="ln"/>' +
  '<rect x="20" y="10" width="60" height="60" class="bx"/>' +
  '<line x1="86" y1="12" x2="86" y2="60" class="rd"/>' +
  '<rect x="200" y="70" width="10" height="76" class="conc"/>' +
  '<line x1="180" y1="70" x2="180" y2="146" class="bl dash"/>' +
  '<path d="M100,72 Q140,90 196,74" class="ln2 dash"/>' +
  '<text x="94" y="24" class="s2">건물경사계·균열계</text>' +
  '<text x="20" y="96" class="s2">지표침하계</text>' +
  '<text x="80" y="136" class="s2 bl">지중경사계</text>' +
  '<text x="218" y="96" class="s2">흙막이</text>' +
  '</svg>';
F.mWall = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="30" x2="120" y2="30" class="ln"/>' +
  '<rect x="120" y="20" width="10" height="126" class="conc"/>' +
  '<line x1="130" y1="50" x2="290" y2="50" class="ln"/>' +
  '<rect x="150" y="44" width="12" height="12" class="bx3"/><rect x="230" y="44" width="12" height="12" class="bx2"/>' +
  '<line x1="120" y1="80" x2="30" y2="125" class="ln2"/>' +
  '<rect x="106" y="100" width="12" height="12" class="bx3"/>' +
  '<text x="150" y="80" class="s2 r">하중계</text>' +
  '<text x="220" y="80" class="s2">변형률계</text>' +
  '<text x="20" y="20" class="s2">Anchor 하중계</text>' +
  '<text x="20" y="146" class="s2">토압계</text>' +
  '</svg>';
F.mWater = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="30" x2="290" y2="30" class="ln"/>' +
  '<rect x="230" y="30" width="10" height="116" class="conc"/>' +
  '<line x1="60" y1="30" x2="60" y2="140" class="ln2"/><line x1="140" y1="30" x2="140" y2="120" class="ln2"/>' +
  '<line x1="40" y1="70" x2="80" y2="70" class="bl"/>' +
  '<rect x="134" y="112" width="12" height="16" class="bx3"/>' +
  '<rect x="250" y="8" width="40" height="18" class="bx2"/>' +
  '<text x="66" y="96" class="s2 bl">지하수위계</text>' +
  '<text x="150" y="140" class="s2">간극수압계</text>' +
  '<text x="170" y="20" class="s2">노치탱크</text>' +
  '</svg>';
F.mPlan = '<svg viewBox="0 0 300 150">' +
  '<rect x="90" y="20" width="150" height="100" class="bx"/>' +
  '<rect x="10" y="30" width="60" height="70" class="bx2"/>' +
  '<line x1="90" y1="138" x2="240" y2="138" class="ln"/>' +
  '<circle cx="90" cy="20" r="10" class="ln2 dash"/><circle cx="90" cy="65" r="10" class="ln2 dash"/><circle cx="165" cy="20" r="10" class="ln2 dash"/>' +
  '<text x="18" y="70" class="s2">인접건물</text>' +
  '<text x="104" y="40" class="s2 r">우각부</text>' +
  '<text x="150" y="70" class="s2">장변 중앙</text>' +
  '<text x="130" y="134" class="s2">도로</text>' +
  '<text x="250" y="70" class="s2">하천</text>' +
  '</svg>';
F.mSec = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="40" x2="290" y2="40" class="ln"/>' +
  '<rect x="60" y="40" width="10" height="106" class="conc"/>' +
  '<line x1="100" y1="40" x2="100" y2="140" class="bl dash"/>' +
  '<line x1="70" y1="30" x2="100" y2="30" class="ar"/>' +
  '<path d="M70,42 Q170,80 270,42" class="ln2 dash"/>' +
  '<line x1="70" y1="24" x2="70" y2="36" class="ln"/>' +
  '<text x="104" y="22" class="s2 r">0.5~1.0m 이격</text>' +
  '<text x="110" y="110" class="s2 bl">경사계</text>' +
  '<text x="170" y="100" class="s2">지표침하 영향범위</text>' +
  '<text x="200" y="120" class="s2 r">1~2H</text>' +
  '</svg>';
var SVG2 = '<svg viewBox="0 0 480 280">' +
  '<line x1="20" y1="80" x2="460" y2="80" class="ln"/>' +
  '<rect x="30" y="20" width="70" height="60" class="bx"/>' +
  '<line x1="108" y1="20" x2="108" y2="70" class="rd"/>' +
  '<rect x="160" y="80" width="12" height="190" class="conc"/><rect x="380" y="80" width="12" height="190" class="conc"/>' +
  '<line x1="172" y1="120" x2="380" y2="120" class="ln"/><line x1="172" y1="180" x2="380" y2="180" class="ln"/>' +
  '<rect x="250" y="113" width="14" height="14" class="bx3"/><rect x="250" y="173" width="14" height="14" class="bx3"/>' +
  '<line x1="420" y1="80" x2="420" y2="270" class="bl dash"/>' +
  '<line x1="400" y1="130" x2="460" y2="130" class="bl"/>' +
  '<path d="M190,82 Q240,96 290,82" class="ln2 dash"/>' +
  '<text x="20" y="104">인접건물</text>' +
  '<text x="118" y="40" class="s2 r">경사·균열</text>' +
  '<text x="190" y="60">흙막이벽</text>' +
  '<text x="210" y="150" class="s2">Strut 하중계</text>' +
  '<text x="400" y="60" class="s2 bl">지중경사계</text>' +
  '<text x="426" y="160" class="s2 bl">지하수위</text>' +
  '<text x="20" y="250" class="s2">굴착저면</text>' +
  '<text x="112" y="76" class="n">①</text><text x="270" y="210" class="n">②</text><text x="430" y="110" class="n">③</text>' +
  '</svg>';

// ── 1103 계측항목·관리방안 ──
F.mGantt = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="36" x2="290" y2="36" class="ln"/>' +
  '<line x1="150" y1="16" x2="150" y2="146" class="ln2"/>' +
  '<line x1="158" y1="54" x2="180" y2="54" class="rd"/><line x1="158" y1="82" x2="180" y2="82" class="rd"/>' +
  '<line x1="158" y1="110" x2="240" y2="110" class="rd"/><line x1="158" y1="138" x2="290" y2="138" class="rd"/>' +
  '<text x="20" y="28" class="s2">계측항목·수량</text>' +
  '<text x="160" y="28" class="s2">설치·측정기간</text>' +
  '<text x="10" y="58" class="s2">지중경사계 9개소</text>' +
  '<text x="10" y="86" class="s2">지하수위계 9개소</text>' +
  '<text x="10" y="114" class="s2">하중계 4개소</text>' +
  '<text x="10" y="142" class="s2 r">측정분석 11개월</text>' +
  '</svg>';
F.mCrit = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="40" x2="290" y2="40" class="ln"/>' +
  '<rect x="120" y="40" width="10" height="106" class="conc"/>' +
  '<path d="M130,40 Q146,90 130,146" class="rd dash"/>' +
  '<path d="M130,42 Q190,70 260,42" class="ln2 dash"/>' +
  '<rect x="20" y="8" width="50" height="32" class="bx"/>' +
  '<line x1="74" y1="6" x2="80" y2="38" class="rd"/>' +
  '<text x="150" y="110" class="s2 r">벽체 변형 1/200</text>' +
  '<text x="170" y="84" class="s2">침하경사 1/500</text>' +
  '<text x="90" y="16" class="s2">구조물 경사 1/1,000</text>' +
  '</svg>';
F.mStep = '<svg viewBox="0 0 300 150">' +
  '<line x1="30" y1="130" x2="170" y2="130" class="ar"/><line x1="30" y1="130" x2="30" y2="10" class="ar"/>' +
  '<line x1="30" y1="130" x2="150" y2="10" class="ln2 dash"/>' +
  '<polyline points="30,130 70,98 110,82 150,30" fill="none" class="rd"/>' +
  '<text x="36" y="20" class="s2">계측치</text>' +
  '<text x="110" y="146" class="s2">설계치</text>' +
  '<text x="180" y="40" class="s2 r">위험: 공사중지</text>' +
  '<text x="180" y="80" class="s2">주의2: 보강</text>' +
  '<text x="180" y="110" class="s2">주의1: 검토</text>' +
  '</svg>';
F.mCover = '<svg viewBox="0 0 300 150">' +
  '<rect x="40" y="40" width="120" height="30" class="bx2"/>' +
  '<rect x="40" y="70" width="120" height="70" class="bx"/>' +
  '<rect x="80" y="84" width="40" height="44" class="bx3"/>' +
  '<rect x="160" y="48" width="10" height="14" class="bx3"/>' +
  '<text x="40" y="28" class="s2">계측공 Cover</text>' +
  '<text x="180" y="60" class="s2 r">잠금장치</text>' +
  '<text x="180" y="100" class="s2">눈에 띄는 색상</text>' +
  '<text x="180" y="124" class="s2">Cover No. 표기</text>' +
  '</svg>';
var SVG3 = '<svg viewBox="0 0 480 280">' +
  '<line x1="20" y1="80" x2="460" y2="80" class="ln"/>' +
  '<rect x="30" y="20" width="60" height="60" class="bx"/>' +
  '<rect x="120" y="80" width="12" height="190" class="conc"/><rect x="360" y="80" width="12" height="190" class="conc"/>' +
  '<line x1="132" y1="110" x2="360" y2="110" class="ln"/><line x1="132" y1="170" x2="360" y2="170" class="ln"/>' +
  '<rect x="140" y="103" width="14" height="14" class="bx3"/><rect x="240" y="163" width="14" height="14" class="bx2"/>' +
  '<line x1="132" y1="210" x2="180" y2="250" class="ln2"/>' +
  '<line x1="390" y1="80" x2="390" y2="270" class="bl dash"/><line x1="420" y1="80" x2="420" y2="270" class="ln2 dash"/>' +
  '<circle cx="440" cy="110" r="9" class="bf"/>' +
  '<text x="20" y="104">인접건물</text>' +
  '<text x="96" y="40" class="s2 r">경사계·균열계</text>' +
  '<text x="170" y="98" class="s2">하중계</text>' +
  '<text x="260" y="196" class="s2">변형률계</text>' +
  '<text x="190" y="250" class="s2">Raker</text>' +
  '<text x="384" y="60" class="s2 bl">지중변위·수위계</text>' +
  '<text x="426" y="140" class="s2">상수도관</text>' +
  '<text x="96" y="76" class="n">①</text><text x="200" y="140" class="n">②</text><text x="428" y="200" class="n">③</text>' +
  '</svg>';

// ── 1104 안정액 관리 ──
F.slDes = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="40" x2="60" y2="40" class="ln"/><line x1="120" y1="40" x2="160" y2="40" class="ln"/>' +
  '<rect x="60" y="30" width="10" height="116" class="conc"/><rect x="110" y="30" width="10" height="116" class="conc"/>' +
  '<rect x="190" y="10" width="90" height="34" class="bx3"/>' +
  '<line x1="95" y1="130" x2="95" y2="20" class="ln2"/><line x1="95" y1="20" x2="190" y2="20" class="ar"/>' +
  '<line x1="190" y1="38" x2="85" y2="38" class="ar"/>' +
  '<text x="210" y="32" class="s2">Plant</text>' +
  '<text x="130" y="70" class="s2">회수 → 재혼합</text>' +
  '<text x="130" y="100" class="s2 r">모래함유량 5% 이하</text>' +
  '<text x="130" y="130" class="s2">신선한 안정액 재투입</text>' +
  '</svg>';
F.slClean = '<svg viewBox="0 0 300 150">' +
  '<rect x="60" y="20" width="10" height="126" class="conc"/><rect x="160" y="20" width="10" height="126" class="conc"/>' +
  '<rect x="90" y="40" width="50" height="40" class="bx3"/>' +
  '<line x1="115" y1="40" x2="115" y2="8" class="ln2"/>' +
  '<line x1="70" y1="132" x2="160" y2="132" class="rd dash"/>' +
  '<text x="180" y="62" class="s2">BC Cutter</text>' +
  '<text x="180" y="84" class="s2">흡입펌프</text>' +
  '<text x="180" y="136" class="s2 r">하부 Slime 제거</text>' +
  '<text x="10" y="14" class="s2">침강 후 실시</text>' +
  '</svg>';
F.slTest = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="50" x2="90" y2="40" class="ln"/><polygon points="50,46 40,80 60,80" class="bx"/>' +
  '<polygon points="120,20 170,20 150,70 140,70" class="bx"/><line x1="145" y1="70" x2="145" y2="90" class="ln2"/>' +
  '<rect x="220" y="14" width="16" height="76" class="bx"/><rect x="220" y="70" width="16" height="20" class="bx3"/>' +
  '<text x="10" y="112" class="s2">비중</text>' +
  '<text x="10" y="134" class="s2">Mud Balance</text>' +
  '<text x="120" y="112" class="s2">점성</text>' +
  '<text x="120" y="134" class="s2">점도계</text>' +
  '<text x="200" y="112" class="s2">사분율</text>' +
  '<text x="200" y="134" class="s2">Sand Tube</text>' +
  '</svg>';
F.slLevel = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="40" x2="50" y2="40" class="ln"/><line x1="140" y1="40" x2="180" y2="40" class="ln"/>' +
  '<rect x="50" y="30" width="20" height="30" class="bx3"/><rect x="120" y="30" width="20" height="30" class="bx3"/>' +
  '<rect x="60" y="60" width="10" height="86" class="conc"/><rect x="120" y="60" width="10" height="86" class="conc"/>' +
  '<line x1="70" y1="46" x2="120" y2="46" class="bl"/>' +
  '<line x1="140" y1="30" x2="200" y2="30" class="rd dash"/>' +
  '<text x="10" y="20" class="s2">Guide Wall</text>' +
  '<text x="200" y="24" class="s2 r">허용 한계선</text>' +
  '<text x="150" y="90" class="s2">초과: Over Flow</text>' +
  '<text x="150" y="120" class="s2 r">저하: 공벽붕괴</text>' +
  '</svg>';
var SVG4 = '<svg viewBox="0 0 480 280">' +
  '<line x1="20" y1="50" x2="150" y2="50" class="ln"/><line x1="330" y1="50" x2="460" y2="50" class="ln"/>' +
  '<rect x="150" y="34" width="24" height="40" class="bx3"/><rect x="306" y="34" width="24" height="40" class="bx3"/>' +
  '<rect x="20" y="74" width="140" height="196" class="soil"/><rect x="320" y="74" width="140" height="196" class="soil"/>' +
  '<line x1="164" y1="74" x2="164" y2="270" class="rd"/><line x1="316" y1="74" x2="316" y2="270" class="rd"/>' +
  '<line x1="174" y1="58" x2="306" y2="58" class="bl"/>' +
  '<line x1="330" y1="120" x2="460" y2="120" class="bl dash"/>' +
  '<line x1="200" y1="200" x2="166" y2="200" class="ar"/><line x1="280" y1="200" x2="314" y2="200" class="ar"/>' +
  '<line x1="400" y1="200" x2="320" y2="200" class="ar"/>' +
  '<line x1="250" y1="62" x2="250" y2="116" class="ar"/>' +
  '<text x="20" y="34">Guide Wall</text>' +
  '<text x="200" y="40" class="bl">안정액</text>' +
  '<text x="258" y="100" class="r">1.5m↑</text>' +
  '<text x="350" y="110" class="s2 bl">지하수위</text>' +
  '<text x="176" y="250" class="r">Mud Film</text>' +
  '<text x="200" y="190" class="s2">액압</text>' +
  '<text x="360" y="190" class="s2">수압</text>' +
  '<text x="232" y="90" class="n">①</text><text x="176" y="140" class="n">②</text><text x="230" y="225" class="n">③</text>' +
  '</svg>';

// ── 1105 흙막이 붕괴 ──
F.hBal = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="20" x2="120" y2="20" class="ln"/>' +
  '<rect x="120" y="14" width="10" height="132" class="conc"/>' +
  '<line x1="130" y1="40" x2="260" y2="40" class="ln"/>' +
  '<polygon points="120,20 120,120 40,120" class="ln2"/>' +
  '<line x1="130" y1="120" x2="290" y2="120" class="ln"/>' +
  '<line x1="170" y1="138" x2="134" y2="138" class="ar"/>' +
  '<text x="60" y="140" class="s2">PA</text>' +
  '<text x="180" y="142" class="s2">PP</text>' +
  '<text x="200" y="32" class="s2">R (Strut)</text>' +
  '<text x="150" y="80" class="s2 r">PA ≤ PP + R</text>' +
  '<text x="210" y="104" class="s2">근입장 2m↑</text>' +
  '</svg>';
F.hMeas = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="30" x2="290" y2="30" class="ln"/>' +
  '<rect x="130" y="30" width="10" height="116" class="conc"/>' +
  '<line x1="140" y1="60" x2="290" y2="60" class="ln"/><line x1="140" y1="110" x2="290" y2="110" class="ln"/>' +
  '<rect x="200" y="54" width="12" height="12" class="bx3"/><rect x="250" y="104" width="12" height="12" class="bx2"/>' +
  '<line x1="100" y1="30" x2="100" y2="146" class="bl dash"/><line x1="60" y1="30" x2="60" y2="140" class="ln2"/>' +
  '<text x="160" y="86" class="s2">하중계</text>' +
  '<text x="220" y="136" class="s2">변형률계</text>' +
  '<text x="10" y="20" class="s2">지하수위계</text>' +
  '<text x="80" y="20" class="s2 bl">경사계</text>' +
  '<text x="150" y="20" class="s2 r">IoT 실시간</text>' +
  '</svg>';
F.hOver = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="20" x2="60" y2="20" class="ln"/>' +
  '<rect x="60" y="14" width="10" height="132" class="conc"/>' +
  '<line x1="70" y1="40" x2="250" y2="40" class="ln"/>' +
  '<line x1="70" y1="80" x2="250" y2="80" class="ln2 dash"/>' +
  '<line x1="70" y1="126" x2="250" y2="126" class="rd"/>' +
  '<line x1="50" y1="80" x2="50" y2="126" class="ar"/>' +
  '<text x="150" y="34" class="s2">Strut (설치)</text>' +
  '<text x="150" y="72" class="s2">Strut 미설치</text>' +
  '<text x="6" y="104" class="s2 r">과굴착</text>' +
  '<text x="120" y="110" class="s2 r">선행굴착 금지</text>' +
  '<text x="150" y="144" class="s2">굴착저면</text>' +
  '</svg>';
F.hPerm = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="40" x2="290" y2="40" class="ar"/>' +
  '<line x1="40" y1="32" x2="40" y2="48" class="ln"/><line x1="120" y1="32" x2="120" y2="48" class="ln"/><line x1="200" y1="32" x2="200" y2="48" class="ln"/><line x1="270" y1="32" x2="270" y2="48" class="ln"/>' +
  '<line x1="120" y1="56" x2="120" y2="140" class="ln2 dash"/><line x1="200" y1="56" x2="200" y2="140" class="ln2 dash"/>' +
  '<text x="30" y="24" class="s2">10⁻⁶</text>' +
  '<text x="110" y="24" class="s2">10⁻³</text>' +
  '' +
  '<text x="20" y="80" class="s2">점토·실트</text>' +
  '<text x="140" y="80" class="s2">모래</text>' +
  '<text x="220" y="80" class="s2">자갈</text>' +
  '<text x="40" y="126" class="s2 r">JSP</text>' +
  '<text x="140" y="126" class="s2 r">SGR</text>' +
  '<text x="220" y="126" class="s2 r">LW</text>' +
  '</svg>';
var SVG5 = '<svg viewBox="0 0 480 280">' +
  '<line x1="20" y1="70" x2="120" y2="70" class="ln"/><line x1="372" y1="70" x2="460" y2="70" class="ln"/>' +
  '<polygon points="30,70 50,44 90,44 110,70" class="bx2"/>' +
  '<rect x="120" y="60" width="12" height="210" class="conc"/><rect x="360" y="60" width="12" height="210" class="conc"/>' +
  '<line x1="132" y1="110" x2="360" y2="110" class="ln"/>' +
  '<path d="M132,160 Q246,190 360,160" class="rd"/>' +
  '<line x1="132" y1="230" x2="360" y2="230" class="ln"/>' +
  '<line x1="132" y1="230" x2="132" y2="250" class="rd dash"/>' +
  '<rect x="390" y="44" width="50" height="26" class="bx3"/>' +
  '<line x1="372" y1="70" x2="460" y2="160" class="ln2 dash"/>' +
  '<line x1="380" y1="120" x2="460" y2="120" class="bl"/>' +
  '<text x="20" y="34">자재적치</text>' +
  '<text x="390" y="34" class="s2">장비</text>' +
  '<text x="200" y="100" class="s2">Strut</text>' +
  '<text x="180" y="210" class="r">Strut 좌굴·과굴착</text>' +
  '<text x="20" y="262" class="s2 r">수동토압 부족</text>' +
  '<text x="386" y="146" class="s2 bl">지하수위</text>' +
  '<text x="400" y="200" class="s2">변위 45°</text>' +
  '<text x="96" y="100" class="n">①</text><text x="240" y="160" class="n">②</text><text x="140" y="268" class="n">③</text>' +
  '</svg>';

// ── 1106 지하수 처리 ──
F.gwSlurry = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="30" x2="120" y2="30" class="ln"/>' +
  '<rect x="120" y="20" width="14" height="126" class="conc"/>' +
  '<line x1="10" y1="56" x2="118" y2="56" class="bl dash"/>' +
  '<line x1="127" y1="60" x2="127" y2="90" class="rd"/>' +
  '<line x1="134" y1="120" x2="290" y2="120" class="ln"/>' +
  '<text x="20" y="80" class="s2 bl">지하수위</text>' +
  '<text x="150" y="40" class="s2">흙막이 + 차수벽</text>' +
  '<text x="150" y="80" class="s2 r">이음부 지수판</text>' +
  '<text x="150" y="142" class="s2">굴착저면</text>' +
  '</svg>';
F.gwCip = '<svg viewBox="0 0 300 150">' +
  '<circle cx="50" cy="30" r="16" class="bx"/><circle cx="82" cy="30" r="16" class="bx"/><circle cx="114" cy="30" r="16" class="bx"/>' +
  '<rect x="44" y="54" width="76" height="70" class="bx3"/>' +
  '<line x1="10" y1="124" x2="180" y2="124" class="ln"/>' +
  '<line x1="82" y1="54" x2="82" y2="140" class="ln2"/>' +
  '<text x="150" y="36" class="s2">CIP 배면</text>' +
  '<text x="150" y="80" class="s2 r">JSP·SGR 주입</text>' +
  '<text x="150" y="110" class="s2">누수 차단</text>' +
  '<text x="190" y="140" class="s2">불투수층 근입</text>' +
  '</svg>';
F.gwWp = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="30" x2="290" y2="30" class="ln"/>' +
  '<line x1="60" y1="30" x2="60" y2="120" class="ln2"/><line x1="100" y1="30" x2="100" y2="120" class="ln2"/><line x1="140" y1="30" x2="140" y2="120" class="ln2"/><line x1="180" y1="30" x2="180" y2="120" class="ln2"/>' +
  '<line x1="40" y1="22" x2="220" y2="22" class="ln"/>' +
  '<rect x="220" y="12" width="30" height="20" class="bx3"/>' +
  '<path d="M20,60 Q60,100 120,100 Q180,100 220,60" class="bl dash"/>' +
  '<text x="200" y="50" class="s2">진공펌프</text>' +
  '<text x="20" y="140" class="s2">촘촘한 집수관</text>' +
  '<text x="200" y="100" class="s2 r">실트·세사</text>' +
  '</svg>';
F.gwDw = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="30" x2="290" y2="30" class="ln"/>' +
  '<rect x="140" y="30" width="20" height="110" class="bx"/>' +
  '<rect x="144" y="110" width="12" height="20" class="bx3"/>' +
  '<path d="M20,50 Q120,60 140,110" class="bl dash"/><path d="M280,50 Q180,60 160,110" class="bl dash"/>' +
  '<line x1="150" y1="30" x2="150" y2="10" class="ar"/>' +
  '<text x="170" y="20" class="s2">중력·강제배수</text>' +
  '<text x="170" y="134" class="s2">수중펌프</text>' +
  '<text x="20" y="100" class="s2 r">모래·자갈층</text>' +
  '</svg>';
F.gwRe = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="30" x2="290" y2="30" class="ln"/>' +
  '<rect x="150" y="30" width="10" height="116" class="conc"/>' +
  '<line x1="60" y1="30" x2="60" y2="130" class="ln2"/>' +
  '<line x1="60" y1="14" x2="60" y2="60" class="ar"/>' +
  '<line x1="10" y1="56" x2="148" y2="56" class="bl"/>' +
  '<line x1="162" y1="110" x2="290" y2="110" class="bl dash"/>' +
  '<text x="70" y="22" class="s2">재주입</text>' +
  '<text x="70" y="90" class="s2 bl">배면수위 유지</text>' +
  '<text x="180" y="80" class="s2">굴착 내부</text>' +
  '<text x="180" y="136" class="s2 r">주입압 주의</text>' +
  '</svg>';
var SVG6 = '<svg viewBox="0 0 480 280">' +
  '<line x1="20" y1="50" x2="460" y2="50" class="ln"/>' +
  '<rect x="20" y="230" width="440" height="42" class="soil"/>' +
  '<rect x="140" y="50" width="12" height="190" class="conc"/><rect x="330" y="50" width="12" height="190" class="conc"/>' +
  '<line x1="20" y1="90" x2="138" y2="90" class="bl"/><line x1="344" y1="90" x2="460" y2="90" class="bl"/>' +
  '<line x1="152" y1="170" x2="330" y2="170" class="bl dash"/>' +
  '<rect x="290" y="50" width="14" height="150" class="bx"/>' +
  '<line x1="40" y1="20" x2="40" y2="200" class="ln2"/><line x1="40" y1="20" x2="40" y2="70" class="ar"/>' +
  '<line x1="152" y1="200" x2="330" y2="200" class="ln"/>' +
  '<text x="50" y="34" class="s2">Recharge Well</text>' +
  '<text x="48" y="120" class="s2 bl">배면수위 유지</text>' +
  '<text x="200" y="80" class="s2">Deep Well</text>' +
  '<text x="160" y="160" class="s2 bl">내부 수위저하</text>' +
  '<text x="350" y="40" class="s2">차수벽</text>' +
  '<text x="170" y="262" class="r">불투수층 (연암)</text>' +
  '<text x="160" y="222" class="n">①</text><text x="268" y="125" class="n">②</text><text x="50" y="70" class="n">③</text>' +
  '</svg>';

// ── 1107 암파쇄 ──
F.rBlast = '<svg viewBox="0 0 300 150">' +
  '<rect x="10" y="40" width="280" height="106" class="soil"/>' +
  '<line x1="80" y1="40" x2="80" y2="120" class="ln"/><line x1="130" y1="40" x2="130" y2="120" class="ln"/><line x1="180" y1="40" x2="180" y2="120" class="ln"/>' +
  '<rect x="76" y="96" width="8" height="24" class="bx3"/><rect x="126" y="96" width="8" height="24" class="bx3"/><rect x="176" y="96" width="8" height="24" class="bx3"/>' +
  '<text x="20" y="30" class="s2">천공</text>' +
  '<text x="200" y="30" class="s2 r">최소장약</text>' +
  '<text x="200" y="80" class="s2">진동 허용기준</text>' +
  '<text x="200" y="110" class="s2">심부 경암</text>' +
  '</svg>';
F.rBreak = '<svg viewBox="0 0 300 150">' +
  '<rect x="10" y="90" width="90" height="30" class="bx"/>' +
  '<line x1="80" y1="90" x2="150" y2="40" class="ln"/><line x1="150" y1="40" x2="190" y2="100" class="ln"/>' +
  '<rect x="184" y="100" width="12" height="26" class="bx3"/>' +
  '<rect x="150" y="128" width="140" height="18" class="soil"/>' +
  '<text x="200" y="40" class="s2">유압해머</text>' +
  '<text x="210" y="110" class="s2 r">반복타격</text>' +
  '<text x="10" y="80" class="s2">굴착기</text>' +
  '<text x="10" y="142" class="s2">소음·마모 大</text>' +
  '</svg>';
F.rHyd = '<svg viewBox="0 0 300 150">' +
  '<rect x="10" y="30" width="280" height="116" class="soil"/>' +
  '<rect x="110" y="40" width="16" height="80" class="bx"/>' +
  '<line x1="106" y1="80" x2="60" y2="80" class="ar"/><line x1="130" y1="80" x2="176" y2="80" class="ar"/>' +
  '<text x="20" y="20" class="s2">천공 후 실린더 삽입</text>' +
  '<text x="190" y="70" class="s2 r">팽창력 분리</text>' +
  '<text x="190" y="110" class="s2">무진동·저소음</text>' +
  '<text x="20" y="140" class="s2">인접 5~10m 이내</text>' +
  '</svg>';
F.rStatic = '<svg viewBox="0 0 300 150">' +
  '<rect x="10" y="30" width="280" height="116" class="soil"/>' +
  '<rect x="70" y="40" width="10" height="70" class="bx3"/><rect x="150" y="40" width="10" height="70" class="bx3"/>' +
  '<path d="M80,80 L110,70 L150,82" class="rd"/>' +
  '<text x="20" y="20" class="s2">정적파쇄제 주입</text>' +
  '<text x="180" y="70" class="s2 r">수화팽창압</text>' +
  '<text x="180" y="100" class="s2">균열 유도</text>' +
  '<text x="20" y="136" class="s2">병원·학교·지하철 인접</text>' +
  '</svg>';
var SVG7 = '<svg viewBox="0 0 480 280">' +
  '<line x1="20" y1="60" x2="360" y2="60" class="ln"/>' +
  '<rect x="380" y="20" width="80" height="40" class="bx"/><line x1="360" y1="60" x2="460" y2="60" class="ln"/>' +
  '<rect x="100" y="60" width="10" height="210" class="conc"/><rect x="300" y="60" width="10" height="210" class="conc"/>' +
  '<line x1="20" y1="110" x2="100" y2="110" class="ln2 dash"/><line x1="310" y1="110" x2="460" y2="110" class="ln2 dash"/>' +
  '<line x1="20" y1="170" x2="100" y2="170" class="ln2 dash"/><line x1="310" y1="170" x2="460" y2="170" class="ln2 dash"/>' +
  '<line x1="20" y1="225" x2="100" y2="225" class="ln2 dash"/><line x1="310" y1="225" x2="460" y2="225" class="ln2 dash"/>' +
  '<line x1="310" y1="40" x2="378" y2="40" class="ar"/>' +
  '<line x1="110" y1="250" x2="300" y2="250" class="ln"/>' +
  '<text x="384" y="14" class="s2">인접건물</text>' +
  '<text x="20" y="90" class="s2">풍화토</text>' +
  '<text x="20" y="150" class="s2">풍화암</text>' +
  '<text x="20" y="205" class="s2">연암</text>' +
  '<text x="20" y="260" class="s2">경암</text>' +
  '<text x="140" y="150" class="bl">브레이커·리퍼</text>' +
  '<text x="140" y="238" class="r">제어발파·파쇄</text>' +
  '<text x="330" y="90" class="s2 r">소음·진동</text>' +
  '<text x="340" y="34" class="n">①</text><text x="250" y="150" class="n">②</text><text x="250" y="238" class="n">③</text>' +
  '</svg>';

// ── 1108 도심지 굴착 사전조사 ──
F.pSettle = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="40" x2="290" y2="40" class="ln"/>' +
  '<rect x="20" y="4" width="50" height="36" class="bx"/>' +
  '<rect x="100" y="40" width="10" height="106" class="conc"/><rect x="250" y="40" width="10" height="106" class="conc"/>' +
  '<line x1="45" y1="50" x2="45" y2="80" class="ar"/>' +
  '<line x1="110" y1="130" x2="250" y2="130" class="ln"/>' +
  '<line x1="170" y1="144" x2="170" y2="118" class="ar"/>' +
  '<text x="10" y="100" class="s2 r">지반침하</text>' +
  '<text x="120" y="70" class="s2">Piping</text>' +
  '<text x="180" y="110" class="s2 r">Heaving</text>' +
  '<text x="80" y="20" class="s2">균열</text>' +
  '</svg>';
F.pWall = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="30" x2="290" y2="30" class="ln"/>' +
  '<rect x="60" y="30" width="10" height="116" class="conc"/>' +
  '<line x1="230" y1="30" x2="260" y2="146" class="ln2 dash"/><rect x="220" y="30" width="10" height="116" class="conc"/>' +
  '<path d="M70,60 Q145,80 220,60" class="rd"/>' +
  '<polygon points="60,30 60,120 20,120" class="ln2"/>' +
  '<text x="10" y="140" class="s2">토압</text>' +
  '<text x="110" y="56" class="s2 r">Strut 변형</text>' +
  '<text x="110" y="110" class="s2">벽체 변위</text>' +
  '<text x="230" y="20" class="s2">전도</text>' +
  '</svg>';
F.pDig = '<svg viewBox="0 0 300 150">' +
  '<rect x="250" y="10" width="10" height="136" class="conc"/>' +
  '<line x1="190" y1="30" x2="250" y2="30" class="ln"/>' +
  '<polyline points="250,60 200,60 160,100 100,100 60,140" fill="none" class="ln"/>' +
  '<line x1="230" y1="70" x2="230" y2="100" class="ar"/>' +
  '<text x="10" y="40" class="s2 r">부분굴토</text>' +
  '<text x="10" y="70" class="s2">수동토압 증대</text>' +
  '<text x="130" y="30" class="s2">Strut</text>' +
  '<text x="170" y="130" class="s2">Strut 후 굴토</text>' +
  '</svg>';
F.pMeas = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="50" x2="290" y2="50" class="ln"/>' +
  '<rect x="20" y="10" width="50" height="40" class="bx"/>' +
  '<line x1="100" y1="50" x2="100" y2="146" class="bl dash"/><line x1="120" y1="50" x2="120" y2="146" class="ln2"/>' +
  '<rect x="150" y="50" width="10" height="96" class="conc"/>' +
  '<line x1="160" y1="80" x2="290" y2="80" class="ln"/>' +
  '<line x1="200" y1="130" x2="280" y2="130" class="bl"/>' +
  '<text x="80" y="20" class="s2">균열측정기</text>' +
  '<text x="10" y="110" class="s2 bl">수위계</text>' +
  '<text x="170" y="70" class="s2">하중계</text>' +
  '<text x="200" y="120" class="s2 r">영구배수</text>' +
  '</svg>';
var SVG8 = '<svg viewBox="0 0 480 280">' +
  '<line x1="20" y1="70" x2="140" y2="70" class="ln"/><line x1="352" y1="70" x2="400" y2="70" class="ln"/>' +
  '<rect x="30" y="20" width="70" height="50" class="bx"/>' +
  '<rect x="140" y="70" width="12" height="190" class="conc"/><rect x="340" y="70" width="12" height="190" class="conc"/>' +
  '<line x1="152" y1="110" x2="340" y2="110" class="ln"/>' +
  '<line x1="152" y1="230" x2="340" y2="230" class="ln"/>' +
  '<line x1="250" y1="258" x2="250" y2="234" class="ar"/>' +
  '<line x1="65" y1="80" x2="65" y2="120" class="ar"/>' +
  '<path d="M400,70 Q425,90 450,70" class="ln2 dash"/><line x1="450" y1="70" x2="460" y2="70" class="ln"/>' +
  '<line x1="360" y1="140" x2="460" y2="140" class="bl dash"/>' +
  '<line x1="380" y1="200" x2="356" y2="200" class="ar"/>' +
  '<text x="20" y="150">인근건물 침하</text>' +
  '<text x="108" y="40" class="s2 r">균열</text>' +
  '<text x="200" y="100" class="s2">Strut</text>' +
  '<text x="170" y="210" class="r">Heaving·Boiling</text>' +
  '<text x="370" y="130" class="s2 bl">지하수위 변동</text>' +
  '<text x="386" y="206" class="s2">Piping</text>' +
  '<text x="380" y="40" class="s2">도로침하</text>' +
  '<text x="20" y="200" class="s2">매설물 파손</text>' +
  '<text x="372" y="166" class="n">①</text><text x="270" y="262" class="n">②</text><text x="80" y="110" class="n">③</text>' +
  '</svg>';

window.MO['st1'] = { title: '스터디 우수답안 · 토공사', items: [
  // =====================================================================
  { no: 1101, topic: 'Earth Anchor 천공', ss: 9,
    q: '흙막이공사에서 Earth Anchor 천공시 유의사항과 시공 전 검토사항에 대하여 설명하시오.',
    src: '스터디 우수답안 요약 (구성: 개요 → 시공 Process·주요 문제점 → 천공 시 유의사항 → 시공 전 검토사항 → 결론)',
    tip: '대제목을 천공 시 유의사항 / 시공 전 검토사항 두 축으로: 위치·각도·공벽·심도·지하수 + 주상도·간섭·장비·주입압 수치',
    key: ['위치편차 100mm 이내', '경사각 10~45°', 'Casing·안정액', 'Slime 제거', '여유 0.3~0.5m', '지수 Packing', '토질주상도·RQD', '간섭검토', '1차 0.1~0.5MPa'],
    wwh: ['Earth Anchor 천공관리', '정착력·흙막이 안정 확보', '정밀 천공·사전 검토'],
    flow: ['천공·강선 삽입', 'Slime 제거', 'Grouting', '정착 및 긴장'],
    figT: 'Earth Anchor 시공 Process와 주요 문제점', svg: SVG1,
    read: '①벽체에서 천공 위치·각도 확인 → ②자유장 지나 정착장 심도 확보 → ③지하수·토사유출 차단',
    code: '위·공·슬·심·지·케 (천공 6) / 지·간·장·품·인·대 (검토 6)',
    ov: ['① Earth Anchor는 흙막이 안정 확보를 위한 핵심공법이나 천공불량·지지력 저하 시 붕괴사고 발생',
         '② 지반조건과 간섭요소를 사전 검토하고 정밀한 천공관리로 품질과 안전성 확보'],
    tree: { h: '시공 중 주요 문제점', cols: [
        { h: '지반·지하수', k: ['지하수·토사 유출', '공벽 붕괴'] },
        { h: '천공', k: ['Anchor 정착불량', '편심·경사 초과'] },
        { h: '주변환경', k: ['부지 외 시공', '지하매설물 간섭'] }],
      to: '지반·천공·주변환경 문제를 천공 전·중 관리' },
    blocks: [
      { h: 'Earth Anchor 천공 시 유의사항', subs: [
        { t: '천공위치·각도 관리', fig: F.ancPos, pts: ['설계위치 편차 100mm 이내', '경사각 10~45° 유지'] },
        { t: '공벽붕괴 방지조치', fig: F.ancCasing, pts: ['연약지반 Casing 설치', '지하수 존재 시 안정액 사용', '붕괴 시 정착력 저하·품질불량'] },
        { t: '천공심도 확보', fig: F.ancDepth, pts: ['정착장 길이 확보 필수', '여유 0.3~0.5m 추가굴착', '부족 시 인발파괴'] },
        { t: '지하수·지반이완 관리', fig: F.ancWater, pts: ['토사유출·피압지하수 제어', '지수 Packing·지수판 설치', 'Slime 제거, Casing 인발 시 공벽 주의'] }
      ] },
      { h: '시공 전 검토사항', subs: [
        { t: '지반·설계조건 검토', fig: F.ancBor, pts: ['지층구성·N치·RQD 분석', '지하수위, 자유장·정착장 길이', '인발저항력·안전율 확보'] },
        { t: '인접구조물·매설물 간섭', fig: F.ancInt, pts: ['인접건물 기초·매설물 위치확인', '앵커 경사·길이에 따른 경계침범', '버팀보·Strut 타공정 간섭'] },
        { t: '장비·공법·Anchor 선정',
          box: [ { h: '천공공법', k: ['지반조건별 선정', '토질별 천공방법'] }, { h: '가설용', k: ['구조체 완성 후 제거'] }, { h: '영구용', k: ['구조물 보강', '수평저항용'] } ],
          to: '지반·용도에 맞는 장비와 Anchor 선정' },
        { t: '시공관리·품질계획', fig: F.ancGrout, pts: ['단계별 주입압력 계획', '인발시험·검사기준 수립', '붕괴·지하수 유출 대비책'] }
      ] }
    ],
    end: '지반검토·간섭확인·정밀천공·Slime 제거·공벽안정·인발시험이 앵커 품질의 핵심이며 IoT 계측 연계로 실시간 관리'
  },
  // =====================================================================
  { no: 1102, topic: '계측기 종류·위치', ss: 15,
    q: '지하 굴착공사에 사용되는 계측기의 종류와 용도, 위치선정에 대하여 설명하시오.',
    src: '스터디 우수답안 요약 (구성: 개요·계측 Mechanism → 주요 계측항목 → 종류와 용도 → 위치선정 검토사항 → 기준 초과 시 단계별 방안 → 결론, 관리기준·단면위치 수치 보충)',
    tip: '종류는 주변지반·흙막이·지하수 3분류로 용도와 짝, 위치선정은 우선순위(인접건물·우각부·장변)와 계측기별 설치위치',
    key: ['지중경사계', '지표침하계', '건물경사계·균열계', '하중계·변형률계', '토압계', '간극수압계', '지하수위계', '우각부·장변', '영향범위 1~2H'],
    wwh: ['굴착 중 거동 측정 계기', '붕괴 예방·인접구조물 보호', '종류·용도별 위치선정'],
    flow: ['위험요인 분석', '계측항목 설정', '종류·위치 결정', '계측값 피드백'],
    figT: '지하 굴착공사 주요 계측항목', svg: SVG2,
    read: '①인접건물 경사·균열 → ②흙막이벽·Strut 변형·축력 → ③배면 지중변위·지하수위 측정',
    code: '주(경·균·침·지중) / 흙(하·변·토) / 수(간·위·노치)',
    ov: ['① 지하 굴착공사의 계측기 설치는 붕괴사고 예방과 인접구조물 보호를 위한 필수공정',
         '② 계측기 종류와 용도, 위치선정을 체계화하여 계측-피드백 중심으로 관리'],
    tree: { h: '주요 계측항목', cols: [
        { h: '주변지반', k: ['진동·소음', '지반침하', '건물 균열'] },
        { h: '흙막이', k: ['흙막이벽 변형', 'Strut 축력'] },
        { h: '지하수', k: ['지하수위 변동', '간극수압'] }],
      to: '주변·흙막이·지하수 항목별 계측기 선정' },
    blocks: [
      { h: '계측기의 종류와 용도', subs: [
        { t: '주변지반·구조물 계측', fig: F.mAround, pts: ['건물경사계·균열계: 경사·균열', '지표침하계: 침하·융기', '지중경사·변위계: 지중 변위'] },
        { t: '흙막이·지보공 계측', fig: F.mWall, pts: ['하중계: Strut 축력·Anchor 장력', '변형률계: Strut·Wale 응력', '토압계: 벽체 측압·수압'] },
        { t: '지하수위·간극수압', fig: F.mWater, pts: ['간극수압계: 배면수압·지반안정', '지하수위계: 굴착 전후 수위변화', '노치탱크: 지하수 배출량'] }
      ] },
      { h: '계측기 위치선정', subs: [
        { t: '관리 용이성 고려',
          box: [ { h: '배치', k: ['동일 단면·평면 배치', '결과 복합 검토 가능'] }, { h: '보호', k: ['공사 지장 없는 곳', '파손위험 적은 곳', '육안 확인 가능'] } ],
          to: '계측값 비교와 장기 보존이 가능한 위치' },
        { t: '설치 우선순위 결정', fig: F.mPlan, pts: ['인접건물·우각부·건물 장변', '하중·평면 변화부, 통행량 多', '현장 특성 반영 우선순위'] },
        { t: '계측기별 설치위치', fig: F.mSec, pts: ['경사계: 벽체 배면 0.5~1.0m 이격', '지표침하계: 영향범위 1~2H', '하중계: 대표 버팀대·최대하중'] }
      ] },
      { h: '관리기준 초과 시 단계별 방안', subs: [
        { t: '단계별 관리기준',
          box: [ { h: '지중경사계', k: ['1차 H/500 이하', '3차 H/300 초과'] }, { h: '하중계', k: ['1차 설계응력 80%', '3차 설계응력 초과'] }, { h: '지하수위계', k: ['1차 1.0m/3일 이하', '3차 3.0m/3일 초과'] } ],
          to: '1차 안전·2차 주의·3차 위험으로 단계 관리' },
        { t: '단계별 대책',
          steps: ['주의Ⅰ: 침하·균열 → 대체공법 검토', '주의Ⅱ: 배면 Grouting·띠장보강', '위험: 3차 관리치 초과 → 공사중지'] }
      ] }
    ],
    end: '스마트 센서(무선통신망) → AI 분석(실시간 모니터링) → 자동경보·대응 체계로 계측-피드백 관리 고도화'
  },
  // =====================================================================
  { no: 1103, topic: '계측항목·관리방안', ss: 16,
    q: '지하 흙막이 공사시 계측항목과 계측관리 방안에 대하여 설명하시오.',
    src: '스터디 우수답안 요약 (구성: 개요 → 계측항목·위치계획 → 관리기법·설치계획·빈도·기준·단계별 대책·보존·Smart 계측 → 결론, 계측관리 단계 보충)',
    tip: '관리방안을 관리기법 → 설치계획 → 측정빈도 → 관리기준 수치 → 단계별 대책 순으로, 빈도·기준 수치 필수',
    key: ['절대치관리', '예측관리', '초기치 3회 평균', '측정빈도', '벽체 변형 1/200', '침하경사 1/200~1/500', '구조물 경사 1/300~1/1,000', '3차 관리치', 'IoT 실시간'],
    wwh: ['흙막이·주변 거동 측정', '중대재해 사전 예방', '위치·빈도·기준 관리'],
    flow: ['계측계획 수립', '초기값 측정', '정기계측·분석', '피드백·대책'],
    figT: '지하 흙막이 공사 계측항목 배치', svg: SVG3,
    read: '①인접건물 경사·균열 → ②Strut 하중·변형률 → ③배면 지중변위·지하수위 측정',
    code: '절·예 / 설치계획 / 빈도 / 기준(200·500·1000) / 주1·주2·위험 / 보존 / IoT',
    ov: ['① 지하 흙막이 공사 시 주변건물·지반·흙막이 벽체 변위가 발생할 수 있으며 중대재해와 직결',
         '② 주요 위치별 계측관리와 주기적 점검·기록관리로 붕괴 사전예방'],
    tree: { h: '계측 위치계획', cols: [
        { h: '주변', k: ['주변건물', '도로', '하천'] },
        { h: '흙막이', k: ['벽체', 'Strut', 'Earth Anchor'] },
        { h: '지반', k: ['지중경사', '지하수위', '지표침하'] }],
      to: '주변·흙막이·지반 위치별 계측기 배치' },
    blocks: [
      { h: '계측관리 기법·계획', subs: [
        { t: '계측관리기법 적용',
          box: [ { h: '절대치 관리', k: ['사전 관리기준치 vs 실측치', '그 시점 안정성 평가'] }, { h: '예측 관리', k: ['실측치로 다음단계 예측', '관리기준치 대비 평가'] } ],
          to: '절대치·예측관리 병행으로 안정성 평가' },
        { t: '계측관리 단계',
          steps: ['계측계획: 최적 위치 선정', '초기값: 굴착 전 3회 평균', '정기계측·분석: Graph화', '피드백: 기준 초과 시 보강'] },
        { t: '설치·관리계획 수립', fig: F.mGantt, pts: ['항목별 수량·설치시기 계획', '측정·분석 기간 설정', '현장여건 따라 CM 협의조정'] }
      ] },
      { h: '측정빈도·관리기준', subs: [
        { t: '계측빈도 및 기록',
          box: [ { h: '설치 후', k: ['지하수위계 1회/일', '하중계·변위계 3회/일'] }, { h: '공사 중·후', k: ['지하수위계·하중계 2회/주', '변위계 2~3회/주'] } ],
          to: '결과 Graph화, 초과 예상 시 빈도 조정' },
        { t: '계측관리 기준 준수', fig: F.mCrit, pts: ['흙막이벽 변형 1/200 이하', '주변지반 침하경사 1/200~1/500', '주변구조물 경사 1/300~1/1,000'] },
        { t: '단계별 대책 강구', fig: F.mStep, pts: ['주의1: 침하·균열 → 대체공법 검토', '주의2: 배면 Grouting·띠장보강', '위험: 3차 관리치 초과 → 공사중지'] }
      ] },
      { h: '보존관리·Smart 계측', subs: [
        { t: '계측기기·계측공 보존', fig: F.mCover, pts: ['계측공 Cover·잠금장치', '눈에 띄는 색상, Cover No. 표기'] },
        { t: 'Smart 실시간 모니터링',
          steps: ['IoT 센서 자동계측', '기준치 초과 시 긴급알람 전파', 'Sensor 통합·Big Data 분석·예측'] }
      ] }
    ],
    end: '도심지 지하 흙막이 공사는 인접건물 영향이 크므로 Smart 계측장비·IoT로 위치별 특성에 맞게 계측관리'
  },
  // =====================================================================
  { no: 1104, topic: '안정액 관리', ss: 8,
    q: 'Slurry Wall 공사의 안정액 관리방법에 대하여 기술하시오.',
    src: '스터디 우수답안 요약 (구성: 개요·기능·요구성능 → 시공관리 → 품질관리 → 수량관리 → 안전·환경관리 → 결론)',
    tip: '관리방법을 시공·품질·수량·안전환경 4관리로 나누고 수위 1.5m, 비중·점성·사분율 기준표 수치 필수',
    key: ['Mud Film', '수위 1.5m 이상', 'Desanding', 'Cleaning', 'Mud Balance', '비중 1.04~1.2', '점성 22~40초', '사분율 15%·5%', 'Filter Press'],
    wwh: ['굴착벽 안정용 안정액', '공벽 붕괴 방지·콘크리트 치환', '4대 관리·기준값 준수'],
    flow: ['배합·공급', '굴착(수위 유지)', 'Desanding', 'Cleaning', '콘크리트 치환·회수'],
    figT: '안정액 수위 유지와 공벽 안정 원리', svg: SVG4,
    read: '①안정액 수위를 지하수위보다 1.5m 이상 유지 → ②벽면에 Mud Film 형성 → ③액압 > 수압으로 공벽 유지',
    code: '시(수위·신선) / 품(비·점·사) / 수(Silo·수위) / 안환(덮개·오니)',
    ov: ['① Slurry Wall 공사 시 안정액 요구성능 미충족·관리기준 미준수 시 굴착면 붕괴 등 대형사고 발생',
         '② 굴착 시 안정액의 시공·품질·수량·안전관리를 준수하여 품질확보 및 안전사고 방지'],
    tree: { h: '안정액의 기능', cols: [
        { h: '굴착면 붕괴방지', k: ['액압이 수압·토압 저항'] },
        { h: '부유물 침전방지', k: ['혼입 토사 퇴적방지'] },
        { h: '굴착토사 배출', k: ['순환으로 Slime 배출'] }],
      to: '요구성능: 조막성·화학적·물리적 안정성·적정비중' },
    blocks: [
      { h: '시공관리', subs: [
        { t: '안정액 수위 유지',
          steps: ['지하수위보다 1.5m 이상 높게', '불투수막(Mud Film) 형성', '액압 > 수압 → 공벽 유지'] },
        { t: 'Desanding (1차)', fig: F.slDes, pts: ['회수 안정액 Plant 송수·재혼합', '모래 혼입 Slime 제거', '치환능력 저하 방지'] },
        { t: 'Cleaning (2차)', fig: F.slClean, pts: ['굴착완료 후 부유토사 침강 시', 'BC Cutter 흡입펌프로 재투입', '하부 Slime 제거'] }
      ] },
      { h: '품질관리', subs: [
        { t: '품질시험 방법', fig: F.slTest, pts: ['비중: Mud Balance(무게추)', '점성: 점도계(깔때기 배출시간)', '사분율: Sand Content Tube'] },
        { t: '특성별 품질기준',
          box: [ { h: '굴착 시', k: ['비중 1.04~1.2', '점성 22~40초', '사분율 15% 이하'] }, { h: 'Slime 처리 시', k: ['비중 1.04~1.1', '점성 22~35초', '사분율 5% 이하'] } ],
          to: '굴착 시와 Slime 처리 시 기준 구분 관리' }
      ] },
      { h: '수량·안전·환경관리', subs: [
        { t: 'Silo 저장량 확인',
          steps: ['일일 굴착량 산정(장비 생산성)', '투수계수 검토(사질토 할증)', '적정 수량 확인 후 Silo 저장'] },
        { t: '안정액 수위관리', fig: F.slLevel, pts: ['수위 초과: Over Flow', '수위 저하: 공벽붕괴'] },
        { t: '안전·환경관리',
          steps: ['덮개 일체식 배관·Mesh형 발판덮개', '회수 → Filter Press → 건설오니 분류', '성분분석 의뢰·적법처리'] }
      ] }
    ],
    end: '지하연속벽 품질확보를 위해 안정액 요구성능·관리기준을 준수하고 굴착 시·Slime 처리 시 시험으로 기준값 확인'
  },
  // =====================================================================
  { no: 1105, topic: '흙막이 붕괴', ss: 14,
    q: '토공사에서 흙막이 벽의 붕괴 원인에 따른 대책 및 시공 시 유의사항에 대해 설명하시오.',
    src: '스터디 우수답안 요약 (구성: 개요 → 붕괴원인(설계·시공·주변환경) → 원인에 따른 대책 → 시공 시 유의사항 → 결론, 지하안전평가·PA≤PP+R 보충)',
    tip: '원인(설계·시공·주변환경) → 대책(설계·시공·계측, 지하안전평가) → 시공 시 유의사항(과굴착·차수·지보공·배수·상재하중) 3단',
    key: ['근입장 부족', '과굴착', '지하안전평가', 'Fs 1.2~1.5', 'PA ≤ PP + R', 'LW·SGR·JSP', '띠장·Strut 조기설치', '상재하중 제한', 'IoT 계측'],
    wwh: ['흙막이벽 붕괴 방지', '인접 침하·인명사고 예방', '설계·시공·계측 대책'],
    flow: ['지반조사·지하안전평가', '안정성 검토·공법선정', '단계굴착·지보공 설치', '계측·피드백'],
    figT: '흙막이벽 붕괴 원인 (설계·시공·주변환경)', svg: SVG5,
    read: '①배면 자재적치·장비로 측압 증가 → ②Strut 좌굴·과굴착 → ③근입부 수동토압 부족으로 붕괴',
    code: '원(설·시·주) / 대(설·지안평·시·계) / 유(과·차·S·배·상)',
    ov: ['① 토공사 시 흙막이 벽의 붕괴는 인접구조물의 과도한 지반침하·인명사고 등 중대재해로 이어짐',
         '② 지반조사 결과를 바탕으로 흙막이 공법을 선정하고 계측관리를 통한 대책 수립 중요'],
    tree: { h: '흙막이벽 붕괴 원인', cols: [
        { h: '설계', k: ['지반조사 미흡', '근입장 부족', '지보공 간격 과다'] },
        { h: '시공', k: ['과굴착', '엄지말뚝 시공불량', '띠장 강성부족'] },
        { h: '주변환경', k: ['배면 장비배치', '자재 적치 측압'] }],
      to: '흙막이벽 강도 부족으로 붕괴' },
    blocks: [
      { h: '붕괴 원인에 따른 대책', subs: [
        { t: '설계단계 대책',
          steps: ['정밀 지반조사·지하수위 확인', '안정성 검토: 안전율 1.2~1.5 이상', '인접건물·지반조건별 CIP·SCW 선정'] },
        { t: '지하안전평가 실시',
          box: [ { h: '소규모 지하안전평가', k: ['굴착깊이 10~20m'] }, { h: '지하안전평가', k: ['굴착깊이 20m 이상'] } ],
          to: '부지 내외 지반·지하수·매설물 사전조사' },
        { t: '시공단계 대책', fig: F.hBal, pts: ['투수계수에 따라 LW·SGR·JSP', '근입장 확보, PA ≤ PP + R 유지', '굴착과 동시에 띠장·Strut 설치'] },
        { t: '계측관리', fig: F.hMeas, pts: ['하중계·변형률계: 지보공', '경사계·수위계·침하계: 배면', 'IoT로 실시간 붕괴징후 감지'] }
      ] },
      { h: '시공 시 유의사항', subs: [
        { t: '과굴착 금지', fig: F.hOver, pts: ['띠장·Strut 설치 전 선행굴착 금지', '단계별 굴착 → 즉시 부재설치'] },
        { t: '투수계수별 차수공법', fig: F.hPerm, pts: ['점토·실트: JSP', '모래: SGR / 자갈: LW', '지반 투수계수에 적정한 공법'] },
        { t: '지보공 연결부 보강',
          box: [ { h: 'Strut', k: ['설계 간격 준수', 'Jack 설치'] }, { h: '띠장', k: ['엄지말뚝과 밀착시공', 'Stiffener 국부변형 방지'] } ],
          to: '지보공 연결부 강성 확보로 변위 억제' },
        { t: '배수·상재하중 관리',
          box: [ { h: '배수·지표수', k: ['배면 수위저하 침하 주의', '천막보양·배수로'] }, { h: '상재하중', k: ['배면 적재 제한', '적재 시 띠장·Strut 보강'] } ],
          to: '배면 수위·하중 변화로 인한 측압 증가 방지' }
      ] }
    ],
    end: 'BIM 시뮬레이션으로 간섭·위험요소를 사전검토하고 AI 자동계측(IoT)으로 흙막이 붕괴를 예방'
  },
  // =====================================================================
  { no: 1106, topic: '지하수 처리', ss: 12,
    q: '도심지 공사의 굴착공사 중 발생하는 지하수 처리방안에 대하여 설명하시오.',
    src: '스터디 우수답안 요약 (구성: 개요 → 굴착공사 Flowchart → 차수공법 → 배수공법 → 복수·영구배수 → 결론)',
    tip: '차수(유입차단)·배수(공내 수위제어)·복수·영구배수로 나누고, 수위저하 허용 여부 판단 Flowchart와 지반별 공법 구분',
    key: ['배면 수위저하', '유효응력 증가', 'Slurry Wall', 'CIP + JSP·SGR', '침투·할렬주입', 'Well Point', 'Deep Well', 'Recharge Well', '영구배수'],
    wwh: ['굴착 중 지하수 제어', '침하·Piping 방지', '차수·배수·복수 조합'],
    flow: ['사전조사', '영향검토', '수위저하 허용 판단', '차수·배수 공법', '계측관리'],
    figT: '차수벽 + 내부 배수 + 배면 복수', svg: SVG6,
    read: '①차수벽을 불투수층까지 근입 → ②굴착 내부만 Deep Well 배수 → ③배면은 Recharge로 수위 유지',
    code: '차(연속벽·CIP+그라우팅·약액) / 배(WP·DW) / 복수 / 영구배수',
    ov: ['① 도심지 굴착 중 배수에 의존하면 배면 지하수위 저하로 유효응력이 증가하여 인접구조물 부등침하 유발',
         '② 지반조건에 맞는 차수와 배면 수위 유지 공법, 완공 후 영구배수를 종합 적용'],
    tree: { h: '공법 선정 Flowchart', cols: [
        { h: '사전조사', k: ['주상도·지하수위', '투수계수·GPR'] },
        { h: '영향검토', k: ['BIM·3D 해석', '수위저하 시뮬레이션'] },
        { h: '판단', k: ['허용: 배수공법', '불허: 차수공법'] }],
      to: '지반·경제성·시공성·환경성 고려 하이브리드 선정' },
    blocks: [
      { h: '차수공법 (지하수 유입차단)', subs: [
        { t: '지하연속벽 (Slurry Wall)', fig: F.gwSlurry, pts: ['벽체 강성·차수효과 우수', '흙막이 + 차수벽 역할', '패널 이음부 지수판 시공 철저'] },
        { t: 'CIP + 보조 그라우팅', fig: F.gwCip, pts: ['CIP 배면 JSP·SGR 주입', '불투수층(연암)까지 근입', 'CIP 공극부 누수·Piping 차단'] },
        { t: '약액주입공법',
          box: [ { h: '침투주입', k: ['사질토', '지반교란 없이 침투'] }, { h: '할렬주입', k: ['점성토', '균열 유도 후 주입'] } ],
          to: '대형장비 진입이 어려운 도심지에 효과적' }
      ] },
      { h: '배수공법 (공내 수위제어)', subs: [
        { t: 'Well Point 공법', fig: F.gwWp, pts: ['촘촘한 집수관 + 진공펌프 강제배수', '투수계수 작은 실트·사질토', '토사유출 대비 필터 관리'] },
        { t: 'Deep Well 공법', fig: F.gwDw, pts: ['깊은 우물 + 수중펌프 대량배수', '투수계수 큰 모래·자갈층', '차수벽 형성 후 내부에서만 가동'] }
      ] },
      { h: '배면 수위유지·영구배수', subs: [
        { t: 'Recharge Well (복수)', fig: F.gwRe, pts: ['배수된 지하수를 외부 우물로 재주입', '배면수위·유효응력 보존', '주입압 과다 시 수압상승 주의'] },
        { t: '영구배수 (준공 후)',
          steps: ['기초하부 유공관 집수', '배수판 유도로·토사유입 방지', '집수정 자동펌핑 배출'] }
      ] }
    ],
    end: '도심지 굴착 지하수 처리는 차수 → 배수 → 계측관리 순으로, IoT 실시간 Smart 계측으로 배면 수위 관리'
  },
  // =====================================================================
  { no: 1107, topic: '암파쇄공법', ss: 0,
    q: '도심지에서 건축물 지하공사시 고심도의 터파기를 할때 적용가능한 암 파쇄공법에 대하여 설명하시오.',
    src: '스터디 우수답안 요약 (구성: 개요 → 공법 선정 시 고려사항 → 암파쇄공법 종류 5 (방법·장단점·적용) → 적용 시 핵심관리 Point → 결론)',
    tip: '선정 고려사항(암질·인접거리·관리항목) → 공법 5종 장단점·적용 → 관리 Point(암반분류·Smart 계측·단계굴착)',
    key: ['RQD·RMR', '제어발파', '브레이커', '리퍼', '유압식 암파쇄기', '정적파쇄제', '진동속도(PPV)', '인접건물 5~10m', 'UCS 시험'],
    wwh: ['고심도 암반 굴착', '소음·진동·민원 최소화', '암질·인접조건별 공법 선정'],
    flow: ['암반조사(RQD·RMR)', '공법 선정', '천공·파쇄', '단계굴착·지보공', '계측관리'],
    figT: '고심도 터파기 암반층과 공법 적용', svg: SVG7,
    read: '①인접건물 거리·소음진동 기준 확인 → ②상부 풍화암·연암은 브레이커·리퍼 → ③하부 경암은 제어발파·무진동 파쇄',
    code: '제·브·리·유·정 (공법 5) / 암·S·단 (관리 3)',
    ov: ['① 도심지 건축물 지하층 확대로 고심도 굴착이 증가하며 연암·경암 출현 시 소음·진동·비산석 발생',
         '② 현장여건·암질·주변구조물 영향범위를 종합 검토하여 암파쇄공법 선정'],
    tree: { h: '공법 선정 시 고려사항', cols: [
        { h: '선정기준', k: ['RQD·RMR', '절리상태', '굴착심도·작업공간'] },
        { h: '주변조건', k: ['인접건축물 거리', '소음·진동 허용', '공기·경제성'] },
        { h: '관리항목', k: ['진동·소음', '비산석', '침하·공기'] }],
      to: '선정기준·관리항목 종합 검토' },
    blocks: [
      { h: '암파쇄공법 종류 (발파·기계식)', subs: [
        { t: '제어발파공법', fig: F.rBlast, pts: ['최소장약, 진동허용기준 이내', '장: 굴착속도·경제성 / 단: 진동·민원', '적용: 영향 적은 구간, 심부 경암'] },
        { t: '브레이커 공법', fig: F.rBreak, pts: ['굴착기 유압해머 반복타격', '장: 천공 불필요 / 단: 소음·마모', '적용: 연암·풍화암, 중소규모'] },
        { t: '리퍼공법',
          box: [ { h: '장점', k: ['진동 거의 없음', '경제성·연속작업'] }, { h: '단점', k: ['경암 적용 곤란', '생산성 제한'] } ],
          to: '불도저 후면 리퍼로 풍화암·연암 절취' }
      ] },
      { h: '암파쇄공법 종류 (무진동)', subs: [
        { t: '유압식 암파쇄기', fig: F.rHyd, pts: ['천공 후 유압 실린더 팽창력 분리', '장: 무진동·저소음 / 단: 생산성', '적용: 인접건물 5~10m 이내'] },
        { t: '정적파쇄제 공법', fig: F.rStatic, pts: ['천공 후 파쇄제 수화팽창압', '단: 장시간 소요·대량굴착 비효율', '적용: 병원·학교·지하철 인접'] }
      ] },
      { h: '적용 시 핵심관리 Point', subs: [
        { t: '암반분류·Smart 계측',
          box: [ { h: '암반분류', k: ['RQD·RMR·UCS 시험', '암질별 공법 선정'] }, { h: 'Smart 계측', k: ['진동계·소음계', '균열계·경사계·수위계'] } ],
          to: '암질 확인과 실시간 계측으로 공법 검증' },
        { t: '단계굴착·안전관리',
          steps: ['굴착과 흙막이 지보공 병행', '과굴착 방지, 이완영역 최소화', '발파 시 진동속도(PPV) 관리'] }
      ] }
    ],
    end: '생산성보다 주변 환경영향을 우선하여 암반강도·인접구조물·공사비·공기를 종합 검토한 공법 조합으로 굴착계획 수립'
  },
  // =====================================================================
  { no: 1108, topic: '굴착 사전조사', ss: 7,
    q: '대규모 도심지공사에서 지반굴착 공사 시 사전조사사항, 발생되는 문제점 및 현상에 대하여 설명하시오.',
    src: '스터디 우수답안 요약 (구성: 개요 → 사전조사사항 → 발생되는 문제점 및 현상 → 문제 방지대책 → 결론)',
    tip: '사전조사(지반·주변현황·매설물) → 문제점·현상(침하·지하수, 흙막이 변형, 민원) → 방지대책, 그림에 현상 위치 표시',
    key: ['지층분포·N값', '지하수위', '인근건물·도로', '지하매설물', 'Heaving·Boiling·Piping', 'Strut 변형', '지하안전평가', '부분굴토', '소음·진동 민원'],
    wwh: ['굴착 전 조사·현상 파악', '침하·균열·민원 예방', '조사·대책·계측'],
    flow: ['사전조사', '문제점 예측', '지하안전평가', '굴토계획', '계측관리'],
    figT: '지반굴착 시 발생되는 문제점 및 현상', svg: SVG8,
    read: '①지하수위 변동·배면 토사유실 → ②굴착저면 Heaving·Boiling → ③인근건물·도로 침하·균열',
    code: '조사(지·주·매·지안평) / 현상(침·흙·민) / 대책(구조·굴토·계측·인접)',
    ov: ['① 대규모 도심지 공사에서 지반굴착으로 주변지반 침하·인근건물 균열 및 각종 민원 발생',
         '② 지반굴착 시 문제점을 사전 파악하여 안전사고를 방지하고 민원이 발생하지 않도록 관리'],
    tree: { h: '문제점 발생 Mechanism', cols: [
        { h: '굴착', k: ['흙막이 변위', 'Strut 변형'] },
        { h: '지하수', k: ['수위 저하·유실', 'Boiling·Piping'] },
        { h: '주변 영향', k: ['지반·도로 침하', '건물 균열·민원'] }],
      to: '굴착·지하수 변화 → 주변 침하·균열·민원' },
    blocks: [
      { h: '사전조사 사항', subs: [
        { t: '지반·지하수 조사',
          box: [ { h: '지반조사', k: ['지층분포·N값', '시추·토질시험'] }, { h: '지하수', k: ['지하수위·피압수', '투수계수'] } ],
          to: '흙막이·차수공법 선정 근거 확보' },
        { t: '주변현황·지하매설물',
          box: [ { h: '주변현황', k: ['인근건물(학교·병원)', '도로·교통상황'] }, { h: '지하매설물', k: ['매설물 위치확인', '전력·통신·상하수도'] } ],
          to: '지반·주변·매설물 조사로 굴착 영향 예측' },
        { t: '지하안전평가 실시',
          box: [ { h: '소규모 지하안전평가', k: ['굴착깊이 10~20m'] }, { h: '지하안전평가', k: ['굴착깊이 20m 이상'] } ],
          to: '지반·지하수위·침하 사전조사 및 대책수립' }
      ] },
      { h: '발생되는 문제점 및 현상', subs: [
        { t: '지반침하·지하수위 변화', fig: F.pSettle, pts: ['인근 건물·도로 침하, 매설물 파손', 'Heaving·Boiling·Piping 발생'] },
        { t: '흙막이 구조물 변형·붕괴', fig: F.pWall, pts: ['흙막이벽 변위·전도', 'Strut 변형 및 파괴'] },
        { t: '공사관련 민원',
          box: [ { h: '환경', k: ['소음·진동', '비산먼지'] }, { h: '주변', k: ['교통체증', '인근건물 균열'] } ],
          to: '공사 전 민원 요인 사전 파악' }
      ] },
      { h: '문제 방지대책', subs: [
        { t: '흙막이 구조 안전성',
          steps: ['구조계산: 허용응력·접합부 강도', '근입깊이: 토질·토압별 적정깊이', '적정공법: 구조·강성·종류 검토'] },
        { t: '굴토계획 수립', fig: F.pDig, pts: ['공정에 따라 부분굴토', '수동토압 증대 효과', 'Strut 설치 후 굴토'] },
        { t: '계측관리·지하수 처리', fig: F.pMeas, pts: ['주기적 측정으로 변형 관측·기록', '영구배수·강제배수 등 적용'] },
        { t: '인접건축물 보호·민원 방지',
          box: [ { h: '인접건축물', k: ['외부·바닥·벽 균열조사'] }, { h: '민원방지', k: ['장비 소음방지기 부착', '방음벽·분진망 설치'] } ],
          to: '사전 균열조사와 방음·방진시설로 민원 방지' }
      ] }
    ],
    end: '지반굴착 전 사전조사를 철저히 하여 안전사고·민원 방지대책을 수립하고 계측관리로 공사 안전과 품질 확보'
  }
] };
})();
