// 빠른 답안 (답안지 그대로 보고 쓰기) — 서술 21~40 · 형식: data/SCHEMA_WR.md
window.WR = window.WR || { s: {} };
Object.assign(window.WR.s, {
21: {
  ov: ['① 부동침하는 기초가 지반·구조물·주변환경 차이로 불균등하게 침하하는 현상', '② 균열·기울어짐 하자 예방 위해 조사→경질지반 지지→허용침하량·계측 관리'],
  tree: { h: '발생 원인', cols: [
      { h: '지반', k: ['연약·경사지반', '이질지반', '연약층 두께차'] },
      { h: '구조물', k: ['이질기초', '하중 편재(증축)', 'E.J 미설치'] },
      { h: '주변환경', k: ['인접 터파기', '지하수위 변동', '지하매설물'] }],
    to: '지반·구조물·주변환경 원인 차단 + 계측 관리' },
  blocks: [
    { h: '방지대책 (설계 단계)', subs: [
      { t: '지반조사·허용침하량',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="20" x2="285" y2="20" class="ar"/><line x1="40" y1="20" x2="40" y2="140" class="ar"/>' +
          '<path d="M40,20 L48,50 Q90,110 170,118 L280,126" class="rd"/>' +
          '<text x="284" y="14" text-anchor="end" class="s2">시간</text><text x="46" y="146" class="s2">침하량</text>' +
          '<text x="56" y="44" class="s2">즉시침하</text><text x="100" y="72" class="s2">1차 압밀</text>' +
          '<text x="180" y="108" class="s2 r">2차 압밀(Creep)</text>' +
          '</svg>',
        pts: ['시추·N치·지하수위 확인', '침하량 산정 → 기초형식 결정'] },
      { t: 'E.J·구조물 경량화',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="30" width="90" height="90" class="bx"/><rect x="140" y="80" width="110" height="40" class="bx"/>' +
          '<rect x="36" y="120" width="218" height="8" class="conc"/>' +
          '<line x1="135" y1="28" x2="135" y2="76" class="ld"/>' +
          '<text x="135" y="22" text-anchor="middle" class="s2 r">E.J</text>' +
          '<text x="85" y="80" text-anchor="middle" class="s2">고층부</text><text x="195" y="104" text-anchor="middle" class="s2">저층부</text>' +
          '<text x="150" y="144" text-anchor="middle" class="s2 bl">기초 강성↑</text>' +
          '</svg>',
        pts: ['장스팬·고저차 부위 E.J 분리', '이질기초 혼용 금지'] }
    ] },
    { h: '방지대책 (시공 단계)', subs: [
      { t: '경질지반 지지',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="90" y="15" width="120" height="25" class="bx"/><line x1="10" y1="40" x2="290" y2="40" class="ln"/>' +
          '<line x1="10" y1="100" x2="290" y2="100" class="ln2 dash"/>' +
          '<line x1="110" y1="40" x2="110" y2="115" class="ln2"/><line x1="190" y1="40" x2="190" y2="115" class="ln2"/>' +
          '<text x="150" y="33" text-anchor="middle" class="s2">구조물</text>' +
          '<text x="240" y="75" class="s2">연약층</text><text x="236" y="125" class="s2">경질지반</text>' +
          '<text x="150" y="138" text-anchor="middle" class="s2 r">Pile 선단 지지</text>' +
          '</svg>',
        pts: ['Pile 선단 경질지반 근입', '평판재하: 극한/3·항복/2 중 작은 값'] },
      { t: '연약지반 개량',
        box: [ { h: '사질토', k: ['JSP·LW·CGS', '차수·강도 증대'] }, { h: '점성토', k: ['배수·탈수', '치환'] } ],
        to: '지반 강성 균일화로 부등침하 억제' }
    ] },
    { h: '사후 관리', subs: [
      { t: '실시간 계측',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="60" x2="290" y2="60" class="ln"/><rect x="30" y="15" width="80" height="45" class="bx"/>' +
          '<rect x="100" y="20" width="8" height="10" class="bx3"/><text x="118" y="28" class="s2">건물경사계</text>' +
          '<text x="118" y="50" class="s2">균열계</text>' +
          '<rect x="196" y="54" width="8" height="6" class="bx3"/><text x="200" y="80" text-anchor="middle" class="s2">지표침하계</text>' +
          '<line x1="260" y1="60" x2="260" y2="140" class="ln2 dash"/><text x="254" y="130" text-anchor="end" class="s2 bl">지하수위계</text>' +
          '</svg>',
        pts: ['지표침하계·경사계·균열계', '관리기준 초과 → 공사중지·보강'] },
      { t: '침하 보강', steps: ['침하 확인(계측·조사)', 'Underpinning·Micro Pile', '약액주입 → 재계측'] }
    ] }
  ],
  end: '부동침하는 지반조사·허용침하량 검토, 경질지반 지지와 실시간 계측으로 균열·기울기 하자를 예방'
},
22: {
  ov: ['① 인접 굴착·침하·증축 시 기존 건물 기초를 보강하거나 지지층으로 하중을 전이하는 공법', '② 가받이→본받이 단계 시공, 구간 분할과 실시간 계측으로 침하 최소화'],
  tree: { h: '적용 대상', cols: [
      { h: '인접 굴착', k: ['배면 지반 이완', '지하수 저하'] },
      { h: '부동침하', k: ['침하 진행 억제', '기울기 복원'] },
      { h: '증축·용도변경', k: ['지지력 부족', '기존 기초 보완'] }],
    to: '가받이로 임시 지지 → 본받이로 지지층 하중 전이' },
  blocks: [
    { h: '공법 종류', subs: [
      { t: '바로받이·보받이',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="60" width="60" height="14" class="bx2"/>' +
          '<line x1="55" y1="74" x2="55" y2="140" class="ln2"/><line x1="85" y1="74" x2="85" y2="140" class="ln2"/>' +
          '<text x="70" y="20" text-anchor="middle" class="s2 r">바로받이</text>' +
          '<text x="104" y="72" class="s2">기존 기초</text><text x="92" y="110" class="s2">신설 말뚝</text>' +
          '<rect x="170" y="60" width="110" height="10" class="conc"/>' +
          '<line x1="180" y1="70" x2="180" y2="140" class="ln2"/><line x1="270" y1="70" x2="270" y2="140" class="ln2"/>' +
          '<text x="225" y="20" text-anchor="middle" class="s2 r">보받이</text><text x="225" y="52" text-anchor="middle" class="s2">신설 보</text>' +
          '</svg>',
        pts: ['바로받이: 기초 직하부 신설 말뚝', '보받이: 신설 보로 하중 전달'] },
      { t: 'Micro Pile·약액주입',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="50" x2="290" y2="50" class="ln"/><rect x="40" y="15" width="90" height="35" class="bx"/>' +
          '<rect x="36" y="50" width="98" height="10" class="bx2"/>' +
          '<line x1="50" y1="60" x2="40" y2="130" class="ln2"/><line x1="120" y1="60" x2="130" y2="130" class="ln2"/>' +
          '<line x1="10" y1="120" x2="290" y2="120" class="ln2 dash"/>' +
          '<ellipse cx="258" cy="88" rx="26" ry="14" class="ln2 dash"/>' +
          '<text x="150" y="80" class="s2 r">Micro Pile</text><text x="150" y="100" class="s2">Ø150~300</text>' +
          '<text x="250" y="62" text-anchor="middle" class="s2 bl">약액주입</text>' +
          '<text x="290" y="140" text-anchor="end" class="s2">경질 지지층</text>' +
          '</svg>',
        pts: ['협소·저공고 무진동 시공', '약액주입: 지반 강도 증대·차수'] }
    ] },
    { h: '시공 Process', subs: [
      { t: '가받이→본받이 하중 전이', steps: ['사전조사·계측기 초기치', '가받이(임시 지지)', '본받이(영구 보강)', 'Jack 선하중 → 고정'] },
      { t: 'Jack 선하중 도입',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="90" y="30" width="120" height="20" class="bx2"/><text x="150" y="45" text-anchor="middle" class="s2">기존 기초</text>' +
          '<rect x="140" y="50" width="20" height="22" class="bx3"/><text x="166" y="66" class="s2 r">Jack</text>' +
          '<rect x="120" y="72" width="60" height="12" class="conc"/>' +
          '<line x1="130" y1="84" x2="130" y2="140" class="ln2"/><line x1="170" y1="84" x2="170" y2="140" class="ln2"/>' +
          '<text x="180" y="120" class="s2">Micro Pile</text>' +
          '<line x1="60" y1="110" x2="60" y2="60" class="ar"/><text x="20" y="135" class="s2 r">선하중 도입</text>' +
          '</svg>',
        pts: ['침하 없이 하중 전이', '쐐기·Grout로 고정'] }
    ] },
    { h: '시공 시 유의사항', subs: [
      { t: '구간 분할·교대 시공',
        fig: '<svg viewBox="0 0 300 150">' +
          '<text x="150" y="40" text-anchor="middle" class="s2">기존 기초 하부</text>' +
          '<rect x="30" y="60" width="60" height="30" class="bx3"/><rect x="90" y="60" width="60" height="30" class="bx"/>' +
          '<rect x="150" y="60" width="60" height="30" class="bx3"/><rect x="210" y="60" width="60" height="30" class="bx"/>' +
          '<text x="60" y="80" text-anchor="middle" class="s2 r">1차</text><text x="120" y="80" text-anchor="middle" class="s2 bl">2차</text>' +
          '<text x="180" y="80" text-anchor="middle" class="s2 r">1차</text><text x="240" y="80" text-anchor="middle" class="s2 bl">2차</text>' +
          '<text x="150" y="125" text-anchor="middle" class="s2">지지력 동시 상실 금지</text>' +
          '</svg>',
        pts: ['한 번에 지지력 상실 금지', '굴착 노출시간 최소화'] },
      { t: '계측 관리',
        box: [ { h: '시공 전', k: ['균열·기울기 기록', '계측 초기치 확보'] }, { h: '시공 중·후', k: ['경사계·균열계', '초과 시 공사중지'] } ],
        to: '계측으로 하중 전이 중 침하 확인' }
    ] }
  ],
  end: '언더피닝은 사전조사·구조검토로 공법을 선정하고 가받이→본받이 단계 시공과 실시간 계측으로 침하 최소화'
},
23: {
  ov: ['① 초고층 거푸집은 층당 Cycle·양중부하·고소 안전을 좌우하는 핵심 가설공사', '② 부위별 특성과 공·품·원·안·환을 종합 검토하여 System 거푸집 선정'],
  tree: { h: '부위별 공법', cols: [
      { h: '지하·저층부', k: ['합벽 Tie-less', '기초 보온 거푸집', '재래식·Al Form'] },
      { h: '코어', k: ['ACS 선행 상승', 'T/C 무사용', 'Slip Form'] },
      { h: '외벽·슬래브', k: ['RCS·갱폼', 'Deck Plate', 'Table Form'] }],
    to: '코어 선행 ACS + 슬래브 Deck로 층당 Cycle 단축' },
  blocks: [
    { h: '공법 선정 시 고려사항', subs: [
      { t: '부위별 System',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="110" x2="290" y2="110" class="ln"/>' +
          '<rect x="80" y="40" width="120" height="70" class="bx"/><rect x="120" y="10" width="40" height="100" class="bx3"/>' +
          '<rect x="80" y="110" width="120" height="30" class="bx2"/>' +
          '<text x="166" y="22" class="s2 r">코어 ACS</text><text x="206" y="70" class="s2">RCS·갱폼</text>' +
          '<text x="74" y="60" text-anchor="end" class="s2 bl">Deck</text><text x="204" y="132" class="s2">합벽 Tie-less</text>' +
          '</svg>',
        pts: ['코어 ACS 선행 → 외벽 RCS 추종', '슬래브 Deck·Table로 동바리 최소'] },
      { t: '양중부하·간섭',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="60" y1="140" x2="60" y2="15" class="ln"/><line x1="60" y1="20" x2="250" y2="20" class="ln"/>' +
          '<line x1="200" y1="20" x2="200" y2="50" class="ln2"/>' +
          '<rect x="140" y="60" width="60" height="80" class="bx3"/><line x1="180" y1="60" x2="240" y2="45" class="ln2"/>' +
          '<text x="68" y="40" class="s2">T/C</text><text x="246" y="50" class="s2">CPB</text>' +
          '<text x="206" y="100" class="s2 r">ACS 자동상승</text>' +
          '<text x="290" y="140" text-anchor="end" class="s2 bl">양중부하↓</text>' +
          '</svg>',
        pts: ['ACS로 T/C 양중부하 절감', 'CPB·Lift Car 간섭 사전 검토'] },
      { t: '사전 도면 검토',
        box: [ { h: '도면', k: ['건축·구조·설비 Cross-Check', '층고·평면 변화 구간'] }, { h: '매립물', k: ['개구부·Recess', 'Sleeve·매립 Anchor'] } ],
        to: '설계 변경 최소화로 System 조기 확정' }
    ] },
    { h: '선정 판단 기준 (공·품·원·안·환)', subs: [
      { t: '공정: S-Curve 검토',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="130" x2="285" y2="130" class="ar"/><line x1="40" y1="130" x2="40" y2="12" class="ar"/>' +
          '<path d="M40,130 C120,128 150,30 280,22" class="rd"/>' +
          '<text x="46" y="22" class="s2">공정률</text><text x="284" y="146" text-anchor="end" class="s2">기간</text>' +
          '<text x="110" y="120" class="s2 r">초기 설치 지연</text><text x="100" y="40" class="s2 bl">기준층 Cycle</text>' +
          '</svg>',
        pts: ['초기 설치·해체 구간 공기 반영', '기준층 진입 전 System 확정'] },
      { t: '안전·품질',
        box: [ { h: '안전', k: ['작업발판 일체형', '강풍 시 상승 중지'] }, { h: '품질', k: ['수직도·Level', 'Mock-up 검증'] } ],
        to: 'Anchor부 강도 10MPa 이상 확인 후 상승' },
      { t: '원가·환경: 전용 계획',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="130" x2="285" y2="130" class="ar"/><line x1="40" y1="130" x2="40" y2="12" class="ar"/>' +
          '<line x1="40" y1="70" x2="280" y2="70" class="ln2 dash"/><path d="M45,25 Q90,110 280,120" class="rd"/>' +
          '<text x="46" y="16" class="s2">단위원가</text><text x="284" y="146" text-anchor="end" class="s2">전용횟수</text>' +
          '<text x="284" y="62" text-anchor="end" class="s2">재래식</text><text x="100" y="40" class="s2 r">System</text>' +
          '</svg>',
        pts: ['전용횟수·초기 투자비 비교', 'Al·Steel 전용 → 폐합판 최소화'] }
    ] }
  ],
  end: '초고층 거푸집은 부위별 특성에 맞게 공·품·원·안·환을 검토하고 코어 ACS·슬래브 Deck로 Cycle 단축'
},
24: {
  ov: ['① 거푸집·동바리에 작용하는 연직·수평하중과 측압을 산정하여 구조 안전성 검토', '② 하중→응력→단면·배치간격 순서로 검토하고 조립도대로 현장 구현이 핵심'],
  tree: { h: '설계하중', cols: [
      { h: '연직하중', k: ['고정 24kN/㎥', '작업 2.5kN/㎡', '합계 5.0kN/㎡↑'] },
      { h: '수평하중', k: ['고정하중 2%', '1.5kN/m 중 큰 값', '벽 0.5kN/㎡'] },
      { h: '측압·특수', k: ['p = W·H', '풍하중', '편심·충격하중'] }],
    to: '하중계산 → 응력계산 → 단면·배치간격 결정' },
  blocks: [
    { h: '구조검토 방법 (Process)', subs: [
      { t: '하중 계산',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="50" y1="8" x2="50" y2="36" class="ar"/><line x1="90" y1="8" x2="90" y2="36" class="ar"/><line x1="130" y1="8" x2="130" y2="36" class="ar"/>' +
          '<text x="150" y="28" class="s2 r">연직 5.0kN/㎡ 이상</text>' +
          '<rect x="30" y="40" width="240" height="14" class="conc"/>' +
          '<line x1="60" y1="54" x2="60" y2="135" class="ln2"/><line x1="140" y1="54" x2="140" y2="135" class="ln2"/><line x1="220" y1="54" x2="220" y2="135" class="ln2"/>' +
          '<line x1="10" y1="135" x2="290" y2="135" class="ln"/>' +
          '<line x1="20" y1="80" x2="55" y2="80" class="ar"/><text x="66" y="95" class="s2 bl">수평 2%</text>' +
          '<text x="226" y="100" class="s2">동바리</text>' +
          '</svg>',
        pts: ['고정: 콘크리트 24kN/㎥ + 거푸집 0.4kN/㎡', '수평: 2% 또는 1.5kN/m 중 큰 값'] },
      { t: '응력 계산',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="50" y1="12" x2="50" y2="34" class="ar"/><line x1="90" y1="12" x2="90" y2="34" class="ar"/><line x1="130" y1="12" x2="130" y2="34" class="ar"/>' +
          '<line x1="170" y1="12" x2="170" y2="34" class="ar"/><line x1="210" y1="12" x2="210" y2="34" class="ar"/>' +
          '<text x="228" y="26" class="s2">하중 w</text>' +
          '<line x1="30" y1="40" x2="270" y2="40" class="ln"/><path d="M30,40 L22,54 L38,54 Z" class="ln2"/><path d="M270,40 L262,54 L278,54 Z" class="ln2"/>' +
          '<path d="M30,40 Q150,64 270,40" class="bl dash"/><text x="230" y="66" class="s2 bl">처짐 δ</text>' +
          '<path d="M30,72 Q150,152 270,72" class="rd"/><text x="150" y="100" text-anchor="middle" class="s2 r">휨모멘트 M</text>' +
          '<text x="30" y="140" class="s2">장선·멍에</text>' +
          '</svg>',
        pts: ['휨모멘트·전단·처짐 검토', '널 → 장선 → 멍에 → 동바리'] },
      { t: '단면·배치간격 결정',
        box: [ { h: '단면', k: ['장선·멍에 규격', '재사용재 강도 저하'] }, { h: '간격', k: ['동바리·폼타이', '조립도 반영'] } ],
        to: '응력에 안전한 단면·간격 → 조립도 작성' }
    ] },
    { h: '동바리 안정성·확인', subs: [
      { t: '좌굴·수평연결재',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="12" width="260" height="10" class="conc"/>' +
          '<line x1="50" y1="22" x2="50" y2="140" class="ln2"/><line x1="120" y1="22" x2="120" y2="140" class="ln2"/>' +
          '<line x1="190" y1="22" x2="190" y2="140" class="ln2"/><line x1="260" y1="22" x2="260" y2="140" class="ln2"/>' +
          '<line x1="50" y1="60" x2="260" y2="60" class="bl"/><line x1="50" y1="100" x2="260" y2="100" class="bl"/>' +
          '<line x1="120" y1="140" x2="190" y2="60" class="rd"/><line x1="10" y1="140" x2="290" y2="140" class="ln"/>' +
          '<text x="56" y="36" class="s2">높이</text><text x="56" y="52" class="s2">3.5m 초과</text><text x="196" y="56" class="s2 bl">수평연결재</text>' +
          '<text x="56" y="84" class="s2">2m 이내</text><text x="196" y="116" class="s2 r">가새</text><text x="196" y="132" class="s2 r">40~60°</text>' +
          '</svg>',
        pts: ['3.5m 초과 → 2m 이내 2방향 연결', '4m 초과 → System 동바리'] },
      { t: '측압 검토',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="60" y1="15" x2="60" y2="135" class="ln"/><path d="M60,15 L200,135 L60,135" class="rd"/>' +
          '<text x="90" y="30" class="s2">타설높이 H</text><text x="150" y="60" class="s2 r">측압 p = W·H</text>' +
          '<text x="290" y="146" text-anchor="end" class="s2 bl">폼타이 간격 결정</text>' +
          '</svg>',
        pts: ['측압 p = W·H (상한)', '폼타이·멍에 간격에 반영'] },
      { t: '관계전문가 확인', steps: ['구조검토서 작성', '높이 5m 이상 → 관계전문가 확인', '조립도와 실제 설치 일치 점검', '타설 중 감시자 배치'] }
    ] }
  ],
  end: '거푸집 안전성은 하중→응력→단면·배치간격 순으로 검토하고 조립도·설치기준으로 현장에 그대로 구현'
},
25: {
  ov: ['① 측압은 굳지 않은 콘크리트의 수평압력으로 타설높이에 비례(p = W·H)하여 증가', '② 타설속도·슬럼프·기온 등 영향요소 관리로 거푸집 배부름·붕괴 방지'],
  tree: { h: '측압 大 요인', cols: [
      { h: '재료·배합', k: ['슬럼프 大', '부배합·단위중량 大', '응결 지연'] },
      { h: '시공', k: ['타설속도 大', '타설높이 大', '다짐 과다'] },
      { h: '환경·거푸집', k: ['기온 低·습도 高', '수밀성 大', '철근량 少'] }],
    to: '측압 산정 → 타설속도·높이 관리로 설계 측압 이내' },
  blocks: [
    { h: '측압 원리', subs: [
      { t: 'Concrete Head',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="20" x2="285" y2="20" class="ar"/><line x1="40" y1="20" x2="40" y2="140" class="ar"/>' +
          '<path d="M40,20 L180,90 L120,140" class="rd"/><line x1="40" y1="90" x2="180" y2="90" class="ln2 dash"/>' +
          '<text x="284" y="14" text-anchor="end" class="s2">측압 p</text><text x="46" y="146" class="s2">깊이</text>' +
          '<text x="100" y="70" text-anchor="end" class="s2 r">p = W·H</text>' +
          '<text x="190" y="74" class="s2 r">최대 측압</text><text x="190" y="96" class="s2 bl">Concrete Head</text>' +
          '</svg>',
        pts: ['응결로 측압 증가 정지 높이 = Head', '속도·슬럼프↑, 기온↓ → Head↑'] },
      { t: '분할타설 효과',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="60" y1="20" x2="60" y2="140" class="ln"/><path d="M60,20 L120,140 L60,140" class="rd"/>' +
          '<text x="70" y="14" text-anchor="middle" class="s2">1회 타설</text>' +
          '<line x1="190" y1="20" x2="190" y2="140" class="ln"/><path d="M190,20 L220,80 L190,80" class="bl"/><path d="M190,80 L220,140 L190,140" class="bl"/>' +
          '<text x="205" y="14" text-anchor="middle" class="s2">분할 타설</text>' +
          '<text x="228" y="58" class="s2 bl">2차</text><text x="228" y="118" class="s2 bl">1차</text>' +
          '</svg>',
        pts: ['1회 높이 300~600mm 분할', '하부 응결로 측압 분산'] }
    ] },
    { h: '영향요소 및 관리', subs: [
      { t: '배합·응결 요인',
        box: [ { h: '배합', k: ['슬럼프 大', '부배합·단위중량 大'] }, { h: '응결', k: ['지연제·저온', '고유동 → 액압'] } ],
        to: '유동성 클수록 액압(p = W·H)에 근접' },
      { t: '타설속도 관리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="130" x2="285" y2="130" class="ar"/><line x1="40" y1="130" x2="40" y2="12" class="ar"/>' +
          '<path d="M40,110 Q150,40 280,30" class="rd"/><path d="M40,118 Q150,80 280,70" class="bl"/>' +
          '<text x="46" y="22" class="s2">측압</text><text x="284" y="146" text-anchor="end" class="s2">타설속도 R</text>' +
          '<text x="200" y="22" class="s2 r">기온 低</text><text x="200" y="100" class="s2 bl">기온 高</text>' +
          '</svg>',
        pts: ['구조검토 측압 이내 속도 유지', '몰림타설 금지'] },
      { t: '다짐·거푸집 관리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="90" y1="15" x2="90" y2="140" class="ln"/><line x1="200" y1="15" x2="200" y2="140" class="ln"/>' +
          '<line x1="80" y1="50" x2="210" y2="50" class="bl dash"/><line x1="80" y1="100" x2="210" y2="100" class="bl dash"/>' +
          '<line x1="90" y1="110" x2="200" y2="110" class="ln2 dash"/>' +
          '<line x1="120" y1="10" x2="120" y2="118" class="ln2"/><line x1="170" y1="10" x2="170" y2="118" class="ln2"/>' +
          '<text x="212" y="24" class="s2 r">진동기 0.5m</text><text x="212" y="54" class="s2 bl">폼타이</text>' +
          '<text x="210" y="124" class="s2">하층 0.1m 삽입</text>' +
          '</svg>',
        pts: ['과다 진동·재진동 금지', '폼타이 간격·조임 확인'] }
    ] }
  ],
  end: '측압은 KDS 산정식으로 사전 검토하고 분할타설·타설속도·적정 다짐으로 설계 측압 이내를 유지'
},
26: {
  ov: ['① 갱폼은 Panel·작업발판(Cage)·안전난간을 일체화해 T/C로 인양 전용하는 외벽 대형 거푸집', '② 제작 전 층고·입면·T/C 인양능력·간섭을 검토하고 인양·고정·추락방지 철저'],
  tree: { h: '검토 구분', cols: [
      { h: '제작 시 검토', k: ['Panel 분할·층고', 'T/C Tip Load', '간섭·구조검토'] },
      { h: 'Cage 구성', k: ['안전난간·인양고리', '작업발판·사다리', '낙하물 방지'] },
      { h: '설치 시 유의', k: ['2점 인양·탑승 금지', 'Anchor 체결', '강풍 시 중지'] }],
    to: '제작 전 반영 + 인양·고정·추락방지 기준 준수' },
  blocks: [
    { h: '제작 시 세부 검토사항', subs: [
      { t: '층고·입면 변화',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="60" y1="20" x2="200" y2="20" class="ln"/><line x1="60" y1="50" x2="200" y2="50" class="ln"/>' +
          '<line x1="60" y1="80" x2="200" y2="80" class="ln"/><line x1="60" y1="125" x2="200" y2="125" class="ln"/>' +
          '<line x1="60" y1="20" x2="60" y2="125" class="ln"/><line x1="200" y1="20" x2="200" y2="125" class="ln"/>' +
          '<rect x="44" y="20" width="12" height="60" class="bx3"/>' +
          '<text x="50" y="12" text-anchor="middle" class="s2 r">갱폼</text>' +
          '<text x="210" y="55" class="s2">기준층</text><text x="210" y="106" class="s2 bl">피난층 층고↑</text>' +
          '<text x="130" y="144" text-anchor="middle" class="s2">Panel 조정</text>' +
          '</svg>',
        pts: ['기준층·피난층·Pit층 층고 차 반영', '발코니·실외기 등 입면 변화'] },
      { t: 'T/C 인양능력',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="50" y1="140" x2="50" y2="20" class="ln"/><line x1="50" y1="22" x2="280" y2="22" class="ln"/>' +
          '<line x1="250" y1="22" x2="250" y2="60" class="ln2"/><rect x="236" y="60" width="28" height="50" class="bx3"/>' +
          '<line x1="50" y1="40" x2="248" y2="40" class="ar"/>' +
          '<text x="58" y="136" class="s2">T/C</text><text x="150" y="56" text-anchor="middle" class="s2">작업반경 R</text>' +
          '<text x="280" y="14" text-anchor="end" class="s2 r">Tip Load</text><text x="230" y="130" text-anchor="end" class="s2 bl">Panel 중량</text>' +
          '</svg>',
        pts: ['T/C 위치별 Tip Load 이내 분할', 'T/C 변경 시 재검토'] },
      { t: '간섭 검토',
        box: [ { h: '외부 설비', k: ['Lift Car·외부 Hoist', 'CPB 위치'] }, { h: 'T/C', k: ['T/C Bracket', '인양 동선'] } ],
        to: '제작 전 간섭 회피 → 재제작·공정 지연 방지' }
    ] },
    { h: 'Cage 구성 및 설치 시 유의사항', subs: [
      { t: 'Cage 구성요소',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="150" y="10" width="20" height="130" class="conc"/><rect x="138" y="10" width="10" height="70" class="bx3"/>' +
          '<line x1="110" y1="20" x2="110" y2="140" class="ln2"/>' +
          '<line x1="110" y1="80" x2="148" y2="80" class="ln"/><line x1="110" y1="110" x2="148" y2="110" class="ln"/><line x1="110" y1="140" x2="148" y2="140" class="ln"/>' +
          '<text x="136" y="14" text-anchor="end" class="s2 r">인양고리</text><text x="178" y="40" class="s2">Panel</text>' +
          '<text x="104" y="70" text-anchor="end" class="s2">안전난간 90cm</text><text x="104" y="104" text-anchor="end" class="s2">작업발판 40cm</text>' +
          '<text x="104" y="136" text-anchor="end" class="s2 bl">낙하물 방지망</text>' +
          '</svg>',
        pts: ['난간 90cm↑·발판 폭 40cm↑·틈 3cm↓', '안전사다리·하부 방지망 설치'] },
      { t: '인양·설치 순서', steps: ['안전인증·구조검토서 확인', '2점 이상 인양·탑승 금지', 'Shoe·Anchor 체결 후 Hook 해제', '수직도·Level 조정'] },
      { t: '타설·해체 시 유의',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="160" y="10" width="18" height="130" class="conc"/><rect x="130" y="10" width="8" height="60" class="bx2"/>' +
          '<rect x="140" y="70" width="20" height="12" class="bx3"/><line x1="150" y1="76" x2="172" y2="76" class="rd"/>' +
          '<text x="184" y="80" class="s2 r">매립 Anchor</text><text x="124" y="80" text-anchor="end" class="s2">Shoe</text>' +
          '<text x="184" y="30" class="s2">강도 확인 후 인양</text><text x="20" y="130" class="s2 bl">분할타설·탈형 주의</text>' +
          '</svg>',
        pts: ['측압 고려 분할타설', '탈형 시 콘크리트 손상 방지'] }
    ] }
  ],
  end: '갱폼은 Lead Time을 고려해 층고·T/C·간섭을 제작 전에 반영하고 인양·고정·추락방지 기준을 준수'
},
27: {
  ov: ['① 거푸집 관리 미흡 시 배부름·누출·처짐·치수불량 하자와 동바리 붕괴 발생', '② 안정성 검토부터 존치기간까지 시공 전·중·후 단계별 방지대책 수립'],
  tree: { h: '문제점', cols: [
      { h: '변형', k: ['배부름', '처짐·뒤틀림', '치수·형상 불량'] },
      { h: '누출', k: ['Paste 누출', '곰보·모래줄', 'Cold Joint'] },
      { h: '붕괴·해체', k: ['동바리 좌굴·침하', '조기 해체 균열', '전용성 저하'] }],
    to: '측압·하중 검토 + 수밀·보강·존치 관리' },
  blocks: [
    { h: '방지대책 (시공 전)', subs: [
      { t: '안정성 검토', steps: ['하중계산', '응력계산', '단면·배치간격 결정', '안전인증 제품 사용'] },
      { t: '허용오차 관리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="120" y="10" width="30" height="130" class="bx2"/>' +
          '<line x1="170" y1="10" x2="170" y2="120" class="ln2 dash"/><circle cx="170" cy="126" r="5" class="bf"/>' +
          '<text x="180" y="30" class="s2">먹매김·검측</text><text x="112" y="60" text-anchor="end" class="s2">높이 30m 이하</text>' +
          '<text x="180" y="100" class="s2 r">e ≤ 25mm</text>' +
          '</svg>',
        pts: ['수직 e ≤ 25mm (30m 이하)', '조립도·먹매김·검측'] }
    ] },
    { h: '방지대책 (시공 중)', subs: [
      { t: '수밀성·보강',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="40" width="110" height="12" class="bx"/><rect x="142" y="40" width="110" height="12" class="bx"/>' +
          '<rect x="134" y="34" width="16" height="4" class="bx3"/>' +
          '<line x1="80" y1="52" x2="80" y2="110" class="bl dash"/><line x1="200" y1="52" x2="200" y2="110" class="bl dash"/>' +
          '<rect x="30" y="110" width="222" height="12" class="bx"/>' +
          '<text x="142" y="26" text-anchor="middle" class="s2 r">이음부 Sealing</text><text x="206" y="84" class="s2 bl">폼타이</text>' +
          '<text x="146" y="146" text-anchor="middle" class="s2">Paste 누출 방지</text>' +
          '</svg>',
        pts: ['이음부 Tape·Sealing', '모서리·개구부·계단 보강'] },
      { t: '측압 고려 타설',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="20" width="80" height="120" class="bx"/>' +
          '<line x1="60" y1="110" x2="140" y2="110" class="ln2 dash"/><line x1="60" y1="80" x2="140" y2="80" class="ln2 dash"/><line x1="60" y1="50" x2="140" y2="50" class="ln2 dash"/>' +
          '<text x="100" y="130" text-anchor="middle" class="s2">1차</text><text x="100" y="100" text-anchor="middle" class="s2">2차</text><text x="100" y="70" text-anchor="middle" class="s2">3차</text>' +
          '<text x="150" y="100" class="s2 r">300~600mm</text><text x="150" y="50" class="s2 bl">분할·돌림타설</text>' +
          '</svg>',
        pts: ['수직부재 → 수평부재 순서', '1회 300~600mm 분할·돌림타설'] },
      { t: '타설 중 감시', steps: ['하부층 감시자 배치', '변형·처짐·틈새 감시', '이상 시 즉시 중지·보강'] }
    ] },
    { h: '방지대책 (시공 후)', subs: [
      { t: '존치기간 준수',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="130" x2="285" y2="130" class="ar"/><line x1="40" y1="130" x2="40" y2="12" class="ar"/>' +
          '<path d="M40,130 Q90,30 280,25" class="rd"/>' +
          '<line x1="40" y1="110" x2="280" y2="110" class="ln2 dash"/><line x1="40" y1="60" x2="280" y2="60" class="ln2 dash"/>' +
          '<text x="46" y="22" class="s2">압축강도</text><text x="284" y="146" text-anchor="end" class="s2">재령</text>' +
          '<text x="284" y="104" text-anchor="end" class="s2 bl">측면 5MPa</text><text x="284" y="54" text-anchor="end" class="s2 r">슬래브 2/3 fck</text>' +
          '</svg>',
        pts: ['측면: 압축강도 5MPa 이상', '슬래브 밑면: 2/3 fck·14MPa 이상'] },
      { t: '해체·전용 관리',
        box: [ { h: '해체', k: ['수직 → 수평 순서', '충격 금지'] }, { h: '전용', k: ['박리제·청소·보수', '전용횟수 관리'] } ],
        to: '표면 손상 방지 → 전용성·원가 확보' }
    ] }
  ],
  end: '거푸집 문제점은 시공 전 안정성 검토, 시공 중 측압 고려 타설·감시, 시공 후 존치기간 준수로 방지'
},
28: {
  ov: ['① 거푸집 붕괴는 타설·작업하중을 거푸집·동바리가 지지하지 못해 발생하는 중대재해', '② 구조검토·설치기준·돌림타설·감시·존치기간 등 타설 전·중·후 단계별 관리'],
  tree: { h: '붕괴 원인', cols: [
      { h: '설계·구조', k: ['하중 산정 미비', '부적합 자재', '재사용 강도저하'] },
      { h: '시공', k: ['동바리 간격 과대', '수평연결재 누락', '몰림·편타설'] },
      { h: '관리', k: ['점검 부재', '존치기간 미준수', '감독 소홀'] }],
    to: '하중 → 처짐·배부름 → 좌굴·전도·침하 → 붕괴' },
  blocks: [
    { h: '타설 전 대책', subs: [
      { t: '구조 안전성 검토', steps: ['하중검토(24kN/㎥·0.4·2.5kN/㎡)', '응력산정', '단면크기·간격 결정'] },
      { t: '동바리 설치기준',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="110" y="14" width="170" height="10" class="conc"/>' +
          '<line x1="120" y1="24" x2="120" y2="140" class="ln2"/><line x1="180" y1="24" x2="180" y2="140" class="ln2"/><line x1="240" y1="24" x2="240" y2="140" class="ln2"/>' +
          '<line x1="120" y1="60" x2="240" y2="60" class="bl"/><line x1="120" y1="100" x2="240" y2="100" class="bl"/>' +
          '<line x1="120" y1="140" x2="180" y2="60" class="rd"/><line x1="100" y1="140" x2="290" y2="140" class="ln"/>' +
          '<text x="112" y="40" text-anchor="end" class="s2">H 3.5m 초과</text><text x="112" y="64" text-anchor="end" class="s2 bl">수평연결재</text>' +
          '<text x="112" y="86" text-anchor="end" class="s2">2m 이내</text><text x="112" y="128" text-anchor="end" class="s2 r">가새 40~60°</text>' +
          '</svg>',
        pts: ['3.5m 초과 → 2m마다 수평연결재', '4m 초과 → System 동바리'] },
      { t: 'Deck Plate 설치',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="40" width="40" height="5" class="ln"/><line x1="60" y1="45" x2="60" y2="95" class="ln"/><rect x="40" y="95" width="40" height="5" class="ln"/>' +
          '<rect x="60" y="32" width="220" height="8" class="bx3"/><line x1="66" y1="24" x2="66" y2="40" class="rd"/>' +
          '<line x1="200" y1="40" x2="200" y2="140" class="ln2 dash"/>' +
          '<text x="74" y="20" class="s2 r">End Closer 용접</text><text x="90" y="64" class="s2">걸침 50mm↑</text>' +
          '<text x="194" y="120" text-anchor="end" class="s2 bl">처짐 보강 동바리</text>' +
          '</svg>',
        pts: ['걸침길이 50mm 이상', 'End Closer 용접·Span 큰 경우 보강'] }
    ] },
    { h: '타설 중 대책', subs: [
      { t: '타설 순서·돌림타설',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="20" width="240" height="100" class="bx"/><line x1="150" y1="20" x2="150" y2="120" class="ln2"/><line x1="30" y1="70" x2="270" y2="70" class="ln2"/>' +
          '<text x="90" y="50" text-anchor="middle" class="s2">1구간</text><text x="210" y="50" text-anchor="middle" class="s2">2구간</text>' +
          '<text x="210" y="100" text-anchor="middle" class="s2">3구간</text><text x="90" y="100" text-anchor="middle" class="s2">4구간</text>' +
          '<line x1="125" y1="45" x2="175" y2="45" class="ar"/><line x1="240" y1="55" x2="240" y2="85" class="ar"/><line x1="175" y1="95" x2="125" y2="95" class="ar"/>' +
          '<text x="150" y="142" text-anchor="middle" class="s2 r">집중하중 방지·측압 감소</text>' +
          '</svg>',
        pts: ['수직 → 수평 부재 순서', 'Slab 구간 설정 → 돌림·분할타설'] },
      { t: '감시자 배치', steps: ['하부층 감시자 배치', '변형·처짐·좌굴 상시 감시', '이상 시 즉시 중지·대피'] }
    ] },
    { h: '타설 후 대책', subs: [
      { t: '존치기간·해체',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="130" x2="285" y2="130" class="ar"/><line x1="40" y1="130" x2="40" y2="12" class="ar"/>' +
          '<path d="M40,130 Q90,40 280,28" class="rd"/>' +
          '<line x1="40" y1="70" x2="280" y2="70" class="ln2 dash"/><line x1="102" y1="70" x2="102" y2="130" class="ln2 dash"/>' +
          '<text x="46" y="22" class="s2">강도</text><text x="284" y="146" text-anchor="end" class="s2">재령</text>' +
          '<text x="284" y="62" text-anchor="end" class="s2 r">2/3 fck·14MPa</text><text x="108" y="122" class="s2 bl">해체 가능</text>' +
          '</svg>',
        pts: ['강도시험 확인 후 단계적·대칭 해체', '재설치 시 상·하층 동일 위치'] },
      { t: 'Smart 계측',
        box: [ { h: '변위 센서', k: ['처짐·변형 감시'] }, { h: '하중 센서', k: ['동바리 축력', '경보 → 대피'] } ],
        to: '응력 변화 실시간 관찰로 붕괴 예방' }
    ] }
  ],
  end: '거푸집 붕괴는 설계→조립→타설→해체 전 단계 관리로 예방하고 Smart 계측으로 응력 변화를 실시간 관찰'
},
29: {
  ov: ['① 철근을 Coupler 등 기계장치로 연결하여 1.25fy 이상의 인장력을 전달하는 이음', '② 과밀배근 해소에 유리하나 종류별 특성에 맞는 시공·품질관리시험 중요'],
  tree: { h: '종류', cols: [
      { h: '나사식', k: ['단부 나사 가공', '시공 간단·검사 용이'] },
      { h: '압착·충전식', k: ['강관압착: 유압 Jack', '충전: Grout 충전'] },
      { h: '편체식', k: ['분할 Sleeve Bolt', '단부 가공 불필요'] }],
    to: '인장강도 1.25fy 이상 → 외관·인장시험 확인' },
  blocks: [
    { h: '종류별 장단점', subs: [
      { t: '나사식',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="65" width="120" height="14" class="bx2"/><rect x="160" y="65" width="120" height="14" class="bx2"/>' +
          '<rect x="110" y="55" width="80" height="34" class="bx3"/>' +
          '<line x1="100" y1="58" x2="100" y2="86" class="rd"/><line x1="200" y1="58" x2="200" y2="86" class="rd"/>' +
          '<text x="150" y="46" text-anchor="middle" class="s2 r">Coupler</text><text x="50" y="58" text-anchor="middle" class="s2">철근</text>' +
          '<text x="100" y="112" text-anchor="middle" class="s2 bl">삽입 Marking</text><text x="230" y="112" text-anchor="middle" class="s2">나사 가공</text>' +
          '</svg>',
        pts: ['장점: 시공 간단·육안검사 용이', '단점: 나사 가공·철근 회전 제약'] },
      { t: '강관압착식',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="66" width="126" height="12" class="bx2"/><rect x="154" y="66" width="126" height="12" class="bx2"/>' +
          '<rect x="100" y="58" width="100" height="28" class="bx3"/>' +
          '<line x1="125" y1="22" x2="125" y2="54" class="ar"/><line x1="175" y1="22" x2="175" y2="54" class="ar"/>' +
          '<line x1="125" y1="124" x2="125" y2="92" class="ar"/><line x1="175" y1="124" x2="175" y2="92" class="ar"/>' +
          '<text x="150" y="16" text-anchor="middle" class="s2 r">유압 Jack 압착</text><text x="210" y="54" class="s2">Sleeve</text>' +
          '<text x="50" y="100" text-anchor="middle" class="s2">철근</text>' +
          '</svg>',
        pts: ['장점: 나사 가공 불필요·기상 영향 적음', '단점: 유압장비 중량·과밀부 곤란'] },
      { t: '충전식·편체식',
        box: [ { h: '충전식', k: ['Grout·Mortar 충전', '오차 흡수·PC 접합', '충전 확인 어려움'] }, { h: '편체식', k: ['분할 Sleeve Bolt 체결', '철근 회전 불필요', 'Bolt 토크 관리'] } ],
        to: '현장 조건(PC·과밀·회전 여부)에 맞게 선정' }
    ] },
    { h: '품질관리시험 기준', subs: [
      { t: '성능기준 1.25fy',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="130" x2="285" y2="130" class="ar"/><line x1="40" y1="130" x2="40" y2="8" class="ar"/>' +
          '<line x1="40" y1="62" x2="280" y2="62" class="ln2 dash"/><line x1="40" y1="42" x2="280" y2="42" class="ln2 dash"/>' +
          '<path d="M40,130 L75,62 Q160,20 270,34" class="rd"/>' +
          '<text x="46" y="16" class="s2">응력</text><text x="284" y="146" text-anchor="end" class="s2">변형률</text>' +
          '<text x="284" y="76" text-anchor="end" class="s2">fy</text><text x="46" y="36" class="s2 r">1.25fy 이상</text>' +
          '<text x="284" y="112" text-anchor="end" class="s2 bl">이음부 외 파단</text>' +
          '</svg>',
        pts: ['인장강도 ≥ 1.25fy (KDS 14 20 52)', '이음부 외 파단 확인'] },
      { t: '시공 중 검사', steps: ['외관검사 전수(Marking 노출)', '체결 토크 확인', 'Lot별 인장시험', '불합격 → 추가시험·재시공'] },
      { t: '시공 시 유의',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="10" width="150" height="130" class="bx"/>' +
          '<line x1="45" y1="10" x2="45" y2="140" class="ln2"/><line x1="80" y1="10" x2="80" y2="140" class="ln2"/>' +
          '<line x1="115" y1="10" x2="115" y2="140" class="ln2"/><line x1="150" y1="10" x2="150" y2="140" class="ln2"/>' +
          '<rect x="39" y="40" width="12" height="22" class="bx3"/><rect x="74" y="90" width="12" height="22" class="bx3"/>' +
          '<rect x="109" y="40" width="12" height="22" class="bx3"/><rect x="144" y="90" width="12" height="22" class="bx3"/>' +
          '<text x="180" y="40" class="s2 r">이음 위치 엇갈림</text><text x="176" y="80" class="s2">피복: Coupler 외면</text>' +
          '<text x="180" y="120" class="s2 bl">순간격 확보</text>' +
          '</svg>',
        pts: ['피복두께는 Coupler 외면 기준', '직각 절단·나사부 보호캡'] }
    ] }
  ],
  end: '기계식 이음은 현장 조건에 맞는 종류를 선정하고 1.25fy 성능을 외관검사·인장시험으로 확인'
},
30: {
  ov: ['① 초고층 타설은 장거리·고압 압송과 고소작업이 복합되어 막힘·품질 변동 위험이 큼', '② 배합·Mock-up·타설계획 사전 관리, 압송부하 산정으로 펌프·배관·CPB 선정'],
  tree: { h: '관리 구분', cols: [
      { h: '타설 전 관리', k: ['배합·Mock-up', '타설계획·구획', '구조·동바리'] },
      { h: '압송장비 선정', k: ['압송부하 산정', '펌프 능력 1.25배', '배관 125A·고정'] },
      { h: '비상·운용', k: ['Shut-off·예비 배관', '선송 Mortar', '압력 모니터링'] }],
    to: '부하 산정 → 장비 선정 → 비상 대응으로 연속타설' },
  blocks: [
    { h: '타설 전 관리사항', subs: [
      { t: '배합·Mock-up Test',
        box: [ { h: '배합', k: ['고강도·고유동', 'Slump Flow·온도·응결'] }, { h: 'Mock-up', k: ['실제 높이·배관 압송', '압력·품질 변화 확인'] } ],
        to: '장비·압송성 사전 검증' },
      { t: '구조·동바리 검토',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="70" y1="20" x2="190" y2="20" class="ln"/><line x1="70" y1="55" x2="190" y2="55" class="ln"/>' +
          '<line x1="70" y1="90" x2="190" y2="90" class="ln"/><line x1="70" y1="125" x2="190" y2="125" class="ln"/>' +
          '<line x1="100" y1="20" x2="100" y2="125" class="ln2 dash"/><line x1="160" y1="20" x2="160" y2="125" class="ln2 dash"/>' +
          '<rect x="200" y="5" width="30" height="135" class="bx3"/>' +
          '<text x="64" y="24" text-anchor="end" class="s2 r">타설층</text><text x="236" y="20" class="s2">코어 ACS</text>' +
          '<text x="130" y="144" text-anchor="middle" class="s2 bl">하부 3개층 동바리</text>' +
          '</svg>',
        pts: ['반복 타설하중 검토', '하부 3개층 동바리 존치'] },
      { t: '수송·타설 계획', steps: ['레미콘 Batch 위치·운반시간', '25℃↑ 1.5h / 미만 2h 이내', '수직 → 수평 타설 순서'] }
    ] },
    { h: '압송장비 선정방안', subs: [
      { t: '압송부하 산정',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="130" x2="285" y2="130" class="ar"/><line x1="40" y1="130" x2="40" y2="12" class="ar"/>' +
          '<path d="M40,40 L280,130" class="rd"/><path d="M40,80 L280,130" class="bl"/>' +
          '<text x="46" y="22" class="s2">관내 압력</text><text x="284" y="146" text-anchor="end" class="s2">배관 길이</text>' +
          '<text x="140" y="60" class="s2 r">고강도·고유동</text><text x="60" y="116" class="s2 bl">일반 콘크리트</text>' +
          '</svg>',
        pts: ['압력손실 × 수평환산길이 + 위치압', '수직 1m ≒ 수평 4m (100A)'] },
      { t: '펌프·배관 선정',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="20" width="120" height="34" class="bx"/><rect x="170" y="20" width="100" height="34" class="bx3"/>' +
          '<rect x="20" y="64" width="120" height="34" class="bx"/><rect x="170" y="64" width="100" height="34" class="bx3"/>' +
          '<line x1="140" y1="37" x2="170" y2="37" class="ar"/><line x1="140" y1="81" x2="170" y2="81" class="ar"/>' +
          '<text x="80" y="42" text-anchor="middle" class="s2">Gmax 20·25mm</text><text x="220" y="42" text-anchor="middle" class="s2 b">100A 이상</text>' +
          '<text x="80" y="86" text-anchor="middle" class="s2">Gmax 40mm</text><text x="220" y="86" text-anchor="middle" class="s2 b">125A 이상</text>' +
          '<text x="150" y="130" text-anchor="middle" class="s2 r">펌프 능력 ≥ 부하 × 1.25</text>' +
          '</svg>',
        pts: ['펌프 능력 ≥ 압송부하 × 1.25', '고압관·고압 Coupling·Packing'] },
      { t: '배관 고정·CPB',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="100" y1="30" x2="260" y2="30" class="ln"/><line x1="100" y1="60" x2="260" y2="60" class="ln"/>' +
          '<line x1="100" y1="90" x2="260" y2="90" class="ln"/><line x1="100" y1="120" x2="260" y2="120" class="ln"/>' +
          '<line x1="150" y1="126" x2="150" y2="20" class="bl"/><line x1="48" y1="126" x2="150" y2="126" class="bl"/>' +
          '<rect x="14" y="112" width="34" height="22" class="bx3"/><rect x="80" y="121" width="10" height="10" class="bx2"/>' +
          '<line x1="150" y1="20" x2="220" y2="10" class="ln2"/>' +
          '<rect x="144" y="56" width="12" height="4" class="bx3"/><rect x="144" y="86" width="12" height="4" class="bx3"/>' +
          '<text x="31" y="104" text-anchor="middle" class="s2">고압 펌프</text><text x="85" y="146" text-anchor="middle" class="s2 r">Shut-off</text>' +
          '<text x="226" y="16" class="s2 bl">CPB</text><text x="160" y="52" class="s2">층별 고정</text>' +
          '</svg>',
        pts: ['수직관 각 층 Slab 고정', 'CPB는 ACS와 함께 상승'] },
      { t: '비상 대응',
        box: [ { h: '설비', k: ['예비 펌프·배관 2계열', 'Shut-off·Diversion'] }, { h: '운용', k: ['선송 Mortar·점진 증속', 'IoT 압력 모니터링'] } ],
        to: '압력 급상승 시 즉시 중지 → 막힘 위치 확인' }
    ] }
  ],
  end: '초고층 타설은 배합·Mock-up을 사전 검증하고 압송부하로 펌프·배관·CPB를 선정해 연속타설 확보'
},
31: {
  ov: ['① 압송 중 관 내 수분·Paste 분리로 압송부하가 증가하여 곡관부 등에서 막힘 발생', '② 막힘은 타설 중단·Cold Joint로 직결되므로 재료·장비·시공 단계별 관리'],
  tree: { h: '막힘 원인', cols: [
      { h: '재료·배합', k: ['슬럼프 저하', '이물질 혼입', '비빔 후 시간경과'] },
      { h: '장비·배관', k: ['관경 선정 오류', '청소 불량', '배관 노후·마모'] },
      { h: '시공·환경', k: ['선송 모르타르 부족', '배차간격 불균일', '서중·한중 기온'] }],
    to: '수분·Paste 분리 → 압송부하 증가 → 유동정지' },
  blocks: [
    { h: '압송관 관리사항', subs: [
      { t: '관경·배관 두께',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="130" x2="285" y2="130" class="ar"/><line x1="40" y1="130" x2="40" y2="12" class="ar"/>' +
          '<path d="M40,130 L270,25" class="rd"/>' +
          '<line x1="110" y1="98" x2="110" y2="130" class="ln2 dash"/><line x1="240" y1="39" x2="240" y2="130" class="ln2 dash"/>' +
          '<text x="46" y="22" class="s2">압력</text><text x="284" y="146" text-anchor="end" class="s2">관 두께</text>' +
          '<text x="116" y="124" class="s2">4mm 저압</text><text x="234" y="110" text-anchor="end" class="s2 r">7.1mm 고압</text>' +
          '</svg>',
        pts: ['Gmax 20·25 → 100mm↑, 40 → 125mm↑', '압송부하 ≤ 최대 토출압 80%'] },
      { t: '배관 설치·Simulation',
        fig: '<svg viewBox="0 0 300 150">' +
          '<path d="M20,30 L200,30 L200,70 L60,70 L60,110 L280,110" class="bl"/>' +
          '<rect x="100" y="26" width="8" height="8" class="bx3"/><rect x="140" y="66" width="8" height="8" class="bx3"/><rect x="180" y="106" width="8" height="8" class="bx3"/>' +
          '<text x="208" y="54" class="s2 r">곡관 최소</text><text x="110" y="96" class="s2">배관 고정</text>' +
          '<text x="150" y="140" text-anchor="middle" class="s2">거푸집·철근 지지 금지</text>' +
          '</svg>',
        pts: ['배관 경로 최단·곡관 최소', '진동 전달 차단 고정'] },
      { t: '배관 청소·교체',
        box: [ { h: '청소', k: ['스펀지볼·압축공기', '이물질 혼입 방지'] }, { h: '교체', k: ['마모·변형관 교체', '일반관 4mm 점검'] } ],
        to: '배관 상태 관리로 국부 막힘·파열 방지' }
    ] },
    { h: '막힘 방지대책', subs: [
      { t: '선송 모르타르',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="50" width="230" height="50" class="bx"/>' +
          '<line x1="20" y1="56" x2="250" y2="56" class="rd"/><line x1="20" y1="94" x2="250" y2="94" class="rd"/>' +
          '<rect x="200" y="56" width="50" height="38" class="bx3"/><line x1="60" y1="75" x2="180" y2="75" class="ar"/>' +
          '<text x="225" y="40" text-anchor="middle" class="s2 r">선송 모르타르 1:2</text><text x="40" y="40" class="s2">콘크리트</text>' +
          '<text x="60" y="118" class="s2 bl">윤활층</text><text x="288" y="118" text-anchor="end" class="s2">타설 전 폐기</text>' +
          '</svg>',
        pts: ['부배합(1:2) 필요량 약 3배 선송', '선송분은 폐기 — 타설 혼입 금지'] },
      { t: '연속 압송·압력 감시',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="130" x2="285" y2="130" class="ar"/><line x1="40" y1="130" x2="40" y2="12" class="ar"/>' +
          '<path d="M40,100 L120,96 L160,92 L180,40" class="rd"/>' +
          '<text x="46" y="22" class="s2">압송압력</text><text x="284" y="146" text-anchor="end" class="s2">시간</text>' +
          '<text x="190" y="36" class="s2 r">막힘 징후</text><text x="190" y="60" class="s2">즉시 중지·역압송</text>' +
          '<text x="60" y="120" class="s2 bl">맥동(Surging)</text>' +
          '</svg>',
        pts: ['레미콘 배차간격 균일·연속', '압력 급상승 시 즉시 중지'] },
      { t: '기온 대응·막힘 조치',
        box: [ { h: '서중', k: ['배관 햇빛가리개', '배관 살수'] }, { h: '한중', k: ['배관 보온'] }, { h: '막힘 시', k: ['해당 관 분리·제거', '재조립·청소'] } ],
        to: '강우 3mm/h 초과 시 작업 중지' }
    ] }
  ],
  end: '압송관 막힘은 장비·배관 계획과 선송 모르타르·연속 배차 관리로 방지하고 서중·한중 배관 온도 관리'
},
32: {
  ov: ['① 운반·타설은 비빔부터 다짐까지 슬럼프 손실·재료분리 없이 품질을 유지하는 공정', '② 운반시간·낙하높이·다짐·이어치기 시간을 지켜 밀실한 일체 구조체 확보'],
  tree: { h: '품질 저하 원인', cols: [
      { h: '시간 경과', k: ['슬럼프 손실', '가수 유혹'] },
      { h: '높이·이동', k: ['높은 낙하', '굵은골재 분리', '이동 타설'] },
      { h: '이어치기 지연', k: ['하층 응결', 'Cold Joint', '누수 경로'] }],
    to: '시간·높이·다짐 수치 관리로 분리·Cold Joint 차단' },
  blocks: [
    { h: '운반방법', subs: [
      { t: '운반시간 관리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="50" width="70" height="30" class="bx"/><rect x="200" y="50" width="80" height="30" class="bx"/>' +
          '<line x1="90" y1="65" x2="200" y2="65" class="ar"/>' +
          '<text x="55" y="70" text-anchor="middle" class="s2">비빔</text><text x="240" y="70" text-anchor="middle" class="s2">타설 종료</text>' +
          '<line x1="55" y1="30" x2="240" y2="30" class="ln2"/><line x1="55" y1="96" x2="240" y2="96" class="ln2"/>' +
          '<text x="148" y="22" text-anchor="middle" class="s2 r">25℃ 이상 1.5h</text><text x="148" y="114" text-anchor="middle" class="s2 bl">25℃ 미만 2.0h</text>' +
          '</svg>',
        pts: ['운반 중 가수 금지', '애지테이터 교반 유지'] },
      { t: '운반장비 선정',
        box: [ { h: '펌프·CPB', k: ['대량·고층 연속', '관경·막힘 관리'] }, { h: '버킷·슈트', k: ['분리 적음·소량', '배출구 낮게'] } ],
        to: '물량·높이·거리에 맞는 장비 조합' }
    ] },
    { h: '타설방법', subs: [
      { t: '낙하높이·타설 순서',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="100" y1="15" x2="100" y2="140" class="ln"/><line x1="180" y1="15" x2="180" y2="140" class="ln"/>' +
          '<line x1="140" y1="5" x2="140" y2="80" class="bl"/><rect x="100" y="110" width="80" height="30" class="conc"/>' +
          '<line x1="200" y1="80" x2="200" y2="110" class="ar"/>' +
          '<text x="146" y="20" class="s2">호스</text><text x="206" y="100" class="s2 r">1.5m 이하</text>' +
          '<text x="206" y="134" class="s2">1층 0.4~0.5m</text>' +
          '</svg>',
        pts: ['먼 곳 → 가까운 곳', '기둥·벽 침하 안정 후 보·슬래브'] },
      { t: '이어치기 시간', steps: ['하층 타설', '25℃ 초과 2.0h / 이하 2.5h 이내', '상층 타설 → 일체화'] }
    ] },
    { h: '다짐 및 마감', subs: [
      { t: '진동다짐 기준',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="40" width="160" height="45" class="bx"/><rect x="30" y="85" width="160" height="45" class="conc"/>' +
          '<line x1="70" y1="30" x2="70" y2="96" class="bl"/><line x1="130" y1="30" x2="130" y2="96" class="bl"/>' +
          '<text x="100" y="22" text-anchor="middle" class="s2 r">0.5m 이하</text>' +
          '<text x="196" y="40" class="s2">5~15초</text><text x="196" y="64" class="s2">천천히 인발</text>' +
          '<text x="196" y="100" class="s2 bl">하층 0.1m 삽입</text>' +
          '</svg>',
        pts: ['페이스트 부상까지 5~15초', '이동 타설 금지'] },
      { t: '마감·Tamping',
        box: [ { h: '마감', k: ['블리딩수 제거', '초결 전 Tamping'] }, { h: '기상', k: ['강우 시 타설 중지', '보양'] } ],
        to: '침하균열·표면 결함 방지' }
    ] }
  ],
  end: '운반·타설은 시간·높이·다짐 수치 관리가 핵심이며 연속 타설로 재료분리·Cold Joint를 원천 차단'
},
33: {
  ov: ['① 곰보·기포·Cold Joint·백화 등 표면결함은 미관 저해와 내구성 저하의 원인', '② 주로 거푸집·타설 공정에서 발생하므로 재료·거푸집·타설 단계별 방지'],
  tree: { h: '결함 원인', cols: [
      { h: '재료·배합', k: ['흡수성 큰 골재', 'W/B 과다', '혼화제 미사용'] },
      { h: '거푸집', k: ['틈새·변형', '청소 불량', '조기 해체'] },
      { h: '타설·다짐', k: ['높은 낙하', '이동 타설', '다짐 불충분'] }],
    to: '거푸집 수밀·해체시기 + 연속 타설·다짐 관리' },
  blocks: [
    { h: '결함 종류', subs: [
      { t: '벽체 입면 결함',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="15" width="180" height="120" class="bx"/><line x1="40" y1="70" x2="220" y2="70" class="rd dash"/>' +
          '<circle cx="66" cy="118" r="3" class="dotf"/><circle cx="76" cy="122" r="3" class="dotf"/><circle cx="72" cy="112" r="3" class="dotf"/>' +
          '<circle cx="160" cy="40" r="2" class="dotf"/><circle cx="170" cy="48" r="2" class="dotf"/>' +
          '<text x="226" y="24" class="s2">레이턴스</text><text x="180" y="44" class="s2">기포</text>' +
          '<text x="224" y="74" class="s2 r">Cold Joint</text><text x="226" y="110" class="s2">백화</text>' +
          '<text x="86" y="124" class="s2 r">곰보</text>' +
          '</svg>',
        pts: ['하부: 곰보·배부름', '이음부: Cold Joint·백화'] }
    ] },
    { h: '방지대책', subs: [
      { t: '거푸집 수밀·보강',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="15" width="240" height="120" class="bx"/><rect x="110" y="45" width="80" height="55" class="bx2"/>' +
          '<line x1="92" y1="42" x2="108" y2="26" class="rd"/><line x1="192" y1="26" x2="208" y2="42" class="rd"/>' +
          '<line x1="92" y1="103" x2="108" y2="119" class="rd"/><line x1="192" y1="119" x2="208" y2="103" class="rd"/>' +
          '<text x="150" y="78" text-anchor="middle" class="s2">개구부</text><text x="150" y="36" text-anchor="middle" class="s2 r">사선 보강 φ10</text>' +
          '<text x="150" y="131" text-anchor="middle" class="s2 bl">결속선 단부 내부</text>' +
          '</svg>',
        pts: ['측면 5MPa↑·슬래브 2/3 fck 해체', '틈막이·박리제 균일 도포'] },
      { t: '연속 타설·낙하높이', steps: ['호스·슈트 낮춰 1.5m 이하', '연속 타설: 이어치기 2.0·2.5h', '이동 타설 금지'] },
      { t: '다짐·기포 배출',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="110" y1="10" x2="110" y2="140" class="ln"/><line x1="170" y1="10" x2="170" y2="140" class="ln"/>' +
          '<line x1="140" y1="10" x2="140" y2="110" class="bl"/>' +
          '<circle cx="163" cy="80" r="3" class="dotf"/><circle cx="163" cy="96" r="3" class="dotf"/>' +
          '<rect x="186" y="60" width="30" height="12" class="bx3"/><line x1="216" y1="66" x2="250" y2="66" class="ln2"/>' +
          '<text x="104" y="30" text-anchor="end" class="s2 bl">내부진동기 0.5m</text><text x="180" y="96" class="s2">외부 목망치</text>' +
          '<text x="104" y="100" text-anchor="end" class="s2 r">기포 배출</text>' +
          '</svg>',
        pts: ['진동기 0.5m 간격·하층 0.1m', '거푸집 외부 두드림 → 기포 배출'] }
    ] },
    { h: '결함 보수', subs: [
      { t: '결함별 보수',
        box: [ { h: '곰보', k: ['쪼아내기', '폴리머 모르타르'] }, { h: '백화', k: ['세척', '발수제'] } ],
        to: '원인 제거 후 내구성 회복 위주 보수' }
    ] }
  ],
  end: '표면결함은 거푸집 수밀·해체시기와 연속 타설·다짐 기준으로 예방하고 발생 시 내구성 회복 위주 보수'
},
34: {
  ov: ['① 재료분리는 시멘트·물·골재의 비중 차이로 콘크리트가 균일성을 잃는 현상', '② 곰보·블리딩·침하균열로 내구성이 저하되므로 단위수량 저감과 타설·다짐 관리'],
  tree: { h: '분리 종류', cols: [
      { h: '굵은골재', k: ['비중차·높은 낙하', '곰보·Cold Joint'] },
      { h: '시멘트 페이스트', k: ['거푸집 틈 누출', '곰보·모래줄'] },
      { h: '물', k: ['블리딩', '레이턴스', '침하균열'] }],
    to: '배합(단위수량↓) + 타설·다짐 기준 준수' },
  blocks: [
    { h: '방지대책 (재료·배합)', subs: [
      { t: '단위수량·슬럼프',
        box: [ { h: '배합', k: ['단위수량 185kg/m³ 이하', '슬럼프 80~150mm'] }, { h: '혼화제', k: ['AE제·AE감수제', '분리저항성 확보'] } ],
        to: '입도·입형 양호 골재로 단위수량 저감' },
      { t: '비빔 시간', steps: ['강제식 1분 이상', '가경식 1분30초 이상', '장시간 운반 → 응결지연제'] }
    ] },
    { h: '방지대책 (시공)', subs: [
      { t: '낙하높이·Tremie',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="10" x2="60" y2="40" class="ln2"/><path d="M30,130 L60,100 L90,130 Z" class="bx2"/>' +
          '<circle cx="40" cy="124" r="4" class="dotf"/><circle cx="82" cy="124" r="4" class="dotf"/><circle cx="60" cy="70" r="3" class="dotf"/>' +
          '<line x1="200" y1="10" x2="200" y2="100" class="bl"/><path d="M150,135 Q200,95 250,135 Z" class="conc"/>' +
          '<line x1="232" y1="100" x2="232" y2="128" class="ar"/>' +
          '<text x="70" y="146" text-anchor="middle" class="s2 r">높은 낙하 → 분리</text><text x="206" y="30" class="s2 bl">Tremie·호스</text>' +
          '<text x="238" y="118" class="s2">1.5m↓</text>' +
          '</svg>',
        pts: ['낙하높이 1.5m 이하', '호스·Tremie 타설면 근접'] },
      { t: '진동다짐 관리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="50" width="140" height="80" class="bx"/><rect x="20" y="50" width="140" height="8" class="bx3"/>' +
          '<line x1="60" y1="20" x2="60" y2="120" class="bl"/><line x1="120" y1="20" x2="120" y2="120" class="bl"/>' +
          '<text x="90" y="16" text-anchor="middle" class="s2 r">0.5m 이하</text>' +
          '<text x="168" y="60" class="s2">부상 시 중지</text><text x="168" y="100" class="s2 r">과다 진동 → 분리</text>' +
          '</svg>',
        pts: ['간격 0.5m·하층 0.1m 삽입', '과다 진동·이동 타설 금지'] },
      { t: '거푸집 수밀·블리딩 처리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="60" width="240" height="50" class="conc"/><rect x="30" y="52" width="240" height="8" class="bx3"/>' +
          '<rect x="180" y="34" width="50" height="10" class="bx2"/><line x1="205" y1="34" x2="230" y2="8" class="ln2"/>' +
          '<rect x="140" y="112" width="20" height="4" class="rd"/>' +
          '<text x="40" y="40" class="s2 bl">블리딩수 제거</text><text x="238" y="30" class="s2">Tamping</text>' +
          '<text x="150" y="136" text-anchor="middle" class="s2 r">거푸집 틈막이</text>' +
          '</svg>',
        pts: ['거푸집 틈막이·수밀 확보', '블리딩수 제거 후 초결 전 Tamping'] }
    ] }
  ],
  end: '재료분리는 단위수량·슬럼프 관리와 낙하높이·다짐 기준 준수로 예방하여 균질성과 내구성 확보'
},
35: {
  ov: ['① 경화 전 블리딩에 따른 침하균열, 표면 증발에 따른 소성수축균열이 대표적', '② 내구성·수밀성 저하의 시작점이므로 수분관리·Tamping·즉시 양생으로 방지'],
  tree: { h: '초기균열 종류', cols: [
      { h: '침하균열', k: ['블리딩 침하', '철근 구속', '타설 후 1~3h'] },
      { h: '소성수축균열', k: ['증발 > 블리딩', '표면 수분 손실', '타설 후 2.5~9h'] },
      { h: '거푸집 변형', k: ['경화 전 진동', '동바리 침하', '거푸집 누수'] }],
    to: '블리딩·증발 균형 관리 + 거푸집 강성 확보' },
  blocks: [
    { h: '침하균열 방지대책', subs: [
      { t: '침하균열 Mechanism',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="40" width="220" height="90" class="conc"/>' +
          '<circle cx="110" cy="70" r="6" class="bf"/><circle cx="190" cy="70" r="6" class="bf"/>' +
          '<path d="M110,40 L106,50 L112,62" class="rd"/><path d="M190,40 L186,50 L192,62" class="rd"/>' +
          '<line x1="150" y1="50" x2="150" y2="80" class="ar"/>' +
          '<text x="40" y="30" class="s2 bl">블리딩수</text><text x="200" y="30" class="s2 r">철근 상부 균열</text>' +
          '<text x="146" y="100" text-anchor="end" class="s2">침하</text>' +
          '</svg>',
        pts: ['단위수량↓·타설높이·속도 조절', '초결 전 Tamping·재진동'] },
      { t: '타설 순서 관리', steps: ['기둥·벽 타설', '침하 안정 대기', '보·슬래브 타설'] }
    ] },
    { h: '소성수축균열 방지대책', subs: [
      { t: '증발 vs 블리딩 속도',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="130" x2="285" y2="130" class="ar"/><line x1="40" y1="130" x2="40" y2="12" class="ar"/>' +
          '<path d="M40,40 Q100,120 280,125" class="bl"/><line x1="40" y1="80" x2="280" y2="80" class="rd"/>' +
          '<text x="46" y="22" class="s2">속도</text><text x="284" y="146" text-anchor="end" class="s2">시간</text>' +
          '<text x="62" y="44" class="s2 bl">블리딩 속도</text><text x="284" y="72" text-anchor="end" class="s2 r">증발 속도</text>' +
          '<text x="200" y="104" text-anchor="middle" class="s2 r">균열 위험</text>' +
          '</svg>',
        pts: ['증발속도 > 블리딩속도 → 균열', '고강도·고유동은 블리딩 적어 취약'] },
      { t: '표면 보호 양생',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="100" width="240" height="30" class="conc"/><line x1="30" y1="20" x2="270" y2="20" class="ln2"/>' +
          '<line x1="30" y1="20" x2="30" y2="100" class="ln2 dash"/><line x1="270" y1="20" x2="270" y2="100" class="ln2 dash"/>' +
          '<rect x="36" y="40" width="6" height="60" class="bx3"/>' +
          '<rect x="180" y="50" width="12" height="8" class="bx2"/><line x1="186" y1="58" x2="170" y2="95" class="bl dash"/><line x1="186" y1="58" x2="200" y2="95" class="bl dash"/>' +
          '<text x="150" y="14" text-anchor="middle" class="s2">햇빛가리개</text><text x="48" y="56" class="s2">바람막이</text>' +
          '<text x="200" y="54" class="s2 bl">Mist 분무</text><text x="150" y="146" text-anchor="middle" class="s2 r">피막양생제 도포</text>' +
          '</svg>',
        pts: ['타설 직후 Mist·습윤양생', '피막양생제·바람막이·햇빛가리개'] }
    ] },
    { h: '거푸집 변형 균열 방지', subs: [
      { t: '동바리·거푸집 강성',
        box: [ { h: '동바리', k: ['지지력·강성 확보', '동바리 침하 방지'] }, { h: '거푸집', k: ['경화 전 진동·하중 금지', '거푸집 누수 방지'] } ],
        to: '경화 전 변형 차단 → 초기균열 방지' }
    ] }
  ],
  end: '초기균열은 단위수량 저감, 타설 후 즉시 습윤·피막양생, 초결 전 Tamping으로 블리딩·증발 균형 관리'
},
36: {
  ov: ['① RC 균열은 재료·시공·환경·구조 원인이 복합되어 누수·철근부식·내력 저하 유발', '② 부위별 원인 파악 후 줄눈·배합·양생 대책으로 허용균열폭 이내 제어'],
  tree: { h: '균열 원인', cols: [
      { h: '재료·배합', k: ['수화열·ASR', '단위수량 과다', '염화물'] },
      { h: '시공·환경', k: ['다짐·이음 불량', '건조수축·온도', '탄산화·염해'] },
      { h: '구조·외력', k: ['과하중', '부등침하', '단면·철근 부족'] }],
    to: '구속된 체적변화 → 인장응력 > 인장강도 → 균열' },
  blocks: [
    { h: '방지대책 (설계·재료)', subs: [
      { t: '수축줄눈(Control Joint)',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="20" width="260" height="90" class="bx"/><rect x="10" y="110" width="280" height="20" class="conc"/>' +
          '<line x1="100" y1="20" x2="100" y2="110" class="rd dash"/><line x1="200" y1="20" x2="200" y2="110" class="rd dash"/>' +
          '<text x="100" y="14" text-anchor="middle" class="s2 r">수축줄눈</text><text x="206" y="60" class="s2">균열 유도</text>' +
          '<text x="150" y="146" text-anchor="middle" class="s2 bl">기초 구속</text>' +
          '</svg>',
        pts: ['수축줄눈 배치로 균열 위치 유도', '지하외벽 신축·균열유발줄눈'] },
      { t: '개구부 사선 보강근',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="45" width="70" height="50" class="bx2"/><path d="M100,45 L115,30 L125,15" class="rd"/>' +
          '<rect x="180" y="45" width="70" height="50" class="bx2"/>' +
          '<line x1="168" y1="40" x2="186" y2="22" class="bl"/><line x1="262" y1="40" x2="244" y2="22" class="bl"/>' +
          '<line x1="168" y1="100" x2="186" y2="118" class="bl"/><line x1="262" y1="100" x2="244" y2="118" class="bl"/>' +
          '<text x="65" y="125" text-anchor="middle" class="s2">보강 전</text><text x="130" y="20" class="s2 r">응력집중 균열</text>' +
          '<text x="215" y="140" text-anchor="middle" class="s2 bl">사선 보강근</text>' +
          '</svg>',
        pts: ['모서리 응력집중 → 사선 균열', '모서리 사선 보강근 배근'] },
      { t: '배합 개선',
        box: [ { h: '저감', k: ['단위수량·단위시멘트량', '저발열·FA·슬래그'] }, { h: '첨가', k: ['수축저감제', '팽창재'] } ],
        to: '체적변화 자체를 줄여 균열 억제' }
    ] },
    { h: '방지대책 (시공·양생·유지)', subs: [
      { t: '시공·양생 관리', steps: ['다짐·이어치기 기준 준수', '피복두께 확보(스페이서)', '초기 습윤양생·온도관리', '조기 재하·충격 금지'] },
      { t: '허용균열폭·보수',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="60" x2="285" y2="60" class="ar"/><line x1="110" y1="52" x2="110" y2="68" class="ln"/><line x1="200" y1="52" x2="200" y2="68" class="ln"/>' +
          '<text x="20" y="40" class="s2">균열폭</text><text x="110" y="84" text-anchor="middle" class="s2 r">0.2mm</text><text x="200" y="84" text-anchor="middle" class="s2 r">1.0mm</text>' +
          '<rect x="22" y="100" width="84" height="30" class="bx"/><rect x="112" y="100" width="84" height="30" class="bx"/><rect x="202" y="100" width="84" height="30" class="bx"/>' +
          '<text x="64" y="120" text-anchor="middle" class="s2">표면처리</text><text x="154" y="120" text-anchor="middle" class="s2">주입</text><text x="244" y="120" text-anchor="middle" class="s2">충전</text>' +
          '</svg>',
        pts: ['허용: 건조 0.4mm·습윤 0.3mm', '진행성 균열 → 원인 제거 후 보수'] }
    ] }
  ],
  end: '균열은 제어 대상이므로 줄눈·보강근, 단위수량 저감, 시공·양생 기준 준수로 허용균열폭 이내 관리'
},
37: {
  ov: ['① 일평균기온 4℃ 이하에서 굳기 전 자유수가 동결하여 조직이 손상되는 초기동해 발생', '② 압축강도 5MPa 확보까지 배합·운반·타설·양생 전 과정 온도관리 필요'],
  tree: { h: '발생 원인', cols: [
      { h: '재료·배합', k: ['동결 골재·빙설', '단위수량 과다', 'AE제 미사용'] },
      { h: '운반·타설', k: ['운반 중 냉각', '거푸집 빙설', '타설온도 미달'] },
      { h: '양생', k: ['보온 불량', '급열 후 급랭', '이음면 동결'] }],
    to: '자유수 동결 → 약 9% 팽창 → 조직 이완·강도 지연' },
  blocks: [
    { h: '방지대책 (배합·운반·타설)', subs: [
      { t: '재료 가열·배합',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="60" width="60" height="60" class="bx"/><path d="M100,120 Q150,40 200,120 Z" class="bx2"/>' +
          '<rect x="220" y="70" width="50" height="50" class="bx3"/>' +
          '<line x1="222" y1="72" x2="268" y2="118" class="rd"/><line x1="268" y1="72" x2="222" y2="118" class="rd"/>' +
          '<text x="50" y="50" text-anchor="middle" class="s2 bl">물 가열</text><text x="150" y="140" text-anchor="middle" class="s2 bl">골재 균등 가열</text>' +
          '<text x="245" y="56" text-anchor="middle" class="s2 r">시멘트 가열 금지</text>' +
          '</svg>',
        pts: ['AE제·고성능 AE감수제 사용', '단위수량 최소'] },
      { t: '운반·타설 온도', steps: ['드럼 보온시트·운반시간 최소', '거푸집·철근 빙설 제거', '타설온도 5~20℃ 확인'] }
    ] },
    { h: '초기양생 온도관리', subs: [
      { t: '5MPa까지 보온',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="130" x2="285" y2="130" class="ar"/><line x1="40" y1="130" x2="40" y2="12" class="ar"/>' +
          '<path d="M40,130 Q100,60 280,30" class="rd"/>' +
          '<line x1="40" y1="95" x2="280" y2="95" class="ln2 dash"/><line x1="81" y1="95" x2="81" y2="130" class="ln2 dash"/>' +
          '<text x="46" y="22" class="s2">압축강도</text><text x="284" y="146" text-anchor="end" class="s2">재령</text>' +
          '<text x="284" y="90" text-anchor="end" class="s2 r">5MPa</text><text x="44" y="146" class="s2 bl">보온 5℃↑</text>' +
          '<text x="90" y="122" class="s2">이후 2일 0℃↑</text>' +
          '</svg>',
        pts: ['5MPa까지 5℃ 이상 유지', '이후 2일간 0℃ 이상'] },
      { t: '보온·급열 양생',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="110" width="240" height="20" class="conc"/>' +
          '<path d="M20,110 L20,40 L150,15 L280,40 L280,110" class="ln2"/>' +
          '<rect x="60" y="80" width="36" height="30" class="bx3"/><line x1="220" y1="60" x2="220" y2="105" class="rd"/>' +
          '<text x="102" y="100" class="s2">열풍기</text><text x="150" y="50" text-anchor="middle" class="s2 bl">천막 보온</text>' +
          '<text x="214" y="70" text-anchor="end" class="s2 r">온도 계측</text>' +
          '<text x="150" y="146" text-anchor="middle" class="s2">표면 급랭·건조 방지</text>' +
          '</svg>',
        pts: ['천막 보온·급열 양생', '급열 후 급랭·건조 방지'] },
      { t: '강도 확인 후 해체', steps: ['적산온도 M = Σ(θ+10)Δt', '현장봉함양생 공시체 시험', '강도 확인 → 거푸집 해체'] }
    ] }
  ],
  end: '한중 콘크리트는 5MPa 도달까지 보온양생이 핵심이며 공시체로 강도 확인 후 해체하여 붕괴 예방'
},
38: {
  ov: ['① 일평균기온 25℃ 초과 시 슬럼프 저하·응결 촉진으로 Cold Joint·균열·강도 저하', '② Pre-cooling·지연형 혼화제·1.5h·35℃·습윤양생으로 온도와 시간 관리'],
  tree: { h: '문제점', cols: [
      { h: '굳지 않은 콘크리트', k: ['슬럼프 저하', '공기량 감소', '압송관 막힘'] },
      { h: '균열', k: ['소성수축균열', '건조수축 증가', '온도균열'] },
      { h: '강도·내구성', k: ['장기강도 저하', 'Cold Joint', '누수'] }],
    to: '수화 촉진·증발 → 품질 저하 → 온도·시간 관리' },
  blocks: [
    { h: '재료·배합 관리', subs: [
      { t: 'Pre-cooling',
        fig: '<svg viewBox="0 0 300 150">' +
          '<path d="M20,130 Q90,50 160,130 Z" class="bx2"/><line x1="20" y1="40" x2="160" y2="40" class="ln2"/>' +
          '<line x1="130" y1="45" x2="110" y2="80" class="bl dash"/><line x1="130" y1="45" x2="140" y2="85" class="bl dash"/>' +
          '<text x="90" y="30" text-anchor="middle" class="s2">차양막</text><text x="166" y="70" class="s2 bl">살수</text>' +
          '<text x="200" y="30" class="s2 r">1℃ 낮추려면</text>' +
          '<text x="200" y="60" class="s2">시멘트 -8℃</text><text x="200" y="90" class="s2">골재 -2℃</text><text x="200" y="120" class="s2">물 -4℃</text>' +
          '</svg>',
        pts: ['골재 차양·살수, 냉각수·얼음', '골재 냉각 효과가 가장 큼'] },
      { t: '혼화재료·시멘트',
        box: [ { h: 'AE감수제(지연형)', k: ['초기 수화열 감소', '응결 지연'] }, { h: 'FA·고로슬래그', k: ['수화열 저감', '단위시멘트량 감소'] } ],
        to: '중용열 시멘트로 초기 온도 제어' }
    ] },
    { h: '운반·타설 관리', subs: [
      { t: '운반시간·타설온도',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="15" y="60" width="60" height="30" class="bx"/><rect x="215" y="60" width="75" height="30" class="bx"/>' +
          '<line x1="75" y1="75" x2="215" y2="75" class="ar"/>' +
          '<text x="45" y="80" text-anchor="middle" class="s2">비빔</text><text x="252" y="80" text-anchor="middle" class="s2">타설 종료</text>' +
          '<line x1="45" y1="40" x2="252" y2="40" class="ln2"/>' +
          '<text x="148" y="30" text-anchor="middle" class="s2 r">비빔~타설 1.5시간 이내</text>' +
          '<text x="148" y="120" text-anchor="middle" class="s2 bl">타설온도 35℃ 이하</text>' +
          '</svg>',
        pts: ['드럼 차양·살수, 가수 금지', '거푸집·철근·타설면 살수'] },
      { t: '연속 타설', steps: ['1회 타설량 제한', '이어치기 2.0h 이내', '레미콘 끊기지 않게 연속'] }
    ] },
    { h: '양생 관리', subs: [
      { t: '초기 습윤양생',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="100" width="240" height="30" class="conc"/><rect x="30" y="92" width="240" height="8" class="bx3"/>' +
          '<circle cx="40" cy="25" r="10" class="rf"/><line x1="70" y1="30" x2="280" y2="30" class="ln2"/>' +
          '<text x="175" y="22" text-anchor="middle" class="s2">햇빛가리개</text>' +
          '<text x="150" y="80" text-anchor="middle" class="s2 bl">습윤 유지 24h↑</text>' +
          '<text x="150" y="146" text-anchor="middle" class="s2 r">피막양생제</text>' +
          '</svg>',
        pts: ['타설 후 24시간 이상 습윤', '피막양생제 0.2~0.25 L/m²'] }
    ] }
  ],
  end: '서중 콘크리트는 Pre-cooling·지연형 혼화제와 1.5시간·35℃·초기 습윤양생으로 온도와 시간 관리'
},
39: {
  ov: ['① 단면이 큰 콘크리트는 수화열로 내외부 온도차와 구속이 생겨 온도균열 발생', '② 온도균열지수 검토 후 수화열 저감·구속 완화·보온양생·온도계측으로 제어'],
  tree: { h: '균열 원인', cols: [
      { h: '내부구속', k: ['내외부 온도차', '표면 인장', '재령 초기'] },
      { h: '외부구속', k: ['하부 구속', '냉각 수축', '관통균열'] },
      { h: '재료·시공', k: ['단위시멘트량 과다', '집중 타설', '조기 탈형'] }],
    to: '수화열 저감 + 구속 완화 + 온도차 25℃ 이하 관리' },
  blocks: [
    { h: '설계 단계', subs: [
      { t: '온도균열지수 Icr',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="60" x2="285" y2="60" class="ar"/>' +
          '<line x1="40" y1="52" x2="40" y2="68" class="ln"/><line x1="130" y1="52" x2="130" y2="68" class="ln"/><line x1="200" y1="52" x2="200" y2="68" class="ln"/>' +
          '<text x="284" y="44" text-anchor="end" class="s2">Icr</text>' +
          '<text x="40" y="84" text-anchor="middle" class="s2">0.7</text><text x="130" y="84" text-anchor="middle" class="s2">1.2</text><text x="200" y="84" text-anchor="middle" class="s2 r">1.5</text>' +
          '<text x="85" y="110" text-anchor="middle" class="s2">유해균열 제한</text><text x="165" y="110" text-anchor="middle" class="s2">균열 제한</text>' +
          '<text x="242" y="110" text-anchor="middle" class="s2 r">균열 방지</text>' +
          '</svg>',
        pts: ['Icr = 인장강도 / 온도응력', '1.5 이상 균열 방지'] },
      { t: '균열유발줄눈·철근',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="30" width="260" height="70" class="bx"/>' +
          '<line x1="100" y1="30" x2="100" y2="100" class="rd dash"/><line x1="200" y1="30" x2="200" y2="100" class="rd dash"/>' +
          '<line x1="100" y1="115" x2="200" y2="115" class="ar"/>' +
          '<text x="100" y="22" text-anchor="middle" class="s2 r">균열유발줄눈</text><text x="290" y="22" text-anchor="end" class="s2 r">단면감소 35%↑</text>' +
          '<text x="150" y="70" text-anchor="middle" class="s2 bl">HD13@100~150</text><text x="150" y="134" text-anchor="middle" class="s2">간격 4~5m</text>' +
          '</svg>',
        pts: ['단면감소율 35% 이상, 간격 4~5m', '온도철근 HD13@100~150'] }
    ] },
    { h: '재료·시공 단계', subs: [
      { t: '저발열 시멘트',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="130" x2="285" y2="130" class="ar"/><line x1="40" y1="130" x2="40" y2="12" class="ar"/>' +
          '<path d="M40,130 Q80,40 280,40" class="bl"/><path d="M40,130 Q180,120 280,30" class="rd"/>' +
          '<text x="46" y="22" class="s2">강도</text><text x="284" y="146" text-anchor="end" class="s2">재령</text>' +
          '<text x="70" y="40" class="s2 bl">보통 시멘트</text><text x="284" y="110" text-anchor="end" class="s2 r">저발열 시멘트</text>' +
          '</svg>',
        pts: ['중용열·저발열 시멘트', 'FA·고로슬래그로 단위시멘트량↓'] },
      { t: '분할 타설·Zoning',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="20" width="130" height="110" class="bx"/><line x1="85" y1="20" x2="85" y2="70" class="ln2"/><line x1="20" y1="70" x2="150" y2="70" class="ln2"/>' +
          '<text x="52" y="50" text-anchor="middle" class="s2">A</text><text x="118" y="50" text-anchor="middle" class="s2">C</text><text x="85" y="105" text-anchor="middle" class="s2">B</text>' +
          '<rect x="190" y="20" width="90" height="110" class="bx"/><line x1="190" y1="57" x2="280" y2="57" class="ln2 dash"/><line x1="190" y1="93" x2="280" y2="93" class="ln2 dash"/>' +
          '<text x="235" y="44" text-anchor="middle" class="s2">3차</text><text x="235" y="80" text-anchor="middle" class="s2">2차</text><text x="235" y="116" text-anchor="middle" class="s2 r">1차</text>' +
          '<text x="85" y="146" text-anchor="middle" class="s2 bl">Zoning</text>' +
          '</svg>',
        pts: ['평면 Zoning·수평 분할 타설', '초지연제로 응결시간 조절'] },
      { t: 'Pre·Pipe cooling',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="40" width="200" height="90" class="conc"/>' +
          '<path d="M30,60 L210,60 L210,85 L30,85 L30,110 L210,110" class="bl"/>' +
          '<text x="120" y="30" text-anchor="middle" class="s2 bl">Pipe cooling</text><text x="226" y="64" class="s2">냉각수 순환</text>' +
          '</svg>',
        pts: ['Pre-cooling: 골재 2℃·물 4℃·시멘트 8℃', 'Pipe cooling으로 내부 온도 저감'] }
    ] },
    { h: '양생 단계', subs: [
      { t: '보온·온도 계측',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="130" x2="285" y2="130" class="ar"/><line x1="40" y1="130" x2="40" y2="12" class="ar"/>' +
          '<path d="M40,110 Q90,10 280,90" class="rd"/><path d="M40,110 Q90,80 280,105" class="bl"/>' +
          '<line x1="100" y1="60" x2="100" y2="92" class="ar"/>' +
          '<text x="46" y="22" class="s2">온도</text><text x="284" y="146" text-anchor="end" class="s2">재령</text>' +
          '<text x="150" y="36" class="s2 r">내부</text><text x="284" y="122" text-anchor="end" class="s2 bl">표면</text>' +
          '<text x="108" y="78" class="s2 r">ΔT ≤ 25℃</text>' +
          '</svg>',
        pts: ['이중 버블시트 보온 → 급랭 방지', '내외부 온도차 25℃ 이하'] }
    ] }
  ],
  end: '매스콘크리트는 Icr 검토·균열유발줄눈, 저발열 배합, 냉각·보온 양생과 온도 계측으로 관통균열 방지'
},
40: {
  ov: ['① 고강도 콘크리트는 치밀한 조직으로 화재 시 수증기압이 빠지지 못해 폭렬 발생', '② 단면 손실·철근 노출로 내력이 저하되므로 열 차단·증기 배출·비산 방지 대책'],
  tree: { h: '폭렬 Mechanism', cols: [
      { h: '조직 치밀', k: ['모세관 공극 감소', '저투수성'] },
      { h: '화재 가열', k: ['표면 급가열', '수분 기화', '열응력'] },
      { h: '결과', k: ['수증기압 > 인장강도', '표면 박리·비산'] }],
    to: '열 차단 + 수증기 배출 + 비산 방지' },
  blocks: [
    { h: '열 차단', subs: [
      { t: '내화피복',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="80" y="20" width="110" height="110" class="bx3"/><rect x="90" y="30" width="90" height="90" class="conc"/>' +
          '<line x1="20" y1="75" x2="72" y2="75" class="ar"/>' +
          '<text x="20" y="60" class="s2 r">화재</text><text x="135" y="80" text-anchor="middle" class="s2">기둥</text>' +
          '<text x="196" y="30" class="s2 bl">내화피복</text><text x="196" y="70" class="s2">건식·습식</text>' +
          '</svg>',
        pts: ['건식(석고보드)·습식(뿜칠)·내화도료', '12층·50m 초과 기둥·보 3시간'] }
    ] },
    { h: '영향인자 제어', subs: [
      { t: 'PP섬유 혼입',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="30" width="200" height="100" class="conc"/>' +
          '<line x1="50" y1="60" x2="70" y2="66" class="ln2"/><line x1="90" y1="100" x2="110" y2="94" class="ln2"/><line x1="120" y1="50" x2="138" y2="58" class="ln2"/>' +
          '<line x1="160" y1="70" x2="215" y2="70" class="bl dash"/><line x1="150" y1="100" x2="215" y2="100" class="bl dash"/>' +
          '<line x1="222" y1="85" x2="270" y2="85" class="ar"/>' +
          '<text x="120" y="22" text-anchor="middle" class="s2">PP섬유</text><text x="226" y="74" class="s2 bl">수증기 배출</text>' +
          '<text x="120" y="146" text-anchor="middle" class="s2 r">용융 → 미세 통로</text>' +
          '</svg>',
        pts: ['화재 시 섬유 용융 → 미세 통로', '수증기압 배출로 폭렬 억제'] },
      { t: '함수율·골재',
        box: [ { h: '함수율', k: ['충분한 건조', '함수율 관리'] }, { h: '골재', k: ['열팽창 작은 골재'] } ],
        to: '내부 수증기압·열응력 저감' }
    ] },
    { h: '비산 방지 및 보수', subs: [
      { t: 'Metal Lath·강재 띠',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="10" width="60" height="130" class="conc"/>' +
          '<line x1="56" y1="30" x2="124" y2="30" class="bl"/><line x1="56" y1="60" x2="124" y2="60" class="bl"/>' +
          '<line x1="56" y1="90" x2="124" y2="90" class="bl"/><line x1="56" y1="120" x2="124" y2="120" class="bl"/>' +
          '<rect x="240" y="26" width="30" height="114" class="bx3"/><rect x="246" y="32" width="18" height="102" class="conc"/>' +
          '<text x="130" y="48" class="s2">Metal Lath</text><text x="130" y="94" class="s2 bl">강재 띠(Hoop)</text>' +
          '<text x="255" y="18" text-anchor="middle" class="s2 r">CFT</text>' +
          '</svg>',
        pts: ['기둥 Metal Lath·강재 띠', '탄소섬유 부착·CFT 기둥'] },
      { t: '발생 후 보수', steps: ['현장조사', '구조안전 진단', '보수(표면처리·충전·주입)', '보강(강판·단면증대·탄소섬유)'] }
    ] }
  ],
  end: '고강도 콘크리트 폭렬은 PP섬유·내화피복·비산방지 대책을 설계에 반영하여 화재 시 내력 유지'
}
});
