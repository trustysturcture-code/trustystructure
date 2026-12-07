// 빠른 답안 (답안지 그대로 보고 쓰기) — 서술 1~20 (14 제외, 14는 wr_proto.js) · 형식: data/SCHEMA_WR.md
window.WR = window.WR || { s: {} };
Object.assign(window.WR.s, {
1: {
  ov: ['① 지하 6층·지상 20층 도심지 공사는 공통·직접가설·안전환경시설의 공정별 배치가 핵심', '② 협소 대지에서 수평·수직 동선 분리, 지상·지하 연계 배치로 공간 최대 활용'],
  tree: { h: '현장조건·영향', cols: [
      { h: '지하 6층', k: ['흙막이 변위', '지하수', '작업환경 악화'] },
      { h: '지상 20층↑', k: ['양중 Cycle 증가', '고소 추락·낙하'] },
      { h: '도심지 협소', k: ['Stock Yard 부족', '인접건물 Claim', '소음·분진 민원'] }],
    to: '공통·직접·안전환경 가설의 지상·지하 연계 배치' },
  blocks: [
    { h: '구간별 배치계획 (지하·저층·고층)', subs: [
      { t: '수평·수직 동선 분리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="24" width="190" height="108" class="ln"/><text x="115" y="16" text-anchor="middle" class="s2">대지 경계 (가설울타리)</text>' +
          '<rect x="120" y="54" width="70" height="56" class="bx"/><text x="155" y="87" text-anchor="middle" class="s2">건물</text>' +
          '<circle cx="80" cy="74" r="7" class="bx3"/><text x="80" y="58" text-anchor="middle" class="s2">T/C</text>' +
          '<line x1="290" y1="56" x2="214" y2="56" class="ar"/><text x="232" y="48" class="s2">차량 Gate</text>' +
          '<line x1="290" y1="112" x2="214" y2="112" class="bl dash"/><text x="226" y="132" class="s2 bl">보행자</text>' +
          '<rect x="34" y="104" width="54" height="20" class="bx2"/><text x="61" y="99" text-anchor="middle" class="s2">Hoist</text>' +
          '</svg>',
        pts: ['차량 Gate 2개소 이상 검토', '하역운반기계·보행자 출입구 분리'] },
      { t: '지하: 복공·Jack Support',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="30" width="260" height="8" class="conc"/><text x="150" y="20" text-anchor="middle" class="s2">복공구조물 (1층 작업장)</text>' +
          '<rect x="20" y="78" width="260" height="7" class="conc"/>' +
          '<line x1="80" y1="38" x2="80" y2="78" class="ln"/><line x1="140" y1="38" x2="140" y2="78" class="ln"/><line x1="200" y1="38" x2="200" y2="78" class="ln"/>' +
          '<text x="210" y="62" class="s2">Jack Support</text>' +
          '<rect x="20" y="124" width="260" height="7" class="conc"/>' +
          '<circle cx="60" cy="102" r="6" class="bx3"/><text x="72" y="107" class="s2 r">조도 75 lx↑</text>' +
          '<line x1="170" y1="104" x2="250" y2="104" class="ar"/><text x="190" y="118" class="s2 bl">강제환기</text>' +
          '</svg>',
        pts: ['복공 허용하중·장비하중 검토', '조도 75 lx↑ · 강제환기 선계획'] },
      { t: '저층부: 낙하물 방지망',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="10" width="30" height="132" class="conc"/><text x="34" y="80" text-anchor="end" class="s2">건물</text>' +
          '<line x1="70" y1="60" x2="168" y2="30" class="rd"/><line x1="70" y1="118" x2="168" y2="88" class="rd"/>' +
          '<line x1="70" y1="60" x2="168" y2="60" class="ln2 dash"/><text x="176" y="50" class="s2 r">20~30°</text>' +
          '<text x="176" y="30" class="s2">내민길이 2m↑</text>' +
          '<line x1="214" y1="60" x2="214" y2="118" class="ln2"/><text x="222" y="94" class="s2">10m 이내</text>' +
          '<text x="176" y="134" class="s2">낙하물 방지망</text>' +
          '</svg>',
        pts: ['높이 10m 이내마다 설치', '내민길이 2m↑ · 수평면과 20~30°'] },
      { t: '고층부: 양중부하 평준화',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="126" x2="290" y2="126" class="ar"/><line x1="30" y1="126" x2="30" y2="14" class="ar"/>' +
          '<text x="38" y="20" class="s2">양중부하</text><text x="290" y="144" text-anchor="end" class="s2">공기</text>' +
          '<path d="M30,116 Q90,104 140,40 Q190,104 270,116" class="rd"/><text x="152" y="34" class="s2 r">Peak</text>' +
          '<line x1="60" y1="84" x2="250" y2="84" class="bl dash"/><text x="252" y="78" text-anchor="end" class="s2 bl">평준화</text>' +
          '</svg>',
        steps: ['초기: T/C 중심', '중기: Hoist 병행 (Peak)', '후기: E/V 전환'],
        pts: ['양중 Cycle 관리 · Peak 분산', '순간풍속 10m/s 초과 설치·해체 중지'] }
    ] },
    { h: '항목별 계획 시 유의사항', subs: [
      { t: '1층 작업장·자재 반입',
        box: [ { h: '1층 작업장', k: ['복공판 적재하중', '장비하중 구조검토'] }, { h: '자재 반입', k: ['야적장 최소화', 'JIT 반입'] } ],
        to: '협소 대지 Stock Yard 부족 해소' },
      { t: '안전·환경 민원 대책',
        box: [ { h: '소음·분진', k: ['방음벽', '세륜기·살수'] }, { h: '교통·낙하', k: ['신호수 배치', '방지망 정기 점검'] } ],
        to: '공·품·원·안·환 관점 공정별 배치 변경계획' }
    ] }
  ],
  end: '지상·지하 연계 배치와 수평·수직 동선 분리를 핵심으로 공정별 배치 변경을 사전 확정하여 민원·재해 예방'
},
2: {
  ov: ['① 비계는 고소작업용 가설구조물 — 강관비계는 클램프, 시스템 비계는 쐐기형 연결철물로 조립', '② 부재별 체결원칙 준수와 구조계산(DFS)으로 좌굴·붕괴·추락 재해 예방'],
  tree: { h: '비계 구조 (부재별 역할)', cols: [
      { h: '기초·수직', k: ['받침철물·깔판', '비계기둥', '벽이음'] },
      { h: '수평·가새', k: ['띠장·장선', '가새', 'Lock Pin 접합'] },
      { h: '작업·안전', k: ['작업발판', '안전난간', '승강통로'] }],
    to: '부재별 체결원칙 준수로 좌굴·전도·추락 방지' },
  blocks: [
    { h: '강관비계와 시스템 비계 비교', subs: [
      { t: '접합 방식 비교',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="70" y1="30" x2="70" y2="128" class="ln"/><line x1="20" y1="84" x2="130" y2="84" class="ln"/>' +
          '<circle cx="70" cy="84" r="9" class="bx3"/><text x="70" y="20" text-anchor="middle" class="s2">강관비계</text>' +
          '<text x="86" y="112" class="s2 r">클램프(볼트)</text>' +
          '<line x1="220" y1="30" x2="220" y2="128" class="ln"/><line x1="170" y1="84" x2="280" y2="84" class="ln"/>' +
          '<rect x="212" y="78" width="16" height="12" class="bx2"/><path d="M234,70 L240,96" class="rd"/>' +
          '<text x="220" y="20" text-anchor="middle" class="s2">시스템 비계</text>' +
          '<text x="290" y="142" text-anchor="end" class="s2 r">쐐기·Lock Pin</text>' +
          '</svg>',
        pts: ['강관: 숙련도 의존 · 결속 불량 위험', '시스템: 공장 규격화 · 품질 균일'] },
      { t: '품질·경제성 비교',
        box: [ { h: '강관비계', k: ['자재비 저렴', '숙련도 의존'] }, { h: '시스템 비계', k: ['조립·해체 신속', '발판·난간 일체'] } ],
        to: '안전성·품질 균일 → 시스템 비계 적용 확대' }
    ] },
    { h: '설치기준 (산업안전보건기준에 관한 규칙)', subs: [
      { t: '강관비계 기둥·띠장',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="20" x2="40" y2="140" class="ln"/><line x1="130" y1="20" x2="130" y2="140" class="ln"/><line x1="220" y1="20" x2="220" y2="140" class="ln"/>' +
          '<line x1="30" y1="50" x2="230" y2="50" class="ln2"/><line x1="30" y1="110" x2="230" y2="110" class="ln2"/>' +
          '<text x="85" y="40" text-anchor="middle" class="s2 r">1.85m↓</text>' +
          '<line x1="250" y1="50" x2="250" y2="110" class="ln2"/><text x="256" y="76" class="s2 r">띠장</text><text x="256" y="92" class="s2 r">2.0m↓</text>' +
          '<text x="175" y="84" text-anchor="middle" class="s2">적재 400kg↓</text>' +
          '<text x="130" y="14" text-anchor="middle" class="s2">비계기둥</text>' +
          '</svg>',
        pts: ['기둥: 띠장 방향 1.85m↓, 장선 1.5m↓', '띠장 간격 2.0m↓ · 기둥 간 400kg↓', '최고부 31m 아래 부분 2본 강관'] },
      { t: '받침철물·가새',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="132" width="90" height="8" class="soil"/><rect x="50" y="122" width="50" height="10" class="bx2"/>' +
          '<line x1="75" y1="40" x2="75" y2="122" class="ln"/><rect x="71" y="88" width="8" height="34" class="bx3"/>' +
          '<text x="84" y="108" class="s2 r">겹침 1/3↑</text><text x="124" y="148" class="s2">깔판·받침철물</text>' +
          '<line x1="170" y1="130" x2="270" y2="30" class="ln"/><line x1="170" y1="130" x2="280" y2="130" class="ln2"/>' +
          '<path d="M210,130 A40,40 0 0 0 198,102" class="rd"/><text x="220" y="118" class="s2 r">40~60°</text>' +
          '<text x="200" y="40" class="s2">가새</text>' +
          '</svg>',
        pts: ['받침철물 겹침: 전체길이 1/3↑', '가새: 수평면과 40~60°'] },
      { t: '작업발판·안전난간',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="100" width="140" height="8" class="bx2"/><text x="130" y="128" text-anchor="middle" class="s2">작업발판 폭 40cm↑</text>' +
          '<line x1="196" y1="100" x2="196" y2="30" class="ln"/><line x1="196" y1="30" x2="140" y2="30" class="ln"/>' +
          '<line x1="232" y1="30" x2="232" y2="100" class="ln2"/><text x="238" y="66" class="s2 r">90cm↑</text>' +
          '<rect x="192" y="88" width="8" height="12" class="bx3"/><text x="210" y="122" class="s2">발끝막이판</text>' +
          '<text x="210" y="138" class="s2 r">10cm↑</text>' +
          '<text x="20" y="22" class="s2">상부난간대</text>' +
          '</svg>',
        pts: ['발판 폭 40cm↑ · 틈 3cm↓', '상부난간대 90cm↑ · 발끝막이판 10cm↑'] }
    ] },
    { h: '조립작업 시 준수사항', subs: [
      { t: '조립 순서',
        steps: ['기초: 지반 다짐·깔판·수직도', '수직·수평: 직각 조립·Lock Pin', '가새·벽이음 선설치 → 상부 조립', '발판·난간·승강통로 설치'] },
      { t: '관리·점검',
        box: [ { h: '관리', k: ['조립도·작업허가서', '악천후 작업 중지', '자재 과적 금지'] }, { h: '점검·보수', k: ['조립 후·악천후 후 점검', '변형·탈락 부재 보수'] } ],
        to: '단계별 검사로 구조적 안정성 확보' }
    ] }
  ],
  end: '받침·가새·벽이음 등 부재별 체결원칙 준수와 DFS 조립도·단계별 검사로 비계 붕괴·추락 예방'
},
3: {
  ov: ['① 양중계획은 양중물량·횟수 산정 후 장비 기종·대수·위치를 선정하는 계획', '② 물량 먼저, 장비는 그다음 — 부하 평준화와 Cycle Time 단축, 공·품·원·안·환 검토'],
  tree: { h: '계획 단계', cols: [
      { h: '수요', k: ['물량·횟수 산정', '부하곡선', 'Peak 평준화'] },
      { h: '장비', k: ['기종 T/C·Hoist', '대수·가동률', '배치·작업반경'] },
      { h: '운영', k: ['시간대별 배차', 'Stock Yard·JIT', 'E/V 전환'] }],
    to: '양중부하 산정 → 장비 선정 → 운용·해체 계획' },
  blocks: [
    { h: '양중 수요분석', subs: [
      { t: '단계별 양중부하',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="120" x2="290" y2="120" class="ar"/><line x1="30" y1="120" x2="30" y2="14" class="ar"/>' +
          '<text x="38" y="20" class="s2">양중부하</text>' +
          '<path d="M30,100 Q80,96 120,70 Q160,30 200,70 Q240,104 280,108" class="rd"/><text x="160" y="34" class="s2 r">중기 Peak</text>' +
          '<line x1="40" y1="80" x2="280" y2="80" class="bl dash"/><text x="282" y="74" text-anchor="end" class="s2 bl">평준화</text>' +
          '<text x="60" y="140" text-anchor="middle" class="s2">초기 T/C</text><text x="160" y="140" text-anchor="middle" class="s2">중기</text><text x="262" y="140" text-anchor="middle" class="s2">후기 E/V</text>' +
          '</svg>',
        pts: ['초기 T/C → 중기 Peak → 후기 E/V', 'Peak 구간: 장비 추가·시간대 조정'] },
      { t: '양중 수요 산정',
        steps: ['양중내용 (골조·마감·설비·인원)', '양중횟수 산정', 'Cycle Time 산정', '양중부하 → 장비 대수 결정'] }
    ] },
    { h: '장비 선정 및 배치 고려사항', subs: [
      { t: 'T/C 기종·이격',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="80" y1="30" x2="80" y2="140" class="ln"/><line x1="80" y1="36" x2="160" y2="12" class="ln"/><line x1="80" y1="36" x2="50" y2="40" class="ln"/>' +
          '<text x="20" y="66" class="s2">Luffing T/C</text>' +
          '<rect x="190" y="50" width="80" height="90" class="bx"/><text x="230" y="98" text-anchor="middle" class="s2">인접건물</text>' +
          '<line x1="160" y1="44" x2="190" y2="44" class="rd"/><text x="140" y="36" class="s2 r">2m↑</text>' +
          '<text x="100" y="128" class="s2">회전여유</text>' +
          '</svg>',
        pts: ['인접건물 저촉 시 Luffing', '회전여유 2m↑ · 전 작업범위 Cover'] },
      { t: 'Hoist (Lift Car)',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="14" width="100" height="126" class="bx"/><text x="90" y="80" text-anchor="middle" class="s2">건물</text>' +
          '<line x1="160" y1="14" x2="160" y2="140" class="ln"/><line x1="140" y1="40" x2="160" y2="40" class="ln2"/><line x1="140" y1="80" x2="160" y2="80" class="ln2"/>' +
          '<rect x="162" y="56" width="22" height="26" class="bx3"/><text x="192" y="72" class="s2">Hoist</text>' +
          '<text x="168" y="32" class="s2">Mast 지지 간격</text>' +
          '<rect x="150" y="122" width="60" height="18" class="ln"/><text x="296" y="136" text-anchor="end" class="s2 r">방호울 1.8m↑</text>' +
          '</svg>',
        pts: ['설치 위치: 마감 간섭 최소', 'Mast 지지 간격 · 방호울 1.8m↑'] },
      { t: 'CPB·이동식 Crane',
        box: [ { h: 'CPB', k: ['타설 범위', 'Boom 길이'] }, { h: '이동식 Crane', k: ['진입로 확보', '지반 지지력·아웃트리거'] } ],
        to: '건물 중앙·Peak 위치 배치, 사각지대 최소' }
    ] },
    { h: '계획·운용 시 고려사항', subs: [
      { t: '풍속 기준 (안전)',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="80" x2="286" y2="80" class="ar"/><text x="286" y="104" text-anchor="end" class="s2">풍속(m/s)</text>' +
          '<line x1="110" y1="66" x2="110" y2="94" class="rd"/><text x="110" y="112" text-anchor="middle" class="s2 r">10</text>' +
          '<line x1="200" y1="66" x2="200" y2="94" class="rd"/><text x="200" y="112" text-anchor="middle" class="s2 r">15</text>' +
          '<text x="60" y="56" text-anchor="middle" class="s2">정상 작업</text>' +
          '<text x="155" y="56" text-anchor="middle" class="s2">설치·해체 중지</text>' +
          '<text x="246" y="56" text-anchor="middle" class="s2 r">운전 중지</text>' +
          '</svg>',
        pts: ['10m/s 초과: 설치·해체 중지', '15m/s 초과: 운전 중지', '신호체계 · Sling 보양 (품질)'] },
      { t: '시간대별 운용·해체',
        box: [ { h: '배차', k: ['출근·점심 인원 전용', '층별 정지층 지정'] }, { h: '해체', k: ['잔여 양중량 확인', 'E/V 승인 → Hoist 해체'] } ],
        to: '적기 해체·E/V 전환으로 공기·원가 관리' }
    ] }
  ],
  end: '단계별 양중부하를 먼저 산정하고 기종·대수·배치 결정, 부하 평준화·시간대별 운용·적기 해체로 공기·원가 관리'
},
4: {
  ov: ['① 타워크레인은 고층 골조공사 주 양중장비 — 배치 오류는 사각지대·인접 Claim 유발', '② 설치·운용 오류는 전도·붕괴로 직결 → 기초·Wall Tie·풍속·하중 기준 관리'],
  tree: { h: '요구항목', cols: [
      { h: '배치', k: ['전구역 Cover', '회전여유 2m', '해체 가능 위치'] },
      { h: '설치', k: ['기초 지지력', 'Mast·Wall Tie', 'Telescoping'] },
      { h: '운용', k: ['정격하중·Tip Load', '풍속 10/15m/s', '충돌방지·신호'] }],
    to: '해체까지 고려한 배치 → 설치 → 운용 일체 관리' },
  blocks: [
    { h: '배치계획', subs: [
      { t: '작업반경·이격',
        fig: '<svg viewBox="0 0 300 150">' +
          '<circle cx="110" cy="76" r="62" class="ln2 dash"/><circle cx="110" cy="76" r="6" class="bx3"/>' +
          '<rect x="80" y="50" width="60" height="50" class="bx"/><text x="110" y="122" text-anchor="middle" class="s2">작업반경</text>' +
          '<rect x="16" y="20" width="44" height="24" class="bx2"/><text x="38" y="14" text-anchor="middle" class="s2">Stock Yard</text>' +
          '<rect x="200" y="40" width="70" height="80" class="bx"/><text x="235" y="86" text-anchor="middle" class="s2">인접건물</text>' +
          '<line x1="172" y1="28" x2="200" y2="28" class="rd"/><text x="214" y="30" class="s2 r">회전여유 2m↑</text>' +
          '</svg>',
        pts: ['건물 전구역·Stock Yard·Gate Cover', '인접 구조물 회전여유 2m↑', '최종 높이 Jib 분해 공간 확보'] },
      { t: '기종 선정',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="60" y1="40" x2="60" y2="140" class="ln"/><line x1="20" y1="40" x2="140" y2="40" class="ln"/>' +
          '<text x="80" y="28" text-anchor="middle" class="s2">T형 (Flat Top)</text><text x="80" y="128" class="s2">개활지</text>' +
          '<line x1="200" y1="50" x2="200" y2="140" class="ln"/><line x1="200" y1="56" x2="270" y2="16" class="rd"/>' +
          '<text x="196" y="30" text-anchor="end" class="s2 r">Luffing</text>' +
          '<rect x="230" y="90" width="50" height="50" class="bx"/><text x="255" y="84" text-anchor="middle" class="s2">인접건물</text>' +
          '</svg>',
        pts: ['인접건물·도로 상공 저촉 → Luffing', '개활지 → T형(Flat Top)', '복수 T/C 상호 간섭 높이차'] }
    ] },
    { h: '설치 (기초·Mast·Telescoping)', subs: [
      { t: '기초·Mast·Wall Tie',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="120" width="100" height="20" class="conc"/><text x="166" y="136" class="s2">기초판·Anchor</text>' +
          '<rect x="102" y="14" width="16" height="106" class="bx2"/><text x="96" y="60" text-anchor="end" class="s2">Mast</text>' +
          '<rect x="210" y="14" width="70" height="106" class="bx"/><text x="245" y="70" text-anchor="middle" class="s2">구조체</text>' +
          '<line x1="118" y1="40" x2="210" y2="40" class="rd"/><line x1="118" y1="84" x2="210" y2="84" class="rd"/>' +
          '<text x="130" y="32" class="s2 r">Wall Tie</text>' +
          '</svg>',
        pts: ['지내력 확인 · Anchor Level·수평', 'Bolt·Pin 체결 토크 · 수직도', 'Wall Tie 위치 구조검토·제작사 간격'] },
      { t: 'Telescoping',
        steps: ['Jib 방향 균형 유지', '작업 중 선회 금지', '순간풍속 10m/s 초과 시 중지'] }
    ] },
    { h: '운용관리 및 해체', subs: [
      { t: '정격하중·Tip Load',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="126" x2="290" y2="126" class="ar"/><line x1="40" y1="126" x2="40" y2="14" class="ar"/>' +
          '<text x="48" y="20" class="s2">정격하중</text><text x="290" y="144" text-anchor="end" class="s2">작업반경</text>' +
          '<path d="M40,36 L100,36 Q170,60 260,104" class="rd"/><text x="230" y="78" class="s2 r">Tip Load</text>' +
          '<text x="56" y="84" class="s2">과부하방지장치</text>' +
          '</svg>',
        pts: ['정격하중·Tip Load 준수', '10m/s 설치·점검 중지 · 15m/s 운전 중지'] },
      { t: '복수 T/C·검사',
        box: [ { h: '복수 T/C', k: ['충돌방지장치', '작업구역 제한', '신호수 1인 지정'] }, { h: '검사', k: ['정기검사 6개월마다', '운전원 자격 확인'] } ],
        to: '골조 Cycle과 양중 Cycle 동기화' },
      { t: '해체 순서',
        steps: ['해체 작업계획서 작성·승인', 'Jib → Counter Jib → Mast', 'Wall Tie 제거 = Mast 하강 순서', '하부 출입통제·Crane 지지력'] }
    ] }
  ],
  end: '작업반경·이격 고려 배치, 기초·Wall Tie 중심 설치, 풍속·하중 기준 운용을 해체까지 일체로 관리'
},
5: {
  ov: ['① 타워크레인 검사는 입고·설치·사용 단계별 구조부·안전장치·Wire Rope 상태 확인', '② 재해유형·원인 분석 기반 기술·관리·교육 대책으로 전도·붕괴·충돌 예방'],
  tree: { h: '재해유형', cols: [
      { h: '전도·붕괴', k: ['기초강도 부족', '지지부 정착 불량', '과하중'] },
      { h: '낙하·추락', k: ['안전수칙 미준수', 'Wire Rope 파단', 'Mast 추락'] },
      { h: '충돌', k: ['회전반경 중첩', '작업자 오판', '신호체계 미흡'] }],
    to: '설계·설치·운용 단계별 검사 + 통합 위험관리' },
  blocks: [
    { h: '검사 대상 및 시기', subs: [
      { t: '단계별 검사',
        steps: ['자재 입고: 연식·균열 NDT', '설치 검사: 기초·Mast·Wall Tie', '정기검사: 설치일부터 6개월마다', '자체 점검: 매일 작업 전'] },
      { t: '기초·지지부 검사',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="10" y="100" width="280" height="44" class="soil"/>' +
          '<rect x="70" y="92" width="130" height="34" class="conc"/><text x="135" y="140" text-anchor="middle" class="s2">기초판 (지내력)</text>' +
          '<rect x="126" y="14" width="18" height="78" class="bx2"/><text x="150" y="30" class="s2">Mast</text>' +
          '<line x1="118" y1="92" x2="118" y2="116" class="rd"/><line x1="152" y1="92" x2="152" y2="116" class="rd"/>' +
          '<text x="210" y="88" class="s2 r">Anchor 정착</text>' +
          '<text x="20" y="60" class="s2">수직도·체결</text>' +
          '</svg>',
        pts: ['기초강도·Anchor 정착 확인', 'Mast 체결·Wall Tie 설치 상태'] }
    ] },
    { h: '주요 판정기준 (폐기·중지)', subs: [
      { t: 'Wire Rope 폐기기준',
        fig: '<svg viewBox="0 0 300 150">' +
          '<circle cx="80" cy="76" r="50" class="ln2 dash"/><circle cx="80" cy="76" r="14" class="bx3"/>' +
          '<circle cx="80" cy="44" r="16" class="ln"/><circle cx="108" cy="62" r="16" class="ln"/><circle cx="108" cy="92" r="16" class="ln"/>' +
          '<circle cx="80" cy="108" r="16" class="ln"/><circle cx="52" cy="92" r="16" class="ln"/><circle cx="52" cy="62" r="16" class="ln"/>' +
          '<text x="150" y="30" class="s2">공칭지름</text><text x="150" y="48" class="s2 r">7% 초과 감소</text>' +
          '<text x="150" y="90" class="s2">한 꼬임 소선</text><text x="150" y="108" class="s2 r">10%↑ 절단</text>' +
          '</svg>',
        pts: ['공칭지름 7% 초과 감소', '한 꼬임 소선 10%↑ 절단', '이음매·킹크·심한 부식 → 사용금지'] },
      { t: '풍속·정격하중',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="60" width="90" height="30" class="bx"/><rect x="110" y="60" width="90" height="30" class="bx2"/><rect x="200" y="60" width="80" height="30" class="bx3"/>' +
          '<text x="110" y="50" text-anchor="middle" class="s2 r">10m/s</text><text x="200" y="50" text-anchor="middle" class="s2 r">15m/s</text>' +
          '<text x="65" y="112" text-anchor="middle" class="s2">정상 작업</text>' +
          '<text x="155" y="112" text-anchor="middle" class="s2">설치·해체 중지</text>' +
          '<text x="240" y="112" text-anchor="middle" class="s2 r">운전 중지</text>' +
          '<text x="20" y="24" class="s2">순간풍속 (안전보건규칙 제37조)</text>' +
          '</svg>',
        pts: ['10m/s 초과 설치·해체 중지', '15m/s 초과 운전 중지', 'Jib 각도·반경별 Tip Load 준수'] }
    ] },
    { h: '안전대책 (기술·관리·교육)', subs: [
      { t: '기술적 대책',
        fig: '<svg viewBox="0 0 300 150">' +
          '<circle cx="100" cy="76" r="56" class="ln2"/><circle cx="200" cy="76" r="56" class="ln2"/>' +
          '<circle cx="100" cy="76" r="5" class="dotf"/><circle cx="200" cy="76" r="5" class="dotf"/>' +
          '<text x="70" y="80" text-anchor="middle" class="s2">T/C-1</text><text x="230" y="80" text-anchor="middle" class="s2">T/C-2</text>' +
          '<text x="150" y="80" text-anchor="middle" class="s2 r">중첩</text>' +
          '<text x="150" y="146" text-anchor="middle" class="s2">충돌방지장치·작업구역 제한</text>' +
          '</svg>',
        pts: ['과부하방지·권과방지 작동 확인', '풍속계·충돌방지·CCTV Monitoring'] },
      { t: '관리·교육 대책',
        box: [ { h: '관리', k: ['구조부 NDT 점검', '설치·해체 계획서 승인', '양중 Cycle 검토'] }, { h: '교육', k: ['기종별 운전원 교육', '신호수·설치해체 특별교육'] } ],
        to: '기술·관리·교육 통합 위험관리로 중대재해 예방' }
    ] }
  ],
  end: '기초·구조·운전 전 과정 단계별 검사와 기술·관리·교육 통합 위험관리 체계로 타워크레인 중대재해 예방'
},
6: {
  ov: ['① 건설로봇은 반복·고위험·고정밀 작업을 공종별로 분리하여 로봇에 맡기는 건설 자동화', '② 숙련인력 부족·고령화·중대재해 대응 → BIM·관제 연계, 현장조건 사전 검토'],
  tree: { h: '공종별 활용', cols: [
      { h: '토공·기초', k: ['MG·MC 자율굴착', '드론 측량', 'PDAM 항타 검측'] },
      { h: '골조', k: ['바닥 미장 로봇', '철골 용접 로봇', 'Laser Screed'] },
      { h: '마감·설비', k: ['천장 앵커 드릴', '외벽 도장 로봇', '먹매김 로봇'] }],
    to: '로봇 이름보다 맡길 작업 선정이 핵심' },
  blocks: [
    { h: '공종별 활용방안', subs: [
      { t: '토공: MG·MC 굴착',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="70" width="70" height="34" class="bx"/><rect x="40" y="104" width="70" height="12" class="bx2"/>' +
          '<line x1="110" y1="80" x2="170" y2="50" class="ln"/><line x1="170" y1="50" x2="200" y2="100" class="ln"/>' +
          '<line x1="60" y1="70" x2="60" y2="44" class="ln2"/><text x="40" y="36" class="s2 r">GNSS</text>' +
          '<path d="M130,124 L290,124" class="bl dash"/><text x="200" y="142" class="s2 bl">설계면 (BIM)</text>' +
          '<text x="190" y="40" class="s2">위치·자세 제어</text>' +
          '</svg>',
        pts: ['Machine Guidance·Control', '드론·GNSS 무인굴삭·원격 다짐'] },
      { t: '콘크리트: Laser Screed',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="10" y="110" width="280" height="20" class="conc"/><text x="150" y="146" text-anchor="middle" class="s2">바닥 Slab</text>' +
          '<line x1="40" y1="110" x2="40" y2="40" class="ln"/><rect x="32" y="30" width="16" height="12" class="bx3"/><text x="56" y="28" class="s2">Laser 발신기</text>' +
          '<line x1="48" y1="56" x2="230" y2="56" class="rd dash"/>' +
          '<rect x="200" y="86" width="60" height="24" class="bx2"/><line x1="230" y1="86" x2="230" y2="60" class="ln"/>' +
          '<text x="236" y="78" class="s2">수신기</text><text x="150" y="102" text-anchor="middle" class="s2">Screed</text>' +
          '</svg>',
        pts: ['Laser 자동 Level 감지·수신기', '바닥 미장 로봇 (자율주행 트로웰)'] },
      { t: '철골·마감 로봇',
        box: [ { h: '철골', k: ['레일 주행 용접 로봇', '볼트 접합·내화피복'] }, { h: '마감', k: ['외벽 도장 로봇', '먹매김(Layout) 로봇', '천장 앵커 드릴'] } ],
        to: 'BIM 좌표 기반 정밀 시공 · 기록 자동화' }
    ] },
    { h: '적용조건 및 안전관리', subs: [
      { t: '로봇 작업구역 방호',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="30" width="150" height="96" class="ln dash"/><text x="135" y="20" text-anchor="middle" class="s2 r">울타리 높이 1.8m↑</text>' +
          '<circle cx="135" cy="78" r="20" class="bx3"/><text x="135" y="83" text-anchor="middle" class="s2">로봇</text>' +
          '<rect x="200" y="70" width="20" height="16" class="bx2"/><text x="226" y="82" class="s2">출입감지</text>' +
          '<circle cx="236" cy="118" r="8" class="rf"/><text x="248" y="122" class="s2">비상정지</text>' +
          '</svg>',
        pts: ['산업용 로봇: 높이 1.8m↑ 울타리', '협동로봇: 출입감지·속도제한'] },
      { t: '적용 조건',
        box: [ { h: '작업', k: ['반복·평면 작업', 'BIM 좌표·자재 표준화'] }, { h: '현장', k: ['5G·Wi-Fi 통신망', '평탄 주행면·충전 공간'] } ],
        to: '오퍼레이터 교육 · 오작동 시 수동 전환' }
    ] },
    { h: '도입효과 및 개선방안', subs: [
      { t: '단계적 도입',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="100" width="80" height="30" class="bx"/><text x="60" y="120" text-anchor="middle" class="s2">기계화</text>' +
          '<rect x="110" y="70" width="80" height="60" class="bx2"/><text x="150" y="104" text-anchor="middle" class="s2">자동화</text>' +
          '<rect x="200" y="40" width="80" height="90" class="bx3"/><text x="240" y="90" text-anchor="middle" class="s2">로봇화</text>' +
          '<line x1="30" y1="80" x2="190" y2="24" class="ar"/><text x="20" y="26" class="s2 r">생산성·안전</text>' +
          '</svg>',
        pts: ['단일 작업 중심 단계적 도입', 'DfMA·OSC 로봇 친화 설계'] },
      { t: '문제점·개선',
        box: [ { h: '문제', k: ['비정형 현장', '높은 초기비용', '기준 부재'] }, { h: '개선', k: ['성능·안전 인증기준', '임대 Platform', '기술개발 정부지원'] } ],
        to: '생산성·품질·안전·원가 지표로 효과 검증' }
    ] }
  ],
  end: '공종별 반복·위험 작업과 로봇 기능·적용조건을 짝지어 도입하고 BIM·관제 통합과 안전기준 정비로 생산성·안전 향상'
},
7: {
  ov: ['① Boring은 지중 천공으로 지층 구성·N치·시료·지하수위를 직접 확인하는 본조사', '② 위치·심도·시험 간격이 주상도 신뢰도 좌우 → 기초·흙막이·배수공법 선정 근거'],
  tree: { h: 'Boring 유의사항 (단계별)', cols: [
      { h: '시추 전', k: ['간격 30~50m', '최소 3공↑', '지장물 GPR'] },
      { h: '시추 중', k: ['SPT 1~1.5m', '불교란 시료', '공벽 보호'] },
      { h: '시추 후', k: ['24h 후 수위', '주상도 작성', '시추공 되메움'] }],
    to: '시추 전·중·후 관리로 주상도 신뢰도 확보' },
  blocks: [
    { h: 'Boring 시 유의사항', subs: [
      { t: '시추 위치·심도',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="26" x2="200" y2="26" class="ln"/>' +
          '<line x1="10" y1="54" x2="200" y2="54" class="ln2"/><line x1="10" y1="84" x2="200" y2="84" class="ln2"/><line x1="10" y1="110" x2="200" y2="110" class="ln"/>' +
          '<text x="22" y="46" class="s2">매립층</text><text x="22" y="74" class="s2">풍화토</text><text x="22" y="102" class="s2">풍화암</text><text x="22" y="132" class="s2">기반암</text>' +
          '<line x1="140" y1="14" x2="140" y2="140" class="rd"/>' +
          '<line x1="160" y1="110" x2="160" y2="140" class="ln2"/><text x="208" y="130" class="s2 r">3m↑ 관입</text>' +
          '</svg>',
        pts: ['시추간격 30~50m · 최소 3공↑', '기반암 3m↑ 관입 → 전석 오판 방지'] },
      { t: 'SPT 표준관입시험',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="90" y="14" width="40" height="24" class="bx3"/><text x="140" y="32" class="s2 r">63.5kg 해머</text>' +
          '<line x1="110" y1="38" x2="110" y2="140" class="ln"/><rect x="100" y="68" width="20" height="6" class="bx2"/>' +
          '<line x1="80" y1="38" x2="80" y2="68" class="ln2"/><text x="72" y="58" text-anchor="end" class="s2">76cm 낙하</text>' +
          '<rect x="10" y="110" width="280" height="34" class="soil"/>' +
          '<line x1="150" y1="110" x2="150" y2="140" class="ln2"/><text x="158" y="130" class="s2 r">30cm 관입 → N치</text>' +
          '</svg>',
        pts: ['63.5kg 해머 · 낙하고 76cm', '30cm 관입 타격수 = N치', '심도 1~1.5m 간격·지층 변화마다'] },
      { t: '시료·공벽·수위',
        box: [ { h: 'Sampling', k: ['점성토 Thin Wall', '암반 NX Core'] }, { h: '공벽', k: ['Casing·안정액', 'Slime 제거 후 시험'] }, { h: '지하수위', k: ['24시간 후 측정', '피압 여부 기록'] } ],
        to: '시추공 되메움 → 지하수 오염·누수 방지' }
    ] },
    { h: '시추 주상도에서 확인할 수 있는 사항', subs: [
      { t: '지층·N치·지하수위',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="20" width="40" height="120" class="bx"/><line x1="40" y1="50" x2="80" y2="50" class="ln2"/><line x1="40" y1="90" x2="80" y2="90" class="ln2"/>' +
          '<text x="60" y="14" text-anchor="middle" class="s2">지층</text><text x="34" y="80" text-anchor="end" class="s2">심도</text>' +
          '<text x="16" y="44" class="s2 bl">▽</text><line x1="26" y1="40" x2="40" y2="40" class="bl"/>' +
          '<line x1="130" y1="20" x2="280" y2="20" class="ar"/><text x="280" y="14" text-anchor="end" class="s2">N치</text>' +
          '<path d="M140,28 L150,50 L176,70 L200,92 L250,120 L270,136" class="rd"/>' +
          '<text x="160" y="124" class="s2 r">지지층 판단</text>' +
          '</svg>',
        pts: ['지층 구성·층후 → 굴착공법·장비', 'N치 → 지지층·말뚝 길이', '지하수위·피압 → 차수·부력 검토'] },
      { t: '시료·기본정보',
        box: [ { h: '시료·암질', k: ['토질명·색조', 'RQD·TCR'] }, { h: '기본정보', k: ['공번·위치·표고(EL)', '시추방법·일자'] } ],
        to: '주상도 연결 → 지층단면도 (공 사이는 추정)' },
      { t: '주상도 활용',
        steps: ['주상도 작성', '지층단면도 연결', '기초·흙막이·배수 설계 반영', '굴착 중 실제 지층 대조'] }
    ] }
  ],
  end: 'Boring 위치·심도·시험 간격·지하수위 측정을 정확히 관리하고 주상도 정보를 설계에 반영, 굴착 중 실제 지층과 대조'
},
8: {
  ov: ['① 안정액은 굴착면에 Filter Cake를 형성하고 액압으로 토압·수압에 저항하여 공벽 붕괴 방지', '② 요구성능·관리기준 미준수 시 붕괴 → 시공·품질·수량·안전환경 관리 준수'],
  tree: { h: '안정액 기능', cols: [
      { h: '붕괴 방지', k: ['액압 > 수압·토압', 'Filter Cake'] },
      { h: '침전 방지', k: ['토사 퇴적 방지', '부유물 유지'] },
      { h: '토사 배출', k: ['안정액 순환', 'Slime 지상 배출'] }],
    to: '조막성·화학적·물리적 안정성·적정 비중 확보' },
  blocks: [
    { h: '시공관리', subs: [
      { t: '안정액 수위 유지',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="10" y="30" width="80" height="114" class="soil"/><rect x="170" y="30" width="80" height="114" class="soil"/>' +
          '<rect x="90" y="38" width="80" height="106" class="bx3"/><text x="130" y="96" text-anchor="middle" class="s2">안정액</text>' +
          '<line x1="10" y1="72" x2="90" y2="72" class="bl dash"/><text x="20" y="66" class="s2 bl">▽ 지하수위</text>' +
          '<line x1="254" y1="38" x2="254" y2="72" class="rd"/><text x="258" y="60" class="s2 r">1.5m↑</text>' +
          '<line x1="150" y1="126" x2="186" y2="126" class="ar"/><text x="130" y="20" text-anchor="middle" class="s2 r">액압 > 수압</text>' +
          '</svg>',
        pts: ['수위: 지하수위 + 1.5m↑', '액압 > 수압 → 불투수막 형성', '수위 저하(일수) → 즉시 보충'] },
      { t: 'Filter Cake 형성',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="20" width="110" height="120" class="bx3"/><text x="75" y="60" text-anchor="middle" class="s2">안정액</text>' +
          '<rect x="130" y="20" width="10" height="120" class="bx2"/><rect x="140" y="20" width="140" height="120" class="soil"/>' +
          '<line x1="80" y1="100" x2="126" y2="100" class="ar"/><text x="50" y="120" class="s2 r">액압</text>' +
          '<text x="154" y="14" class="s2">Mud Film</text>' +
          '<line x1="270" y1="90" x2="144" y2="90" class="bl"/><text x="210" y="80" class="s2 bl">수압</text>' +
          '</svg>',
        pts: ['점토입자가 토립자 사이 충전', '굴착면 조막성 → 붕괴 방지'] },
      { t: '1·2차 Slime 처리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="40" width="60" height="100" class="bx3"/><text x="50" y="30" text-anchor="middle" class="s2">굴착 공벽</text>' +
          '<rect x="190" y="50" width="80" height="40" class="bx"/><text x="230" y="75" text-anchor="middle" class="s2">Plant</text>' +
          '<line x1="80" y1="58" x2="186" y2="58" class="ar"/><text x="96" y="50" class="s2">Desanding</text>' +
          '<line x1="190" y1="84" x2="84" y2="110" class="ar"/><text x="150" y="124" class="s2 r">사분율 5%↓ 재투입</text>' +
          '</svg>',
        pts: ['1차 Desanding: 사분율 5%↓ 재투입', '2차 Cleaning: 침강 후 하부 Slime 제거'] }
    ] },
    { h: '품질관리 기준', subs: [
      { t: '시험 항목·기준',
        box: [ { h: '비중', k: ['1.04~1.2', 'Mud Balance'] }, { h: '점성', k: ['22~40초', 'Funnel 점도계'] }, { h: '사분율', k: ['15% 이하', 'Sand Content Tube'] } ],
        to: '굴착 시·Slime 처리 시 기준별 시험 실시' }
    ] },
    { h: '수량 및 안전·환경관리', subs: [
      { t: '수량 관리',
        steps: ['일일 굴착량 산정', '투수계수 검토 (사질토 손실↑)', '적정 수량 확인 → Silo 저장'] },
      { t: '안전·환경',
        box: [ { h: '안전', k: ['Mesh형 발판·난간', '공급 배관 Unit 정리'] }, { h: '환경', k: ['Filter Press', '건설오니 분류', '폐액 적법 처리'] } ],
        to: '회수·재사용과 폐액 처리로 누출 방지' }
    ] }
  ],
  end: '안정액 수위 유지와 비중·점성·사분율 관리가 핵심 — 회수·재사용·폐액 처리까지 준수하여 벽체 품질·안전 확보'
},
9: {
  ov: ['① Earth Anchor는 배면 천공 후 PC강연선 삽입·Grouting 정착 후 긴장하여 흙막이 지지', '② 천공 불량·지지력 저하 시 붕괴 → 지반·간섭 사전 검토와 정밀 천공 관리'],
  tree: { h: '주요 문제점', cols: [
      { h: '지반·지하수', k: ['지하수 유출', '공벽 붕괴', '배면 침하·공동'] },
      { h: '천공', k: ['정착장 부족', '휨·편차', 'Slime 미흡'] },
      { h: '주변환경', k: ['부지 외 시공', '매설물 간섭', '민원·Claim'] }],
    to: '시공 전 검토 → 정밀 천공 → 인장시험·계측' },
  blocks: [
    { h: '시공 전 검토사항', subs: [
      { t: '지반조사·설계조건',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="20" x2="30" y2="146" class="ln2"/><line x1="270" y1="20" x2="270" y2="146" class="ln2"/>' +
          '<text x="36" y="18" class="s2">BH-1</text><text x="264" y="18" text-anchor="end" class="s2">BH-2</text>' +
          '<rect x="70" y="20" width="8" height="126" class="conc"/>' +
          '<line x1="78" y1="44" x2="170" y2="94" class="ln"/><line x1="170" y1="94" x2="250" y2="137" class="rd"/>' +
          '<text x="104" y="96" class="s2">자유장</text><text x="196" y="102" class="s2 r">정착장</text>' +
          '<line x1="160" y1="50" x2="262" y2="50" class="bl dash"/><text x="170" y="42" class="s2 bl">▽ 지하수위</text>' +
          '</svg>',
        pts: ['지층·N치·RQD·투수계수', '자유장·정착장·인발저항력 검토'] },
      { t: '간섭·Anchor 선정',
        box: [ { h: '간섭', k: ['인접건물 기초', '지하매설물', '인접대지 사용 승낙'] }, { h: '용도', k: ['가설용 (제거식)', '영구용 (부력·수평)'] } ],
        to: '천공방법 선정 · 작업공간 4~5m 확보' }
    ] },
    { h: '시공 시 유의사항', subs: [
      { t: '천공 위치·각도',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="10" width="10" height="134" class="conc"/><text x="34" y="80" text-anchor="end" class="s2">벽</text>' +
          '<line x1="50" y1="40" x2="280" y2="40" class="ln2 dash"/><line x1="50" y1="40" x2="260" y2="130" class="rd"/>' +
          '<path d="M130,40 A80,80 0 0 1 124,72" class="ln"/><text x="140" y="62" class="s2 r">10~45°</text>' +
          '<text x="200" y="88" class="s2">허용 ±2.5°</text>' +
          '<text x="60" y="26" class="s2">위치편차 100mm 이내</text>' +
          '</svg>',
        pts: ['위치편차 100mm 이내', '경사각 10~45° · 허용 ±2.5°', '직진도: 3m당 휨 20mm↓'] },
      { t: '공벽 붕괴 방지',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="10" width="10" height="134" class="conc"/>' +
          '<line x1="40" y1="40" x2="250" y2="130" class="ln"/><line x1="40" y1="58" x2="230" y2="140" class="ln"/>' +
          '<line x1="60" y1="36" x2="150" y2="75" class="rd"/><text x="100" y="34" class="s2 r">Casing</text>' +
          '<text x="190" y="96" class="s2 bl">안정액</text>' +
          '<text x="160" y="40" class="s2">연약지반</text>' +
          '</svg>',
        pts: ['연약지반 Casing 설치', '지하수 과다 시 안정액 사용', 'Casing 인발 시 공벽 붕괴 주의'] },
      { t: 'Slime 제거·주입',
        steps: ['저압 주입: 공내 Slime 배출', 'Packer 고압 Mortar 주입', '정착부 주입압 0.5~1.0 N/mm²'] },
      { t: '천공심도·지하수',
        box: [ { h: '천공심도', k: ['정착장 3.0~10m', '여유 천공 0.3~0.5m'] }, { h: '지하수', k: ['누수 방지 지수판', '시멘트 Seal 주입'] } ],
        to: '토사 유출 시 즉시 차수' }
    ] },
    { h: '시공 후 관리', subs: [
      { t: '긴장·정착·계측',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="10" width="10" height="134" class="conc"/><rect x="70" y="56" width="20" height="30" class="bx2"/>' +
          '<text x="54" y="74" text-anchor="end" class="s2">띠장</text>' +
          '<rect x="90" y="62" width="16" height="18" class="bx3"/><text x="96" y="104" class="s2 r">Load Cell</text>' +
          '<line x1="106" y1="71" x2="280" y2="120" class="ln"/><text x="150" y="58" class="s2">정착 (Lock-off)</text>' +
          '<line x1="30" y1="14" x2="30" y2="144" class="bl dash"/><text x="6" y="12" class="s2 bl">경사계</text>' +
          '</svg>',
        pts: ['인장시험 후 설계하중 Lock-off', 'Load Cell·지중경사계 계측', '두부 방식 처리 · 기록 관리'] }
    ] }
  ],
  end: '지반·간섭 검토, 천공 정밀도, Slime 제거·공벽 안정, 인발시험과 IoT 변위계측 연계로 Earth Anchor 품질·안전 확보'
},
10: {
  ov: ['① Top Down은 Slurry Wall·철골기둥 선시공 후 각층 Slab를 버팀대로 지하 역타·지상 동시 시공', '② 인접 변위 최소·공기단축 유리 → 기둥 정밀도·이음부·작업환경 관리가 핵심'],
  tree: { h: 'Top Down 종류', cols: [
      { h: 'Full TD', k: ['전층 Slab 선시공', 'Up-Up 동시'] },
      { h: 'Partial TD', k: ['일부 구간 역타', '일부 순타 병행'] },
      { h: 'SPS', k: ['영구 철골보 버팀', '가설 Strut 불필요'] }],
    to: '지하 Slab = 강성 큰 수평 지보 → 흙막이 변위 최소' },
  blocks: [
    { h: '시공순서', subs: [
      { t: '시공순서',
        steps: ['Guide Wall·Slurry Wall', '철골기둥 설치 (PRD·RCD)', '1층 Slab → 지하 굴착·Slab 반복', '기초 타설 + 지상층 동시 시공'] },
      { t: '역타 단면',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="40" width="10" height="106" class="conc"/><rect x="250" y="40" width="10" height="106" class="conc"/>' +
          '<rect x="40" y="56" width="210" height="7" class="conc"/><rect x="40" y="96" width="210" height="7" class="conc"/>' +
          '<line x1="145" y1="20" x2="145" y2="140" class="rd"/><text x="152" y="128" class="s2 r">철골기둥</text>' +
          '<rect x="190" y="56" width="30" height="7" class="ln"/><text x="196" y="86" class="s2">개구부</text>' +
          '<line x1="124" y1="50" x2="124" y2="16" class="ar"/><text x="40" y="16" class="s2">지상 동시</text>' +
          '<text x="60" y="50" class="s2">1층 Slab</text>' +
          '</svg>',
        pts: ['1층 Slab: 작업장·장비 하중 고려', '개구부로 굴착토 반출'] }
    ] },
    { h: '시공 시 주의사항', subs: [
      { t: '기둥 수직도',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="100" y1="14" x2="100" y2="140" class="ln2 dash"/><line x1="100" y1="14" x2="116" y2="140" class="rd"/>' +
          '<text x="124" y="80" class="s2 r">1/300 이하</text>' +
          '<rect x="80" y="100" width="40" height="40" class="ln"/><text x="130" y="128" class="s2">RCD·PRD 천공</text>' +
          '<text x="180" y="30" class="s2 bl">Koden Test</text>' +
          '<text x="40" y="30" class="s2">철골기둥</text>' +
          '</svg>',
        pts: ['철골기둥 수직도 1/300 이하', 'Koden Test로 천공 검증', '선기둥 위치오차 관리'] },
      { t: '역타 이음부',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="80" y="14" width="60" height="56" class="conc"/><text x="150" y="40" class="s2">상부 벽·기둥</text>' +
          '<rect x="80" y="82" width="60" height="56" class="conc"/><text x="150" y="120" class="s2">하부 타설</text>' +
          '<rect x="80" y="70" width="60" height="12" class="bx3"/><text x="150" y="80" class="s2 r">무수축 Mortar</text>' +
          '<text x="20" y="80" class="s2">Joint</text>' +
          '</svg>',
        pts: ['Cold Joint → 충전 Grouting', '무수축 Mortar · 누수 방지'] },
      { t: '조명·환기',
        box: [ { h: '조명', k: ['조도 75 lx 이상', '안전보건규칙 제8조'] }, { h: '환기', k: ['Slab 개구부 자연환기', '강제환기'] } ],
        to: '지하 작업환경 확보' },
      { t: '지하수·Reshoring·계측',
        box: [ { h: '지하수', k: ['Joint부 누수 관리', 'Well Point·집수정'] }, { h: 'Reshoring', k: ['Jack Support', '2~3개층 유지'] }, { h: '계측', k: ['Smart 실시간', '인접건물 변위'] } ],
        to: 'Slab 조기강도 확보 → 버팀대 역할' }
    ] }
  ],
  end: '기둥 정밀도·Slab 조기강도·역타 이음부 품질·지하 작업환경 확보와 실시간 계측·지하수 관리로 인접 변위·사고 예방'
},
11: {
  ov: ['① Top Down은 흙막이벽·선기둥 선시공 후 1F 슬래브를 작업장으로 지하 역타·지상 동시 시공', '② 폐쇄된 지하 공간 작업 → 역타 Joint·환기·조명·계측관리가 품질·안전 좌우'],
  tree: { h: '관리 대상', cols: [
      { h: '접합부', k: ['무수축 Grout', 'Dowel·Coupler', 'Shear Connector'] },
      { h: '작업환경', k: ['강제환기 Duct', '조도 75lx↑', 'O2·CO·H2S'] },
      { h: '계측·정밀도', k: ['선기둥 수직도', '벽·Slab 변위', '누수·지하수위'] }],
    to: 'Joint 일체성 + 폐쇄공간 안전 + Smart 계측' },
  blocks: [
    { h: '시공순서와 단계별 관리 Point', subs: [
      { t: '단계별 관리',
        steps: ['흙막이: Panel Joint 누수·수직도', '선기둥: Koden Test 수직 확인', '1F Slab: 개구부·장비 하중', '지하 역타: Joint·환기·계측'] }
    ] },
    { h: '역타 Joint (접합부) 관리', subs: [
      { t: '충전법·주입법',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="14" width="80" height="50" class="conc"/><text x="150" y="40" class="s2">상부 콘크리트</text>' +
          '<rect x="60" y="88" width="80" height="50" class="conc"/><text x="150" y="122" class="s2">하부 타설</text>' +
          '<rect x="60" y="64" width="80" height="24" class="bx3"/><text x="150" y="82" class="s2 r">틈 20~30mm</text>' +
          '<line x1="40" y1="76" x2="58" y2="76" class="ar"/><text x="16" y="60" class="s2">Grout</text>' +
          '</svg>',
        pts: ['충전법: 틈 남기고 경화 후 Mortar 충전', '주입법: 주입압·공기빼기 확인', '직접법: 틈 발생 → 소규모만'] },
      { t: 'Slab-벽·기둥 접합',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="14" width="20" height="126" class="conc"/><text x="56" y="30" class="s2">Slurry Wall</text>' +
          '<rect x="50" y="70" width="150" height="14" class="conc"/>' +
          '<rect x="44" y="72" width="12" height="10" class="bx3"/><text x="70" y="106" class="s2 r">Coupler·Dowel</text>' +
          '<rect x="200" y="14" width="14" height="126" class="bx2"/><text x="220" y="62" class="s2">기둥</text>' +
          '<text x="220" y="100" class="s2 bl">Shear</text><text x="220" y="116" class="s2 bl">Connector</text>' +
          '</svg>',
        pts: ['Slab-벽: Dowel·Coupler 정밀 매립', '기둥: Shear Connector·Band Plate'] }
    ] },
    { h: '작업환경 (환기·조명) 관리', subs: [
      { t: '환기·유해가스',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="10" y="30" width="110" height="8" class="conc"/><rect x="160" y="30" width="130" height="8" class="conc"/>' +
          '<text x="140" y="20" text-anchor="middle" class="s2">1F 개구부</text>' +
          '<rect x="130" y="40" width="20" height="16" class="bx3"/><text x="160" y="56" class="s2">송풍기</text>' +
          '<line x1="140" y1="56" x2="140" y2="120" class="ln"/><line x1="140" y1="120" x2="240" y2="120" class="ar"/>' +
          '<text x="190" y="110" class="s2">Duct</text><text x="20" y="100" class="s2 r">O2 18%↑</text>' +
          '</svg>',
        pts: ['1F 개구부 + 강제 송·배기 Duct', '작업 전 O2 18%↑·CO·H2S 측정', '상시 가스경보기'] },
      { t: '조명·소음',
        box: [ { h: '조명', k: ['굴착층 75 lx↑', '방수형·비상조명'] }, { h: '소음·진동', k: ['저소음 장비', '작업시간 관리'] } ],
        to: '폐쇄공간 반향·조도 부족 대비' }
    ] },
    { h: '계측·정밀도 관리', subs: [
      { t: '선기둥 정밀도',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="76" x2="160" y2="76" class="ln2 dash"/><line x1="90" y1="10" x2="90" y2="140" class="ln2 dash"/>' +
          '<rect x="82" y="68" width="16" height="16" class="bx2"/><rect x="88" y="72" width="16" height="16" class="rd dash"/>' +
          '<text x="110" y="104" class="s2 r">위치 5mm 이내</text>' +
          '<line x1="220" y1="14" x2="220" y2="140" class="ln2 dash"/><line x1="220" y1="14" x2="232" y2="140" class="rd"/>' +
          '<text x="236" y="76" class="s2 r">1/300↓</text>' +
          '</svg>',
        pts: ['수직도 1/300↓ (설계 허용치 우선)', '위치 5mm 이내 → 볼트 체결 불량 방지'] },
      { t: '변위·Reshoring',
        box: [ { h: '흙막이 변위', k: ['1/200 이하', 'Smart 자동 계측'] }, { h: 'Reshoring', k: ['2~3개층 유지', '해체 시기 관리'] }, { h: '지하수', k: ['Joint 누수 점검', 'Well Point·집수정'] } ],
        to: '인접건물 변위 실시간 관제' }
    ] }
  ],
  end: '선기둥 정밀도·역타 Joint 일체성으로 구조 품질, 환기·조명·유해가스로 폐쇄공간 안전 확보 — Smart 계측으로 Risk 관리'
},
12: {
  ov: ['① 도심지 굴착 시 지하수위 변화는 인접 구조물·지반 침하로 직결', '② 차수 우선·필요한 만큼만 배수, 계측으로 주변 영향 확인 — 흙막이 계획과 연계'],
  tree: { h: '지하수 문제점', cols: [
      { h: '굴착 내부', k: ['Boiling·Heaving', 'Quick Sand', '바닥 융기'] },
      { h: '흙막이 벽체', k: ['이음부 누수', 'Piping', '배면 공동'] },
      { h: '굴착 외부', k: ['수위 저하·압밀', '인접건물 침하', '매설관 손상'] }],
    to: '차수 → 배수 → 복수·계측 순 관리' },
  blocks: [
    { h: '차수 공법', subs: [
      { t: 'CIP + 차수 Grouting',
        fig: '<svg viewBox="0 0 300 150">' +
          '<circle cx="60" cy="80" r="18" class="conc"/><circle cx="96" cy="80" r="18" class="conc"/><circle cx="132" cy="80" r="18" class="conc"/><circle cx="168" cy="80" r="18" class="conc"/>' +
          '<ellipse cx="78" cy="54" rx="12" ry="10" class="bx3"/><ellipse cx="114" cy="54" rx="12" ry="10" class="bx3"/><ellipse cx="150" cy="54" rx="12" ry="10" class="bx3"/>' +
          '<text x="196" y="50" class="s2 r">JSP·SGR</text><text x="196" y="86" class="s2">CIP</text>' +
          '<text x="20" y="26" class="s2">배면 (지하수)</text><text x="20" y="128" class="s2">굴착측</text>' +
          '</svg>',
        pts: ['CIP 이음부 배면 JSP·SGR 차수', '불투수층까지 근입 → Piping 차단'] },
      { t: '지반별 차수재 선정',
        box: [ { h: '점토', k: ['JSP'] }, { h: '실트', k: ['SGR'] }, { h: '모래·자갈', k: ['LW'] } ],
        to: '투수계수·주입압 구분 → 차수재 선정' }
    ] },
    { h: '배수·복수 공법', subs: [
      { t: 'Well Point (강제)',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="40" x2="290" y2="40" class="ln"/><rect x="40" y="22" width="220" height="8" class="bx2"/>' +
          '<line x1="70" y1="30" x2="70" y2="120" class="ln"/><line x1="230" y1="30" x2="230" y2="120" class="ln"/>' +
          '<path d="M10,64 Q70,70 110,100 Q150,110 190,100 Q230,70 290,64" class="bl dash"/>' +
          '<text x="150" y="130" text-anchor="middle" class="s2 bl">▽ 저하 수위</text>' +
          '<text x="20" y="16" class="s2">Header Pipe</text><text x="200" y="16" class="s2 r">진공 Pump</text>' +
          '</svg>',
        pts: ['진공으로 수위 저하 · 실트질 모래', '1단 저하 한계 → 다단 배치'] },
      { t: 'Deep Well (중력)',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="30" x2="290" y2="30" class="ln"/>' +
          '<rect x="142" y="20" width="16" height="120" class="bx"/><rect x="144" y="110" width="12" height="16" class="bx3"/>' +
          '<path d="M10,56 Q100,60 142,110 M158,110 Q200,60 290,56" class="bl dash"/>' +
          '<text x="166" y="134" class="s2">Pump</text><text x="20" y="50" class="s2 bl">▽ 원수위</text>' +
          '<text x="200" y="100" class="s2 r">대수층 10m↑</text>' +
          '</svg>',
        pts: ['대수층 10m↑ 대심도 적용', '필터재 관리 · 세립분 유출 방지'] },
      { t: '복수 공법',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="30" x2="290" y2="30" class="ln"/><rect x="100" y="30" width="100" height="70" class="ln"/>' +
          '<text x="150" y="70" text-anchor="middle" class="s2">굴착부</text>' +
          '<line x1="230" y1="20" x2="230" y2="130" class="bl"/><line x1="230" y1="54" x2="270" y2="54" class="ar"/>' +
          '<text x="296" y="146" text-anchor="end" class="s2 bl">Recharge Well</text>' +
          '<rect x="20" y="10" width="50" height="20" class="bx"/><text x="20" y="54" class="s2">인접건물</text>' +
          '<text x="20" y="120" class="s2 r">주변 수위 유지</text>' +
          '</svg>',
        pts: ['배수한 물 외부 재주입', '주변 수위 유지 → 침하 방지'] }
    ] },
    { h: '관리절차와 계측', subs: [
      { t: '계측 관리',
        box: [ { h: '지하수위계', k: ['수위 저하량', '과잉간극수압'] }, { h: '침하·경사', k: ['지표침하계', '건물경사계 1/300~1/1000'] }, { h: '유량계', k: ['배수량 급증', '누수 징후'] } ],
        to: '집수정 토사 유출 매일 확인' },
      { t: '시공 단계 관리',
        steps: ['전: 주상도·투수계수·피압수', '중: 집수정 탁도·토사 확인', '후: 영구배수 막힘·부력 검토'] }
    ] }
  ],
  end: '차수 → 배수 → 계측 순 관리 — 배수보다 차수 우선, 집수정 토사 유출 매일 확인, IoT 실시간 계측으로 주변 침하 예방'
},
13: {
  ov: ['① 흙막이벽은 토압·수압을 지보공으로 지지하는 가설구조물 — 하자 시 붕괴·주변 침하', '② 강성·차수·근입장 확보, 단계 굴착 즉시 지보와 계측관리로 하자 사전 차단'],
  tree: { h: '하자 부위', cols: [
      { h: '상부(배면)', k: ['과재하·침하', '도로 함몰', '매설관 파손'] },
      { h: '벽체·지보', k: ['배부름·변위', '버팀대 좌굴', '이음부 누수'] },
      { h: '하부(저면)', k: ['Boiling', 'Heaving', '근입장 부족'] }],
    to: '흙·물·막이 결함 → 시공 전·중·후 방지대책' },
  blocks: [
    { h: '방지대책 (시공 전)', subs: [
      { t: '벽체 강성 선정',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="270" y1="30" x2="30" y2="30" class="ar"/><text x="270" y="20" text-anchor="end" class="s2 r">강성 큼</text>' +
          '<rect x="30" y="56" width="70" height="40" class="bx"/><text x="65" y="81" text-anchor="middle" class="s2">SCW</text>' +
          '<rect x="115" y="56" width="70" height="40" class="bx2"/><text x="150" y="81" text-anchor="middle" class="s2">CIP</text>' +
          '<rect x="200" y="56" width="80" height="40" class="bx3"/><text x="240" y="81" text-anchor="middle" class="s2">Slurry Wall</text>' +
          '<text x="150" y="124" text-anchor="middle" class="s2">지반·지하수위·피압수 고려</text>' +
          '</svg>',
        pts: ['주상도·지하수위·피압수 확인', '강성: Slurry Wall > CIP > SCW'] },
      { t: 'Boiling·Heaving 검토',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="140" y="14" width="8" height="126" class="conc"/>' +
          '<line x1="10" y1="30" x2="140" y2="30" class="ln"/><line x1="148" y1="96" x2="290" y2="96" class="ln"/>' +
          '<line x1="154" y1="96" x2="154" y2="140" class="rd"/><text x="160" y="134" class="s2 r">근입장</text>' +
          '<line x1="220" y1="130" x2="220" y2="102" class="ar"/><line x1="260" y1="130" x2="260" y2="102" class="ar"/>' +
          '<text x="196" y="86" class="s2">굴착저면 융기</text>' +
          '<text x="20" y="60" class="s2">Boiling (사질토)</text><text x="20" y="80" class="s2">Heaving (점성토)</text>' +
          '</svg>',
        pts: ['Boiling·Heaving 검토 → 근입깊이 결정', '저면 지반개량'] }
    ] },
    { h: '방지대책 (시공 중)', subs: [
      { t: '차수 보강',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="140" y="14" width="10" height="126" class="conc"/><rect x="146" y="60" width="4" height="16" class="rf"/>' +
          '<ellipse cx="116" cy="68" rx="18" ry="22" class="bx3"/><text x="20" y="40" class="s2 r">JSP·SGR</text>' +
          '<line x1="150" y1="68" x2="210" y2="96" class="bl"/><text x="214" y="104" class="s2 bl">유도배수</text>' +
          '<text x="160" y="40" class="s2">이음부 누수</text><text x="20" y="120" class="s2">배면 Grouting</text>' +
          '</svg>',
        pts: ['이음부 JSP·SGR 주입', '누수부 유도배수 + 배면 Grouting'] },
      { t: '지보공 관리',
        steps: ['단계 굴착', '즉시 버팀대 설치', '띠장 Stiffener 보강', 'Jack 선행하중 도입'] },
      { t: '배면 관리',
        box: [ { h: '과재하', k: ['중량물 적치 금지', '장비 우회'] }, { h: '우수', k: ['천막 보양', '배수로 설치'] } ],
        to: '배면 토압 증가·침하 방지' }
    ] },
    { h: '시공 후 관리·관리기준', subs: [
      { t: '계측 관리기준',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="126" x2="290" y2="126" class="ar"/><line x1="30" y1="126" x2="30" y2="14" class="ar"/>' +
          '<text x="38" y="20" class="s2">변위</text><text x="290" y="144" text-anchor="end" class="s2">굴착 단계</text>' +
          '<line x1="30" y1="44" x2="280" y2="44" class="rd dash"/><text x="280" y="36" text-anchor="end" class="s2 r">관리기준 1/200</text>' +
          '<path d="M30,124 Q120,110 180,80 Q230,66 270,62" class="bl"/><text x="120" y="96" class="s2 bl">실측</text>' +
          '</svg>',
        pts: ['벽체 변형 1/200↓', '지반 침하경사 1/200~1/500', '구조물 경사 1/300~1/1,000'] },
      { t: '해체·복구',
        steps: ['계측 지속', '되메우기 다짐', '해체 순서 준수'] }
    ] }
  ],
  end: '흙·물·막이 결함을 강성 벽체·근입장, 차수 보강, 단계 굴착 즉시 지보, 계측관리로 붕괴 이전에 차단'
},
15: {
  ov: ['① 흙막이 계측은 벽체·지보공·지반·인접건물의 변위·응력·수위를 측정하는 정보화 시공', '② 관리기준과 비교, 이상 징후 시 단계별 대책 시행 → 붕괴 예측·민원 대비'],
  tree: { h: '계측 대상', cols: [
      { h: '주변', k: ['건물 경사계', '균열측정기', '진동·소음계'] },
      { h: '흙막이', k: ['하중계', '변형률계', '지중경사계'] },
      { h: '지반', k: ['지하수위계', '간극수압계', '지표침하계'] }],
    to: '설계 가정 vs 실제 거동 비교 → 설계 보완' },
  blocks: [
    { h: '계측 항목·위치', subs: [
      { t: '배치 단면',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="40" x2="190" y2="40" class="ln"/><rect x="190" y="40" width="8" height="104" class="conc"/>' +
          '<line x1="198" y1="70" x2="290" y2="70" class="ln2"/><rect x="226" y="64" width="12" height="12" class="bx3"/><text x="244" y="94" class="s2 r">하중계</text>' +
          '<line x1="170" y1="40" x2="170" y2="140" class="ln2 dash"/><text x="164" y="120" text-anchor="end" class="s2">지중경사계</text>' +
          '<text x="114" y="64" class="s2">0.5~1.0m</text>' +
          '<circle cx="60" cy="40" r="4" class="rf"/><circle cx="110" cy="40" r="4" class="rf"/><text x="20" y="28" class="s2 r">지표침하계 1~2H</text>' +
          '</svg>',
        pts: ['지중경사계: 배면 0.5~1.0m', '지표침하계: 굴착깊이 1~2H 범위', '하중계: 대표·최대하중 버팀대'] },
      { t: '응력·수위 계측',
        box: [ { h: '하중계', k: ['Strut·Anchor 축력'] }, { h: '변형률계', k: ['띠장·버팀대 응력'] }, { h: '수위계', k: ['배면 수위', '굴착저면 하부'] } ],
        to: '인접건물 모서리·기존 균열 → 경사계·균열계' }
    ] },
    { h: '관리기준·측정빈도', subs: [
      { t: '절대치·예측 관리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="126" x2="290" y2="126" class="ar"/><line x1="30" y1="126" x2="30" y2="14" class="ar"/>' +
          '<text x="38" y="20" class="s2">변위</text><text x="290" y="144" text-anchor="end" class="s2">굴착 단계</text>' +
          '<line x1="30" y1="40" x2="280" y2="40" class="rd dash"/><text x="280" y="32" text-anchor="end" class="s2 r">관리기준치</text>' +
          '<path d="M30,124 Q100,112 160,90" class="bl"/><path d="M160,90 Q210,72 270,60" class="bl dash"/>' +
          '<text x="100" y="98" class="s2 bl">실측</text><text x="230" y="84" class="s2">예측</text>' +
          '</svg>',
        pts: ['절대치: 실측 vs 관리기준치', '예측: 이전 단계 실측 → 다음 단계 예측'] },
      { t: '관리기준',
        box: [ { h: '벽체 변형', k: ['1/200 이하'] }, { h: '지반 침하경사', k: ['1/200~1/500'] }, { h: '구조물 경사', k: ['1/300~1/1,000'] } ],
        to: '설계 허용값 이하로 관리' },
      { t: '측정빈도',
        steps: ['수위계: 설치 후 1회/일 (1주간)', '하중계: 설치 후 3회/일 (2일간)', '공사 중: 2회/주 (변위계 2~3회/주)'] }
    ] },
    { h: '유의사항', subs: [
      { t: '초기치·보호관리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="10" y="70" width="280" height="74" class="soil"/>' +
          '<line x1="120" y1="60" x2="120" y2="140" class="ln"/><line x1="140" y1="60" x2="140" y2="140" class="ln"/>' +
          '<rect x="108" y="46" width="44" height="18" class="bx3"/><text x="160" y="40" class="s2">Cover·잠금장치</text>' +
          '<text x="130" y="60" text-anchor="middle" class="s2 r">No.1</text>' +
          '<text x="20" y="40" class="s2">번호 표기</text>' +
          '<text x="160" y="110" class="s2">굴착 전 초기치</text>' +
          '</svg>',
        pts: ['굴착 전 설치·안정화 후 초기치', 'Cover·잠금장치·눈에 띄는 색상'] },
      { t: '단계별 대응',
        steps: ['주의 1단계: 대체공법 검토', '주의 2단계: 배면 Grouting·띠장 보강', '위험단계: 공사 중지'] }
    ] }
  ],
  end: '위치별 적정 계측기 배치와 즉시 Graph화·예측 관리, Smart 계측·IoT 실시간 대응으로 흙막이 중대재해 예방'
},
16: {
  ov: ['① 계측기 배치는 한정된 계측기로 위험부위를 집중 감시하도록 현장 특성 반영·우선순위 결정', '② 배치 → 측정 → 분석 → 대응 관리체계로 흙막이 붕괴·주변 침하 예방'],
  tree: { h: '관리 단계', cols: [
      { h: '배치', k: ['우각부·장변 중앙', '인접건물·도로', '최대하중 Strut'] },
      { h: '측정·분석', k: ['초기치·빈도', 'Graph·예측관리', 'IoT 자동 계측'] },
      { h: '대응', k: ['주의 Ⅰ·Ⅱ 보강', '위험 공사 중지', '자동 경보 전파'] }],
    to: '적은 수량으로 위험부위 집중 감시' },
  blocks: [
    { h: '계측기 배치 원칙', subs: [
      { t: '평면 배치',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="70" y="40" width="160" height="80" class="ln"/><text x="150" y="86" text-anchor="middle" class="s2">굴착부</text>' +
          '<circle cx="70" cy="40" r="6" class="rf"/><circle cx="230" cy="120" r="6" class="rf"/><text x="20" y="30" class="s2 r">우각부</text>' +
          '<circle cx="150" cy="40" r="6" class="bf"/><text x="150" y="30" text-anchor="middle" class="s2 bl">장변 중앙</text>' +
          '<rect x="246" y="50" width="44" height="60" class="bx"/><text x="268" y="128" text-anchor="middle" class="s2">인접건물</text>' +
          '<line x1="10" y1="138" x2="220" y2="138" class="ln2 dash"/><text x="20" y="130" class="s2">도로</text>' +
          '</svg>',
        pts: ['우각부: 응력 집중 대표 단면', '장변 중앙: 수평변위 최대', '인접건물·도로 측 우선'] },
      { t: '위험 구간 우선',
        box: [ { h: '최대하중', k: ['토압 최대 단면', 'Strut·Anchor'] }, { h: '지반', k: ['지층 변화 구간', '지하수위 높은 구간', '굴착 깊은 구간'] } ],
        to: '현장 조사 → 위험부위 선정 → 우선순위 결정' }
    ] },
    { h: '계측기별 설치 위치', subs: [
      { t: '인접건물 계측',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="20" width="120" height="110" class="bx"/><line x1="10" y1="130" x2="290" y2="130" class="ln"/>' +
          '<rect x="164" y="110" width="12" height="12" class="bx3"/><text x="186" y="120" class="s2 r">건물경사계</text>' +
          '<path d="M100,40 L110,60 L104,80" class="rd"/><rect x="112" y="54" width="20" height="8" class="bx2"/>' +
          '<text x="112" y="48" class="s2">균열측정기</text><text x="186" y="104" class="s2">기초 모서리</text>' +
          '</svg>',
        pts: ['경사계: 기초 모서리·하중 집중부', '균열측정기: 균열 (가능) 부위'] },
      { t: '흙막이·지반 계측',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="30" x2="150" y2="30" class="ln"/><rect x="150" y="30" width="8" height="114" class="conc"/>' +
          '<line x1="158" y1="100" x2="290" y2="100" class="ln"/>' +
          '<line x1="130" y1="30" x2="130" y2="140" class="ln2 dash"/><text x="130" y="22" text-anchor="middle" class="s2">지중경사계</text>' +
          '<line x1="80" y1="30" x2="80" y2="140" class="bl"/><text x="74" y="130" text-anchor="end" class="s2 bl">수위계</text>' +
          '<line x1="158" y1="56" x2="290" y2="56" class="ln2"/><rect x="210" y="50" width="12" height="12" class="bx3"/><text x="200" y="44" class="s2 r">하중계·변형률계</text>' +
          '<text x="180" y="122" class="s2">굴착저면 하부</text>' +
          '</svg>',
        pts: ['지중경사계: 장변 중앙·우각부 단면', '수위계: 굴착저면 하부까지', '하중계: Strut·E/A·Wale'] }
    ] },
    { h: '관리방안 및 초과 시 대응', subs: [
      { t: '계측 관리 흐름',
        steps: ['계획: 수량·일정 (감리 협의)', '측정: 설치 직후 집중 → 2~3회/주', '분석: 절대치·예측 관리', '보호: Cover·잠금·번호'] },
      { t: '관리기준 초과 대응',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="130" x2="290" y2="130" class="ar"/><line x1="30" y1="130" x2="30" y2="10" class="ar"/>' +
          '<text x="38" y="16" class="s2">계측치</text><text x="290" y="146" text-anchor="end" class="s2">시간</text>' +
          '<line x1="30" y1="96" x2="280" y2="96" class="ln2 dash"/><text x="280" y="90" text-anchor="end" class="s2">주의 Ⅰ</text>' +
          '<line x1="30" y1="66" x2="280" y2="66" class="bl dash"/><text x="280" y="60" text-anchor="end" class="s2 bl">주의 Ⅱ</text>' +
          '<line x1="30" y1="36" x2="280" y2="36" class="rd"/><text x="280" y="30" text-anchor="end" class="s2 r">위험</text>' +
          '<path d="M30,126 Q120,120 170,90 Q200,60 220,40" class="ln"/>' +
          '</svg>',
        pts: ['주의 Ⅰ: 대체공법 검토', '주의 Ⅱ: 배면 Grouting·띠장 보강', '위험: 공사 중지·원인 검토 후 재개'] },
      { t: 'Smart 계측',
        steps: ['스마트 센서 (무선 통신)', 'AI 분석 (실시간 모니터링)', '자동 경보·대응'] }
    ] }
  ],
  end: '우각부·장변 중앙·인접건물·도로 측 우선 배치와 스마트 센서 → AI 분석 → 자동 경보 체계로 계측관리 고도화'
},
17: {
  ov: ['① 기성콘크리트 말뚝(PHC)은 시공 중 파손·지지력 부족·정밀도 오차·이음 불량·소음진동 발생', '② 지지력은 시간경과로 증가(Set-up)·감소(Relaxation) → 시항타·재항타·재하시험 확인'],
  tree: { h: '문제 영역', cols: [
      { h: '품질', k: ['두부·중간·선단 파손', '수직도·위치오차', '이음 불량'] },
      { h: '지지력', k: ['관입 불량·조기정지', 'Relaxation', '부마찰력'] },
      { h: '환경·주변', k: ['소음·진동 민원', '말뚝 솟음', '인접 구조물'] }],
    to: '시항타 기준 설정 → 시공 중·후 지지력 확인' },
  blocks: [
    { h: '문제점 유형과 원인', subs: [
      { t: '지지력 시간경과 효과',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="126" x2="290" y2="126" class="ar"/><line x1="30" y1="126" x2="30" y2="14" class="ar"/>' +
          '<text x="38" y="20" class="s2">지지력</text><text x="290" y="144" text-anchor="end" class="s2">경과시간</text>' +
          '<line x1="30" y1="76" x2="80" y2="76" class="ln"/>' +
          '<path d="M80,76 Q140,40 270,34" class="bl"/><text x="200" y="28" class="s2 bl">Set-up (점성토)</text>' +
          '<path d="M80,76 Q140,104 270,108" class="rd"/><text x="150" y="122" class="s2 r">Relaxation (사질토)</text>' +
          '</svg>',
        pts: ['Set-up: 과잉간극수압 소산 (점성토)', 'Relaxation: 조밀 모래 이완 (사질토)', '재항타로 효과 확인'] },
      { t: '파손·정밀도·이음',
        box: [ { h: '말뚝 파손', k: ['과잉 항타·편타', 'Cushion 부족'] }, { h: '수직도·위치', k: ['세우기 불량', '장애물·경사지반'] }, { h: '이음 불량', k: ['용접 불량', '축선 불일치'] } ],
        to: '내력 저하·편심하중 → 기초 보강 필요' }
    ] },
    { h: '대응방안 (시공 전·중·후)', subs: [
      { t: '시항타 (시공 전)',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="40" x2="170" y2="40" class="ln"/><path d="M10,110 Q90,96 170,114" class="ln2 dash"/>' +
          '<rect x="40" y="20" width="12" height="96" class="bx2"/><rect x="84" y="20" width="12" height="100" class="bx2"/><rect x="128" y="20" width="12" height="98" class="bx2"/>' +
          '<text x="20" y="138" class="s2">지지층</text>' +
          '<text x="186" y="50" class="s2 r">1,500m² 2본</text><text x="186" y="74" class="s2 r">3,000m² 3본</text>' +
          '<text x="186" y="110" class="s2">연속 항타</text>' +
          '</svg>',
        pts: ['실제와 같은 조건 · 중단 없이 연속', 'Hammer·낙하고·최종관입량 기준 설정'] },
      { t: '정밀도 관리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="70" y1="14" x2="70" y2="140" class="ln2 dash"/><rect x="70" y="14" width="16" height="126" class="bx2" transform="rotate(2 70 140)"/>' +
          '<text x="100" y="60" class="s2 r">경사 1/50 이내</text>' +
          '<circle cx="220" cy="90" r="18" class="ln2 dash"/><circle cx="230" cy="96" r="18" class="rd"/>' +
          '<text x="170" y="140" class="s2">위치 D/4·100mm</text>' +
          '</svg>',
        pts: ['경사 1/50 이내', '위치: D/4와 100mm 중 작은 값', '경타 1회 후 Hammer·두부 수직 확인'] },
      { t: '이음·항타 관리',
        box: [ { h: '이음', k: ['용접 이음 검사', '축선 일치'] }, { h: '항타', k: ['Cushion 교체', 'Rebound·PDA 기록'] } ],
        to: 'Cushion 두께 1/2↑ 압축 시 교체' },
      { t: '시공 후 지지력 확인',
        steps: ['재항타 (시간경과 효과)', '동재하·정재하시험', '부족 시 보강 말뚝', '두부정리: 커팅기·소형 장비'] }
    ] }
  ],
  end: '파손·지지력·정밀도·환경 문제를 시항타 기준값, 재항타·재하시험, PDA 자동 관입 기록으로 객관적 관리'
},
18: {
  ov: ['① 말뚝 파손은 타격 시 압축파·인장파 응력이 허용치 초과 시 발생 — 하자 대부분이 두부파손', '② 장비·말뚝·지반 원인을 사전 파악하고 시공 전·중·후 관리로 방지'],
  tree: { h: '파손 원인', cols: [
      { h: '장비', k: ['Hammer 용량 과다', '과잉 항타', 'Cushion 부족'] },
      { h: '말뚝', k: ['편타·수직도 불량', '이음 축선 불일치', '운반 손상'] },
      { h: '지반', k: ['전석층·장애물', '경사 지지층', '단단한 중간층'] }],
    to: '응력 > 허용치 → 두부·중간·선단 파손' },
  blocks: [
    { h: '파손 형태', subs: [
      { t: '부위별 파손',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="10" y="30" width="280" height="114" class="soil"/>' +
          '<rect x="80" y="10" width="20" height="124" class="bx2"/>' +
          '<path d="M82,14 L90,26 L96,14" class="rd"/><text x="110" y="22" class="s2 r">두부 압괴·종균열</text>' +
          '<line x1="80" y1="76" x2="100" y2="80" class="rd"/><text x="110" y="82" class="s2">중간부 횡균열 (인장파)</text>' +
          '<circle cx="108" cy="134" r="8" class="bx3"/><text x="124" y="132" class="s2">선단 파손 (전석층)</text>' +
          '</svg>',
        pts: ['두부: 과잉 항타·Cushion 부족·편타', '중간부: 인장파·이음부 휨', '선단: 전석층·경사 지반'] }
    ] },
    { h: '방지대책', subs: [
      { t: '지반조사·공법 선정',
        steps: ['토질 주상도: N값·지층 확인', '매입공법 (Pre-boring·SIP) 우선', '장애물 사전 제거'] },
      { t: '시항타 기준 준수',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="20" width="130" height="30" class="bx"/><circle cx="50" cy="35" r="6" class="ln"/><circle cx="85" cy="35" r="6" class="ln"/><circle cx="120" cy="35" r="6" class="ln"/>' +
          '<text x="20" y="72" class="s2">기초판 면적별</text>' +
          '<text x="166" y="36" class="s2 r">1,500m² → 2본</text><text x="166" y="60" class="s2 r">3,000m² → 3본</text>' +
          '<text x="20" y="110" class="s2">실제 조건 · 연속 항타</text><text x="20" y="134" class="s2 bl">→ 최종관입량 기준</text>' +
          '</svg>',
        pts: ['설계와 동일 조건 · 중단 없이 연속', 'Hammer·낙하고·최종관입량 기준'] },
      { t: '수직도 관리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="80" y1="14" x2="80" y2="140" class="ln2 dash"/><line x1="80" y1="14" x2="96" y2="140" class="rd"/>' +
          '<rect x="66" y="14" width="28" height="16" class="bx3"/><text x="100" y="26" class="s2">Hammer</text>' +
          '<text x="104" y="90" class="s2 r">경사 1/50 이내</text>' +
          '<rect x="200" y="50" width="30" height="20" class="bx2"/><text x="206" y="94" class="s2">Tilt 센서</text>' +
          '<text x="206" y="114" class="s2 bl">실시간 계측</text>' +
          '</svg>',
        pts: ['경사 1/50 이내', '경타 1회 후 Hammer·두부 수직 확인', 'Tilt 센서 실시간 계측'] },
      { t: 'Cushion·두부 보호',
        fig: '<svg viewBox="0 0 300 150">' +
          '<path d="M90,30 L90,60 L170,60 L170,30" class="ln"/><rect x="96" y="44" width="68" height="6" class="bx3"/><rect x="96" y="52" width="68" height="6" class="bx3"/>' +
          '<rect x="104" y="60" width="52" height="84" class="bx2"/>' +
          '<text x="180" y="40" class="s2">Pile Cap (강재)</text><text x="180" y="62" class="s2 r">합판 Cushion</text>' +
          '<text x="180" y="110" class="s2">말뚝</text>' +
          '</svg>',
        pts: ['Pile Cap(강재) + 합판 Cushion', '본래 두께 1/2↑ 압축 시 교체'] }
    ] },
    { h: '타격·품질관리 및 파손 시 조치', subs: [
      { t: '타격에너지 관리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="14" width="40" height="26" class="bx3"/><text x="110" y="32" class="s2">Hammer W</text>' +
          '<line x1="40" y1="40" x2="40" y2="90" class="ln2"/><text x="34" y="70" text-anchor="end" class="s2">H</text>' +
          '<rect x="70" y="90" width="20" height="54" class="bx2"/>' +
          '<text x="140" y="80" class="s2 r">F = W·H 과대</text><text x="140" y="104" class="s2 r">→ 두부 압축 파괴</text>' +
          '</svg>',
        pts: ['적정 Hammer 용량·낙하고 관리', '총 타격횟수 관리 · PDAM 자동 기록'] },
      { t: '파손 시 조치',
        box: [ { h: '두부 균열', k: ['커팅 후 두부 보강'] }, { h: '중간·선단', k: ['PIT 건전도 확인', '보강 말뚝 추가'] }, { h: '깊은 두부 파손', k: ['내림기초', '기초 두께 증가'] } ],
        to: '반입 균열 검사·소형 장비로 두부 보호' }
    ] }
  ],
  end: '장비·말뚝·지반 원인을 시항타로 걸러내고 수직도·Cushion·타격에너지 기준 관리와 PDA 자동 기록으로 파손 방지'
},
19: {
  ov: ['① 현장말뚝은 천공 후 철근망 삽입·트레미 수중 타설 → 보이지 않는 공 안에서 하자 발생', '② 공벽보호·Slime 제거·타설관리와 건전도 시험(CSL)으로 품질 확보'],
  tree: { h: '하자 유형 (공정별)', cols: [
      { h: '천공', k: ['공벽붕괴', '수직도 불량', '선단지반 교란'] },
      { h: '철근망', k: ['철근망 부상', '피복 부족', '변형·처짐'] },
      { h: '콘크리트 타설', k: ['Slime 혼입', '재료분리·단면결손', '두부 Laitance'] }],
    to: '공벽·Slime·트레미 관리 + 건전도 시험' },
  blocks: [
    { h: '방지대책 (시공 전·중)', subs: [
      { t: '공벽 보호',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="10" y="30" width="100" height="114" class="soil"/><rect x="170" y="30" width="100" height="114" class="soil"/>' +
          '<rect x="104" y="14" width="6" height="50" class="conc"/><rect x="170" y="14" width="6" height="50" class="conc"/>' +
          '<text x="20" y="22" class="s2">Casing</text>' +
          '<line x1="110" y1="40" x2="170" y2="40" class="rd"/><text x="186" y="22" class="s2 r">공내수위</text>' +
          '<line x1="10" y1="70" x2="110" y2="70" class="bl dash"/><text x="20" y="90" class="s2 bl">▽ 지하수위</text>' +
          '<text x="140" y="110" text-anchor="middle" class="s2">안정액</text>' +
          '</svg>',
        pts: ['공내수위 > 지하수위 유지 (RCD)', 'Casing · 안정액 비중·점성 관리'] },
      { t: 'Slime 제거',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="10" y="20" width="90" height="124" class="soil"/><rect x="180" y="20" width="90" height="124" class="soil"/>' +
          '<line x1="140" y1="10" x2="140" y2="118" class="ln"/><line x1="140" y1="10" x2="200" y2="10" class="ar"/>' +
          '<rect x="100" y="124" width="80" height="20" class="bx3"/><text x="140" y="138" text-anchor="middle" class="s2 r">Slime</text>' +
          '<text x="20" y="14" class="s2">Air Lift</text>' +
          '<text x="190" y="80" class="s2">2차 처리</text>' +
          '</svg>',
        pts: ['1차 Desanding', '2차 Air Lift·Suction Pump', '타설 직전 Slime 확인'] },
      { t: '철근망·트레미 타설',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="10" width="110" height="134" class="ln"/>' +
          '<line x1="74" y1="16" x2="74" y2="140" class="ln2 dash"/><line x1="156" y1="16" x2="156" y2="140" class="ln2 dash"/>' +
          '<rect x="60" y="80" width="110" height="64" class="conc"/>' +
          '<line x1="115" y1="4" x2="115" y2="124" class="ln"/><line x1="124" y1="80" x2="124" y2="124" class="rd"/>' +
          '<text x="180" y="108" class="s2 r">2m 이상 묻힘</text><text x="180" y="30" class="s2">트레미관</text>' +
          '<text x="180" y="60" class="s2">철근망·Spacer</text>' +
          '</svg>',
        pts: ['트레미 콘크리트 속 2m↑ 묻힘', 'Spacer 피복 · 철근망 고정', '연속 타설 · 급인발 금지'] },
      { t: '수직도·시험 시공',
        box: [ { h: '시험 시공', k: ['천공 속도', '안정액·Slime 기준'] }, { h: '수직도', k: ['Koden Test', '공벽 형상 확인'] } ],
        to: '여유 타설 후 두부 Laitance 제거' }
    ] },
    { h: '건전도 판정 (CSL)', subs: [
      { t: 'CSL 시험',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="80" y="10" width="120" height="134" class="conc"/>' +
          '<line x1="100" y1="4" x2="100" y2="140" class="ln"/><line x1="180" y1="4" x2="180" y2="140" class="ln"/>' +
          '<line x1="104" y1="60" x2="176" y2="60" class="ar"/><text x="20" y="64" class="s2">발신</text><text x="220" y="64" class="s2">수신</text>' +
          '<ellipse cx="140" cy="104" rx="16" ry="8" class="bx3"/><text x="220" y="110" class="s2 r">결함부</text>' +
          '<text x="20" y="20" class="s2">검측관</text>' +
          '</svg>',
        pts: ['시험 시기: 타설 후 7~30일', '두부정리 전 실시'] },
      { t: '판정 등급',
        box: [ { h: 'A·B', k: ['A: 속도 10% 이내 감소', 'B: 10~20% 감소'] }, { h: 'C·D', k: ['C: 20% 이상 감소', 'D: 신호 미감지'] } ],
        to: '불량 시 Core 검사 → Grouting 보수' },
      { t: '불량 시 조치',
        steps: ['결함 위치까지 Boring', 'Core 검사·강도시험', 'Grouting 보수', '지지력 재확인·보수 기록'] }
    ] }
  ],
  end: '천공·철근망·타설 단계별 공내수위·안정액·Slime 2차 처리·트레미 묻힘 깊이 관리와 CSL 건전도 시험으로 품질 확인'
},
20: {
  ov: ['① 부력은 지하수 속 구조물이 밀어낸 물의 무게만큼 받는 상향력 (B = γw·V)', '② 부력 > 자중 시 부상·균열·누수 → 저항·상쇄·감소 대책 병행'],
  tree: { h: '부상방지 원리', cols: [
      { h: '대응(저항)', k: ['Rock Anchor', '자중 증대', 'Bracket'] },
      { h: '상쇄', k: ['마찰말뚝', 'Micro Pile', '지하수 유입'] },
      { h: '감소(배수)', k: ['Dewatering', '영구배수', '맹암거'] }],
    to: 'Fs = (W + R) / B ≥ 1.2 확보' },
  blocks: [
    { h: '저항 (대응) 공법', subs: [
      { t: 'Rock Anchor',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="20" width="200" height="16" class="conc"/><text x="226" y="32" class="s2">기초 Slab</text>' +
          '<rect x="20" y="90" width="260" height="54" class="soil"/><text x="200" y="136" class="s2">암반 정착</text>' +
          '<line x1="120" y1="20" x2="120" y2="128" class="rd"/><ellipse cx="120" cy="112" rx="14" ry="22" class="bx3"/>' +
          '<text x="130" y="64" class="s2 r">Rock Anchor</text>' +
          '<line x1="50" y1="80" x2="50" y2="40" class="ar"/><text x="58" y="66" class="s2 bl">부력</text>' +
          '</svg>',
        pts: ['암반 정착 → 인장력으로 저항', '부력-자중 차이 클 때 적용', 'Anchor 두부 방수 취약부 관리'] },
      { t: '자중 증대',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="80" y="20" width="120" height="100" class="ln"/>' +
          '<rect x="60" y="120" width="160" height="20" class="conc"/><text x="226" y="136" class="s2 r">두께↑·확장</text>' +
          '<rect x="80" y="96" width="120" height="24" class="bx3"/><text x="140" y="112" text-anchor="middle" class="s2">자갈·모래 채움</text>' +
          '<line x1="70" y1="40" x2="70" y2="114" class="ar"/><text x="20" y="34" class="s2">흙 하중</text>' +
          '<text x="140" y="60" text-anchor="middle" class="s2">지하구조물</text>' +
          '</svg>',
        pts: ['기초판·벽체 두께 증가', 'Slab 사이 자갈·모래 채움', '기초판 외부 확장 → 흙 하중 이용'] },
      { t: 'Bracket·인접건물 긴결',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="10" y="30" width="150" height="114" class="soil"/>' +
          '<rect x="160" y="20" width="12" height="124" class="conc"/><text x="180" y="30" class="s2">지하외벽</text>' +
          '<path d="M160,110 L120,110 L160,90 Z" class="conc"/><text x="70" y="128" class="s2 r">Bracket</text>' +
          '<line x1="140" y1="50" x2="140" y2="86" class="ar"/><text x="20" y="50" class="s2">상부 흙 하중</text>' +
          '<line x1="230" y1="140" x2="230" y2="80" class="ar"/><text x="238" y="110" class="s2 bl">부력</text>' +
          '</svg>',
        pts: ['지하외벽 Bracket 설치', '상부 흙 하중으로 부력 저항'] }
    ] },
    { h: '상쇄·감소 공법', subs: [
      { t: '마찰말뚝·지하수 유입',
        box: [ { h: '마찰말뚝·Micro Pile', k: ['주면 마찰력', '인발 저항'] }, { h: '지하수 유입', k: ['시공 중 부상 위험 시', '구조물 내 물 유입 (비상)'] } ],
        to: '부력 상쇄 → 부상 방지' },
      { t: '영구배수 (Dewatering)',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="40" width="260" height="16" class="conc"/><text x="150" y="30" text-anchor="middle" class="s2">기초 Slab</text>' +
          '<rect x="20" y="56" width="230" height="20" class="bx3"/><text x="30" y="98" class="s2 r">배수층 300mm↑</text>' +
          '<line x1="30" y1="66" x2="240" y2="72" class="bl dash"/><text x="140" y="120" class="s2 bl">유공관 구배 1/100↑</text>' +
          '<rect x="250" y="56" width="30" height="50" class="bx2"/><text x="240" y="136" class="s2">집수정</text>' +
          '</svg>',
        pts: ['배수판·유공관·집수정 → 수위 저하', '예비 펌프·정기 점검 (막힘·고장)'] }
    ] },
    { h: '검토기준·유의사항', subs: [
      { t: '부상 안전율 검토',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="40" x2="290" y2="40" class="bl dash"/><text x="20" y="32" class="s2 bl">▽ 지하수위</text>' +
          '<rect x="100" y="60" width="100" height="70" class="bx"/>' +
          '<line x1="150" y1="70" x2="150" y2="104" class="ar"/><text x="150" y="122" text-anchor="middle" class="s2">W (자중)</text>' +
          '<line x1="150" y1="148" x2="150" y2="134" class="ar"/><text x="214" y="146" class="s2 bl">B = γw·V</text>' +
          '<text x="214" y="80" class="s2 r">R (저항력)</text>' +
          '</svg>',
        pts: ['Fs = (W + R) / B ≥ 1.2', '1.2~1.3 (적용 설계기준 확인)'] },
      { t: '시공 중 관리',
        steps: ['자중 부족 단계 파악', 'Dewatering 중단 금지', '지하수위 계측·예비 펌프'] }
    ] }
  ],
  end: '시공 중·준공 후 단계별 부력 Risk 관리 — 저항·감소 공법 병행, Anchor 두부 방수 집중 관리, 철저한 지하수 조사 전제'
}
});
