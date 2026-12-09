// 합격자·모범답안 요약 ① (거푸집·가설·콘크리트·기초·철골) — 형식: data/SCHEMA_WR.md
// 책자형 자료(합격자노트·모범답안)를 키워드로 요약, 그림은 단순화해 새로 그림
window.MO = window.MO || {};
(function () {
var S = '<svg viewBox="0 0 300 150">', E = '</svg>', L = '<svg viewBox="0 0 480 280">';
var items = [];

// ================= 1701 초고층 거푸집 선정 =================
items.push({ no: 1701, topic: '초고층 거푸집 선정', ss: 23,
  q: '초고층 건축공사의 거푸집 선정 시 고려사항에 대하여 설명하시오.',
  src: '합격자 답안 요약 (구성: 개요 → 선정 시 고려사항 10항목(특성·종합검토·골조방식·기준층·CPB·간섭·슬래브·안전성·Lead Time) → 결론)',
  tip: 'Project 특성 → 코어·외벽 공법 비교(T/C 의존·층당 Cycle) → CPB·간섭·안전성 → Lead Time 발주까지 그림·표로',
  key: ['ACS', 'Slip Form', 'GCS', '코어선행공법', '층당 Cycle', 'CPB 고정방식', 'Deck Plate', 'Lead Time'],
  wwh: ['초고층 거푸집 공법 선정', '공기단축·경제성·안전성', '특성분석 → 비교검토 → 사전발주'],
  flow: ['Project 특성분석', '코어·외벽 공법 비교', '기준층 Cycle 검토', '간섭·안전성 검토', 'Lead Time 발주'],
  figT: '코어선행 + 외주부 거푸집 구성',
  svg: L +
    '<line x1="20" y1="250" x2="460" y2="250" class="ln"/>' +
    '<rect x="200" y="62" width="80" height="188" class="conc"/>' +
    '<rect x="190" y="38" width="100" height="24" class="bx2"/>' +
    '<line x1="240" y1="38" x2="240" y2="16" class="rd"/><line x1="240" y1="18" x2="300" y2="18" class="rd"/>' +
    '<line x1="120" y1="22" x2="120" y2="250" class="ln2"/><line x1="60" y1="26" x2="185" y2="26" class="ln2"/>' +
    '<rect x="60" y="150" width="140" height="100" class="bx"/><rect x="280" y="150" width="140" height="100" class="bx"/>' +
    '<line x1="60" y1="183" x2="200" y2="183" class="ln2"/><line x1="60" y1="216" x2="200" y2="216" class="ln2"/>' +
    '<line x1="280" y1="183" x2="420" y2="183" class="ln2"/><line x1="280" y1="216" x2="420" y2="216" class="ln2"/>' +
    '<line x1="280" y1="150" x2="420" y2="150" class="rd"/>' +
    '<text x="300" y="54">ACS (코어 선행)</text>' +
    '<text x="306" y="24">CPB</text>' +
    '<text x="60" y="16">T/C</text>' +
    '<text x="350" y="140" text-anchor="middle">외주부 Deck Plate</text>' +
    '<text x="240" y="170" text-anchor="middle">코어</text>' +
    '<text x="162" y="140" text-anchor="middle">골조 후행</text>' +
    '<text x="166" y="56" class="n">①</text><text x="212" y="16" class="n">②</text><text x="430" y="172" class="n">③</text>' +
    E,
  read: '①코어를 ACS로 먼저 상승 → ②CPB·T/C 간섭 검토하며 코어 타설 → ③외주부는 Deck Plate 슬래브로 후행 시공',
  code: '특·종·골·기·외·C·간·슬·안·L (고려사항 10)',
  ov: ['① 초고층(높이 200m 이상 또는 50층 이상)은 코어선행 공법이 많아 거푸집 선정이 공기·안전 좌우',
       '② 공기단축 시공성, 높이에 따른 안전성, 원가절감 경제성을 종합 고려하여 공법 선정'],
  tree: { h: '거푸집 선정 고려 요소', cols: [
      { h: 'Project 특성', k: ['건축규모·높이', '평면형상·Zone', 'Core·Shaft 배치'] },
      { h: '공법 비교', k: ['Slip Form·GCS·ACS', 'T/C 의존도', '층당 Cycle'] },
      { h: '관리 요소', k: ['CPB·간섭', '안전성 검토', 'Lead Time'] }],
    to: '특성 분석 → 공법 비교 → 간섭·안전·발주 검토로 최적 선정' },
  blocks: [
    { h: '거푸집 선정 시 고려사항 ① (계획)', subs: [
      { t: 'Project 특성 파악',
        fig: S + '<circle cx="90" cy="72" r="14" class="ln"/>' +
          '<line x1="90" y1="58" x2="90" y2="15" class="ln"/><line x1="80" y1="82" x2="42" y2="120" class="ln"/><line x1="100" y1="82" x2="138" y2="120" class="ln"/>' +
          '<text x="98" y="28" class="s2">A Zone</text>' +
          '<text x="10" y="140" class="s2">B Zone</text>' +
          '<text x="120" y="140" class="s2">C Zone</text>' +
          '<text x="90" y="77" text-anchor="middle" class="s2">Core</text>' +
          '<text x="170" y="50" class="s2">평면형상·Zone</text>' +
          '<text x="170" y="80" class="s2">Core·Shaft 위치</text>' +
          '<text x="170" y="110" class="s2 r">높이·비정형</text>' + E,
        pts: ['건축규모: 높이·비정형·층고', '평면배치: Core·Shaft·외주부 위치'] },
      { t: '코어·외벽 종합검토',
        fig: S + '<line x1="40" y1="20" x2="40" y2="125" class="ln"/><line x1="40" y1="125" x2="285" y2="125" class="ln"/>' +
          '<rect x="60" y="89" width="40" height="36" class="bx2"/><rect x="140" y="35" width="40" height="90" class="bx2"/><rect x="220" y="71" width="40" height="54" class="bx2"/>' +
          '<text x="44" y="14" class="s2">층당 Cycle</text>' +
          '<text x="80" y="83" text-anchor="middle" class="s2 r">2일</text>' +
          '<text x="160" y="29" text-anchor="middle" class="s2 r">5일</text>' +
          '<text x="240" y="65" text-anchor="middle" class="s2 r">3일</text>' +
          '<text x="80" y="142" text-anchor="middle" class="s2">Slip Form</text>' +
          '<text x="160" y="142" text-anchor="middle" class="s2">GCS</text>' +
          '<text x="240" y="142" text-anchor="middle" class="s2">ACS</text>' + E,
        pts: ['GCS: T/C 지원 필요·Cycle 길다', 'ACS·Slip Form: T/C 지원 불필요'] },
      { t: '골조 방식·구조형식',
        box: [ { h: '코어선행공법', k: ['외주부 거더 접합방식', '외주부 기둥 구조형식'] },
               { h: '구조형식', k: ['RC조: 무량판·Flat Slab', 'SRC조: CFT 충전·내화피복'] } ],
        to: '골조 순서·구조형식에 맞는 거푸집 조합' }
    ] },
    { h: '거푸집 선정 시 고려사항 ② (기준층·간섭)', subs: [
      { t: '기준층 슬래브 경제성',
        box: [ { h: '무량판 (코어+슬래브)', k: ['AL Form'] },
               { h: 'Flat Slab+테두리보', k: ['Table Form'] },
               { h: '무량판 (코어선행)', k: ['Sky Deck', '외벽 ACS·내벽 AL Form'] } ],
        to: '시공성 비슷하면 경제성 우선 비교 (3 Day Cycle 기준)' },
      { t: 'CPB 고정방식 제한',
        fig: S + '<rect x="40" y="40" width="60" height="95" class="bx"/>' +
          '<line x1="90" y1="20" x2="90" y2="135" class="rd"/><line x1="90" y1="22" x2="125" y2="22" class="rd"/>' +
          '<text x="98" y="16" class="s2">CPB</text>' +
          '<text x="60" y="95" text-anchor="middle" class="s2">Core</text>' +
          '<text x="140" y="45" class="s2">Core Wall: T/C 간섭</text>' +
          '<text x="140" y="85" class="s2">Slab On: 협소 시 불가</text>' +
          '<text x="140" y="125" class="s2">Wall Bracket</text>' + E,
        pts: ['Core Wall: 내부 거푸집·T/C 간섭', 'Slab On: Core 협소 시 불가', 'Wall Bracket: 외벽 거푸집 간섭'] },
      { t: '간섭 발생 사전검토',
        fig: S + '<rect x="30" y="30" width="110" height="60" class="bx2"/>' +
          '<line x1="120" y1="15" x2="120" y2="140" class="ln"/><line x1="130" y1="15" x2="130" y2="140" class="ln"/>' +
          '<line x1="140" y1="128" x2="127" y2="95" class="ld"/>' +
          '<text x="65" y="66" class="s2">ACS</text>' +
          '<text x="180" y="40" class="s2">CPB</text>' +
          '<text x="180" y="75" class="s2">Lift Car Mast</text>' +
          '<text x="180" y="110" class="s2">T/C Bracket</text>' +
          '<text x="140" y="142" class="s2 r">간섭부</text>' + E,
        pts: ['CPB·Lift Car Mast·T/C Bracket', 'ACS 상승 경로 간섭 사전 확인'] }
    ] },
    { h: '거푸집 선정 시 고려사항 ③ (안전·발주)', subs: [
      { t: '코어-외주부 슬래브',
        steps: ['코어선행: 신속한 골조 진행', '슬래브 후행 시 고소작업 사고 우려', 'Deck Plate로 철골보 위 슬래브 신속 형성'] },
      { t: '거푸집 안전성 검토',
        steps: ['하중계산: 고정·충격·작업하중·측압', '응력검토: 휨·전단·처짐', '부재 간격: 장선·멍에·동바리'] },
      { t: 'Lead Time 고려 발주',
        fig: S + '<line x1="30" y1="15" x2="30" y2="130" class="ln"/><line x1="30" y1="130" x2="285" y2="130" class="ln"/>' +
          '<path d="M30,125 C120,125 160,30 275,24" class="rd" fill="none"/>' +
          '<line x1="100" y1="20" x2="100" y2="130" class="ln2 dash"/>' +
          '<text x="40" y="60" class="s2 r">2~3개월</text>' +
          '<text x="110" y="145" class="s2">계획·검토·발주</text>' +
          '<text x="180" y="85" class="s2">반입·설치</text>' +
          '<text x="200" y="16" class="s2">해체·반출</text>' + E,
        pts: ['기준층 Setting 기간 고려', '2~3개월 전 사전 계획·발주'] }
    ] }
  ],
  end: '시공성·경제성·안전성 종합 검토로 최적 거푸집 선정, BIM 시뮬레이션으로 간섭·층당 Cycle 사전 검증 필요'
});

// ================= 1702 갱폼 제작·케이지 =================
items.push({ no: 1702, topic: '갱폼 제작·Cage', ss: 26,
  q: '갱폼(Gang Form)의 제작 시 고려사항 및 케이지(Cage) 구성요소에 대하여 설명하시오.',
  src: '합격자 답안 요약 (구성: 개요 → 제작 시 고려사항 7항목(규격·변화구간·Cage 단수·간섭·탈형·턴버클·안전성) → Cage 구성요소 5항목 → 결론)',
  tip: '제작 시 고려사항(규격·층고·입면·Cage 단수·간섭·탈형보강·턴버클·안전성) + Cage 구성요소(난간·인양고리·발판·사다리·천막)',
  key: ['Gang Form', 'Cage 단수', '층고 변화', '간섭 검토', '탈형보강', '턴버클', '인양고리', '작업발판'],
  wwh: ['외벽 대형 거푸집 + 작업발판 일체', '안전사고·공정지연 방지', '제작 전 규격·간섭·안전성 검토'],
  flow: ['실내 규격 검토', '층고·입면 변화', 'Cage 단수', '간섭·탈형 검토', '안전성 검토', 'Cage 구성'],
  figT: '갱폼 단면 (거푸집 + Cage)',
  svg: L +
    '<rect x="120" y="20" width="24" height="240" class="conc"/>' +
    '<rect x="20" y="150" width="100" height="12" class="conc"/>' +
    '<rect x="144" y="30" width="10" height="130" class="bx2"/>' +
    '<line x1="154" y1="40" x2="240" y2="40" class="ln"/>' +
    '<polyline points="192,40 192,22 208,22 208,40" class="ln"/>' +
    '<line x1="240" y1="40" x2="240" y2="250" class="ln"/><line x1="154" y1="160" x2="154" y2="250" class="ln"/>' +
    '<line x1="154" y1="170" x2="240" y2="170" class="ln2"/><line x1="154" y1="210" x2="240" y2="210" class="ln2"/><line x1="154" y1="250" x2="240" y2="250" class="ln2"/>' +
    '<line x1="160" y1="160" x2="232" y2="100" class="rd"/>' +
    '<line x1="215" y1="170" x2="215" y2="210" class="ln2"/><line x1="228" y1="170" x2="228" y2="210" class="ln2"/>' +
    '<text x="214" y="16">인양고리</text>' +
    '<text x="112" y="60" text-anchor="end">갱폼 패널</text>' +
    '<text x="30" y="182">슬래브</text>' +
    '<text x="250" y="130">Cage</text>' +
    '<text x="250" y="95">턴버클</text>' +
    '<text x="250" y="215">작업발판</text>' +
    '<text x="168" y="26" class="n">①</text><text x="176" y="126" class="n">②</text><text x="164" y="202" class="n">③</text>' +
    E,
  read: '①인양고리로 갱폼·Cage를 일체 인양 → ②턴버클로 수직도 조정·벽체 고정 → ③Cage 작업발판에서 타설·탈형 작업',
  code: '규·층·단·간·탈·턴·안 (제작 7) + 난·고·발·사·천 (Cage 5)',
  ov: ['① 갱폼은 거푸집·비계·안전난간·작업발판 등 안전시설을 일체화한 외벽 대형 거푸집',
       '② 내부 거푸집·층고·간섭을 반영한 제작과 Cage 안전시설 확보로 추락재해·공정지연 방지'],
  tree: { h: '제작 시 고려사항', cols: [
      { h: '규격', k: ['실내 거푸집 크기', '개구부·Recess', '폼타이 간격'] },
      { h: '변화 구간', k: ['층고 변화', '입면 변화', 'T/C 반경·Tip Load'] },
      { h: '안전', k: ['간섭 검토', '탈형보강', '안전성 검토'] }],
    to: '규격·변화구간·안전 측면 사전 검토 후 제작' },
  blocks: [
    { h: '제작 시 고려사항 ① (규격·변화구간)', subs: [
      { t: '실내 거푸집 종류·규격',
        fig: S + '<rect x="20" y="20" width="150" height="110" class="bx"/>' +
          '<line x1="60" y1="20" x2="60" y2="130" class="ln2"/>' +
          '<polyline points="25,45 50,75 25,105" class="ln"/>' +
          '<rect x="90" y="50" width="45" height="38" class="bx2"/><line x1="90" y1="50" x2="135" y2="88" class="ln2"/><line x1="135" y1="50" x2="90" y2="88" class="ln2"/>' +
          '<circle cx="155" cy="35" r="5" class="ln"/>' +
          '<text x="180" y="40" class="s2">내부 거푸집 크기</text>' +
          '<text x="180" y="75" class="s2">개구부·Recess</text>' +
          '<text x="180" y="110" class="s2">폼타이 간격</text>' + E,
        pts: ['내부 거푸집 크기와 맞춤', '개구부·Recess·폼타이 간격·위치'] },
      { t: '층고·입면 변화 구간',
        fig: S + '<rect x="40" y="10" width="80" height="52" class="bx"/><rect x="40" y="62" width="80" height="38" class="bx2"/><rect x="40" y="100" width="80" height="20" class="bx"/>' +
          '<text x="130" y="40" class="s2">피난층 4m</text>' +
          '<text x="130" y="86" class="s2">기준층 2.9m</text>' +
          '<text x="130" y="115" class="s2">Pit층 1.5m</text>' +
          '<text x="212" y="50" class="s2 r">입면 변화</text>' +
          '<text x="212" y="70" class="s2">테라스·발코니</text>' + E,
        pts: ['층고 변화: 기준층·피난층·Pit층', '입면 변화: 테라스·발코니·실외기', 'T/C 반경·Tip Load 고려 크기'] },
      { t: 'Cage 단수 검토',
        steps: ['인양 Cycle 검토', '외벽 마감(건축) 계획 반영', '건축물 크기 고려 단수 결정'] }
    ] },
    { h: '제작 시 고려사항 ② (간섭·안전)', subs: [
      { t: '간섭사항 검토',
        box: [ { h: '설비', k: ['Lift Car', 'CPB'] }, { h: '양중', k: ['T/C Bracket', 'T/C 작업반경'] } ],
        to: '제작 전 간섭부 확인으로 인양 불가·재제작 방지' },
      { t: '탈형보강·방수기',
        fig: S + '<rect x="60" y="15" width="12" height="120" class="bx2"/>' +
          '<line x1="50" y1="132" x2="95" y2="132" class="rd"/>' +
          '<rect x="74" y="60" width="10" height="10" class="bx"/>' +
          '<line x1="86" y1="64" x2="155" y2="62" class="ld"/><line x1="96" y1="130" x2="155" y2="127" class="ld"/>' +
          '<text x="20" y="30" class="s2">갱폼</text>' +
          '<text x="160" y="65" class="s2">방수기</text>' +
          '<text x="160" y="88" class="s2">50×50 각파이프</text>' +
          '<text x="160" y="132" class="s2 r">탈형보강</text>' + E,
        pts: ['탈형보강: 탈형 시 거푸집 변형 방지', '방수기: 50×50 각파이프'] },
      { t: '턴버클·벽체 고정',
        fig: S + '<rect x="40" y="10" width="14" height="125" class="conc"/>' +
          '<line x1="150" y1="20" x2="150" y2="140" class="ln"/>' +
          '<line x1="54" y1="120" x2="150" y2="32" class="rd"/>' +
          '<circle cx="54" cy="40" r="4" class="ln"/>' +
          '<text x="165" y="40" class="s2">고정볼트: 위치·개수</text>' +
          '<text x="165" y="80" class="s2 r">턴버클: 강도·위치</text>' +
          '<text x="165" y="130" class="s2">Cage</text>' +
          '<text x="10" y="146" class="s2">벽체</text>' + E,
        pts: ['고정볼트: 위치·개수 검토', '턴버클: 강도·위치 검토'] },
      { t: '거푸집 안전성 검토',
        steps: ['하중검토: 고정·작업하중·측압·풍하중', '응력검토: 휨·전단·처짐', '부재검토: 장선·멍에·턴버클·고리'] }
    ] },
    { h: '케이지(Cage) 구성요소', subs: [
      { t: '안전난간대',
        box: [ { h: '최상부', k: ['@600 × 2단'] }, { h: '중앙부', k: ['@450 × 2단'] } ],
        to: '수직보호망 설치로 추락·낙하물 사고 예방' },
      { t: '작업발판',
        fig: S + '<rect x="30" y="60" width="110" height="30" class="bx2"/><rect x="152" y="60" width="110" height="30" class="bx2"/>' +
          '<circle cx="146" cy="75" r="4" class="ln"/>' +
          '<text x="70" y="50" class="s2">발판</text>' +
          '<text x="150" y="50" class="s2">Joint Bolt 2개소</text>' +
          '<text x="150" y="118" text-anchor="middle" class="s2 r">코너 간격 150mm 이하</text>' +
          '<text x="20" y="142" class="s2">U-Bolt 1개소 이상</text>' + E,
        pts: ['U-Bolt 1개소·Joint Bolt 2개소 이상', '코너 간격 150mm 이하'] },
      { t: '사다리·천막',
        box: [ { h: '안전사다리', k: ['상하 연결', '개구부 덮개'] }, { h: '천막', k: ['강우 시 타설 대비', '한중기 보양'] } ],
        to: '통로·보양 확보로 기상 조건에도 작업 가능' }
    ] }
  ],
  end: '갱폼은 Lead Time을 고려하여 사전 계획·제작하고 Cage 안전시설 확보로 추락·낙하 재해 예방'
});

// ================= 1703 협소 도심지 종합가설계획 =================
items.push({ no: 1703, topic: '종합가설계획', ss: 1,
  q: '대지가 협소한 도심지공사에서 지하 6층, 지상 20층 이상 건축물의 효율적 시공을 위한 종합 가설계획을 설명하시오.',
  src: '합격자 답안 요약 (구성: 개요 → 종합가설 배치도 → 공정·원가·품질/안전 관리계획 → 결론)',
  tip: '배치도 1장(주거·상권·도로·복공) + 공정(민원·Peak Time·양중·Top Down·BIM)·원가·품질안전 3대 관리계획',
  key: ['종합가설계획', '복공구조물', 'Peak Time', '양중장비 설치시점', 'Top Down', 'BIM', '경제적 수명', '위험성 평가'],
  wwh: ['협소 도심지 가설 종합계획', '공정지연·원가손실 방지', '공정·원가·품질안전 관리'],
  flow: ['주변 조사', '배치 계획', '공정 관리', '원가 관리', '품질·안전 관리'],
  figT: '협소 대지 종합가설 배치',
  svg: L +
    '<line x1="20" y1="240" x2="460" y2="240" class="ln"/><line x1="95" y1="50" x2="95" y2="240" class="ln"/>' +
    '<rect x="110" y="70" width="260" height="150" class="ln dash"/>' +
    '<polygon points="150,100 260,100 260,130 180,130 180,190 150,190" class="bx2"/>' +
    '<line x1="240" y1="262" x2="240" y2="224" class="ar"/>' +
    '<line x1="225" y1="220" x2="255" y2="220" class="rd"/>' +
    '<text x="240" y="40" text-anchor="middle">주거지역</text>' +
    '<text x="50" y="150" text-anchor="middle">상권지역</text>' +
    '<text x="300" y="265" text-anchor="middle">도로</text>' +
    '<text x="205" y="121" text-anchor="middle">복공구조물</text>' +
    '<text x="300" y="170">Site</text>' +
    '<text x="240" y="210" text-anchor="middle">Gate</text>' +
    '<text x="278" y="40" class="n">①</text><text x="126" y="112" class="n">②</text><text x="252" y="258" class="n">③</text>' +
    E,
  read: '①주변 주거·상권 영향(민원) 조사 → ②Site 내 복공구조물로 작업공간 확보 → ③도로측 Gate로 자재 반입 동선 확보',
  code: '공(민·P·양·T·B)·원(수·전)·품안(위·H)',
  ov: ['① 대지가 협소한 도심공사는 자재반입·양중 문제로 막대한 공정지연·원가손실 발생 가능',
       '② 주변조사 → 배치계획 → 공정·원가·품질·안전 관리계획 수립으로 효율적 시공'],
  tree: { h: '종합가설계획 관리 요소', cols: [
      { h: '공정', k: ['예상 인원 파악', '양중장비 설치'] },
      { h: '원가', k: ['자재 전용성', '건설기계 수명'] },
      { h: '품질·안전', k: ['마감부위 간섭', '위험성 평가'] }],
    to: '공정·원가·품질·안전 동시 고려한 가설 배치' },
  blocks: [
    { h: '공정 관리계획', subs: [
      { t: '사전 민원 파악',
        steps: ['인근 건축물·상권 파악', '시간대별 유동인구·도로교통', '공종별 건설공해 유발 요인'] },
      { t: 'Peak Time 검토',
        fig: S + '<line x1="30" y1="125" x2="200" y2="125" class="ln"/>' +
          '<polyline points="30,40 70,110 110,40 150,110 190,40" class="ln"/>' +
          '<polyline points="30,110 70,40 110,110 150,40 190,110" class="ln2 dash"/>' +
          '<text x="210" y="45" class="s2">자재</text>' +
          '<text x="210" y="112" class="s2">인력</text>' +
          '<text x="220" y="80" class="s2 r">간섭 최소화</text>' +
          '<text x="22" y="142" class="s2">5시</text>' +
          '<text x="178" y="142" class="s2">13시</text>' + E,
        pts: ['자재 반입·인력 출입 시간 분리', '시간대별 간섭 최소화'] },
      { t: '양중장비 설치시점',
        fig: S + '<line x1="30" y1="15" x2="30" y2="135" class="ln"/><line x1="30" y1="135" x2="285" y2="135" class="ln"/>' +
          '<path d="M30,130 C120,130 150,30 280,25" class="rd" fill="none"/>' +
          '<text x="40" y="120" class="s2">M/C</text>' +
          '<text x="85" y="85" class="s2">CPB</text>' +
          '<text x="115" y="62" class="s2">T/C</text>' +
          '<text x="140" y="40" class="s2">L/C</text>' +
          '<text x="230" y="20" class="s2">E/V</text>' + E,
        pts: ['장비별 설치시점 준수', '양중 지연에 의한 공정지연 사전 방지'] },
      { t: 'Top Down·BIM',
        box: [ { h: 'Top Down', k: ['지상: 자재인양구', '지하: D/A·Loading Deck'] }, { h: 'BIM', k: ['TFT·Precon 시 간섭 파악', '모델링 확인'] } ],
        to: '양중 동선·간섭 사전 해소' }
    ] },
    { h: '원가 관리계획', subs: [
      { t: '건설기계 경제적 수명',
        fig: S + '<line x1="40" y1="15" x2="40" y2="130" class="ln"/><line x1="40" y1="130" x2="285" y2="130" class="ln"/>' +
          '<path d="M45,30 Q155,150 270,30" class="rd" fill="none"/>' +
          '<line x1="45" y1="120" x2="270" y2="50" class="ln2"/>' +
          '<path d="M45,40 Q120,120 270,118" class="ln2 dash" fill="none"/>' +
          '<line x1="157" y1="20" x2="157" y2="130" class="ld"/>' +
          '<text x="46" y="14" class="s2">비용</text>' +
          '<text x="170" y="18" class="s2 r">연간 등가비용</text>' +
          '<text x="240" y="72" class="s2">운용비</text>' +
          '<text x="225" y="108" class="s2">투자비</text>' +
          '<text x="125" y="146" class="s2">최적 수명</text>' + E,
        pts: ['연간 등가비용 최소 시점 = 최적 수명', '건설기계 사용기간 경제성 검토'] },
      { t: '자재 전용 최대화',
        box: [ { h: '기존', k: ['재래식 거푸집', '시스템 동바리'] }, { h: '변경', k: ['테이블 폼'] } ],
        to: '가설자재 설치기간·노무비 투입 절감' }
    ] },
    { h: '품질·안전 관리계획', subs: [
      { t: '위험성 평가 실시',
        steps: ['위험성 평가: 작업 위험등급 구분', 'TBM 전파: 위험작업 인지', '조치 평가: 이행 여부 확인'] },
      { t: 'Hold Point 점검',
        box: [ { h: '자체', k: ['검측 Check List'] }, { h: '협력사', k: ['품질관리계획 이행'] } ],
        to: 'Hold Point 설정으로 단계별 검사' }
    ] }
  ],
  end: 'BIM 기반 가설 배치·양중 시뮬레이션으로 공정·원가·품질·안전 동시 확보, 착공 전 종합가설계획 확정 필요'
});

// ================= 1704 세륜시설·가설울타리 =================
items.push({ no: 1704, topic: '세륜시설·가설울타리', ss: 99,
  q: '건설현장의 세륜시설 및 가설울타리 설치기준에 대하여 설명하시오.',
  src: '합격자 답안 요약 (구성: 개요·비산먼지 신고대상·소음 규제기준 → 세륜시설 3종 기준 → 가설울타리·지지대 기준 → 결론)',
  tip: '비산먼지 신고대상·소음 규제 → 세륜시설(자동식·수조식·측면살수) 수치 → 울타리 높이·지지대 수치',
  key: ['비산먼지 신고', '소음·진동 규제', '자동식 세륜', '살수길이 1.5배', '살수압 3kgf/cm²', '수조식', '가설울타리 1.8m', '지지대'],
  wwh: ['세륜시설·가설울타리', '비산먼지·소음 건설공해 저감', '설치기준 수치 준수'],
  flow: ['신고대상 확인', '세륜시설 선정', '세륜시설 설치', '울타리 높이 결정', '지지대 설치'],
  figT: 'Roller식 자동 세륜시설',
  svg: L +
    '<line x1="20" y1="230" x2="460" y2="230" class="ln"/>' +
    '<rect x="100" y="210" width="280" height="20" class="bx2"/>' +
    '<circle cx="180" cy="196" r="13" class="ln"/><circle cx="290" cy="196" r="13" class="ln"/><circle cx="320" cy="196" r="13" class="ln"/>' +
    '<rect x="150" y="120" width="180" height="62" class="bx"/><rect x="330" y="140" width="40" height="42" class="bx"/>' +
    '<line x1="118" y1="208" x2="160" y2="188" class="ar"/><line x1="370" y1="208" x2="345" y2="190" class="ar"/>' +
    '<line x1="100" y1="95" x2="380" y2="95" class="ar"/><line x1="380" y1="95" x2="100" y2="95" class="ar"/>' +
    '<text x="240" y="85" text-anchor="middle">살수길이 (차량 1.5배 이상)</text>' +
    '<text x="20" y="180">살수압 3kgf/cm²</text>' +
    '<text x="240" y="160" text-anchor="middle">세륜 차량</text>' +
    '<text x="240" y="258" text-anchor="middle">Roller Type</text>' +
    '<text x="378" y="126">측면 살수</text>' +
    '<text x="80" y="222" class="n">①</text><text x="388" y="102" class="n">②</text><text x="160" y="262" class="n">③</text>' +
    E,
  read: '①바퀴에 살수하며 Roller 위에서 회전 세척 → ②살수길이 차량 1.5배 이상 확보 → ③Roller Type 동등 이상 성능, 세륜·측면 살수 후 운행',
  code: '신·소 → 자·수·운 (세륜 3) → 높·소·지 (울타리)',
  ov: ['① 건설현장 비산먼지·소음 발생 시 주변 민가·구조물에 건설공해 유발',
       '② 비산먼지·소음·진동 저감을 위해 세륜시설·가설울타리 설치기준 준수'],
  tree: { h: '비산먼지 착공신고 대상', cols: [
      { h: '건축물 축조', k: ['연면적 1,000㎡ 이상'] },
      { h: '토목·조경', k: ['토목 1,000㎡·200m', '조경 5,000㎡ 이상'] },
      { h: '지반조성', k: ['해체 연면적 3,000㎡', '토공·정지 1,000㎡'] }],
    to: '신고대상 공사는 세륜시설·울타리 등 저감시설 설치' },
  blocks: [
    { h: '소음·진동 규제 기준', subs: [
      { t: '주거지역 등 소음기준',
        fig: S + '<line x1="40" y1="20" x2="40" y2="128" class="ln"/><line x1="40" y1="128" x2="285" y2="128" class="ln"/>' +
          '<rect x="60" y="38" width="40" height="90" class="bx2"/><rect x="140" y="30" width="40" height="98" class="bx2"/><rect x="220" y="53" width="40" height="75" class="bx2"/>' +
          '<text x="80" y="32" text-anchor="middle" class="s2 r">60</text>' +
          '<text x="160" y="24" text-anchor="middle" class="s2 r">65</text>' +
          '<text x="240" y="47" text-anchor="middle" class="s2 r">50</text>' +
          '<text x="80" y="145" text-anchor="middle" class="s2">아침·저녁</text>' +
          '<text x="160" y="145" text-anchor="middle" class="s2">주간</text>' +
          '<text x="240" y="145" text-anchor="middle" class="s2">야간</text>' +
          '<text x="4" y="14" class="s2">dB(A)</text>' + E,
        pts: ['주거·녹지·학교 주변: 60·65·50 dB(A)', '그 밖의 지역(상업 등): 65·70·50'] }
    ] },
    { h: '세륜시설 설치기준', subs: [
      { t: '자동식 세륜시설',
        fig: S + '<rect x="40" y="95" width="220" height="14" class="bx2"/>' +
          '<circle cx="95" cy="84" r="10" class="ln"/><circle cx="200" cy="84" r="10" class="ln"/><circle cx="222" cy="84" r="10" class="ln"/>' +
          '<rect x="75" y="45" width="160" height="28" class="bx"/>' +
          '<line x1="40" y1="30" x2="260" y2="30" class="ar"/>' +
          '<text x="150" y="22" text-anchor="middle" class="s2 r">1.5배 이상</text>' +
          '<text x="150" y="130" text-anchor="middle" class="s2">Roller Type</text>' +
          '<text x="268" y="88" class="s2">살수</text>' + E,
        pts: ['살수길이: 차량 1.5배·살수압 3kgf/cm²', 'Roller Type 동등 이상 성능', '세륜·측면 살수 후 운행'] },
      { t: '수조식 세륜시설',
        fig: S + '<polyline points="40,40 40,110 260,110 260,40" class="ln"/>' +
          '<line x1="40" y1="60" x2="260" y2="60" class="ln2 dash"/>' +
          '<line x1="60" y1="62" x2="60" y2="108" class="ar"/>' +
          '<text x="150" y="52" text-anchor="middle" class="s2">세륜수</text>' +
          '<text x="70" y="92" class="s2 r">깊이 20cm 이상</text>' +
          '<text x="175" y="92" class="s2">침전조·순환</text>' +
          '<text x="150" y="134" text-anchor="middle" class="s2">길이: 차량 2배 이상</text>' + E,
        pts: ['넓이 차량 1.2배·깊이 20cm 이상', '길이 차량 2배 이상, 침전조·순환배관'] },
      { t: '운행·살수 조치',
        box: [ { h: '운행', k: ['세륜·측면살수 후 운행', '공사장 내 20km/h 이하'] }, { h: '살수', k: ['통행도로 1일 1회 이상'] } ],
        to: '바퀴 토사 유출·도로 비산먼지 방지' }
    ] },
    { h: '가설울타리 설치기준', subs: [
      { t: '울타리 설치높이',
        fig: S + '<line x1="20" y1="130" x2="280" y2="130" class="ln"/>' +
          '<rect x="140" y="20" width="8" height="110" class="bx2"/>' +
          '<line x1="125" y1="128" x2="125" y2="24" class="ar"/>' +
          '<text x="50" y="50" class="s2">외부</text>' +
          '<text x="230" y="50" class="s2">내부</text>' +
          '<text x="60" y="95" class="s2 r">1.8m 이상</text>' +
          '<text x="160" y="100" class="s2">주거 50m 내 3m</text>' + E,
        pts: ['설치높이 1.8m 이상', '주거·상가 50m 이내: 3m 이상'] },
      { t: '지지대',
        fig: S + '<line x1="100" y1="20" x2="100" y2="140" class="ln"/>' +
          '<line x1="20" y1="112" x2="280" y2="112" class="ln2"/>' +
          '<line x1="100" y1="42" x2="185" y2="108" class="ln"/>' +
          '<rect x="172" y="104" width="30" height="12" class="conc"/>' +
          '<text x="110" y="30" class="s2">상부 1/5 지점 연결</text>' +
          '<text x="110" y="136" class="s2 r">매입깊이 0.5m</text>' +
          '<text x="205" y="80" class="s2">지지대</text>' +
          '<text x="20" y="60" class="s2">단부막이</text>' + E,
        pts: ['매입깊이 0.5m 이상·양생 2일 이상', '상부 1/5 지점 연결·단부막이 설치'] }
    ] }
  ],
  end: '세륜·측면살수·울타리를 법정 기준 이상 설치·유지관리, 비산먼지 실시간 모니터링으로 민원 최소화'
});

// ================= 1705 복공구조물 =================
items.push({ no: 1705, topic: '복공구조물', ss: 0,
  q: '복공구조물의 설계기준과 관리사항에 대해 설명하시오.',
  src: '합격자 답안 요약 (구성: 개요 → 배치 고려사항 → 설계기준(구조검토·부재 Section) → 설계·설치·사용 시 관리사항 → 결론, 같은 주제 다른 답안의 Strut 간섭·미끄럼 방지 보충)',
  tip: '배치 고려 → 설계기준(DB-24·충격계수 0.3·처짐 L/400·부재 Section) → 설계·설치·사용 단계 관리(수직도 1/300·계측)',
  key: ['복공판', '주형보', '주형받침보', 'Post Pile', 'DB-24·충격계수 0.3', '수직도 1/300', '처짐 계측', '미끄럼 방지'],
  wwh: ['차량·장비 이동용 가설구조물', '붕괴 시 중대재해 예방', '설계~해체 품질·안전관리'],
  flow: ['배치 검토', '구조 검토', '부재 설계', '설치 관리', '사용 중 계측'],
  figT: '복공구조물 단면 (복공판-주형보-받침보-Post Pile)',
  svg: L +
    '<rect x="20" y="74" width="40" height="166" class="soil"/><rect x="420" y="74" width="40" height="166" class="soil"/>' +
    '<rect x="20" y="240" width="440" height="30" class="soil"/>' +
    '<rect x="60" y="60" width="360" height="14" class="bx2"/>' +
    '<rect x="60" y="74" width="360" height="16" class="bx"/>' +
    '<rect x="110" y="90" width="60" height="12" class="bx"/><rect x="310" y="90" width="60" height="12" class="bx"/>' +
    '<line x1="140" y1="102" x2="140" y2="262" class="ln"/><line x1="340" y1="102" x2="340" y2="262" class="ln"/>' +
    '<line x1="200" y1="20" x2="200" y2="56" class="ar"/><line x1="240" y1="20" x2="240" y2="56" class="ar"/>' +
    '<text x="260" y="34">장비 하중</text>' +
    '<text x="425" y="52">복공판</text>' +
    '<text x="230" y="125" text-anchor="middle">주형보</text>' +
    '<text x="380" y="125" text-anchor="middle">주형받침보</text>' +
    '<text x="150" y="200">Post Pile</text>' +
    '<text x="240" y="262" text-anchor="middle">굴착저면</text>' +
    '<text x="176" y="50" class="n">①</text><text x="286" y="128" class="n">②</text><text x="112" y="200" class="n">③</text>' +
    E,
  read: '①장비 하중이 복공판에 작용 → ②주형보·주형받침보로 전달 → ③Post Pile을 통해 지지층으로 전달',
  code: '배(동·터·간) → 설(하·부) → 관(설·설치·사용)',
  ov: ['① 복공구조물은 부지 협소·대규모 현장의 터파기·지하공사 시 차량·장비 이동을 위한 가설구조물',
       '② 설계·관리 미흡 시 중대재해 우려 → 설계부터 해체까지 품질·안전관리 필요'],
  tree: { h: '복공구조물 배치 시 고려사항', cols: [
      { h: '동선', k: ['진출입구 동선', '적치장 공간'] },
      { h: '터파기', k: ['터파기 여유폭', 'Gate 위치'] },
      { h: '간섭', k: ['버팀대 Strut', '흙막이 부재'] }],
    to: '동선·작업성과 연결하중 검토하여 배치' },
  blocks: [
    { h: '복공구조물 설계기준', subs: [
      { t: '구조검토 (하중)',
        fig: S + '<line x1="50" y1="70" x2="250" y2="70" class="ln"/>' +
          '<polygon points="50,70 40,90 60,90" class="ln"/><polygon points="250,70 240,90 260,90" class="ln"/>' +
          '<line x1="80" y1="32" x2="80" y2="66" class="ar"/><line x1="125" y1="32" x2="125" y2="66" class="ar"/><line x1="175" y1="32" x2="175" y2="66" class="ar"/><line x1="220" y1="32" x2="220" y2="66" class="ar"/>' +
          '<text x="150" y="22" text-anchor="middle" class="s2 r">DB-24 + 충격 0.3</text>' +
          '<text x="150" y="115" text-anchor="middle" class="s2">받침 중심간 지간</text>' +
          '<text x="150" y="138" text-anchor="middle" class="s2">단순보 가정</text>' + E,
        pts: ['설계차량하중 DB-24·충격계수 0.3', '실제 장비조합 하중 별도 검토', '받침 중심간 지간 단순보, 처짐 L/400'] },
      { t: '장변방향 Section',
        fig: S + '<line x1="30" y1="40" x2="270" y2="40" class="ln"/>' +
          '<line x1="30" y1="52" x2="270" y2="52" class="ln2"/><line x1="30" y1="92" x2="270" y2="92" class="ln2"/>' +
          '<polyline points="30,52 150,92 270,52" class="ln2"/><polyline points="30,92 150,52 270,92" class="ln2"/>' +
          '<text x="150" y="30" text-anchor="middle" class="s2">복공판</text>' +
          '<text x="20" y="120" class="s2">주형보(상현재)</text>' +
          '<text x="145" y="120" class="s2">주형받침보(하현재)</text>' + E,
        pts: ['주형보: 상현재', '주형받침보: 하현재'] },
      { t: '부재 규격',
        box: [ { h: '상현재', k: ['H-600×300'] }, { h: '하현재', k: ['2H-300×300'] }, { h: 'Post Pile', k: ['H-300×300'] } ],
        to: '부재별 규격 설계 후 시공' }
    ] },
    { h: '설계·설치 시 관리사항', subs: [
      { t: '설계 시',
        steps: ['진출입구 동선·적치장 공간 확보', '터파기 여유폭 고려 설치', '흙막이 부재 간섭 (Post Pile·Strut)'] },
      { t: 'Strut 간섭 검토',
        fig: S + '<line x1="20" y1="25" x2="280" y2="25" class="ln"/>' +
          '<line x1="80" y1="25" x2="80" y2="115" class="ln"/><line x1="180" y1="25" x2="180" y2="115" class="ln"/>' +
          '<line x1="20" y1="100" x2="280" y2="100" class="rd"/>' +
          '<text x="90" y="45" class="s2">Post Pile</text>' +
          '<text x="225" y="92" class="s2">Strut</text>' +
          '<text x="150" y="134" text-anchor="middle" class="s2 r">600mm 간격 확보</text>' + E,
        pts: ['Strut와 600mm 간격 확보', '간섭 시 설계 변경'] },
      { t: 'Post Pile 설치',
        fig: S + '<rect x="20" y="40" width="260" height="60" class="soil"/>' +
          '<line x1="20" y1="100" x2="280" y2="100" class="ln"/>' +
          '<line x1="150" y1="10" x2="150" y2="140" class="ln"/>' +
          '<text x="170" y="30" class="s2">수직도 1/300 이하</text>' +
          '<text x="170" y="125" class="s2 r">지지층 N50 이상</text>' +
          '<text x="40" y="125" class="s2">근입깊이</text>' + E,
        pts: ['Post Pile 간격·근입깊이 준수', '수직도 1/300 이하 관리'] },
      { t: '복공판 미끄럼 방지',
        fig: S + '<rect x="30" y="40" width="110" height="60" class="bx3"/><rect x="160" y="40" width="110" height="60" class="bx"/>' +
          '<text x="85" y="30" text-anchor="middle" class="s2">MMA 코팅</text>' +
          '<text x="215" y="30" text-anchor="middle" class="s2">일반</text>' +
          '<text x="85" y="122" text-anchor="middle" class="s2 r">55~70</text>' +
          '<text x="215" y="122" text-anchor="middle" class="s2">30~40</text>' +
          '<text x="150" y="145" text-anchor="middle" class="s2">미끄럼계수</text>' + E,
        pts: ['MMA 코팅 미끄럼계수 55~70', '일반 30~40 → 코팅으로 장비 전도 방지'] }
    ] },
    { h: '사용 시 관리사항', subs: [
      { t: '주기적 계측관리',
        fig: S + '<line x1="40" y1="40" x2="260" y2="40" class="ln"/>' +
          '<line x1="80" y1="40" x2="80" y2="140" class="ln"/><line x1="220" y1="40" x2="220" y2="140" class="ln"/>' +
          '<path d="M80,40 Q150,80 220,40" class="rd" fill="none"/>' +
          '<rect x="250" y="28" width="12" height="12" class="bx"/>' +
          '<text x="150" y="90" text-anchor="middle" class="s2 r">처짐</text>' +
          '<text x="228" y="20" class="s2">Sensor</text>' +
          '<text x="230" y="110" class="s2">좌굴</text>' + E,
        pts: ['처짐·좌굴 변위 주기적 Check', 'Sensor 계측으로 사고 예방'] },
      { t: '하중·장비 관리',
        box: [ { h: '허용하중', k: ['설계하중 이하 관리', '초과 시 추가 보강'] }, { h: '사고 예방', k: ['신호수 배치', '안전난간 설치'] } ],
        to: '설계하중 준수·장비 통제로 붕괴·추락 예방' }
    ] }
  ],
  end: '복공구조물은 설계하중 준수·계측관리로 설계부터 해체까지 품질·안전관리하여 중대재해 예방'
});

// ================= 1706 Jack Support =================
items.push({ no: 1706, topic: 'Jack Support', ss: 0,
  q: '가설공사에서 Jack Support 설치위치와 설치 시 유의사항에 대하여 설명하시오.',
  src: '합격자 답안 요약 (구성: 개요 → 설치위치(1방향·2방향 슬래브) → 설치 시 유의사항 6항목 → 설치 후 관리사항 → 결론)',
  tip: '1방향·2방향 슬래브 설치위치(스팬 6.0m 기준) → 상·하부 동일위치·다개층·수직도·고무판 → 설치 후 차량·펌프카 관리',
  key: ['Jack Support', '동바리 해체 후 균열 방지', '스팬 6.0m', '상·하부 동일위치', '수직도', 'Punching Shear', '고무판', '15km/h 이하'],
  wwh: ['지하구조물 보·Slab 하부 가설지주', '균열·처짐 방지 품질확보', '구조검토 후 설치·관리'],
  flow: ['구조계산', '설치위치 결정', '동일위치 설치', '수직도 점검', '차량·장비 관리'],
  figT: '상·하부층 동일위치 Jack Support',
  svg: L +
    '<rect x="40" y="40" width="400" height="14" class="conc"/><rect x="40" y="140" width="400" height="14" class="conc"/><rect x="40" y="240" width="400" height="14" class="conc"/>' +
    '<rect x="190" y="14" width="80" height="26" class="bx2"/>' +
    '<line x1="150" y1="58" x2="150" y2="136" class="ln"/><line x1="250" y1="58" x2="250" y2="136" class="ln"/><line x1="350" y1="58" x2="350" y2="136" class="ln"/>' +
    '<line x1="150" y1="158" x2="150" y2="236" class="ln"/><line x1="250" y1="158" x2="250" y2="236" class="ln"/><line x1="350" y1="158" x2="350" y2="236" class="ln"/>' +
    '<rect x="142" y="54" width="16" height="5" class="bx"/><rect x="242" y="54" width="16" height="5" class="bx"/><rect x="342" y="54" width="16" height="5" class="bx"/>' +
    '<rect x="142" y="154" width="16" height="5" class="bx"/><rect x="242" y="154" width="16" height="5" class="bx"/><rect x="342" y="154" width="16" height="5" class="bx"/>' +
    '<line x1="250" y1="30" x2="250" y2="262" class="ld"/>' +
    '<text x="280" y="30">차량 하중</text>' +
    '<text x="50" y="100">지하1층</text>' +
    '<text x="50" y="200">지하2층</text>' +
    '<text x="360" y="100">Jack Support</text>' +
    '<text x="262" y="200">동일 위치</text>' +
    '<text x="166" y="32" class="n">①</text><text x="160" y="104" class="n">②</text><text x="228" y="204" class="n">③</text>' +
    E,
  read: '①차량·장비 하중이 상부 Slab에 작용 → ②Jack Support가 Slab 하부에서 지지 → ③상·하부층 동일위치로 하중을 하부까지 전달',
  code: '위(1·2방향) → 동·다·수·적·P·고 → 강·펌·속',
  ov: ['① Jack Support는 지하구조물 동바리 해체 후 균열 방지를 위해 구조계산으로 보·Slab 하부에 설치하는 가설지주',
       '② 스팬·방향별 설치위치 결정, 동일위치·수직도 관리와 차량 통제로 Slab 균열 방지'],
  tree: { h: 'Jack Support 설치위치', cols: [
      { h: '1방향 Slab', k: ['6.0m 이하: 중앙', '6.0m 초과: 추가'] },
      { h: '2방향 Slab', k: ['6.0m 이하: 각재', '6.0m 초과: 보강'] },
      { h: '다개층', k: ['하부층부터 설치', '해체는 역순'] }],
    to: '스팬·방향별 위치 결정 후 상·하 동일 축선 설치' },
  blocks: [
    { h: 'Jack Support 설치위치', subs: [
      { t: '1방향 슬래브',
        fig: S + '<line x1="30" y1="25" x2="30" y2="112" class="ln"/><line x1="130" y1="25" x2="130" y2="112" class="ln"/>' +
          '<line x1="160" y1="25" x2="160" y2="112" class="ln"/><line x1="260" y1="25" x2="260" y2="112" class="ln"/>' +
          '<circle cx="80" cy="42" r="5" class="ln"/><circle cx="80" cy="70" r="5" class="ln"/><circle cx="80" cy="98" r="5" class="ln"/>' +
          '<circle cx="195" cy="42" r="5" class="ln"/><circle cx="195" cy="70" r="5" class="ln"/><circle cx="195" cy="98" r="5" class="ln"/>' +
          '<circle cx="225" cy="42" r="5" class="ln"/><circle cx="225" cy="70" r="5" class="ln"/><circle cx="225" cy="98" r="5" class="ln"/>' +
          '<text x="80" y="16" text-anchor="middle" class="s2">중앙 1열</text>' +
          '<text x="210" y="16" text-anchor="middle" class="s2">2열 배치</text>' +
          '<text x="80" y="134" text-anchor="middle" class="s2 r">6.0m 이하</text>' +
          '<text x="210" y="134" text-anchor="middle" class="s2 r">6.0m 초과</text>' + E,
        pts: ['스팬 6.0m 이하: 중앙 1열', '스팬 6.0m 초과: 열 추가 배치'] },
      { t: '2방향 슬래브',
        fig: S + '<rect x="30" y="20" width="100" height="90" class="ln"/><rect x="160" y="20" width="100" height="90" class="ln"/>' +
          '<rect x="72" y="50" width="16" height="30" class="bx2"/>' +
          '<circle cx="80" cy="35" r="5" class="ln"/><circle cx="80" cy="95" r="5" class="ln"/>' +
          '<circle cx="210" cy="35" r="5" class="ln"/><circle cx="210" cy="95" r="5" class="ln"/><circle cx="175" cy="65" r="5" class="ln"/><circle cx="245" cy="65" r="5" class="ln"/><circle cx="210" cy="65" r="5" class="ln"/>' +
          '<text x="80" y="134" text-anchor="middle" class="s2">6.0m 이하: 각재</text>' +
          '<text x="210" y="134" text-anchor="middle" class="s2 r">6.0m 초과: 보강</text>' + E,
        pts: ['6.0m 이하: Slab 중앙 2m 각재 설치', '6.0m 초과: 보강 설치'] }
    ] },
    { h: 'Jack Support 설치 시 유의사항', subs: [
      { t: '상·하부층 동일위치',
        fig: S + '<line x1="30" y1="30" x2="220" y2="30" class="ln"/><line x1="30" y1="80" x2="220" y2="80" class="ln"/><line x1="30" y1="130" x2="220" y2="130" class="ln"/>' +
          '<line x1="100" y1="32" x2="100" y2="78" class="ln2"/><line x1="200" y1="32" x2="200" y2="78" class="ln2"/>' +
          '<line x1="100" y1="82" x2="100" y2="128" class="ln2"/><line x1="200" y1="82" x2="200" y2="128" class="ln2"/>' +
          '<text x="230" y="60" class="s2">지하1층</text>' +
          '<text x="230" y="110" class="s2">지하2층</text>' +
          '<text x="150" y="60" text-anchor="middle" class="s2 r">동일 축선</text>' + E,
        pts: ['상·하부층 동일 위치 설치', '다개층: 하부층부터 설치·해체는 역순'] },
      { t: '수직도 준수',
        steps: ['설치 시 수직도 확인 (Level·추)', '상·하부 Head·Base 밀착', '정기 점검·풀림 재조임', '부적합 시 즉시 재설치'] },
      { t: '고무판·각재 설치',
        fig: S + '<line x1="80" y1="20" x2="80" y2="100" class="ln"/><rect x="60" y="100" width="40" height="10" class="bx3"/>' +
          '<line x1="220" y1="20" x2="220" y2="95" class="ln"/><rect x="200" y="95" width="40" height="8" class="bx2"/><rect x="200" y="103" width="40" height="8" class="bx2"/>' +
          '<line x1="20" y1="111" x2="280" y2="111" class="ln2"/>' +
          '<text x="80" y="132" text-anchor="middle" class="s2 r">고무판</text>' +
          '<text x="220" y="132" text-anchor="middle" class="s2">각재</text>' +
          '<text x="100" y="40" class="s2">Jack Support</text>' + E,
        pts: ['하부 고무판: 진동·충격 완화', '각재 설치로 하중 분산'] },
      { t: '적재·Punching 관리',
        box: [ { h: '자재 적재', k: ['허용높이 초과 적재 시', '추가 구조검토'] }, { h: 'Punching Shear', k: ['균열 방지', '설치위치 Slab에 표시'] } ],
        to: '집중하중에 의한 Slab 손상 방지' }
    ] },
    { h: 'Jack Support 설치 후 관리사항', subs: [
      { t: '펌프카 타설 시 보강',
        fig: S + '<rect x="90" y="55" width="120" height="40" class="bx"/>' +
          '<line x1="90" y1="55" x2="50" y2="30" class="ln"/><line x1="210" y1="55" x2="250" y2="30" class="ln"/><line x1="90" y1="95" x2="50" y2="120" class="ln"/><line x1="210" y1="95" x2="250" y2="120" class="ln"/>' +
          '<circle cx="50" cy="30" r="6" class="ln"/><circle cx="250" cy="30" r="6" class="ln"/><circle cx="50" cy="120" r="6" class="ln"/><circle cx="250" cy="120" r="6" class="ln"/>' +
          '<text x="150" y="20" text-anchor="middle" class="s2 r">아웃트리거 4개소</text>' +
          '<text x="150" y="80" text-anchor="middle" class="s2">펌프카</text>' +
          '<text x="262" y="140" class="s2">보강</text>' + E,
        pts: ['아웃트리거 4개소 하부 추가 보강', '펌프카·레미콘 각 2대 위치 고려'] },
      { t: '차량 통행 관리',
        box: [ { h: '강도 확보 전', k: ['차량 통행 금지'] }, { h: '진출입 시', k: ['운행속도 15km/h 이하'] } ],
        to: '설계기준강도 이상 확보 후 통행 허용' }
    ] }
  ],
  end: 'Jack Support는 구조검토·승인 후 설치, 동일위치·수직도 관리와 차량·장비 하중 통제로 Slab 균열 방지'
});

// ================= 1707 초고층 양중계획 =================
items.push({ no: 1707, topic: '초고층 양중계획', ss: 3,
  q: '초고층 건축공사에서 자재 양중계획 시 고려사항과 양중기계 선정과 배치방법을 설명하시오.',
  src: '합격자 답안 요약 (구성: 개요 → 양중계획 고려사항 6항목 → 양중기계 선정 Process → 배치방법(설계조건·공사조건) → 결론)',
  tip: '고려사항 6개(규모·야적장·인접·반입해체·기간·최대중량) → 선정 Process(PDCA) → 배치(설계·공사조건 + 집중부하 기간)',
  key: ['양중계획', 'T/C', 'CPB', 'Hoist', '야적장', '양중횟수 산정', 'Cycle 검토', '집중부하 기간'],
  wwh: ['인력·자재 수직양중', '공기지연·예산 낭비 방지', '선정 Process·배치 검토'],
  flow: ['PJT 특성분석', '현장 Data 수집', '양중횟수·Cycle', '부하 검토', '적용·배치'],
  figT: '공종별 양중계획 (집중부하 기간)',
  svg: L +
    '<line x1="60" y1="20" x2="60" y2="230" class="ln"/><line x1="60" y1="230" x2="460" y2="230" class="ln"/>' +
    '<rect x="80" y="200" width="100" height="14" class="bx2"/>' +
    '<rect x="80" y="175" width="300" height="14" class="bx2"/>' +
    '<rect x="120" y="150" width="260" height="14" class="bx2"/>' +
    '<rect x="150" y="125" width="290" height="14" class="bx2"/>' +
    '<path d="M60,228 C200,220 300,90 440,40" class="rd" fill="none"/>' +
    '<ellipse cx="290" cy="120" rx="45" ry="70" class="ld"/>' +
    '<text x="186" y="212">M/C</text>' +
    '<text x="386" y="187">T/C</text>' +
    '<text x="386" y="162">CPB</text>' +
    '<text x="446" y="137">H/C</text>' +
    '<text x="200" y="60" text-anchor="middle">집중부하 기간</text>' +
    '<text x="120" y="254" text-anchor="middle">공사초기</text>' +
    '<text x="260" y="254" text-anchor="middle">공사중기</text>' +
    '<text x="400" y="254" text-anchor="middle">공사후기</text>' +
    '<text x="64" y="196" class="n">①</text><text x="316" y="62" class="n">②</text><text x="446" y="112" class="n">③</text>' +
    E,
  read: '①공사초기 M/C·T/C로 토공·골조 양중 → ②중기 골조·마감이 겹치는 집중부하 기간 → ③H/C·CPB 배치로 부하 분산',
  code: '규·야·인·반·기·중 → P·D·C·A → 설계·공사조건',
  ov: ['① 건축공사의 초고층화로 양중기계에 의한 인력·자재의 신속한 수직양중이 전체 공기에 영향',
       '② 사전 양중계획 수립과 적정 양중기계 선정·배치로 공기지연 방지'],
  tree: { h: '양중계획 시 고려사항', cols: [
      { h: '건물', k: ['건물 규모·형태', '부재 최대중량'] },
      { h: '현장', k: ['야적장 확보', '인접건물·교통'] },
      { h: '기계', k: ['반입방법·해체', '공사·사용기간'] }],
    to: '건물·현장·기계 조건 반영 양중계획 수립' },
  blocks: [
    { h: '양중기계 선정 Process', subs: [
      { t: 'PDCA 선정 흐름',
        steps: ['Plan: PJT 특성분석', 'Do: 현장 Data 수집', 'Check: 양중횟수·Cycle 부하검토', 'Action: 적용 (NO 시 재검토)'] },
      { t: '건물 규모·형태',
        fig: S + '<line x1="20" y1="130" x2="190" y2="130" class="ln"/>' +
          '<rect x="40" y="30" width="30" height="100" class="bx"/><rect x="95" y="60" width="28" height="70" class="bx"/><rect x="145" y="95" width="28" height="35" class="bx"/>' +
          '<line x1="70" y1="30" x2="195" y2="30" class="ld"/><line x1="123" y1="60" x2="195" y2="60" class="ld"/><line x1="173" y1="95" x2="195" y2="95" class="ld"/>' +
          '<text x="200" y="34" class="s2">500m</text>' +
          '<text x="200" y="64" class="s2">300m</text>' +
          '<text x="200" y="99" class="s2">100m</text>' + E,
        pts: ['높이·형태별 양중능력 검토', '부재 최대중량·크기 반영'] }
    ] },
    { h: '양중기계 배치방법 (설계조건)', subs: [
      { t: '건축물 배치·주변환경',
        fig: S + '<rect x="60" y="20" width="180" height="100" class="ln"/>' +
          '<rect x="10" y="30" width="40" height="80" class="bx"/>' +
          '<rect x="75" y="30" width="44" height="25" class="bx2"/>' +
          '<circle cx="190" cy="65" r="40" class="ld"/>' +
          '<line x1="130" y1="120" x2="160" y2="120" class="rd"/><line x1="20" y1="138" x2="280" y2="138" class="ln2"/>' +
          '<text x="195" y="69" class="s2">T/C</text>' +
          '<text x="78" y="47" class="s2">야적장</text>' +
          '<text x="12" y="20" class="s2">인접건물</text>' +
          '<text x="128" y="112" class="s2">Gate</text>' +
          '<text x="250" y="132" class="s2">도로</text>' + E,
        pts: ['T/C 작업반경·야적장 연계', 'Gate·대지경계·인접건물 검토'] },
      { t: '구조형상·Zoning',
        box: [ { h: '구조형상', k: ['부위별 형상', '부재 중량'] }, { h: 'Zoning', k: ['작업구역 분할', '현황 검토'] } ],
        to: 'Zone별 양중 범위를 고려한 배치' }
    ] },
    { h: '양중기계 배치방법 (공사조건)', subs: [
      { t: '공종별 양중계획',
        fig: S + '<line x1="40" y1="15" x2="40" y2="125" class="ln"/><line x1="40" y1="125" x2="285" y2="125" class="ln"/>' +
          '<rect x="60" y="95" width="50" height="30" class="bx2"/><rect x="140" y="35" width="50" height="90" class="bx3"/><rect x="220" y="65" width="50" height="60" class="bx2"/>' +
          '<text x="85" y="142" text-anchor="middle" class="s2">초기</text>' +
          '<text x="165" y="142" text-anchor="middle" class="s2">중기</text>' +
          '<text x="245" y="142" text-anchor="middle" class="s2">후기</text>' +
          '<text x="165" y="27" text-anchor="middle" class="s2 r">집중부하</text>' +
          '<text x="46" y="14" class="s2">양중량</text>' + E,
        pts: ['초기 토·골조 → 중기 골조·마감 → 후기 외장', '집중부하 기간 고려 양중기계 배치'] },
      { t: '작업반경·간섭',
        fig: S + '<line x1="20" y1="130" x2="290" y2="130" class="ln"/>' +
          '<line x1="120" y1="25" x2="120" y2="130" class="ln"/><line x1="40" y1="25" x2="230" y2="25" class="ln"/>' +
          '<rect x="200" y="70" width="80" height="60" class="bx"/><rect x="150" y="80" width="14" height="50" class="bx2"/>' +
          '<text x="126" y="17" class="s2">T/C</text>' +
          '<text x="40" y="45" class="s2">작업반경</text>' +
          '<text x="212" y="105" class="s2">인접건물</text>' +
          '<text x="157" y="146" text-anchor="middle" class="s2">H/C</text>' + E,
        pts: ['T/C 작업반경·구조물 간섭', '인접건물·외장(커튼월) 간섭 검토'] },
      { t: '차량 접근·야적장',
        box: [ { h: '차량 접근', k: ['Gate·진입로 위치', '대기 공간'] }, { h: '야적장·가공장', k: ['T/C 반경 내 배치', '단계별 이동'] } ],
        to: '단계별 동선 변화에 맞춘 배치 조정' }
    ] }
  ],
  end: '설계~해체 단계까지 양중계획 검토, BIM 양중 시뮬레이션으로 집중부하 분산·안전 운용'
});

// ================= 1708 복수 공장 혼합타설 품질확보 =================
items.push({ no: 1708, topic: '혼합타설 품질확보', ss: 0,
  q: '현장에서 콘크리트의 동시 타설량이 대량이어서 복수의 공장에서 공급받는 경우의 콘크리트 품질확보 방안에 대하여 설명하시오.',
  src: '합격자 답안 요약 (구성: 개요 → 현장 타설 현황 분석 → 레미콘사 선정·재료·배합 → 타설 시 이음부 시험·Zoning → 강도 조기판정 → 결론)',
  tip: '혼합타설 현황(A·B존 이음부) → 레미콘사 선정·재료·배합비 통일 → 이음부 적응성 시험·Zoning → 강도 조기판정',
  key: ['혼합타설', '레미콘사 선정', '배합비 통일', '이음부', '받아들이기 시험', 'Zoning', 'Delay Joint', '조기강도 판정'],
  wwh: ['복수 공장 혼합타설', '이상응결·초기강도 저하 방지', '단계별 품질확보'],
  flow: ['레미콘사 선정', '재료·배합 통일', '이음부 시험', 'Zoning 타설', '조기강도 판정'],
  figT: '복수 공장 혼합타설 현황 (A·B존 이음부)',
  svg: L +
    '<rect x="60" y="50" width="170" height="110" class="bx"/><rect x="250" y="50" width="170" height="110" class="bx"/>' +
    '<rect x="230" y="50" width="20" height="110" class="bx3"/>' +
    '<rect x="80" y="200" width="70" height="40" class="bx2"/><rect x="330" y="200" width="70" height="40" class="bx2"/>' +
    '<line x1="115" y1="198" x2="115" y2="164" class="ar"/><line x1="365" y1="198" x2="365" y2="164" class="ar"/>' +
    '<text x="145" y="110" text-anchor="middle">A존</text>' +
    '<text x="335" y="110" text-anchor="middle">B존</text>' +
    '<text x="240" y="40" text-anchor="middle">이음부</text>' +
    '<text x="115" y="226" text-anchor="middle">A사</text>' +
    '<text x="365" y="226" text-anchor="middle">B사</text>' +
    '<text x="240" y="270" text-anchor="middle">이음부 품질확보 계획</text>' +
    '<text x="56" y="222" class="n">①</text><text x="256" y="148" class="n">②</text><text x="150" y="272" class="n">③</text>' +
    E,
  read: '①A사·B사 레미콘이 각 존으로 공급 → ②존 경계 이음부에서 서로 다른 배합이 만남 → ③이음부 품질확보 계획 수립',
  code: '선·재·배 → 이·받·Z → 적·촉 (조기판정)',
  ov: ['① 콘크리트는 1개 레미콘사 타설로 동일성능 확보가 원칙이나 수급능력·시간 한계로 혼합타설 발생',
       '② 혼합타설은 이상응결·초기강도 저하 우려 → 단계별 품질확보 방안으로 구조체 품질 확보'],
  tree: { h: '혼합타설 문제점', cols: [
      { h: '원인', k: ['수급능력 한계', '시간의 한계', '특수배합'] },
      { h: '현상', k: ['이상응결', '초기강도 저하'] },
      { h: '취약부', k: ['존 경계 이음부', '배합 차이'] }],
    to: '이음부 중심 단계별 품질확보 계획' },
  blocks: [
    { h: '레미콘사 선정·재료·배합', subs: [
      { t: '적정 레미콘사 선정',
        box: [ { h: '운반시간', k: ['배출까지 90분 이내', '차량대수·회전율'] }, { h: '생산능력', k: ['1일 생산량', '특수 콘크리트'] }, { h: '품질관리', k: ['시험실·기기', '생산기록 열람'] } ],
        to: '운반·생산·품질관리 능력 비교 후 선정' },
      { t: '원재료 품질관리',
        box: [ { h: '시멘트', k: ['동일 제조사·종류', '풍화 시멘트 금지'] }, { h: '골재', k: ['입도·입형', '동일 시험기관'] }, { h: '배합수', k: ['염분·불순물 없는 물'] } ],
        to: '동일 원재료·동일성능 혼화제 사용' },
      { t: '복수 공장 배합비 통일',
        fig: S + '<circle cx="150" cy="75" r="22" class="ln"/>' +
          '<circle cx="80" cy="30" r="14" class="ln"/><circle cx="220" cy="30" r="14" class="ln"/><circle cx="80" cy="120" r="14" class="ln"/><circle cx="220" cy="120" r="14" class="ln"/>' +
          '<line x1="92" y1="38" x2="130" y2="62" class="ar"/><line x1="208" y1="38" x2="170" y2="62" class="ar"/><line x1="92" y1="112" x2="130" y2="88" class="ar"/><line x1="208" y1="112" x2="170" y2="88" class="ar"/>' +
          '<text x="150" y="80" text-anchor="middle" class="s2">현장</text>' +
          '<text x="80" y="35" text-anchor="middle" class="s2">A</text>' +
          '<text x="220" y="35" text-anchor="middle" class="s2">B</text>' +
          '<text x="80" y="125" text-anchor="middle" class="s2">C</text>' +
          '<text x="220" y="125" text-anchor="middle" class="s2">D</text>' +
          '<text x="240" y="80" class="s2 r">배합 통일</text>' + E,
        pts: ['레미콘사 배합비 통일로 균일 성능', '배합정보·출하기록 실시간 공유'] }
    ] },
    { h: '타설 시 품질관리', subs: [
      { t: '이음부 적응성 시험',
        steps: ['슬럼프·공기량: 기준치 이내 확인', 'Bleeding·응결시간 확인', '압축강도: 초기·장기 발현 확인', '건조수축량 확인'] },
      { t: '받아들이기 시험',
        fig: S + '<polygon points="30,110 45,50 75,50 90,110" class="ln"/>' +
          '<rect x="140" y="60" width="40" height="50" class="bx2"/><circle cx="160" cy="50" r="8" class="ln"/>' +
          '<line x1="20" y1="110" x2="190" y2="110" class="ln2"/>' +
          '<text x="195" y="45" class="s2">Slump ±2.5cm</text>' +
          '<text x="195" y="80" class="s2">공기량 ±1.5%</text>' +
          '<text x="195" y="115" class="s2 r">염화물 0.3</text>' + E,
        pts: ['Slump ±2.5cm·공기량 ±1.5%', '염화물량 0.3kg/㎥ 이하'] },
      { t: 'Zoning별 레미콘 분배',
        fig: S + '<rect x="40" y="20" width="200" height="110" class="ln"/>' +
          '<rect x="132" y="20" width="16" height="110" class="bx3"/><line x1="40" y1="75" x2="240" y2="75" class="ln2"/>' +
          '<text x="85" y="52" class="s2">A</text>' +
          '<text x="190" y="52" class="s2">B</text>' +
          '<text x="85" y="108" class="s2">C</text>' +
          '<text x="190" y="108" class="s2">D</text>' +
          '<text x="140" y="146" text-anchor="middle" class="s2 r">Delay Joint</text>' + E,
        pts: ['존별 레미콘사 분배 타설', '이음부 Delay Joint로 혼합부 저감'] }
    ] },
    { h: '강도 조기판정', subs: [
      { t: '적산온도 강도 추정',
        fig: S + '<line x1="40" y1="20" x2="40" y2="125" class="ln"/><line x1="40" y1="125" x2="285" y2="125" class="ln"/>' +
          '<path d="M40,125 Q120,40 280,30" class="rd" fill="none"/>' +
          '<line x1="40" y1="60" x2="160" y2="60" class="ld"/><line x1="40" y1="90" x2="100" y2="90" class="ld"/>' +
          '<text x="6" y="64" class="s2">60%</text>' +
          '<text x="6" y="94" class="s2">40%</text>' +
          '<text x="230" y="145" class="s2">적산온도</text>' +
          '<text x="46" y="14" class="s2">압축강도비</text>' + E,
        pts: ['적산온도 측정 → 압축강도 추정', '혼합부 강도 발현 확인'] },
      { t: '촉진 강도 시험',
        box: [ { h: '온수 촉진법', k: ['온수 촉진양생 후 측정'] }, { h: '공시체 조기강도', k: ['7일 강도로 28일 추정'] } ],
        to: '부적합 시 보수·보강 실시' }
    ] }
  ],
  end: '레미콘사 선정·배합 통일·이음부 시험 등 단계별 관리, 출하·운반 실시간 관제로 혼합타설 품질 확보'
});

// ================= 1709 콘크리트 표면결함 =================
items.push({ no: 1709, topic: '콘크리트 표면결함', ss: 33,
  q: '콘크리트 표면에 발생하는 결함의 종류와 특징, 방지 대책에 대하여 설명하시오.',
  src: '합격자 답안 요약 (구성: 개요·특성요인도 → 결함 5종(공동·Honey Comb·Cold Joint·기포·백화) 특징 → 재료·설계·시공 대책 → 결론 그림)',
  tip: '특성요인도(재료·다짐·설계·타설·사람) → 결함 5종 특징(위치·원인·수치) → 재료·설계·시공 방지대책',
  key: ['표면결함', '공동(Void)', 'Honey Comb', 'Cold Joint', '기포', '백화', '이어치기 허용시간', '다짐 간격 500mm'],
  wwh: ['응결·경화 중 표면결함', '내구성 저하 방지', '재료·설계·시공 대책'],
  flow: ['재료 선정', '배근·피복 설계', '타설 높이·속도', '다짐 기준', '거푸집 존치'],
  figT: '벽체 표면결함 위치',
  svg: L +
    '<rect x="40" y="20" width="400" height="230" class="conc"/>' +
    '<rect x="160" y="60" width="120" height="70" class="bx"/><line x1="160" y1="60" x2="280" y2="130" class="ln2"/><line x1="280" y1="60" x2="160" y2="130" class="ln2"/>' +
    '<polygon points="200,130 280,130 268,148 212,148" class="bx3"/>' +
    '<circle cx="104" cy="186" r="6" class="ln"/><circle cx="116" cy="192" r="6" class="ln"/><circle cx="108" cy="200" r="6" class="ln"/>' +
    '<path d="M40,172 Q220,150 440,192" class="rd" fill="none"/>' +
    '<circle cx="322" cy="88" r="3" class="dotf"/><circle cx="332" cy="102" r="3" class="dotf"/><circle cx="320" cy="116" r="3" class="dotf"/>' +
    '<ellipse cx="360" cy="218" rx="30" ry="12" class="ld"/>' +
    '<text x="220" y="55" text-anchor="middle">개구부</text>' +
    '<text x="150" y="148" text-anchor="end">공동(Void)</text>' +
    '<text x="60" y="228">Honey Comb</text>' +
    '<text x="300" y="160">Cold Joint</text>' +
    '<text x="345" y="105">기포</text>' +
    '<text x="395" y="242">백화</text>' +
    '<text x="282" y="144" class="n">①</text><text x="130" y="186" class="n">②</text><text x="420" y="176" class="n">③</text>' +
    E,
  read: '①개구부 하부 충전 불량 → 공동 → ②재료분리로 굵은 골재 노출 Honey Comb → ③이어치기 시간 초과로 Cold Joint',
  code: '공·허·콜·기·백 (결함 5)',
  ov: ['① 콘크리트 타설 후 응결·경화 과정에서 발생하는 표면결함은 내구성 저하의 원인',
       '② 재료·설계·시공 단계별 원인 제거와 타설·다짐 기준 준수로 결함 최소화'],
  tree: { h: '표면결함 특성요인', cols: [
      { h: '재료·운반', k: ['재료 불량', '운반시간 증가'] },
      { h: '설계', k: ['과밀배근', '피복두께 부족'] },
      { h: '타설·다짐', k: ['타설높이 과다', '다짐 부족'] }],
    to: '재료·설계·시공 요인 복합 → 표면결함' },
  blocks: [
    { h: '표면결함의 종류 및 특징', subs: [
      { t: '공동(Void)',
        fig: S + '<rect x="20" y="15" width="260" height="120" class="conc"/>' +
          '<rect x="90" y="30" width="100" height="55" class="bx"/>' +
          '<polygon points="100,85 190,85 175,100 115,100" class="bx3"/>' +
          '<line x1="175" y1="96" x2="212" y2="106" class="ld"/>' +
          '<text x="140" y="62" text-anchor="middle" class="s2">개구부</text>' +
          '<text x="215" y="110" class="s2 r">공동</text>' +
          '<text x="215" y="128" class="s2">충전 불량</text>' + E,
        pts: ['충전되지 않고 비어 있는 공극', '개구부 하부·계단 주변·철골 하부'] },
      { t: 'Honey Comb',
        box: [ { h: '현상', k: ['재료분리로 굵은 골재 표면 노출'] }, { h: '원인', k: ['얇은 벽두께·과밀배근', '타설높이 과다'] } ],
        to: '정도에 따라 무수축 모르타르 또는 재타설 보수' },
      { t: 'Cold Joint',
        fig: S + '<line x1="40" y1="15" x2="40" y2="128" class="ln"/><line x1="40" y1="128" x2="285" y2="128" class="ln"/>' +
          '<path d="M45,30 Q90,110 270,115" class="rd" fill="none"/>' +
          '<text x="46" y="14" class="s2">허용시간</text>' +
          '<text x="250" y="145" class="s2">온도</text>' +
          '<text x="70" y="52" class="s2">25℃ 이하 150분</text>' +
          '<text x="150" y="98" class="s2 r">25℃ 초과 120분</text>' + E,
        pts: ['이어치기 허용시간 초과 시 신·구 접합면', '25℃ 초과 2시간·이하 2.5시간'] },
      { t: '기포·백화',
        box: [ { h: '기포', k: ['수직 경사면 10mm 이하 구멍', '유성 박리제·다짐 부족'] }, { h: '백화', k: ['Ca(OH)₂ + CO₂ → CaCO₃', '시멘트량 과다·저온다습'] } ],
        to: '표면 미관·내구성 저하' }
    ] },
    { h: '표면결함 방지대책', subs: [
      { t: '재료적 대책',
        box: [ { h: '재료', k: ['입도·입형 좋은 골재', '물결합재비 작게'] }, { h: '박리제', k: ['유성 성분 적은 제품'] } ],
        to: '재료분리·기포 원인 제거' },
      { t: '설계 시 대책',
        fig: S + '<rect x="30" y="20" width="200" height="110" class="conc"/>' +
          '<circle cx="60" cy="100" r="6" class="dotf"/><circle cx="90" cy="100" r="6" class="dotf"/><circle cx="120" cy="100" r="6" class="dotf"/><circle cx="150" cy="100" r="6" class="dotf"/><circle cx="180" cy="100" r="6" class="dotf"/>' +
          '<line x1="236" y1="106" x2="236" y2="128" class="ar"/>' +
          '<text x="60" y="80" class="s2">철근 간격</text>' +
          '<text x="120" y="45" class="s2 r">과밀배근 주의</text>' +
          '<text x="240" y="122" class="s2">피복두께</text>' + E,
        pts: ['철근 과밀배근에 유의하여 설계', '충분한 피복두께 확보'] },
      { t: '다짐 기준 준수',
        fig: S + '<rect x="30" y="30" width="240" height="50" class="conc"/><rect x="30" y="80" width="240" height="50" class="conc"/>' +
          '<line x1="90" y1="10" x2="90" y2="96" class="ln"/><line x1="170" y1="10" x2="170" y2="96" class="ln"/>' +
          '<text x="130" y="24" text-anchor="middle" class="s2 r">500mm 이하</text>' +
          '<text x="200" y="22" class="s2">진동기</text>' +
          '<text x="150" y="146" text-anchor="middle" class="s2">하층 100mm 삽입</text>' + E,
        pts: ['하층 100mm 삽입·간격 500mm 이하', '거푸집면 100mm 이내까지 다짐', '진동기 천천히 인발'] },
      { t: '타설·운반 관리',
        steps: ['낙하높이 1.5m 이하·1층 0.4~0.5m', '운반: 비빔~완료 90분 이내 (25℃ 이상)', '거푸집 존치기간 준수'] }
    ] }
  ],
  end: '양질 레미콘도 현장 타설·다짐 미흡 시 표면결함 발생, 타설계획·다짐 기준 준수와 결함부 조기 보수 필요'
});

// ================= 1710 매스콘크리트 온도균열 방지대책 =================
items.push({ no: 1710, topic: '매스 온도균열 대책', ss: 39,
  q: 'Mass 콘크리트 온도균열 방지를 위한 대책에 대하여 설명하시오.',
  src: '합격자 답안 요약 (구성: 개요·Mechanism(내부·외부구속) → 설계·시공·양생 단계별 대책 → 결론 단계별 표)',
  tip: '내부구속(온도상승)·외부구속(온도하강) Mechanism → 설계(Icr·온도철근·CCJ)·시공(저발열·Pre-cooling·분할)·양생(Pipe cooling·보온)',
  key: ['온도균열지수 Icr', '내부구속', '외부구속', 'Crack Control Joint', '저발열 시멘트', 'Pre-cooling', 'Pipe Cooling', 'Delay Joint'],
  wwh: ['내·외부 온도차 온도균열', '미관·구조응력·철근부식 방지', '설계·시공·양생 단계별 대책'],
  flow: ['Icr 관리', '온도철근·유발줄눈', '저발열·Pre-cooling', '분리·분할 타설', 'Pipe Cooling·보온양생'],
  figT: '온도균열 발생 Mechanism (내부·외부구속)',
  svg: L +
    '<rect x="30" y="90" width="170" height="110" class="conc"/>' +
    '<ellipse cx="115" cy="145" rx="55" ry="35" class="ld"/>' +
    '<line x1="115" y1="145" x2="168" y2="145" class="ar"/><line x1="115" y1="145" x2="62" y2="145" class="ar"/>' +
    '<line x1="80" y1="90" x2="85" y2="104" class="rd"/><line x1="115" y1="90" x2="112" y2="105" class="rd"/><line x1="150" y1="90" x2="154" y2="104" class="rd"/>' +
    '<rect x="260" y="200" width="200" height="34" class="soil"/>' +
    '<rect x="280" y="100" width="160" height="100" class="conc"/>' +
    '<line x1="320" y1="100" x2="322" y2="200" class="rd"/><line x1="360" y1="100" x2="358" y2="200" class="rd"/><line x1="400" y1="100" x2="402" y2="200" class="rd"/>' +
    '<line x1="290" y1="86" x2="340" y2="86" class="ar"/><line x1="430" y1="86" x2="380" y2="86" class="ar"/>' +
    '<text x="115" y="40" text-anchor="middle">내부구속 (온도상승)</text>' +
    '<text x="115" y="70" text-anchor="middle">표면균열 0.1~0.2mm</text>' +
    '<text x="115" y="185" text-anchor="middle">팽창</text>' +
    '<text x="360" y="40" text-anchor="middle">외부구속 (온도하강)</text>' +
    '<text x="360" y="68" text-anchor="middle">관통균열 1~2mm</text>' +
    '<text x="340" y="155" text-anchor="middle">수축</text>' +
    '<text x="360" y="224" text-anchor="middle">구속</text>' +
    '<text x="24" y="88" class="n">①</text><text x="444" y="96" class="n">②</text><text x="262" y="196" class="n">③</text>' +
    E,
  read: '①수화열로 내부 팽창 → 표면 인장으로 표면균열(내부구속) → ②온도하강 시 부재 수축 → ③하부 구속으로 관통균열(외부구속)',
  code: '설(I·온·C) → 시(저·프·분) → 양(파·보)',
  ov: ['① Mass 콘크리트는 단면 80cm 이상(하단 구속 시 50cm 이상) 부재로 내·외부 온도차에 의해 온도균열 발생',
       '② 온도균열은 미관 손상·구조응력 저하·철근 부식 유발 → 단계별 방지대책 수립'],
  tree: { h: '온도균열 발생 Mechanism', cols: [
      { h: '내부구속', k: ['온도 상승 시', '내·외부 온도차', '표면균열'] },
      { h: '외부구속', k: ['온도 하강 시', '재령 1~2주', '관통균열'] },
      { h: '원인 요소', k: ['수화열', '단면 크기', '일시 대량 타설'] }],
    to: '내·외부 구속 조건에 따라 균열 → 온도차 저감 필요' },
  blocks: [
    { h: '설계 단계', subs: [
      { t: '온도균열지수 Icr 관리',
        fig: S + '<line x1="40" y1="15" x2="40" y2="130" class="ln"/><line x1="40" y1="130" x2="285" y2="130" class="ln"/>' +
          '<path d="M40,25 C100,25 160,120 260,126" class="rd" fill="none"/>' +
          '<line x1="110" y1="30" x2="110" y2="130" class="ld"/><line x1="170" y1="30" x2="170" y2="130" class="ld"/><line x1="205" y1="30" x2="205" y2="130" class="ld"/>' +
          '<text x="46" y="14" class="s2">균열발생확률</text>' +
          '<text x="268" y="145" class="s2">Icr</text>' +
          '<text x="110" y="145" text-anchor="middle" class="s2">0.7</text>' +
          '<text x="170" y="145" text-anchor="middle" class="s2">1.2</text>' +
          '<text x="205" y="145" text-anchor="middle" class="s2 r">1.5</text>' + E,
        pts: ['균열 제어: Icr 1.5 이상', '균열 제한: Icr 1.2 이상 1.5 미만', '유해균열 제한: Icr 0.7 이상 1.2 미만'] },
      { t: '온도철근 설계',
        fig: S + '<rect x="40" y="30" width="200" height="70" class="bx"/>' +
          '<line x1="45" y1="50" x2="235" y2="50" class="rd"/><line x1="45" y1="65" x2="235" y2="65" class="rd"/><line x1="45" y1="80" x2="235" y2="80" class="rd"/>' +
          '<line x1="40" y1="20" x2="240" y2="20" class="ar"/><line x1="28" y1="30" x2="28" y2="100" class="ar"/>' +
          '<text x="140" y="14" text-anchor="middle" class="s2">ly</text>' +
          '<text x="8" y="70" class="s2">lx</text>' +
          '<text x="246" y="70" class="s2">온도철근</text>' +
          '<text x="140" y="128" text-anchor="middle" class="s2 r">ly/lx &gt; 2</text>' + E,
        pts: ['1방향 Slab (ly/lx 2 초과) 온도철근 설치', '온도변화 수축·팽창 균열 제어'] },
      { t: 'Crack Control Joint',
        fig: S + '<line x1="30" y1="30" x2="270" y2="30" class="ln"/><line x1="30" y1="110" x2="270" y2="110" class="ln"/>' +
          '<polyline points="140,30 145,48 155,48 160,30" class="rd"/><polyline points="140,110 145,92 155,92 160,110" class="rd"/>' +
          '<line x1="150" y1="48" x2="150" y2="92" class="ld"/>' +
          '<circle cx="70" cy="55" r="4" class="dotf"/><circle cx="230" cy="55" r="4" class="dotf"/><circle cx="70" cy="85" r="4" class="dotf"/><circle cx="230" cy="85" r="4" class="dotf"/>' +
          '<text x="150" y="22" text-anchor="middle" class="s2">100mm</text>' +
          '<text x="165" y="45" class="s2">t1</text>' +
          '<text x="165" y="105" class="s2">t2</text>' +
          '<text x="278" y="75" class="s2">T</text>' +
          '<text x="150" y="138" text-anchor="middle" class="s2 r">결손율 35% 이상</text>' + E,
        pts: ['단면 결손율 (t1+t2)/T 35% 이상', '균열을 의도적 유도·분산'] }
    ] },
    { h: '시공 단계', subs: [
      { t: '저발열 시멘트',
        fig: S + '<line x1="40" y1="15" x2="40" y2="128" class="ln"/><line x1="40" y1="128" x2="285" y2="128" class="ln"/>' +
          '<path d="M40,128 Q90,40 270,32" class="ln" fill="none"/>' +
          '<path d="M40,128 Q190,110 270,20" class="rd" fill="none"/>' +
          '<text x="46" y="14" class="s2">강도</text>' +
          '<text x="250" y="145" class="s2">재령</text>' +
          '<text x="60" y="40" class="s2">일반 시멘트</text>' +
          '<text x="170" y="112" class="s2 r">저발열 시멘트</text>' + E,
        pts: ['Fly Ash·중용열·고로슬래그 B종', '수화열 감소·장기강도 증대'] },
      { t: '재료 Pre-cooling',
        box: [ { h: '골재', k: ['살수·차양', '냉풍·냉수 냉각'] }, { h: '혼합수·비빔', k: ['얼음 치환', '비빔 후 액체질소 투입'] } ],
        to: '굵은골재 냉각이 온도저하 효과 가장 큼' },
      { t: '분리·분할 타설',
        fig: S + '<rect x="30" y="60" width="240" height="70" class="conc"/>' +
          '<line x1="30" y1="83" x2="270" y2="83" class="ln2"/><line x1="30" y1="106" x2="270" y2="106" class="ln2"/>' +
          '<line x1="120" y1="60" x2="120" y2="130" class="ln2 dash"/><line x1="165" y1="60" x2="165" y2="130" class="ln2 dash"/><line x1="215" y1="60" x2="215" y2="130" class="rd"/>' +
          '<text x="34" y="78" class="s2">3차 (D+10)</text>' +
          '<text x="34" y="101" class="s2">2차 (D+5)</text>' +
          '<text x="34" y="124" class="s2">1차 (D)</text>' +
          '<text x="215" y="50" text-anchor="middle" class="s2 r">Delay Joint</text>' + E,
        pts: ['Zoning별 타설로 일시 타설 방지', '100m 이상 시 Delay Joint 설치', '타설간격 5일 이상 수화열 저감'] }
    ] },
    { h: '양생 단계', subs: [
      { t: 'Pipe Cooling',
        fig: S + '<rect x="40" y="30" width="220" height="90" class="bx"/>' +
          '<path d="M262,60 H80 Q60,75 80,90 H262" class="rd" fill="none"/>' +
          '<text x="266" y="64" class="s2">Out</text>' +
          '<text x="266" y="94" class="s2">In</text>' +
          '<text x="90" y="50" class="s2">1.0~1.5m</text>' +
          '<text x="120" y="112" class="s2">φ25 Pipe</text>' + E,
        pts: ['배관 매립 → 타설 → 냉각수 순환 → 그라우팅', '냉각수-콘크리트 온도차 20℃ 이하'] },
      { t: '보온·피막 양생',
        fig: S + '<rect x="20" y="90" width="260" height="30" class="conc"/>' +
          '<circle cx="35" cy="84" r="5" class="ln"/><circle cx="47" cy="84" r="5" class="ln"/><circle cx="59" cy="84" r="5" class="ln"/><circle cx="71" cy="84" r="5" class="ln"/><circle cx="83" cy="84" r="5" class="ln"/><circle cx="95" cy="84" r="5" class="ln"/>' +
          '<circle cx="200" cy="78" r="10" class="ln"/>' +
          '<line x1="220" y1="87" x2="280" y2="87" class="rd"/>' +
          '<text x="30" y="60" class="s2">이중 버블시트</text>' +
          '<text x="200" y="55" text-anchor="middle" class="s2">Sponge Roll</text>' +
          '<text x="230" y="140" class="s2 r">PE 필름</text>' + E,
        pts: ['급격한 온도저하 방지 보온·피막 양생', '관리재령 28일 → 56일 연장 검토'] }
    ] }
  ],
  end: '설계(Icr·유발줄눈)·시공(저발열·Pre-cooling)·양생(Pipe Cooling·보온) 대책과 온도계측 관리 필요'
});

// ================= 1711 한중 콘크리트 배합·운반·타설 =================
items.push({ no: 1711, topic: '한중 콘크리트', ss: 37,
  q: '한중 콘크리트의 배합, 운반 및 타설 시 유의사항에 대하여 설명하시오.',
  src: '합격자 답안 요약 (구성: 개요·정의 → 배합 시(재료 준비·동절기 점검) → 운반 시 → 타설 시 8항목(청소·받아들이기·초기양생·공시체·보온·이어치기·피막·존치기간) → 결론)',
  tip: '정의(일평균 4℃ 이하) → 배합(동결 방지 재료·AE제) → 운반(보온·시간) → 타설(온도 5~20℃·초기강도 5MPa·보온양생·존치기간)',
  key: ['한중 콘크리트', '일평균 4℃ 이하', 'AE제 필수', '타설온도 5~20℃', '초기강도 5MPa', '급열 양생', '적산온도', '구조체 공시체'],
  wwh: ['저온 시 초기동해 위험 콘크리트', '초기강도 확보·동결융해 방지', '배합·운반·타설 온도관리'],
  flow: ['재료 준비', '배합(AE제)', '보온 운반', '받아들이기 시험', '보온·급열 양생', '존치기간 산정'],
  figT: '초기양생 온도관리 (5MPa 확보까지)',
  svg: L +
    '<rect x="60" y="40" width="120" height="190" class="bx3"/>' +
    '<line x1="60" y1="20" x2="60" y2="230" class="ln"/><line x1="60" y1="230" x2="450" y2="230" class="ln"/>' +
    '<line x1="60" y1="150" x2="450" y2="150" class="ld"/>' +
    '<line x1="180" y1="40" x2="180" y2="230" class="ld"/><line x1="260" y1="40" x2="260" y2="230" class="ld"/>' +
    '<path d="M60,230 C140,180 220,100 440,50" class="rd" fill="none"/>' +
    '<text x="66" y="22">강도</text>' +
    '<text x="420" y="254">재령</text>' +
    '<text x="10" y="155">5MPa</text>' +
    '<text x="120" y="70" text-anchor="middle">5℃ 이상 유지</text>' +
    '<text x="330" y="180" text-anchor="middle">이후 2일 0℃ 이상</text>' +
    '<text x="60" y="254" text-anchor="middle">타설</text>' +
    '<text x="300" y="40">공시체 확인</text>' +
    '<text x="186" y="145" class="n">①</text><text x="266" y="90" class="n">②</text><text x="380" y="44" class="n">③</text>' +
    E,
  read: '①타설 후 초기강도 5MPa 확보까지 5℃ 이상 유지 → ②이후 2일간 0℃ 이상 유지 → ③구조체 공시체로 강도 확인 후 해체',
  code: '배(재·점) → 운(보·시) → 타(청·받·초·공·보·이·피·존)',
  ov: ['① 한중 콘크리트는 일평균기온 4℃ 이하 또는 타설 후 24시간 일최저기온 0℃ 이하 예상 시 적용',
       '② 초기동해·강도 지연 방지 위해 배합(AE제)·운반(보온)·타설(온도·양생) 관리'],
  tree: { h: '한중 콘크리트 관리 단계', cols: [
      { h: '배합 시', k: ['동결 방지 재료', 'AE제 필수', '동절기 점검'] },
      { h: '운반 시', k: ['보온시설 설치', '운반시간 최소'] },
      { h: '타설 시', k: ['사전 청소·제빙', '초기양생 온도', '보온·급열 양생'] }],
    to: '전 과정 온도관리로 초기동해 방지' },
  blocks: [
    { h: '배합 시 유의사항', subs: [
      { t: '동결 방지 재료 준비',
        box: [ { h: '시멘트', k: ['직접 가열 금지', '보온 보관'] }, { h: '골재·배합수', k: ['골재 가열 시 간접 가열', '단위수량 최소화'] }, { h: '혼화재료', k: ['고로슬래그·Fly Ash 지양', 'AE제·고성능 AE제 필수'] } ],
        to: 'Air Cushion 효과로 동결융해 저항' },
      { t: '동절기 대비 점검',
        steps: ['동절기 배합 반영 자재승인서 검토', '동절기 사전 공장점검 (정기·특별)'] }
    ] },
    { h: '운반 시 유의사항', subs: [
      { t: '레미콘 보온',
        fig: S + '<rect x="40" y="60" width="40" height="40" class="bx"/>' +
          '<ellipse cx="130" cy="70" rx="45" ry="25" class="bx2"/><ellipse cx="130" cy="70" rx="49" ry="29" class="rd"/>' +
          '<line x1="40" y1="100" x2="190" y2="100" class="ln"/>' +
          '<circle cx="65" cy="110" r="10" class="ln"/><circle cx="160" cy="110" r="10" class="ln"/>' +
          '<text x="185" y="40" class="s2 r">드럼 보온시설</text>' +
          '<text x="40" y="140" class="s2">레미콘</text>' +
          '<text x="200" y="95" class="s2">냉각 방지</text>' + E,
        pts: ['드럼 보온시설 설치', '운반 중 콘크리트 냉각 방지'] },
      { t: '운반시간 검토',
        box: [ { h: '운반시간', k: ['짧게 계획'] }, { h: 'Rush Hour', k: ['교통 상황 검토'] } ],
        to: '운반시간 길수록 레미콘 냉각 → 최소화' }
    ] },
    { h: '타설 시 유의사항', subs: [
      { t: '타설 전 청소·받아들이기',
        steps: ['사전 거푸집·철근 청소 (빙설 제거)', '온도: 타설 시 5~20℃', '단면 300mm 미만은 10℃ 이상', '단위수량·공기량 확인'] },
      { t: '초기양생 온도관리',
        fig: S + '<line x1="40" y1="15" x2="40" y2="128" class="ln"/><line x1="40" y1="128" x2="285" y2="128" class="ln"/>' +
          '<path d="M40,128 Q120,70 280,30" class="rd" fill="none"/>' +
          '<line x1="40" y1="80" x2="285" y2="80" class="ld"/><line x1="110" y1="20" x2="110" y2="128" class="ld"/>' +
          '<text x="46" y="14" class="s2">강도</text>' +
          '<text x="4" y="84" class="s2">5MPa</text>' +
          '<text x="250" y="145" class="s2">재령</text>' +
          '<text x="50" y="40" class="s2 r">5℃ 이상</text>' +
          '<text x="150" y="118" class="s2">0℃ 이상 2일</text>' + E,
        pts: ['초기강도 5MPa 확보까지 5℃ 이상', '이후 2일간 0℃ 이상 유지'] },
      { t: '천막 보온·급열 양생',
        fig: S + '<rect x="20" y="100" width="110" height="14" class="conc"/><polyline points="20,100 20,40 130,40 130,100" class="ln2 dash"/>' +
          '<rect x="170" y="100" width="110" height="14" class="conc"/><polyline points="170,100 170,40 280,40 280,100" class="ln2 dash"/>' +
          '<rect x="215" y="80" width="20" height="20" class="bx3"/><line x1="260" y1="50" x2="260" y2="95" class="rd"/>' +
          '<text x="40" y="90" class="s2">타설층</text>' +
          '<text x="244" y="34" class="s2">온도계</text>' +
          '<text x="75" y="135" text-anchor="middle" class="s2">천막 보온</text>' +
          '<text x="225" y="135" text-anchor="middle" class="s2 r">급열 양생</text>' + E,
        pts: ['천막 보온양생', '급열 양생 + 온도계로 온도관리'] },
      { t: '이어치기·피막 양생',
        fig: S + '<rect x="20" y="60" width="120" height="40" class="conc"/><line x1="140" y1="55" x2="140" y2="105" class="rd"/>' +
          '<rect x="170" y="70" width="110" height="30" class="conc"/>' +
          '<line x1="170" y1="62" x2="280" y2="62" class="ln2"/><line x1="170" y1="66" x2="280" y2="66" class="ln2"/>' +
          '<text x="80" y="125" text-anchor="middle" class="s2 r">이어치기면</text>' +
          '<text x="225" y="50" text-anchor="middle" class="s2">버블시트</text>' +
          '<text x="225" y="125" text-anchor="middle" class="s2">표면 급랭 방지</text>' + E,
        pts: ['이어치기면 동결 방지 특별관리', '타설 직후 버블시트 피막 양생'] }
    ] }
  ],
  end: '한중 콘크리트는 적산온도·구조체 공시체로 존치기간 산정, 강도 확보까지 온도관리하여 붕괴사고 예방'
});

// ================= 1712 적산온도 거푸집 해체 시기 =================
items.push({ no: 1712, topic: '적산온도 해체시기', ss: 37,
  q: '한중콘크리트 시공 시 적산온도를 활용한 거푸집 해체 시기 판정과 절차에 대하여 설명하시오.',
  src: '모범답안 요약 (구성: 개요 → 적산온도 개념·식 → 해체 시기 판정 기준 → 절차 5단계 → 사용 시 주의사항 → 결론)',
  tip: '적산온도 M = Σ(θ+10)Δt 개념 + 부재별 해체강도(측면 5MPa, 밑면 2/3 fck·14MPa) + 절차 5단계 + 주의사항 3',
  key: ['적산온도', 'M = Σ(θ+10)Δt', '°D·D', '측면 5MPa', '2/3 fck·14MPa', '온도 센서', '강도 추정 곡선', 'Mass 적용 불가'],
  wwh: ['적산온도로 해체시기 판정', '초기동해·조기 해체 붕괴 방지', '온도기록 → 적산 → 강도추정'],
  flow: ['배합 설정', '타설·보온', '온도 기록', '적산온도 산출', '강도 추정·해체'],
  figT: '적산온도 - 압축강도 관계 (해체시기 판정)',
  svg: L +
    '<line x1="60" y1="20" x2="60" y2="230" class="ln"/><line x1="60" y1="230" x2="450" y2="230" class="ln"/>' +
    '<path d="M60,225 C150,200 250,120 440,60" class="rd" fill="none"/>' +
    '<line x1="60" y1="140" x2="450" y2="140" class="ld"/><line x1="285" y1="140" x2="285" y2="230" class="ld"/>' +
    '<text x="66" y="22">압축강도</text>' +
    '<text x="440" y="256" text-anchor="end">적산온도 (°D·D)</text>' +
    '<text x="70" y="132">해체 기준강도</text>' +
    '<text x="250" y="256" text-anchor="middle">해체 가능</text>' +
    '<text x="250" y="60" text-anchor="middle">M = Σ(θ+10)Δt</text>' +
    '<text x="150" y="200" class="n">①</text><text x="300" y="130" class="n">②</text><text x="292" y="212" class="n">③</text>' +
    E,
  read: '①양생온도와 경과시간을 누적해 적산온도 산출 → ②강도 추정 곡선에서 강도 확인 → ③해체 기준강도 도달 시 거푸집 해체',
  code: '배·타·온·적·강 (절차 5)',
  ov: ['① 적산온도는 타설 후 (양생온도+10℃)와 경과일수의 곱을 누적한 값, 단위 °D·D',
       '② 초기 콘크리트 경화정도를 평가하는 지표 → 한중 콘크리트 거푸집 해체시기 판정에 활용'],
  tree: { h: '적산온도 개념', cols: [
      { h: '식', k: ['M = Σ(θ+10)Δt'] },
      { h: '변수', k: ['θ: 일평균 양생온도', 'Δt: 시간(일)', '10: 정수'] },
      { h: '활용', k: ['적산온도-강도 곡선', '현장 강도 추정'] }],
    to: '적산온도로 강도 추정 → 해체시기 판정' },
  blocks: [
    { h: '거푸집 해체 시기 판정', subs: [
      { t: '부재별 해체 강도',
        fig: S + '<rect x="40" y="30" width="30" height="100" class="conc"/><rect x="70" y="30" width="150" height="14" class="conc"/><rect x="120" y="44" width="30" height="30" class="conc"/>' +
          '<text x="80" y="112" class="s2 r">측면: 5MPa 이상</text>' +
          '<text x="160" y="66" class="s2">밑면: 2/3 fck 이상</text>' +
          '<text x="160" y="88" class="s2">최소 14MPa</text>' + E,
        pts: ['기초·보·기둥·벽 측면: 5MPa 이상', '슬래브·보 밑면(단층): 2/3 fck·14MPa', '다층구조: 설계기준압축강도 이상'] },
      { t: '한중 배합 조건',
        box: [ { h: '배합', k: ['W/B 60% 이하', '단위수량 최소', 'AE제 계열 필수'] }, { h: '온도', k: ['타설 시 5~20℃', '골재·물 40℃ 이하'] } ],
        to: '시멘트 가열 금지·골재 직접 불꽃 가열 금지' }
    ] },
    { h: '적산온도 활용 해체 절차', subs: [
      { t: '배합 설정·타설 보온',
        steps: ['조강 시멘트·적정 혼화제 배합', '타설 시 5~20℃ 유지', '타설 후 즉시 보온 → 5℃ 이상'] },
      { t: '온도 기록',
        fig: S + '<rect x="30" y="40" width="140" height="80" class="conc"/>' +
          '<circle cx="100" cy="75" r="4" class="dotf"/><line x1="100" y1="75" x2="200" y2="60" class="ln2"/>' +
          '<rect x="200" y="45" width="60" height="35" class="bx2"/>' +
          '<text x="60" y="106" class="s2">온도 센서</text>' +
          '<text x="230" y="100" text-anchor="middle" class="s2">데이터 기록</text>' +
          '<text x="200" y="30" class="s2 r">연속 자동 기록</text>' + E,
        pts: ['부재 내부 온도센서 설치', '양생 기간 중 연속 자동 기록'] },
      { t: '적산온도 산출·강도 추정',
        fig: S + '<line x1="40" y1="15" x2="40" y2="125" class="ln"/><line x1="40" y1="125" x2="285" y2="125" class="ln"/>' +
          '<rect x="60" y="110" width="28" height="15" class="bx2"/><rect x="100" y="95" width="28" height="30" class="bx2"/><rect x="140" y="80" width="28" height="45" class="bx2"/><rect x="180" y="65" width="28" height="60" class="bx2"/><rect x="220" y="50" width="28" height="75" class="bx3"/>' +
          '<text x="46" y="14" class="s2">적산온도</text>' +
          '<text x="268" y="145" class="s2">일</text>' +
          '<text x="70" y="34" class="s2 r">(θ+10)×Δt 누적</text>' + E,
        pts: ['일별 (θ+10)×Δt 누적 합산', '적산온도-강도 곡선으로 강도 확인 후 해체'] }
    ] },
    { h: '적산온도 사용 시 주의사항', subs: [
      { t: '적용 한계',
        box: [ { h: '적용 곤란', k: ['온도변화 심한 경우', 'Mass 콘크리트 적용 불가'] }, { h: '시험값', k: ['배합비 변경 시', '기존 시험값 적용 금지'] } ],
        to: '조건 변경 시 강도 곡선 재작성' }
    ] }
  ],
  end: '초기동해 방지를 위해 재료 가열·보온양생 등 초기양생 관리에 중점, 적산온도로 안전한 해체시기 판정'
});

// ================= 1713 현장타설말뚝 결함·건전도 시험 =================
items.push({ no: 1713, topic: '현장타설말뚝 결함', ss: 19,
  q: '현장타설말뚝공사에서 다음 항목에 대하여 설명하시오. (1) 현장타설말뚝의 결함유형별 발생 원인 및 대책 (2) 말뚝의 건전도 시험(Sonic integrity Test) 방법',
  src: '모범답안 요약 (구성: 개요 → 결함유형 3종 원인·대책 표 → 건전도 시험 순서 10단계 → 결론)',
  tip: '결함 3유형(공벽붕괴·수직도 불량·콘크리트 품질저하) 원인↔대책 + 건전도 시험 순서(준비·측정·판정)',
  key: ['공벽붕괴', 'Casing', '안정액 관리', 'Koden Test', 'Slime 제거', 'Tremie 2m 이상 관입', '건전도 시험', '도달시간 증가'],
  wwh: ['현장타설 콘크리트 말뚝 결함', '지지력·내구성 확보', '원인별 대책 + 건전도 시험'],
  flow: ['굴착', '공벽 보호', 'Slime 제거', 'Tremie 타설', '건전도 시험'],
  figT: '건전도 시험 (탐사관 초음파 측정) 개념',
  svg: L +
    '<line x1="20" y1="40" x2="460" y2="40" class="ln"/>' +
    '<rect x="150" y="40" width="140" height="220" class="conc"/>' +
    '<line x1="180" y1="20" x2="180" y2="255" class="ln"/><line x1="260" y1="20" x2="260" y2="255" class="ln"/>' +
    '<rect x="174" y="120" width="12" height="16" class="bx2"/><rect x="254" y="120" width="12" height="16" class="bx2"/>' +
    '<line x1="186" y1="128" x2="254" y2="128" class="ld"/>' +
    '<ellipse cx="220" cy="190" rx="30" ry="14" class="bx3"/>' +
    '<rect x="360" y="60" width="90" height="60" class="bx"/>' +
    '<line x1="180" y1="20" x2="360" y2="80" class="ln2"/><line x1="260" y1="20" x2="360" y2="95" class="ln2"/>' +
    '<text x="140" y="80" text-anchor="end">탐사관</text>' +
    '<text x="140" y="132" text-anchor="end">송신기</text>' +
    '<text x="300" y="132">수신기</text>' +
    '<text x="300" y="196">결함부</text>' +
    '<text x="405" y="95" text-anchor="middle">모니터</text>' +
    '<text x="405" y="150" text-anchor="middle">도달시간 증가</text>' +
    '<text x="192" y="62" class="n">①</text><text x="225" y="118" class="n">②</text><text x="252" y="215" class="n">③</text>' +
    E,
  read: '①탐사관에 물을 채우고 송·수신기 삽입 → ②동시에 상부로 이동하며 초음파 측정 → ③결함부에서 도달시간 증가·진폭 감소',
  code: '공·수·품 (결함 3) + 준비·측정·판정',
  ov: ['① 현장타설 콘크리트 말뚝은 소정 위치까지 굴착 후 철근 콘크리트를 타설하여 만드는 말뚝',
       '② 상부하중이 크고 지지층이 깊은 깊은기초에 사용 → 결함유형별 대책·건전도 시험 필수'],
  tree: { h: '결함 유형', cols: [
      { h: '공벽붕괴', k: ['공내 수위 저하', '빠른 굴착 교란', '피압수'] },
      { h: '수직도 불량', k: ['빠른 굴착속도', '지반조사 미흡'] },
      { h: '콘크리트 품질', k: ['유동성 부족', 'Slime 처리 미흡'] }],
    to: '유형별 원인 제거 후 건전도 시험으로 확인' },
  blocks: [
    { h: '결함유형별 발생 원인 및 대책', subs: [
      { t: '공벽붕괴',
        fig: S + '<line x1="20" y1="30" x2="280" y2="30" class="ln"/>' +
          '<line x1="110" y1="20" x2="110" y2="55" class="ln"/><line x1="190" y1="20" x2="190" y2="55" class="ln"/>' +
          '<line x1="115" y1="55" x2="115" y2="140" class="ln2 dash"/><line x1="185" y1="55" x2="185" y2="140" class="ln2 dash"/>' +
          '<line x1="115" y1="40" x2="185" y2="40" class="ld"/>' +
          '<polygon points="185,90 208,100 185,115" class="soil"/>' +
          '<text x="200" y="22" class="s2">Casing</text>' +
          '<text x="20" y="60" class="s2">안정액 수위</text>' +
          '<text x="212" y="108" class="s2 r">붕괴</text>' + E,
        pts: ['원인: 공내 수위 저하·지반 교란·피압수', '대책: Casing 공벽보호·안정액 관리', '대책: 사전 지반조사'] },
      { t: '수직도 불량',
        fig: S + '<line x1="20" y1="25" x2="280" y2="25" class="ln"/>' +
          '<line x1="140" y1="25" x2="170" y2="135" class="ln2"/><line x1="170" y1="25" x2="200" y2="135" class="ln2"/>' +
          '<line x1="155" y1="25" x2="155" y2="140" class="ld"/>' +
          '<text x="30" y="55" class="s2">경사계 관리</text>' +
          '<text x="210" y="60" class="s2">Koden Test</text>' +
          '<text x="200" y="130" class="s2 r">수직도 불량</text>' + E,
        pts: ['원인: 빠른 굴착속도·지반조사 미흡', '대책: 굴착장비 경사계 관리', '대책: Koden Test로 확인'] },
      { t: '콘크리트 품질저하',
        fig: S + '<line x1="80" y1="15" x2="80" y2="140" class="ln2"/><line x1="200" y1="15" x2="200" y2="140" class="ln2"/>' +
          '<rect x="82" y="70" width="116" height="60" class="conc"/><rect x="82" y="130" width="116" height="8" class="soil"/>' +
          '<line x1="140" y1="5" x2="140" y2="110" class="ln"/>' +
          '<text x="205" y="30" class="s2">Tremie Pipe</text>' +
          '<text x="210" y="95" class="s2 r">2m 이상 관입</text>' +
          '<text x="210" y="140" class="s2">Slime</text>' + E,
        pts: ['원인: 유동성 부족·Slime 처리 미흡', '대책: 배합관리·Slime 2차 처리', 'Tremie Pipe 콘크리트에 2m 이상 관입'] }
    ] },
    { h: '건전도 시험 (Sonic Integrity Test) 방법', subs: [
      { t: '준비',
        steps: ['노출 탐사관 상부 일정 길이 절단', '탐사관 내부 깨끗한 물 채움', '추 매단 줄자로 상태·심도 확인'] },
      { t: '측정',
        steps: ['송·수신기 센서 삽입·기기 초기화', '송·수신기 동시에 상부로 이동', '결함 형태·위치 모니터 표시'] },
      { t: '판정·마무리',
        box: [ { h: '결함 판정', k: ['도달시간 증가', '신호 진폭 감소'] }, { h: '후속 조치', k: ['의심부 반복 시험', '탐사관 교차 측정', '모르타르 그라우팅'] } ],
        to: '이상 없으면 탐사관 내부 그라우팅으로 마무리' }
    ] }
  ],
  end: '공벽 보호·Slime 처리·Tremie 관입 관리로 결함 예방, 건전도 시험 결과 기반 보강·전수 품질관리 필요'
});

// ================= 1714 고장력 볼트 보관·시공·검사 =================
items.push({ no: 1714, topic: '고장력 볼트', ss: 50,
  q: '철골공사 고장력 볼트의 보관, 시공 및 검사 방법에 대하여 설명하시오.',
  src: '모범답안 요약 (구성: 개요 → 보관 4항목 → 시공(1차 조임·금매김·본조임) → 검사(토크관리법·너트회전법·조합법·T/S) → 결론)',
  tip: '보관(구분·손상·잔량·6개월 토크계수) → 1차 조임 80%·금매김·본조임 → 토크법 ±10%, 너트회전법 120°±30°',
  key: ['고장력 볼트', '로트번호 구분', '토크계수값', '1차 조임 80%', '금매김', '토크 관리법', '너트 회전법 120°', 'T/S 볼트'],
  wwh: ['마찰접합 고장력 볼트', '소요강도·고른 축력 확보', '보관·조임·검사 기준 준수'],
  flow: ['구분 보관', '1차 조임', '금매김', '본조임', '조임 검사'],
  figT: '금매김과 너트 회전량 검사',
  svg: L +
    '<rect x="40" y="120" width="160" height="40" class="bx"/>' +
    '<polygon points="150,140 135,166 105,166 90,140 105,114 135,114" class="bx2"/><circle cx="120" cy="140" r="12" class="ln"/>' +
    '<line x1="60" y1="140" x2="180" y2="140" class="rd"/>' +
    '<rect x="280" y="120" width="160" height="40" class="bx"/>' +
    '<polygon points="390,140 375,166 345,166 330,140 345,114 375,114" class="bx2"/><circle cx="360" cy="140" r="12" class="ln"/>' +
    '<line x1="296" y1="140" x2="328" y2="140" class="rd"/><line x1="350" y1="140" x2="370" y2="140" class="rd"/>' +
    '<line x1="368" y1="126" x2="388" y2="92" class="rd"/>' +
    '<path d="M400,140 A40,40 0 0 0 380,105" class="ld" fill="none"/>' +
    '<text x="120" y="100" text-anchor="middle">1차 조임 후 금매김</text>' +
    '<text x="350" y="100" text-anchor="middle">본조임 후</text>' +
    '<text x="396" y="70">120° ± 30°</text>' +
    '<text x="120" y="190" text-anchor="middle">너트</text>' +
    '<text x="40" y="190">부재</text>' +
    '<text x="360" y="200" text-anchor="middle">동시회전 유무 확인</text>' +
    '<text x="36" y="134" class="n">①</text><text x="300" y="112" class="n">②</text><text x="440" y="112" class="n">③</text>' +
    E,
  read: '①1차 조임 후 볼트·너트·부재에 금매김 → ②본조임으로 너트만 회전 → ③회전량 120°±30°·동시회전 유무 검사',
  code: '구·손·잔·6 (보관) → 1·금·본 (시공) → 토·너·조·T (검사)',
  ov: ['① 고장력 볼트는 접합부 소요강도 확보와 응력상태가 우수하고 소음·공해가 적은 접합 방식',
       '② 조임부는 철골 설치 각 절마다 반드시 조임검사 실시 → 보관·시공·검사 기준 준수'],
  tree: { h: '고장력 볼트 보관', cols: [
      { h: '구분 보관', k: ['종류·등급·지름', '길이·로트번호'] },
      { h: '취급', k: ['나사산 손상 방지', '잔량 즉시 포장'] },
      { h: '장기 보관', k: ['제작 후 6개월', '토크계수값 측정'] }],
    to: '비·먼지 부착 없고 온도변화 적은 장소 보관' },
  blocks: [
    { h: '고장력 볼트의 시공', subs: [
      { t: '1차 조임',
        fig: S + '<rect x="40" y="55" width="110" height="30" class="bx2"/><rect x="150" y="60" width="25" height="20" class="bx"/>' +
          '<rect x="175" y="30" width="20" height="90" class="bx"/><line x1="195" y1="70" x2="240" y2="70" class="ln"/>' +
          '<text x="40" y="45" class="s2">Impact Wrench</text>' +
          '<text x="205" y="40" class="s2">부재</text>' +
          '<text x="150" y="140" text-anchor="middle" class="s2 r">표준장력 80%</text>' + E,
        pts: ['표준 볼트장력 80% 정도', 'Impact Wrench로 조임'] },
      { t: '금매김',
        fig: S + '<rect x="30" y="60" width="240" height="40" class="bx"/>' +
          '<polygon points="178,80 164,104 136,104 122,80 136,56 164,56" class="bx2"/><circle cx="150" cy="80" r="10" class="ln"/>' +
          '<line x1="50" y1="80" x2="250" y2="80" class="rd"/>' +
          '<text x="40" y="50" class="s2">부재</text>' +
          '<text x="160" y="46" class="s2">볼트·너트</text>' +
          '<text x="150" y="125" text-anchor="middle" class="s2 r">금매김</text>' + E,
        pts: ['1차 조임 후 모든 볼트에 표시', '본조임 회전량·동시회전 판정 기준'] },
      { t: '본조임',
        box: [ { h: '토크 관리법', k: ['표준장력 100%', 'Impact Wrench'] }, { h: '너트 회전법', k: ['금매김 기점', '너트 120° 회전'] } ],
        to: '조임 방법별 기준값으로 관리' }
    ] },
    { h: '고장력 볼트의 검사 방법', subs: [
      { t: '토크 관리법 검사',
        steps: ['금매김으로 동시회전 유무 확인', '너트 회전량·여장 육안검사', '규정 토크값 ±10% 이내 합격', '조임 부족 볼트 추가 조임'] },
      { t: '너트 회전법 검사',
        fig: S + '<polygon points="155,75 132,114 88,114 65,75 88,36 132,36" class="bx2"/><circle cx="110" cy="75" r="12" class="ln"/>' +
          '<line x1="110" y1="75" x2="170" y2="75" class="ld"/><line x1="110" y1="75" x2="82" y2="27" class="rd"/>' +
          '<path d="M150,75 A40,40 0 0 0 90,40" class="ld" fill="none"/>' +
          '<text x="140" y="32" class="s2 r">120°</text>' +
          '<text x="190" y="60" class="s2">±30° 합격</text>' +
          '<text x="190" y="90" class="s2">금매김</text>' +
          '<text x="110" y="140" text-anchor="middle" class="s2">너트</text>' + E,
        pts: ['회전량 120° ± 30° 범위 합격', '부족 너트는 규정 회전량까지 추가 조임'] },
      { t: '조합법·T/S 볼트',
        box: [ { h: '조합법', k: ['토크 관리법 + 너트 회전법'] }, { h: 'T/S 볼트', k: ['핀테일 파단 육안 확인'] } ],
        to: '전 볼트 고른 축력 확인' }
    ] }
  ],
  end: '시공 전 조임기기 Calibration, 시공 후 금매김 전수 검사로 모든 볼트에 고른 축력 확보'
});

// ================= 1715 연약지반 말뚝 지지력 감소 =================
items.push({ no: 1715, topic: '말뚝 지지력 감소', ss: 17,
  q: '연약지반에서 기성재 콘크리트 말뚝 항타 시 지지력 감소 원인 및 대책에 대하여 설명하시오.',
  src: '모범답안 요약 (구성: 개요·허용지지력·안전율 → 말뚝 안정성 검토 → 지지력 감소 원인 8 → 대책 9(조사·시험·항타·순서·수직도·이음) → 결론)',
  tip: '허용지지력 = 극한/안전율(정역학 3, Sander 8, Engineering news 6, Hiley 3) → 원인 8 → 대책(동재하·Rebound·박기순서·수직도·이음)',
  key: ['허용지지력', '안전율', '부마찰력', '액상화', '동재하시험', 'Rebound Check', '박기순서', '이음 수직도 2mm'],
  wwh: ['선단지지력 + 주면마찰력', '항타 시 지지력 감소 방지', '원인 분석·시공관리'],
  flow: ['사전 지반조사', '시험말뚝·동재하', '항타시공 관리', '박기순서·수직도', '이음·지지력 추정'],
  figT: '말뚝 지지력 (선단지지력 + 주면마찰력)',
  svg: L +
    '<line x1="20" y1="50" x2="460" y2="50" class="ln"/>' +
    '<rect x="20" y="50" width="440" height="130" class="soil"/><rect x="20" y="180" width="440" height="80" class="bx3"/>' +
    '<rect x="220" y="30" width="30" height="200" class="conc"/><polygon points="220,230 250,230 235,250" class="conc"/>' +
    '<line x1="205" y1="225" x2="205" y2="195" class="ar"/><line x1="265" y1="225" x2="265" y2="195" class="ar"/>' +
    '<line x1="235" y1="275" x2="235" y2="256" class="ar"/>' +
    '<line x1="205" y1="80" x2="205" y2="120" class="ar"/><line x1="265" y1="80" x2="265" y2="120" class="ar"/>' +
    '<text x="40" y="120">연약층</text>' +
    '<text x="40" y="230">지지층</text>' +
    '<text x="280" y="100">부마찰력</text>' +
    '<text x="280" y="215">주면마찰력 Rf</text>' +
    '<text x="110" y="272">선단지지력 Rp</text>' +
    '<text x="330" y="30">Ru = Rp + Rf</text>' +
    '<text x="180" y="218" class="n">①</text><text x="245" y="276" class="n">②</text><text x="180" y="100" class="n">③</text>' +
    E,
  read: '①주면마찰력 Rf와 ②선단지지력 Rp의 합이 극한지지력 → ③연약층 침하 시 하향 부마찰력으로 지지력 감소',
  code: '침·부·지·파·액·변·이·경 (원인 8)',
  ov: ['① 말뚝 지지력은 선단지반 지지력과 주면마찰력의 합, 허용지지력은 이를 안전율로 나눈 값',
       '② 연약지반 항타 시 침하·부마찰력·액상화 등으로 지지력 감소 → 원인별 대책 수립'],
  tree: { h: '지지력 감소 원인', cols: [
      { h: '지반', k: ['지반침하', '액상화', '경사지층'] },
      { h: '지하수', k: ['수위 상승·변화', '피압수'] },
      { h: '말뚝', k: ['부마찰력', '파일 파손', '이음부 이탈'] }],
    to: '지반·지하수·말뚝 요인 → 지지력 저하' },
  blocks: [
    { h: '말뚝 항타 시 지지력 감소 원인', subs: [
      { t: '지반침하·부마찰력',
        fig: S + '<rect x="20" y="30" width="260" height="60" class="soil"/><rect x="20" y="90" width="260" height="50" class="bx3"/>' +
          '<rect x="135" y="15" width="30" height="110" class="conc"/>' +
          '<line x1="120" y1="40" x2="120" y2="75" class="ar"/><line x1="180" y1="40" x2="180" y2="75" class="ar"/>' +
          '<text x="30" y="62" class="s2">연약층</text>' +
          '<text x="190" y="62" class="s2 r">부마찰력</text>' +
          '<text x="30" y="122" class="s2">지지층</text>' + E,
        pts: ['항타 후 지반침하 → 말뚝 침하', '하향 마찰력으로 지지력 저하·파손 유발'] },
      { t: '지하수위 변화',
        box: [ { h: '상승', k: ['간극수압 증가', '유효응력 저하', '부상 우려'] }, { h: '하강·피압', k: ['말뚝 침하 우려', '피압수로 파손'] } ],
        to: '지하수 변화 → 유효응력·지지력 저하' },
      { t: '액상화·경사지층',
        box: [ { h: '액상화', k: ['경타 충격 느슨한 사질토', '액상화 지반 지지력 저하'] }, { h: '경사지층', k: ['Sliding 발생', 'Pre-Boring 후 항타'] } ],
        to: '사전 지반조사로 위험 지반 파악' }
    ] },
    { h: '지지력 감소 대책 (조사·시험)', subs: [
      { t: '사전 지반조사',
        fig: S + '<line x1="20" y1="20" x2="280" y2="20" class="ln"/>' +
          '<line x1="110" y1="20" x2="110" y2="130" class="ln2"/><line x1="120" y1="20" x2="120" y2="130" class="ln2"/>' +
          '<ellipse cx="60" cy="65" rx="22" ry="10" class="bx3"/><ellipse cx="160" cy="80" rx="22" ry="10" class="bx3"/>' +
          '<polyline points="20,120 180,120 280,70" class="ln"/>' +
          '<text x="126" y="40" class="s2">시추공</text>' +
          '<text x="30" y="45" class="s2">전석</text>' +
          '<text x="190" y="135" class="s2 r">지지층 경사면</text>' + E,
        pts: ['지표면 물리탐사로 지반조사', '시추조사로 전석·경사지층 확인'] },
      { t: '동재하시험',
        box: [ { h: '시험 자료', k: ['타격에너지·응력', '건전도·지지력'] }, { h: '결정 사항', k: ['항타장비', '말뚝 재질·크기', '항타공식 신뢰성'] } ],
        to: '시항타 시 동재하시험 실시' },
      { t: '시험말뚝 박기',
        fig: S + '<rect x="60" y="10" width="30" height="20" class="bx2"/>' +
          '<line x1="100" y1="30" x2="100" y2="58" class="ar"/>' +
          '<line x1="30" y1="80" x2="150" y2="80" class="ln"/>' +
          '<rect x="65" y="60" width="20" height="70" class="conc"/>' +
          '<line x1="100" y1="128" x2="100" y2="145" class="ar"/>' +
          '<text x="40" y="25" class="s2">W</text>' +
          '<text x="106" y="50" class="s2">H</text>' +
          '<text x="106" y="142" class="s2">S</text>' +
          '<text x="160" y="70" class="s2 r">Ra = W·H / (5S+0.1)</text>' + E,
        pts: ['실제 말뚝과 동일 조건으로 시행', '장기 허용지지력 산정'] }
    ] },
    { h: '지지력 감소 대책 (시공 관리)', subs: [
      { t: '항타시공 관리',
        fig: S + '<line x1="40" y1="15" x2="40" y2="125" class="ln"/><line x1="40" y1="125" x2="285" y2="125" class="ln"/>' +
          '<polyline points="40,110 70,108 80,60 86,90 120,86 130,40 136,60 200,60" class="rd"/>' +
          '<line x1="205" y1="40" x2="205" y2="60" class="ld"/><line x1="205" y1="60" x2="205" y2="90" class="ld"/>' +
          '<text x="46" y="14" class="s2">응력</text>' +
          '<text x="225" y="145" class="s2">항타횟수</text>' +
          '<text x="215" y="50" class="s2">Rebound량</text>' +
          '<text x="215" y="82" class="s2 r">관입량</text>' + E,
        pts: ['리바운드량·관입량 측정', '최종 관입량·리바운드량 기준 확인'] },
      { t: '박기순서 준수',
        fig: S + '<polyline points="30,60 60,30 90,60" class="ln"/><rect x="35" y="60" width="50" height="60" class="bx"/>' +
          '<line x1="95" y1="90" x2="125" y2="90" class="ar"/>' +
          '<line x1="200" y1="70" x2="200" y2="120" class="ln"/>' +
          '<line x1="196" y1="90" x2="160" y2="90" class="ar"/><line x1="204" y1="90" x2="240" y2="90" class="ar"/>' +
          '<line x1="20" y1="120" x2="280" y2="120" class="ln2"/>' +
          '<text x="200" y="60" text-anchor="middle" class="s2">중앙</text>' +
          '<text x="70" y="140" text-anchor="middle" class="s2">구조물 → 밖</text>' +
          '<text x="200" y="140" text-anchor="middle" class="s2 r">중앙 → 가장자리</text>' + E,
        pts: ['구조물에서 밖으로 항타', '중앙에서 가장자리로 항타'] },
      { t: '수직도·이음 관리',
        steps: ['수준기: 세우기 직후·2~3m 관입 후 확인', 'Transit 2대로 말뚝 상하 측량', '이음 수직도 오차 2mm 이하·반자동 용접'] }
    ] }
  ],
  end: '사전 지반조사·시험말뚝·동재하시험으로 지지력 확인, 항타·박기순서·이음 관리로 지지력 감소 방지'
});

// @@END
window.MO['st7'] = { title: '합격자·모범답안 요약 ①', items: items };
})();
