// 스터디 우수답안 철골·강구조 — 형식: data/SCHEMA_WR.md
window.MO = window.MO || {};
(function () {
// ── 작은 그림 (300x150) ──
var F = {};
// 용접변형 종류
F.wType = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="22" width="60" height="80" class="bx"/><line x1="50" y1="22" x2="50" y2="102" class="rd"/>' +
  '<line x1="64" y1="32" x2="64" y2="56" class="ar"/><line x1="64" y1="92" x2="64" y2="68" class="ar"/>' +
  '<rect x="120" y="22" width="60" height="80" class="bx"/><line x1="150" y1="22" x2="150" y2="102" class="rd"/>' +
  '<line x1="100" y1="62" x2="118" y2="62" class="ar"/><line x1="200" y1="62" x2="182" y2="62" class="ar"/>' +
  '<line x1="215" y1="70" x2="285" y2="70" class="ln2 dash"/><polyline points="215,90 250,64 285,90" fill="none" class="ln"/>' +
  '<polygon points="244,60 256,60 250,70" class="rf"/>' +
  '<text x="100" y="14" text-anchor="middle" class="s2">면내 변형</text>' +
  '<text x="250" y="14" text-anchor="middle" class="s2">면외 변형</text>' +
  '<text x="50" y="126" text-anchor="middle" class="s2">종수축</text>' +
  '<text x="150" y="126" text-anchor="middle" class="s2">횡수축</text>' +
  '<text x="250" y="126" text-anchor="middle" class="s2 r">각변형</text>' +
  '</svg>';
// 입열량
F.wHeat = '<svg viewBox="0 0 300 150">' +
  '<rect x="10" y="34" width="150" height="56" class="bx"/>' +
  '<text x="85" y="68" text-anchor="middle" class="r">Q = VI×60 / S</text>' +
  '<line x1="180" y1="100" x2="290" y2="100" class="ln"/>' +
  '<path d="M210,100 Q235,66 260,100" fill="none" class="rd"/>' +
  '<text x="235" y="56" text-anchor="middle" class="s2 r">과다 용접</text>' +
  '<text x="10" y="120" class="s2">V 전압 · I 전류 · S 속도</text>' +
  '<text x="180" y="132" class="s2">변형·비용 증가</text>' +
  '</svg>';
// 대칭단면·강성
F.wSym = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="30" width="120" height="80" class="bx"/><line x1="80" y1="30" x2="80" y2="110" class="rd"/>' +
  '<line x1="70" y1="70" x2="36" y2="70" class="ar"/><line x1="90" y1="70" x2="124" y2="70" class="ar"/>' +
  '<rect x="180" y="30" width="90" height="8" class="bx2"/><rect x="221" y="38" width="8" height="64" class="bx2"/>' +
  '<rect x="180" y="102" width="90" height="8" class="bx2"/><rect x="245" y="38" width="6" height="64" class="bx3"/>' +
  '<text x="80" y="18" text-anchor="middle" class="s2">편심용접 최소</text>' +
  '<text x="80" y="132" text-anchor="middle" class="s2">대칭단면</text>' +
  '<text x="225" y="132" text-anchor="middle" class="s2 r">Stiffener 설치</text>' +
  '</svg>';
// 역변형
F.wPre = '<svg viewBox="0 0 300 150">' +
  '<line x1="30" y1="70" x2="270" y2="70" class="ln2 dash"/>' +
  '<polyline points="30,100 150,72 270,100" fill="none" class="ln"/>' +
  '<polygon points="144,68 156,68 150,78" class="rf"/>' +
  '<line x1="50" y1="128" x2="50" y2="104" class="ar"/><line x1="250" y1="128" x2="250" y2="104" class="ar"/>' +
  '<text x="150" y="56" text-anchor="middle" class="s2">용접 후 평탄</text>' +
  '<text x="150" y="140" text-anchor="middle" class="s2 r">역변형 부여</text>' +
  '<text x="170" y="96" class="s2">용접</text>' +
  '</svg>';
// Strong Back
F.wSB = '<svg viewBox="0 0 300 150">' +
  '<rect x="30" y="100" width="115" height="10" class="bx2"/><rect x="155" y="100" width="115" height="10" class="bx2"/>' +
  '<polygon points="145,100 155,100 150,112" class="rf"/>' +
  '<polyline points="100,100 100,62 200,62 200,100" fill="none" class="ln"/>' +
  '<rect x="225" y="80" width="16" height="20" class="bx3"/>' +
  '<text x="150" y="52" text-anchor="middle" class="s2">Strong Back</text>' +
  '<text x="246" y="76" class="s2">Clamp</text>' +
  '<text x="150" y="134" text-anchor="middle" class="s2">용접부</text>' +
  '<text x="10" y="24" class="s2 r">Fit-up 관리</text>' +
  '</svg>';
// 용접순서
F.wSeq = '<svg viewBox="0 0 300 150">' +
  '<rect x="10" y="30" width="90" height="56" class="bx"/><rect x="105" y="30" width="90" height="56" class="bx"/><rect x="200" y="30" width="90" height="56" class="bx"/>' +
  '<line x1="50" y1="58" x2="18" y2="58" class="ar"/><line x1="60" y1="58" x2="92" y2="58" class="ar"/>' +
  '<line x1="190" y1="58" x2="168" y2="58" class="ar"/><line x1="162" y1="58" x2="140" y2="58" class="ar"/><line x1="134" y1="58" x2="112" y2="58" class="ar"/>' +
  '<line x1="206" y1="58" x2="226" y2="58" class="ar"/><line x1="236" y1="58" x2="256" y2="58" class="ar"/><line x1="264" y1="58" x2="284" y2="58" class="ar"/>' +
  '<text x="55" y="110" text-anchor="middle" class="s2">대칭법</text>' +
  '<text x="150" y="110" text-anchor="middle" class="s2">후퇴법</text>' +
  '<text x="245" y="110" text-anchor="middle" class="s2">비석법</text>' +
  '<text x="10" y="140" class="s2 r">중앙 → 외측 대칭</text>' +
  '</svg>';
// SPS: Guide Wall
F.sGW = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="40" x2="290" y2="40" class="ln"/>' +
  '<rect x="120" y="40" width="14" height="30" class="conc"/><rect x="176" y="40" width="14" height="30" class="conc"/>' +
  '<line x1="134" y1="70" x2="134" y2="142" class="ln2 dash"/><line x1="176" y1="70" x2="176" y2="142" class="ln2 dash"/>' +
  '<circle cx="146" cy="128" r="9" class="rf"/><circle cx="164" cy="128" r="9" class="rf"/>' +
  '<text x="200" y="60" class="s2">Guide Wall</text>' +
  '<text x="200" y="82" class="s2">400×300×1500</text>' +
  '<text x="190" y="134" class="s2">BC 커터</text>' +
  '<text x="10" y="100" class="s2 r">Slurry Wall</text>' +
  '</svg>';
// SPS: PRD 기둥
F.sPRD = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="30" x2="290" y2="30" class="ln"/>' +
  '<rect x="15" y="30" width="14" height="110" class="conc"/><rect x="271" y="30" width="14" height="110" class="conc"/>' +
  '<line x1="110" y1="18" x2="110" y2="125" class="ln"/><line x1="190" y1="18" x2="190" y2="125" class="ln"/>' +
  '<rect x="100" y="125" width="20" height="18" class="conc"/><rect x="180" y="125" width="20" height="18" class="conc"/>' +
  '<text x="150" y="60" text-anchor="middle" class="s2">철골기둥</text>' +
  '<text x="150" y="96" text-anchor="middle" class="s2 r">수직도 관리</text>' +
  '<text x="150" y="140" text-anchor="middle" class="s2">PRD 기초</text>' +
  '</svg>';
// SPS: 1층 Slab·굴착
F.sSlab = '<svg viewBox="0 0 300 150">' +
  '<rect x="15" y="30" width="14" height="110" class="conc"/><rect x="271" y="30" width="14" height="110" class="conc"/>' +
  '<rect x="29" y="30" width="242" height="8" class="bx2"/>' +
  '<line x1="29" y1="78" x2="271" y2="78" class="ln"/><line x1="29" y1="118" x2="271" y2="118" class="ln"/>' +
  '<line x1="110" y1="38" x2="110" y2="142" class="ln2"/><line x1="190" y1="38" x2="190" y2="142" class="ln2"/>' +
  '<text x="150" y="22" text-anchor="middle" class="s2 r">1F Slab 타설</text>' +
  '<text x="150" y="70" text-anchor="middle" class="s2">철골보</text>' +
  '<text x="150" y="108" text-anchor="middle" class="s2">하향 굴착</text>' +
  '</svg>';
// SPS: 선기둥 수직도
F.sCol = '<svg viewBox="0 0 300 150">' +
  '<rect x="40" y="15" width="30" height="120" class="bx"/>' +
  '<polygon points="40,135 70,135 82,15 52,15" fill="none" class="ln2 dash"/>' +
  '<text x="100" y="40" class="s2 r">기울기 1/300 이하</text>' +
  '<text x="100" y="76" class="s2">Koden Test 검증</text>' +
  '<text x="100" y="112" class="s2">선기둥 오차 5mm 이내</text>' +
  '</svg>';
// SPS: 조명·환기
F.sVent = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="20" width="260" height="104" class="bx"/>' +
  '<rect x="35" y="30" width="20" height="20" class="bx3"/><rect x="245" y="30" width="20" height="20" class="bx3"/>' +
  '<rect x="35" y="94" width="20" height="20" class="bx3"/><rect x="245" y="94" width="20" height="20" class="bx3"/>' +
  '<rect x="110" y="56" width="80" height="36" class="bx2"/>' +
  '<text x="62" y="45" class="s2">Slab 개구부</text>' +
  '<text x="150" y="80" text-anchor="middle" class="s2">강제환기</text>' +
  '<text x="150" y="144" text-anchor="middle" class="s2 r">조도 75lux 이상</text>' +
  '</svg>';
// 용접자세: Groove·Fillet
F.gGF = '<svg viewBox="0 0 300 150">' +
  '<rect x="10" y="70" width="56" height="14" class="bx2"/><rect x="84" y="70" width="56" height="14" class="bx2"/>' +
  '<polygon points="62,70 88,70 75,86" class="rf"/>' +
  '<line x1="60" y1="58" x2="75" y2="74" class="ln2"/><line x1="90" y1="58" x2="75" y2="74" class="ln2"/>' +
  '<rect x="220" y="20" width="12" height="64" class="bx2"/><rect x="170" y="84" width="110" height="12" class="bx2"/>' +
  '<polygon points="232,84 232,64 252,84" class="rf"/>' +
  '<text x="75" y="48" text-anchor="middle" class="s2">개선각</text>' +
  '<text x="75" y="112" text-anchor="middle" class="s2 r">Groove (G)</text>' +
  '<text x="256" y="62" class="s2">목두께</text>' +
  '<text x="225" y="120" text-anchor="middle" class="s2 r">Fillet (F)</text>' +
  '</svg>';
// 기량시험: Groove 시험편
F.gSpec = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="15" width="90" height="120" class="bx"/><line x1="65" y1="15" x2="65" y2="135" class="rd"/>' +
  '<rect x="35" y="36" width="60" height="18" fill="none" class="ln2 dash"/>' +
  '<rect x="35" y="66" width="60" height="18" fill="none" class="ln2 dash"/>' +
  '<rect x="35" y="96" width="60" height="18" fill="none" class="ln2 dash"/>' +
  '<text x="120" y="50" class="s2">인장시험편</text>' +
  '<text x="120" y="80" class="s2">굽힘시험편</text>' +
  '<text x="120" y="110" class="s2">마크로시험편</text>' +
  '<text x="210" y="50" class="s2 r">a=3t, b=6t</text>' +
  '<text x="210" y="80" class="s2">t ≥ 25mm</text>' +
  '</svg>';
// 기량시험: Fillet 십자형
F.gFil = '<svg viewBox="0 0 300 150">' +
  '<rect x="30" y="66" width="140" height="12" class="bx2"/><rect x="94" y="16" width="12" height="112" class="bx2"/>' +
  '<polygon points="94,66 94,56 84,66" class="rf"/><polygon points="106,66 116,66 106,56" class="rf"/>' +
  '<polygon points="94,78 84,78 94,88" class="rf"/><polygon points="106,78 106,88 116,78" class="rf"/>' +
  '<text x="185" y="40" class="s2 r">+자형 시험편</text>' +
  '<text x="185" y="76" class="s2">하향 용접</text>' +
  '<text x="10" y="146" class="s2">M 마크로 · T 인장 · B 굽힘</text>' +
  '</svg>';
// 내화피복 종류
F.fType = '<svg viewBox="0 0 300 150">' +
  '<rect x="21" y="41" width="58" height="68" fill="none" class="ln2 dash"/>' +
  '<rect x="116" y="33" width="68" height="84" rx="10" class="conc"/>' +
  '<rect x="214" y="33" width="72" height="84" class="bx3"/>' +
  '<path d="M25,45 L75,45 M25,105 L75,105 M50,45 L50,105 M125,45 L175,45 M125,105 L175,105 M150,45 L150,105 M225,45 L275,45 M225,105 L275,105 M250,45 L250,105" class="ln"/>' +
  '<text x="50" y="136" text-anchor="middle" class="s2">도장</text>' +
  '<text x="150" y="136" text-anchor="middle" class="s2">뿜칠 (습식)</text>' +
  '<text x="250" y="136" text-anchor="middle" class="s2">성형판 (건식)</text>' +
  '</svg>';
// 두께 검사
F.fThk = '<svg viewBox="0 0 300 150">' +
  '<rect x="34" y="34" width="132" height="92" rx="6" fill="none" class="ln2 dash"/>' +
  '<rect x="40" y="40" width="120" height="10" class="bx2"/><rect x="95" y="50" width="10" height="60" class="bx2"/><rect x="40" y="110" width="120" height="10" class="bx2"/>' +
  '<line x1="130" y1="12" x2="130" y2="38" class="rd"/><rect x="125" y="4" width="10" height="8" class="bx3"/>' +
  '<text x="145" y="20" class="s2">핀게이지</text>' +
  '<text x="180" y="80" class="s2">뿜칠 두께</text>' +
  '<text x="180" y="112" class="s2 r">5㎡당 1개소</text>' +
  '</svg>';
// 바탕처리
F.fBase = '<svg viewBox="0 0 300 150">' +
  '<polygon points="40,105 200,105 260,50 100,50" class="bx"/>' +
  '<circle cx="130" cy="75" r="5" class="rf"/><circle cx="180" cy="70" r="4" class="rf"/><circle cx="150" cy="90" r="3" class="rf"/>' +
  '<text x="10" y="30" class="s2">녹·기름</text>' +
  '<text x="200" y="30" class="s2">먼지</text>' +
  '<text x="10" y="135" class="s2">Grinder · Air Hose</text>' +
  '<text x="170" y="135" class="s2 r">24시간 이상 건조</text>' +
  '</svg>';
// 뿜칠 시공
F.fSpray = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="10" width="24" height="120" class="conc"/>' +
  '<rect x="210" y="64" width="46" height="14" class="bx3"/>' +
  '<line x1="208" y1="71" x2="48" y2="71" class="ar"/>' +
  '<text x="128" y="60" text-anchor="middle" class="s2 r">0.5m 이내</text>' +
  '<text x="128" y="96" text-anchor="middle" class="s2">직각 90°</text>' +
  '<text x="233" y="100" text-anchor="middle" class="s2">노즐</text>' +
  '<text x="60" y="142" class="s2">1회 20mm, 초과 시 분할</text>' +
  '</svg>';
// 앵커볼트 매입
F.aFix = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="50" width="150" height="92" class="conc"/>' +
  '<path d="M70,20 L70,120 Q70,132 82,132 M130,20 L130,120 Q130,132 142,132" fill="none" class="ln"/>' +
  '<text x="185" y="32" class="s2">Anchor Bolt</text>' +
  '<text x="185" y="80" class="s2">타설 전 매입</text>' +
  '<text x="185" y="120" class="s2 r">위치수정 불가</text>' +
  '</svg>';
F.aMov = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="50" width="150" height="92" class="conc"/>' +
  '<polygon points="58,50 82,50 75,74 65,74" class="bx3"/><polygon points="118,50 142,50 135,74 125,74" class="bx3"/>' +
  '<path d="M70,20 L70,120 Q70,132 82,132 M130,20 L130,120 Q130,132 142,132" fill="none" class="ln"/>' +
  '<text x="185" y="40" class="s2">깔때기(Sleeve)</text>' +
  '<text x="185" y="80" class="s2">타설 전 매입</text>' +
  '<text x="185" y="120" class="s2 r">위치조정 용이</text>' +
  '</svg>';
F.aLate = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="50" width="150" height="92" class="conc"/>' +
  '<rect x="62" y="50" width="16" height="62" class="bx2"/><rect x="122" y="50" width="16" height="62" class="bx2"/>' +
  '<line x1="70" y1="20" x2="70" y2="106" class="ln"/><line x1="130" y1="20" x2="130" y2="106" class="ln"/>' +
  '<text x="185" y="40" class="s2">Grouting</text>' +
  '<text x="185" y="80" class="s2">타설 후 천공·매입</text>' +
  '<text x="185" y="120" class="s2 r">구조물 부적당</text>' +
  '</svg>';
// 설치 정밀도
F.aPrec = '<svg viewBox="0 0 300 150">' +
  '<rect x="40" y="50" width="40" height="40" class="bx"/><rect x="200" y="50" width="40" height="40" class="bx"/>' +
  '<line x1="20" y1="70" x2="280" y2="70" class="ln2 dash"/>' +
  '<line x1="60" y1="122" x2="220" y2="122" class="ln"/><line x1="60" y1="114" x2="60" y2="130" class="ln"/><line x1="220" y1="114" x2="220" y2="130" class="ln"/>' +
  '<text x="140" y="114" text-anchor="middle" class="s2 r">L ±3mm</text>' +
  '<text x="248" y="46" class="s2 r">±5mm</text>' +
  '<text x="140" y="144" text-anchor="middle" class="s2">기둥 간 거리</text>' +
  '<text x="20" y="26" class="s2">기둥 중심 오차</text>' +
  '</svg>';
// 앵커볼트 휨교정
F.aBend = '<svg viewBox="0 0 300 150">' +
  '<polyline points="60,15 60,55 90,85 90,135" fill="none" class="ln"/>' +
  '<line x1="60" y1="128" x2="90" y2="128" class="ln2"/><line x1="110" y1="55" x2="110" y2="85" class="ln2"/>' +
  '<text x="70" y="146" class="s2">a</text>' +
  '<text x="118" y="76" class="s2">D</text>' +
  '<rect x="150" y="40" width="120" height="50" class="bx"/>' +
  '<text x="210" y="72" text-anchor="middle" class="r">a/D ≤ 1/6</text>' +
  '<text x="210" y="118" text-anchor="middle" class="s2">급격한 휨 금지</text>' +
  '</svg>';
// 측정기둥 선정
F.vMeas = '<svg viewBox="0 0 300 150">' +
  '<rect x="40" y="25" width="220" height="100" fill="none" class="ln2"/>' +
  '<circle cx="40" cy="25" r="6" class="rf"/><circle cx="260" cy="25" r="6" class="rf"/><circle cx="40" cy="125" r="6" class="rf"/><circle cx="260" cy="125" r="6" class="rf"/>' +
  '<rect x="120" y="55" width="54" height="40" class="bx2"/>' +
  '<text x="147" y="80" text-anchor="middle" class="s2">Core</text>' +
  '<text x="150" y="16" text-anchor="middle" class="s2 r">외주 기준기둥</text>' +
  '<text x="182" y="80" class="s2">내부 기둥</text>' +
  '<text x="150" y="144" text-anchor="middle" class="s2">피아노선 측정</text>' +
  '</svg>';
// Spanning
F.vSpan = '<svg viewBox="0 0 300 150">' +
  '<rect x="30" y="44" width="24" height="86" class="bx"/><rect x="120" y="44" width="24" height="86" class="bx"/><rect x="210" y="44" width="24" height="86" class="bx"/>' +
  '<line x1="20" y1="50" x2="280" y2="50" class="rd"/>' +
  '<line x1="118" y1="90" x2="96" y2="90" class="ar"/><line x1="146" y1="90" x2="168" y2="90" class="ar"/>' +
  '<text x="230" y="36" class="s2 r">피아노선</text>' +
  '<text x="42" y="146" text-anchor="middle" class="s2">기준기둥</text>' +
  '<text x="132" y="146" text-anchor="middle" class="s2">간격조정</text>' +
  '<text x="222" y="146" text-anchor="middle" class="s2">기준기둥</text>' +
  '</svg>';
// Plumbing
F.vPlumb = '<svg viewBox="0 0 300 150">' +
  '<rect x="40" y="10" width="24" height="130" class="bx"/>' +
  '<rect x="64" y="104" width="40" height="8" class="bx3"/>' +
  '<polygon points="200,140 220,140 210,116" class="bx2"/><rect x="202" y="104" width="16" height="10" class="bx3"/>' +
  '<line x1="200" y1="109" x2="106" y2="108" class="ln2 dash"/>' +
  '<text x="228" y="114" class="s2">Transit</text>' +
  '<text x="70" y="96" class="s2">스케일</text>' +
  '<text x="120" y="40" class="r">e ≤ H/700</text>' +
  '<text x="120" y="66" class="s2 r">e ≤ 15mm</text>' +
  '</svg>';
// 세우기 수정
F.vFix = '<svg viewBox="0 0 300 150">' +
  '<line x1="30" y1="15" x2="30" y2="135" class="ln"/><line x1="170" y1="15" x2="170" y2="135" class="ln"/>' +
  '<line x1="30" y1="25" x2="170" y2="25" class="ln"/><line x1="30" y1="125" x2="170" y2="125" class="ln"/>' +
  '<line x1="30" y1="25" x2="170" y2="125" class="ln2"/><line x1="170" y1="25" x2="30" y2="125" class="ln2"/>' +
  '<circle cx="60" cy="46" r="5" class="rf"/>' +
  '<text x="185" y="40" class="s2">와이어로프</text>' +
  '<text x="185" y="72" class="s2">턴버클</text>' +
  '<text x="185" y="108" class="s2 r">가조립 → 수정</text>' +
  '<text x="185" y="134" class="s2 r">→ 본조립</text>' +
  '</svg>';
// 내화페인트: 온도-단열층
F.pGraph = '<svg viewBox="0 0 300 150">' +
  '<line x1="40" y1="130" x2="290" y2="130" class="ln"/><line x1="40" y1="130" x2="40" y2="10" class="ln"/>' +
  '<rect x="60" y="106" width="50" height="24" class="bx3"/>' +
  '<path d="M40,128 Q150,120 270,20" fill="none" class="rd"/>' +
  '<text x="48" y="20" class="s2">단열층 형성</text>' +
  '<text x="60" y="62" class="s2 r">→ 온도상승 지연</text>' +
  '<text x="40" y="146" class="s2">발포제 반응구간</text>' +
  '<text x="290" y="146" text-anchor="end" class="s2">온도(℃)</text>' +
  '</svg>';
// 내화페인트: 바탕면·환경
F.pBase = '<svg viewBox="0 0 300 150">' +
  '<polygon points="40,110 200,110 260,50 100,50" class="bx"/>' +
  '<text x="10" y="26" class="s2">녹·스케일 제거</text>' +
  '<text x="160" y="26" class="s2 r">이슬점 +3℃ 이상</text>' +
  '<text x="10" y="140" class="s2">기온 5~40℃</text>' +
  '<text x="160" y="140" class="s2">습도 85% 이하</text>' +
  '</svg>';
// 내화페인트: 도막 구성
F.pLayer = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="90" width="260" height="14" class="bx2"/>' +
  '<rect x="80" y="82" width="200" height="8" class="bx3"/>' +
  '<rect x="140" y="62" width="140" height="20" class="bx"/>' +
  '<rect x="210" y="56" width="70" height="6" class="bx3"/>' +
  '<text x="10" y="72" class="s2">프라이머 0.05mm↑</text>' +
  '<text x="132" y="50" class="s2">중도 0.8mm↑</text>' +
  '<text x="196" y="28" class="s2">상도 0.05mm↑</text>' +
  '<text x="150" y="130" text-anchor="middle" class="s2 r">총 도막 0.85mm 이상</text>' +
  '</svg>';
// 타워크레인: 설치·해체 재해
F.tInst = '<svg viewBox="0 0 300 150">' +
  '<rect x="60" y="40" width="14" height="90" class="bx"/>' +
  '<line x1="30" y1="40" x2="160" y2="40" class="ln"/><line x1="67" y1="14" x2="67" y2="40" class="ln"/>' +
  '<rect x="45" y="130" width="44" height="12" class="conc"/>' +
  '<rect x="56" y="64" width="22" height="26" fill="none" class="rd dash"/>' +
  '<text x="170" y="44" class="s2">볼트 풀림·누락</text>' +
  '<text x="90" y="84" class="s2">Telescoping 유압 불량</text>' +
  '<text x="100" y="140" class="s2 r">기초 강도부족</text>' +
  '</svg>';
// 타워크레인: 풍속
F.tWind = '<svg viewBox="0 0 300 150">' +
  '<rect x="228" y="35" width="14" height="95" class="bx"/>' +
  '<line x1="160" y1="35" x2="290" y2="35" class="ln"/>' +
  '<rect x="213" y="130" width="44" height="12" class="conc"/>' +
  '<line x1="150" y1="70" x2="200" y2="70" class="ar"/><line x1="150" y1="100" x2="200" y2="100" class="ar"/>' +
  '<text x="10" y="30" class="s2">순간풍속</text>' +
  '<text x="10" y="76" class="s2">10m/s 설치·해체 중지</text>' +
  '<text x="10" y="116" class="s2 r">15m/s 운전 중지</text>' +
  '</svg>';
// 타워크레인: 3·3·3
F.t333 = '<svg viewBox="0 0 300 150">' +
  '<line x1="150" y1="10" x2="150" y2="40" class="ln"/><circle cx="150" cy="45" r="5" class="rf"/>' +
  '<line x1="150" y1="50" x2="110" y2="90" class="ln2"/><line x1="150" y1="50" x2="190" y2="90" class="ln2"/>' +
  '<rect x="100" y="90" width="100" height="20" class="bx2"/>' +
  '<line x1="20" y1="138" x2="280" y2="138" class="ln"/>' +
  '<line x1="208" y1="110" x2="208" y2="138" class="ln2"/>' +
  '<text x="165" y="30" class="s2">3가지 확인</text>' +
  '<text x="214" y="128" class="s2 r">30cm 인양</text>' +
  '<text x="10" y="70" class="s2">신호수 3m 이격</text>' +
  '</svg>';
// 현장용접 검사: 트임새 모양
F.qGroove = '<svg viewBox="0 0 300 150">' +
  '<polygon points="40,60 125,60 143,92 143,100 40,100" class="bx2"/>' +
  '<polygon points="260,60 175,60 157,92 157,100 260,100" class="bx2"/>' +
  '<line x1="125" y1="60" x2="113" y2="40" class="ln2 dash"/><line x1="175" y1="60" x2="187" y2="40" class="ln2 dash"/>' +
  '<path d="M113,40 Q150,26 187,40" fill="none" class="ln"/>' +
  '<line x1="268" y1="60" x2="268" y2="92" class="ln2"/>' +
  '<line x1="143" y1="104" x2="143" y2="114" class="ln2"/><line x1="157" y1="104" x2="157" y2="114" class="ln2"/>' +
  '<text x="150" y="18" text-anchor="middle" class="s2">개선각도</text>' +
  '<text x="264" y="50" text-anchor="end" class="s2">개선깊이</text>' +
  '<text x="150" y="130" text-anchor="middle" class="s2 r">루트간격</text>' +
  '<text x="30" y="140" class="s2">I·V·X·K형</text>' +
  '</svg>';
// 현장용접 검사: 구속법·모아대기법 (Jig)
F.qJig = '<svg viewBox="0 0 300 150">' +
  '<rect x="30" y="110" width="240" height="12" class="bx2"/>' +
  '<rect x="30" y="50" width="24" height="60" class="bx3"/><rect x="246" y="50" width="24" height="60" class="bx3"/>' +
  '<line x1="42" y1="30" x2="42" y2="88" class="ln"/><line x1="258" y1="30" x2="258" y2="88" class="ln"/>' +
  '<rect x="54" y="88" width="88" height="12" class="bx2"/><rect x="158" y="88" width="88" height="12" class="bx2"/>' +
  '<polygon points="142,88 158,88 150,100" class="rf"/>' +
  '<line x1="153" y1="88" x2="182" y2="72" class="ln2"/>' +
  '<text x="64" y="36" class="s2">Clamp</text>' +
  '<text x="98" y="80" text-anchor="middle" class="s2">모재</text>' +
  '<text x="186" y="70" class="s2 r">용접부</text>' +
  '<text x="150" y="142" text-anchor="middle" class="s2">Jig 고정</text>' +
  '</svg>';
// 현장용접 검사: 상황별 용접자세
F.qPos = '<svg viewBox="0 0 300 150">' +
  '<polygon points="10,130 200,130 260,100 70,100" class="bx"/>' +
  '<rect x="110" y="30" width="100" height="85" class="bx"/>' +
  '<rect x="210" y="24" width="80" height="8" class="bx2"/>' +
  '<polygon points="210,32 210,40 218,32" class="rf"/>' +
  '<line x1="40" y1="122" x2="95" y2="122" class="rd"/>' +
  '<line x1="112" y1="70" x2="158" y2="70" class="rd"/>' +
  '<line x1="160" y1="32" x2="160" y2="113" class="rd"/>' +
  '<text x="10" y="146" class="s2">1G 아래보기</text>' +
  '<text x="104" y="74" text-anchor="end" class="s2">2G 수평</text>' +
  '<text x="216" y="82" class="s2">3G 수직</text>' +
  '<text x="222" y="52" class="s2 r">4G 위보기</text>' +
  '</svg>';
// 현장용접 검사: 운봉자세
F.qRod = '<svg viewBox="0 0 300 150">' +
  '<rect x="40" y="110" width="220" height="14" class="bx2"/>' +
  '<path d="M134,110 Q150,98 166,110 Z" class="rf"/>' +
  '<line x1="148" y1="104" x2="218" y2="28" class="ln"/><line x1="156" y1="108" x2="226" y2="32" class="ln"/>' +
  '<line x1="152" y1="104" x2="152" y2="40" class="ln2 dash"/>' +
  '<path d="M152,62 Q170,56 188,64" fill="none" class="ln2"/>' +
  '<text x="146" y="56" text-anchor="end" class="s2 r">10~20°</text>' +
  '<text x="146" y="82" text-anchor="end" class="s2">운봉각도</text>' +
  '<text x="232" y="40" class="s2">용접봉</text>' +
  '<text x="50" y="142" class="s2">모재</text>' +
  '<text x="170" y="142" class="s2">운봉속도 일정</text>' +
  '</svg>';
// 현장용접 검사: 외관검사
F.qVis = '<svg viewBox="0 0 300 150">' +
  '<rect x="30" y="90" width="240" height="20" class="bx2"/>' +
  '<path d="M120,90 Q150,70 180,90 Z" class="rf"/>' +
  '<circle cx="204" cy="84" r="2" class="rf"/><circle cx="214" cy="80" r="2" class="rf"/><circle cx="98" cy="84" r="2" class="rf"/>' +
  '<polygon points="180,90 188,90 184,96" class="bx"/>' +
  '<line x1="126" y1="86" x2="92" y2="70" class="ln2"/><line x1="185" y1="96" x2="200" y2="120" class="ln2"/>' +
  '<text x="150" y="58" text-anchor="middle" class="s2">비드 형상</text>' +
  '<text x="222" y="72" class="s2">Spatter</text>' +
  '<text x="30" y="66" class="s2">Slag 부착</text>' +
  '<text x="200" y="134" class="s2 r">Under Cut</text>' +
  '<text x="30" y="134" class="s2">육안·게이지</text>' +
  '</svg>';
// 현장용접 검사: 비파괴시험
F.qNDT = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="70" width="260" height="22" class="bx2"/>' +
  '<polygon points="140,70 160,70 150,92" class="rf"/>' +
  '<rect x="50" y="24" width="24" height="14" class="bx3"/>' +
  '<line x1="62" y1="38" x2="40" y2="70" class="ln2 dash"/><line x1="62" y1="38" x2="84" y2="70" class="ln2 dash"/>' +
  '<rect x="30" y="96" width="64" height="6" class="bx3"/>' +
  '<rect x="196" y="56" width="24" height="14" class="bx3"/>' +
  '<line x1="204" y1="70" x2="156" y2="88" class="ln2 dash"/>' +
  '<text x="82" y="34" class="s2 r">RT 방사선</text>' +
  '<text x="62" y="124" text-anchor="middle" class="s2">필름</text>' +
  '<text x="226" y="50" class="s2 r">UT 탐촉자</text>' +
  '<text x="150" y="124" text-anchor="middle" class="s2">내부결함</text>' +
  '<text x="196" y="124" class="s2">MT·PT 표면</text>' +
  '</svg>';

window.MO.st5 = { title: '스터디 우수답안 · 철골·강구조', items: [
// ───────── 1501 용접변형 ─────────
{ no: 1501, topic: '용접변형', ss: 52,
  q: '철골용접 변형 발생원인과 방지대책에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 변형 종류 → 발생원인 → 설계·용접 전·중·후 대책 → 핵심관리 Point / 원인 분류표 보충)',
  tip: '변형 종류 그림 + 입열량 Q=VI×60/S 원인 → 설계·용접 전·중·후 단계별 대책(역변형·Strong Back·용접순서)',
  key: ['입열량 Q=VI×60/S', '종수축·횡수축', '각변형', '역변형(Pre-camber)', 'Strong Back', 'WPS·WPQ', '대칭법·후퇴법·비석법', 'Line·Spot Heating'],
  wwh: ['용접 열에 의한 수축 변형', '치수정밀도·구조성능 확보', '설계·용접 전·중·후 관리'],
  flow: ['용접량 최소 설계', 'WPS 승인·역변형', 'Fit-up·Jig 구속', '용접순서 준수', '변형 측정·교정'],
  figT: '용접변형 종류와 입열량 원인',
  svg: '<svg viewBox="0 0 480 280">' +
    '<rect x="30" y="60" width="180" height="140" class="bx"/><line x1="120" y1="60" x2="120" y2="200" class="rd"/>' +
    '<line x1="50" y1="130" x2="104" y2="130" class="ar"/><line x1="190" y1="130" x2="136" y2="130" class="ar"/>' +
    '<line x1="132" y1="76" x2="132" y2="110" class="ar"/>' +
    '<line x1="260" y1="140" x2="440" y2="140" class="ln2 dash"/><polyline points="260,170 350,136 440,170" fill="none" class="ln"/>' +
    '<polygon points="342,130 358,130 350,144" class="rf"/>' +
    '<text x="120" y="48" text-anchor="middle" class="s2">용접선</text>' +
    '<text x="40" y="228">횡수축</text>' +
    '<text x="140" y="228">종수축</text>' +
    '<text x="350" y="200" text-anchor="middle">각변형</text>' +
    '<text x="260" y="60" class="r">Q = VI×60 / S</text>' +
    '<text x="260" y="88" class="s2">전류·전압 과다, 속도 저하</text>' +
    '<text x="440" y="62" class="n">①</text><text x="216" y="104" class="n">②</text><text x="440" y="200" class="n">③</text>' +
    '</svg>',
  read: '①입열량 Q(전류·전압 과다, 속도 저하) 증가 → ②용접선 방향 종수축·직각 방향 횡수축 → ③두께방향 온도차로 각변형',
  code: '설·전·중·후 → 설계(용접량↓)·전(역변형·Jig)·중(순서)·후(교정)',
  ov: ['① 철골 용접 시 국부적 가열·냉각으로 수축응력이 발생하여 생기는 부재의 형상 변화',
       '② 치수정밀도 저하·추가 교정비용·구조성능 저하 원인 → 사전 예방관리 중요'],
  tree: { h: '용접변형 발생원인', cols: [
      { h: '설계적', k: ['용접량 과다', '부재 강성 부족', '용접선 비대칭'] },
      { h: '재료적', k: ['열팽창계수 大', '열전도율 小'] },
      { h: '시공적', k: ['용접 전류 과다', '용접순서 불량', '부재 고정 불량'] }],
    to: '입열량·용접순서·구속 관리로 변형 최소화' },
  blocks: [
    { h: '용접변형 종류 및 발생원인', subs: [
      { t: '용접변형 종류', fig: F.wType, pts: ['면내: 종수축·횡수축·회전변형', '면외: 각변형·종굽힘·좌굴변형'] },
      { t: '과도한 입열량', fig: F.wHeat, pts: ['Q = VI×60/S (V전압·I전류·S속도)', '전류·전압 과다, 용접속도 저하'] },
      { t: '용접량·순서 부적정',
        box: [ { h: '용접량 과다', k: ['변형·비용 증가', '균열 위험 증가'] }, { h: '비대칭·순서', k: ['비대칭 → 각변형', '순서 부적정 → 횡변형'] } ],
        to: '부재 강성 부족(박판·세장비 큰 부재) 시 변형 증가' }
    ] },
    { h: '방지대책 (설계·용접 전)', subs: [
      { t: '용접량 최소화 설계', fig: F.wSym, pts: ['현장용접 최소 → 공장용접 비율 증대', '대칭단면, Stiffener·보강 Plate', '개선각·용접 단면적 최소화'] },
      { t: '역변형 (Pre-camber)', fig: F.wPre, pts: ['예상 변형 반대방향으로 소성굽힘', '역처짐·역각도 적용'] },
      { t: 'Fit-up·Jig 구속', fig: F.wSB, pts: ['루트간격·개선각·단차 확인', 'Clamp·Strong Back·임시 Bracing'] },
      { t: 'WPS 승인·기량시험',
        steps: ['WPS: 용접방법·전류·전압 설정', '예열·층간온도 설정 (KCS 14 31 20)', 'WPQ: 실제 투입 용접사 기량 점검'] }
    ] },
    { h: '방지대책 (용접 중·후)', subs: [
      { t: '용접순서 준수', fig: F.wSeq, pts: ['대칭법·후퇴법·비석법', '적정 입열, 용접속도 일정 유지'] },
      { t: '전류·극성 확인',
        box: [ { h: '전류범위', k: ['용접봉 직경에 맞게'] }, { h: '극성·접지', k: ['DC(+,-)·AC 적정성', 'Arc 안정·계측기'] } ],
        to: '적정 전류·접지로 입열 관리' },
      { t: '변형 측정·교정',
        steps: ['측정: 수직도·평탄도·처짐량', '선상가열 900℃ 이하(조질강 750℃)', '점가열: Spot Heating·재용접', '기계적 교정: Hydraulic Jack'] }
    ] }
  ],
  end: '입열 관리·대칭용접·용접순서·역변형 시공으로 예방 중심 관리, 변형 시 측정 후 가열·기계적 교정'
},
// ───────── 1502 SPS Up-Up ─────────
{ no: 1502, topic: 'SPS Up-Up', ss: 10,
  q: 'SPS Up-Up 공법의 시공순서와 시공 시 유의사항에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 공법 종류 비교 → 시공순서 9단계 → 유의사항 9개 → 핵심 Point)',
  tip: '공법 종류(Down-Up·Up-Up·Top-Down) 비교 + 시공순서 단면그림 → 선기둥 정밀도·Slab 조기강도·지하수·환기·계측',
  key: ['Up-Up 동시시공', 'PRD 철골기둥', 'Slurry Wall', 'Guide Wall', '선기둥 수직도 1/300', 'Koden Test', 'Smart 계측', 'Slab 조기강도'],
  wwh: ['지하·지상 병행 역타 복합공법', '공기단축·안전성 확보', '선기둥·철골보·Slab 선시공'],
  flow: ['Guide Wall·Slurry Wall', 'PRD 철골기둥', '지상 1층 Slab', '지하 굴착·철골보', '기초 타설·Up-Up'],
  figT: 'SPS Up-Up 공법 단면 (시공순서)',
  svg: '<svg viewBox="0 0 480 280">' +
    '<line x1="10" y1="60" x2="470" y2="60" class="ln"/>' +
    '<rect x="40" y="60" width="20" height="190" class="conc"/><rect x="420" y="60" width="20" height="190" class="conc"/>' +
    '<rect x="60" y="60" width="360" height="8" class="bx2"/>' +
    '<line x1="60" y1="130" x2="420" y2="130" class="ln"/><line x1="60" y1="190" x2="420" y2="190" class="ln"/>' +
    '<line x1="170" y1="40" x2="170" y2="240" class="ln"/><line x1="310" y1="40" x2="310" y2="240" class="ln"/>' +
    '<rect x="158" y="240" width="24" height="16" class="conc"/><rect x="298" y="240" width="24" height="16" class="conc"/>' +
    '<line x1="240" y1="54" x2="240" y2="14" class="ar"/>' +
    '<line x1="240" y1="146" x2="240" y2="180" class="ar"/>' +
    '<text x="250" y="30" class="s2 r">지상 상향 시공</text>' +
    '<text x="330" y="52" class="s2">1층 Slab</text>' +
    '<text x="180" y="122" class="s2">철골보</text>' +
    '<text x="320" y="170" class="s2 r">지하 하향 굴착</text>' +
    '<text x="70" y="272" class="s2">Slurry Wall</text>' +
    '<text x="200" y="272" class="s2">PRD 기초</text>' +
    '<text x="66" y="100" class="n">①</text><text x="178" y="100" class="n">②</text><text x="446" y="52" class="n">③</text><text x="214" y="30" class="n">④</text>' +
    '</svg>',
  read: '①Guide Wall·Slurry Wall 흙막이 → ②PRD 철골기둥 선시공 → ③지상 1층 Slab 타설 → ④지하 굴착·지상 상향 동시 시공',
  code: '가·슬·기·1·지·기·업 (시공순서)',
  ov: ['① 지하구조물과 상부구조를 병행 시공하는 역타 기반의 복합시공 공법',
       '② 도심지 협소부지·심도 깊은 지하공사에서 공기단축 및 안전성 확보에 유리'],
  tree: { h: '공법의 종류', cols: [
      { h: 'Down-Up', k: ['공사비 우선', 'PRD 기초'] },
      { h: 'Up-Up', k: ['공사비 절감', 'PRD 기초'] },
      { h: 'Top-Down', k: ['공기단축 우선', 'PRD·RCD 기초'] }],
    to: 'Up-Up: 지하·지상 동시 시공으로 공기·공사비 균형' },
  blocks: [
    { h: 'SPS Up-Up 시공순서', subs: [
      { t: 'Guide Wall·흙막이', fig: F.sGW, pts: ['지하외벽 측량 → Guide Wall 설치', 'Slurry Wall: 차수·지하수위 관리', '주변 침하 계측 실시'] },
      { t: 'PRD 철골기둥 설치', fig: F.sPRD, pts: ['PRD 천공 → 철골기둥 근입', '위치·수직도 관리'] },
      { t: '1층 Slab·지하 굴착', fig: F.sSlab, pts: ['1차 굴착 → 지상 1층 철골보·Slab', '지하 각층 굴착 및 철골보 설치'] },
      { t: '기초 타설·Up-Up',
        steps: ['기초 바닥면 굴착·기초 콘크리트 타설', 'Up-Up: 지하·지상 동시 시공', 'Cold Joint 방지, 배수계획 확보'] }
    ] },
    { h: '시공 시 유의사항', subs: [
      { t: '지반조사·조기강도',
        box: [ { h: '지반조사', k: ['SPT·Boring 주상도', 'GPR 탐사 → 매설물'] }, { h: '조기강도', k: ['Slab = 흙막이 버팀', '굴착 편차·편토압 관리'] } ],
        to: 'Slab 버팀 역할 → 조기강도·편토압 계측관리' },
      { t: '선기둥 위치·수직도', fig: F.sCol, pts: ['천공 시 Koden Test 검증', '수직도 1/300 이하, 오차 5mm 이내', '오차 누적 → SRC 접합부 볼트체결 불량'] },
      { t: '조명·환기·지하수', fig: F.sVent, pts: ['조도 75lux 이상, 강제환기 설치', 'Joint부 누수·웰포인트·집수정 운영'] },
      { t: 'Smart 계측·Reshoring',
        box: [ { h: '단지 내', k: ['자동화 계측', '실시간 관제'] }, { h: '단지 외', k: ['인접건물 변위측정'] }, { h: 'Jack Support', k: ['2~3개층 유지'] } ],
        to: '토압·수압·자중 변화 대비 실시간 관리' }
    ] }
  ],
  end: '성공적인 SPS Up-Up 공사는 선기둥 정밀도·Slab 조기강도 확보·지하수 관리가 핵심'
},
// ───────── 1503 용접자세·기량시험 ─────────
{ no: 1503, topic: '용접 기량시험', ss: 0,
  q: '철골공사에서 용접사의 용접자세 및 기량시험에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 부위별 용접자세 → 기량시험 대상 → Groove·Fillet 시험편·조건·판정 → 유의사항)',
  tip: '부위별 용접자세 그림(1G~4G·1F~4F) + Groove·Fillet 시험편·시험조건·판정기준 + WPS·PQR·WPQ',
  key: ['1G·2G·3G·4G', '1F~4F', 'AWS D1.1', '시험편 a=3t·b=6t', '마크로·인장·굽힘시험', 'WPS·PQR·WPQ', '판두께 25mm', '재시험 2배'],
  wwh: ['용접사 자세별 기량 확인', '용접품질 확보', '시험편 제작·시험·판정'],
  flow: ['시험대상 선정', '시험편 제작', '시험조건 설정', '외관·마크로·인장', '판정·기록 관리'],
  figT: '부위별 용접자세 (G: Groove, F: Fillet)',
  svg: '<svg viewBox="0 0 480 280">' +
    '<line x1="40" y1="230" x2="440" y2="230" class="ln"/><line x1="40" y1="40" x2="440" y2="40" class="ln"/>' +
    '<line x1="40" y1="40" x2="40" y2="230" class="ln"/><line x1="440" y1="40" x2="440" y2="230" class="ln"/>' +
    '<line x1="200" y1="225" x2="300" y2="225" class="rd"/><line x1="200" y1="45" x2="300" y2="45" class="rd"/>' +
    '<line x1="46" y1="90" x2="46" y2="180" class="rd"/><line x1="380" y1="140" x2="434" y2="140" class="rd"/>' +
    '<text x="200" y="256">1G 아래보기</text>' +
    '<text x="200" y="74">4G 위보기</text>' +
    '<text x="58" y="140">3G 수직</text>' +
    '<text x="370" y="132" text-anchor="end">2G 수평</text>' +
    '<text x="300" y="274" class="s2">AWS D1.1 기준</text>' +
    '<text x="320" y="258" class="n">①</text><text x="290" y="137" class="n">②</text><text x="124" y="142" class="n">③</text><text x="310" y="76" class="n">④</text>' +
    '</svg>',
  read: '①아래보기(1G) 가장 용이 → ②수평(2G) 용융금속 처짐 → ③수직(3G) 상진·하진 구분 → ④위보기(4G) 난이도 최고',
  code: 'G맞대기·F필렛 / 1아래 2수평 3수직 4위',
  ov: ['① 용접은 철골구조물 구조성능과 직결되는 핵심공정, 용접사 숙련도·자세에 따라 품질 좌우',
       '② 용접자세별 시공특성과 기량시험 기준을 이해하고 사전검증으로 품질 확보'],
  tree: { h: '용접자세별 특성', cols: [
      { h: '아래보기 (1G·1F)', k: ['가장 용이', '품질확보 수월'] },
      { h: '수평·수직 (2G·3G)', k: ['용융금속 처짐', '상진·하진 구분'] },
      { h: '위보기 (4G·4F)', k: ['난이도 최고'] }],
    to: '실제 자세 중 가장 불리한 자세로 기량시험' },
  blocks: [
    { h: '부위별 용접자세', subs: [
      { t: 'Groove·Fillet 용접', fig: F.gGF, pts: ['G: Groove Welding (맞대기)', 'F: Fillet Welding (모살)'] },
      { t: '자세별 난이도',
        steps: ['1G·1F 아래보기: 가장 용이', '2G·2F 수평보기: 처짐 발생', '3G·3F 수직보기: 상진·하진', '4G·4F 위보기: 난이도 최고'] }
    ] },
    { h: '용접사 기량시험 (Groove)', subs: [
      { t: '시험대상·방법',
        box: [ { h: '대상', k: ['t 25mm 초과', '항복강도 420MPa급↑'] }, { h: '방법', k: ['공사 사용 강재', '동일 용접조건·자세'] }, { h: '재시험', k: ['처음 개수의 2배'] } ],
        to: '실제 시공조건과 동일 조건으로 시험' },
      { t: '시험편 제작', fig: F.gSpec, pts: ['a: 3t, 최소 150mm · b: 6t, 최소 150mm', 't: 25mm 이상, 상하단 25mm 버림'] },
      { t: '시험조건·판정',
        steps: ['조건: 가장 불리한 자세, 판두께 25mm↑', '외관: KCS 41 31 05 정밀도 기준', '마크로(1개): 용입·융합 양호', '인장(2개): 모재 규격값 이상'] }
    ] },
    { h: '기량시험 (Fillet)·유의사항', subs: [
      { t: 'Fillet 시험편', fig: F.gFil, pts: ['조합재 판두께 12mm 이상', '마크로: 사이즈 허용차 0~4.5mm', '굽힘 60°에서 균열·결함 없을 것'] },
      { t: '시험 유의사항',
        steps: ['WPS 승인 → 용접결함 최소화', 'PQR 검증된 용접조건 적용', 'WPQ 자격 기록 관리', '풍속 2m/s↑ 방풍, Ceq 0.44↑ 예열'] }
    ] }
  ],
  end: 'AWS 기준 용접자세와 기량시험으로 용접사 자격 검증 → 철골공사 용접품질 확보'
},
// ───────── 1504 내화구조·내화피복 ─────────
{ no: 1504, topic: '내화피복', ss: 55,
  q: '철골공사에서 내화구조 성능기준과 내화피복의 종류 및 검사방법, 시공 시 유의사항에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 성능기준표 → 피복 종류 → 검사방법 → 공법별 유의사항 / 온도-강도 그래프 보충)',
  tip: '강재 온도-강도 저하 → 용도·층수별 성능기준표 → 피복 종류 그림 → 두께·밀도·부착강도 검사 → 공법별 유의사항',
  key: ['내화시간 1~3시간', '12층/50m', '도장·습식·건식·합성', '핀게이지 두께', '500㎡·1,500㎡당 1회', '밀도·부착강도', '노즐 거리 0.5m', '총 도막 0.85mm'],
  wwh: ['철골부재 내화피복', '화재 시 붕괴 방지·피난시간 확보', '성능기준·검사·시공관리'],
  flow: ['성능기준 확인', '공법 선정', '바탕처리', '피복 시공', '두께·밀도·부착 검사'],
  figT: '강재 온도-강도 저하 (내화피복 필요성)',
  svg: '<svg viewBox="0 0 480 280">' +
    '<line x1="60" y1="240" x2="450" y2="240" class="ln"/><line x1="60" y1="240" x2="60" y2="30" class="ln"/>' +
    '<polyline points="60,60 200,64 260,90 300,150 340,210 420,236" fill="none" class="rd"/>' +
    '<line x1="254" y1="240" x2="254" y2="80" class="ln2 dash"/>' +
    '<text x="66" y="28" class="s2">항복강도</text>' +
    '<text x="450" y="264" text-anchor="end" class="s2">온도(℃)</text>' +
    '<text x="110" y="50" class="s2">250℃ 저하 시작</text>' +
    '<text x="246" y="120" text-anchor="end" class="s2 r">한계온도 538℃</text>' +
    '<text x="320" y="140" class="s2 r">500~600℃ 50%↓</text>' +
    '<text x="160" y="88" class="n">①</text><text x="226" y="200" class="n">②</text><text x="360" y="196" class="n">③</text>' +
    '</svg>',
  read: '①250℃ 이상 강도 서서히 저하 → ②한계온도 538℃ 초과 시 급격 저하 → ③500~600℃ 상온강도 약 50% 이하, 붕괴 위험',
  code: '도·습·건·합 (종류) + 두·밀·부 (검사)',
  ov: ['① 철골구조는 고온 시 강도가 급격히 저하되어 붕괴 위험 → 화재 시 일정시간 구조안정성 확보 필요',
       '② 법적 성능기준을 만족하는 내화피복의 선정·시공 및 품질검사가 중요'],
  tree: { h: '내화피복의 종류', cols: [
      { h: '도장공법', k: ['내화도료', '팽창성 도료'] },
      { h: '습식공법', k: ['뿜칠·미장', '타설·조적'] },
      { h: '건식·합성', k: ['성형판 붙임', 'CFT·SRC'] }],
    to: '용도·층수별 성능시간을 만족하는 공법 선정' },
  blocks: [
    { h: '내화구조 성능기준 (일반시설)', subs: [
      { t: '층수·높이별 성능시간',
        box: [ { h: '12층/50m 초과', k: ['기둥·보 3시간', '바닥 2 · 지붕 1'] }, { h: '12층/50m 이하', k: ['기둥·보 2시간', '바닥 2 · 지붕 0.5'] }, { h: '4층/20m 이하', k: ['기둥·보 1시간', '바닥 1 · 지붕 0.5'] } ],
        to: '용도·높이·구성부재에 따라 성능시간 확보' }
    ] },
    { h: '내화피복의 종류 및 검사방법', subs: [
      { t: '내화피복 종류', fig: F.fType, pts: ['도장: 내화도료 (팽창성)', '습식: 뿜칠·미장·타설·조적', '건식: 성형판 붙임 / 합성: CFT·SRC'] },
      { t: '두께 검사 (뿜칠·미장)', fig: F.fThk, pts: ['미장: 5㎡당 1개소 Pin 두께 확인', '500㎡(KCS 41)·1,500㎡(KCS 14)당 1회', '불합격 시 덧뿜칠 또는 재시공'] },
      { t: '밀도·부착강도 검사',
        steps: ['35×35cm 뿜칠 → 10cm 각 시료 9개', '건조 양생 → 중량·부피로 밀도', 'Metal Disk 인장 → 탈락 하중 측정', '층당 1개소, 인정 기준 이상 합격'] }
    ] },
    { h: '시공 시 유의사항', subs: [
      { t: '바탕면 처리', fig: F.fBase, pts: ['녹·기름·먼지 등 이물질 제거', '방청도료 시 24시간 이상 건조'] },
      { t: '뿜칠 시공 기준', fig: F.fSpray, pts: ['노즐~시공면 0.5m 내, 직각 90° 원칙', '1회 20mm 기준, 초과 시 분할 뿜칠', '한랭기 동결 우려 시 가열·보온 양생'] },
      { t: '내화보드·내화도장',
        box: [ { h: '내화보드', k: ['연결철물 @500~600mm', '이음 틈새 실란트'] }, { h: '내화도장', k: ['5~40℃, 습도 85%↓', '총 도막 0.85mm↑'] } ],
        to: '도장면 온도는 이슬점보다 3℃ 이상 높게' },
      { t: '접합부 Touch-up',
        steps: ['볼트·용접부·리브 Plate', '코너·단면변화부·도료 손상부', '도료 혼합비·사용가능시간 확인'] }
    ] }
  ],
  end: '용도·층수별 성능기준 확인 → 적정 피복공법 선정 + 두께·밀도·부착강도 검사로 화재 시 붕괴 방지'
},
// ───────── 1505 앵커볼트·주각부 ─────────
{ no: 1505, topic: '앵커볼트', ss: 47,
  q: '철골공사에서 앵커볼트 매입방법의 종류와 주각부 시공 시 고려사항에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 하중전달·시공순서 → 매입방법 3종 → 고려사항 7개 / 매입방법 비교표 보충)',
  tip: '주각부 하중전달 그림 + 고정·가동·나중매입 비교 → Shop Dwg·먹매김·정밀도·Template·면처리·위치조정·양생',
  key: ['고정매입', '가동매입', '나중매입', 'Template·강재 Frame', 'L ±3mm·중심 ±5mm', 'a/D ≤ 1/6', 'Base Plate', '고름 Mortar·Grouting'],
  wwh: ['주각부 앵커볼트 매입', '상부하중 기초 전달', '매입방법 선정·정밀도 관리'],
  flow: ['Shop Dwg', 'Anchor 고정', '시공오차 관리', '주각부 Setting', '양생'],
  figT: '주각부 하중전달 원리',
  svg: '<svg viewBox="0 0 480 280">' +
    '<rect x="120" y="172" width="240" height="88" class="conc"/>' +
    '<rect x="170" y="160" width="140" height="12" class="bx2"/>' +
    '<rect x="170" y="150" width="140" height="10" class="bx3"/>' +
    '<line x1="215" y1="20" x2="215" y2="150" class="ln"/><line x1="265" y1="20" x2="265" y2="150" class="ln"/>' +
    '<line x1="240" y1="30" x2="240" y2="130" class="ar"/>' +
    '<path d="M185,140 L185,240 Q185,252 197,252 M295,140 L295,240 Q295,252 307,252" fill="none" class="ln2"/>' +
    '<text x="280" y="50">상부하중</text>' +
    '<text x="320" y="146" class="s2">Base Plate</text>' +
    '<text x="160" y="164" text-anchor="end" class="s2">고름 Mortar</text>' +
    '<text x="368" y="230" class="s2">Anchor Bolt</text>' +
    '<text x="130" y="276" class="s2">기초 콘크리트</text>' +
    '<text x="290" y="84" class="n">①</text><text x="50" y="168" class="n">②</text><text x="440" y="270" class="n">③</text>' +
    '</svg>',
  read: '①상부 축하중·전단력·휨모멘트 → ②Base Plate·고름 Mortar로 분산 → ③Anchor Bolt로 기초 콘크리트에 전달',
  code: '고·가·나 + 샵·먹·정·템·면·위·양',
  ov: ['① 주각부는 상부구조 축하중·전단력·휨모멘트를 기초로 전달하는 핵심 접합부',
       '② 하중특성에 맞는 매입방법 선정, Template 고정·Grouting 등 시공단계별 품질관리 필요'],
  tree: { h: '앵커볼트 매입방법 비교', cols: [
      { h: '고정매입', k: ['위치수정 불가', '일체성 가장 우수', '초고층·대형'] },
      { h: '가동매입', k: ['미세조정 가능', 'Sleeve 이물질 주의', '일반철골'] },
      { h: '나중매입', k: ['위치수정 용이', '무수축 Grouting', '경량·기계기초'] }],
    to: '구조물 규모·정밀도에 맞는 매입방법 선정' },
  blocks: [
    { h: '앵커볼트 매입방법의 종류', subs: [
      { t: '고정매입', fig: F.aFix, pts: ['Anchor Bolt 고정 후 콘크리트 타설', '주요 구조물 적용, 보수 어려움'] },
      { t: '가동매입', fig: F.aMov, pts: ['깔때기 설치 후 타설 → 미세조정', '중·소규모 공사 적용'] },
      { t: '나중매입', fig: F.aLate, pts: ['콘크리트 타설 후 천공·매입', '기계기초 이용, 구조물 부적당'] }
    ] },
    { h: '주각부 시공 시 고려사항', subs: [
      { t: 'Shop Dwg·먹매김',
        box: [ { h: 'Shop Dwg', k: ['기초철근 배근 간섭', 'Bolt 고정방법'] }, { h: '먹매김', k: ['기준먹 → Anchor 위치', 'Transit 활용'] } ],
        to: '공장제작 → 운반 → 현장설치 종합 고려' },
      { t: '설치 정밀도·Template', fig: F.aPrec, pts: ['기둥 간 거리 ±3mm, 중심 ±5mm', 'Template·강재 Frame 용접 고정', '타설 시 이동 방지'] },
      { t: '면처리·위치조정', fig: F.aBend, pts: ['Laitance 제거, 면 거칠게 처리', '휨교정 a/D ≤ 1/6', '오차 큼: 구멍 용접·매립 후 재천공'] },
      { t: '주각 Setting·양생',
        steps: ['Padding: 고름 Mortar·부분·전면 Grouting', 'Grouting 경화 시까지 3일 이상 양생', '충격·진동 금지, 상부작업 중단'] }
    ] }
  ],
  end: '주각부는 상부하중을 기초로 전달하는 중요부재 → 매입방법 선정과 시공단계별 정밀도·양생 관리'
},
// ───────── 1506 철골 수직도 ─────────
{ no: 1506, topic: '철골 수직도', ss: 49,
  q: '철골세우기 공사 시 철골수직도 관리방안 및 수정 시 유의사항을 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 세우기 Process → 세우기 전·중 수직도 관리 → 수정 유의사항 / 수정 금지사항 보충)',
  tip: '세우기 Process + 측정기둥·Spanning·Plumbing 그림 + 수정 Process·허용차·강제수정 금지',
  key: ['기준점·Bench Mark', '측정기둥 선정', 'Spanning', 'Plumbing', 'Wire Rope·Turn Buckle', 'e ≤ H/2500+10mm', '해 뜨기 전 계측', '풍속 10m/s'],
  wwh: ['철골 세우기 수직도 관리', '구조안전·후속공정 정밀도', '계측·수정·기록 순환'],
  flow: ['블록별 세우기', '뒤틀림 계측', '계측값 기입', 'Wire 긴장', '수정 후 계측·본접합'],
  figT: '세우기 수정 (Plumbing·Wire Rope)',
  svg: '<svg viewBox="0 0 480 280">' +
    '<line x1="10" y1="250" x2="470" y2="250" class="ln"/>' +
    '<line x1="120" y1="50" x2="120" y2="250" class="ln"/><line x1="360" y1="50" x2="360" y2="250" class="ln"/>' +
    '<line x1="120" y1="50" x2="360" y2="50" class="ln"/>' +
    '<line x1="360" y1="250" x2="384" y2="50" class="rd dash"/>' +
    '<line x1="120" y1="60" x2="360" y2="240" class="ln2"/><line x1="360" y1="60" x2="120" y2="240" class="ln2"/>' +
    '<circle cx="165" cy="206" r="6" class="rf"/>' +
    '<polygon points="40,250 60,250 50,226" class="bx2"/><rect x="42" y="216" width="16" height="10" class="bx3"/>' +
    '<line x1="58" y1="220" x2="118" y2="220" class="ln2 dash"/>' +
    '<text x="240" y="40" text-anchor="middle" class="s2">와이어로프</text>' +
    '<text x="60" y="192" class="s2">턴버클</text>' +
    '<text x="20" y="272" class="s2">Transit</text>' +
    '<text x="470" y="272" text-anchor="end" class="s2 r">e ≤ H/2500+10mm</text>' +
    '<text x="70" y="246" class="n">①</text><text x="180" y="236" class="n">②</text><text x="392" y="140" class="n">③</text>' +
    '</svg>',
  read: '①Transit·다림추로 기둥 수직도 계측 → ②Wire Rope·Turn Buckle로 당겨 수정 → ③허용차(e) 이내 확인 후 본조립',
  code: '전(기준·장비)·중(측정기둥·Spanning·Plumbing)·후(계측·기록)',
  ov: ['① 철골 세우기 시 수직도 관리는 구조 안전성·품질과 직결 → 세우기 단계별 체계적 관리 필요',
       '② 수정 작업 시 기준 준수, 수시 계측·점검으로 허용오차 이내 관리'],
  tree: { h: '단계별 수직도 관리', cols: [
      { h: '세우기 전', k: ['기준선·기준점 설정', '장비·자재 점검'] },
      { h: '세우기 중', k: ['가조립·Spanning', 'Plumbing 계측'] },
      { h: '세우기 후', k: ['허용차 확인', '보정·기록 관리'] }],
    to: '기준설정 → 계측 → 보정 → 검증 순환체계' },
  blocks: [
    { h: '수직도 관리방안 (세우기 전)', subs: [
      { t: '기준점·Anchor 정밀도', fig: F.aPrec, pts: ['외곽 기준축선·Bench Mark 설정', 'Anchor 간 ±3mm, 기둥중심 ±5mm', 'Padding Level 확인, 무수축 Mortar'] },
      { t: '측정기둥 선정', fig: F.vMeas, pts: ['외주: 네 귀퉁이 기준기둥', '내부: Core 주변 정밀도 요구 기둥', '기준기둥 측정 → 피아노선으로 나머지'] }
    ] },
    { h: '수직도 관리방안 (세우기 중·후)', subs: [
      { t: 'Spanning', fig: F.vSpan, pts: ['피아노선 이용 양측 고정', '특정구간 오차 → 구간 흡수·분산', '중심점부터 전체 간격 조정'] },
      { t: 'Plumbing', fig: F.vPlumb, pts: ['Transit·다림추·레이저로 확인', '기둥 수직도 e ≤ H/700, 15mm 이하'] },
      { t: '블록별 정보 반영',
        steps: ['1블록 조립완료 → 수직 Data', '다음 블록 제작 시 반영', '수직도 관리일지·계측결과 보고'] }
    ] },
    { h: '수정 시 유의사항', subs: [
      { t: '세우기 수정 Process', fig: F.vFix, pts: ['가조립 → 수직도 검사 → 수정 → 본조립', '와이어로프·턴버클로 미세조정', '중앙(Core) → 외곽 순서 수정'] },
      { t: '허용차·계측 시기',
        box: [ { h: '건물 기울기', k: ['e ≤ H/2500+10mm', 'e ≤ 50mm'] }, { h: '보 수평도', k: ['e ≤ L/700+5mm', 'e ≤ 15mm'] }, { h: '계측 시기', k: ['해 뜨기 전 계측', '일사 온도영향 회피'] } ],
        to: '한계허용차 이내, 기준치 초과 시 Wedge·Jacking 보정' },
      { t: '무리한 수정 금지',
        steps: ['유압 Jack 강제수정 → 접합부 파단', '강성 작은 부재: 비탄성 변형 우려', '풍속 10m/s 이상 작업중지', '수정 중 Bracing 2~4방향 전도 방지'] }
    ] }
  ],
  end: '정확한 기준설정 → 실시간 계측 → 기록·보정 → 검증의 순환체계로 사전계획·실측관리·사후보정 표준화'
},
// ───────── 1507 내화페인트 ─────────
{ no: 1507, topic: '내화페인트', ss: 56,
  q: '철골공사의 내화페인트의 특성, 시공 시 유의사항에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 개념도(팽창 Mechanism) → 특성 → 시공 전·중·후 유의사항)',
  tip: '팽창 Mechanism(200~250℃ → 70~80배 발포 단열탄화층) + 특성 + 시공 전·중(하도·중도·상도 두께)·후 관리',
  key: ['발포 단열탄화층', '70~80배 팽창', '하도·중도·상도', '총 도막 0.85mm↑', '중도 0.75~0.8mm', '5~40℃·습도 85%↓', '이슬점+3℃', '1,500㎡당 1회'],
  wwh: ['내화페인트 (팽창성 도료)', '화재 시 열전달 차단·붕괴 방지', '바탕처리·두께·건조 관리'],
  flow: ['화재 발생', '강재 200~250℃', '도막 70~80배 팽창', '단열탄화층 형성', '열전도 차단'],
  figT: '내화페인트 팽창 Mechanism',
  svg: '<svg viewBox="0 0 480 280">' +
    '<rect x="160" y="60" width="160" height="160" rx="20" fill="none" class="ln2 dash"/>' +
    '<rect x="180" y="80" width="120" height="12" class="bx2"/><rect x="234" y="92" width="12" height="96" class="bx2"/><rect x="180" y="188" width="120" height="12" class="bx2"/>' +
    '<line x1="200" y1="270" x2="200" y2="228" class="ar"/><line x1="240" y1="270" x2="240" y2="228" class="ar"/><line x1="280" y1="270" x2="280" y2="228" class="ar"/>' +
    '<text x="150" y="86" text-anchor="end" class="s2">내화페인트 0.85mm↑</text>' +
    '<text x="330" y="110">단열탄화층</text>' +
    '<text x="330" y="135" class="s2 r">(70~80배 팽창)</text>' +
    '<text x="300" y="262" class="s2">화재 열 (200~250℃)</text>' +
    '<text x="150" y="160" text-anchor="end" class="s2">공기접촉 차단</text>' +
    '<text x="160" y="262" class="n">①</text><text x="330" y="172" class="n">②</text><text x="120" y="194" class="n">③</text>' +
    '</svg>',
  read: '①화재 시 강재 온도 200~250℃ 도달 → ②도막 70~80배 발포·단열탄화층 형성 → ③공기접촉·열전달 차단으로 온도상승 지연',
  code: '흡열·공기차단·연소지연·혼합불가 (특성 4)',
  ov: ['① 화재 시 일정온도에 도달하면 도막이 발포하여 단열탄화층을 형성, 열전달을 차단하는 도료',
       '② 도장면이 70~80배 팽창, 열에너지 흡수·흡열로 강재 온도상승 지연 → 붕괴·화재확산 방지'],
  tree: { h: '내화페인트의 특성', cols: [
      { h: '열화학적 효과', k: ['열에너지 흡수', '흡열 → 온도상승 지연'] },
      { h: '공기 차단', k: ['연소반응 지연', '단열탄화층 공기 차단'] },
      { h: '기타', k: ['연소속도 감소', '일반도료 혼합 불가'] }],
    to: '도막 두께·바탕·건조 관리로 내화성능 확보' },
  blocks: [
    { h: '내화페인트의 특성', subs: [
      { t: '온도-단열층 형성', fig: F.pGraph, pts: ['고온 화재 열에너지 흡수·흡열', '→ 강재 온도상승 지연'] },
      { t: '공기차단·혼합 금지',
        box: [ { h: '공기차단', k: ['단열탄화층 형성', '연소반응 지연'] }, { h: '사용 제한', k: ['일반도료 혼합 불가'] } ],
        to: '단열탄화층으로 공기·열 동시 차단' }
    ] },
    { h: '시공 시 유의사항 (시공 전)', subs: [
      { t: '내화기준·부착성 검토',
        box: [ { h: '12층/50m 초과', k: ['기둥·보 3시간', '슬래브 2시간'] }, { h: '12층/50m 이하', k: ['기둥·보 2시간', '슬래브 2시간'] }, { h: '4층/20m 이하', k: ['기둥·보 1시간', '슬래브 1시간'] } ],
        to: '내화기준·부착성 고려하여 제품 선정' },
      { t: '바탕면·온습도 관리', fig: F.pBase, pts: ['녹·스케일·유분 제거, 표면 건조', '기온 5~40℃, 습도 85%↓, 풍속 5m/s', '우천 시 비닐 보양 → 결로 방지'] }
    ] },
    { h: '시공 중·후 유의사항', subs: [
      { t: '하도·중도·상도 두께', fig: F.pLayer, pts: ['프라이머 건조 0.05mm↑, 24hr 이상 건조', '중도 2회 이상 분할, Spray 30~60°', '상도: 중도 후 3일(하절기)·7일(동절기)'] },
      { t: '시공 후 검사',
        steps: ['충분한 건조·보양 (온·습도 관리)', '두께·비중·부착강도 시험', '각 층·바닥면적 1,500㎡마다 1회', '수분 침투 하자(기포·균열) 확인'] }
    ] }
  ],
  end: '해당 건축물의 내화기준을 확인하고, 품질기준에 따른 시공과 품질검사로 내화성 확보'
},
// ───────── 1508 타워크레인 ─────────
{ no: 1508, topic: '타워크레인', ss: 5,
  q: 'Tower Crane의 주요 구성요소와 재해유형, 재해원인 및 안전대책에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 구성요소 그림 → 설치·해체/운용 시 재해유형·원인 → Process별 안전대책)',
  tip: '구성요소 그림(Jib·Mast·Telescoping Cage·기초) + 설치·해체/운용 재해유형·원인 + Process별 대책 그림 보강',
  key: ['Jib·Counter Jib', 'Mast·Telescoping Cage', '전도·붕괴·낙하·협착·감전', '순간풍속 10·15m/s', '와이어로프 10%·7% 폐기', '양중 3·3·3', '모멘트 평형', '기초 강도'],
  wwh: ['타워크레인 중대재해', '전도·붕괴·낙하 예방', 'Process별 안전관리'],
  flow: ['자재반입·검사', '기초·설치', 'Telescoping 인상', '운용·양중', '해체'],
  figT: '타워크레인 주요 구성요소',
  svg: '<svg viewBox="0 0 480 280">' +
    '<rect x="170" y="240" width="100" height="30" class="conc"/>' +
    '<rect x="205" y="60" width="30" height="180" class="bx"/>' +
    '<rect x="198" y="110" width="44" height="40" fill="none" class="rd dash"/>' +
    '<rect x="238" y="66" width="22" height="20" class="bx3"/>' +
    '<line x1="60" y1="60" x2="450" y2="60" class="ln"/>' +
    '<line x1="220" y1="20" x2="220" y2="60" class="ln"/><line x1="220" y1="20" x2="450" y2="60" class="ln2"/><line x1="220" y1="20" x2="60" y2="60" class="ln2"/>' +
    '<rect x="60" y="62" width="30" height="30" class="bx3"/>' +
    '<line x1="420" y1="60" x2="420" y2="150" class="ln2"/><circle cx="420" cy="156" r="6" class="rf"/>' +
    '<text x="330" y="84">Jib</text>' +
    '<text x="95" y="86" class="s2">Counter Jib</text>' +
    '<text x="432" y="162" class="s2">Hook</text>' +
    '<text x="195" y="200" text-anchor="end" class="s2">Mast</text>' +
    '<text x="250" y="135" class="s2">Telescoping Cage</text>' +
    '<text x="265" y="82" class="s2">운전실</text>' +
    '<text x="280" y="262" class="s2">기초</text>' +
    '<text x="440" y="40" class="n">①</text><text x="250" y="174" class="n">②</text><text x="146" y="262" class="n">③</text>' +
    '</svg>',
  read: '①Jib 인양하중과 Counter Jib 균형추의 모멘트 평형 → ②Telescoping Cage로 Mast 인상 → ③기초가 전도모멘트 지지',
  code: '전·붕·낙·협·감 (재해유형 5)',
  ov: ['① Mast 위에 Jib를 얹어 중량물을 고소로 인양·운반하는 초고층 공사의 핵심 양중장비',
       '② 전도·붕괴·낙하 등 중대재해 직결 → 모멘트 평형 이해, 설치·운용·해체 전 과정 관리'],
  tree: { h: '재해유형', cols: [
      { h: '설치·해체 시', k: ['붕괴: 볼트 풀림', '전도: 기초 강도부족', '낙하: 마스트 인양'] },
      { h: '운용 시', k: ['전도: 강풍·과하중', '낙하: 와이어 단선', '충돌: 신호 오류'] },
      { h: '기타', k: ['감전: 접지 불량', '협착: 수칙 미준수'] }],
    to: '설치·운용·해체 Process별 안전대책 수립' },
  blocks: [
    { h: '주요 구성요소', subs: [
      { t: '상부 구조 (선회부)',
        box: [ { h: 'Jib', k: ['Trolley·Hook', '인양하중 지지'] }, { h: 'Counter Jib', k: ['균형추(Weight)', '모멘트 평형'] }, { h: '운전실', k: ['선회장치', '과부하 방지장치'] } ],
        to: 'Jib·Counter Jib 모멘트 평형이 안전 핵심' },
      { t: '하부 구조 (지지부)',
        box: [ { h: 'Mast', k: ['수직 지지', '벽체 지지(Wall Tie)'] }, { h: 'Telescoping Cage', k: ['유압 Jack', 'Mast 인상'] }, { h: '기초', k: ['Anchor·기초 블록', '전도모멘트 지지'] } ],
        to: '기초 지지력·Mast 고정이 전도 방지 핵심' }
    ] },
    { h: '재해유형·재해원인', subs: [
      { t: '설치·해체 시', fig: F.tInst, pts: ['붕괴: 마스트·지브 연결볼트 불량·누락', '전도: 기초 강도부족, 중심 불균형', '낙하: 마스트 인양 중 추락, 해체순서 오류'] },
      { t: '운용 시',
        box: [ { h: '붕괴·전도', k: ['부재 부식·균열', '과하중 인양·강풍'] }, { h: '낙하', k: ['와이어로프 마모·단선', 'Hook·샤클 체결 불량'] }, { h: '충돌·감전', k: ['신호수 부재·사각지대', '접지 불량'] } ],
        to: '과하중·강풍·체결불량이 운용 중 주원인' }
    ] },
    { h: 'Process별 안전대책', subs: [
      { t: '조립 전 자재반입',
        steps: ['반입 전 서류검사 (구조 안전성)', '용접부 비파괴·육안검사', '연식기준에 따른 추가검사'] },
      { t: '설치·인상 시',
        box: [ { h: '설치 시', k: ['기초 강도 확인', '작업구간 출입금지'] }, { h: '인상 시', k: ['인상 중 선회 금지', 'Jib 평형 유지'] } ],
        to: 'Main·Counter Jib 평형 유지가 핵심' },
      { t: '운용 시 준수사항', fig: F.tWind, pts: ['전력공급 별도관리, 전담 신호수 배치', '순간풍속 15m/s 초과 운전 중지', '와이어 소선 10% 절단·지름 7% 감소 폐기'] },
      { t: '양중작업 3·3·3', fig: F.t333, pts: ['양중 전 3가지 확인', '신호수 3m 이격', '30cm 인양 후 이상 유무 확인'] }
    ] }
  ],
  end: 'Telescoping 중 추락·모멘트 불균형 전도·와이어로프 파단 낙하 예방 → 하중 준수·정기점검·매뉴얼 기반 작업관리'
},
// ───────── 1509 현장용접 검사방법 ─────────
{ no: 1509, topic: '현장용접 검사', ss: 51,
  q: '철골공사 현장용접 검사방법에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 용접결함 유형 그림 → 결함 원인 3분류 → 용접 전·중·후 검사방법 → 결론 / 첨삭 지적 반영: 트임새·구속·모아대기·자세, WPS·WPQ)',
  tip: '대제목 = 용접 전·중·후 검사 순서, 결함유형 단면 그림 1개 + 트·구·모·자(용접 전) 꼭 쓰기',
  key: ['트임새(개선) 모양', '구속법·모아대기법', '용접자세 1G~4G', 'WPS·WPQ', '운봉각도 10~20°', '대칭법·후퇴법·비석법', 'Macro Test', 'RT·UT·MT·PT'],
  wwh: ['용접 전·중·후 단계별 품질검사', '결함 → 내력 저하·응력집중 방지', '트임새·용접봉·외관·비파괴 검사'],
  flow: ['트임새·구속 검사', '용접자세·WPQ 확인', '용접봉·운봉·전류', '외관·절단검사', '비파괴시험 (RT·UT)'],
  figT: '용접결함의 유형 (형상·표면·내부)',
  svg: '<svg viewBox="0 0 480 280">' +
    '<rect x="30" y="170" width="420" height="26" class="bx2"/>' +
    '<rect x="110" y="50" width="14" height="120" class="bx2"/>' +
    '<path d="M110,150 Q96,160 84,170 L110,170 Z" class="rf"/>' +
    '<polygon points="124,170 124,154 140,170" class="rf"/>' +
    '<polygon points="140,170 148,170 144,177" class="bx"/>' +
    '<line x1="96" y1="180" x2="140" y2="180" class="rd dash"/><line x1="100" y1="186" x2="136" y2="186" class="rd dash"/>' +
    '<polygon points="300,170 340,170 324,196 316,196" class="rf"/>' +
    '<polyline points="318,172 322,180 317,188" fill="none" class="ln"/>' +
    '<circle cx="332" cy="173" r="3" class="bx"/><circle cx="327" cy="186" r="3" class="bx"/>' +
    '<rect x="309" y="180" width="6" height="4" class="bx3"/>' +
    '<line x1="80" y1="146" x2="92" y2="164" class="ln2"/>' +
    '<line x1="160" y1="136" x2="145" y2="170" class="ln2"/>' +
    '<line x1="110" y1="216" x2="115" y2="188" class="ln2"/>' +
    '<line x1="345" y1="136" x2="321" y2="176" class="ln2"/>' +
    '<line x1="398" y1="152" x2="336" y2="172" class="ln2"/>' +
    '<line x1="365" y1="228" x2="329" y2="189" class="ln2"/>' +
    '<line x1="290" y1="228" x2="311" y2="185" class="ln2"/>' +
    '<text x="20" y="140">Over Lap</text>' +
    '<text x="150" y="130">Under Cut</text>' +
    '<text x="60" y="232">Lamellar Tearing</text>' +
    '<text x="340" y="130">Crack</text>' +
    '<text x="402" y="157">Pit</text>' +
    '<text x="360" y="244">Blow hole</text>' +
    '<text x="226" y="244">Slag 혼입</text>' +
    '<text x="134" y="100" class="n">①</text><text x="292" y="150" class="n">②</text><text x="420" y="214" class="n">③</text>' +
    '</svg>',
  read: '①형상결함: Over Lap·Under Cut·Lamellar Tearing → ②표면결함: Crack·Pit → ③내부결함: Blow hole·Slag 혼입',
  code: '전 트·구·모·자 / 중 봉·운·순·전 / 후 외·절·비',
  ov: ['① 철골 용접부 결함은 구조체 내력을 저하시키고 응력집중으로 강도를 상실시키는 원인',
       '② 용접 전·중·후 검사방법을 기준대로 실시하여 철저한 품질관리 필요'],
  tree: { h: '용접결함 원인', cols: [
      { h: '재료관리', k: ['소재 표면불량', '용접봉 건조불량', '용접봉 규격 부적합'] },
      { h: '작업기술', k: ['전류·전압 부적정', '용접속도 과속·저속', '운봉방법 부적절'] },
      { h: '시공환경', k: ['저온·강풍·우천', '모재 구속 과다', '차폐 불량'] }],
    to: '재료관리 불량·용접기술 미숙·시공환경 관리 미흡으로 발생' },
  blocks: [
    { h: '용접 전 검사', subs: [
      { t: '트임새 모양 검사', fig: F.qGroove, pts: ['용접부위·용도별 개선부 형상 준수', '개선각도·개선깊이·루트간격 확인'] },
      { t: '구속법·모아대기법', fig: F.qJig, pts: ['용접변형 억제용 Jig·Clamp 고정상태', '모재 정렬·단차 확인'] },
      { t: '상황별 용접자세', fig: F.qPos, pts: ['1G 아래·2G 수평·3G 수직·4G 위보기', '자세별 검토 및 계획 수립', 'WPS 적합·WPQ 기량 Test 확인'] }
    ] },
    { h: '용접 중 검사', subs: [
      { t: '용접봉 검사',
        box: [ { h: '규격·종류', k: ['E43·E50·저수소계', '보관상태 (밀폐)'] }, { h: '건조·외관', k: ['피복 박리·균열', '유효기간 경과 여부'] } ],
        to: '용접봉 규격·건조상태 확인으로 결함 예방' },
      { t: '운봉자세·방법', fig: F.qRod, pts: ['운봉각도 10~20°', '운봉속도 일정 유지'] },
      { t: '용접순서', fig: F.wSeq, pts: ['변형 방지 위한 순서계획 검토', '대칭법·후퇴법·비석법'] },
      { t: '전류·극성 확인',
        steps: ['용접봉 직경에 맞는 전류범위 설정', 'DC(+,-)·AC 적정성, 접지상태', 'Arc 안정성·계측기 정상 여부'] }
    ] },
    { h: '용접 후 검사', subs: [
      { t: '외관검사', fig: F.qVis, pts: ['비드 형상·표면결함·Slag 부착', '용접선·Spatter 상태'] },
      { t: '절단검사 (Macro)',
        box: [ { h: 'Macro Test', k: ['용입·융합상태', '비드 단면 형상'] }, { h: '내부결함', k: ['절단면 확인', '파괴검사'] } ],
        to: '시험편 절단으로 용입·내부결함 확인' },
      { t: '비파괴시험 (NDT)', fig: F.qNDT, pts: ['RT 방사선·UT 초음파: 내부결함', 'MT 자분·PT 침투: 표면결함'] }
    ] }
  ],
  end: '용접 전·중·후 단계별 검사내용·방법 준수 → 결함 조기 발견·보완으로 용접품질 확보'
}
] };
})();
