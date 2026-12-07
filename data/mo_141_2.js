window.MO = window.MO || {};
// 141회 모의고사 2주차 — 출제 문구 맞춤 최적 답안 (형식: data/SCHEMA_WR.md 맨 아래 "모의고사 최적 답안")
// 근거: data/ss_01.js No.7·9·10, ss_02.js No.11·13·14, dw_a.js No.17, wr_proto.js s.14 /
// 손답안: 2.토공사 (이이섭.첨삭지도 보완)어스앵커 유의사항,시공검토사항.pdf · (이이섭)SPS UP-UP 공법 시공순서와 시공 유의사항(140회 대비).pdf · (박동수) 흙막이 붕괴원인 및 방지대책.pdf
// 전문반 141회 2주차 답안(kt\a·kt\b) — 문항별 참고 쪽은 각 item 위 주석
(function () {
  var F = {};
  // ---------- 지반조사 ----------
  F.depth = '<svg viewBox="0 0 300 150">' +
    '<line x1="10" y1="28" x2="290" y2="28" class="ln"/>' +
    '<rect x="10" y="95" width="280" height="50" class="conc"/>' +
    '<line x1="70" y1="28" x2="70" y2="130" class="ln2"/>' +
    '<line x1="70" y1="95" x2="70" y2="130" class="rd"/>' +
    '<text x="20" y="20" class="s2">GL</text>' +
    '<text x="150" y="88" class="s2">기반암 상단</text>' +
    '<text x="84" y="122" class="s2 r">3m 이상 관입</text>' +
    '<text x="100" y="56" class="s2">전석·연암 오판 방지</text>' +
    '</svg>';
  F.spt = '<svg viewBox="0 0 300 150">' +
    '<line x1="10" y1="70" x2="290" y2="70" class="ln"/>' +
    '<rect x="60" y="14" width="30" height="20" class="bx3"/>' +
    '<line x1="75" y1="34" x2="75" y2="140" class="ln2"/>' +
    '<line x1="100" y1="36" x2="100" y2="64" class="ar"/>' +
    '<text x="96" y="27" class="s2 r">63.5kg</text>' +
    '<text x="108" y="56" class="s2">낙하고 76cm</text>' +
    '<text x="88" y="134" class="s2 r">30cm 관입 타격수 = N치</text>' +
    '<text x="180" y="96" class="s2">1~1.5m 간격</text>' +
    '</svg>';
  F.casing = '<svg viewBox="0 0 300 150">' +
    '<rect x="10" y="30" width="280" height="50" class="soil"/>' +
    '<rect x="120" y="22" width="6" height="70" class="conc"/><rect x="150" y="22" width="6" height="70" class="conc"/>' +
    '<line x1="138" y1="30" x2="138" y2="140" class="ln2 dash"/>' +
    '<text x="20" y="60" class="s2">연약층</text>' +
    '<text x="168" y="60" class="s2">Casing</text>' +
    '<text x="20" y="118" class="s2 bl">안정액</text>' +
    '<text x="160" y="124" class="s2 r">공저 Slime 제거</text>' +
    '</svg>';
  F.gwl = '<svg viewBox="0 0 300 150">' +
    '<line x1="10" y1="40" x2="290" y2="40" class="ln"/>' +
    '<rect x="60" y="40" width="20" height="100" class="bx"/>' +
    '<line x1="60" y1="82" x2="80" y2="82" class="bl"/><line x1="80" y1="82" x2="290" y2="82" class="bl dash"/>' +
    '<text x="20" y="30" class="s2">시추공</text>' +
    '<text x="92" y="74" class="s2 bl">▽ 공내 수위</text>' +
    '<text x="100" y="112" class="s2">굴진 완료 후 안정 수위</text>' +
    '<text x="100" y="136" class="s2 r">피압수 여부 기록</text>' +
    '</svg>';
  F.column = '<svg viewBox="0 0 300 150">' +
    '<rect x="30" y="20" width="50" height="25" class="soil"/><rect x="30" y="45" width="50" height="35" class="bx2"/>' +
    '<rect x="30" y="80" width="50" height="30" class="bx3"/><rect x="30" y="110" width="50" height="30" class="conc"/>' +
    '<text x="88" y="37" class="s2">매립층</text><text x="88" y="67" class="s2">풍화토</text>' +
    '<text x="88" y="99" class="s2">풍화암</text><text x="88" y="130" class="s2">연암</text>' +
    '<line x1="170" y1="20" x2="290" y2="20" class="ln"/><line x1="170" y1="20" x2="170" y2="140" class="ln"/>' +
    '<polyline points="176,34 196,64 224,96 284,128" fill="none" class="rd"/>' +
    '<text x="240" y="44" class="s2 r">N치</text>' +
    '</svg>';
  F.ngraph = '<svg viewBox="0 0 300 150">' +
    '<line x1="40" y1="20" x2="280" y2="20" class="ln"/><line x1="40" y1="20" x2="40" y2="140" class="ln"/>' +
    '<polyline points="50,35 80,60 120,90 260,125" fill="none" class="rd"/>' +
    '<line x1="40" y1="110" x2="280" y2="110" class="bl dash"/>' +
    '<text x="230" y="14" class="s2">N치</text>' +
    '<text x="8" y="80" class="s2">심도</text>' +
    '<text x="150" y="60" class="s2">N치 증가 → 지지력</text>' +
    '<text x="60" y="128" class="s2 bl">지지층 판단</text>' +
    '<text x="200" y="146" class="s2 r">말뚝 길이 결정</text>' +
    '</svg>';
  F.form = '<svg viewBox="0 0 300 150">' +
    '<rect x="10" y="10" width="280" height="130" class="bx"/>' +
    '<line x1="10" y1="34" x2="290" y2="34" class="ln"/>' +
    '<line x1="60" y1="10" x2="60" y2="140" class="ln"/><line x1="110" y1="10" x2="110" y2="140" class="ln"/><line x1="200" y1="10" x2="200" y2="140" class="ln"/>' +
    '<rect x="62" y="36" width="46" height="40" class="soil"/><rect x="62" y="76" width="46" height="62" class="conc"/>' +
    '<polyline points="210,50 230,80 270,120" fill="none" class="rd"/>' +
    '<text x="35" y="27" text-anchor="middle" class="s2">심도</text>' +
    '<text x="85" y="27" text-anchor="middle" class="s2">주상</text>' +
    '<text x="155" y="27" text-anchor="middle" class="s2">토질명·색조</text>' +
    '<text x="245" y="27" text-anchor="middle" class="s2">N치·RQD</text>' +
    '<text x="155" y="60" text-anchor="middle" class="s2">풍화토</text>' +
    '<text x="155" y="112" text-anchor="middle" class="s2">연암</text>' +
    '</svg>';
  // ---------- 흙막이 (wr_proto s.14 기반) ----------
  F.survey = '<svg viewBox="0 0 300 150">' +
    '<line x1="10" y1="62" x2="290" y2="62" class="ln"/>' +
    '<line x1="45" y1="62" x2="45" y2="138" class="ln2 dash"/><text x="53" y="134" class="s2">Boring</text>' +
    '<text x="53" y="88" class="s2 bl">▽ 지하수위</text>' +
    '<rect x="128" y="40" width="7" height="104" class="conc"/><text x="140" y="36" class="s2">흙막이</text>' +
    '<rect x="200" y="22" width="62" height="40" class="bx"/><text x="231" y="47" text-anchor="middle" class="s2">인접건물</text>' +
    '<path d="M196,68 Q231,98 266,68" class="rd dash"/><text x="231" y="114" text-anchor="middle" class="s2 r">침하·균열</text>' +
    '<text x="45" y="20" text-anchor="middle" class="s2">부지 내</text>' +
    '</svg>';
  F.force = '<svg viewBox="0 0 300 150">' +
    '<line x1="20" y1="22" x2="146" y2="22" class="ln"/><rect x="146" y="14" width="7" height="122" class="conc"/>' +
    '<line x1="153" y1="104" x2="290" y2="104" class="ln"/>' +
    '<path d="M146,22 L92,104 L146,104" class="rd"/>' +
    '<line x1="104" y1="84" x2="142" y2="84" class="ar"/><line x1="122" y1="58" x2="142" y2="58" class="ar"/>' +
    '<text x="62" y="76" class="r">PA</text>' +
    '<line x1="153" y1="40" x2="290" y2="40" class="ln2"/><text x="220" y="32" text-anchor="middle" class="s2">R (Strut)</text>' +
    '<path d="M153,104 L153,136 L186,136" class="bl"/><text x="192" y="132" class="bl">PP</text>' +
    '<text x="20" y="132" class="s2 r">근입장 확보</text>' +
    '</svg>';
  F.perm = '<svg viewBox="0 0 300 150">' +
    '<line x1="20" y1="36" x2="282" y2="36" class="ar"/><text x="20" y="24" class="s2">투수계수 k 작음</text><text x="282" y="24" text-anchor="end" class="s2">k 큼</text>' +
    '<text x="58" y="66" text-anchor="middle" class="s2">점토</text><text x="150" y="66" text-anchor="middle" class="s2">실트·모래</text><text x="244" y="66" text-anchor="middle" class="s2">자갈</text>' +
    '<rect x="22" y="88" width="72" height="34" class="bx"/><text x="58" y="110" text-anchor="middle" class="b">JSP</text>' +
    '<rect x="114" y="88" width="72" height="34" class="bx"/><text x="150" y="110" text-anchor="middle" class="b">SGR</text>' +
    '<rect x="208" y="88" width="72" height="34" class="bx"/><text x="244" y="110" text-anchor="middle" class="b">LW</text>' +
    '</svg>';
  F.wale = '<svg viewBox="0 0 300 150">' +
    '<rect x="14" y="22" width="272" height="9" class="conc"/><text x="286" y="16" text-anchor="end" class="s2">흙막이벽</text>' +
    '<line x1="14" y1="44" x2="286" y2="44" class="ln2"/>' +
    '<rect x="86" y="32" width="10" height="12" class="bx2"/><rect x="196" y="32" width="10" height="12" class="bx2"/>' +
    '<line x1="91" y1="44" x2="91" y2="142" class="ln2"/><line x1="201" y1="44" x2="201" y2="142" class="ln2"/>' +
    '<rect x="83" y="92" width="16" height="14" class="bx3"/><rect x="193" y="92" width="16" height="14" class="bx3"/>' +
    '<text x="104" y="64" class="s2">띠장 + Stiffener</text>' +
    '<text x="290" y="124" text-anchor="end" class="s2 r">Jack 선행하중</text>' +
    '<text x="100" y="138" class="s2">Strut</text>' +
    '</svg>';
  F.monitor = '<svg viewBox="0 0 300 150">' +
    '<line x1="10" y1="44" x2="290" y2="44" class="ln"/><rect x="150" y="44" width="7" height="100" class="conc"/>' +
    '<rect x="22" y="14" width="40" height="30" class="bx"/><text x="68" y="26" class="s2">건물경사계</text>' +
    '<line x1="110" y1="44" x2="110" y2="140" class="ln2 dash"/><text x="104" y="96" text-anchor="end" class="s2">지중경사계</text>' +
    '<line x1="130" y1="44" x2="130" y2="140" class="ln2 dash"/><text x="104" y="130" text-anchor="end" class="s2 bl">지하수위계</text>' +
    '<line x1="157" y1="70" x2="290" y2="70" class="ln2"/><rect x="214" y="64" width="12" height="12" class="bx3"/><text x="232" y="92" class="s2 r">하중계</text>' +
    '<text x="200" y="60" class="s2">변형률계</text>' +
    '</svg>';
  F.boil = '<svg viewBox="0 0 300 150">' +
    '<line x1="10" y1="30" x2="110" y2="30" class="ln"/>' +
    '<rect x="110" y="20" width="8" height="110" class="conc"/>' +
    '<line x1="118" y1="90" x2="290" y2="90" class="ln"/>' +
    '<line x1="10" y1="45" x2="110" y2="45" class="bl dash"/>' +
    '<path d="M70,60 Q114,170 160,94" class="bl"/>' +
    '<line x1="180" y1="125" x2="180" y2="96" class="ar"/><line x1="205" y1="125" x2="205" y2="96" class="ar"/>' +
    '<text x="14" y="24" class="s2 bl">▽ 수위차</text>' +
    '<text x="170" y="80" class="s2 r">Boiling·Heaving</text>' +
    '<text x="225" y="120" class="s2">상향 침투압</text>' +
    '<text x="125" y="146" class="s2">근입장 부족</text>' +
    '</svg>';
  F.topple = '<svg viewBox="0 0 300 150">' +
    '<line x1="10" y1="30" x2="130" y2="30" class="ln"/>' +
    '<rect x="130" y="20" width="8" height="110" class="conc"/>' +
    '<line x1="134" y1="20" x2="170" y2="128" class="rd dash"/>' +
    '<line x1="138" y1="95" x2="290" y2="95" class="ln"/>' +
    '<line x1="60" y1="62" x2="124" y2="62" class="ar"/>' +
    '<text x="20" y="54" class="s2 r">토압 PA</text>' +
    '<text x="184" y="62" class="s2">전도·휨 파괴</text>' +
    '<text x="150" y="146" class="s2">근입장 부족</text>' +
    '</svg>';
  F.buckle = '<svg viewBox="0 0 300 150">' +
    '<rect x="20" y="20" width="10" height="110" class="conc"/><rect x="270" y="20" width="10" height="110" class="conc"/>' +
    '<line x1="30" y1="60" x2="270" y2="60" class="ln2 dash"/>' +
    '<path d="M30,60 Q150,28 270,60" class="rd"/>' +
    '<text x="140" y="26" class="s2 r">좌굴</text>' +
    '<text x="60" y="92" class="s2">축력 과대·편심</text>' +
    '<text x="60" y="116" class="s2">띠장 Stiffener 미설치</text>' +
    '</svg>';
  F.piping = '<svg viewBox="0 0 300 150">' +
    '<line x1="10" y1="40" x2="150" y2="40" class="ln"/>' +
    '<path d="M60,40 Q90,62 120,40" class="rd dash"/>' +
    '<line x1="10" y1="60" x2="150" y2="60" class="bl dash"/>' +
    '<rect x="150" y="30" width="8" height="110" class="conc"/>' +
    '<line x1="158" y1="110" x2="290" y2="110" class="ln"/>' +
    '<line x1="130" y1="92" x2="178" y2="98" class="ar"/>' +
    '<text x="56" y="30" class="s2 r">배면 침하</text>' +
    '<text x="14" y="78" class="s2 bl">▽ 수위</text>' +
    '<text x="172" y="84" class="s2">이음부 누수</text>' +
    '<text x="168" y="134" class="s2 r">토사 유출(Piping)</text>' +
    '</svg>';
  // ---------- Earth Anchor ----------
  F.ancSite = '<svg viewBox="0 0 300 150">' +
    '<line x1="10" y1="30" x2="290" y2="30" class="ln"/>' +
    '<rect x="40" y="20" width="8" height="120" class="conc"/>' +
    '<line x1="48" y1="55" x2="200" y2="105" class="ln2"/>' +
    '<rect x="210" y="14" width="70" height="16" class="bx"/><rect x="220" y="30" width="50" height="28" class="bx2"/>' +
    '<circle cx="150" cy="60" r="8" class="rf"/>' +
    '<text x="162" y="56" class="s2">매설물</text>' +
    '<text x="215" y="78" class="s2">인접 기초</text>' +
    '<text x="60" y="130" class="s2 r">각도 조정 10~45°</text>' +
    '<text x="150" y="146" class="s2">인접대지 승낙</text>' +
    '</svg>';
  F.ancDrill = '<svg viewBox="0 0 300 150">' +
    '<rect x="40" y="15" width="8" height="125" class="conc"/>' +
    '<line x1="48" y1="45" x2="150" y2="45" class="ln2 dash"/>' +
    '<line x1="48" y1="45" x2="270" y2="125" class="ln2"/>' +
    '<line x1="48" y1="45" x2="270" y2="140" class="rd dash"/>' +
    '<text x="52" y="12" class="s2">흙막이벽</text>' +
    '<text x="160" y="62" class="s2 r">10~45° (±2.5°)</text>' +
    '<text x="58" y="148" class="s2">위치편차 100mm 이내</text>' +
    '<text x="168" y="30" class="s2">휨 3m당 20mm↓</text>' +
    '</svg>';
  F.ancCasing = '<svg viewBox="0 0 300 150">' +
    '<rect x="30" y="10" width="8" height="130" class="conc"/>' +
    '<line x1="38" y1="40" x2="280" y2="120" class="ln2"/><line x1="38" y1="56" x2="280" y2="136" class="ln2"/>' +
    '<line x1="38" y1="48" x2="170" y2="92" class="rd"/>' +
    '<text x="70" y="30" class="s2 r">Casing 설치</text>' +
    '<text x="190" y="70" class="s2">연약지반</text>' +
    '<text x="60" y="140" class="s2 bl">지하수 과다 → 안정액</text>' +
    '</svg>';
  F.ancLen = '<svg viewBox="0 0 300 150">' +
    '<rect x="20" y="20" width="8" height="120" class="conc"/>' +
    '<line x1="28" y1="50" x2="150" y2="90" class="ln2"/>' +
    '<rect x="150" y="84" width="110" height="14" transform="rotate(18 150 91)" class="conc"/>' +
    '<text x="34" y="16" class="s2">두부</text>' +
    '<text x="40" y="100" class="s2 bl">자유장 4.0m↑</text>' +
    '<text x="170" y="80" class="s2 r">정착장 3~10m</text>' +
    '<text x="150" y="146" class="s2">여유 천공 0.3~0.5m</text>' +
    '</svg>';
  F.ancGrout = '<svg viewBox="0 0 300 150">' +
    '<line x1="20" y1="40" x2="280" y2="110" class="ln2"/><line x1="20" y1="56" x2="280" y2="126" class="ln2"/>' +
    '<line x1="60" y1="60" x2="250" y2="111" class="bl"/>' +
    '<rect x="180" y="84" width="16" height="16" class="bx3"/>' +
    '<line x1="120" y1="44" x2="64" y2="28" class="ar"/>' +
    '<text x="70" y="20" class="s2">Slime 배출</text>' +
    '<text x="204" y="78" class="s2">Packer</text>' +
    '<text x="20" y="140" class="s2 r">주입압 0.5~1.0 N/mm²</text>' +
    '</svg>';
  F.ancTest = '<svg viewBox="0 0 300 150">' +
    '<line x1="40" y1="130" x2="280" y2="130" class="ln"/><line x1="40" y1="130" x2="40" y2="15" class="ln"/>' +
    '<polyline points="40,130 120,90 200,50 240,40" fill="none" class="rd"/>' +
    '<polyline points="240,40 200,70 160,92" fill="none" class="bl dash"/>' +
    '<line x1="40" y1="50" x2="200" y2="50" class="ln2 dash"/>' +
    '<text x="46" y="18" class="s2">하중 P</text>' +
    '<text x="46" y="44" class="s2 r">설계하중</text>' +
    '<text x="210" y="100" class="s2 bl">제하·Lock-off</text>' +
    '<text x="200" y="146" class="s2">변위 δ</text>' +
    '</svg>';
  // ---------- Top Down ----------
  F.tdWall = '<svg viewBox="0 0 300 150">' +
    '<line x1="10" y1="30" x2="290" y2="30" class="ln"/>' +
    '<rect x="30" y="30" width="14" height="110" class="conc"/><rect x="256" y="30" width="14" height="110" class="conc"/>' +
    '<line x1="110" y1="30" x2="110" y2="120" class="ln2"/><line x1="190" y1="30" x2="190" y2="120" class="ln2"/>' +
    '<rect x="100" y="120" width="20" height="20" class="conc"/><rect x="180" y="120" width="20" height="20" class="conc"/>' +
    '<text x="10" y="22" class="s2">Slurry Wall</text>' +
    '<text x="124" y="22" class="s2">철골기둥</text>' +
    '<text x="116" y="80" class="s2 r">수직도 관리</text>' +
    '<text x="124" y="136" class="s2">PRD 기초</text>' +
    '</svg>';
  F.tdSlab = '<svg viewBox="0 0 300 150">' +
    '<rect x="20" y="30" width="14" height="110" class="conc"/><rect x="266" y="30" width="14" height="110" class="conc"/>' +
    '<rect x="34" y="30" width="150" height="10" class="conc"/><rect x="214" y="30" width="52" height="10" class="conc"/>' +
    '<line x1="150" y1="40" x2="150" y2="140" class="ln2"/>' +
    '<line x1="34" y1="92" x2="266" y2="92" class="ln dash"/>' +
    '<text x="40" y="24" class="s2">1F Slab = 작업장</text>' +
    '<text x="186" y="24" class="s2">개구부</text>' +
    '<text x="40" y="80" class="s2 r">Slab = 버팀대</text>' +
    '<text x="164" y="120" class="s2">굴착 ↓</text>' +
    '</svg>';
  F.tdCol = '<svg viewBox="0 0 300 150">' +
    '<line x1="10" y1="30" x2="290" y2="30" class="ln"/>' +
    '<line x1="100" y1="20" x2="100" y2="128" class="ln2 dash"/>' +
    '<line x1="100" y1="20" x2="112" y2="126" class="ln2"/>' +
    '<rect x="90" y="126" width="34" height="18" class="conc"/>' +
    '<text x="20" y="22" class="s2">철골기둥</text>' +
    '<text x="130" y="70" class="s2 r">수직도 1/300 이하</text>' +
    '<text x="130" y="100" class="s2">Koden Test 검증</text>' +
    '<text x="130" y="140" class="s2">PRD 기초</text>' +
    '</svg>';
  F.tdJoint = '<svg viewBox="0 0 300 150">' +
    '<rect x="20" y="20" width="150" height="40" class="conc"/>' +
    '<rect x="20" y="60" width="150" height="12" class="bx3"/>' +
    '<rect x="20" y="72" width="150" height="58" class="conc"/>' +
    '<text x="180" y="44" class="s2">상부 콘크리트</text>' +
    '<text x="180" y="70" class="s2 r">틈 20~30mm 충전</text>' +
    '<text x="180" y="104" class="s2">하부 역타 콘크리트</text>' +
    '<text x="20" y="146" class="s2 bl">무수축 Mortar·Grout</text>' +
    '</svg>';
  F.tdAir = '<svg viewBox="0 0 300 150">' +
    '<rect x="20" y="20" width="180" height="10" class="conc"/><rect x="240" y="20" width="40" height="10" class="conc"/>' +
    '<rect x="20" y="90" width="260" height="10" class="conc"/>' +
    '<line x1="220" y1="80" x2="220" y2="8" class="ar"/>' +
    '<line x1="40" y1="62" x2="200" y2="62" class="ln2 dash"/>' +
    '<text x="30" y="52" class="s2">강제 송·배기 Duct</text>' +
    '<text x="228" y="56" class="s2">개구부</text>' +
    '<text x="24" y="126" class="s2 r">조도 75 lx 이상</text>' +
    '<text x="150" y="126" class="s2">O2·CO·H2S 측정</text>' +
    '</svg>';
  F.tdDisp = '<svg viewBox="0 0 300 150">' +
    '<line x1="40" y1="20" x2="280" y2="20" class="ln"/><line x1="40" y1="20" x2="40" y2="140" class="ln"/>' +
    '<path d="M40,30 Q160,80 60,135" fill="none" class="rd"/>' +
    '<path d="M40,30 Q90,80 48,135" fill="none" class="bl"/>' +
    '<text x="200" y="14" class="s2">변위 δ</text>' +
    '<text x="4" y="80" class="s2">깊이</text>' +
    '<text x="140" y="80" class="s2 r">순타(Strut)</text>' +
    '<text x="100" y="140" class="s2 bl">Top Down</text>' +
    '</svg>';
  F.tdTime = '<svg viewBox="0 0 300 150">' +
    '<rect x="76" y="32" width="80" height="18" class="bx2"/><rect x="156" y="32" width="120" height="18" class="bx"/>' +
    '<rect x="76" y="82" width="80" height="18" class="bx2"/><rect x="76" y="104" width="120" height="18" class="bx"/>' +
    '<line x1="276" y1="113" x2="206" y2="113" class="ar"/>' +
    '<text x="10" y="46" class="s2">순타</text>' +
    '<text x="116" y="46" text-anchor="middle" class="s2">지하</text>' +
    '<text x="216" y="46" text-anchor="middle" class="s2">지상</text>' +
    '<text x="6" y="106" class="s2">Top Down</text>' +
    '<text x="116" y="96" text-anchor="middle" class="s2">지하</text>' +
    '<text x="136" y="118" text-anchor="middle" class="s2">지상 동시</text>' +
    '<text x="210" y="142" class="s2 r">공기 단축</text>' +
    '</svg>';

  // ---------- 전문반 답안 반영 추가 그림 ----------
  F.addBoring = '<svg viewBox="0 0 300 150">' +
    '<rect x="20" y="20" width="170" height="110" class="bx"/>' +
    '<path d="M20,60 Q100,20 190,50" class="ln2"/><path d="M20,105 Q100,70 190,100" class="ln2"/>' +
    '<circle cx="50" cy="40" r="5" class="rf"/><circle cx="160" cy="40" r="5" class="rf"/><circle cx="105" cy="80" r="5" class="rf"/>' +
    '<circle cx="50" cy="115" r="5" class="rf"/><circle cx="160" cy="115" r="5" class="rf"/>' +
    '<circle cx="78" cy="58" r="5" class="dotf"/><circle cx="135" cy="92" r="5" class="dotf"/>' +
    '<text x="200" y="40" class="s2">○ 기존 보링</text>' +
    '<text x="200" y="66" class="s2 r">● 추가 보링</text>' +
    '<text x="200" y="100" class="s2">지층 변화 구간</text>' +
    '<text x="60" y="146" class="s2 r">간격 30~50m·3공↑</text>' +
    '</svg>';
  F.rqd = '<svg viewBox="0 0 300 150">' +
    '<rect x="20" y="40" width="260" height="22" class="bx"/>' +
    '<line x1="70" y1="40" x2="70" y2="62" class="ln"/><line x1="90" y1="40" x2="90" y2="62" class="ln"/>' +
    '<line x1="170" y1="40" x2="170" y2="62" class="ln"/><line x1="185" y1="40" x2="185" y2="62" class="ln"/><line x1="195" y1="40" x2="195" y2="62" class="ln"/>' +
    '<line x1="20" y1="70" x2="70" y2="70" class="rd"/><line x1="90" y1="70" x2="170" y2="70" class="rd"/><line x1="195" y1="70" x2="280" y2="70" class="rd"/>' +
    '<text x="20" y="30" class="s2">굴진 Core (암석)</text>' +
    '<text x="20" y="92" class="s2 r">100mm 이상 조각 합</text>' +
    '<text x="20" y="120" class="s2">RQD = Σ(≥100mm) / 굴진장</text>' +
    '<text x="20" y="144" class="s2">TCR = 회수 Core / 굴진장</text>' +
    '</svg>';
  F.section = '<svg viewBox="0 0 300 150">' +
    '<line x1="40" y1="20" x2="40" y2="130" class="ln2"/><line x1="130" y1="20" x2="130" y2="130" class="ln2"/><line x1="220" y1="20" x2="220" y2="130" class="ln2"/>' +
    '<line x1="40" y1="45" x2="220" y2="55" class="ln"/><line x1="40" y1="80" x2="220" y2="72" class="ln"/><line x1="40" y1="105" x2="220" y2="115" class="ln"/>' +
    '<text x="40" y="14" text-anchor="middle" class="s2">BH-1</text>' +
    '<text x="130" y="14" text-anchor="middle" class="s2">BH-2</text>' +
    '<text x="220" y="14" text-anchor="middle" class="s2">BH-3</text>' +
    '<text x="60" y="38" class="s2">토사</text>' +
    '<text x="60" y="68" class="s2">풍화토</text>' +
    '<text x="60" y="96" class="s2">풍화암</text>' +
    '<text x="60" y="126" class="s2">연암</text>' +
    '<text x="150" y="146" class="s2 r">주상도 연결</text>' +
    '</svg>';
  F.spacer = '<svg viewBox="0 0 300 150">' +
    '<circle cx="80" cy="75" r="55" fill="none" class="ln2"/>' +
    '<circle cx="60" cy="58" r="7" class="rf"/><circle cx="100" cy="58" r="7" class="rf"/><circle cx="60" cy="94" r="7" class="rf"/><circle cx="100" cy="94" r="7" class="rf"/>' +
    '<circle cx="80" cy="76" r="6" class="bf"/>' +
    '<line x1="107" y1="58" x2="160" y2="40" class="ld"/><line x1="86" y1="76" x2="160" y2="80" class="ld"/>' +
    '<text x="165" y="44" class="s2">PC강연선</text>' +
    '<text x="165" y="84" class="s2">주입 Pipe</text>' +
    '<text x="165" y="124" class="s2 r">Centralizer 1.5~2m</text>' +
    '<text x="10" y="146" class="s2">Spacer: 간격 유지</text>' +
    '</svg>';
  F.tdHole = '<svg viewBox="0 0 300 150">' +
    '<rect x="20" y="30" width="110" height="10" class="conc"/><rect x="170" y="30" width="110" height="10" class="conc"/>' +
    '<rect x="20" y="90" width="110" height="10" class="conc"/><rect x="170" y="90" width="110" height="10" class="conc"/>' +
    '<line x1="150" y1="132" x2="150" y2="10" class="ar"/>' +
    '<rect x="40" y="112" width="40" height="18" class="bx3"/>' +
    '<text x="172" y="22" class="s2">개구부(Drop Hole)</text>' +
    '<text x="186" y="72" class="s2 r">토사 반출 ↑</text>' +
    '<text x="86" y="146" class="s2">굴착 장비</text>' +
    '<text x="186" y="126" class="s2">단계별 굴착</text>' +
    '</svg>';
  F.step = '<svg viewBox="0 0 300 150">' +
    '<line x1="10" y1="25" x2="60" y2="25" class="ln"/>' +
    '<rect x="60" y="15" width="8" height="125" class="conc"/>' +
    '<line x1="68" y1="45" x2="200" y2="45" class="ln2"/>' +
    '<line x1="68" y1="70" x2="110" y2="70" class="ln"/><line x1="110" y1="70" x2="150" y2="125" class="ln"/><line x1="150" y1="125" x2="290" y2="125" class="ln"/>' +
    '<line x1="84" y1="68" x2="84" y2="47" class="ar"/>' +
    '<text x="120" y="38" class="s2">상단 지보공</text>' +
    '<text x="96" y="62" class="s2 r">0.5~1m 이내</text>' +
    '<text x="170" y="100" class="s2">굴착면 기울기 준수</text>' +
    '<text x="160" y="146" class="s2">과굴착 금지</text>' +
    '</svg>';

  // ---------- 큰 그림 ----------
  var SVG7 = '<svg viewBox="0 0 480 280">' +
    '<line x1="20" y1="50" x2="180" y2="50" class="ln"/>' +
    '<line x1="60" y1="50" x2="80" y2="15" class="ln2"/><line x1="100" y1="50" x2="80" y2="15" class="ln2"/>' +
    '<rect x="76" y="50" width="8" height="190" class="bx2"/>' +
    '<line x1="30" y1="110" x2="180" y2="110" class="bl dash"/>' +
    '<text x="100" y="104" class="bl">지하수위▽</text>' +
    '<rect x="200" y="50" width="60" height="40" class="soil"/><rect x="200" y="90" width="60" height="50" class="bx2"/><rect x="200" y="140" width="60" height="50" class="bx3"/><rect x="200" y="190" width="60" height="60" class="conc"/>' +
    '<text x="230" y="76" text-anchor="middle">매립층</text><text x="230" y="120" text-anchor="middle">풍화토</text><text x="230" y="170" text-anchor="middle">풍화암</text><text x="230" y="225" text-anchor="middle">연암</text>' +
    '<line x1="290" y1="50" x2="460" y2="50" class="ln"/><line x1="290" y1="50" x2="290" y2="250" class="ln"/>' +
    '<polyline points="300,70 320,110 360,160 450,205" fill="none" class="rd"/>' +
    '<text x="380" y="40" class="r">N치 (0→50)</text>' +
    '<text x="20" y="268" class="s2">SPT 63.5kg·76cm</text>' +
    '<text x="52" y="180" class="n">①</text><text x="266" y="122" class="n">②</text><text x="420" y="160" class="n">③</text>' +
    '</svg>';
  var SVG_ANC1 = '<svg viewBox="0 0 480 280">' +
    '<rect x="160" y="50" width="300" height="210" class="soil"/><rect x="20" y="200" width="130" height="60" class="soil"/>' +
    '<rect x="150" y="40" width="10" height="200" class="conc"/>' +
    '<line x1="160" y1="200" x2="300" y2="50" class="rd dash"/>' +
    '<line x1="160" y1="90" x2="330" y2="152" class="ln"/>' +
    '<rect x="330" y="144" width="110" height="16" transform="rotate(20 330 152)" class="conc"/>' +
    '<rect x="146" y="82" width="14" height="16" class="bx3"/>' +
    '<line x1="300" y1="75" x2="460" y2="75" class="bl dash"/>' +
    '<line x1="210" y1="170" x2="164" y2="170" class="ar"/><line x1="100" y1="228" x2="146" y2="228" class="ar"/>' +
    '<text x="20" y="30">흙막이벽</text>' +
    '<text x="245" y="38" class="r">주동파괴면</text>' +
    '<text x="360" y="68" class="s2 bl">▽ 지하수위</text>' +
    '<text x="60" y="86" class="s2">긴장·정착</text>' +
    '<text x="262" y="116" class="bl">자유장</text>' +
    '<text x="216" y="176" class="r">PA</text>' +
    '<text x="72" y="233" class="bl">PP</text>' +
    '<text x="372" y="222" class="r">정착장</text>' +
    '<text x="238" y="180" class="n">①</text><text x="122" y="114" class="n">②</text><text x="444" y="168" class="n">③</text>' +
    '</svg>';
  var SVG_ANC2 = '<svg viewBox="0 0 480 280">' +
    '<rect x="160" y="50" width="300" height="210" class="soil"/><rect x="20" y="200" width="130" height="60" class="soil"/>' +
    '<rect x="150" y="40" width="10" height="200" class="conc"/>' +
    '<line x1="160" y1="200" x2="300" y2="50" class="rd dash"/>' +
    '<line x1="160" y1="90" x2="330" y2="152" class="ln"/>' +
    '<rect x="330" y="144" width="110" height="16" transform="rotate(20 330 152)" class="conc"/>' +
    '<rect x="146" y="82" width="14" height="16" class="bx3"/>' +
    '<text x="20" y="30">흙막이벽</text>' +
    '<text x="245" y="38" class="r">주동파괴면</text>' +
    '<text x="195" y="80" class="s2">10~45°</text>' +
    '<text x="60" y="86" class="s2">긴장·정착</text>' +
    '<text x="262" y="116" class="bl">자유장</text>' +
    '<text x="330" y="222" class="r">정착장 3~10m</text>' +
    '<text x="172" y="80" class="n">①</text><text x="312" y="116" class="n">②</text><text x="444" y="168" class="n">③</text><text x="125" y="112" class="n">④</text>' +
    '</svg>';
  var SVG10 = '<svg viewBox="0 0 480 280">' +
    '<line x1="20" y1="50" x2="460" y2="50" class="ln"/>' +
    '<rect x="60" y="50" width="15" height="210" class="conc"/><rect x="405" y="50" width="15" height="210" class="conc"/>' +
    '<rect x="180" y="15" width="120" height="35" class="bx3"/>' +
    '<line x1="75" y1="52" x2="405" y2="52" class="rd"/><line x1="75" y1="110" x2="405" y2="110" class="ln"/><line x1="75" y1="170" x2="405" y2="170" class="ln"/>' +
    '<line x1="240" y1="50" x2="240" y2="260" class="bl"/>' +
    '<rect x="75" y="200" width="330" height="60" class="soil"/>' +
    '<text x="240" y="38" text-anchor="middle">지상 Up</text>' +
    '<text x="310" y="44" class="s2">1F Slab 작업장</text>' +
    '<text x="255" y="104">B1 Slab = 버팀대</text>' +
    '<text x="250" y="230">철골기둥(PRD)</text>' +
    '<text x="110" y="195">굴착 ↓</text>' +
    '<text x="80" y="275" class="s2">Slurry Wall</text>' +
    '<text x="160" y="44" class="n">①</text><text x="95" y="104" class="n">②</text><text x="225" y="230" class="n">③</text>' +
    '</svg>';
  var SVG11 = '<svg viewBox="0 0 480 280">' +
    '<line x1="20" y1="60" x2="460" y2="60" class="ln"/>' +
    '<rect x="40" y="60" width="14" height="205" class="conc"/><rect x="426" y="60" width="14" height="205" class="conc"/>' +
    '<rect x="54" y="60" width="276" height="10" class="conc"/><rect x="370" y="60" width="56" height="10" class="conc"/>' +
    '<rect x="54" y="130" width="372" height="10" class="conc"/><rect x="54" y="200" width="372" height="10" class="conc"/>' +
    '<rect x="232" y="60" width="16" height="205" class="bx2"/>' +
    '<circle cx="240" cy="153" r="13" fill="none" class="rd dash"/>' +
    '<line x1="350" y1="120" x2="350" y2="38" class="ar"/>' +
    '<text x="60" y="50">1F 슬래브 (작업장)</text>' +
    '<text x="300" y="28">환기·반입 개구부</text>' +
    '<text x="62" y="158" class="s2">B1</text><text x="62" y="228" class="s2">B2</text>' +
    '<text x="100" y="185" class="r">역타 Joint 충전</text>' +
    '<text x="270" y="172" class="bl">조도·유해가스 측정</text>' +
    '<text x="256" y="248">철골기둥 (PRD)</text>' +
    '<text x="208" y="150" class="n">①</text><text x="278" y="30" class="n">②</text><text x="405" y="172" class="n">③</text>' +
    '</svg>';
  function wallSvg(L) { // ss13 흙막이 단면 기반, 라벨만 문제에 맞게 교체
    return '<svg viewBox="0 0 480 280">' +
      '<rect x="20" y="60" width="100" height="210" class="soil"/><rect x="360" y="60" width="110" height="210" class="soil"/><rect x="130" y="190" width="220" height="80" class="soil"/>' +
      '<rect x="120" y="60" width="10" height="190" class="conc"/><rect x="350" y="60" width="10" height="190" class="conc"/>' +
      '<line x1="130" y1="100" x2="350" y2="100" class="ln2"/>' +
      '<path d="M360,135 C330,140 320,150 305,160" class="bl"/>' +
      '<line x1="322" y1="245" x2="322" y2="196" class="ar"/><line x1="340" y1="245" x2="340" y2="196" class="ar"/>' +
      '<text x="10" y="40">' + L[0] + '</text>' +
      '<text x="165" y="90">' + L[1] + '</text>' +
      '<text x="365" y="50">' + L[2] + '</text>' +
      '<text x="364" y="128">' + L[3] + '</text>' +
      '<text x="136" y="228" class="r">' + L[4] + '</text>' +
      '<text x="170" y="262" class="r">' + L[5] + '</text>' +
      '<text x="125" y="40" class="n">①</text><text x="455" y="128" class="n">②</text><text x="255" y="228" class="n">③</text>' +
      '</svg>';
  }

  window.MO['141-2'] = { title: '141회 모의고사 2주차', items: [
  // =====================================================================
  // 참고 전문반: b p015~017 김은진 · b p043~045 이성용 · b p002 차연재(추가 보링)
  { no: 211, topic: '지반조사', ss: 7,
    q: '지반조사에서 Boring 시 유의사항과 시추 주상도(柱狀圖)에서 확인할 수 있는 사항에 대하여 설명하시오.',
    tip: 'Boring 유의사항(간격·심도·공벽·Slime·시료) + 주상도로 "알 수 있는 것"(지층·N치·공내수위·RQD → 설계 활용)',
    key: ['시추간격 30~50m', '3공 이상', '기반암 3m 관입', 'All Casing·이수', 'Slime 제거', 'SPT N치', '24시간 후 수위', '지층 구성', 'RQD·TCR'],
    wwh: ['시추로 지층 직접 확인', '기초·흙막이 설계 근거', '시추→SPT→주상도 판독'],
    flow: ['위치·심도 계획', '천공(Boring)', 'SPT·Sampling', '공내 수위 측정', '주상도 작성·판독'],
    figT: 'Boring·SPT와 시추 주상도', svg: SVG7,
    read: '①시추·SPT로 심도별 N치·시료 채취 → ②지층·층후를 주상도로 작성 → ③N치로 지지층·공법 판단',
    code: '30~50m·3공·암 3m / 이수·Casing·Slime·180° / 확인: 층·N·수·시',
    ov: ['① Boring은 지중을 천공하여 시료 채취·N치 측정으로 심도별 지층 구성을 파악하는 지반조사', '② 주상도의 지층·N치·지하수위·RQD는 기초·흙막이 설계와 공사비 산정의 근거'],
    tree: { h: 'Boring 종류와 적용 지반', cols: [
        { h: '오거식', k: ['Auger 회전 굴진', '연약 점토'] },
        { h: '수세식·충격식', k: ['사질토(교란 시료)', '자갈·전석층'] },
        { h: '회전식', k: ['이중관 Core', '불교란 시료·암반'] }],
      to: '천공 → Sample 채취 → 설계 반영 (회전식이 가장 정확)' },
    blocks: [
      { h: 'Boring 시 유의사항', subs: [
        { t: '시추 위치·간격', fig: F.addBoring, pts: ['시추간격 30~50m, 최소 3공 이상', '지층 변화 심한 구간 추가 보링'] },
        { t: '시추 심도', fig: F.depth, pts: ['예상 지지층까지 확인', '기반암 3m 이상 관입 → 전석 오판 방지'] },
        { t: '공벽 보호·Slime 제거', fig: F.casing, pts: ['굴착 이수·All Casing 공벽 보호', '이수 순환 Slime 제거 후 시험', '송수압 과다 → 시료 교란 주의'] },
        { t: 'SPT·Sample 채취', fig: F.spt, pts: ['63.5kg·76cm, 30cm 관입 = N치', '시료 180° 회전 후 인발·밀봉', '진동·충격 금지, 결과 상세 기록'] }
      ] },
      { h: '시추 주상도에서 확인할 수 있는 사항', subs: [
        { t: '지층 구성·분포', fig: F.column, pts: ['지지층 위치 → 기초 형식', '주상도 연결 → 지층 분포 확인'] },
        { t: 'N치 분포', fig: F.ngraph, pts: ['지층별 N치 → 지지력 산정', '기초 설계·말뚝 길이 결정'] },
        { t: '공내 수위', fig: F.gwl, pts: ['24시간 경과 후 수위 측정', '차수·배수공법, 부력 검토'] },
        { t: '시료·암질 (RQD·TCR)', fig: F.rqd, pts: ['RQD·TCR → 암반 분류', '시료 → 실내 토질시험', '조사일자·작성자·심도별 색조'] }
      ] }
    ],
    end: 'Boring 기준을 지켜 신뢰성 높은 주상도를 확보하고 지층·N치·수위를 기초·흙막이·부력·장비 선정과 공사비 산정에 반영'
  },
  // =====================================================================
  // 참고 전문반: b p001~004 차연재 · a p001~003 윤수희
  { no: 212, topic: '지반조사', ss: 7,
    q: '지반조사에서 보링(Boring) 시 유의사항과 토질주상도에 포함되어야 할 사항을 설명하시오.',
    tip: '유의사항은 사전준비·시공·샘플채취 단계별, 주상도 "포함되어야 할 사항"은 양식 항목(일반·지층·시료특성·수위)으로',
    key: ['천공 간격 30~50m', '지지층 + 3~5m', '추가 보링', '공법 선정', 'Slime 제거', '24시간 후 수위', '파라핀 밀봉', '공번·표고(EL)', 'N치·RQD·TCR'],
    wwh: ['시추 결과의 기록 양식', '설계·시공 판단 근거', '항목 누락 없이 기재'],
    flow: ['위치 선정', '천공', 'Sample 채취', '지하수위 측정', '토질주상도 작성'],
    figT: 'Boring·SPT와 토질주상도 구성', svg: SVG7,
    read: '①시추공에서 SPT·시료 채취 → ②심도별 지층을 주상으로 기재 → ③N치 그래프로 지지층 표시',
    code: '준비·시공·샘플 / 주상도 = 일·지·물·역·수 (일반·지층·물리·역학·수위)',
    ov: ['① 보링 시 교란·오측이 생기면 기초·흙막이 설계 오류와 시공 중 붕괴로 이어짐', '② 위치·심도·공벽·수위 측정에 유의하고 결과를 토질주상도에 빠짐없이 기록'],
    tree: { h: '지반 조건별 Boring 공법 선정', cols: [
        { h: '점성토', k: ['오거식', '얕은 심도 빠른 굴착'] },
        { h: '사질토', k: ['수세식', 'Casing 병행'] },
        { h: '풍화토·암반', k: ['충격식·회전식', '전석층 파쇄·Core'] }],
      to: '지반 조건에 맞는 공법으로 교란 최소화' },
    blocks: [
      { h: '보링(Boring) 시 유의사항', subs: [
        { t: '천공 위치·깊이 (사전)', fig: F.addBoring, pts: ['30~50m 간격, 건물 외곽선', '깊이 지지층 + 3~5m', '매설물 사전 탐사 후 시험 보링'] },
        { t: '교란 시료·Slime (시공)', fig: F.spt, pts: ['연약 점성토 불교란 시료 채취', 'Slime 제거 후 정확한 N치 측정'] },
        { t: '지하수위 측정', fig: F.gwl, pts: ['공내 지하수 출현 시 기록', '굴착 후 최소 24시간 경과 후 측정', '공내 수위 높게 유지 → 교란 방지'] },
        { t: '샘플 채취·보관', box: [ { h: '점성토', k: ['얇은 관 Sampler', '충격·진동 유의'] }, { h: '사질토', k: ['두꺼운 관 Sampler', '유실 방지 Catcher'] }, { h: '보관', k: ['파라핀 밀봉·함수비 유지', '직사광선 피해 보관'] } ],
          to: '시료 교란 방지 → 신뢰성 있는 실내시험' }
      ] },
      { h: '토질주상도에 포함되어야 할 사항', subs: [
        { t: '일반사항', box: [ { h: '공사', k: ['공사명·위치', '조사자·조사기간'] }, { h: '시추', k: ['시추장비·공경', '공번·표고(EL)'] } ],
          to: '공번·표고로 주상도 연결 → 지층단면도' },
        { t: '지층 분포·주상도 연결', fig: F.section, pts: ['심도(GL-)·표고(EL)·층후', 'BH 연결 → 지층 분포 (사이는 추정)'] },
        { t: '시료의 물리·역학적 특성', fig: F.form, pts: ['물리: 색조·입도·습윤·연경도', '역학: 심도별 N치, RQD·TCR'] },
        { t: '지하수위·투수계수', box: [ { h: '지하수위', k: ['공내 수위·측정일', '피압수 여부'] }, { h: '투수계수', k: ['차수공법 선정', '배수 계획 근거'] } ],
          to: '수위·투수계수 → 차수·배수·부력 검토' }
      ] }
    ],
    end: '정밀한 보링 시공과 표준화된 주상도 기록으로 지반조사 신뢰성을 확보하고, 시공 중 실제 지반과 대조하여 이상 시 설계 보완'
  },
  // =====================================================================
  // 참고 전문반: b p005~007 차연재 · a p004~005 윤수희
  { no: 221, topic: 'Earth Anchor', ss: 9,
    q: '흙막이벽의 붕괴원인과 어스앵커(Earth Anchor) 시공 시 유의사항을 설명하시오.',
    tip: '두 질문 모두 대제목: 붕괴원인(지반·지하수 / 설계·구조 / 시공·관리) + 앵커 유의사항을 천공→삽입→그라우팅→긴장 단계별로',
    key: ['PA ≤ PP + R', 'Heaving·Boiling·Piping', '근입장 부족', '위치 ±100mm', '각도 ±2.5°', '자유장 4m↑·정착장 3~10m', '3단계 주입', '0.5~1MPa', '인발시험 1.2~1.5배'],
    wwh: ['앵커 지지 흙막이의 붕괴', '천공 불량→지지력 저하', '단계별 시공기준 준수'],
    flow: ['천공', '앵커 삽입', 'Grouting', '긴장·정착', '인발시험·계측'],
    figT: '흙막이벽의 붕괴원인 (Mechanism)', svg: SVG_ANC1,
    read: '①주동토압 PA가 벽을 밀고 → ②앵커 긴장력이 지지 → ③파괴면 밖 정착장 마찰로 저항, 부족 시 붕괴',
    code: '원인 지·설·시 / 천 ±100·±2.5·3m당 20 / 자4·정3~10 / 주 0.5~1 / 긴 70~80%·1.2~1.5배',
    ov: ['① 흙막이벽 붕괴는 지반·지하수 불확실성, 설계·구조 결함, 시공관리 미흡이 복합 작용', '② 버팀대 없이 작업공간을 확보하는 어스앵커는 시공 단계별 기준 준수가 핵심'],
    tree: { h: '흙막이벽의 붕괴원인', cols: [
        { h: '지반·지하수', k: ['Heaving', 'Boiling·Piping', '지하수위 변동'] },
        { h: '설계·구조', k: ['지반조사 미흡', '근입장 부족', '지보재 정착 불량'] },
        { h: '시공·관리', k: ['과굴착', '배면 과재하', '앵커 시공 불량'] }],
      to: '지반 특성 파악 미흡 + 지보공 설계·시공 불량 → 붕괴' },
    blocks: [
      { h: '어스앵커 시공 시 유의사항 (천공·삽입)', subs: [
        { t: '천공 위치·각도 허용오차', fig: F.ancDrill, pts: ['위치 ±100mm (간격 1.5~2m·단수 2.5~3.5m)', '각도 ±2.5°, 공벽 휨 3m당 20mm', '천공 지름 = 앵커체 + 25mm'] },
        { t: '공벽 보호·지하수 통제', fig: F.ancCasing, pts: ['사질토 Casing 병행, 천공 후 에어·물 세척', '피압수·토사 유출 시 즉시 차수(Packer)', '→ 배면 이완·침하 방지'] },
        { t: '앵커체 길이', fig: F.ancLen, pts: ['자유장 4m 이상, 정착장 3~10m', '천공 길이 = 정착길이 + 여유'] },
        { t: 'Spacer·Centralizer', fig: F.spacer, pts: ['Spacer: 강연선 간격 유지', 'Centralizer: 공벽 중앙, 1.5~2m 간격'] }
      ] },
      { h: '어스앵커 시공 시 유의사항 (그라우팅·긴장)', subs: [
        { t: '3단계 가압 주입', fig: F.ancGrout, pts: ['1차 저압: Slime 제거·Over Flow', '2차 저압: Packer (정착부 밀폐)', '3차 고압: 정착부 주입 0.5~1MPa'] },
        { t: '배합·강도', box: [ { h: '배합', k: ['W/C 40~50%', '팽창성 혼화재'] }, { h: '강도·보충', k: ['fck 24~30MPa 확보', 'Casing 인발 후 보충 주입'] } ],
          to: '주입 불량·공극 → 정착력 저하 방지' },
        { t: '긴장·인발시험', fig: F.ancTest, pts: ['설계강도 70~80% 확보 후 긴장', '설계 인장력 1.2~1.5배 인발시험', '단계별 하중-변위 곡선 검토'] }
      ] }
    ],
    end: '사전조사·설계 적정성 확보와 함께 앵커 천공·주입·긴장 단계별 품질기준을 준수하고 시험·계측관리로 흙막이 붕괴 예방'
  },
  // =====================================================================
  // 참고 전문반: b p122~124 한정우 · b p006~007 차연재
  { no: 222, topic: 'Earth Anchor', ss: 9,
    q: '어스앵커 시공의 기준 및 주의사항을 천공 → 앵커의 삽입 → 그라우트혼입과 주입 → 긴장과 정착의 4단계로 구분하여 설명하시오.',
    tip: '대제목을 4단계 그대로(천공/삽입/그라우트/긴장·정착), 단계마다 "기준(수치)+주의사항" 짝으로, 기본 설치기준 먼저',
    key: ['자유장 4m↑·정착장 3m↑', '간격 1.5~2m·단수 2.5~3.5m', '각도 10~45°', '위치 100mm 이내', '천공지름 +25mm', 'Centralizer', 'W/C 45% 이하', '0.5~1MPa', '가설 15MPa·영구 20MPa'],
    wwh: ['Prestress 앵커 지보공', '토압 지지력 확보', '4단계 기준·품질관리'],
    flow: ['천공', '앵커의 삽입', '그라우트 혼입·주입', '양생·소요강도', '긴장과 정착'],
    figT: 'Earth Anchor 지지 원리와 4단계 시공', svg: SVG_ANC2,
    read: '①천공(위치·각도) → ②강연선 삽입(자유장) → ③Grout로 정착장 형성 → ④두부 긴장·정착',
    code: '기본: 자4·정3·H1.5~2·V2.5~3.5·10~45° / 천 100·±2.5·+25 / 주 45%·0.5~1 / 긴 15·20MPa',
    ov: ['① 어스앵커는 흙막이에 작용하는 토압에 대한 지지력을 높이는 지보공으로 설계 긴장력 충족 필요', '② 천공→삽입→주입→긴장·정착 단계별 시공기준과 품질관리로 안전성 확보'],
    tree: { h: '어스앵커 기본 설치기준', cols: [
        { h: '앵커체 길이', k: ['자유장 4m 이상', '정착장 3m 이상'] },
        { h: '간격·단수', k: ['수평 1.5~2m', '수직 2.5~3.5m'] },
        { h: '설치각도', k: ['10~45°', '마찰각 고려'] }],
      to: '기본 설치기준 준수 → Prestress로 흙막이 안정' },
    blocks: [
      { h: '천공 단계 (1단계)', subs: [
        { t: '천공 허용오차', fig: F.ancDrill, pts: ['천공 위치 100mm 이내', '각도 ±2.5°, 휨 3m당 20mm', '천공 지름 = 앵커체 + 25mm'] },
        { t: '사전조사·공벽·작업공간', fig: F.ancCasing, pts: ['GPR·주상도 → 장애물·심도 확인', 'Casing·안정액 공벽 보호', '작업공간 4~5m 지반 평탄화'] }
      ] },
      { h: '앵커의 삽입 단계 (2단계)', subs: [
        { t: '가공·정밀도 확보', fig: F.spacer, pts: ['Spacer·Centralizer로 중심 유지', '자유장 Sheath·Packer 확인'] },
        { t: '설치 길이·중심 유지', fig: F.ancLen, pts: ['정착장 이상의 길이 확보', '중심 유지 → 균일한 Grouting'] }
      ] },
      { h: '그라우트 혼입과 주입 단계 (3단계)', subs: [
        { t: '주입재 배합비', box: [ { h: '배합', k: ['W/C 45% 이하', '팽창재 시방 배합'] }, { h: '관리', k: ['균질 교반', '주입량 별도 기록'] } ],
          to: '배합 불량 → 강도·부착력 저하 방지' },
        { t: '단계별 Grouting', fig: F.ancGrout, steps: ['1차 저압: Slime 제거·Over Flow', '2차 고압: Packer 주입', '3차 고압: 정착부 0.5~1.0MPa'],
          pts: ['단계 순서 준수, 연속 주입', 'Casing 인발 후 보충 주입'] }
      ] },
      { h: '긴장과 정착 단계 (4단계)', subs: [
        { t: '소요강도 발현 후 긴장', box: [ { h: '가설', k: ['주입재 15MPa 이상', '안전율 1.5~2.0'] }, { h: '영구', k: ['주입재 20MPa 이상', '안전율 2.0~3.0'] } ],
          to: '강도 미확보 긴장 → 정착부 인발 방지' },
        { t: '인장시험·단계 긴장', fig: F.ancTest, pts: ['0.25P → 0.5P → 0.75P 단계 긴장', '축선 일치(각도·평행) 확인', '하중-변위 기록 후 Lock-off'] }
      ] }
    ],
    end: '천공·삽입·주입·긴장 단계별 기준을 준수하고 소요강도 발현 후 인장시험으로 최종 확인하여 앵커 정착 품질과 안전 확보'
  },
  // =====================================================================
  // 참고 전문반: b p023~025 김은진 · b p081~082 김태훈
  { no: 231, topic: '탑다운', ss: 10,
    q: 'Top Down공법의 특징과 공법의 주요 요소를 설명하시오.',
    tip: '특징 = 구조·시공·안전·공기·환경·작업성·경제성 관점, 주요 요소 = 흙막이벽·선기초 기둥·Slab·토사 반출·기초·계측',
    key: ['역타공법', 'Slab = 흙막이 지지체', '지상·지하 동시', '수평변위 억제', '소음·진동 저감', '환기·조명 불리', 'Slurry Wall', 'King Post(PRD·RCD)', 'Drop Hole'],
    wwh: ['역타 지하공법', '인접 변위·공기 단축', 'Slab 버팀대 순차 굴착'],
    flow: ['흙막이벽', '선기초 기둥', '1층 Slab', '굴착·지하 Slab 반복', '기초·지상 동시'],
    figT: 'Top Down 공법 원리 (Slab 버팀대)', svg: SVG10,
    read: '①1층 Slab 선시공·작업장 → ②지하 Slab가 버팀대로 토압 지지 → ③철골기둥이 하중 지지, 지상 Up 동시',
    code: '특: 구·시·안·공·환·작·경 / 요소: 벽·기둥·슬·반출·기초·계측',
    ov: ['① 지상층 바닥 구조를 먼저 시공한 후 지하층을 위에서 아래로 굴착하며 구조물을 완성하는 역타공법', '② 도심지 협소 부지·대심도 굴착에서 인접 건물의 침하·변위 억제에 적용'],
    tree: { h: 'Top Down 공법의 종류', cols: [
        { h: 'Full Top Down', k: ['전 층 Slab 선시공', '지하·지상 동시'] },
        { h: 'Partial', k: ['일부 구간 역타', '일부 순타 병행'] },
        { h: 'SPS', k: ['영구 철골보 버팀대', '가설 Strut 불필요'] }],
      to: '지하 Slab(강성 큰 수평 지보) → 토압 지지, 흙막이 변위 최소' },
    blocks: [
      { h: 'Top Down 공법의 특징', subs: [
        { t: '구조·안전성', fig: F.tdDisp, pts: ['지하층 Slab = 흙막이 지지체', '벽체 수평변위·주변 지반 침하 억제'] },
        { t: '시공·공기', fig: F.tdTime, pts: ['지상층·지하층 동시 시공', '1F Slab 작업장 → 전천후 작업'] },
        { t: '환경·작업성·경제성', box: [ { h: '장점', k: ['소음·진동 저감', '협소 부지 유리'] }, { h: '단점', k: ['환기·조명·운반 불리', '공사비·가설비 증가'] } ],
          to: '사전 공사계획·가설장비 계획 면밀 검토' }
      ] },
      { h: '공법의 주요 요소', subs: [
        { t: '흙막이벽·선기초 기둥', fig: F.tdWall, pts: ['Slurry Wall: 토압·수압 지지, 차수', 'King Post(PRD·RCD): 상부 하중 지지', '수직도 1/300 이하'] },
        { t: '슬래브 (Slab)', fig: F.tdSlab, pts: ['각 층 Slab = 수평 버팀', '지하·지상 구조체 형성'] },
        { t: '굴착·토사 반출', fig: F.tdHole, pts: ['개구부(Drop Hole)로 장비·토사 이동', '굴착 깊이별 지반 안정성 확보'] },
        { t: '기초·지하수·계측', box: [ { h: '기초', k: ['최하층 Mat 기초', '선기둥-영구 구조체 연결'] }, { h: '지하수·계측', k: ['차수·부력 관리', '벽체 변위·주변 침하 계측'] } ],
          to: '이상 징후 시 신속 대응' }
      ] }
    ],
    end: 'Top Down은 저소음·저진동으로 공기 단축과 도심지 근접 시공에 적합하나, 기둥 수직도·작업환경 문제를 사전 해결해야 함'
  },
  // =====================================================================
  // 참고 전문반: b p012~014 차연재 · b p054~055 이성용
  { no: 232, topic: '탑다운', ss: 11,
    q: 'Top Down공법 시공순서와 시공 시 주의사항에 대하여 기술하시오.',
    tip: '시공순서를 단계 그림으로(연속벽→선기둥→1층 Slab→지하·지상 병행→기초), 주의사항은 Koden·Joint·조도·환기 수치',
    key: ['지하연속벽', '선기둥(PRD·RCD)', '1층 Slab 작업장', 'Up-Up', 'Koden Test 1/300', '역타 접합부', '조도 300·150·75 lx', '1·2·3종 환기', 'Zoning'],
    wwh: ['역타 지하공법', '공기단축·인접보호', '정밀도·접합·환경 관리'],
    flow: ['지하연속벽', '선기둥', '1층 굴착·Slab', '지하·지상 병행', '기초 타설'],
    figT: 'Top Down 단면과 관리 Point', svg: SVG11,
    read: '①기둥·슬래브 아래 역타 Joint 충전 → ②1F 개구부로 환기·자재 반입 → ③지하 조도·유해가스 측정',
    code: '벽·기·1F·병행·기초 / Koden 1/300 / 조도 300·150·75 / 환기 1·2·3종',
    ov: ['① 본 구조물을 지보재로 사용하여 지상·지하를 동시 시공 → 도심지 공기단축·인접지반 변형 억제', '② 시공 난이도가 높아 시공순서 준수와 정밀도·작업환경·안전관리에 유의'],
    tree: { h: '관리 대상', cols: [
        { h: '접합부', k: ['역타 Joint 충전', '수직철근 선매입', '역타 타설구'] },
        { h: '작업환경', k: ['조명 계획', '1·2·3종 환기', 'Sleeve 매입'] },
        { h: '계측·정밀도', k: ['Koden Test', '건전도 시험', '굴착 영향범위'] }],
      to: '사전 BIM 간섭 검토로 구조 안전성·시공 품질 확보' },
    blocks: [
      { h: 'Top Down 공법 시공순서', subs: [
        { t: '① 지하연속벽·선기둥', fig: F.tdWall, pts: ['지하연속벽(Slurry Wall) + 차수', '현장타설 말뚝(PRD·RCD) → 철골기둥'] },
        { t: '② 1층 굴착·Slab 타설', fig: F.tdSlab, pts: ['1층 Slab = 작업장·버팀대', '개구부 위치, 장비 하중 검토'] },
        { t: '③ 지하·지상 병행~기초', steps: ['지하 각층 굴착·Slab 타설', '지상 동시 시공(Up-Up)', '기초 바닥 굴착·기초 타설', '마감'] }
      ] },
      { h: '시공 시 주의사항', subs: [
        { t: '흙막이·현장타설 말뚝', fig: F.tdCol, pts: ['Koden Test 수직 허용오차 1/300 이내', '건전도 시험 → 결함 시 보강', '연속벽 이음부 차수·연결철근'] },
        { t: '접합부·역타 콘크리트', fig: F.tdJoint, pts: ['수직철근 선매입·하부 메탈라스', '역타 타설구 배치 → 충전 확인'] },
        { t: '조명·환기 계획', fig: F.tdAir, pts: ['조도 정밀 300·보통 150·기타 75 lx', '1종(기계+기계)·2종·3종 환기', '1 Span당 1개소 Sleeve 사전 매입'] },
        { t: '1F 작업장·계측', box: [ { h: '1F Slab', k: ['장비 이동 하중 검토', 'Zoning 연속작업'] }, { h: '계측', k: ['굴착 영향범위 계측', '이상 징후 즉시 대응'] } ],
          to: '작업장 보강·실시간 계측으로 안전 확보' }
      ] }
    ],
    end: 'Top Down은 시공 전 BIM 간섭 검토와 기둥 정밀도·역타 접합부·조명·환기 관리로 구조 안전성과 시공 품질을 확보해야 함'
  },
  // =====================================================================
  // 참고 전문반: b p027~029 김은진 · a p007~008 윤수희
  { no: 241, topic: '흙막이 붕괴', ss: 14,
    q: '도심지 대형건축물 토공사시 지하 흙막이의 붕괴 전 징후 붕괴원인 및 방지대책을 기술하시오.',
    tip: '징후 → 원인 → 대책 순서 그대로. 징후는 벽체 변형·배면 침하·균열·Heaving·Boiling, 원인은 PA ≤ PP+R, 대책은 조사·강성·차수·계측',
    key: ['벽체 배부름·뒤틀림', '배면 침하', '주변 지반 균열', 'Heaving·Boiling', 'PA ≤ PP + R', 'Piping', '뒤채움 불량', '근입장 2m 이상', '투수계수별 차수'],
    wwh: ['흙막이 붕괴 징후', '중대재해 예방', '징후 조기 감지·대책'],
    flow: ['지반조사', '흙막이·지보 설치', '단계 굴착', '계측·징후 감지', '단계별 대응'],
    figT: '지하 흙막이의 붕괴 전 징후',
    svg: wallSvg(['벽체 변형·배부름', '버팀대 변형', '배면 균열·침하', '누수 증가', 'Heaving (점토)', 'Boiling (모래)']),
    read: '①벽체 배부름·버팀대 변형 → ②배면 균열·침하·누수 → ③굴착저면 Heaving·Boiling = 붕괴 전 징후',
    code: '징후 벽·배·균·히·보 / 원인 막·물·땅 / PA≤PP+R / 대책 조·강·차·계',
    ov: ['① 지하 흙막이 붕괴는 인명·재산 피해의 대형사고로, 사전 이상 현상(징후)을 파악하여 신속 대응', '② 철저한 지반조사·계측관리와 토질에 맞는 지하수 처리로 붕괴 방지'],
    tree: { h: '부위별 붕괴 전 징후', cols: [
        { h: '흙막이벽', k: ['뒤틀림·배부름', '버팀대 변형', '변위 속도 증가'] },
        { h: '배면·주변', k: ['배면 지반 침하', '주변 지반 균열', '인접건물 침하'] },
        { h: '굴착저면', k: ['Heaving (점토)', 'Boiling (모래)', 'Piping·누수'] }],
      to: '현장 내·외 육안 관찰 + 실시간 계측으로 조속 대처' },
    blocks: [
      { h: '붕괴원인', subs: [
        { t: '흙막이 (과대 측압)', fig: F.force, pts: ['측압이 설계값 초과 → PA > PP + R', '근입장·강성 부족, 자재 변형'] },
        { t: '지하수 (Piping·Boiling)', fig: F.piping, pts: ['배면 토사 유실 → 공동·함몰', '지하수위 변동·상승'] },
        { t: '지반·시공', box: [ { h: '지반', k: ['연약지반', '배수 → 압밀침하'] }, { h: '시공', k: ['토류판 뒤채움 불량', '지표면 과재하'] } ],
          to: '흙막이·지하수·지반 결함이 겹쳐 붕괴' }
      ] },
      { h: '방지대책', subs: [
        { t: '현장 내·외 지반조사', fig: F.survey, pts: ['현장 내: 지질·지하수위·지장물', '현장 외: 인접건물·매설물·수위 변동'] },
        { t: '흙막이 강성 확보', fig: F.wale, pts: ['PA ≤ PP + R, 근입장 2m 이상', 'Raker·Stiffener·Jack 지보 보강', '토류판 뒤채움·Grouting 철저'] },
        { t: '투수계수별 차수', fig: F.perm, pts: ['점토 JSP · 실트·모래 SGR · 자갈 LW', '굴착 저면 물 유입·토사 유출 방지'] },
        { t: '계측·단계별 관리', fig: F.monitor, steps: ['1단계(주의): 측정치 검토·재측정', '2단계(경계): 원인분석·대책수립', '3단계(위험): 공사중지·보강'],
          pts: ['주변(경사계·균열계) + 흙막이(하중계)', '실시간 Graph화 → 예측 관리'] }
      ] }
    ],
    end: '붕괴 전 징후를 육안·계측으로 조기 감지하고 지반조사·강성 확보·차수·계측관리의 정보화 시공으로 흙막이 붕괴 방지'
  },
  // =====================================================================
  // 참고 전문반: b p008~010 차연재 · b p040~041
  { no: 242, topic: '흙막이 붕괴', ss: 13,
    q: '흙막이 구조물의 설계도면 검토 사항과 굴착 시 발생할 수 있는 붕괴형태 및 대책에 대하여 설명하시오.',
    tip: '세 항목 순서대로: 도면 검토(지반·지하수 / 구조 / 시공성·간섭 / 계측·배수) → 붕괴형태(지반·벽체·지보재) → 대책(설계·지반·시공·계측)',
    key: ['설계지층·수위 일치', '근입장·강성', '지보재 규격·간격·접합부', '인접구조물 간섭', '전도·휨·근입부 밀림', '좌굴·접합부 파단·앵커 인발', 'Heaving Fs 1.2~1.5', 'Boiling Fs 1.5~2.0', '선행재하 50%'],
    wwh: ['흙막이 설계 검토·붕괴', '굴착 중 붕괴 예방', '도면 검토→형태별 대책'],
    flow: ['설계도면 검토', '지반조사 대조', '흙막이·지보 설치', '단계 굴착·계측', '붕괴형태별 대응'],
    figT: '흙막이 구조물의 설계도면 검토 사항',
    svg: wallSvg(['벽체 강성·근입장', '지보재 규격·간격', '인접건물·매설물', '차수·이음부', '굴착저면 안정', '주상도 지층 대조']),
    read: '①벽체 강성·근입장 검토 → ②차수·이음부·인접구조물 간섭 확인 → ③굴착저면 Heaving·Boiling 안정 검토',
    code: '검토 지·구·시·계 / 형태 지반·벽체·지보재 / 대책 설·지·시·계',
    ov: ['① 흙막이 안전성은 설계도면의 지반·구조·시공성·인접구조물 간섭에 대한 정밀 검토로 확보', '② 굴착 중 발생 가능한 붕괴 유형별 대책을 수립하고 계측관리로 방지'],
    tree: { h: '설계도면 검토 사항', cols: [
        { h: '지반·지하수', k: ['설계지층·수위 일치', '연약층·피압수 반영'] },
        { h: '구조 안전성', k: ['근입장·강성', '지보재 규격·간격', '접합부 상세'] },
        { h: '시공성·계측', k: ['인접구조물 간섭', '설치·해체 순서', '계측·배수 계획'] }],
      to: '도면과 현장 조건 불일치 → 착공 전 설계 보완' },
    blocks: [
      { h: '굴착 시 발생할 수 있는 붕괴형태', subs: [
        { t: '지반: Heaving·Boiling', fig: F.boil, pts: ['점성토 Heaving, 사질토 Boiling', 'Piping → 배면 침하'] },
        { t: '흙막이벽: 전도·휨', fig: F.topple, pts: ['전도·휨 파괴', '근입장 부족 → 근입부 밀림'] },
        { t: '지보재: 좌굴·파단', fig: F.buckle, pts: ['버팀대 좌굴, 접합부 파단', '어스앵커 인발'] }
      ] },
      { h: '붕괴 방지대책', subs: [
        { t: '설계·구조적 대책', fig: F.force, pts: ['Heaving Fs ≥ 1.2~1.5', 'Boiling Fs ≥ 1.5~2.0', '띠장 Stiffener·이음부·코너 Strut 보강'] },
        { t: '지반·지하수 대책', box: [ { h: '저면 개량', k: ['점성토: 압밀·탈수', '사질토: 다짐·약액주입'] }, { h: '지하수 제어', k: ['Well Point·Deep Well', '이음부 LW·SGR 차수'] } ],
          to: '수압 저감·토사 유출 방지' },
        { t: '시공관리 대책', fig: F.step, pts: ['단계 굴착 0.5~1m 이내, 과굴착 금지', '버팀보 선행재하 설계축력 50% 내외', '앵커 강도 70~80% 확보 후 긴장'] },
        { t: '계측·붕괴 대응', fig: F.monitor, steps: ['계측기 설치', '실시간 Monitoring', '이상 징후 시 즉시 대응'],
          pts: ['지반·지하수·흙막이 계측', '흙막이 해체 시까지 지속'] }
      ] }
    ],
    end: '착공 전 설계도면을 지반·구조·시공성 측면에서 정밀 검토하고 붕괴 유형별 대책과 계측관리로 흙막이 안전성 확보'
  }
  ] };
})();
