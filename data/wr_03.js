// 빠른 답안 (답안지 그대로 보고 쓰기) — 그룹 3: 서술 41~60 · 형식: data/SCHEMA_WR.md
window.WR = window.WR || { s: {} };
Object.assign(window.WR.s, {
41: {
  ov: ['① 노출콘크리트는 탈형 후 별도 마감 없이 콘크리트면 자체를 마감으로 쓰는 콘크리트', '② Mock-up으로 품질기준 확정 후 거푸집·철근·타설 단계별 관리로 미관·내구성 확보'],
  tree: { h: '하자 원인', cols: [
      { h: '거푸집', k: ['합판 나누기 불량', 'Paste 누출', '박리제 얼룩'] },
      { h: '철근', k: ['피복 부족', '결속선 녹물', '사보강근 누락'] },
      { h: '타설·양생', k: ['Cold Joint', '재료분리·곰보', '색상 불균일'] }],
    to: '거푸집·철근·타설 전 과정 품질이 곧 마감면' },
  blocks: [
    { h: '거푸집 설치 시 유의사항', subs: [
      { t: '합판 나누기 기준',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="16" y="16" width="168" height="120" class="bx"/>' +
          '<line x1="72" y1="16" x2="72" y2="136" class="ln2 dash"/><line x1="128" y1="16" x2="128" y2="136" class="ln2 dash"/>' +
          '<line x1="16" y1="56" x2="184" y2="56" class="ln2 dash"/><line x1="16" y1="96" x2="184" y2="96" class="ln2 dash"/>' +
          '<rect x="82" y="64" width="36" height="26" class="bx2"/>' +
          '<line x1="100" y1="36" x2="24" y2="36" class="ar"/><line x1="100" y1="36" x2="176" y2="36" class="ar"/>' +
          '<line x1="160" y1="130" x2="160" y2="66" class="ar"/>' +
          '<text x="192" y="40" class="s2">수평: 중앙→양단</text>' +
          '<text x="192" y="84" class="s2">수직: 바닥→위</text>' +
          '<text x="192" y="128" class="s2 r">개구부 고려</text>' +
          '</svg>',
        pts: ['수평 중앙→양단, 수직 바닥→위', 'Shop Dwg로 개구부 위치 반영'] },
      { t: 'Paste 누출 방지',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="150" y="14" width="10" height="126" class="bx2"/>' +
          '<line x1="30" y1="78" x2="290" y2="78" class="ln"/>' +
          '<path d="M108,70 L146,62 L146,94 L108,86 Z" class="bx3"/>' +
          '<rect x="145" y="60" width="5" height="36" class="conc"/>' +
          '<text x="14" y="30" class="s2 r">Packing Tape</text><line x1="100" y1="36" x2="142" y2="58" class="ld"/>' +
          '<text x="96" y="134" text-anchor="middle" class="s2">Cone</text><line x1="104" y1="118" x2="122" y2="92" class="ld"/>' +
          '<text x="172" y="66" class="s2">Form Tie</text>' +
          '<text x="172" y="128" class="s2">거푸집(코팅합판)</text>' +
          '</svg>',
        pts: ['Cone·Form Tie 사이 Packing Tape', '거푸집 이음부 Film 부착'] },
      { t: '합판 등급·박리제',
        box: [ { h: '합판', k: ['코팅·필름 최상등급', '전용 1회 원칙'] }, { h: '박리제·모따기', k: ['박리제 원칙 미사용', '모따기 하지 않음'] } ],
        to: '표면 얼룩 방지·선형 미관 확보' }
    ] },
    { h: '철근 배근 시 유의사항', subs: [
      { t: '개구부 사보강근',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="105" y="42" width="90" height="60" class="bx"/>' +
          '<line x1="105" y1="42" x2="195" y2="102" class="ln2 dash"/><line x1="195" y1="42" x2="105" y2="102" class="ln2 dash"/>' +
          '<line x1="88" y1="50" x2="113" y2="25" class="rd"/><line x1="187" y1="25" x2="212" y2="50" class="rd"/>' +
          '<line x1="88" y1="94" x2="113" y2="119" class="rd"/><line x1="187" y1="119" x2="212" y2="94" class="rd"/>' +
          '<text x="150" y="20" text-anchor="middle" class="s2">개구부</text>' +
          '<text x="218" y="118" class="s2 r">사보강근</text>' +
          '<text x="150" y="140" text-anchor="middle" class="s2">모서리 사인장 균열 방지</text>' +
          '</svg>',
        pts: ['개구부 모서리 사보강근 배근', '피복두께 준수'] },
      { t: '트레미관·녹물 방지',
        box: [ { h: '트레미관', k: ['설치 위치 고려 배근', '피복두께 확보'] }, { h: '결속선', k: ['스테인리스 결속선', '내부 방향 시공'] } ],
        to: '녹물 오염·피복 부족 방지' }
    ] },
    { h: '타설·양생 시 유의사항', subs: [
      { t: '연속타설·다짐',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="120" y1="20" x2="120" y2="140" class="ln"/><line x1="176" y1="20" x2="176" y2="140" class="ln"/>' +
          '<rect x="121" y="104" width="54" height="36" class="conc"/>' +
          '<rect x="143" y="8" width="10" height="90" class="bx2"/>' +
          '<line x1="190" y1="58" x2="190" y2="102" class="ar"/>' +
          '<text x="196" y="86" class="s2 r">1.5m 이내</text>' +
          '<text x="20" y="30" class="s2">트레미관</text><line x1="74" y1="26" x2="140" y2="22" class="ld"/>' +
          '<text x="20" y="128" class="s2">연속타설</text>' +
          '<text x="196" y="130" class="s2">고주파 진동기</text>' +
          '</svg>',
        pts: ['동일 공장·재료로 색상 균일', '타설 높이 1.5m 이내, 연속타설'] },
      { t: '해체·보양',
        steps: ['해체: 모서리 파손 방지', '양생: 살수·양생포 보양', '마감: 표면코팅·발수제'] }
    ] }
  ],
  end: '노출콘크리트는 시공 과정 품질이 그대로 마감면이므로 Mock-up 기준 확정과 단계별 관리로 미관·내구성 확보'
},
42: {
  ov: ['① 내진은 강성·인성으로 저항, 면진은 장주기화로 차단, 제진은 장치로 에너지 흡수', '② 형식별 원리에 맞는 정밀 시공과 장치 유지관리가 지진 성능을 좌우'],
  tree: { h: '구조형식 원리', cols: [
      { h: '내진', k: ['강성·인성 저항', 'Brace·전단벽', '부재 단면 증가'] },
      { h: '면진', k: ['지반 분리', '장주기화', '적층고무 LRB'] },
      { h: '제진', k: ['감쇠 증가', 'TMD·댐퍼', '풍진동 유효'] }],
    to: '용도·중요도에 맞게 형식 선정 후 정밀 시공' },
  blocks: [
    { h: '형식별 특징', subs: [
      { t: '응답 저감 원리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="132" x2="290" y2="132" class="ar"/><line x1="30" y1="132" x2="30" y2="10" class="ar"/>' +
          '<path d="M30,100 L60,30 L95,30 Q150,90 280,118" class="ln"/>' +
          '<path d="M30,110 L60,62 L95,62 Q150,104 280,124" class="bl dash"/>' +
          '<line x1="78" y1="30" x2="78" y2="132" class="ln2 dash"/><line x1="230" y1="112" x2="230" y2="132" class="ln2 dash"/>' +
          '<line x1="92" y1="84" x2="220" y2="84" class="ar"/>' +
          '<text x="36" y="20" class="s2">응답가속도</text>' +
          '<text x="286" y="148" text-anchor="end" class="s2">주기 T</text>' +
          '<text x="104" y="32" class="s2">내진</text>' +
          '<text x="226" y="96" class="s2 r">면진</text>' +
          '<text x="150" y="64" class="s2 r">장주기화</text>' +
          '<text x="150" y="128" class="s2 bl">제진(감쇠↑)</text>' +
          '</svg>',
        pts: ['면진: 장주기화 → 응답가속도 감소', '제진: 감쇠비 증가 → 응답 저감'] },
      { t: '장점·적용',
        box: [ { h: '내진', k: ['경제적', '일반 건축물'] }, { h: '면진', k: ['기능 유지 최고', '병원·전산센터'] }, { h: '제진', k: ['보강부재 적음', '초고층·리모델링'] } ],
        to: '건물 용도·중요도별 형식 선정' },
      { t: '공통 관리',
        steps: ['반입: 성능시험성적서 확인', '설치: 수평·정착 검측', '준공 후: 정기 점검·SHM'] }
    ] },
    { h: '시공 시 유의사항', subs: [
      { t: '내진 연성상세',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="120" y="10" width="40" height="130" class="bx"/>' +
          '<line x1="122" y1="22" x2="158" y2="22" class="ln2"/><line x1="122" y1="32" x2="158" y2="32" class="ln2"/><line x1="122" y1="42" x2="158" y2="42" class="ln2"/>' +
          '<line x1="122" y1="70" x2="158" y2="70" class="ln2"/><line x1="122" y1="100" x2="158" y2="100" class="ln2"/>' +
          '<line x1="122" y1="118" x2="158" y2="118" class="ln2"/><line x1="122" y1="128" x2="158" y2="128" class="ln2"/>' +
          '<path d="M158,42 L148,52" class="rd"/>' +
          '<text x="170" y="34" class="s2">띠철근</text>' +
          '<text x="170" y="56" class="s2 r">135° 갈고리</text>' +
          '<text x="20" y="34" class="s2">전단보강</text>' +
          '<text x="20" y="128" class="s2">접합부 연성</text>' +
          '</svg>',
        pts: ['하중 집중부 전단보강', '띠철근 135° 갈고리, 균형·연속 배치'] },
      { t: '면진장치 설치',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="132" x2="290" y2="132" class="ln"/>' +
          '<rect x="40" y="112" width="160" height="20" class="conc"/>' +
          '<rect x="60" y="96" width="20" height="16" class="bx3"/><rect x="160" y="96" width="20" height="16" class="bx3"/>' +
          '<rect x="50" y="30" width="140" height="66" class="bx"/>' +
          '<rect x="226" y="40" width="10" height="92" class="conc"/>' +
          '<line x1="192" y1="60" x2="224" y2="60" class="ar"/>' +
          '<path d="M190,84 Q200,76 210,84 Q220,92 230,84" class="bl"/>' +
          '<text x="120" y="68" text-anchor="middle" class="s2">건물</text>' +
          '<text x="120" y="108" text-anchor="middle" class="s2 r">적층고무</text>' +
          '<text x="242" y="56" class="s2">이격거리</text>' +
          '<text x="190" y="148" class="s2 bl">Flexible Joint</text>' +
          '</svg>',
        pts: ['장치 상·하부 Anchor·수평도 관리', '인접 구조물 이격거리·E/J 확보', '관통 배관 Flexible Joint'] },
      { t: '제진 댐퍼 설치',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="20" width="160" height="110" class="bx"/>' +
          '<line x1="60" y1="130" x2="122" y2="87" class="ln"/><line x1="158" y1="62" x2="220" y2="20" class="ln"/>' +
          '<rect x="122" y="62" width="36" height="25" class="bx3"/>' +
          '<path d="M60,130 L60,112 L78,130 Z" class="conc"/><path d="M220,20 L202,20 L220,38 Z" class="conc"/>' +
          '<text x="168" y="96" class="s2 r">댐퍼</text>' +
          '<text x="14" y="146" class="s2">Gusset 보강</text>' +
          '<text x="228" y="62" class="s2">점검구</text>' +
          '<text x="228" y="82" class="s2">교체 상세</text>' +
          '</svg>',
        pts: ['반입 시 성능시험성적서 확인', '정착부 Gusset 보강, 교체 상세'] }
    ] }
  ],
  end: '내진은 저항, 면진은 차단, 제진은 흡수로 응답을 줄이므로 용도별 선정과 장치 정밀 시공·유지관리 확보'
},
43: {
  ov: ['① PC공법은 공장 부재를 운반·조립하므로 운반 파손·조립 오차·접합 품질이 성능 좌우', '② 운반계획→반입검사→적치·인양→조립(Leveling)→접합의 단계별 관리 체계화'],
  tree: { h: '품질 저하 요인', cols: [
      { h: '운반·반입', k: ['운반 중 파손', '적치 휨균열', '반입검사 누락'] },
      { h: '조립', k: ['Anchor 위치 오차', 'Level·수직도', '임시 지지 미흡'] },
      { h: '접합', k: ['Grout 공극', '용접 결함', '접합부 누수'] }],
    to: '운반·조립·접합 단계별 관리로 일체성 확보' },
  blocks: [
    { h: '운반·반입 관리', subs: [
      { t: '운반 적재 방식',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="104" width="200" height="12" class="bx"/><rect x="222" y="80" width="40" height="36" class="bx"/>' +
          '<circle cx="50" cy="126" r="10" class="rf"/><circle cx="190" cy="126" r="10" class="rf"/>' +
          '<path d="M70,104 L100,40 L130,104" class="ln"/>' +
          '<rect x="88" y="46" width="8" height="58" class="conc"/><rect x="104" y="46" width="8" height="58" class="conc"/>' +
          '<rect x="146" y="84" width="64" height="8" class="conc"/><rect x="146" y="94" width="64" height="8" class="conc"/>' +
          '<text x="14" y="32" class="s2">A-Frame</text><line x1="56" y1="38" x2="84" y2="62" class="ld"/>' +
          '<text x="120" y="30" class="s2 r">벽판 세워서</text>' +
          '<text x="146" y="72" class="s2">슬래브 수평</text>' +
          '<text x="150" y="146" class="s2">완충재·결속</text>' +
          '</svg>',
        pts: ['벽판 A-Frame 세워서, 슬래브 수평', '지지점 = 설계 지지점, 완충재 결속'] },
      { t: '적치 받침목',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="132" x2="200" y2="132" class="ln"/>' +
          '<rect x="56" y="124" width="12" height="8" class="bx3"/><rect x="154" y="124" width="12" height="8" class="bx3"/><rect x="30" y="114" width="160" height="10" class="conc"/>' +
          '<rect x="56" y="106" width="12" height="8" class="bx3"/><rect x="154" y="106" width="12" height="8" class="bx3"/><rect x="30" y="96" width="160" height="10" class="conc"/>' +
          '<rect x="56" y="88" width="12" height="8" class="bx3"/><rect x="154" y="88" width="12" height="8" class="bx3"/><rect x="30" y="78" width="160" height="10" class="conc"/>' +
          '<line x1="62" y1="66" x2="62" y2="138" class="rd dash"/><line x1="160" y1="66" x2="160" y2="138" class="rd dash"/>' +
          '<text x="210" y="80" class="s2 r">상하 동일선</text>' +
          '<text x="210" y="112" class="s2">받침목</text>' +
          '<text x="30" y="44" class="s2">2점 지지 · 단수 제한</text>' +
          '</svg>',
        pts: ['2점 지지, 상하 동일선 배치', '적치 단수 제한 → 휨균열 방지'] },
      { t: '반입검사',
        box: [ { h: '부재', k: ['치수·휨·균열', '매입철물·Sleeve'] }, { h: '관리', k: ['QR 부재 표시', 'JIT 반입'] } ],
        to: '불량 부재 차단·현장 적치 최소화' }
    ] },
    { h: '부재 조립 관리', subs: [
      { t: '인양',
        fig: '<svg viewBox="0 0 300 150">' +
          '<circle cx="150" cy="16" r="5" class="rf"/>' +
          '<line x1="150" y1="20" x2="90" y2="92" class="ln"/><line x1="150" y1="20" x2="210" y2="92" class="ln"/>' +
          '<rect x="70" y="92" width="160" height="16" class="conc"/>' +
          '<path d="M132,42 Q150,50 168,42" class="rd"/>' +
          '<path d="M230,104 Q255,120 270,140" class="bl dash"/>' +
          '<text x="176" y="40" class="s2 r">달기각 60° 이하</text>' +
          '<text x="150" y="128" text-anchor="middle" class="s2">PC부재</text>' +
          '<text x="196" y="146" class="s2 bl">유도 로프</text>' +
          '</svg>',
        pts: ['달기각 60° 이하, 유도 로프', '순간풍속 10m/s 초과 시 중지'] },
      { t: 'Anchoring·Leveling',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="110" width="220" height="30" class="conc"/>' +
          '<rect x="96" y="102" width="16" height="8" class="bx3"/><rect x="188" y="102" width="16" height="8" class="bx3"/>' +
          '<rect x="112" y="102" width="76" height="8" class="bx2"/>' +
          '<rect x="90" y="96" width="120" height="6" class="bx"/>' +
          '<rect x="130" y="20" width="40" height="76" class="bx"/>' +
          '<line x1="20" y1="96" x2="84" y2="96" class="bl dash"/>' +
          '<text x="20" y="88" class="s2 bl">Level 측정</text>' +
          '<text x="214" y="96" class="s2">Shim Plate</text>' +
          '<text x="150" y="132" text-anchor="middle" class="s2">무수축 Mortar</text>' +
          '</svg>',
        pts: ['Shim Plate로 높이 조정', '주각 무수축 Mortar 충전·보양', '수직도 2방향 측정'] },
      { t: '조립 순서',
        steps: ['기둥: Anchoring·Leveling', '거더·보: 대칭 조립', '슬래브: 임시 지지 후 토핑'] }
    ] },
    { h: '접합 관리', subs: [
      { t: 'Wet·Dry·방수',
        box: [ { h: 'Wet', k: ['접합철근 이음', '무수축 Grout 충전'] }, { h: 'Dry', k: ['Embed Plate 위치', '용접 길이·두께'] }, { h: '방수', k: ['Back-up재+Sealing', '지붕 Sheet 보강'] } ],
        to: '접합부 일체성·수밀성 확보' }
    ] }
  ],
  end: 'PC공사는 운반·반입→조립→접합 관리가 연속되어야 하며 QR 이력관리·JIT 반입으로 품질·공기 확보'
},
44: {
  ov: ['① PC공법은 공장 생산 부재를 현장 조립, 접합부 품질이 구조 일체성·수밀성 결정', '② BIM 간섭검토와 Wet·Dry 접합부 단계별 관리로 요구성능 확보'],
  tree: { h: '접합부 요구성능', cols: [
      { h: '구조성능', k: ['강도·강성', '응력전달 연속성', '내진·연성'] },
      { h: '내구·수밀', k: ['내구성', '수밀·기밀성', '차음·내화성'] },
      { h: '시공·안전', k: ['시공성', '오차 조정성', '안전성'] }],
    to: '구조·수밀·시공성을 Wet·Dry 접합으로 확보' },
  blocks: [
    { h: 'PC공법의 종류', subs: [
      { t: '구조형식별',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="128" x2="290" y2="128" class="ln"/>' +
          '<rect x="15" y="40" width="70" height="88" class="bx"/><line x1="15" y1="84" x2="85" y2="84" class="ln"/><rect x="47" y="40" width="6" height="88" class="conc"/>' +
          '<line x1="120" y1="40" x2="120" y2="128" class="ln"/><line x1="180" y1="40" x2="180" y2="128" class="ln"/>' +
          '<line x1="114" y1="40" x2="186" y2="40" class="ln"/><line x1="114" y1="84" x2="186" y2="84" class="ln"/>' +
          '<rect x="215" y="40" width="70" height="44" class="bx"/><rect x="215" y="84" width="70" height="44" class="bx"/>' +
          '<text x="50" y="146" text-anchor="middle" class="s2">판식</text>' +
          '<text x="150" y="146" text-anchor="middle" class="s2">골조식</text>' +
          '<text x="250" y="146" text-anchor="middle" class="s2">상자식</text>' +
          '<text x="50" y="28" text-anchor="middle" class="s2 r">벽판 하중</text>' +
          '<text x="150" y="28" text-anchor="middle" class="s2 r">기둥·보</text>' +
          '<text x="250" y="28" text-anchor="middle" class="s2 r">Unit</text>' +
          '</svg>',
        pts: ['판식: 벽판 하중, 공동주택', '골조식: 기둥·보, 물류·주차장', '상자식: Unit, 모듈러'] },
      { t: '시공방식별',
        box: [ { h: 'Full PC', k: ['전 부재 PC'] }, { h: 'Half PC', k: ['토핑으로 일체화'] }, { h: '적층공법', k: ['층별 조립'] } ],
        to: '복합식(철골+PC): HPC·RPC 장스팬' }
    ] },
    { h: '접합부 시공 시 유의사항', subs: [
      { t: 'Wet Joint',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="70" width="110" height="40" class="bx"/><rect x="170" y="70" width="110" height="40" class="bx"/>' +
          '<rect x="130" y="70" width="40" height="40" class="conc"/>' +
          '<rect x="20" y="46" width="260" height="24" class="bx2"/>' +
          '<line x1="90" y1="96" x2="160" y2="96" class="rd"/><line x1="140" y1="100" x2="210" y2="100" class="rd"/>' +
          '<text x="150" y="38" text-anchor="middle" class="s2">토핑 Conc</text>' +
          '<text x="150" y="132" text-anchor="middle" class="s2">무수축 Grout</text>' +
          '<text x="16" y="132" class="s2 r">접합철근</text>' +
          '<text x="225" y="92" text-anchor="middle" class="s2">PC보</text>' +
          '</svg>',
        pts: ['Mortar 유출 방지, 밀실 충전', '토핑 전 Cotter 면 청소·습윤'] },
      { t: 'Dry Joint',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="10" width="40" height="122" class="bx"/>' +
          '<rect x="80" y="60" width="6" height="36" class="conc"/>' +
          '<rect x="96" y="60" width="170" height="36" class="bx"/>' +
          '<rect x="86" y="96" width="14" height="6" class="bx3"/>' +
          '<path d="M80,102 L110,102 L80,126 Z" class="bx2"/>' +
          '<path d="M86,60 L96,52 L96,60" class="rd"/>' +
          '<text x="100" y="30" class="s2">Embed Plate</text><line x1="100" y1="34" x2="86" y2="56" class="ld"/>' +
          '<text x="190" y="40" class="s2 r">용접 길이·두께</text>' +
          '<text x="120" y="122" class="s2">Bearing Pad</text>' +
          '<text x="60" y="148" text-anchor="middle" class="s2">PC 기둥</text>' +
          '</svg>',
        pts: ['Embed Plate 위치 정밀', '용접 길이·목두께 확보, 비파괴검사'] },
      { t: 'Anchoring·Leveling',
        steps: ['Anchor 홀 청소', '무수축 Mortar 충전·보온 양생', '인접 기둥 Level 측정'] },
      { t: '접합부 방수',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="40" width="110" height="70" class="conc"/><rect x="170" y="40" width="110" height="70" class="conc"/>' +
          '<rect x="130" y="40" width="40" height="9" class="bx3"/>' +
          '<circle cx="150" cy="58" r="7" class="bf"/>' +
          '<text x="150" y="26" text-anchor="middle" class="s2 r">Sealing</text>' +
          '<text x="186" y="134" class="s2">Back-up재</text><line x1="186" y1="124" x2="156" y2="64" class="ld"/>' +
          '<text x="75" y="134" text-anchor="middle" class="s2">PC 외벽</text>' +
          '<text x="290" y="26" text-anchor="end" class="s2">외부</text>' +
          '</svg>',
        pts: ['외벽 Back-up재 + Sealing 충전', '지붕 Slab 사이 Sheet 보강'] }
    ] },
    { h: '시공 전 관리', subs: [
      { t: '상세도·반입검사',
        box: [ { h: 'Shop Dwg·BIM', k: ['접합부 상세', '설비 간섭 검토'] }, { h: '반입검사', k: ['휨 l/360 이하', '균열·파손 육안'] } ],
        to: '조립시공상세도·제품제작도 사전 작성' }
    ] }
  ],
  end: 'PC공법은 접합부 시공관리가 품질을 결정하므로 구조·수밀·시공 성능을 단계별 기준으로 확보'
},
45: {
  ov: ['① 모듈러는 유닛을 공장에서 약 70% 이상 제작 후 현장 조립하는 OSC 공법', '② 종류별 특징에 맞게 선정, BIM·DfMA·JIT로 운송·접합부 과제 보완'],
  tree: { h: '장·단점', cols: [
      { h: '장점', k: ['공기 최대 30% 단축', '균일 공장 품질', '재활용 80% 이상'] },
      { h: '단점', k: ['초기 설비투자', '운송 크기 제약', '접합부 난이도'] },
      { h: '보완', k: ['BIM·DfMA', 'JIT 반입', '차음·내화 상세'] }],
    to: '공장 품질 + 현장 조립으로 공기단축·친환경' },
  blocks: [
    { h: '종류별 특징', subs: [
      { t: 'Unit Box(라멘식)',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="30" width="76" height="46" class="bx"/><rect x="110" y="30" width="76" height="46" class="bx"/><rect x="190" y="30" width="76" height="46" class="bx"/>' +
          '<rect x="30" y="80" width="76" height="46" class="bx"/><rect x="110" y="80" width="76" height="46" class="bx"/><rect x="190" y="80" width="76" height="46" class="bx"/>' +
          '<line x1="30" y1="30" x2="30" y2="126" class="rd"/><line x1="106" y1="30" x2="106" y2="126" class="rd"/>' +
          '<text x="30" y="22" class="s2 r">기둥·보 하중</text>' +
          '<text x="200" y="22" class="s2">평면 가변</text>' +
          '<text x="150" y="146" text-anchor="middle" class="s2">Box 적층 (라멘식)</text>' +
          '</svg>',
        pts: ['기둥·보로 구성된 Box 적층', '공간 가변성↑, 아파트·오피스텔'] },
      { t: '패널라이징(벽식)',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="110" width="160" height="10" class="conc"/>' +
          '<rect x="40" y="50" width="10" height="60" class="conc"/><rect x="190" y="50" width="10" height="60" class="conc"/>' +
          '<rect x="40" y="40" width="160" height="10" class="conc"/>' +
          '<rect x="236" y="50" width="10" height="60" class="bx3"/>' +
          '<line x1="230" y1="80" x2="206" y2="80" class="ar"/>' +
          '<text x="120" y="32" text-anchor="middle" class="s2">슬래브 패널</text>' +
          '<text x="120" y="84" text-anchor="middle" class="s2 r">벽체 하중 부담</text>' +
          '<text x="241" y="32" text-anchor="middle" class="s2">벽 패널</text>' +
          '<text x="120" y="142" text-anchor="middle" class="s2">현장 조립</text>' +
          '</svg>',
        pts: ['벽체·슬래브 패널 현장 조립', '운송 효율↑, 저·중층 기숙사'] },
      { t: 'In-fill',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="136" x2="290" y2="136" class="ln"/>' +
          '<rect x="30" y="20" width="8" height="116" class="conc"/><rect x="182" y="20" width="8" height="116" class="conc"/>' +
          '<rect x="30" y="20" width="160" height="6" class="conc"/><rect x="30" y="76" width="160" height="6" class="conc"/>' +
          '<rect x="44" y="84" width="130" height="50" class="bx"/>' +
          '<rect x="204" y="30" width="80" height="44" class="bx3"/>' +
          '<line x1="200" y1="52" x2="150" y2="52" class="ar"/>' +
          '<text x="110" y="114" text-anchor="middle" class="s2">Box Module</text>' +
          '<text x="244" y="92" text-anchor="middle" class="s2 r">Box 삽입</text>' +
          '<text x="96" y="44" text-anchor="middle" class="s2">RC·철골 골조</text>' +
          '<text x="244" y="122" text-anchor="middle" class="s2">선시공</text>' +
          '</svg>',
        pts: ['RC·철골 구조체 선시공 후 Box 삽입', '고층 가능, 주택·호텔·병원'] }
    ] },
    { h: '시공 Process·고려사항', subs: [
      { t: '시공 Process',
        steps: ['설계: BIM·DfMA', '공장제작 + 기초공사 병행', '운송·양중 설치', '조인트 마감·설비 연결'] },
      { t: '공기단축 원리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="30" width="50" height="18" class="bx"/><rect x="110" y="30" width="170" height="18" class="bx2"/>' +
          '<rect x="60" y="70" width="50" height="16" class="bx"/><rect x="60" y="92" width="90" height="16" class="bx3"/>' +
          '<rect x="150" y="70" width="60" height="38" class="bx2"/>' +
          '<line x1="210" y1="112" x2="210" y2="126" class="ln2 dash"/><line x1="280" y1="52" x2="280" y2="126" class="ln2 dash"/><line x1="212" y1="122" x2="278" y2="122" class="rd"/>' +
          '<text x="12" y="44" class="s2">일반</text>' +
          '<text x="12" y="104" class="s2">모듈러</text>' +
          '<text x="85" y="44" text-anchor="middle" class="s2">기초</text>' +
          '<text x="195" y="44" text-anchor="middle" class="s2">골조·마감</text>' +
          '<text x="85" y="83" text-anchor="middle" class="s2">기초</text>' +
          '<text x="105" y="105" text-anchor="middle" class="s2">공장제작</text>' +
          '<text x="180" y="94" text-anchor="middle" class="s2">설치</text>' +
          '<text x="246" y="142" text-anchor="middle" class="s2 r">최대 30% 단축</text>' +
          '</svg>',
        pts: ['공장제작·현장 기초공사 병행', '공기 최대 30% 단축'] },
      { t: '적용 시 고려',
        box: [ { h: '기술', k: ['BIM 간섭검토', 'JIT 반입'] }, { h: '성능', k: ['접합부 차음·내화', '고층 횡력 System'] }, { h: '제도', k: ['OSC 특별법(가칭)', '생산·인증제'] } ],
        to: '기술·제도 연계로 경쟁력 확보' }
    ] }
  ],
  end: '모듈러는 공기단축·품질 균일·친환경 효과가 크므로 종류별 선정과 BIM·DfMA·JIT·제도 정비 연계 필요'
},
46: {
  ov: ['① ITP는 철골 공장제작 공정별 검사항목·판정기준·입회 등급을 사전에 정한 계획서', '② Hold·Witness 운영으로 불량을 공장 단계에서 차단, 현장 재작업 방지'],
  tree: { h: '공정별 검사', cols: [
      { h: '재료·가공', k: ['Mill Sheet 대조', '절단·개선 정밀도', '구멍 위치·치수'] },
      { h: '조립·용접', k: ['WPS·WPQ 확인', '외관·Macro', 'UT·RT·MT·PT'] },
      { h: '도장·출하', k: ['표면처리·도막', '치수·변형 검사', '부재 표시·보양'] }],
    to: '공정별 검사점·판정기준 사전 확정' },
  blocks: [
    { h: '검사 목적·입회 등급', subs: [
      { t: 'ITP 공정 흐름',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="8" y="50" width="50" height="30" class="bx"/><rect x="66" y="50" width="50" height="30" class="bx"/><rect x="124" y="50" width="50" height="30" class="bx"/>' +
          '<rect x="182" y="50" width="50" height="30" class="bx3"/><rect x="240" y="50" width="52" height="30" class="bx"/>' +
          '<line x1="10" y1="98" x2="290" y2="98" class="ar"/>' +
          '<circle cx="149" cy="36" r="6" class="bf"/><circle cx="207" cy="36" r="6" class="rf"/>' +
          '<text x="33" y="70" text-anchor="middle" class="s2">원자재</text>' +
          '<text x="91" y="70" text-anchor="middle" class="s2">가공</text>' +
          '<text x="149" y="70" text-anchor="middle" class="s2">조립</text>' +
          '<text x="207" y="70" text-anchor="middle" class="s2">용접</text>' +
          '<text x="266" y="70" text-anchor="middle" class="s2">도장</text>' +
          '<text x="20" y="130" class="s2 r">● Hold: 입회 필수</text>' +
          '<text x="150" y="130" class="s2 bl">● Witness: 입회 통보</text>' +
          '</svg>',
        pts: ['용접 개선·본용접 NDT = Hold', '가조립·치수 검사 = Witness'] },
      { t: '입회 등급',
        box: [ { h: 'Hold', k: ['입회·승인 필수', '미입회 진행 금지'] }, { h: 'Witness', k: ['입회 통보', '불참 시 진행'] }, { h: 'Review', k: ['서류 검토', 'Mill Sheet·WPS'] } ],
        to: '등급별 입회로 공정 진행 통제' }
    ] },
    { h: '공정별 검사 및 시험', subs: [
      { t: '용접 전·중·후',
        steps: ['전: WPS·WPQ, 용접봉 건조', '중: 전류·층간온도·순서', '후: 외관·Macro·NDT'] },
      { t: '비파괴검사',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="60" width="122" height="40" class="bx"/><rect x="158" y="60" width="122" height="40" class="bx"/>' +
          '<path d="M140,60 L160,60 L154,100 L146,100 Z" class="conc"/>' +
          '<rect x="64" y="46" width="24" height="14" class="bx3"/>' +
          '<path d="M80,60 L146,90" class="rd dash"/>' +
          '<circle cx="150" cy="86" r="3" class="rf"/>' +
          '<rect x="20" y="112" width="260" height="6" class="bx2"/>' +
          '<text x="20" y="36" class="s2">UT 탐촉자</text>' +
          '<text x="180" y="40" class="s2">MT·PT: 표면</text>' +
          '<text x="186" y="88" class="s2 r">내부결함</text>' +
          '<text x="150" y="138" text-anchor="middle" class="s2 bl">RT 필름</text>' +
          '</svg>',
        pts: ['UT·RT: 내부결함', 'MT·PT: 표면결함'] },
      { t: '도막두께 검사',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="96" width="240" height="30" class="conc"/>' +
          '<rect x="30" y="86" width="240" height="10" class="bx3"/>' +
          '<rect x="130" y="36" width="40" height="40" class="bx"/><line x1="150" y1="76" x2="150" y2="86" class="ln"/>' +
          '<text x="180" y="52" class="s2">전자식 막두께계</text>' +
          '<text x="30" y="80" class="s2 r">도막</text>' +
          '<text x="150" y="146" text-anchor="middle" class="s2">강재 (표면처리 등급)</text>' +
          '</svg>',
        pts: ['표면처리 등급 확인', '설계 도막두께 이상'] },
      { t: '제품 치수 검사',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="60" width="240" height="20" class="bx"/>' +
          '<path d="M30,70 Q150,40 270,70" class="rd dash"/>' +
          '<line x1="30" y1="110" x2="270" y2="110" class="ar"/><line x1="270" y1="110" x2="30" y2="110" class="ar"/>' +
          '<text x="150" y="36" text-anchor="middle" class="s2 r">휨</text>' +
          '<text x="150" y="130" text-anchor="middle" class="s2">길이 L</text>' +
          '<text x="290" y="146" text-anchor="end" class="s2">비틀림·구멍 위치</text>' +
          '</svg>',
        pts: ['길이·휨·비틀림 허용차 이내', '구멍 위치 허용차 (KCS 14 31 10)'] }
    ] },
    { h: '불합격 시 조치', subs: [
      { t: 'NCR 처리',
        steps: ['NCR(부적합 보고) 발행', '원인 분석', '보수: Gouging 후 재용접', '재검사·기록'] }
    ] }
  ],
  end: 'ITP는 원자재~출하 검사점과 판정기준을 사전 확정해 결함을 공장에서 차단, Hold 입회·NCR 기록 철저'
},
47: {
  ov: ['① 주각부는 상부하중을 기초로 전달하는 부위로 앵커볼트 정밀도가 세우기 정밀도 결정', '② 규모·형식에 맞는 매입방법 선정, 시공 전·중·후 위치·Level 관리'],
  tree: { h: '매입방법', cols: [
      { h: '고정매입', k: ['타설 전 고정', '정밀도·강성 우수', '주요 구조물'] },
      { h: '가동매입', k: ['상부 Sleeve', '위치 미세조정', '소·중규모'] },
      { h: '나중매입', k: ['타설 후 천공', 'Grout 충전', '경미 구조물'] }],
    to: '구조물 규모·형식에 맞는 매입방법 선정' },
  blocks: [
    { h: '시공 전', subs: [
      { t: 'Shop Dwg 검토',
        box: [ { h: 'Shop Dwg', k: ['기초철근 간섭', 'Anchor 고정방법'] }, { h: '종합 고려', k: ['공장제작→운반', '현장설치'] } ],
        to: '시공 정밀도 확보·재시공 방지' },
      { t: '먹매김·Transit',
        fig: '<svg viewBox="0 0 300 150">' +
          '<path d="M60,40 L250,40 L230,120 L40,120 Z" class="bx"/>' +
          '<line x1="50" y1="80" x2="240" y2="80" class="ln2 dash"/><line x1="125" y1="40" x2="105" y2="120" class="ln2 dash"/><line x1="185" y1="40" x2="165" y2="120" class="ln2 dash"/>' +
          '<circle cx="115" cy="80" r="5" class="rf"/><circle cx="175" cy="80" r="5" class="rf"/>' +
          '<rect x="16" y="14" width="14" height="10" class="bx"/><path d="M23,24 L14,44 M23,24 L32,44" class="ln"/>' +
          '<rect x="264" y="104" width="14" height="10" class="bx"/><path d="M271,114 L262,134 M271,114 L280,134" class="ln"/>' +
          '<text x="40" y="20" class="s2">Transit 2방향</text>' +
          '<text x="196" y="24" class="s2">기준먹</text>' +
          '<text x="140" y="142" text-anchor="middle" class="s2 r">Anchor 위치 표시</text>' +
          '</svg>',
        pts: ['기준먹에 의한 Anchor 위치 표시', 'Transit 2방향 검측'] }
    ] },
    { h: '시공 중', subs: [
      { t: '위치 정밀도',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="60" x2="280" y2="60" class="ln2 dash"/>' +
          '<rect x="40" y="44" width="32" height="32" class="bx"/>' +
          '<rect x="200" y="44" width="32" height="32" class="bx2"/>' +
          '<rect x="210" y="56" width="32" height="32" class="bx3"/>' +
          '<line x1="56" y1="104" x2="216" y2="104" class="ar"/><line x1="216" y1="104" x2="56" y2="104" class="ar"/>' +
          '<line x1="254" y1="60" x2="254" y2="74" class="ar"/>' +
          '<text x="20" y="30" class="s2">기준선</text>' +
          '<text x="136" y="124" text-anchor="middle" class="s2">L</text>' +
          '<text x="20" y="146" class="s2">관리 ±3mm</text>' +
          '<text x="160" y="146" class="s2 r">한계 ±5mm</text>' +
          '</svg>',
        pts: ['위치 관리 ±3mm, 한계 ±5mm', '허용오차 내 관리로 구조내력 확보'] },
      { t: '고정 Frame·Template',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="60" y1="20" x2="60" y2="130" class="ln"/><line x1="190" y1="20" x2="190" y2="130" class="ln"/>' +
          '<rect x="60" y="40" width="130" height="6" class="bx3"/>' +
          '<path d="M105,30 L105,112 Q105,120 113,120" class="rd"/><path d="M145,30 L145,112 Q145,120 153,120" class="rd"/>' +
          '<rect x="80" y="70" width="90" height="60" class="bx"/>' +
          '<line x1="20" y1="130" x2="230" y2="130" class="ln"/>' +
          '<text x="200" y="40" class="s2">Template</text>' +
          '<text x="200" y="76" class="s2 r">Anchor Bolt</text>' +
          '<text x="200" y="116" class="s2">고정 Frame</text>' +
          '</svg>',
        pts: ['별도 고정 Frame에 용접 고정', '타설 시 Anchor 이동 방지'] },
      { t: 'Base Mortar',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="100" width="260" height="40" class="conc"/>' +
          '<rect x="125" y="88" width="50" height="12" class="bx3"/>' +
          '<rect x="80" y="82" width="140" height="6" class="bx"/>' +
          '<rect x="130" y="16" width="40" height="66" class="bx"/>' +
          '<line x1="96" y1="70" x2="96" y2="130" class="rd"/><line x1="204" y1="70" x2="204" y2="130" class="rd"/>' +
          '<path d="M30,100 L40,96 L50,100 L60,96 L70,100" class="ln2"/>' +
          '<text x="20" y="72" class="s2">Base Plate</text>' +
          '<text x="200" y="64" class="s2 r">무수축 Mortar</text>' +
          '<text x="150" y="124" text-anchor="middle" class="s2">Laitance 제거</text>' +
          '</svg>',
        pts: ['기초면 Laitance 제거·거칠게', '중심부 Padding 후 Level 확인'] }
    ] },
    { h: '시공 후', subs: [
      { t: 'Anchor 교정·보호',
        steps: ['휨 교정: a/D ≤ 1/6', '구멍 엇갈림: 메움 후 재천공', '나사부 Cap 보호·양생'] }
    ] }
  ],
  end: '구조물 특성에 맞는 매입방법 선정과 고정 Frame·허용오차 관리로 세우기 정밀도·구조 안전성 확보'
},
48: {
  ov: ['① 철골세우기는 주각→기둥→보 가조립 후 Plumbing으로 수정하고 본조립하는 공정', '② 세우기 계획(공법·장비)과 단계별 정밀도·풍속·추락 안전관리가 품질 좌우'],
  tree: { h: '세우기 과정', cols: [
      { h: '세우기 전', k: ['세우기 계획·장비', 'Anchor·Padding', '부재 반입 순서'] },
      { h: '세우기 중', k: ['기둥→보 순서', '가볼트 1/3·2개↑', 'Plumbing 수정'] },
      { h: '세우기 후', k: ['본조임·용접', '정밀도 검사', '도장·내화피복'] }],
    to: '순서대로 세우고 수정 후 본조립' },
  blocks: [
    { h: '세우기 과정', subs: [
      { t: '주각 Padding',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="104" width="260" height="36" class="conc"/>' +
          '<rect x="128" y="92" width="44" height="12" class="bx3"/>' +
          '<rect x="90" y="86" width="120" height="6" class="bx"/>' +
          '<rect x="135" y="20" width="30" height="66" class="bx"/>' +
          '<line x1="20" y1="86" x2="84" y2="86" class="bl dash"/>' +
          '<text x="20" y="78" class="s2 bl">Level 확보</text>' +
          '<text x="200" y="74" class="s2">Base Plate</text>' +
          '<text x="150" y="128" text-anchor="middle" class="s2 r">무수축 Mortar Padding</text>' +
          '</svg>',
        pts: ['중심부 무수축 Mortar Padding', 'Anchor 위치·Level 확인'] },
      { t: '기둥·보 가조립',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="136" x2="290" y2="136" class="ln"/>' +
          '<rect x="50" y="20" width="12" height="116" class="bx"/><rect x="230" y="20" width="12" height="116" class="bx"/>' +
          '<rect x="62" y="40" width="168" height="10" class="bx3"/>' +
          '<circle cx="70" cy="45" r="2.5" class="rf"/><circle cx="222" cy="45" r="2.5" class="rf"/>' +
          '<line x1="62" y1="30" x2="130" y2="136" class="bl dash"/>' +
          '<text x="56" y="14" text-anchor="middle" class="s2">기둥</text>' +
          '<text x="146" y="32" text-anchor="middle" class="s2">보(Girder)</text>' +
          '<text x="96" y="70" class="s2 r">가볼트 1/3↑</text>' +
          '<text x="140" y="120" class="s2 bl">임시 Wire</text>' +
          '</svg>',
        pts: ['기둥 세운 후 즉시 보 연결', '가볼트 1/3 이상·2개 이상'] },
      { t: '수정·본조립',
        steps: ['Plumbing·Spanning 수정', '고력볼트 본조임(중앙→단부)', '현장용접·정밀도 검사'] }
    ] },
    { h: '세우기 공법·장비', subs: [
      { t: '세우기 공법',
        box: [ { h: '수평 쌓기', k: ['층별', '정밀도 관리 용이'] }, { h: '수직 쌓기', k: ['Block·절별', '공기 단축'] }, { h: 'Lift-up', k: ['대공간 지붕'] } ],
        to: '공법별 장점에 맞게 세우기 순서 계획' },
      { t: '장비 양중',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="136" x2="290" y2="136" class="ln"/>' +
          '<rect x="70" y="30" width="12" height="106" class="bx"/>' +
          '<line x1="40" y1="30" x2="270" y2="30" class="ln"/>' +
          '<line x1="220" y1="30" x2="220" y2="80" class="ln2"/>' +
          '<rect x="200" y="80" width="40" height="12" class="bx3"/>' +
          '<line x1="76" y1="110" x2="220" y2="110" class="ar"/>' +
          '<text x="90" y="22" class="s2">Tower Crane</text>' +
          '<text x="148" y="128" text-anchor="middle" class="s2 r">양중 반경</text>' +
          '<text x="140" y="64" class="s2">부재 중량</text>' +
          '</svg>',
        pts: ['양중 반경·부재 중량 검토', '장비 지반 지지력 확인'] }
    ] },
    { h: '세우기 시 유의사항', subs: [
      { t: '수직도 관리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="130" x2="200" y2="130" class="ln"/>' +
          '<line x1="100" y1="20" x2="100" y2="130" class="ln2 dash"/>' +
          '<line x1="100" y1="130" x2="124" y2="20" class="ln"/>' +
          '<line x1="100" y1="14" x2="124" y2="14" class="ar"/>' +
          '<line x1="70" y1="20" x2="70" y2="130" class="ar"/>' +
          '<text x="56" y="80" class="s2">H</text>' +
          '<text x="130" y="20" class="s2">e</text>' +
          '<text x="150" y="70" class="s2 r">e ≤ H/1000</text>' +
          '<text x="150" y="94" class="s2 r">10mm 이하</text>' +
          '</svg>',
        pts: ['기둥 기울기 H/1000, 10mm 이하', '구획별 Plumbing 후 다음 절 진행'] },
      { t: '풍속·추락 안전',
        box: [ { h: '풍속', k: ['순간 10m/s 초과 중지'] }, { h: '추락', k: ['안전대·안전망', '추락방지 설비'] } ],
        to: '고소작업 안전 확보' }
    ] }
  ],
  end: 'Anchor·주각→가조립→Plumbing→본조립 순서와 정밀도·풍속·추락 관리로 공기·품질 확보'
},
49: {
  ov: ['① 철골 수직도 관리와 수정작업은 구조 안전성·품질과 직결, 누적오차 방지 필요', '② 단계별 계측·수정과 함께 Wire·고소작업의 풍속·추락 안전관리 병행'],
  tree: { h: '수직도 오차 요인', cols: [
      { h: '기초·주각', k: ['Anchor 오차', 'Padding 오차', '상층 누적'] },
      { h: '온도·접합', k: ['일사 온도 편차', '용접 수축', '볼트 조임 순서'] },
      { h: '수정', k: ['무리한 수정', '비탄성 변형', '2차 응력'] }],
    to: '계측→수정 반복으로 누적오차 차단' },
  blocks: [
    { h: '단계별 수직도 관리', subs: [
      { t: '측정 기둥 선정',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="20" width="240" height="110" class="bx"/>' +
          '<rect x="120" y="58" width="60" height="40" class="bx2"/>' +
          '<rect x="25" y="15" width="10" height="10" class="bx3"/><rect x="265" y="15" width="10" height="10" class="bx3"/>' +
          '<rect x="25" y="125" width="10" height="10" class="bx3"/><rect x="265" y="125" width="10" height="10" class="bx3"/>' +
          '<line x1="40" y1="34" x2="260" y2="34" class="rd dash"/><line x1="44" y1="30" x2="44" y2="120" class="rd dash"/>' +
          '<text x="150" y="82" text-anchor="middle" class="s2">Core</text>' +
          '<text x="150" y="50" text-anchor="middle" class="s2 r">피아노선</text>' +
          '<text x="150" y="148" text-anchor="middle" class="s2">외주 4귀 = 측정 기둥</text>' +
          '</svg>',
        pts: ['외주 4귀·Core 기둥 기준', '피아노선 이용 측정'] },
      { t: 'Spanning',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="24" x2="280" y2="24" class="rd dash"/>' +
          '<rect x="40" y="30" width="10" height="90" class="bx"/><rect x="110" y="30" width="10" height="90" class="bx"/>' +
          '<rect x="180" y="30" width="10" height="90" class="bx"/><rect x="250" y="30" width="10" height="90" class="bx"/>' +
          '<line x1="50" y1="104" x2="110" y2="104" class="ar"/><line x1="120" y1="104" x2="180" y2="104" class="ar"/><line x1="190" y1="104" x2="250" y2="104" class="ar"/>' +
          '<text x="20" y="16" class="s2 r">피아노선</text>' +
          '<text x="80" y="96" text-anchor="middle" class="s2">L</text>' +
          '<text x="150" y="140" text-anchor="middle" class="s2">기둥 간격 조정·오차 분산</text>' +
          '</svg>',
        pts: ['피아노선으로 기둥 간격 조정', '특정 구간 오차 집중 방지'] },
      { t: 'Plumbing',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="130" x2="280" y2="130" class="ln"/>' +
          '<rect x="120" y="20" width="14" height="110" class="bx"/>' +
          '<line x1="134" y1="30" x2="240" y2="130" class="ln2"/>' +
          '<rect x="198" y="88" width="16" height="10" class="bx3"/>' +
          '<rect x="30" y="80" width="16" height="12" class="bx"/><path d="M38,92 L28,128 M38,92 L48,128" class="ln"/>' +
          '<line x1="46" y1="86" x2="118" y2="40" class="bl dash"/>' +
          '<text x="170" y="34" class="s2">Wire Rope</text>' +
          '<text x="222" y="90" class="s2 r">턴버클</text>' +
          '<text x="20" y="70" class="s2 bl">트랜싯</text>' +
          '</svg>',
        pts: ['트랜싯·추·Laser로 수직도 확인', 'Wire Rope 12.5φ 이상·턴버클'] },
      { t: 'Data 반영',
        steps: ['블록별 수직 Data 기록', '다음 절 제작·세우기 반영', '본조립 후 재측정'] }
    ] },
    { h: '관리기준·수정 시 유의', subs: [
      { t: '허용오차',
        box: [ { h: '기둥 기울기', k: ['관리 H/1000·10mm', '한계 H/700·15mm'] }, { h: '건물 기울기', k: ['한계 H/2500+10mm', '50mm 이하'] } ],
        to: 'KCS 14 31 10 현장설치 허용차' },
      { t: '아침 계측',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="130" x2="280" y2="130" class="ln"/>' +
          '<circle cx="40" cy="36" r="14" class="rf"/>' +
          '<line x1="60" y1="46" x2="134" y2="74" class="ar"/>' +
          '<line x1="150" y1="130" x2="150" y2="20" class="ln2 dash"/>' +
          '<path d="M150,130 Q132,75 162,20" class="rd"/>' +
          '<text x="40" y="68" text-anchor="middle" class="s2 r">일사</text>' +
          '<text x="172" y="60" class="s2">한쪽 팽창 → 기울기</text>' +
          '<text x="172" y="110" class="s2 bl">아침 계측</text>' +
          '</svg>',
        pts: ['일사 온도 편차 → 측정값 왜곡', '해 뜨기 전·아침에 계측'] },
      { t: '수정작업 안전',
        box: [ { h: '풍속', k: ['10m/s 이상 중지', 'Wire 구역 통제'] }, { h: '고소', k: ['안전대·안전망', '낙하물 방지'] } ],
        to: '무리한 수정 금지 → 2차 응력 방지' }
    ] }
  ],
  end: '세우기→계측→Spanning·Plumbing 수정 반복과 Data 반영으로 누적오차 차단, 풍속·추락 안전 병행'
},
50: {
  ov: ['① 고력볼트 이음은 부재 간 마찰력으로 응력을 전달하므로 설계 축력 확보가 핵심', '② 1차 조임→금매김→본조임 절차와 토크·회전량 검사로 접합부 일체성 확보'],
  tree: { h: '조임 절차', cols: [
      { h: '1차 조임·금매김', k: ['중앙→단부 순서', 'M20·22 150N·m', '금매김 표시'] },
      { h: '본조임', k: ['토크관리법', '너트회전법', 'TS볼트'] },
      { h: '검사', k: ['토크 ±10%', '회전 120°±30°', '공회전 확인'] }],
    to: '절차·순서 준수로 설계 축력 확보' },
  blocks: [
    { h: '고력볼트 조임방법', subs: [
      { t: '조임 순서',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="20" width="160" height="110" class="bx"/>' +
          '<circle cx="60" cy="45" r="5" class="bf"/><circle cx="100" cy="45" r="5" class="bf"/><circle cx="140" cy="45" r="5" class="bf"/><circle cx="180" cy="45" r="5" class="bf"/>' +
          '<circle cx="60" cy="105" r="5" class="bf"/><circle cx="100" cy="105" r="5" class="bf"/><circle cx="140" cy="105" r="5" class="bf"/><circle cx="180" cy="105" r="5" class="bf"/>' +
          '<line x1="120" y1="75" x2="56" y2="75" class="ar"/><line x1="120" y1="75" x2="184" y2="75" class="ar"/>' +
          '<text x="120" y="146" text-anchor="middle" class="s2">중앙 → 단부</text>' +
          '<text x="210" y="50" class="s2">볼트군</text>' +
          '<text x="210" y="100" class="s2 r">1차 조임</text>' +
          '</svg>',
        pts: ['볼트군 중앙 → 단부 순서', '1차 조임 M20·22 150N·m'] },
      { t: '금매김',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="90" width="110" height="14" class="conc"/><rect x="55" y="66" width="40" height="24" class="bx"/><rect x="68" y="50" width="14" height="16" class="bx"/>' +
          '<line x1="75" y1="50" x2="75" y2="104" class="rd"/>' +
          '<rect x="170" y="90" width="110" height="14" class="conc"/><rect x="205" y="66" width="40" height="24" class="bx"/><rect x="218" y="50" width="14" height="16" class="bx"/>' +
          '<line x1="225" y1="50" x2="225" y2="66" class="rd"/><line x1="225" y1="90" x2="225" y2="104" class="rd"/><line x1="238" y1="66" x2="238" y2="90" class="rd"/>' +
          '<text x="20" y="30" class="s2 r">금매김</text>' +
          '<text x="75" y="126" text-anchor="middle" class="s2">1차 조임 후</text>' +
          '<text x="225" y="126" text-anchor="middle" class="s2">본조임 후</text>' +
          '<text x="225" y="146" text-anchor="middle" class="s2 r">회전 120°±30°</text>' +
          '</svg>',
        pts: ['볼트·너트·와셔·부재 일직선 표시', '공회전·본조임 여부 확인'] },
      { t: 'TS볼트',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="60" width="140" height="30" class="conc"/>' +
          '<rect x="122" y="38" width="16" height="62" class="bx"/>' +
          '<rect x="112" y="48" width="36" height="12" class="bx"/>' +
          '<rect x="112" y="90" width="36" height="10" class="bx"/>' +
          '<rect x="125" y="14" width="10" height="20" class="bx3"/>' +
          '<line x1="116" y1="36" x2="144" y2="36" class="rd dash"/>' +
          '<text x="150" y="24" class="s2">Pin Tail</text>' +
          '<text x="152" y="46" class="s2 r">파단 = 조임 완료</text>' +
          '<text x="20" y="130" class="s2">전용 렌치로 조임</text>' +
          '</svg>',
        pts: ['전용 렌치로 Pin Tail 파단까지', 'Pin Tail 파단 = 조임 완료'] }
    ] },
    { h: '검사방법', subs: [
      { t: '판정기준',
        box: [ { h: '토크관리법', k: ['평균 토크 ±10%'] }, { h: '너트회전법', k: ['120°±30° 이내'] }, { h: 'TS볼트', k: ['Pin Tail 파단'] } ],
        to: '금매김으로 공회전·누락 전수 확인' }
    ] },
    { h: '조임 시 유의사항', subs: [
      { t: '마찰면 처리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="50" width="240" height="14" class="conc"/>' +
          '<rect x="30" y="64" width="110" height="18" class="bx"/><rect x="160" y="64" width="110" height="18" class="bx"/>' +
          '<rect x="30" y="82" width="240" height="14" class="conc"/>' +
          '<line x1="70" y1="44" x2="70" y2="102" class="ln"/><line x1="100" y1="44" x2="100" y2="102" class="ln"/>' +
          '<line x1="200" y1="44" x2="200" y2="102" class="ln"/><line x1="230" y1="44" x2="230" y2="102" class="ln"/>' +
          '<line x1="30" y1="64" x2="270" y2="64" class="rd"/>' +
          '<text x="150" y="30" text-anchor="middle" class="s2 r">미끄럼계수 0.5 이상</text>' +
          '<text x="150" y="124" text-anchor="middle" class="s2">마찰면: 녹·도장·기름 제거</text>' +
          '</svg>',
        pts: ['미끄럼계수 0.5 이상 확보', '숏블라스트·그라인딩 처리'] },
      { t: '틈새·볼트구멍',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="48" width="260" height="12" class="conc"/>' +
          '<rect x="20" y="60" width="120" height="24" class="bx"/>' +
          '<rect x="160" y="60" width="120" height="6" class="bx3"/><rect x="160" y="66" width="120" height="18" class="bx"/>' +
          '<rect x="20" y="84" width="260" height="12" class="conc"/>' +
          '<text x="190" y="36" class="s2 r">Filler Plate</text>' +
          '<text x="20" y="36" class="s2">높이 차 1mm 초과</text>' +
          '<text x="150" y="122" text-anchor="middle" class="s2">구멍 엇갈림 2mm↓ Reamer</text>' +
          '</svg>',
        pts: ['높이 차 1mm 초과 시 Filler Plate', '구멍 엇갈림 2mm 이하 Reamer'] },
      { t: '기기·보관',
        box: [ { h: '기기', k: ['정밀도 ±3% 이내', '정기 교정'] }, { h: '보관', k: ['재사용 금지', '우천·결로 시 조임 금지'] } ],
        to: '토크계수 변동 방지' }
    ] }
  ],
  end: '1차 조임→금매김→본조임 절차와 토크·회전 기준 전수 확인, 마찰면·틈새 관리로 설계 축력 확보'
},
51: {
  ov: ['① 용접결함은 재료·기술·환경 불량으로 용접부에 생기는 표면·내부·형상 결함', '② 응력집중으로 내력·피로강도 저하 → 용접 전·중·후 관리와 비파괴검사 필요'],
  tree: { h: '결함 유형', cols: [
      { h: '표면결함', k: ['Crack·Pit', 'Crater', 'Fish eye'] },
      { h: '내부결함', k: ['Blow hole', 'Slag 혼입', '용입불량'] },
      { h: '형상결함', k: ['Under cut', 'Overlap', '각장 부족'] }],
    to: '재료·기술·환경 원인을 전·중·후로 차단' },
  blocks: [
    { h: '발생원인', subs: [
      { t: '원인 3요소',
        box: [ { h: '재료관리', k: ['용접봉 건조 불량', '모재 녹·유분'] }, { h: '작업기술', k: ['전류·전압 부적정', '운봉 불량'] }, { h: '시공환경', k: ['저온·강풍·우천', '구속 과다'] } ],
        to: '결함 → 응력집중 → 내력·피로강도 저하' },
      { t: 'Lamellar tearing',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="30" width="240" height="28" class="conc"/>' +
          '<rect x="140" y="58" width="20" height="80" class="bx"/>' +
          '<path d="M140,58 L128,58 L140,70 Z" class="rd"/><path d="M160,58 L172,58 L160,70 Z" class="rd"/>' +
          '<path d="M126,52 L136,52 L136,44 L148,44 L148,38 L162,38" class="rd"/>' +
          '<line x1="60" y1="66" x2="60" y2="22" class="ar"/>' +
          '<text x="200" y="24" class="s2">후판</text>' +
          '<text x="20" y="84" class="s2 bl">Z방향 수축</text>' +
          '<text x="176" y="90" class="s2 r">계단형 균열</text><line x1="180" y1="74" x2="160" y2="44" class="ld"/>' +
          '</svg>',
        pts: ['후판 T·십자 이음 판두께 방향', 'Z방향 수축응력 → 계단형 균열'] }
    ] },
    { h: '방지대책 (용접 전·중·후)', subs: [
      { t: '용접 전 관리',
        steps: ['WPS 작성·승인', 'WPQ 기량시험 합격자 투입', '용접봉 건조·모재 청소'] },
      { t: 'End Tab·개선 정밀도',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="30" width="180" height="40" class="bx"/><rect x="60" y="74" width="180" height="40" class="bx"/>' +
          '<line x1="40" y1="72" x2="260" y2="72" class="rd"/>' +
          '<rect x="36" y="56" width="24" height="32" class="bx3"/><rect x="240" y="56" width="24" height="32" class="bx3"/>' +
          '<text x="12" y="48" class="s2 r">End Tab</text>' +
          '<text x="150" y="20" text-anchor="middle" class="s2">개선각·Root 간격</text>' +
          '<text x="150" y="140" text-anchor="middle" class="s2">시·종단 결함 방지</text>' +
          '</svg>',
        pts: ['개선각·Root 간격 검사', 'End Tab 부착 → 시·종단 결함 방지'] },
      { t: '예열·운봉',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="100" width="260" height="20" class="conc"/>' +
          '<rect x="100" y="94" width="100" height="6" class="bx3"/>' +
          '<line x1="150" y1="96" x2="186" y2="30" class="ln"/>' +
          '<line x1="150" y1="96" x2="150" y2="30" class="ln2 dash"/>' +
          '<line x1="60" y1="80" x2="120" y2="80" class="ar"/>' +
          '<text x="192" y="44" class="s2 r">운봉각 10~20°</text>' +
          '<text x="150" y="140" text-anchor="middle" class="s2">예열: 양측 100mm</text>' +
          '<text x="20" y="70" class="s2">용접 진행</text>' +
          '</svg>',
        pts: ['용접선 양측 100mm 예열', '운봉각 10~20°·속도 일정', '층간 Slag 제거·방풍막'] },
      { t: '용접 후 검사',
        fig: '<svg viewBox="0 0 300 150">' +
          '<path d="M20,60 L130,60 L142,110 L20,110 Z" class="bx"/><path d="M280,60 L170,60 L158,110 L280,110 Z" class="bx"/>' +
          '<path d="M130,60 L170,60 L158,110 L142,110 Z" class="conc"/>' +
          '<path d="M126,60 Q150,48 174,60" class="ln"/>' +
          '<circle cx="150" cy="86" r="3" class="rf"/>' +
          '<path d="M174,60 L180,65 L186,60" class="rd"/>' +
          '<text x="196" y="42" class="s2 r">Under cut</text><line x1="196" y1="46" x2="182" y2="60" class="ld"/>' +
          '<text x="40" y="88" class="s2 r">Blow hole</text><line x1="106" y1="84" x2="146" y2="86" class="ld"/>' +
          '<text x="150" y="136" text-anchor="middle" class="s2">외관 → Macro → NDT</text>' +
          '</svg>',
        pts: ['외관 → Macro → RT·UT·MT·PT', '결함부 Gouging 후 재용접·재검사'] }
    ] }
  ],
  end: '용접결함은 재료·기술·환경 복합요인이므로 WPS·WPQ 사전관리와 비파괴검사로 조기 발견·보수'
},
52: {
  ov: ['① 용접변형은 국부 가열·냉각의 수축응력으로 부재가 휘거나 줄어드는 현상', '② 치수정밀도·구조성능 저하 → 교정보다 역변형·억제·용접순서로 사전 예방'],
  tree: { h: '발생원인', cols: [
      { h: '설계적', k: ['용접량 과다', '부재 강성 부족', '용접선 비대칭'] },
      { h: '재료적', k: ['열팽창계수 큼', '항복강도 차이', '낮은 열전도율'] },
      { h: '시공적', k: ['과도한 열입력', '용접순서 불량', '부재 고정 불량'] }],
    to: '수축력 불균형 → 각변형·종횡수축 발생' },
  blocks: [
    { h: '변형 종류·Mechanism', subs: [
      { t: '각변형·수축',
        fig: '<svg viewBox="0 0 300 150">' +
          '<path d="M30,100 L150,70 L270,100" class="ln"/><path d="M30,110 L150,80 L270,110" class="ln"/>' +
          '<path d="M140,72 Q150,60 160,72" class="rd"/>' +
          '<line x1="100" y1="50" x2="138" y2="62" class="ar"/><line x1="200" y1="50" x2="162" y2="62" class="ar"/>' +
          '<text x="150" y="36" text-anchor="middle" class="s2 r">횡수축</text>' +
          '<text x="30" y="134" class="s2">각변형 (표·이면 수축차)</text>' +
          '<text x="290" y="134" text-anchor="end" class="s2">종수축</text>' +
          '</svg>',
        pts: ['표·이면 수축량 차 → 각변형', '용접선 방향·직각방향 수축'] },
      { t: '열입력 관리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="128" x2="285" y2="128" class="ar"/><line x1="30" y1="128" x2="30" y2="12" class="ar"/>' +
          '<path d="M30,120 Q160,110 270,30" class="rd"/>' +
          '<text x="38" y="22" class="s2">변형량</text>' +
          '<text x="285" y="146" text-anchor="end" class="s2">열입력 Q</text>' +
          '<text x="60" y="70" class="s2 bl">Q = VI×60/S</text>' +
          '</svg>',
        pts: ['전류·전압 과다 → 열입력 증가', '용접속도 저하 → 열입력 증가'] }
    ] },
    { h: '방지대책', subs: [
      { t: '역변형법',
        fig: '<svg viewBox="0 0 300 150">' +
          '<path d="M20,100 L80,70 L140,100" class="ln"/>' +
          '<line x1="150" y1="85" x2="185" y2="85" class="ar"/>' +
          '<line x1="195" y1="100" x2="285" y2="100" class="ln"/>' +
          '<path d="M232,100 Q240,92 248,100" class="rd"/>' +
          '<text x="80" y="54" text-anchor="middle" class="s2 r">역변형 부여</text>' +
          '<text x="80" y="126" text-anchor="middle" class="s2">변형 반대방향</text>' +
          '<text x="168" y="74" text-anchor="middle" class="s2">용접</text>' +
          '<text x="240" y="126" text-anchor="middle" class="s2">용접 후 평탄</text>' +
          '</svg>',
        pts: ['변형 예측 → 반대방향 소성굽힘', 'Pre-camber·역각도 부여'] },
      { t: '억제법',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="110" width="220" height="14" class="conc"/>' +
          '<rect x="60" y="90" width="180" height="12" class="bx"/>' +
          '<path d="M142,90 Q150,80 158,90" class="rd"/>' +
          '<rect x="90" y="60" width="120" height="10" class="bx3"/>' +
          '<line x1="100" y1="70" x2="100" y2="90" class="ln"/><line x1="200" y1="70" x2="200" y2="90" class="ln"/>' +
          '<rect x="44" y="84" width="14" height="26" class="bx2"/><rect x="242" y="84" width="14" height="26" class="bx2"/>' +
          '<text x="150" y="50" text-anchor="middle" class="s2">Strong Back</text>' +
          '<text x="30" y="140" class="s2">Jig·Clamp 구속</text>' +
          '<text x="270" y="140" text-anchor="end" class="s2 r">잔류응력 주의</text>' +
          '</svg>',
        pts: ['Jig·Clamp·Strong Back 구속', '잔류응력 → 균열 발생 주의'] },
      { t: '용접순서',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="56" x2="280" y2="56" class="ln"/>' +
          '<line x1="85" y1="50" x2="85" y2="62" class="ln"/><line x1="150" y1="50" x2="150" y2="62" class="ln"/><line x1="215" y1="50" x2="215" y2="62" class="ln"/>' +
          '<line x1="82" y1="46" x2="24" y2="46" class="ar"/><line x1="147" y1="46" x2="89" y2="46" class="ar"/><line x1="212" y1="46" x2="154" y2="46" class="ar"/><line x1="277" y1="46" x2="219" y2="46" class="ar"/>' +
          '<line x1="20" y1="76" x2="280" y2="76" class="ar"/>' +
          '<line x1="20" y1="124" x2="280" y2="124" class="ln"/>' +
          '<line x1="85" y1="118" x2="85" y2="130" class="ln"/><line x1="150" y1="118" x2="150" y2="130" class="ln"/><line x1="215" y1="118" x2="215" y2="130" class="ln"/>' +
          '<line x1="24" y1="114" x2="82" y2="114" class="ar"/><line x1="154" y1="114" x2="212" y2="114" class="ar"/>' +
          '<line x1="89" y1="114" x2="147" y2="114" class="ar dash"/><line x1="219" y1="114" x2="277" y2="114" class="ar dash"/>' +
          '<text x="20" y="30" class="s2 r">후퇴법</text>' +
          '<text x="150" y="96" text-anchor="middle" class="s2 bl">전체 진행 방향</text>' +
          '<text x="20" y="146" class="s2 r">비석법</text>' +
          '</svg>',
        pts: ['대칭법·후퇴법·비석법·교호법', '수축 분산 → 변형 누적 방지'] },
      { t: '설계·교정',
        box: [ { h: '설계', k: ['용접량 최소화', '대칭단면 설계'] }, { h: '교정', k: ['선상·점가열', 'Jack 기계적 교정'] } ],
        to: '용접량 10% 감소 → 변형 약 20~30% 감소' }
    ] }
  ],
  end: '용접변형은 교정보다 열입력 관리·대칭 용접순서·역변형 시공으로 사전 억제하는 것이 경제적'
},
53: {
  ov: ['① 데크플레이트는 거푸집·구조재를 겸하는 무지주 공법으로 공기단축·경제성 우수', '② 걸침·가용접·집중타설·안전시설 관리 누락 시 붕괴·추락·낙하 → 단계별 관리'],
  tree: { h: '사고 원인', cols: [
      { h: '붕괴', k: ['집중타설·과적치', '걸침 부족', '동바리 미설치'] },
      { h: '추락', k: ['단부·개구부', '안전방망 미설치', '미고정 데크'] },
      { h: '낙하', k: ['1점 걸기 양중', '강풍 시 양중', '결속 불량'] }],
    to: '걸침·고정·분산타설·안전시설로 예방' },
  blocks: [
    { h: '반입·양중 단계', subs: [
      { t: '2점 걸기 양중',
        fig: '<svg viewBox="0 0 300 150">' +
          '<circle cx="150" cy="18" r="5" class="rf"/>' +
          '<line x1="150" y1="22" x2="80" y2="80" class="ln"/><line x1="150" y1="22" x2="220" y2="80" class="ln"/>' +
          '<rect x="50" y="80" width="200" height="22" class="bx3"/>' +
          '<text x="186" y="44" class="s2 r">2점 걸기</text>' +
          '<text x="150" y="96" text-anchor="middle" class="s2">데크 묶음</text>' +
          '<text x="150" y="132" text-anchor="middle" class="s2">풍속 10m/s 이상 양중 금지</text>' +
          '</svg>',
        pts: ['2점 걸기로 변형 최소화', '풍속 10m/s 이상 양중 금지'] },
      { t: '시공상세도·설치 전',
        box: [ { h: '상세도', k: ['걸침길이·Support 위치', '구조검토'] }, { h: '설치 전', k: ['강재보 청소·수분 제거', '받침재 6mm 이상'] } ],
        to: '보 상부 먹매김 후 설치' }
    ] },
    { h: '설치 단계', subs: [
      { t: '걸침길이 확보',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="70" width="80" height="8" class="bx"/><rect x="76" y="78" width="8" height="56" class="bx"/><rect x="40" y="134" width="80" height="6" class="bx"/>' +
          '<path d="M72,70 L130,70 L140,52 L170,52 L180,70 L210,70 L220,52 L250,52 L260,70 L285,70" class="ln"/>' +
          '<line x1="72" y1="60" x2="120" y2="60" class="ar"/>' +
          '<text x="20" y="40" class="s2 r">골방향 50mm↑</text>' +
          '<text x="200" y="40" class="s2">데크</text>' +
          '<text x="140" y="100" class="s2">폭방향 30mm 이상</text>' +
          '<text x="130" y="140" class="s2">철골보</text>' +
          '</svg>',
        pts: ['골방향 50mm 이상 걸침', '폭방향 30mm 이상 걸침'] },
      { t: '가용접 고정',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="24" width="260" height="14" class="bx2"/><rect x="20" y="112" width="260" height="14" class="bx2"/>' +
          '<line x1="40" y1="38" x2="40" y2="112" class="ln2 dash"/><line x1="260" y1="38" x2="260" y2="112" class="ln2 dash"/>' +
          '<path d="M56,27 L64,35 M64,27 L56,35 M116,27 L124,35 M124,27 L116,35 M176,27 L184,35 M184,27 L176,35 M236,27 L244,35 M244,27 L236,35" class="rd"/>' +
          '<line x1="60" y1="48" x2="120" y2="48" class="ar"/>' +
          '<text x="90" y="68" text-anchor="middle" class="s2 r">600mm 이내</text>' +
          '<text x="200" y="80" class="s2">데크</text>' +
          '<text x="150" y="146" text-anchor="middle" class="s2">철골보 상부 가용접</text>' +
          '</svg>',
        pts: ['설치 동시 600mm 이내 가용접', '개구부 보강근·보강 Plate'] }
    ] },
    { h: '타설·안전 단계', subs: [
      { t: '분산타설·동바리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="70" width="14" height="14" class="bx"/><rect x="266" y="70" width="14" height="14" class="bx"/>' +
          '<line x1="20" y1="70" x2="280" y2="70" class="ln"/>' +
          '<path d="M34,72 Q150,100 266,72" class="rd dash"/>' +
          '<line x1="60" y1="30" x2="60" y2="64" class="ar"/><line x1="105" y1="30" x2="105" y2="64" class="ar"/><line x1="150" y1="30" x2="150" y2="64" class="ar"/><line x1="195" y1="30" x2="195" y2="64" class="ar"/><line x1="240" y1="30" x2="240" y2="64" class="ar"/>' +
          '<line x1="150" y1="70" x2="150" y2="134" class="ln"/><line x1="138" y1="134" x2="162" y2="134" class="ln"/>' +
          '<text x="20" y="20" class="s2">분산타설 (집중 금지)</text>' +
          '<text x="160" y="118" class="s2 r">중앙 동바리</text>' +
          '<text x="20" y="146" class="s2">Span 2.5~4.5m</text>' +
          '</svg>',
        pts: ['집중타설 금지, 낙하고 1.5m 이하', 'Span 2.5~4.5m 중앙 동바리'] },
      { t: '안전시설',
        box: [ { h: '추락', k: ['단부 안전난간', '하부 안전방망'] }, { h: '낙하', k: ['자재 분산 적치', '개구부 덮개'] } ],
        to: '용접·도금 손상부 방청 보수' }
    ] }
  ],
  end: '데크 사고는 걸침·고정·분산타설·안전시설 누락에서 발생하므로 구조검토와 단계별 체크리스트로 예방'
},
54: {
  ov: ['① 방청도장은 표면처리 후 Primer·중·상도로 수분·산소를 차단해 부식을 막는 공법', '② 바탕처리·도장환경·도막두께 관리와 접합부 보수도장이 품질 좌우'],
  tree: { h: '방청 원리', cols: [
      { h: '차단', k: ['도막 Barrier', '물·산소 차단', '에폭시·우레탄'] },
      { h: '억제', k: ['방청안료', '부동태화', '방청 Primer'] },
      { h: '희생방식', k: ['아연 선부식', 'Zinc rich', '용융아연도금'] }],
    to: '표면처리 → 하도·중도·상도로 부식 방지' },
  blocks: [
    { h: '방청도장공법의 종류', subs: [
      { t: '도막 구성',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="100" width="150" height="34" class="conc"/>' +
          '<rect x="20" y="88" width="150" height="12" class="bx3"/>' +
          '<rect x="20" y="70" width="150" height="18" class="bx2"/>' +
          '<rect x="20" y="56" width="150" height="14" class="bx"/>' +
          '<line x1="95" y1="38" x2="95" y2="54" class="ar"/>' +
          '<text x="95" y="30" text-anchor="middle" class="s2 bl">수분·산소 차단</text>' +
          '<text x="190" y="66" class="s2">상도</text>' +
          '<text x="190" y="84" class="s2">중도</text>' +
          '<text x="190" y="102" class="s2 r">하도 Primer</text>' +
          '<text x="190" y="126" class="s2">강재 (Sa 2½)</text>' +
          '</svg>',
        pts: ['하도: 방청·부착', '중·상도: 차단·내후성'] },
      { t: '공법 종류',
        box: [ { h: '일반 방청', k: ['Primer+조합 상도', '실내 철골'] }, { h: '중방식', k: ['에폭시+우레탄', '노출·해안부'] }, { h: '아연계', k: ['Zinc rich primer', '용융아연도금'] } ],
        to: '노출환경·내구성 요구별 공법 선정' },
      { t: '도장방법',
        box: [ { h: '붓', k: ['구석·접합부', '보수도장'] }, { h: 'Roller', k: ['넓은 면 균일'] }, { h: 'Spray', k: ['능률·평활도', '공장 도장'] } ],
        to: '부위별 도장방법 선정' }
    ] },
    { h: '시공 시 품질관리 방안', subs: [
      { t: '표면처리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="96" width="260" height="30" class="conc"/>' +
          '<path d="M170,96 Q176,90 182,96 Q188,90 194,96 Q200,90 206,96 Q212,90 218,96 Q224,90 230,96" class="rd"/>' +
          '<path d="M60,30 L100,70 L108,62 L68,22 Z" class="bx"/>' +
          '<line x1="104" y1="66" x2="130" y2="92" class="bl dash"/>' +
          '<text x="120" y="30" class="s2 r">Blast Sa 2½</text>' +
          '<text x="200" y="80" class="s2">녹·밀스케일</text>' +
          '<text x="150" y="146" text-anchor="middle" class="s2">동력공구 St3</text>' +
          '</svg>',
        pts: ['Blast Sa 2½ / 동력공구 St3', '녹·유분 제거 후 조속히 하도'] },
      { t: '도장 제외부위',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="60" width="260" height="30" class="bx"/>' +
          '<rect x="180" y="60" width="100" height="30" class="bx3"/>' +
          '<line x1="230" y1="50" x2="230" y2="100" class="rd"/>' +
          '<rect x="30" y="56" width="50" height="38" class="bx2"/>' +
          '<circle cx="45" cy="75" r="4" class="rf"/><circle cx="65" cy="75" r="4" class="rf"/>' +
          '<line x1="182" y1="110" x2="228" y2="110" class="ar"/><line x1="232" y1="110" x2="278" y2="110" class="ar"/>' +
          '<text x="230" y="40" text-anchor="middle" class="s2 r">현장용접부</text>' +
          '<text x="230" y="128" text-anchor="middle" class="s2">양측 100mm</text>' +
          '<text x="55" y="40" text-anchor="middle" class="s2">고력볼트 마찰면</text>' +
          '</svg>',
        pts: ['현장용접부 양측 100mm', '고력볼트 마찰면·콘크리트 매입부'] },
      { t: '도장 환경',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="130" x2="285" y2="130" class="ar"/><line x1="40" y1="130" x2="40" y2="12" class="ar"/>' +
          '<line x1="90" y1="20" x2="90" y2="130" class="rd dash"/>' +
          '<line x1="40" y1="40" x2="280" y2="40" class="rd dash"/>' +
          '<rect x="92" y="42" width="186" height="86" class="bx3"/>' +
          '<text x="46" y="22" class="s2">습도</text>' +
          '<text x="285" y="146" text-anchor="end" class="s2">기온</text>' +
          '<text x="90" y="146" text-anchor="middle" class="s2 r">5℃</text>' +
          '<text x="282" y="34" text-anchor="end" class="s2 r">85%</text>' +
          '<text x="185" y="90" text-anchor="middle" class="s2 g">도장 가능</text>' +
          '</svg>',
        pts: ['기온 5℃ 이하·습도 85% 이상 금지', '강재면 이슬점 +3℃ 이상'] },
      { t: '검사·보수',
        steps: ['건조 도막두께 막후계 측정', '부족부 덧칠', '손상부·접합부 보수도장'] }
    ] }
  ],
  end: '방청도장 품질은 표면처리가 좌우하므로 바탕·환경·도막두께를 단계별 검사하고 보수도장까지 관리'
},
55: {
  ov: ['① 철골은 고온 시 강도가 급격히 저하되므로 법정 내화구조 성능기준 확보 필요', '② 공법 선정 → 피복 시공 → 두께·비중 검사의 단계별 관리로 내화성능 확보'],
  tree: { h: '내화피복 공법', cols: [
      { h: '도장', k: ['내화도료', '발포 단열층', '노출 철골'] },
      { h: '습식', k: ['뿜칠·미장', '타설·조적', '두께 편차 주의'] },
      { h: '건식·합성', k: ['성형판·휘감기', '세라믹울', 'CFT·SRC'] }],
    to: '성능기준(시간)에 맞는 피복공법 선정' },
  blocks: [
    { h: '내화구조 성능기준', subs: [
      { t: '층수별 성능시간',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="124" x2="280" y2="124" class="ln"/>' +
          '<rect x="70" y="34" width="40" height="90" class="bx3"/><rect x="140" y="64" width="40" height="60" class="bx2"/><rect x="210" y="94" width="40" height="30" class="bx"/>' +
          '<text x="8" y="20" class="s2">보·기둥</text>' +
          '<text x="90" y="28" text-anchor="middle" class="s2 r">3시간</text>' +
          '<text x="160" y="58" text-anchor="middle" class="s2 r">2시간</text>' +
          '<text x="230" y="88" text-anchor="middle" class="s2 r">1시간</text>' +
          '<text x="90" y="142" text-anchor="middle" class="s2">12층 초과</text>' +
          '<text x="160" y="142" text-anchor="middle" class="s2">12층 이하</text>' +
          '<text x="230" y="142" text-anchor="middle" class="s2">4층 이하</text>' +
          '</svg>',
        pts: ['12층/50m 초과: 보·기둥 3시간', '12층 이하 2시간, 4층 이하 1시간'] },
      { t: '피복재료 성능',
        box: [ { h: '불연', k: ['20분 가열', '20K 초과 상승 없음'] }, { h: '준불연', k: ['10분 8MJ/㎡ 이하'] }, { h: '난연', k: ['5분 8MJ/㎡ 이하'] } ],
        to: '가스유해성 행동정지 9분 이상' }
    ] },
    { h: '검사방법 (KCS 14 31 50)', subs: [
      { t: '뿜칠 두께·비중',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="90" y="30" width="120" height="10" class="bx"/><rect x="90" y="110" width="120" height="10" class="bx"/><rect x="145" y="40" width="10" height="70" class="bx"/>' +
          '<path d="M80,20 L220,20 L220,50 L165,50 L165,100 L220,100 L220,130 L80,130 L80,100 L135,100 L135,50 L80,50 Z" class="rd dash"/>' +
          '<line x1="232" y1="26" x2="222" y2="26" class="ar"/>' +
          '<rect x="222" y="112" width="10" height="12" class="bx3"/>' +
          '<text x="236" y="30" class="s2">핀 두께</text>' +
          '<text x="236" y="122" class="s2 r">코어 채취</text>' +
          '<text x="14" y="80" class="s2">뿜칠</text>' +
          '</svg>',
        pts: ['시공 중 핀으로 두께 확인', '시공 후 코어 채취 두께·비중'] },
      { t: '측정 빈도',
        steps: ['층마다 또는 500㎡마다', '뿜칠·미장: 1회 5개소', '조적·붙임·도장: 3개소', '불합격: 덧뿜칠 후 재검사'] }
    ] },
    { h: '시공 시 유의사항', subs: [
      { t: '뿜칠 노즐',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="240" y="16" width="16" height="120" class="conc"/>' +
          '<rect x="40" y="66" width="40" height="16" class="bx"/>' +
          '<line x1="80" y1="74" x2="238" y2="74" class="bl dash"/>' +
          '<line x1="82" y1="104" x2="238" y2="104" class="ar"/><line x1="238" y1="104" x2="82" y2="104" class="ar"/>' +
          '<path d="M226,74 L226,62 L238,62" class="ln2"/>' +
          '<text x="60" y="58" text-anchor="middle" class="s2">노즐</text>' +
          '<text x="160" y="124" text-anchor="middle" class="s2 r">500mm 내외</text>' +
          '<text x="200" y="54" class="s2">90°</text>' +
          '<text x="20" y="146" class="s2 r">70° 이하 금지</text>' +
          '</svg>',
        pts: ['노즐 거리 500mm 내외·90°', '1회 뿜칠두께 20mm 기준'] },
      { t: '내화보드',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="120" y="10" width="60" height="130" class="bx3"/>' +
          '<line x1="114" y1="30" x2="186" y2="30" class="ln"/><line x1="114" y1="70" x2="186" y2="70" class="ln"/><line x1="114" y1="110" x2="186" y2="110" class="ln"/>' +
          '<line x1="200" y1="30" x2="200" y2="70" class="ar"/><line x1="200" y1="70" x2="200" y2="30" class="ar"/>' +
          '<text x="30" y="80" class="s2">내화보드</text><line x1="84" y1="76" x2="118" y2="76" class="ld"/>' +
          '<text x="208" y="54" class="s2 r">500~600mm</text>' +
          '<text x="208" y="114" class="s2">연결철물</text>' +
          '</svg>',
        pts: ['연결철물 500~600mm 간격', '부위별 절단·이음부 밀실'] },
      { t: '도장·보수',
        box: [ { h: '내화도장', k: ['5~40℃·85% 이하', '풍속 5m/s 이하'] }, { h: '보수', k: ['접합부 Touch-up', '후속공사 탈락부'] } ],
        to: '사각지대 Touch-up으로 성능 연속' }
    ] }
  ],
  end: '내화성능은 성능기준 확인→공법 선정→두께·비중 검사가 맞물려야 확보, 접합부 보수까지 관리'
},
56: {
  ov: ['① 내화페인트는 화재 시 200~250℃에서 발포해 단열탄화층으로 열을 차단하는 도료', '② 인정 도막두께와 도장 환경 관리가 곧 내화성능 → 시공 전·중·후 관리'],
  tree: { h: '발포 Mechanism', cols: [
      { h: '흡열반응', k: ['열에너지 흡수', '분해·온도 지연'] },
      { h: '공기 차단', k: ['단열탄화층', '산소 공급 차단'] },
      { h: '가스 희석', k: ['불연성 가스', '화염 확산 억제'] }],
    to: '강재 온도상승 지연 → 붕괴 지연' },
  blocks: [
    { h: '내화페인트의 특성', subs: [
      { t: '강재 온도 지연',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="128" x2="285" y2="128" class="ar"/><line x1="30" y1="128" x2="30" y2="12" class="ar"/>' +
          '<path d="M30,124 Q80,40 150,26 L270,22" class="rd"/>' +
          '<path d="M30,124 Q160,110 270,56" class="bl"/>' +
          '<text x="38" y="22" class="s2">강재온도</text>' +
          '<text x="285" y="146" text-anchor="end" class="s2">시간</text>' +
          '<text x="160" y="48" class="s2 r">무피복</text>' +
          '<text x="190" y="104" class="s2 bl">내화페인트</text>' +
          '</svg>',
        pts: ['발포 단열층 → 온도상승 지연', '강재 내력 저하·붕괴 지연'] },
      { t: '장·단점',
        box: [ { h: '장점', k: ['얇은 도막(약 1mm)', '노출 미관·경량'] }, { h: '단점', k: ['고가·기상 민감', '충격·흡습 취약'] } ],
        to: '인정 조합(Primer·상도)만 사용' }
    ] },
    { h: '도장 System·Process', subs: [
      { t: '도막 구성',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="104" width="130" height="30" class="conc"/>' +
          '<rect x="20" y="98" width="130" height="6" class="bx3"/>' +
          '<rect x="20" y="58" width="130" height="40" class="bx2"/>' +
          '<rect x="20" y="52" width="130" height="6" class="bx"/>' +
          '<text x="85" y="36" text-anchor="middle" class="s2 r">총 0.85mm 이상</text>' +
          '<text x="160" y="56" class="s2">상도 0.05mm↑</text>' +
          '<text x="160" y="82" class="s2 bl">중도 0.75~0.8mm</text>' +
          '<text x="160" y="106" class="s2">하도 0.05mm↑</text>' +
          '<text x="160" y="130" class="s2">강재</text>' +
          '</svg>',
        pts: ['총 도막 최소 0.85mm 이상', '중도 2회 이상 분할 도장'] },
      { t: '시공 Process',
        steps: ['바탕 녹·유분 제거', '하도 Primer 24hr 이상 건조', '중도 다회·12hr 이상 건조', '상도 Top coat'] }
    ] },
    { h: '성능 확보 방안', subs: [
      { t: '시공 환경',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="14" y="40" width="84" height="70" class="bx"/><rect x="108" y="40" width="84" height="70" class="bx"/><rect x="202" y="40" width="84" height="70" class="bx"/>' +
          '<text x="150" y="26" text-anchor="middle" class="s2">도장 조건</text>' +
          '<text x="56" y="64" text-anchor="middle" class="s2">온도</text>' +
          '<text x="150" y="64" text-anchor="middle" class="s2">습도</text>' +
          '<text x="244" y="64" text-anchor="middle" class="s2">풍속</text>' +
          '<text x="56" y="94" text-anchor="middle" class="s2 r">5~40℃</text>' +
          '<text x="150" y="94" text-anchor="middle" class="s2 r">85% 이하</text>' +
          '<text x="244" y="94" text-anchor="middle" class="s2 r">5m/s 이하</text>' +
          '</svg>',
        pts: ['도장면 이슬점 +3℃ 이상', '우천 대비 비닐·보호막 보양'] },
      { t: '검사·보수',
        box: [ { h: '검사', k: ['두께·비중·부착강도', '층마다·1,500㎡마다'] }, { h: '보수', k: ['미달부 덧칠', '손상부 Touch-up'] } ],
        to: '양생 하절기 3일·동절기 7일 이상' }
    ] }
  ],
  end: '내화페인트는 인정 도막두께와 도장 환경 관리가 곧 성능, 단계별 도장·품질검사로 발포 성능 확보'
},
57: {
  ov: ['① Core 선행 공법은 Core를 ACS로 먼저 올리고 외주부 철골·Slab를 후행 시공', '② 선·후행 접합부 위치정밀도와 일체성이 구조안전·공정 좌우 → 공종별 연계 관리'],
  tree: { h: '접합부 종류', cols: [
      { h: '철골보', k: ['Embed Plate', 'Stud 부착', 'Shear tab 용접'] },
      { h: 'RC보·거더', k: ['Coupler', '기계식 이음', '보호 Cap'] },
      { h: 'Slab', k: ['Halfen Box', 'Dowel Bar', '정착길이'] }],
    to: '매립철물 위치정밀도가 접합 품질 좌우' },
  blocks: [
    { h: '접합부 상세', subs: [
      { t: 'Embed Plate',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="10" width="60" height="130" class="conc"/>' +
          '<rect x="80" y="50" width="6" height="50" class="bx3"/>' +
          '<line x1="80" y1="60" x2="60" y2="60" class="ln"/><line x1="80" y1="90" x2="60" y2="90" class="ln"/>' +
          '<rect x="86" y="62" width="30" height="26" class="bx2"/>' +
          '<rect x="110" y="50" width="170" height="50" class="bx"/>' +
          '<text x="50" y="26" text-anchor="middle" class="s2">Core 벽</text>' +
          '<text x="96" y="38" class="s2">Embed Plate</text>' +
          '<text x="196" y="80" text-anchor="middle" class="s2">철골보</text>' +
          '<text x="96" y="124" class="s2 r">Shear tab 용접</text>' +
          '</svg>',
        pts: ['위치·Level·수직도 관리', 'Shear tab 현장용접 품질'] },
      { t: 'Coupler',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="10" width="70" height="130" class="conc"/>' +
          '<line x1="30" y1="60" x2="86" y2="60" class="rd"/><line x1="30" y1="96" x2="86" y2="96" class="rd"/>' +
          '<rect x="84" y="54" width="14" height="12" class="bx3"/><rect x="84" y="90" width="14" height="12" class="bx3"/>' +
          '<line x1="98" y1="60" x2="270" y2="60" class="rd"/><line x1="98" y1="96" x2="270" y2="96" class="rd"/>' +
          '<rect x="90" y="44" width="190" height="66" class="bx2"/>' +
          '<text x="104" y="36" class="s2">Coupler</text>' +
          '<text x="180" y="84" text-anchor="middle" class="s2">RC보 철근</text>' +
          '<text x="104" y="134" class="s2 bl">보호 Cap (나사산)</text>' +
          '</svg>',
        pts: ['매립 위치·보호 Cap', '나사산 손상·녹 방지'] },
      { t: 'Halfen Box',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="10" width="60" height="130" class="conc"/>' +
          '<rect x="66" y="64" width="14" height="20" class="bx3"/>' +
          '<rect x="80" y="62" width="200" height="24" class="bx2"/>' +
          '<path d="M50,74 L80,74 L270,74" class="rd"/>' +
          '<text x="96" y="42" class="s2">Halfen Box</text><line x1="96" y1="46" x2="76" y2="62" class="ld"/>' +
          '<text x="180" y="110" class="s2 r">Dowel Bar 정착</text>' +
          '<text x="100" y="130" class="s2">Slab 후행</text>' +
          '</svg>',
        pts: ['Box 위치·내부 청소', 'Dowel Bar 정착길이 확보'] }
    ] },
    { h: '공종별 관리사항', subs: [
      { t: '측량·거푸집',
        box: [ { h: '측량', k: ['GPS·광파기 수직도', '매립철물 좌표'] }, { h: '거푸집(ACS)', k: ['매립철물 견고 고정', '인양 전 위치 검측'] } ],
        to: '부등축소 보정값 반영' },
      { t: '철근·콘크리트·철골',
        box: [ { h: '철근', k: ['Coupler·Dowel 규격', 'BIM 간섭검토'] }, { h: '콘크리트', k: ['철물 하부 밀실', '타설 후 재검측'] }, { h: '철골', k: ['Slot·Shim 오차흡수', '방청·내화'] } ],
        to: '매립철물 중심 공종 연계' },
      { t: '층수 차 관리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="136" x2="290" y2="136" class="ln"/>' +
          '<rect x="40" y="14" width="50" height="122" class="conc"/>' +
          '<line x1="130" y1="60" x2="130" y2="136" class="ln"/><line x1="200" y1="60" x2="200" y2="136" class="ln"/><line x1="270" y1="60" x2="270" y2="136" class="ln"/>' +
          '<line x1="90" y1="60" x2="270" y2="60" class="ln2"/><line x1="90" y1="85" x2="270" y2="85" class="ln2"/><line x1="90" y1="110" x2="270" y2="110" class="ln2"/>' +
          '<line x1="90" y1="14" x2="250" y2="14" class="ln2 dash"/>' +
          '<line x1="240" y1="18" x2="240" y2="56" class="ar"/>' +
          '<text x="96" y="34" class="s2">Core 선행</text>' +
          '<text x="234" y="44" text-anchor="end" class="s2 r">층수 차</text>' +
          '<text x="96" y="54" class="s2">외주부 후행</text>' +
          '</svg>',
        pts: ['과도 시 Core 자립 안정성 검토', '양중 간섭 검토'] }
    ] },
    { h: '개선방안', subs: [
      { t: '정밀도 개선',
        steps: ['BIM 좌표 관리·3D 스캔 검측', 'Slot·Shim 접합상세 표준화', 'Shortening 계측 Feedback'] }
    ] }
  ],
  end: 'Core 선행 공법 품질은 접합부 정밀도에 달려 있으므로 매립철물 중심 공종 연계와 부등축소 보정 필요'
},
58: {
  ov: ['① 부등축소는 Core·외주기둥의 탄성·Creep·건조수축 축소량 차로 생기는 높이차', '② 슬래브 경사·비구조재 손상 유발 → 축소량 해석·계측·보정으로 관리'],
  tree: { h: '발생원인', cols: [
      { h: '탄성 축소', k: ['하중·응력 차', '단면적·높이 차', '재하 즉시'] },
      { h: 'Creep', k: ['장기하중', '시간 의존'] },
      { h: '건조수축', k: ['체적·표면비', '방위·일사 차'] }],
    to: '외주기둥 > Core 축소 → 슬래브 경사' },
  blocks: [
    { h: '문제점', subs: [
      { t: '슬래브 경사',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="20" width="50" height="116" class="conc"/>' +
          '<rect x="240" y="30" width="16" height="106" class="bx"/>' +
          '<line x1="80" y1="40" x2="256" y2="40" class="ln2 dash"/>' +
          '<line x1="80" y1="40" x2="240" y2="56" class="rd"/>' +
          '<line x1="266" y1="40" x2="266" y2="56" class="ar"/>' +
          '<text x="55" y="80" text-anchor="middle" class="s2">Core</text>' +
          '<text x="248" y="148" text-anchor="middle" class="s2">외주기둥</text>' +
          '<text x="150" y="80" text-anchor="middle" class="s2 r">슬래브 경사</text>' +
          '<text x="290" y="24" text-anchor="end" class="s2">Δ축소 차</text>' +
          '</svg>',
        pts: ['슬래브·보 경사, 추가 휨·전단응력', 'Outrigger 부가응력'] },
      { t: '비구조재·설비',
        box: [ { h: '비구조재', k: ['커튼월 비틀림', '칸막이벽 균열'] }, { h: '설비', k: ['E/V Rail 변형', '오수배관 역구배'] } ],
        to: '내구성·사용성 저하, 하자보수 비용' }
    ] },
    { h: '대책 (설계·시공)', subs: [
      { t: '축소량 해석',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="128" x2="285" y2="128" class="ar"/><line x1="30" y1="128" x2="30" y2="12" class="ar"/>' +
          '<path d="M30,128 Q120,60 270,40" class="ln"/>' +
          '<line x1="110" y1="20" x2="110" y2="128" class="rd dash"/>' +
          '<text x="36" y="20" class="s2">축소량</text>' +
          '<text x="285" y="146" text-anchor="end" class="s2">시간</text>' +
          '<text x="80" y="124" text-anchor="middle" class="s2 bl">Up to</text>' +
          '<text x="190" y="100" text-anchor="middle" class="s2 r">Sub to</text>' +
          '<text x="116" y="34" class="s2">슬래브 타설</text>' +
          '</svg>',
        pts: ['Total = Up to + Sub to', 'Sub to는 미리 예측해 보정'] },
      { t: '상대·절대 보정',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="130" x2="280" y2="130" class="ln"/>' +
          '<rect x="50" y="30" width="20" height="100" class="bx"/>' +
          '<line x1="30" y1="40" x2="100" y2="40" class="ln2 dash"/>' +
          '<line x1="84" y1="40" x2="84" y2="30" class="ar"/>' +
          '<rect x="200" y="30" width="20" height="100" class="bx3"/>' +
          '<line x1="180" y1="40" x2="250" y2="40" class="ln2 dash"/>' +
          '<text x="90" y="24" class="s2 r">보정값 Δ</text>' +
          '<text x="80" y="80" class="s2">높게 시공</text>' +
          '<text x="232" y="80" class="s2">제작길이↑</text>' +
          '<text x="60" y="148" text-anchor="middle" class="s2">상대보정</text>' +
          '<text x="210" y="148" text-anchor="middle" class="s2">절대보정</text>' +
          '</svg>',
        pts: ['상대: 보정값만큼 높게 시공', '절대: 기둥 제작길이 예측 제작'] },
      { t: 'Outrigger 지연접합',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="10" width="50" height="130" class="conc"/>' +
          '<rect x="250" y="10" width="14" height="130" class="bx"/>' +
          '<path d="M70,40 L250,40 M70,90 L250,90 M70,90 L160,40 L250,90" class="ln"/>' +
          '<circle cx="243" cy="90" r="6" class="rf"/>' +
          '<text x="160" y="30" text-anchor="middle" class="s2">Outrigger</text>' +
          '<text x="180" y="118" class="s2 r">지연접합</text>' +
          '<text x="45" y="120" text-anchor="middle" class="s2">Core</text>' +
          '<text x="246" y="146" text-anchor="end" class="s2">외주기둥</text>' +
          '</svg>',
        pts: ['시공 중 부등축소 수용', '축소 진행 후 본접합'] },
      { t: '계측 Feedback',
        steps: ['축소량 해석·보정값 계획', '시공·층별 Level 측량', '매립형 변형률계 계측', '보정값 재산정·반영'] }
    ] }
  ],
  end: '부등축소는 예측(해석)→보정(시공)→확인(계측) 순환관리로 설계 Level과 초고층 사용성 확보'
},
59: {
  ov: ['① Mock-up Test는 실물대 시험체를 압력상자에 설치해 성능을 시공 전 확인하는 시험', '② 대표·취약 부위를 실제 자재·공법으로 시험하고 불합격 시 개선·재시험'],
  tree: { h: '시험 항목', cols: [
      { h: '기밀·수밀', k: ['기밀시험', '정압수밀', '동압수밀'] },
      { h: '구조', k: ['구조성능', '처짐·잔류변형'] },
      { h: '변위', k: ['층간변위', '기밀·수밀 재확인'] }],
    to: '예비→기밀→수밀→구조→층간변위 순' },
  blocks: [
    { h: '시험 목적·대상', subs: [
      { t: '시험체 구성',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="20" width="180" height="110" class="bx"/>' +
          '<line x1="120" y1="20" x2="120" y2="130" class="ln"/><line x1="180" y1="20" x2="180" y2="130" class="ln"/>' +
          '<line x1="60" y1="75" x2="240" y2="75" class="ln"/>' +
          '<text x="150" y="146" text-anchor="middle" class="s2">3 Span</text>' +
          '<text x="54" y="80" text-anchor="end" class="s2">2 Story</text>' +
          '<text x="150" y="52" text-anchor="middle" class="s2 r">실물 크기</text>' +
          '</svg>',
        pts: ['3 Span × 2 Story 실물 크기', '실제 자재·공법·시공팀 제작'] },
      { t: '대상 선정',
        box: [ { h: '대표 부위', k: ['기준층'] }, { h: '풍압 최대', k: ['모서리'] }, { h: '취약부', k: ['구조적 취약부'] } ],
        to: '풍동시험 → Mock-up → Field test' }
    ] },
    { h: '시험방법·Process', subs: [
      { t: '압력상자·살수',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="150" y="20" width="12" height="110" class="bx3"/>' +
          '<rect x="162" y="30" width="110" height="90" class="bx"/>' +
          '<line x1="70" y1="40" x2="146" y2="44" class="bl dash"/><line x1="70" y1="44" x2="146" y2="64" class="bl dash"/>' +
          '<path d="M60,90 L48,74 M60,90 L72,106 M60,90 L44,100 M60,90 L76,80" class="ln"/>' +
          '<line x1="86" y1="90" x2="144" y2="90" class="ar"/>' +
          '<text x="217" y="22" text-anchor="middle" class="s2">압력상자</text>' +
          '<text x="217" y="80" text-anchor="middle" class="s2 r">정압 가압</text>' +
          '<text x="60" y="30" text-anchor="middle" class="s2 bl">살수</text>' +
          '<text x="60" y="130" text-anchor="middle" class="s2">Propeller</text>' +
          '<text x="156" y="146" text-anchor="middle" class="s2">시험체</text>' +
          '</svg>',
        pts: ['송풍기 정압 + 살수 → 누수 관찰', 'Propeller 동압 → 태풍 재현'] },
      { t: '시험 순서',
        steps: ['예비 → 기밀', '정압수밀 → 동압수밀', '구조성능', '층간변위 → 2차 기밀·수밀'] }
    ] },
    { h: '성능시험 항목별 판정기준·불합격 조치', subs: [
      { t: '정압수밀',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="128" x2="285" y2="128" class="ar"/><line x1="30" y1="128" x2="30" y2="12" class="ar"/>' +
          '<path d="M30,128 L60,60 L240,60 L260,128" class="rd"/>' +
          '<line x1="60" y1="104" x2="240" y2="104" class="bl dash"/>' +
          '<text x="36" y="22" class="s2">압력차</text>' +
          '<text x="285" y="146" text-anchor="end" class="s2">시간</text>' +
          '<text x="150" y="50" text-anchor="middle" class="s2 r">풍압 20% 또는 299Pa</text>' +
          '<text x="150" y="88" text-anchor="middle" class="s2">15분 유지</text>' +
          '<text x="150" y="124" text-anchor="middle" class="s2 bl">살수 3.4L/㎡·min</text>' +
          '</svg>',
        pts: ['설계풍압 20%·299Pa 중 큰 값', '실내측 누수 없을 것'] },
      { t: '구조·층간변위',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="20" x2="120" y2="20" class="ln"/><line x1="40" y1="130" x2="120" y2="130" class="ln"/>' +
          '<line x1="80" y1="20" x2="80" y2="130" class="ln2 dash"/>' +
          '<path d="M80,20 Q110,75 80,130" class="rd"/>' +
          '<line x1="30" y1="60" x2="70" y2="60" class="ar"/><line x1="30" y1="90" x2="70" y2="90" class="ar"/>' +
          '<rect x="130" y="68" width="20" height="14" class="bx3"/><line x1="130" y1="75" x2="98" y2="75" class="ln"/>' +
          '<text x="14" y="46" class="s2">풍압</text>' +
          '<text x="100" y="40" class="s2 r">처짐</text>' +
          '<text x="156" y="80" class="s2">변위계</text>' +
          '<text x="160" y="124" class="s2">잔류변형 허용치</text>' +
          '</svg>',
        pts: ['처짐·잔류변형 허용치 이내', '층간변위 후 탈락·파손 없음'] },
      { t: '불합격 조치',
        steps: ['누수·변형 위치 기록', '디테일 개선', '동일 조건 재시험', 'Shop dwg·Field test 반영'] }
    ] }
  ],
  end: 'Mock-up Test는 시공 전 실물 검증이므로 대표·취약부를 실제와 같게 시험하고 개선 결과를 Field Test로 연결'
},
60: {
  ov: ['① Fastener는 AL 커튼월 Unit을 구조체 Anchor에 연결하는 철물', '② 하중전달·변형흡수·오차흡수 성능 확보, Sliding·Locking·Fixed 방식으로 긴결'],
  tree: { h: '요구성능', cols: [
      { h: '하중전달', k: ['자중 지지', '풍압·지진력'] },
      { h: '변형흡수', k: ['층간변위', '열변형'] },
      { h: '오차흡수', k: ['시공·제작오차', '3방향 조정'] }],
    to: '하중은 전하고 변위는 흘려보내는 관절' },
  blocks: [
    { h: '긴결방식 종류·특징', subs: [
      { t: 'Sliding 방식',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="10" width="260" height="10" class="conc"/><rect x="20" y="130" width="260" height="10" class="conc"/>' +
          '<rect x="50" y="40" width="200" height="70" class="bx"/>' +
          '<rect x="80" y="24" width="24" height="10" class="bx3"/><rect x="196" y="24" width="24" height="10" class="bx3"/>' +
          '<rect x="86" y="112" width="12" height="16" class="bx2"/><rect x="202" y="112" width="12" height="16" class="bx2"/>' +
          '<line x1="120" y1="29" x2="180" y2="29" class="ar"/>' +
          '<text x="150" y="58" text-anchor="middle" class="s2 r">상부 Slot 수평 이동</text>' +
          '<text x="150" y="82" text-anchor="middle" class="s2">횡으로 긴 Panel</text>' +
          '<text x="150" y="104" text-anchor="middle" class="s2">하부 고정</text>' +
          '</svg>',
        pts: ['한쪽 Slot(Loose hole) 수평 이동', '횡으로 긴 Panel'] },
      { t: 'Locking 방식',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="10" width="260" height="10" class="conc"/><rect x="20" y="130" width="260" height="10" class="conc"/>' +
          '<rect x="120" y="24" width="60" height="102" class="bx"/>' +
          '<path d="M128,24 L188,24 L172,126 L112,126 Z" class="ln2 dash"/>' +
          '<circle cx="150" cy="24" r="4" class="rf"/><circle cx="150" cy="126" r="4" class="rf"/>' +
          '<path d="M204,50 Q218,75 204,100" class="rd"/>' +
          '<text x="222" y="80" class="s2 r">회전</text>' +
          '<text x="20" y="60" class="s2">종으로 긴</text>' +
          '<text x="20" y="80" class="s2">Panel</text>' +
          '<text x="20" y="104" class="s2 bl">층간변위 추종</text>' +
          '</svg>',
        pts: ['Panel 회전(Rocking)으로 변위 추종', '종으로 긴 Panel'] },
      { t: 'Fixed·Anchor',
        box: [ { h: 'Fixed', k: ['상·하 고정', 'Stack joint 흡수'] }, { h: 'Anchor', k: ['Embed Plate', 'Set Anchor', 'Cast-in Channel'] } ],
        to: 'AL 커튼월(Unit wall)은 Fixed 방식' }
    ] },
    { h: '시공 시 유의사항', subs: [
      { t: '시공 전 확인',
        box: [ { h: 'Anchor', k: ['위치·Level 먹매김', '누락 시 Set Anchor'] }, { h: '구조계산', k: ['자중·풍하중', '층간변위 Slot'] } ],
        to: '피아노선 기준선 설치 후 시공' },
      { t: '3방향 조정',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="40" width="130" height="24" class="conc"/>' +
          '<rect x="110" y="34" width="36" height="6" class="bx3"/>' +
          '<rect x="146" y="28" width="60" height="8" class="bx2"/>' +
          '<rect x="206" y="10" width="16" height="130" class="bx"/>' +
          '<line x1="250" y1="80" x2="285" y2="80" class="ar"/><line x1="250" y1="80" x2="250" y2="45" class="ar"/><line x1="250" y1="80" x2="234" y2="98" class="ar"/>' +
          '<text x="20" y="24" class="s2">Embed Plate</text>' +
          '<text x="40" y="90" class="s2">Slab</text>' +
          '<text x="120" y="86" class="s2 r">Fastener</text>' +
          '<text x="236" y="124" class="s2">X·Y·Z</text>' +
          '<text x="230" y="22" class="s2">Mullion</text>' +
          '</svg>',
        pts: ['1차 가고정 → 3방향 조정 → 본조임', 'Shim 규정 매수 이내'] },
      { t: '이종금속 절연',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="160" y="10" width="40" height="130" class="bx"/>' +
          '<rect x="40" y="60" width="112" height="12" class="conc"/>' +
          '<rect x="152" y="56" width="8" height="20" class="bx3"/>' +
          '<line x1="140" y1="66" x2="226" y2="66" class="ln"/>' +
          '<rect x="210" y="58" width="8" height="16" class="bx2"/><rect x="220" y="58" width="8" height="16" class="bx2"/>' +
          '<text x="180" y="110" text-anchor="middle" class="s2">AL</text>' +
          '<text x="40" y="50" class="s2">강재 Bracket</text>' +
          '<text x="60" y="100" class="s2 r">절연 Pad</text><line x1="110" y1="94" x2="152" y2="74" class="ld"/>' +
          '<text x="232" y="52" class="s2">이중 Nut</text>' +
          '</svg>',
        pts: ['AL-강재 접촉부 절연 Pad', '이중 Nut·Spring washer 풀림방지'] },
      { t: '시공 후 관리',
        steps: ['볼트 조임 확인·Marking', 'Slot 과조임 금지', '층간 내화충전(Fire stop)'] }
    ] }
  ],
  end: 'Fastener는 Anchor 위치정밀도·3방향 조정·Slot 기능 유지·방청절연 관리로 탈락·누수·소음 하자 예방'
}
});
