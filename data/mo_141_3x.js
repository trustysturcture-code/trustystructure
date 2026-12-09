// 311 종합 답안 — 말뚝파손 원인 및 방지대책 (여러 답안지 종합)  형식: data/SCHEMA_WR.md (full: true)
(function () {
var g = window.MO && window.MO['141-3']; if (!g) return;
var Z = {};
// 부위별 파손 형태 5종
Z.type = '<svg viewBox="0 0 300 150">' +
  '<rect x="15" y="24" width="30" height="86" class="conc"/><path d="M20,24 L24,40 M30,24 L30,38 M40,24 L36,38" class="rd"/>' +
  '<rect x="75" y="24" width="30" height="86" class="conc"/><path d="M75,44 L83,40 L91,46 L105,40" class="rd"/>' +
  '<rect x="135" y="24" width="30" height="86" class="conc"/><path d="M135,64 L165,62 M135,76 L165,74" class="rd"/>' +
  '<rect x="195" y="24" width="30" height="86" class="conc"/><path d="M203,50 L205,92 M215,48 L213,96" class="rd"/>' +
  '<rect x="255" y="24" width="30" height="86" class="conc"/><path d="M270,110 L262,84 M270,110 L280,86" class="rd"/>' +
  '<text x="150" y="14" text-anchor="middle" class="s2">말뚝머리 · 중간부 · 선단</text>' +
  '<text x="30" y="130" text-anchor="middle" class="s2">두부파손</text>' +
  '<text x="90" y="130" text-anchor="middle" class="s2">전단파괴</text>' +
  '<text x="150" y="130" text-anchor="middle" class="s2">횡균열</text>' +
  '<text x="210" y="130" text-anchor="middle" class="s2">종균열</text>' +
  '<text x="270" y="130" text-anchor="middle" class="s2 r">선단분할</text>' +
  '</svg>';
// 장비 원인
Z.equip = '<svg viewBox="0 0 300 150">' +
  '<rect x="40" y="10" width="50" height="24" class="bx3"/>' +
  '<line x1="65" y1="38" x2="65" y2="80" class="ar"/>' +
  '<rect x="40" y="84" width="50" height="8" class="bx2"/>' +
  '<rect x="50" y="94" width="30" height="54" class="conc"/><path d="M54,94 L58,108 M74,94 L70,106" class="rd"/>' +
  '<text x="100" y="28" class="s2">Hammer W</text>' +
  '<text x="100" y="64" class="s2">낙하고 H</text>' +
  '<text x="180" y="64" class="r">F = W·H</text>' +
  '<text x="100" y="98" class="s2">Cushion 부족</text>' +
  '<text x="100" y="134" class="s2 r">두부 압괴</text>' +
  '</svg>';
// 이음 축선 일치·불일치
Z.axis = '<svg viewBox="0 0 300 150">' +
  '<rect x="40" y="15" width="40" height="55" class="conc"/><rect x="40" y="72" width="40" height="55" class="conc"/>' +
  '<line x1="60" y1="8" x2="60" y2="132" class="ln2 dash"/>' +
  '<rect x="180" y="15" width="40" height="55" class="conc"/><rect x="190" y="72" width="40" height="55" class="conc"/>' +
  '<line x1="200" y1="8" x2="200" y2="70" class="ln2 dash"/><line x1="210" y1="72" x2="210" y2="132" class="ln2 dash"/>' +
  '<line x1="176" y1="71" x2="234" y2="71" class="rd"/>' +
  '<text x="60" y="146" text-anchor="middle" class="s2">축선 일치</text>' +
  '<text x="205" y="146" text-anchor="middle" class="s2 r">축선 불일치</text>' +
  '<text x="100" y="75" class="s2">이음부</text>' +
  '<text x="238" y="75" class="s2 r">→ 휨 파손</text>' +
  '</svg>';
// 지반 원인
Z.soil = '<svg viewBox="0 0 300 150">' +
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
// 시항타
Z.trial = '<svg viewBox="0 0 300 150">' +
  '<rect x="18" y="40" width="134" height="20" class="bx"/>' +
  '<line x1="10" y1="76" x2="160" y2="76" class="ln"/>' +
  '<line x1="40" y1="60" x2="40" y2="126" class="ln2"/><line x1="85" y1="60" x2="85" y2="134" class="ln2"/><line x1="130" y1="60" x2="130" y2="122" class="ln2"/>' +
  '<text x="85" y="30" text-anchor="middle" class="s2">15m · 15m</text>' +
  '<text x="178" y="40" class="s2">1,500㎡ → 2본</text>' +
  '<text x="178" y="66" class="s2">3,000㎡ → 3본</text>' +
  '<text x="178" y="100" class="s2 r">최종관입량 기준</text>' +
  '<text x="10" y="146" class="s2">설계 동일 조건 · 연속 항타</text>' +
  '</svg>';
// 운반 2점 지지
Z.lift = '<svg viewBox="0 0 300 150">' +
  '<rect x="30" y="80" width="240" height="26" class="conc"/>' +
  '<circle cx="150" cy="26" r="4" class="rf"/>' +
  '<line x1="78" y1="80" x2="150" y2="30" class="ln"/><line x1="222" y1="80" x2="150" y2="30" class="ln"/>' +
  '<line x1="30" y1="120" x2="78" y2="120" class="ln2"/><line x1="222" y1="120" x2="270" y2="120" class="ln2"/>' +
  '<text x="10" y="20" class="s2">2단 이하 적재</text>' +
  '<text x="170" y="30" class="s2 r">2점 지지</text>' +
  '<text x="40" y="138" class="s2">0.2ℓ</text>' +
  '<text x="232" y="138" class="s2">0.2ℓ</text>' +
  '</svg>';
// 타격에너지 단계별 증가
Z.energy = '<svg viewBox="0 0 300 150">' +
  '<line x1="40" y1="130" x2="280" y2="130" class="ar"/><line x1="40" y1="130" x2="40" y2="10" class="ar"/>' +
  '<polyline points="40,115 90,115 100,90 150,90 160,65 210,65 220,40 270,40" fill="none" class="rd"/>' +
  '<text x="46" y="16" class="s2">타격에너지</text>' +
  '<text x="65" y="146" text-anchor="middle" class="s2">매립층</text>' +
  '<text x="125" y="146" text-anchor="middle" class="s2">풍화토</text>' +
  '<text x="185" y="146" text-anchor="middle" class="s2">풍화암</text>' +
  '<text x="262" y="120" class="s2">심도</text>' +
  '</svg>';
// Cushion·Pile Cap
Z.cush = '<svg viewBox="0 0 300 150">' +
  '<rect x="100" y="6" width="80" height="22" class="bx3"/>' +
  '<path d="M90,56 L90,34 L190,34 L190,56" class="ln"/>' +
  '<rect x="96" y="38" width="88" height="12" class="bx2"/>' +
  '<rect x="115" y="56" width="50" height="90" class="conc"/>' +
  '<line x1="10" y1="118" x2="290" y2="118" class="ln"/>' +
  '<text x="190" y="22" class="s2">Hammer</text>' +
  '<text x="10" y="46" class="s2">Pile Cap</text>' +
  '<text x="196" y="50" class="s2">Cushion 100mm</text>' +
  '<text x="10" y="80" class="s2">합판 2겹</text>' +
  '<text x="172" y="96" class="s2 r">1/2 압축 시 교체</text>' +
  '</svg>';
// 상·하부 Plate 보강
Z.plate = '<svg viewBox="0 0 300 150">' +
  '<rect x="110" y="20" width="50" height="126" class="conc"/>' +
  '<rect x="112" y="22" width="46" height="28" class="bx"/><rect x="112" y="110" width="46" height="28" class="bx"/>' +
  '<line x1="175" y1="22" x2="175" y2="50" class="ln2"/><line x1="175" y1="110" x2="175" y2="138" class="ln2"/>' +
  '<text x="182" y="40" class="s2">300mm</text>' +
  '<text x="182" y="128" class="s2">300mm</text>' +
  '<text x="182" y="84" class="s2 r">9mm Plate 보강</text>' +
  '<text x="60" y="40" class="s2">두부</text>' +
  '<text x="60" y="128" class="s2">선단</text>' +
  '</svg>';
// 수직도·위치오차
Z.vert = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="30" x2="130" y2="30" class="ln"/>' +
  '<rect x="50" y="22" width="18" height="100" class="conc"/><line x1="59" y1="22" x2="80" y2="122" class="ln2 dash"/>' +
  '<text x="10" y="142" class="s2 r">경사 ℓ/50 이하</text>' +
  '<circle cx="210" cy="56" r="20" class="bx"/><circle cx="226" cy="74" r="20" class="ln2 dash"/>' +
  '<line x1="210" y1="56" x2="226" y2="74" class="rd"/>' +
  '<text x="150" y="122" class="s2 r">위치 D/4·100mm 중 큰값</text>' +
  '<text x="150" y="142" class="s2">경타 후 두부 확인</text>' +
  '</svg>';
// 이음부 정밀도
Z.joint = '<svg viewBox="0 0 300 150">' +
  '<rect x="60" y="10" width="40" height="62" class="conc"/><rect x="62" y="74" width="40" height="62" class="conc"/>' +
  '<line x1="56" y1="73" x2="106" y2="73" class="rd"/>' +
  '<text x="120" y="40" class="s2 r">편심 2mm 이내</text>' +
  '<text x="120" y="78" class="s2">용접(볼트) 이음</text>' +
  '<text x="120" y="116" class="s2">개선 2mm·루트 4mm</text>' +
  '<text x="120" y="140" class="s2">수직도·맞댐 확인</text>' +
  '</svg>';
// Rebound Check
Z.reb = '<svg viewBox="0 0 300 150">' +
  '<line x1="30" y1="130" x2="200" y2="130" class="ar"/><line x1="30" y1="130" x2="30" y2="10" class="ar"/>' +
  '<polyline points="34,120 50,108 52,114 80,96 82,102 110,84 112,90 140,74 142,80 170,64 172,70 190,60" fill="none" class="rd"/>' +
  '<text x="34" y="20" class="s2">관입량</text>' +
  '<text x="120" y="146" class="s2">타격횟수</text>' +
  '<text x="200" y="56" class="s2">리바운드량</text>' +
  '<text x="200" y="86" class="s2 r">S = 총관입/10</text>' +
  '</svg>';
// PDA 계측
Z.pda = '<svg viewBox="0 0 300 150">' +
  '<circle cx="80" cy="75" r="45" class="bx"/>' +
  '<rect x="72" y="24" width="16" height="10" class="bx3"/><rect x="72" y="116" width="16" height="10" class="bx3"/>' +
  '<text x="80" y="80" text-anchor="middle" class="s2">Pile</text>' +
  '<text x="140" y="34" class="s2">변형률계·가속도계</text>' +
  '<text x="140" y="60" class="s2">180° 간격 설치</text>' +
  '<text x="140" y="96" class="s2">→ 항타응력 분석</text>' +
  '<text x="140" y="130" class="s2 r">PDAM 자동 기록</text>' +
  '</svg>';
// 중장비 접근 금지
Z.equipOff = '<svg viewBox="0 0 300 150">' +
  '<line x1="10" y1="70" x2="290" y2="70" class="ln"/>' +
  '<rect x="30" y="60" width="16" height="80" class="conc"/><rect x="80" y="60" width="16" height="80" class="conc"/><rect x="130" y="60" width="16" height="80" class="conc"/>' +
  '<rect x="190" y="30" width="70" height="26" class="bx3"/>' +
  '<circle cx="205" cy="62" r="6" class="rf"/><circle cx="245" cy="62" r="6" class="rf"/>' +
  '<rect x="200" y="70" width="16" height="70" class="conc"/><path d="M204,72 L212,86" class="rd"/>' +
  '<text x="20" y="20" class="s2 r">장비 진입 금지</text>' +
  '<text x="110" y="44" class="s2">신호수</text>' +
  '<text x="222" y="100" class="s2 r">두부 손상</text>' +
  '</svg>';
// 파손 시 보강
Z.fix = '<svg viewBox="0 0 300 150">' +
  '<rect x="30" y="30" width="36" height="110" class="conc"/><path d="M36,30 L40,48 M58,30 L54,46" class="rd"/>' +
  '<line x1="22" y1="56" x2="74" y2="56" class="rd dash"/>' +
  '<line x1="90" y1="80" x2="130" y2="80" class="ar"/>' +
  '<rect x="150" y="20" width="110" height="40" class="bx"/>' +
  '<rect x="187" y="60" width="36" height="80" class="conc"/>' +
  '<line x1="195" y1="30" x2="195" y2="90" class="ln2"/><line x1="215" y1="30" x2="215" y2="90" class="ln2"/>' +
  '<text x="8" y="20" class="s2">균열 하단 절단</text>' +
  '<text x="165" y="14" class="s2">내림기초</text>' +
  '<text x="232" y="100" class="s2 r">철근 보강</text>' +
  '</svg>';

var it = { no: 311, full: true, topic: '말뚝파손', ss: 18,
  q: '건축물의 말뚝기초에서 발생하는 말뚝 파손원인 및 방지대책에 대하여 설명하시오.',
  src: '종합 답안 (전문가 손답안 · 스터디 우수답안 · 합격자 답안 요약)',
  tip: '응력파 Mechanism+원인 3분류 → 부위별 형태 → 시공 전·중·후 대책 수치 → 파손 시 보강',
  key: ['압축파·반사 인장파', '두부파손 약 70%', '편타·과잉 항타', '시항타 1,500㎡ 2본', '경사 ℓ/50', 'Cushion 1/2 압축 교체', 'Rebound Check', 'PDA·PIT'],
  wwh: ['말뚝 파손', '지지력·내구성 확보', '장비·말뚝·지반 관리'],
  flow: ['지반조사·공법 선정', '시항타·기준 설정', '본항타 관리', 'Rebound Check·PDA', '건전도 확인·보강'],
  figT: '말뚝파손 Mechanism (응력파)',
  svg: '<svg viewBox="0 0 480 280">' +
    '<rect x="20" y="70" width="440" height="200" class="soil"/>' +
    '<line x1="20" y1="70" x2="460" y2="70" class="ln"/>' +
    '<line x1="20" y1="135" x2="460" y2="135" class="ln2 dash"/><line x1="20" y1="180" x2="460" y2="180" class="ln2 dash"/>' +
    '<rect x="200" y="8" width="60" height="26" class="bx3"/><rect x="205" y="36" width="50" height="8" class="bx2"/>' +
    '<rect x="215" y="46" width="30" height="204" class="conc"/>' +
    '<path d="M220,46 L224,60 M232,46 L232,58 M240,46 L236,60" class="rd"/>' +
    '<path d="M215,154 L225,160 L235,154 L245,160" class="rd"/>' +
    '<circle cx="238" cy="257" r="8" class="rf"/>' +
    '<line x1="195" y1="60" x2="195" y2="225" class="ar"/>' +
    '<line x1="265" y1="225" x2="265" y2="140" class="ar"/>' +
    '<text x="130" y="28">Hammer</text>' +
    '<text x="140" y="46" class="s2">Cushion</text>' +
    '<text x="125" y="110">압축파</text>' +
    '<text x="280" y="215">반사 인장파</text>' +
    '<text x="30" y="163">연약층</text>' +
    '<text x="280" y="62" class="r">두부 압괴</text>' +
    '<text x="280" y="164" class="r">횡균열</text>' +
    '<text x="280" y="258">선단 전석층</text>' +
    '<text x="370" y="62" class="n">①</text><text x="340" y="164" class="n">②</text><text x="380" y="258" class="n">③</text>' +
    '</svg>',
  read: '①압축파가 두부에 집중해 두부 압괴 → ②선단 반사 인장파로 연약층 구간 횡균열 → ③전석층에서 선단 파손',
  code: '원인 장·말·지 / 전(조·시·자) 중(해·쿠·보·수·이·리·P) 후(금·건·보)',
  ov: ['① 말뚝 파손은 타격 시 응력파가 허용응력을 넘어 두부·중간부·선단에 균열·파손이 생기는 하자',
       '② 파손의 약 70%가 두부 → 장비·말뚝·지반 원인 파악 후 시공 전·중·후 관리'],
  tree: { h: '말뚝파손 원인', cols: [
      { h: '장비', k: ['Hammer 중량·낙하고', '과잉 항타·편타', 'Cushion 두께 부족'] },
      { h: '말뚝', k: ['강도 부족', '이음 축선 불일치', '수직도 불량'] },
      { h: '지반', k: ['전석층·장애물', '경사 지지층', '연약층 인장파'] }],
    to: '장비·말뚝·지반 원인별 시공 전·중·후 대책 수립' },
  blocks: [
    { h: '말뚝파손의 형태', subs: [
      { t: '부위별 파손 형태', fig: Z.type,
        pts: ['말뚝머리: 두부파손·전단파괴', '중간부: 횡방향·종방향 균열', '선단: 전석층 → 선단 분할'] },
      { t: '형태별 주요 원인',
        box: [ { h: '두부', k: ['편심 항타', '타격에너지 과다'] }, { h: '중간부', k: ['반사 인장파', '편타 휨응력'] }, { h: '선단', k: ['전석층', '말뚝 강도 부족'] } ],
        to: '파손 → 지지력 저하·부등침하·균열' }
    ] },
    { h: '말뚝파손의 원인 (상세)', subs: [
      { t: '장비: 해머·Cushion', fig: Z.equip,
        pts: ['Hammer 중량·낙하고 과다', 'Cushion 두께 부족 → 응력집중', '편타 → 두부 모서리 파손'] },
      { t: '말뚝: 이음 축선', fig: Z.axis,
        pts: ['이음 축선 불일치 → 중간부 파손', '강도 부족·운반 중 손상'] },
      { t: '지반: 전석·경사', fig: Z.soil,
        pts: ['전석층·장애물 → 선단 편심', '경사 지지층 → 선단 밀림·휨'] }
    ] },
    { h: '방지대책 (시공 전)', subs: [
      { t: '지반조사·공법 선정',
        steps: ['토질주상도: N값·지층 분포', '추가 Boring: 전석층·경사지반', '공법: 타격·압입·Pre-boring'] },
      { t: '시항타 기준 준수', fig: Z.trial,
        pts: ['설계와 동일 조건·중단 없이 연속', 'Hammer·낙하고·최종관입량 결정'] },
      { t: '자재 검수·운반·적재', fig: Z.lift,
        pts: ['반입 시 균열 검사·불합격품 반출', '2단 이하 적재·끝단 쐐기', '인양 시 0.2ℓ 지점 2점 지지'] }
    ] },
    { h: '방지대책 (시공 중: 장비·두부)', subs: [
      { t: '타격에너지 관리', fig: Z.energy,
        pts: ['적정 Hammer 용량·낙하고 관리', '지층별 타격에너지 단계적 증가', '총 타격횟수 PHC 3,000회 이내'] },
      { t: 'Cushion·Pile Cap', fig: Z.cush,
        pts: ['Pile Cap(강재)+합판 Cushion', '매 1본마다 두께·편마모 점검', '합판 1/2 압축·해머쿠션 25% 감소 시 교체'] },
      { t: '두부·선단 보강', fig: Z.plate,
        pts: ['상·하부 300mm 9mm Plate 보강', '전석층: 선단 Shoe 보강'] }
    ] },
    { h: '방지대책 (시공 중: 정밀도·기록)', subs: [
      { t: '수직도·위치오차', fig: Z.vert,
        pts: ['경사도 ℓ/50 이하', '위치오차 D/4·100mm 중 큰 값 이하', '경타 1회 후 Hammer·두부 수직 확인'] },
      { t: '이음부 시공 정밀도', fig: Z.joint,
        pts: ['수직도·맞댐 확인 후 용접(볼트)', '개선 2mm·루트간격 4mm 이하', '편심오차 2mm 이내'] },
      { t: 'Rebound Check', fig: Z.reb,
        pts: ['토질별 10~20회 타격 평균 관입량', 'PHC 최종관입량 5mm 이상', '기록 = 관입량·파손 여부 증거'] },
      { t: 'PDA·PDAM 계측', fig: Z.pda,
        pts: ['변형률계·가속도계 180° 간격', '항타응력 분석 → 본항타 기준', 'PDAM: 최종관입량·파손 확인'] }
    ] },
    { h: '시공 후 관리 및 파손 시 조치', subs: [
      { t: '중장비 접근 금지', fig: Z.equipOff,
        pts: ['항타 완료 구간 진입 금지·신호수', '공삭공 레벨 관리·소형장비 굴착'] },
      { t: '말뚝 건전성 확인',
        box: [ { h: '기성 말뚝', k: ['동재하(초기·재항타)', '정재하시험'] }, { h: '현장타설 말뚝', k: ['건전도 시험(PIT)', '양방향 재하시험'] } ],
        to: '시험 결과로 결함 여부 판정' },
      { t: '파손 시 보강 조치', fig: Z.fix,
        pts: ['균열 하단까지 절단 → 철근 보강', '깊은 두부파손: 내림기초', '중파·위치오차 150mm 이상: 보강타'] }
    ] }
  ],
  end: '말뚝파손은 시항타 기준·Cushion 교체·수직도·Rebound Check로 예방하고 파손 시 보강타·기초보강으로 지지력 확보'
};
var i = g.items.findIndex(function (x) { return x.no === 311; }); if (i >= 0) g.items[i] = it; else g.items.push(it);
})();
