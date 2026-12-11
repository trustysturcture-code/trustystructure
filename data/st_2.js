// 스터디 우수답안 기초·부력·지하수 — 형식: data/SCHEMA_WR.md
window.MO = window.MO || {};
(function () {
var V = '<svg viewBox="0 0 300 150">', E = '</svg>';
var F = {};
// ── 1201 부력 영향 ──
F.slabUp = V +
  '<line x1="60" y1="20" x2="60" y2="110" class="ln"/><line x1="200" y1="20" x2="200" y2="110" class="ln"/>' +
  '<rect x="50" y="110" width="160" height="14" class="conc"/>' +
  '<path d="M65,106 Q130,80 195,106" class="rd dash"/>' +
  '<line x1="110" y1="40" x2="110" y2="70" class="ar"/><line x1="150" y1="40" x2="150" y2="70" class="ar"/>' +
  '<line x1="90" y1="146" x2="90" y2="128" class="ar"/><line x1="130" y1="146" x2="130" y2="128" class="ar"/><line x1="170" y1="146" x2="170" y2="128" class="ar"/>' +
  '<text x="66" y="30" class="s2">W: 자중</text>' +
  '<text x="212" y="70" class="s2 r">역방향 휨</text>' +
  '<text x="212" y="100" class="s2">인장균열</text>' +
  '<text x="185" y="144" class="s2 bl">양압력</text>' + E;
F.soil = V +
  '<rect x="40" y="30" width="220" height="14" class="conc"/>' +
  '<line x1="150" y1="44" x2="150" y2="120" class="ln2 dash"/>' +
  '<line x1="95" y1="112" x2="95" y2="50" class="ar"/><line x1="205" y1="112" x2="205" y2="50" class="ar"/>' +
  '<text x="20" y="80" class="s2 r">Boiling</text>' +
  '<text x="215" y="80" class="s2 r">Swelling</text>' +
  '<text x="20" y="140" class="s2">사질토 k 10⁻³~10²</text>' +
  '<text x="160" y="140" class="s2">점성토 k 10⁻⁸~10⁻³</text>' + E;
F.drain = V +
  '<rect x="20" y="40" width="110" height="16" class="conc"/><rect x="170" y="40" width="110" height="16" class="conc"/>' +
  '<rect x="130" y="40" width="40" height="70" class="bx"/>' +
  '<path d="M20,62 L30,68 L40,62 L50,68 L60,62 L70,68 L80,62 L90,68 L100,62 L110,68 L120,62 L130,66" class="ln2"/>' +
  '<line x1="150" y1="100" x2="150" y2="20" class="ln"/><line x1="150" y1="20" x2="200" y2="20" class="ar"/>' +
  '<line x1="100" y1="74" x2="128" y2="84" class="ar"/>' +
  '<text x="205" y="25" class="s2">배수</text>' +
  '<text x="20" y="95" class="s2">Drain Board</text>' +
  '<text x="180" y="105" class="s2">Sump Pit</text>' +
  '<text x="180" y="135" class="s2 r">양압력 소산</text>' + E;
F.anchor = V +
  '<rect x="40" y="20" width="140" height="18" class="conc"/>' +
  '<line x1="110" y1="10" x2="110" y2="135" class="ln"/><rect x="100" y="8" width="20" height="6" class="bx2"/>' +
  '<rect x="100" y="96" width="20" height="40" class="bx3"/>' +
  '<line x1="20" y1="94" x2="170" y2="94" class="ln2 dash"/>' +
  '<text x="125" y="70" class="s2">자유장</text>' +
  '<text x="125" y="122" class="s2">정착장</text>' +
  '<text x="185" y="88" class="s2">연암 RQD 20% 이상</text>' +
  '<text x="190" y="30" class="s2 r">W + T > B × 1.2</text>' + E;
F.weight = V +
  '<line x1="60" y1="15" x2="60" y2="110" class="ln"/><line x1="220" y1="15" x2="220" y2="110" class="ln"/>' +
  '<rect x="40" y="110" width="200" height="14" class="conc"/>' +
  '<line x1="60" y1="80" x2="220" y2="80" class="ln"/>' +
  '<circle cx="80" cy="95" r="7" class="bx"/><circle cx="105" cy="97" r="7" class="bx"/><circle cx="130" cy="95" r="7" class="bx"/><circle cx="155" cy="97" r="7" class="bx"/><circle cx="180" cy="95" r="7" class="bx"/><circle cx="203" cy="97" r="7" class="bx"/>' +
  '<line x1="140" y1="25" x2="140" y2="65" class="ar"/>' +
  '<line x1="226" y1="40" x2="226" y2="75" class="ar"/>' +
  '<text x="150" y="45" class="s2 r">자중 증대</text>' +
  '<text x="232" y="60" class="s2">주면마찰</text>' +
  '<text x="232" y="100" class="s2">채움재</text>' + E;
// ── 1202 양압력·영구배수 ──
F.bVsU = V +
  '<rect x="30" y="30" width="90" height="60" class="bx"/><rect x="30" y="60" width="90" height="30" class="bx2"/>' +
  '<line x1="15" y1="60" x2="135" y2="60" class="bl dash"/>' +
  '<line x1="55" y1="118" x2="55" y2="96" class="ar"/><line x1="95" y1="118" x2="95" y2="96" class="ar"/>' +
  '<rect x="170" y="30" width="100" height="50" class="bx"/>' +
  '<line x1="160" y1="62" x2="168" y2="62" class="bl dash"/>' +
  '<line x1="190" y1="114" x2="190" y2="86" class="ar"/><line x1="220" y1="114" x2="220" y2="86" class="ar"/><line x1="250" y1="114" x2="250" y2="86" class="ar"/>' +
  '<line x1="280" y1="62" x2="280" y2="80" class="ln2"/><text x="285" y="76" class="s2">h</text>' +
  '<text x="20" y="140" class="s2 r">부력 B = γw·V</text>' +
  '<text x="165" y="140" class="s2 r">양압력 P = γw·h</text>' + E;
F.layer = V +
  '<rect x="20" y="30" width="260" height="16" class="conc"/>' +
  '<rect x="20" y="50" width="260" height="24" class="bx2"/>' +
  '<circle cx="150" cy="62" r="7" class="bx"/>' +
  '<line x1="30" y1="58" x2="270" y2="70" class="rd dash"/>' +
  '<text x="20" y="22" class="s2">기초 Slab</text>' +
  '<text x="20" y="100" class="s2 r">배수층 300mm 이상</text>' +
  '<text x="20" y="125" class="s2 r">유공관 구배 1/100</text>' + E;
F.pit = V +
  '<rect x="40" y="30" width="90" height="100" class="bx"/>' +
  '<line x1="45" y1="90" x2="125" y2="90" class="bl dash"/>' +
  '<rect x="55" y="105" width="18" height="18" class="bx3"/><rect x="95" y="105" width="18" height="18" class="bx3"/>' +
  '<line x1="64" y1="105" x2="64" y2="15" class="ln"/><line x1="64" y1="15" x2="120" y2="15" class="ar"/>' +
  '<text x="150" y="40" class="s2">펌프 가동 점검</text>' +
  '<text x="150" y="75" class="s2">퇴적물 제거</text>' +
  '<text x="150" y="110" class="s2 r">비상발전기 점검</text>' +
  '<text x="150" y="140" class="s2">CCTV 조사</text>' + E;
// ── 1203 영구배수 (양압력 저감) ──
F.mat = V +
  '<rect x="30" y="20" width="150" height="100" class="bx"/>' +
  '<line x1="30" y1="45" x2="180" y2="45" class="ln2"/><line x1="30" y1="70" x2="180" y2="70" class="ln2"/><line x1="30" y1="95" x2="180" y2="95" class="ln2"/>' +
  '<line x1="105" y1="20" x2="105" y2="120" class="ln"/>' +
  '<rect x="95" y="120" width="20" height="16" class="bx3"/>' +
  '<text x="190" y="50" class="s2">Drain Board</text>' +
  '<text x="190" y="90" class="s2">PE Film</text>' +
  '<text x="122" y="145" class="s2 r">집수정 연결</text>' + E;
F.trench = V +
  '<line x1="20" y1="40" x2="60" y2="40" class="ln"/><line x1="220" y1="40" x2="290" y2="40" class="ln"/>' +
  '<path d="M60,40 L80,110 L200,110 L220,40" class="ln"/>' +
  '<circle cx="140" cy="85" r="12" class="bx"/>' +
  '<circle cx="100" cy="95" r="5" class="bx2"/><circle cx="178" cy="95" r="5" class="bx2"/><circle cx="112" cy="62" r="4" class="bx2"/><circle cx="168" cy="62" r="4" class="bx2"/>' +
  '<line x1="154" y1="84" x2="226" y2="78" class="ld"/>' +
  '<text x="230" y="80" class="s2 r">유공관</text>' +
  '<text x="230" y="105" class="s2">자갈 포설</text>' +
  '<text x="20" y="140" class="s2">부직포 감싸기</text>' + E;
F.clog = V +
  '<rect x="24" y="34" width="192" height="32" class="ln2 dash"/>' +
  '<rect x="30" y="40" width="180" height="20" class="bx2"/>' +
  '<line x1="120" y1="28" x2="120" y2="72" class="rd"/>' +
  '<line x1="245" y1="26" x2="218" y2="40" class="ar"/>' +
  '<text x="230" y="15" class="s2">토사 유입</text>' +
  '<text x="20" y="100" class="s2 r">겹침 100mm 이상</text>' +
  '<text x="20" y="125" class="s2">토목섬유(Filter)</text>' + E;
F.pipe = V +
  '<rect x="20" y="50" width="20" height="20" class="bx3"/><rect x="250" y="50" width="20" height="20" class="bx3"/>' +
  '<line x1="40" y1="60" x2="250" y2="60" class="ln"/>' +
  '<line x1="90" y1="35" x2="90" y2="85" class="ln2"/><line x1="145" y1="35" x2="145" y2="85" class="ln2"/><line x1="200" y1="35" x2="200" y2="85" class="ln2"/>' +
  '<line x1="30" y1="105" x2="260" y2="105" class="ln2"/>' +
  '<text x="100" y="125" class="s2 r">50m 이내 집수정</text>' +
  '<text x="40" y="25" class="s2">Ø75~100mm</text>' +
  '<text x="170" y="25" class="s2">구배 1/100</text>' + E;
// ── 1204 기초 침하 ──
F.sGraph = V +
  '<line x1="30" y1="30" x2="200" y2="30" class="ar"/><line x1="30" y1="30" x2="30" y2="140" class="ar"/>' +
  '<path d="M30,30 Q35,58 60,62 L200,64" class="ln2"/>' +
  '<path d="M30,30 Q45,85 100,90 L200,92" class="bl"/>' +
  '<path d="M30,30 Q60,110 200,128" class="rd"/>' +
  '<text x="205" y="34" class="s2">시간</text>' +
  '<text x="36" y="148" class="s2">침하량</text>' +
  '<text x="205" y="68" class="s2">SE 탄성</text>' +
  '<text x="205" y="96" class="s2 bl">SC 압밀</text>' +
  '<text x="205" y="132" class="s2 r">Ss 2차 압밀</text>' + E;
F.sShape = V +
  '<line x1="55" y1="20" x2="55" y2="50" class="ln"/><line x1="150" y1="20" x2="150" y2="50" class="ln"/><line x1="245" y1="20" x2="245" y2="50" class="ln"/>' +
  '<rect x="20" y="50" width="70" height="22" class="conc"/><rect x="20" y="72" width="70" height="22" class="ln2 dash"/>' +
  '<rect x="115" y="50" width="70" height="22" class="conc"/><path d="M115,72 L185,92 L185,110 L115,90 Z" class="ln2 dash"/>' +
  '<rect x="210" y="50" width="70" height="22" class="conc"/>' +
  '<line x1="220" y1="72" x2="220" y2="85" class="ar"/><line x1="245" y1="72" x2="245" y2="96" class="ar"/><line x1="270" y1="72" x2="270" y2="110" class="ar"/>' +
  '<text x="55" y="135" text-anchor="middle" class="s2">균등침하</text>' +
  '<text x="150" y="135" text-anchor="middle" class="s2">전도침하</text>' +
  '<text x="245" y="135" text-anchor="middle" class="s2 r">부등침하</text>' + E;
F.sMeas = V +
  '<line x1="20" y1="70" x2="108" y2="70" class="ln"/><line x1="112" y1="70" x2="290" y2="70" class="ln"/>' +
  '<rect x="210" y="22" width="70" height="48" class="bx"/>' +
  '<line x1="110" y1="60" x2="110" y2="145" class="ln"/>' +
  '<line x1="20" y1="88" x2="108" y2="88" class="ln2"/>' +
  '<line x1="140" y1="70" x2="140" y2="145" class="bl dash"/>' +
  '<text x="210" y="15" class="s2">건물경사계</text>' +
  '<text x="125" y="58" class="s2">지표침하계</text>' +
  '<text x="20" y="82" class="s2">하중계</text>' +
  '<text x="148" y="100" class="s2">지중경사계</text>' +
  '<text x="148" y="125" class="s2 bl">지하수위계</text>' + E;
F.sCip = V +
  '<rect x="20" y="20" width="50" height="40" class="bx"/>' +
  '<line x1="20" y1="60" x2="95" y2="60" class="ln"/>' +
  '<rect x="95" y="60" width="20" height="80" class="bx2"/><rect x="115" y="60" width="10" height="80" class="conc"/>' +
  '<line x1="125" y1="85" x2="290" y2="85" class="ln2"/><line x1="125" y1="132" x2="290" y2="132" class="ln"/>' +
  '<text x="20" y="15" class="s2">인접 건물</text>' +
  '<text x="135" y="76" class="s2">CIP 흙막이</text>' +
  '<text x="135" y="112" class="s2 r">JSP 차수보강</text>' + E;
F.sUnder = V +
  '<rect x="40" y="15" width="110" height="45" class="bx"/>' +
  '<rect x="30" y="60" width="130" height="14" class="conc"/>' +
  '<line x1="160" y1="55" x2="290" y2="55" class="ln"/>' +
  '<line x1="60" y1="74" x2="60" y2="135" class="rd"/><line x1="95" y1="74" x2="95" y2="135" class="rd"/><line x1="130" y1="74" x2="130" y2="135" class="rd"/>' +
  '<line x1="134" y1="106" x2="166" y2="106" class="ld"/>' +
  '<text x="170" y="85" class="s2">약액주입</text>' +
  '<text x="170" y="110" class="s2 r">Micro Pile</text>' +
  '<text x="170" y="135" class="s2">CGS·JSP 지반개량</text>' + E;
// ── 1205 두부파손 ──
F.hType = V +
  '<rect x="30" y="35" width="40" height="80" class="conc"/><path d="M36,35 L40,50 M50,35 L52,48 M62,35 L58,47" class="rd"/>' +
  '<rect x="130" y="35" width="40" height="80" class="conc"/><path d="M130,70 L138,64 L146,72 L154,64 L162,72 L170,66" class="rd"/>' +
  '<rect x="230" y="35" width="40" height="80" class="conc"/><path d="M240,40 L242,105 M250,38 L249,100 M260,42 L261,108" class="rd"/>' +
  '<text x="50" y="140" text-anchor="middle" class="s2">말뚝머리 파손</text>' +
  '<text x="150" y="140" text-anchor="middle" class="s2">전단 파괴</text>' +
  '<text x="250" y="140" text-anchor="middle" class="s2">종방향 균열</text>' + E;
F.hTest = V +
  '<rect x="20" y="30" width="150" height="40" class="bx"/>' +
  '<circle cx="40" cy="50" r="7" class="bx3"/><circle cx="95" cy="50" r="7" class="bx3"/><circle cx="150" cy="50" r="7" class="bx3"/>' +
  '<line x1="40" y1="20" x2="150" y2="20" class="ln2"/>' +
  '<text x="56" y="14" class="s2">15m</text><text x="111" y="14" class="s2">15m</text>' +
  '<text x="180" y="50" class="s2">1,500m² → 2개소</text>' +
  '<text x="180" y="75" class="s2">3,000m² → 3개소</text>' +
  '<text x="20" y="110" class="s2 r">중단 없이 연속항타</text>' + E;
F.hStock = V +
  '<rect x="20" y="120" width="170" height="8" class="bx3"/>' +
  '<circle cx="45" cy="100" r="18" class="bx"/><circle cx="85" cy="100" r="18" class="bx"/><circle cx="125" cy="100" r="18" class="bx"/><circle cx="165" cy="100" r="18" class="bx"/>' +
  '<circle cx="65" cy="67" r="18" class="bx"/><circle cx="105" cy="67" r="18" class="bx"/><circle cx="145" cy="67" r="18" class="bx"/>' +
  '<path d="M22,118 L28,106 L34,118 Z" class="rd"/><path d="M176,118 L182,106 L188,118 Z" class="rd"/>' +
  '<text x="200" y="60" class="s2 r">2단 적재 이하</text>' +
  '<text x="200" y="85" class="s2">균열 검사</text>' +
  '<text x="200" y="110" class="s2">끝단 쐐기</text>' + E;
F.hVert = V +
  '<rect x="40" y="20" width="24" height="110" class="conc"/><path d="M64,20 L82,130" class="ln2 dash"/>' +
  '<circle cx="230" cy="92" r="16" class="bx"/><circle cx="244" cy="102" r="16" class="ln2 dash"/>' +
  '<line x1="230" y1="92" x2="244" y2="102" class="rd"/>' +
  '<text x="90" y="40" class="s2 r">경사도 1/50 이하</text>' +
  '<text x="90" y="65" class="s2">Tilt 센서 계측</text>' +
  '<text x="150" y="140" class="s2 r">위치 D/4·100mm 중 큰 값</text>' + E;
F.hCush = V +
  '<path d="M40,60 L40,30 L160,30 L160,60" class="ln"/>' +
  '<rect x="50" y="34" width="100" height="16" class="bx2"/><line x1="50" y1="42" x2="150" y2="42" class="ln2"/>' +
  '<rect x="60" y="52" width="80" height="90" class="conc"/>' +
  '<text x="175" y="30" class="s2">Pile Cap (강재)</text>' +
  '<text x="175" y="55" class="s2 r">Cushion 2겹</text>' +
  '<text x="175" y="80" class="s2">50mm 합판 교차</text>' + E;
F.hPdam = V +
  '<rect x="30" y="20" width="50" height="26" class="bx3"/>' +
  '<rect x="40" y="60" width="30" height="80" class="conc"/>' +
  '<rect x="143" y="70" width="14" height="10" class="bx"/>' +
  '<line x1="150" y1="80" x2="135" y2="125" class="ln"/><line x1="150" y1="80" x2="165" y2="125" class="ln"/>' +
  '<line x1="142" y1="74" x2="82" y2="36" class="ln2 dash"/>' +
  '<text x="180" y="40" class="s2">바코드 인식</text>' +
  '<text x="180" y="75" class="s2">항타계측 분석</text>' +
  '<text x="150" y="145" class="s2 r">최종관입량·파손 확인</text>' + E;
// ── 1206 말뚝파손 ──
F.pBore = V +
  '<rect x="20" y="20" width="150" height="100" class="bx"/>' +
  '<circle cx="40" cy="40" r="6" class="bx"/><circle cx="150" cy="40" r="6" class="bx"/><circle cx="40" cy="100" r="6" class="bx"/><circle cx="150" cy="100" r="6" class="bx"/>' +
  '<circle cx="80" cy="55" r="6" class="rf"/><circle cx="120" cy="80" r="6" class="rf"/><circle cx="95" cy="100" r="6" class="rf"/>' +
  '<text x="180" y="45" class="s2">BH 본조사</text>' +
  '<text x="180" y="85" class="s2 r">추가 Boring</text>' +
  '<text x="20" y="142" class="s2">전석층·경사지반</text>' + E;
F.pPda = V +
  '<rect x="50" y="20" width="30" height="120" class="conc"/>' +
  '<rect x="42" y="45" width="8" height="10" class="bx3"/><rect x="80" y="45" width="8" height="10" class="bx3"/>' +
  '<line x1="20" y1="90" x2="120" y2="90" class="ln"/>' +
  '<circle cx="200" cy="70" r="30" class="bx"/>' +
  '<rect x="166" y="65" width="6" height="10" class="bx3"/><rect x="228" y="65" width="6" height="10" class="bx3"/>' +
  '<text x="95" y="42" class="s2 b">PDA</text>' +
  '<text x="130" y="20" class="s2">변형률계·가속도계</text>' +
  '<text x="165" y="125" class="s2 r">180° 간격</text>' + E;
F.pCush = V +
  '<rect x="40" y="15" width="120" height="16" class="bx3"/>' +
  '<line x1="100" y1="32" x2="100" y2="48" class="ar"/>' +
  '<rect x="60" y="50" width="80" height="12" class="bx2"/>' +
  '<rect x="60" y="64" width="80" height="76" class="conc"/>' +
  '<text x="170" y="27" class="s2">Hammer</text>' +
  '<text x="150" y="60" class="s2 r">Cushion (100mm 합판)</text>' +
  '<text x="150" y="100" class="s2">응력 분산</text>' + E;
F.pEnergy = V +
  '<line x1="30" y1="130" x2="280" y2="130" class="ar"/><line x1="30" y1="130" x2="30" y2="15" class="ar"/>' +
  '<path d="M30,115 L80,115 Q95,115 100,95 L150,95 Q165,95 170,70 L220,70 Q235,70 240,35 L275,35" class="rd"/>' +
  '<text x="36" y="20" class="s2">타격에너지</text>' +
  '<text x="245" y="147" class="s2">심도</text>' +
  '<text x="40" y="108" class="s2">매립층</text>' +
  '<text x="110" y="88" class="s2">풍화토</text>' +
  '<text x="180" y="63" class="s2">풍화암</text>' + E;
F.pPre = V +
  '<line x1="20" y1="30" x2="290" y2="30" class="ln"/>' +
  '<path d="M20,130 L120,100 L170,115 L290,90" class="ln"/>' +
  '<rect x="60" y="30" width="24" height="88" class="conc"/>' +
  '<path d="M205,30 L215,40 L205,50 L215,60 L205,70 L215,80 L205,90 L215,100" class="ln2"/>' +
  '<line x1="110" y1="70" x2="170" y2="70" class="ar"/>' +
  '<text x="110" y="60" class="s2">Pre-boring</text>' +
  '<text x="222" y="60" class="s2 r">T4 비트 굴착</text>' +
  '<text x="20" y="148" class="s2">경사지반</text>' + E;

// ── 1207 기초형식 선정 고려사항·품질확보 (원본 손그림 구도) ──
F.fdN = V +
  '<line x1="40" y1="20" x2="200" y2="20" class="ln"/><line x1="40" y1="20" x2="40" y2="145" class="ln"/>' +
  '<path d="M45,25 Q60,60 80,75 Q120,100 180,140" class="ln2"/>' +
  '<line x1="40" y1="60" x2="200" y2="60" class="bl dash"/>' +
  '<text x="8" y="90" class="s2">심도</text>' +
  '<text x="206" y="25" class="s2">N치</text>' +
  '<text x="100" y="50" class="s2 bl">연약지반</text>' +
  '<text x="205" y="140" class="s2">지지층</text>' + E;
F.fdEnv = V +
  '<line x1="10" y1="50" x2="290" y2="50" class="ln"/>' +
  '<rect x="15" y="10" width="60" height="40" class="bx"/>' +
  '<rect x="10" y="50" width="70" height="14" class="conc"/>' +
  '<rect x="110" y="40" width="6" height="100" class="conc"/>' +
  '<rect x="130" y="56" width="150" height="84" class="ln dash"/>' +
  '<path d="M96,40 Q104,32 96,24 M104,42 Q114,32 104,20" class="rd"/>' +
  '<line x1="10" y1="92" x2="108" y2="92" class="bl dash"/>' +
  '<text x="20" y="35" class="s2">인접건물</text>' +
  '<text x="10" y="82" class="s2">Mass 기초</text>' +
  '<text x="122" y="28" class="s2 r">진동·소음</text>' +
  '<text x="180" y="104" class="s2">시공부지</text>' +
  '<text x="20" y="110" class="s2 bl">지하수위</text>' + E;
F.fdSpt = V +
  '<line x1="150" y1="10" x2="150" y2="112" class="ln2"/>' +
  '<rect x="140" y="12" width="20" height="14" class="bx3"/>' +
  '<rect x="136" y="40" width="28" height="6" class="bx2"/>' +
  '<line x1="60" y1="70" x2="240" y2="70" class="ln"/>' +
  '<line x1="144" y1="60" x2="144" y2="110" class="ln"/><line x1="156" y1="60" x2="156" y2="110" class="ln"/>' +
  '<rect x="144" y="112" width="12" height="30" class="bx3"/>' +
  '<text x="40" y="24" class="s2">해머 63.5kg</text>' +
  '<text x="172" y="36" class="s2">낙하고 760mm</text>' +
  '<text x="172" y="92" class="s2">케이싱</text>' +
  '<text x="90" y="132" class="s2">샘플러</text>' +
  '<text x="172" y="132" class="s2 r">관입량 300mm</text>' + E;
F.fdWell = V +
  '<line x1="10" y1="30" x2="290" y2="30" class="ln"/>' +
  '<rect x="100" y="30" width="6" height="110" class="conc"/>' +
  '<rect x="20" y="80" width="78" height="60" class="bx"/>' +
  '<line x1="200" y1="20" x2="200" y2="130" class="ln2"/>' +
  '<line x1="200" y1="20" x2="285" y2="20" class="ar"/>' +
  '<circle cx="232" cy="20" r="6" class="ln"/>' +
  '<path d="M106,90 Q170,95 200,125 Q230,95 290,70" class="bl dash"/>' +
  '<text x="26" y="114" class="s2">지하구조물</text>' +
  '<text x="210" y="56" class="s2">Well Point</text>' +
  '<text x="120" y="142" class="s2 bl">수위저하</text>' +
  '<text x="244" y="42" class="s2">펌프</text>' + E;
F.fdPda = V +
  '<rect x="40" y="10" width="40" height="135" class="conc"/>' +
  '<rect x="44" y="40" width="8" height="12" class="bx3"/><rect x="68" y="40" width="8" height="12" class="bx3"/>' +
  '<path d="M80,46 L120,46 L120,90 L170,90" class="ln"/>' +
  '<rect x="170" y="60" width="110" height="60" class="bx"/>' +
  '<path d="M180,100 L195,100 L200,80 L206,110 L212,90 L220,100 L270,100" class="rd"/>' +
  '<text x="86" y="30" class="s2">변형률계·가속도계</text>' +
  '<text x="170" y="52" class="s2">항타분석기(PDA)</text>' +
  '<text x="150" y="142" class="s2 r">동재하시험</text>' + E;
F.fdBuoy = V +
  '<rect x="20" y="10" width="10" height="44" class="conc"/>' +
  '<rect x="20" y="40" width="260" height="14" class="conc"/>' +
  '<rect x="116" y="58" width="68" height="46" class="ln dash"/>' +
  '<rect x="120" y="62" width="60" height="38" class="soil"/>' +
  '<circle cx="150" cy="80" r="12" class="ln2"/>' +
  '<line x1="70" y1="140" x2="70" y2="110" class="ar"/><line x1="272" y1="140" x2="272" y2="110" class="ar"/>' +
  '<text x="40" y="30" class="s2">기초 Slab</text>' +
  '<text x="195" y="84" class="s2">유공관</text>' +
  '<text x="195" y="104" class="s2">부직포·자갈</text>' +
  '<text x="80" y="140" class="s2 bl">양압력</text>' + E;
var SVG7 = '<svg viewBox="0 0 480 280">' +
  '<line x1="10" y1="60" x2="225" y2="60" class="ln"/><line x1="255" y1="60" x2="470" y2="60" class="ln"/>' +
  '<rect x="225" y="20" width="30" height="88" class="conc"/>' +
  '<polygon points="170,130 225,106 255,106 310,130" class="conc"/>' +
  '<rect x="140" y="130" width="200" height="30" class="conc"/>' +
  '<rect x="330" y="96" width="130" height="34" class="conc"/>' +
  '<rect x="120" y="160" width="330" height="8" class="bx2"/>' +
  '<rect x="250" y="168" width="200" height="16" class="soil"/>' +
  '<rect x="165" y="168" width="24" height="80" class="conc"/>' +
  '<line x1="240" y1="10" x2="240" y2="275" class="ln dash"/>' +
  '<line x1="230" y1="262" x2="150" y2="262" class="ar"/><line x1="250" y1="262" x2="320" y2="262" class="ar"/>' +
  '<text x="20" y="52">GL</text>' +
  '<text x="40" y="40">상부구조</text>' +
  '<text x="40" y="112">하부구조</text>' +
  '<text x="380" y="88">지중보</text>' +
  '<text x="350" y="152">기초판</text>' +
  '<text x="10" y="166" class="s2">버림콘크리트</text>' +
  '<text x="330" y="206">잡석지정</text>' +
  '<text x="200" y="215">말뚝</text>' +
  '<text x="60" y="268">말뚝기초</text>' +
  '<text x="330" y="268">직접기초</text>' +
  '<text x="440" y="222" class="n">①</text><text x="296" y="100" class="n">②</text><text x="140" y="232" class="n">③</text>' +
  '</svg>';

window.MO['st2'] = { title: '스터디 우수답안 · 기초·부력·지하수', items: [
// ───────── 1201 부력 영향·부상방지 공법 ─────────
{ no: 1201, topic: '부력·부상방지', ss: 20,
  q: '지하구조물에 미치는 부력의 영향 및 부상방지 공법에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 부상 Mechanism·원인 → 부력의 영향 → 공법 선정 Process → 부상방지 공법 → 결론)',
  tip: '부력의 영향(Slab 부상·연결부 균열·지반 안정성 저하)을 별도 대제목으로 + 공법별 설계조건 수치',
  key: ['부력 B = γw·V', '양압력 U = γw·h·A', 'Fs = W/B ≥ 1.2', '기초 Slab 부상', 'Punching Shear', '영구배수', 'Rock Anchor', '자중증대'],
  wwh: ['지하구조물 부상', '균열·누수·부등침하 방지', '감소·저항 공법 병행'],
  flow: ['사전조사', '현장조사', '부력·안전율 검토', '공법 선정', '시공·계측'],
  figT: '부상 Mechanism (지하수위 상승 → B > W + F)',
  svg: '<svg viewBox="0 0 480 280">' +
    '<line x1="20" y1="60" x2="150" y2="60" class="ln"/><line x1="330" y1="60" x2="460" y2="60" class="ln"/>' +
    '<line x1="20" y1="100" x2="150" y2="100" class="bl dash"/><line x1="330" y1="100" x2="460" y2="100" class="bl dash"/>' +
    '<rect x="150" y="40" width="180" height="160" class="conc"/>' +
    '<line x1="240" y1="75" x2="240" y2="130" class="ar"/>' +
    '<path d="M160,192 Q240,166 320,192" class="rd dash"/>' +
    '<line x1="180" y1="250" x2="180" y2="206" class="ar"/><line x1="240" y1="250" x2="240" y2="206" class="ar"/><line x1="300" y1="250" x2="300" y2="206" class="ar"/>' +
    '<line x1="340" y1="90" x2="340" y2="150" class="ar"/>' +
    '<text x="20" y="30" class="r">부상 B > W + F</text>' +
    '<text x="460" y="30" text-anchor="end" class="r">Fs = W/B ≥ 1.2</text>' +
    '<text x="20" y="92" class="bl">지하수위 상승 ▽</text>' +
    '<text x="240" y="160" text-anchor="middle">건물 자중 W</text>' +
    '<text x="350" y="135">주면마찰력 F</text>' +
    '<text x="340" y="196">기초 Slab 부상</text>' +
    '<text x="240" y="272" text-anchor="middle" class="r">양압력 U = γw·h·A</text>' +
    '<text x="20" y="128" class="n">①</text><text x="150" y="272" class="n">②</text><text x="452" y="196" class="n">③</text>' +
    '</svg>',
  read: '①집중호우로 지하수위 상승 → ②양압력이 자중 W + 주면마찰력 F 초과 → ③기초 Slab 부상·균열·누수',
  code: '영락자 + 브마 (영구배수·Rock Anchor·자중증대 + Bracket·마찰말뚝)',
  ov: ['① 부력은 지하수위 아래 구조물을 상향으로 밀어 올리는 힘 (B = γw·V)',
       '② 설계 시 지하수위 기준 영구배수·Rock Anchor·자중증대 적용, Fs = W/B ≥ 1.2 확보'],
  tree: { h: '부상 발생 원인', cols: [
      { h: '지하수위', k: ['집중호우', '배수 System 차단', '지하수 흐름 차단'] },
      { h: '지반', k: ['하천 인접', '피압수 존재', '저지대'] },
      { h: '건물 구조', k: ['구조물 경량화', 'Anchor 인장력 상실'] }],
    to: '지하수위 상승 → B > W + F → 부상 발생' },
  blocks: [
    { h: '부력의 영향', subs: [
      { t: '기초 Slab 부상', fig: F.slabUp, pts: ['기초 역방향 휨모멘트 발생', '인장균열·Punching Shear', '바닥마감 손상·누수'] },
      { t: '벽체·기초 연결부',
        box: [ { h: '균열', k: ['벽체-기초 연결부'] }, { h: '누수', k: ['연결부 지하수 유입'] } ],
        to: '연결부 균열·누수 → 내구성 저하' },
      { t: '지반 안정성 저하', fig: F.soil, pts: ['사질토: 유효응력 감소 → Boiling', '점성토: 점착력 감소 → Swelling', '양압력에 의한 부등침하'] }
    ] },
    { h: '부상방지 공법 선정', subs: [
      { t: '공법 선정 Process',
        steps: ['사전조사: 지하수위 저하 양·범위', '현장조사: 인접 구조물·매설물', '검토: 현장여건·유지관리비 포함', '공법 선정 (No → 현장조사 재실시)'] }
    ] },
    { h: '부상방지 공법', subs: [
      { t: '영구배수 System', fig: F.drain, pts: ['Drain Board·유공관 설치', '지하수 유도·배수 → 양압력 소산', '지하수위 계절적 변동 클 때'] },
      { t: 'Rock Anchor', fig: F.anchor, pts: ['W + T > B × 1.2 (T: 인장력)', '정착층: RQD 20% 이상 연암', '확인시험: 초기 2개소 + 잔여 10%'] },
      { t: '자중증대', fig: F.weight, pts: ['부력-자중 차이 미비 시', '지하수위·굴착깊이 낮은 경우', '채움재·주면마찰력 증가'] },
      { t: '기타 공법',
        box: [ { h: '인접건물 긴결', k: ['Bracket 연결', '부력 분산'] }, { h: '마찰말뚝', k: ['주면 마찰력', '부상 억제'] } ],
        to: '구조물 여건별 보조 공법 병행' }
    ] }
  ],
  end: '대형 도심지 굴착공사는 구조적 안정성과 LCC를 고려해 영구배수 + Rock Anchor 복합공법 적용 검토'
},
// ───────── 1202 양압력과 영구배수공법 ─────────
{ no: 1202, topic: '양압력·영구배수', ss: 20,
  q: '지하구조물의 양압력과 영구배수공법에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 부력·양압력 개념 → 문제점 → 검토기준 → 저감대책 → 영구배수공법 → 단계별 검토사항 → 결론)',
  tip: '부력(B = γw·V)과 양압력(P = γw·h) 개념 구분 → 안전율 기준표 → 순응/대응 공법 → 설계·시공·유지관리 단계별 검토',
  key: ['부력 B = γw·V', '양압력 P = γw·h', 'Fs = W/U', 'Fs ≥ 1.2', '순응공법', '대응공법', '집수정(Sump Pit)', 'Trench', '배수판'],
  wwh: ['지하구조물 양압력', '부상·균열·누수 방지', '영구배수로 수위 일정 유지'],
  flow: ['지하수위 조사', '양압력·안전율 검토', '공법 선정', '배수층·집수정 시공', '펌프 유지관리'],
  figT: '영구배수공법 (배수판·Trench → 집수정 → Pumping)',
  svg: '<svg viewBox="0 0 480 280">' +
    '<rect x="20" y="110" width="180" height="22" class="conc"/><rect x="280" y="110" width="180" height="22" class="conc"/>' +
    '<rect x="200" y="110" width="80" height="120" class="bx"/>' +
    '<line x1="205" y1="190" x2="275" y2="190" class="bl dash"/>' +
    '<path d="M20,140 L35,150 L50,140 L65,150 L80,140 L95,150 L110,140 L125,150 L140,140 L155,150 L170,140 L185,150 L200,140" class="ln2"/>' +
    '<line x1="160" y1="154" x2="198" y2="172" class="ar"/>' +
    '<path d="M330,132 L340,175 L420,175 L430,132" class="ln"/><circle cx="380" cy="158" r="9" class="bx"/>' +
    '<line x1="325" y1="150" x2="282" y2="165" class="ar"/>' +
    '<line x1="240" y1="215" x2="240" y2="40" class="ln"/><line x1="240" y1="40" x2="300" y2="40" class="ar"/>' +
    '<text x="305" y="45">Pumping (강제배수)</text>' +
    '<text x="20" y="100">지하 바닥 Slab</text>' +
    '<text x="300" y="100" class="bl">지하수위 일정 유지</text>' +
    '<text x="44" y="180">배수판</text>' +
    '<text x="380" y="205" text-anchor="middle">Trench·유공관</text>' +
    '<text x="250" y="258" text-anchor="middle" class="r">집수정 (Sump Pit)</text>' +
    '<text x="20" y="180" class="n">①</text><text x="160" y="258" class="n">②</text><text x="450" y="45" class="n">③</text>' +
    '</svg>',
  read: '①배수판·Trench로 기초 하부 지하수 유도 → ②집수정에 집수 → ③Pumping 강제배수로 지하수위 일정 유지',
  code: '순응(영상외) / 대응(락자유마)',
  ov: ['① 지하수위 이하 지하구조물은 양압력을 지속적으로 받아 자중보다 크면 부상·균열·누수 발생',
       '② 영구배수공법은 양압력 저감과 구조물 안정성 확보의 중요한 수단으로 활용'],
  tree: { h: '양압력에 의한 문제점', cols: [
      { h: '구조적', k: ['바닥 Slab 부상', '균열'] },
      { h: '사용·내구성', k: ['마감재 탈락', '누수·백화'] },
      { h: '유지관리', k: ['지속적 보수비'] }],
    to: '구조물 자중 + 상재하중 > 양압력 유지' },
  blocks: [
    { h: '부력과 양압력의 개념', subs: [
      { t: '부력 vs 양압력', fig: F.bVsU, pts: ['부력 B = γw × V (잠긴 체적)', '양압력 P = γw × h (하부 수두)'] }
    ] },
    { h: '양압력 검토 기준 (부상 안전성)', subs: [
      { t: '안전율 Fs = W/U',
        box: [ { h: 'Fs < 1.0', k: ['부상 발생'] }, { h: 'Fs = 1.0', k: ['평형 상태'] }, { h: 'Fs > 1.0', k: ['안정'] } ],
        to: '완공 후 Fs ≥ 1.2, 공사 중 Fs ≥ 1.1 (KDS 47 10 40)' }
    ] },
    { h: '양압력 저감 대책', subs: [
      { t: '순응공법 vs 대응공법',
        box: [ { h: '순응공법', k: ['영구배수공법', '상수위 제어공법', '외부배출 배수'] }, { h: '대응공법', k: ['Rock Anchor', '자중증대', '지하수 유입·Micro Pile'] } ],
        to: '수위를 낮추는 순응 vs 저항하는 대응' }
    ] },
    { h: '영구배수공법 핵심 검토사항', subs: [
      { t: '설계 단계',
        steps: ['최근 지하수위 조사 → 최대 양압력', '양압력 검토 (Fs ≥ 1.2)', '펌프 용량 산정', '예비 펌프·비상발전 준비'] },
      { t: '시공 단계', fig: F.layer, pts: ['유공관 구배 1/100 이상', '배수층 두께 300mm 이상', '배수판 손상방지: 보호 Mortar'] },
      { t: '유지관리 단계', fig: F.pit, pts: ['정기적 펌프 가동상태 점검', '집수정 퇴적물 제거', '비상발전기 작동·배수관 CCTV'] }
    ] }
  ],
  end: '정확한 지하수위 예측과 부상 안전성 검토로 순응·대응 공법을 선정하고 Smart 계측·IoT로 실시간 관리'
},
// ───────── 1203 양압력을 줄이기 위한 영구배수공법 ─────────
{ no: 1203, topic: '영구배수', ss: 20,
  q: '지하구조물에 작용하는 양압력(Up-lifting Force)을 줄이기 위한 영구배수공법에 대하여 기술하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 양압력 발생원인·Mechanism → 영향 → 영구배수 종류·시공순서·장단점 → 시공 시 유의사항 → 결론)',
  tip: '양압력 P = γw·Δh·A + 저항조건 Fs ≥ 1.25 → 종류(전면·Trench / 강제·자연) → 유의사항 수치(100mm·1.5~2배·50m·1/100)',
  key: ['양압력 P = γw·Δh·A', 'Fs = ΣW/ΣU ≥ 1.25', 'Drain Mat', 'Trench', '강제배수', '자연배수', 'Clogging', 'Pumping Test'],
  wwh: ['양압력 저감', '부상·균열·누수 방지', '배수층·집수정·펌프'],
  flow: ['기초 바닥면 정리', '집수정 설치', '유도 배수관 설치', '시트·배수판 설치', '버림·기초 콘크리트 타설', '집수정 Pump 설치'],
  figT: '양압력 발생 원리 (P = γw·Δh·A)',
  svg: '<svg viewBox="0 0 480 280">' +
    '<line x1="20" y1="50" x2="150" y2="50" class="ln"/><line x1="330" y1="50" x2="460" y2="50" class="ln"/>' +
    '<line x1="20" y1="95" x2="150" y2="95" class="bl dash"/><line x1="330" y1="95" x2="460" y2="95" class="bl dash"/>' +
    '<line x1="150" y1="40" x2="150" y2="214" class="ln"/><line x1="330" y1="40" x2="330" y2="214" class="ln"/>' +
    '<rect x="150" y="205" width="180" height="18" class="conc"/>' +
    '<path d="M160,200 Q240,170 320,200" class="rd dash"/>' +
    '<line x1="120" y1="95" x2="120" y2="214" class="ln2"/>' +
    '<line x1="180" y1="255" x2="180" y2="228" class="ar"/><line x1="220" y1="255" x2="220" y2="228" class="ar"/><line x1="260" y1="255" x2="260" y2="228" class="ar"/><line x1="300" y1="255" x2="300" y2="228" class="ar"/>' +
    '<text x="20" y="22" class="r">Fs = ΣW/ΣU ≥ 1.25</text>' +
    '<text x="460" y="30" text-anchor="end" class="r">P = γw·Δh·A</text>' +
    '<text x="20" y="42">G.L</text>' +
    '<text x="20" y="88" class="bl">G.W.L ▽</text>' +
    '<text x="97" y="160">Δh</text>' +
    '<text x="340" y="190">균열·누수</text>' +
    '<text x="240" y="275" text-anchor="middle">상향 침투압력 (Uplift)</text>' +
    '<text x="85" y="88" class="n">①</text><text x="135" y="275" class="n">②</text><text x="410" y="190" class="n">③</text>' +
    '</svg>',
  read: '①지하수위와 기초 저면의 수두차 Δh 발생 → ②상향 침투압력(양압력) 작용 → ③자중 부족 시 Slab 융기·균열·누수',
  code: '전트강자 (전면·Trench / 강제·자연)',
  ov: ['① 지하구조물의 양압력이 상부 하중보다 크면 부상·바닥 균열·누수 등 구조적 손상 유발',
       '② 영구배수공법은 유입 지하수를 배수시켜 수위를 제어, 양압력을 저감하는 경제적 공법'],
  tree: { h: '양압력 발생 원인', cols: [
      { h: '지하수', k: ['피압 지하수', '지하수위 변동'] },
      { h: '지반', k: ['불투수층 지반'] },
      { h: '구조물', k: ['구조물 중량 부족'] }],
    to: '설계 안전율 1.25 이상 확보, 바닥 Slab 보강 검토' },
  blocks: [
    { h: '양압력이 구조물에 미치는 영향', subs: [
      { t: '구조적·기능적·환경적',
        box: [ { h: '구조적', k: ['융기(Heaving)', '부재 응력 발생'] }, { h: '기능적', k: ['균열·누수', '마감재 파손'] }, { h: '환경적', k: ['주변 지반 침하', '인근 구조물 변형'] } ],
        to: '구조체 손상 → 누수·열화 → 부재 침하·붕괴' }
    ] },
    { h: '영구배수공법 종류', subs: [
      { t: '전면배수 (Drain Mat)', fig: F.mat, pts: ['토목섬유 → Drain Board → 시스템배수로', 'PE Film 후 버림 콘크리트 타설'] },
      { t: 'Trench 배수', fig: F.trench, pts: ['Trench 굴착 → 유공관 매립 → 자갈 포설', '전면배수 대비 자재비 절감'] },
      { t: '강제배수 vs 자연배수',
        box: [ { h: '강제배수(Pumping)', k: ['유지관리비 발생', '비상전력 필요'] }, { h: '자연배수', k: ['정전 시 안전', '방류구 고도 검토'] } ],
        to: '지형·방류 조건에 따라 배수형식 선정' }
    ] },
    { h: '시공 순서 및 장단점', subs: [
      { t: '시공 순서', steps: ['기초 바닥면 정리 → 집수정', '유도 배수관 → 시트·배수판', '버림·기초 콘크리트 타설', '집수정 Pump 설치'] },
      { t: '장단점',
        box: [ { h: '장점', k: ['기초 두께 경제적 설계', '토공량 절감', '시공 간편·공기 단축'] }, { h: '단점', k: ['Pump 유지비 증대', 'Clogging 시 부상', '정전·Pump 고장 대비'] } ],
        to: 'LCC 관점 유지관리비 검토 필수' }
    ] },
    { h: '시공 시 유의사항', subs: [
      { t: '토사 유출·Clogging', fig: F.clog, pts: ['배수판 전면 토목섬유로 감싸 시공', '토목섬유 겹침이음 100mm 이상'] },
      { t: '집수정·펌프 용량',
        steps: ['Pumping Test로 장기 유입수량 산정', '설계 유입량의 1.5~2배 펌프 용량', '비상발전기 연동·예비 펌프 설치'] },
      { t: '배관 간격·구배', fig: F.pipe, pts: ['주배수관 50m 이내마다 집수정 연결', 'Ø75~100mm 관 기준 구배 1/100 이상'] }
    ] }
  ],
  end: '영구배수는 초기 공사비 절감에 유리하나 LCC 관점 유지관리비 검토, 주변 지반 침하 방지대책 수립 후 시공'
},
// ───────── 1204 기초 침하 종류·부등침하 원인·방지대책 ─────────
{ no: 1204, topic: '부동침하', ss: 21,
  q: '기초 침하의 종류와 부등침하의 원인 및 방지대책에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요·허용침하량 → 침하 종류(단계별·형상별) → 원인(신축·구축) → 방지대책(신축·구축) → 결론)',
  tip: '허용침하량 표 + 침하 종류를 단계별·형상별 그림으로 → 원인과 대책을 신축/구축 건축물로 구분',
  key: ['탄성침하', '압밀침하', '2차 압밀침하(Creep)', '균등·전도·부등침하', '허용침하량', '이질지반·이질기초', '차수공법', 'Underpinning'],
  wwh: ['기초 부등침하', '균열·누수·붕괴 방지', '조사·기초선정·계측'],
  flow: ['지반조사·안전성 평가', '기초공법 선정', '흙막이 근입·뒤채움', '계측관리', '인접건물 보강'],
  figT: '부등침하 발생 Mechanism (신축·구축 건축물)',
  svg: '<svg viewBox="0 0 480 280">' +
    '<line x1="20" y1="110" x2="200" y2="110" class="ln"/><line x1="380" y1="110" x2="460" y2="110" class="ln"/>' +
    '<rect x="40" y="40" width="70" height="70" class="bx"/><rect x="60" y="20" width="35" height="20" class="bx2"/>' +
    '<path d="M110,110 L128,42" class="rd dash"/>' +
    '<line x1="20" y1="150" x2="195" y2="150" class="bl dash"/><line x1="120" y1="185" x2="195" y2="185" class="bl dash"/>' +
    '<line x1="150" y1="153" x2="150" y2="182" class="ar"/>' +
    '<line x1="200" y1="100" x2="200" y2="255" class="ln2"/>' +
    '<path d="M200,110 Q185,180 200,250" class="rd dash"/>' +
    '<rect x="250" y="40" width="130" height="120" class="bx"/>' +
    '<line x1="270" y1="160" x2="270" y2="215" class="ln2"/><line x1="300" y1="160" x2="300" y2="215" class="ln2"/>' +
    '<path d="M200,250 L300,232 L460,185" class="ln"/>' +
    '<text x="100" y="25">무리한 증축</text>' +
    '<text x="40" y="135">구축 건물</text>' +
    '<text x="20" y="175" class="bl">지하수위 저하</text>' +
    '<text x="160" y="95" class="r">흙막이 변형</text>' +
    '<text x="315" y="100" text-anchor="middle">신축 건물</text>' +
    '<text x="205" y="215">연약지반</text>' +
    '<text x="380" y="240">경사지반</text>' +
    '<text x="185" y="25" class="n">①</text><text x="20" y="205" class="n">②</text><text x="445" y="240" class="n">③</text>' +
    '</svg>',
  read: '①무리한 증축으로 구축 건물 기울어짐 → ②인근 터파기 지하수위 저하·흙막이 변형 → ③신축 건물 연약·경사지반 이질지지로 부등침하',
  code: '탄압2 / 균전부 / 신축(조기흙계) 구축(차언)',
  ov: ['① 부등침하는 기초 하부 지반의 불균등 침하로 구조물의 균열·누수·붕괴 등 악영향 발생',
       '② 신축현장 영향으로 주변 건물까지 영향을 받으므로 사전에 방지대책 수립·예방'],
  tree: { h: '기초 침하의 종류 (개요)', cols: [
      { h: '단계별', k: ['탄성침하', '압밀침하', '2차 압밀'] },
      { h: '형상별', k: ['균등침하', '전도침하', '부등침하'] },
      { h: '검토 기준', k: ['허용침하량', '각변위 δ/L'] }],
    to: '종류별 침하량 ≤ 허용침하량 → 부등침하 방지' },
  blocks: [
    { h: '기초 침하의 종류', subs: [
      { t: '침하 단계에 따른 분류', fig: F.sGraph, pts: ['탄성침하: 재하 즉시, 제거 시 복구', '압밀침하: 간극수 유출, 장기간', '2차 압밀: 점성토 Creep 침하'] },
      { t: '침하 형상에 따른 분류', fig: F.sShape, pts: ['균등침하: 전체 일정 침하', '전도침하: 한쪽으로 기울어짐', '부등침하: 불균등 → 균열 발생'] },
      { t: '허용침하량 기준',
        box: [ { h: '독립기초', k: ['사질토 50mm', '점성토 75mm'] }, { h: '온통기초', k: ['사질토 75mm', '점성토 125mm'] } ],
        to: '허용침하량 이내로 기초 설계' }
    ] },
    { h: '부등침하의 원인', subs: [
      { t: '요인별 원인 (신축·구축)',
        box: [ { h: '지반 요인', k: ['연약·이질지반', '경사지반'] }, { h: '구조물 요인', k: ['이질기초', '무리한 증축'] }, { h: '환경 요인', k: ['인근 터파기', '지하수위 변동'] } ],
        to: '구축: 증축·인근 터파기 / 신축: 연약·경사지반 이질지지' }
    ] },
    { h: '부등침하 방지대책 (신축 건축물)', subs: [
      { t: '기초공법 선정',
        box: [ { h: '이질지반', k: ['복합기초 사용'] }, { h: '동일지반', k: ['온통·Pile 기초', '동일공법 적용'] } ],
        to: '경사 암반구간 Pre-boring으로 선단 지지 균질화' },
      { t: '흙막이 근입·뒤채움',
        steps: ['추가 지반조사: 이질·연약층 사전검토', '근입장 확보: 눈금 표시 → 검측', '뒤채움: 양질 토사 반입'] },
      { t: '시공 중 계측관리', fig: F.sMeas, pts: ['건물경사계·균열측정기·지표침하계', '지중경사계·지하수위계·간극수압계', '하중계·변형률계 (버팀대)'] }
    ] },
    { h: '부등침하 방지대책 (구축 건축물)', subs: [
      { t: '흙막이 강성·차수', fig: F.sCip, pts: ['CIP·Slurry Wall 높은 강성', 'SGR·JSP 차수 → 토사·지하수 유출 방지'] },
      { t: 'Underpinning', fig: F.sUnder, pts: ['구조적 지지: 바로받이·보받이', '말뚝보강: Micro Pile', '지반개량: CGS·JSP·약액주입'] }
    ] }
  ],
  end: '압밀침하는 수개월~수십년 진행되므로 사전조사와 IoT 실시간 계측으로 주변 지반 거동 확인·민원 방지'
},
// ───────── 1205 기성콘크리트 말뚝 두부파손 ─────────
{ no: 1205, topic: '두부파손', ss: 18,
  q: '기성콘크리트 말뚝 시공 시 두부파손의 원인과 방지대책',
  src: '스터디 우수답안 요약 (구성: 개요 → 두부파손 유형 → 원인(장비·두부·파일·지반) → 방지대책 7개 → 결론)',
  tip: '파손 원인의 약 70%가 두부 → 유형 3가지 그림 + 원인 4구분 → 시항타 기준표·수직도·Cushion·PDAM 수치',
  key: ['두부파손 약 70%', '말뚝머리 파손', '전단 파괴', '종방향 균열', 'Cushion 2겹', '시항타', '경사도 1/50', 'PDAM'],
  wwh: ['기성말뚝 두부파손', '지지력·내구성 확보', '시항타·수직도·Cushion·PDAM'],
  flow: ['토질주상도·공법선정', '시항타 기준 설정', '수직도·Cushion 관리', 'PDAM 항타 계측', '파손 시 내림기초'],
  figT: '두부파손의 원인 (장비·두부·파일·지반)',
  svg: '<svg viewBox="0 0 480 280">' +
    '<rect x="180" y="15" width="60" height="40" class="bx3"/>' +
    '<rect x="170" y="58" width="80" height="10" class="bx2"/>' +
    '<rect x="190" y="70" width="40" height="190" class="conc"/>' +
    '<path d="M198,72 L204,90 M212,72 L210,88 M222,72 L218,86" class="rd"/>' +
    '<line x1="20" y1="95" x2="190" y2="95" class="ln"/><line x1="230" y1="95" x2="460" y2="95" class="ln"/>' +
    '<path d="M20,140 Q120,132 190,145" class="ln2 dash"/><path d="M230,140 Q340,132 460,145" class="ln2 dash"/>' +
    '<path d="M20,240 L190,220" class="ln"/><path d="M230,215 L460,185" class="ln"/>' +
    '<line x1="186" y1="175" x2="234" y2="175" class="rd"/>' +
    '<text x="250" y="35">Hammer 중량·낙하고</text>' +
    '<text x="260" y="66">Cushion 불량</text>' +
    '<text x="20" y="70">편타·수직도 불량</text>' +
    '<text x="245" y="180" class="r">이음 불량</text>' +
    '<text x="40" y="125">매립토</text>' +
    '<text x="40" y="190">풍화토</text>' +
    '<text x="300" y="232">경사지반·장애물</text>' +
    '<text x="395" y="35" class="n">①</text><text x="365" y="66" class="n">②</text><text x="420" y="232" class="n">③</text>' +
    '</svg>',
  read: '①Hammer 중량·낙하고 과다 → ②Cushion 불량으로 두부 응력집중 → ③경사지반·장애물에서 편타 → 두부파손',
  code: '조시수쿠보공P (조사·시항타·수직도·Cushion·보관·공삭공·PDAM)',
  ov: ['① 기성 콘크리트 말뚝은 Prestress를 도입해 강도·강성을 향상시킨 공장제작 말뚝',
       '② 시공 시 파손 원인의 약 70%가 두부에서 발생 → 원인 파악·대책 수립·관리 필요'],
  tree: { h: '두부파손 원인', cols: [
      { h: '장비', k: ['Hammer 중량', '낙하고·타격횟수', '편타'] },
      { h: '두부·파일', k: ['Cushion 불량', '파일 강도 부족', '이음 불량'] },
      { h: '지반', k: ['경사지반', '장애물'] }],
    to: '장비·파일·지반별 두부파손 방지대책 수립' },
  blocks: [
    { h: '두부파손의 유형', subs: [
      { t: '두부파손 유형', fig: F.hType, pts: ['말뚝머리 파손: 두부 압괴', '전단 파괴: 단면 절단', '종방향 균열: 축방향 Crack'] }
    ] },
    { h: '두부파손 방지대책 (시공 전)', subs: [
      { t: '지반조사·적정 공법',
        steps: ['토질주상도: N값·지층 분포 확인', 'Pile 설계·길이 산정 → 지지방식', '공법 선정: Pre-boring·직타 등'] },
      { t: '시항타 기준 준수', fig: F.hTest, pts: ['기초판 1,500m² 2개소·3,000m² 3개소', '설계와 동일 조건·중단 없이 연속항타', '낙하고·최종관입량 기준값 설정'] },
      { t: '자재 검수·보관', fig: F.hStock, pts: ['반입 시 균열검사·불합격 자재 반출', '2단 적재 이하·끝단 쐐기 설치'] }
    ] },
    { h: '두부파손 방지대책 (시공 중)', subs: [
      { t: '수직도 관리', fig: F.hVert, pts: ['경사도 1/50 이하', '위치오차 D/4·100mm 중 큰 값 이하', '고정형 Tilt 센서로 실시간 계측'] },
      { t: 'Cushion재 두부 보호', fig: F.hCush, pts: ['편타 방지용 Pile Cap(강재) 사용', '50mm 합판 2중 교차 → 하중 균등', '본 두께 1/2 이상 압축 시 교체'] },
      { t: '공삭공 굴착 주의',
        box: [ { h: '레벨관리', k: ['공삭공 시공 레벨', '터파기 레벨 확인'] }, { h: '굴착', k: ['파일 주변 소형장비'] } ],
        to: '터파기 장비 충돌에 의한 두부손상 방지' },
      { t: 'PDAM 자동 항타계측', fig: F.hPdam, pts: ['바코드 인식 → 항타계측 분석', '최종관입량·파손 여부 확인'] }
    ] }
  ],
  end: '시항타 기준 준수·PDAM 적극 활용으로 두부파손 예방, 파손 발생 시 내림기초 시공으로 기초두께 증가'
},
// ───────── 1206 콘크리트 말뚝기초 말뚝파손 ─────────
{ no: 1206, topic: '말뚝파손', ss: 18,
  q: '콘크리트 말뚝 기초에서 말뚝 파손 원인과 방지대책',
  src: '스터디 우수답안 요약 (구성: 정의 → 파손 원인(기성·현장타설) → 방지대책 시공 전·중·후 → 결함 보강대책 → 결론)',
  tip: '기성·현장타설 말뚝 모두 원인 그림 → 장비·시공관리·지반 → 대책을 시공 전·중·후 + 결함 발생 시 보강',
  key: ['장비·시공관리·지반', '발파진동', '동재하시험(PDA)', '편타', '타격에너지 단계별 증가', 'Pre-boring', '건전성 Check', '보강타'],
  wwh: ['콘크리트 말뚝 파손', '설계 지지력 확보', '시공 전·중·후 관리'],
  flow: ['추가 지반조사', '자재 품질검사', '시항타·PDA', '수직도·Cushion 관리', '건전성 Check·보강'],
  figT: '말뚝 파손 원인 (기성·현장타설)',
  svg: '<svg viewBox="0 0 480 280">' +
    '<line x1="20" y1="90" x2="460" y2="90" class="ln"/>' +
    '<rect x="80" y="12" width="50" height="26" class="bx3"/><line x1="105" y1="38" x2="105" y2="48" class="ar"/>' +
    '<rect x="90" y="50" width="30" height="180" class="conc"/>' +
    '<path d="M95,52 L100,66 M112,52 L109,64" class="rd"/>' +
    '<path d="M20,250 L140,215 L250,240" class="ln"/>' +
    '<rect x="280" y="60" width="34" height="180" class="conc"/>' +
    '<path d="M285,62 L292,80 M305,62 L300,78 M314,150 L304,170" class="rd"/>' +
    '<line x1="430" y1="140" x2="322" y2="165" class="ar"/>' +
    '<text x="140" y="30">Hammer 충격</text>' +
    '<text x="130" y="64" class="r">두부파손</text>' +
    '<text x="20" y="80">기성 말뚝</text>' +
    '<text x="330" y="80">현장타설 말뚝</text>' +
    '<text x="400" y="112" class="r">발파진동</text>' +
    '<text x="340" y="135">30m 이내</text>' +
    '<text x="20" y="275">경사지반 선단부 파손</text>' +
    '<text x="235" y="30" class="n">①</text><text x="165" y="275" class="n">②</text><text x="375" y="112" class="n">③</text>' +
    '</svg>',
  read: '①Hammer 과대 충격으로 기성말뚝 두부파손 → ②경사지반에서 선단부 파손 → ③인근 발파진동으로 현장타설 말뚝 균열',
  code: '전(조품시) 중(쿠수이프) 후(건보)',
  ov: ['① 콘크리트 말뚝기초는 건물 하중을 지지층까지 전달하는 구조체로 구조적 안정성 요구',
       '② 말뚝파손은 장비·시공관리·지반 3조건에 따라 발생 → 시공 전·중·후 대책 수립'],
  tree: { h: '말뚝 파손 원인', cols: [
      { h: '장비', k: ['Hammer 중량', '낙하고', '타격에너지'] },
      { h: '시공관리', k: ['Cushion 두께', 'Pile 수직도', '이음 불량'] },
      { h: '지반', k: ['경사지반·전석층', '발파진동', '지층 급변'] }],
    to: '설계 지지강도 확보를 위한 단계별 대책 수립' },
  blocks: [
    { h: '말뚝파손 방지대책 (시공 전)', subs: [
      { t: '추가 지반조사', fig: F.pBore, pts: ['전석층·경사지반 파악', '적정 항타에너지 산정', 'Pile 지지층 정밀 파악'] },
      { t: '자재 반입 품질검사',
        steps: ['균열·박리·파손 여부 육안검사', '제조일·압축강도 시험성적서 확인', '하역·이동 시 구름 방지'] },
      { t: '시항타·동재하시험', fig: F.pPda, pts: ['변형률계·가속도계 180° 간격 설치', '항타응력 분석 → Hammer·낙하고 결정', '본항타 기준 수립'] }
    ] },
    { h: '말뚝파손 방지대책 (시공 중)', subs: [
      { t: 'Cushion재 밀착 설치', fig: F.pCush, pts: ['Cushion 밀착 → 응력집중 방지', '1/2 이상 압축·연소(탄화) 시 교체'] },
      { t: '타격에너지 단계별 증가', fig: F.pEnergy, pts: ['수직도: 말뚝길이의 1/50 이내', '지층별 타격에너지 단계적 증가', 'PDA로 항타 모니터링'] },
      { t: '이음부 품질관리',
        box: [ { h: '용접이음', k: ['축선 일치 후 용접', '용접사 기능 Test'] }, { h: '볼트이음', k: ['전용 Torque 렌치'] } ],
        to: 'PDA 모니터링으로 접합구간 파형분석·일체성 확인' },
      { t: '경사지반 Pre-boring', fig: F.pPre, pts: ['경사지반·전석층 Pre-boring', 'T4·트리콘 비트로 경사구간 굴착'] }
    ] },
    { h: '시공 후 관리', subs: [
      { t: '말뚝 건전성 Check',
        box: [ { h: '기성 말뚝', k: ['동재하시험(초기·재항타)', '정재하시험'] }, { h: '현장타설 말뚝', k: ['건전도 시험', '양방향 재하시험'] } ],
        to: '시험 결과로 결함 여부 판정' },
      { t: '결함 발생 시 보강',
        steps: ['기초판 보강: 위치오차 75~150mm', '내부 Grouting: 재료분리·미세균열', '보강타: 중파·지지력 상실·150mm 이상'] }
    ] }
  ],
  end: '말뚝파손 보강은 비용뿐 아니라 공기 지연이 크므로 실시간 항타 모니터링(PDAM)으로 파손을 사전 예방'
},
// ───────── 1207 기초형식 선정 시 고려사항과 품질확보 방안 ─────────
{ no: 1207, topic: '기초형식 선정', ss: 0,
  q: '건축공사에서 기초공사 형식 선정 시 고려사항과 품질확보 방안에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 일반사항(개요·기초의 구성·분류) → 형식 선정 시 고려사항(지반·하중·주변환경·시공성) → 품질확보 방안(사전조사·자재·시공단계별·검측계측) → 결론)',
  tip: '대제목을 출제 순서(선정 고려사항 → 품질확보 방안)로, 기초의 구성 그림 + N치·SPT·PDA 그림으로 근거 제시',
  key: ['직접기초·말뚝기초', '허용지내력', 'N치·토질주상도', '부등침하', '저소음·저진동(SIP·RCD)', 'SPT', '동재하·정재하시험', '영구배수·차수', '계측'],
  wwh: ['기초형식 선정·품질확보', '침하·균열·부상 사고 예방', '지반·하중·환경 검토 + 단계별 품질관리'],
  flow: ['지반조사·지내력 확인', '하중·주변환경 검토', '기초형식 결정', '시공단계별 품질관리', '계측·완공 후 모니터링'],
  figT: '기초의 구성 (직접기초·말뚝기초)', svg: SVG7,
  read: '①지반조건(지내력·N치) 확인 → ②상부하중을 기초판으로 전달 → ③지내력 부족 시 말뚝기초 선정',
  code: '지하주시법 / 사자시검 (지반·하중·주변·시공성·법규 / 사전조사·자재·시공·검측)',
  ov: ['① 잘못된 기초형식 선정 시 건물의 침하·균열·부상 등 사고로 이어질 수 있음',
       '② 철저한 사전조사와 기초설계, 시공단계별 품질관리로 구조적 안정성 확보 필요'],
  tree: { h: '기초의 분류', cols: [
      { h: '기초판 형식', k: ['독립·복합기초', '연속·온통기초'] },
      { h: '직접기초 지정', k: ['모래·자갈지정', '잡석·콘크리트'] },
      { h: '말뚝기초', k: ['지지·마찰말뚝', '기성·현장타설'] }],
    to: '지반조건·하중에 맞는 기초형식·지정 선정' },
  blocks: [
    { h: '기초형식 선정 시 고려사항', subs: [
      { t: '지반조건·지내력 확인', fig: F.fdN, pts: ['N치·전단강도·침하량 Check', '허용지내력·부등침하 가능성', '연약지반 여부 Check'] },
      { t: '구조물 하중·규모 검토',
        box: [ { h: '하중', k: ['건물층수·상재하중', '동하중·대형 집중하중'] }, { h: '구조', k: ['기초 구조적 안정성 확보'] } ],
        to: '하중 규모에 따라 직접기초·말뚝기초 결정' },
      { t: '부지·주변환경 영향', fig: F.fdEnv, pts: ['인접건물 기초형식·지하수위', '진동·소음 규제 확인', '도심·협소대지: 저소음 SIP·RCD'] },
      { t: '시공성·경제성·법규',
        box: [ { h: '시공성·경제성', k: ['장비 투입성', '굴착 여건'] }, { h: '법적 기준', k: ['지하수·환경 기준 준수'] } ],
        to: '시공 가능하고 경제적인 기초형식 선정' }
    ] },
    { h: '기초공사 품질확보 방안 (사전조사·자재)', subs: [
      { t: '사전조사·설계검토', fig: F.fdSpt, pts: ['정밀 지반조사: SPT·CPT', '기초형식 적정성 검토', '지반개량 필요성 판단(치환·압밀)'] },
      { t: '자재·장비 품질확보',
        box: [ { h: '자재', k: ['철근·PHC말뚝 KS 준수'] }, { h: '장비', k: ['항타장비 성능', '해머 에너지 확인'] } ],
        to: '반입 자재·장비 검수로 시공 품질 확보' }
    ] },
    { h: '기초공사 품질확보 방안 (시공단계별·완공)', subs: [
      { t: '굴착·지반정지 철저', fig: F.fdWell, pts: ['굴착면 교란 최소화', '연약부 제거 후 보강', '지하수 대책: Well Point·Drain'] },
      { t: '말뚝기초 품질관리', fig: F.fdPda, pts: ['항타기록부 작성', '재하시험: 정재하·동재하시험'] },
      { t: '부력·지하수 대책', fig: F.fdBuoy, pts: ['지하 Mat 기초 시 배수층 설치', '지하연속벽 차수관리', '펌핑 유지로 부상·세굴 방지'] },
      { t: '검측·계측·완공 단계',
        steps: ['기초부 변형계·경사계 설치', '지중압력계로 접지압 확인', '완공 후 지하수위 변화 모니터링'] }
    ] }
  ],
  end: '기초공사는 지반조건·하중·주변환경을 분석하여 최적의 기초형식과 공법을 적용하고 단계별 품질관리 철저'
}
] };
})();
