// 빠른 답안 (그룹4: 서술 61~80) — 형식: data/SCHEMA_WR.md
window.WR = window.WR || { s: {} };
Object.assign(window.WR.s, {
61: {
  ov: ['① 커튼월은 비내력 외벽으로 물·틈·압력차 3요소가 동시에 작용할 때 누수 발생', '② 요구성능 설정 후 설계·재료·시공 단계별 대책과 Mock-up Test로 수밀성 검증'],
  tree: { h: '누수 원인', cols: [
      { h: '설계', k: ['조인트 설계 미흡', 'Weep Hole 누락', '등압 미반영'] },
      { h: '재료', k: ['Sealant 성능 미달', 'Gasket 불량', '프레임 가공불량'] },
      { h: '시공', k: ['Sealant 3면 접착', '접합부 조립불량', '물끊기 누락'] }],
    to: '물·틈·압력차 중 하나 이상 제거로 누수 차단' },
  blocks: [
    { h: '커튼월 요구성능', subs: [
      { t: '요구성능 항목',
        box: [ { h: '수밀·기밀', k: ['정압·동압 수밀', '기밀성'] }, { h: '구조·변위', k: ['내풍압', '층간변위 추종'] }, { h: '단열·내화', k: ['결로 방지', '층간 방화구획'] } ],
        to: '요구성능 설정 → Mock-up Test로 검증' } ] },
    { h: '설계적 대책', subs: [
      { t: '등압이론 (Open Joint)',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="100" y1="20" x2="100" y2="66" class="ln"/><line x1="100" y1="84" x2="100" y2="130" class="ln"/>' +
          '<rect x="186" y="20" width="8" height="110" class="conc"/>' +
          '<line x1="48" y1="75" x2="94" y2="75" class="ar"/>' +
          '<text x="20" y="34" class="s2">외부</text><text x="56" y="100" class="r">Po</text>' +
          '<text x="134" y="66" class="r">Pc</text><text x="145" y="118" text-anchor="middle" class="s2">등압공간</text>' +
          '<text x="202" y="40" class="s2">기밀층</text><text x="236" y="84" class="s2">실내</text>' +
          '</svg>',
        pts: ['Po ≒ Pc → 압력차(힘) 제거', '실내측 기밀층 연속 확보', '침입수는 배수구로 재배출'] },
      { t: 'Weep Hole 배수',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="10" width="20" height="120" class="bx2"/><rect x="80" y="60" width="140" height="24" class="bx"/>' +
          '<line x1="150" y1="10" x2="150" y2="60" class="ln2"/>' +
          '<circle cx="208" cy="88" r="4" class="rf"/><line x1="208" y1="94" x2="208" y2="126" class="ar"/>' +
          '<text x="70" y="146" text-anchor="middle" class="s2">Mullion</text><text x="150" y="77" text-anchor="middle" class="s2">Transom</text>' +
          '<text x="160" y="40" class="s2">유리</text><text x="222" y="102" class="s2 r">Weep Hole</text>' +
          '<text x="222" y="130" class="s2 bl">배수</text>' +
          '</svg>',
        pts: ['Glazing Pocket 침입수 배출', 'Transom 거터 → Mullion 유도'] },
      { t: '층간변위 추종',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="32" width="150" height="86" class="bx"/>' +
          '<rect x="54" y="40" width="24" height="9" rx="4" class="bx2"/><rect x="152" y="40" width="24" height="9" rx="4" class="bx2"/>' +
          '<circle cx="66" cy="108" r="3" class="dotf"/><circle cx="164" cy="108" r="3" class="dotf"/>' +
          '<line x1="40" y1="134" x2="84" y2="134" class="ar"/>' +
          '<text x="60" y="24" class="s2">Slot Hole</text><text x="92" y="140" class="s2">층간변위</text>' +
          '<text x="212" y="62" class="r">h/400</text><text x="212" y="88" class="s2">수평 이동 허용</text>' +
          '</svg>',
        pts: ['층간변위 h/400 흡수', 'Fastener Slot으로 수평 이동 허용'] }
    ] },
    { h: '재료·시공 대책', subs: [
      { t: 'Sealant 2면 접착',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="22" width="60" height="104" class="bx2"/><rect x="150" y="22" width="60" height="104" class="bx2"/>' +
          '<rect x="100" y="22" width="50" height="28" class="bx3"/><circle cx="125" cy="62" r="12" class="bf"/>' +
          '<text x="125" y="14" text-anchor="middle" class="s2">Sealant</text>' +
          '<text x="218" y="66" class="s2">Back-up재</text><text x="218" y="40" class="s2 bl">2면 접착</text>' +
          '<text x="125" y="146" text-anchor="middle" class="s2 r">1/2 ≤ D/W ≤ 1</text>' +
          '</svg>',
        pts: ['Back-up·Bond Breaker로 3면 접착 방지', 'D/W 1/2~1, 줄눈폭 6mm 이상'] },
      { t: '침입력별 대책',
        box: [ { h: '중력·표면장력', k: ['상향 구배', '물끊기'] }, { h: '모세관·운동E', k: ['Air pocket', '미로·물막이 턱'] }, { h: '기압차', k: ['등압이론 Po ≒ Pc'] } ],
        to: '5가지 침입력별 힘 제거로 수밀성 확보' },
      { t: '성능 검증',
        steps: ['Shop Dwg·설계풍압 검토', 'Mock-up Test (정압수밀)', '현장 살수시험'] }
    ] }
  ],
  end: '커튼월 누수는 물·틈·압력차의 동시 작용이므로 등압설계·2면 접착·Mock-up Test로 수밀성 확보'
},
62: {
  ov: ['① 결로는 표면온도가 노점온도 이하일 때 수증기가 응결하는 현상, AL 프레임 열교부 취약', '② 유리·프레임·Spandrel 부위별 단열 연속·방습층·환기 대책을 설계·시공에 반영'],
  tree: { h: '부위별 결로 원인', cols: [
      { h: '유리', k: ['단판·일반 복층', 'AL 간봉 열교', '가장자리 저온'] },
      { h: 'AL 프레임', k: ['Thermal Break 미적용', '기밀 불량'] },
      { h: 'Spandrel·단부', k: ['방습층 불연속', '단열재 이음 틈', 'Fastener 열교'] }],
    to: '열교 차단·방습층 연속으로 표면온도 > 노점 유지' },
  blocks: [
    { h: '부위별 방지대책', subs: [
      { t: '유리 단열 강화',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="100" y="14" width="8" height="122" class="bx2"/><rect x="150" y="14" width="8" height="122" class="bx2"/>' +
          '<rect x="108" y="112" width="42" height="18" class="bx3"/>' +
          '<text x="92" y="40" text-anchor="end" class="s2 r">Low-E</text><text x="129" y="70" text-anchor="middle" class="s2">Ar</text>' +
          '<text x="166" y="126" class="s2 bl">단열간봉</text><text x="166" y="40" class="s2">12mm 이상</text>' +
          '<text x="20" y="126" class="s2">실외</text><text x="240" y="80" class="s2">실내</text>' +
          '</svg>',
        pts: ['Low-E 복층·삼중유리 + Ar 충전', 'Warm edge 간봉 → 가장자리 결로 억제'] },
      { t: '프레임 Thermal Break',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="50" y="40" width="80" height="60" class="bx2"/><rect x="170" y="40" width="80" height="60" class="bx2"/>' +
          '<rect x="130" y="58" width="40" height="24" class="bx3"/>' +
          '<text x="150" y="122" text-anchor="middle" class="s2 r">단열바</text>' +
          '<text x="90" y="28" text-anchor="middle" class="s2">실외측</text><text x="210" y="28" text-anchor="middle" class="s2">실내측</text>' +
          '<text x="150" y="144" text-anchor="middle" class="s2">폴리아미드</text>' +
          '</svg>',
        pts: ['폴리아미드 단열바로 열교 차단', '결로수 Weep Hole 배출, Gasket 연속'] },
      { t: 'Spandrel 방습층',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="20" width="10" height="110" class="bx2"/><rect x="100" y="20" width="60" height="110" class="bx3"/>' +
          '<line x1="164" y1="20" x2="164" y2="130" class="rd"/>' +
          '<line x1="230" y1="75" x2="172" y2="75" class="ar"/>' +
          '<text x="65" y="146" text-anchor="middle" class="s2">외부패널</text><text x="130" y="146" text-anchor="middle" class="s2">단열재</text>' +
          '<text x="176" y="40" class="s2 r">방습층</text><text x="236" y="80" class="s2">수증기</text>' +
          '</svg>',
        pts: ['단열재 틈 없이 연속 시공', '방습층은 단열재 실내측(고온측)'] },
      { t: '슬래브 단부 열교',
        box: [ { h: '내화충전부', k: ['단열 일체 시공', '기밀 확보'] }, { h: 'Fastener', k: ['단열패드 삽입', '구조체 직결 방지'] } ],
        to: '층간 단부 열교 차단으로 천장 결로 방지' }
    ] },
    { h: '결로 판정·관리', subs: [
      { t: 'TDR 관리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="130" x2="290" y2="130" class="ln"/><line x1="30" y1="130" x2="30" y2="10" class="ln"/>' +
          '<rect x="150" y="10" width="14" height="120" class="bx2"/>' +
          '<path d="M164,30 L150,44 L30,120" class="rd"/><line x1="164" y1="30" x2="290" y2="30" class="rd"/>' +
          '<line x1="30" y1="62" x2="290" y2="62" class="bl dash"/>' +
          '<text x="236" y="22" class="s2">실내</text><text x="40" y="146" class="s2">외기</text>' +
          '<text x="176" y="56" class="s2 bl">노점</text><text x="182" y="88" class="s2 r">표면온도 &gt; 노점</text>' +
          '</svg>',
        pts: ['TDR = (실내−표면)/(실내−외기)', '작을수록 우수, 유리 0.16~0.20 이하'] },
      { t: '환경·유지관리',
        steps: ['환기·난방으로 실내 습도 조절', '창대 결로수 받이·배수 확보', '주기 점검·Gasket 보수'] }
    ] }
  ],
  end: 'AL 커튼월 결로는 프레임·간봉·Spandrel 열교가 원인이므로 단열 연속·방습층·TDR 관리로 예방'
},
63: {
  ov: ['① 조적벽은 인장강도가 작아 부동침하·개구부 응력집중·건조수축으로 균열 발생', '② 테두리보·인방보로 벽체 일체화, 쌓기 기준 준수로 균열 예방'],
  tree: { h: '균열 원인', cols: [
      { h: '설계', k: ['부동침하 미검토', '신축줄눈 미계획', '개구부 과다'] },
      { h: '재료', k: ['벽돌 흡수율 과다', '모르타르 배합불량', '연결철물 누락'] },
      { h: '시공', k: ['1일 쌓기 초과', '줄눈 미충전', '인방·테두리보 누락'] }],
    to: '설계·재료·시공 단계별 일체화와 쌓기 관리' },
  blocks: [
    { h: '균열 유형 및 설계 대책', subs: [
      { t: '균열 유형',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="20" width="200" height="110" class="bx"/><rect x="90" y="50" width="60" height="45" class="bx2"/>' +
          '<path d="M90,95 L60,125" class="rd"/><path d="M150,50 L180,24" class="rd"/>' +
          '<line x1="200" y1="30" x2="200" y2="120" class="rd dash"/>' +
          '<text x="120" y="78" text-anchor="middle" class="s2">개구부</text><text x="24" y="146" class="s2 r">사선균열</text>' +
          '<text x="228" y="80" class="s2">수직균열</text><text x="150" y="146" class="s2 bl">부동침하 ↓</text>' +
          '</svg>',
        pts: ['침하 → 개구부 모서리 45° 사인장', '길이방향 수축 구속 → 수직균열'] },
      { t: '부동침하·신축줄눈',
        box: [ { h: '기초', k: ['부동침하 검토', '기초보 설치'] }, { h: '신축줄눈', k: ['E.J·C.J 계획', '개구부 모서리 이격'] } ],
        to: '설계 단계에서 균열 유도·흡수 계획' }
    ] },
    { h: '방지대책 (시공 전·중·후)', subs: [
      { t: '쌓기 기준 준수',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="110" width="50" height="16" class="bx2"/><rect x="90" y="110" width="50" height="16" class="bx2"/>' +
          '<rect x="65" y="94" width="50" height="16" class="bx2"/><rect x="115" y="94" width="50" height="16" class="bx2"/>' +
          '<rect x="40" y="78" width="50" height="16" class="bx2"/><rect x="90" y="78" width="50" height="16" class="bx2"/>' +
          '<line x1="20" y1="126" x2="20" y2="40" class="ar"/>' +
          '<text x="180" y="60" class="s2 r">1일 1.2m 이하</text><text x="180" y="82" class="s2">최대 1.5m</text>' +
          '<text x="180" y="110" class="s2">줄눈 10mm</text><text x="40" y="30" class="s2">쌓기 높이</text>' +
          '</svg>',
        pts: ['1일 1.2m(18켜) 표준, 최대 1.5m', '줄눈 10mm 밀실 충전, 통줄눈 금지'] },
      { t: '인방보 걸침',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="20" width="260" height="110" class="bx"/><rect x="100" y="66" width="100" height="64" class="bx2"/>' +
          '<rect x="60" y="50" width="180" height="16" class="bx3"/>' +
          '<text x="150" y="44" text-anchor="middle" class="s2 b">인방보</text><text x="150" y="104" text-anchor="middle" class="s2">개구부</text>' +
          '<text x="58" y="88" text-anchor="middle" class="s2 r">200 이상</text><text x="242" y="88" text-anchor="middle" class="s2 r">200 이상</text>' +
          '</svg>',
        pts: ['양쪽 벽체 200mm 이상 걸침', '벽돌 보강보로 중간 일체화'] },
      { t: '테두리보 설치',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="110" y="20" width="50" height="40" class="conc"/><rect x="120" y="60" width="30" height="80" class="bx2"/>' +
          '<text x="100" y="44" text-anchor="end" class="s2 b">테두리보</text>' +
          '<text x="170" y="34" class="s2 r">춤 ≥ 1.5t</text><text x="170" y="56" class="s2">폭 ≥ t</text>' +
          '<text x="160" y="106" class="s2">내력벽 t</text><text x="170" y="134" class="s2">주근 Φ9~12</text>' +
          '</svg>',
        pts: ['폭 = 벽두께 이상', '춤 = 벽두께 1.5배 이상, 주근 Φ9~12mm'] },
      { t: '시공 후 보양·보수',
        steps: ['쌓기 후 충격·하중 금지', '우천·한중 보양 (동해 방지)', '0.2mm 이상 균열 보수'] }
    ] }
  ],
  end: '조적벽 균열은 침하·응력집중·건조수축이 원인이므로 테두리보·인방보 일체화와 쌓기 기준으로 예방'
},
64: {
  ov: ['① 백화는 가용성 염류가 침투수에 녹아 표면 이동 후 CaCO₃ 흰 결정으로 석출되는 현상', '② 물·염류·증발통로 중 물의 침투 차단 중심으로 재료·시공·환경 대책 수립'],
  tree: { h: '백화 원인', cols: [
      { h: '재료', k: ['흡수율 큰 벽돌', '염분 함유 모래', '시멘트량 과다'] },
      { h: '시공', k: ['줄눈 미충전·균열', '우중·한중 시공', '상부 개방 방치'] },
      { h: '환경', k: ['북측·그늘', '습윤 지속', '차양 부재'] }],
    to: '물 침투 차단 → 염류 용출·석출 억제' },
  blocks: [
    { h: 'Mechanism·종류', subs: [
      { t: '백화 발생 Mechanism',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="110" y="20" width="60" height="110" class="bx2"/>' +
          '<line x1="40" y1="44" x2="104" y2="60" class="ar"/><line x1="140" y1="100" x2="180" y2="100" class="ar"/>' +
          '<circle cx="186" cy="80" r="4" class="dotf"/><circle cx="186" cy="94" r="4" class="dotf"/><circle cx="186" cy="108" r="4" class="dotf"/>' +
          '<text x="20" y="30" class="s2 bl">빗물 침투</text><text x="140" y="146" text-anchor="middle" class="s2">염류 용해</text>' +
          '<text x="196" y="60" class="s2 r">CaCO₃ 석출</text><text x="196" y="124" class="s2">증발</text>' +
          '</svg>',
        pts: ['Ca(OH)₂ + CO₂ → CaCO₃ (흰 결정)', '물 + 염류 + 증발통로 3조건'] },
      { t: '1차·2차 백화',
        box: [ { h: '1차 백화', k: ['시공 중 모르타르 보유수', '물로 제거 가능'] }, { h: '2차 백화', k: ['사용 중 빗물 침투', '균열·줄눈 불량부 반복'] } ],
        to: '2차 백화 방지 → 외부수 침투 차단' }
    ] },
    { h: '방지대책 (시공 전·중·후)', subs: [
      { t: '재료 선정',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="130" x2="280" y2="130" class="ln"/><line x1="40" y1="130" x2="40" y2="14" class="ln"/>' +
          '<rect x="80" y="90" width="40" height="40" class="bx3"/><rect x="180" y="40" width="40" height="90" class="bx2"/>' +
          '<line x1="40" y1="78" x2="280" y2="78" class="rd dash"/>' +
          '<text x="50" y="24" class="s2">흡수율</text><text x="230" y="70" class="s2 r">10% 이하</text>' +
          '<text x="100" y="146" text-anchor="middle" class="s2">1종 벽돌</text><text x="200" y="146" text-anchor="middle" class="s2">불량</text>' +
          '</svg>',
        pts: ['점토벽돌 1종 흡수율 10% 이하', '염분 없는 모래·물 사용'] },
      { t: '빗물 흐름 차단',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="100" y="50" width="60" height="90" class="bx2"/><path d="M84,50 L176,50 L176,36 L84,42 Z" class="bx3"/>' +
          '<line x1="84" y1="42" x2="84" y2="56" class="rd"/>' +
          '<line x1="60" y1="60" x2="60" y2="96" class="ar"/>' +
          '<text x="186" y="40" class="s2 b">두겁</text><text x="120" y="24" class="s2">구배</text>' +
          '<text x="20" y="116" class="s2 r">물끊기</text><text x="170" y="110" class="s2">벽체</text>' +
          '</svg>',
        pts: ['차양·두겁·창대 구배 설계', '물끊기로 벽면 빗물 흐름 차단'] },
      { t: '줄눈 충전·보양',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="60" width="120" height="80" class="bx2"/><line x1="60" y1="86" x2="180" y2="86" class="ln2"/>' +
          '<line x1="60" y1="112" x2="180" y2="112" class="ln2"/>' +
          '<path d="M50,64 L50,50 L190,50 L190,64" class="bl"/>' +
          '<text x="120" y="36" text-anchor="middle" class="s2 bl">비닐 덮기</text>' +
          '<text x="190" y="100" class="s2">줄눈 밀실 충전</text><text x="190" y="126" class="s2 r">방수제 혼입</text>' +
          '</svg>',
        pts: ['줄눈 밀실 충전, 방수제 혼입', '작업 중단 시 벽 상부 비닐 덮기'] },
      { t: '시공 후 처리',
        steps: ['충분 건조 후 실리콘계 발수제', '발생 시 마른 솔·물세척', '잔류 시 묽은 염산 → 즉시 물세척'] }
    ] }
  ],
  end: '백화는 물·염류·증발통로가 함께 있어야 생기므로 물의 침투 차단 중심 대책으로 미관·내구성 확보'
},
65: {
  ov: ['① 타일 하자는 박리·탈락·균열·백화·동해 등, 외벽 탈락은 인명사고로 직결되는 중대하자', '② Open time·붙임 모르타르 두께 관리와 붙임 전·중·후 단계별 관리·접착력 시험'],
  tree: { h: '하자 원인', cols: [
      { h: '설계', k: ['E.J·C.J 미반영', '줄눈나누기 미흡', '타일 선정 오류'] },
      { h: '재료', k: ['흡수율 부적합', '뒷굽 얕은 타일', '접착제 불량'] },
      { h: '시공', k: ['Open time 초과', '두께·배합 불량', '두들김 부족'] }],
    to: '붙임 전·중·후 관리로 박리·탈락 방지' },
  blocks: [
    { h: '붙임 전', subs: [
      { t: '줄눈나누기·바탕',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="20" width="180" height="110" class="bx"/>' +
          '<line x1="66" y1="20" x2="66" y2="130" class="ln2"/><line x1="102" y1="20" x2="102" y2="130" class="ln2"/>' +
          '<line x1="174" y1="20" x2="174" y2="130" class="ln2"/><line x1="30" y1="56" x2="210" y2="56" class="ln2"/><line x1="30" y1="92" x2="210" y2="92" class="ln2"/>' +
          '<line x1="138" y1="14" x2="138" y2="136" class="rd"/>' +
          '<text x="220" y="40" class="s2 r">신축줄눈</text><text x="220" y="64" class="s2">= 바탕 E.J</text>' +
          '<text x="220" y="110" class="s2">온장 배치</text>' +
          '</svg>',
        pts: ['줄눈나누기로 온장 배치', '바탕 평활도 확보, 흡수 바탕 물축임'] },
      { t: '부위별 흡수율',
        box: [ { h: '자기질', k: ['3% 이하'] }, { h: '석기질', k: ['5% 이하'] }, { h: '도기질', k: ['18% 이하', '외부 사용 금지'] } ],
        to: '흡수율 적합 타일로 동해·백화 방지' }
    ] },
    { h: '붙임 중', subs: [
      { t: 'Open time 준수',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="124" x2="280" y2="124" class="ln"/><line x1="40" y1="124" x2="40" y2="14" class="ln"/>' +
          '<path d="M40,34 L140,40 Q180,48 260,110" class="rd"/><line x1="140" y1="20" x2="140" y2="124" class="bl dash"/>' +
          '<text x="50" y="24" class="s2">접착강도</text><text x="280" y="142" text-anchor="end" class="s2">시간</text>' +
          '<text x="140" y="142" text-anchor="middle" class="s2 bl">15분</text><text x="200" y="56" class="s2 r">피막 형성</text>' +
          '</svg>',
        pts: ['압착 1회 1.2㎡ 이하 / 15분 이내', '피막 생기면 긁어내고 재도포'] },
      { t: '공법별 두께',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="20" width="40" height="110" class="conc"/><rect x="80" y="20" width="18" height="110" class="bx3"/>' +
          '<rect x="98" y="20" width="12" height="110" class="bx2"/>' +
          '<text x="60" y="146" text-anchor="middle" class="s2">바탕</text>' +
          '<text x="130" y="40" class="s2">붙임 모르타르</text><text x="130" y="76" class="s2">타일</text>' +
          '<text x="130" y="112" class="s2 r">압착 5~7mm</text>' +
          '</svg>',
        pts: ['떠붙임 12~24 / 압착 5~7mm', '접착제 3~5mm + 충분한 두들김'] }
    ] },
    { h: '붙임 후', subs: [
      { t: '보양·검사',
        steps: ['직사광선·강풍·동해 보양', '2주 후 타음검사 전면', '4주 후 접착력 시험'] },
      { t: '접착력 시험',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="110" width="200" height="20" class="conc"/><rect x="100" y="96" width="60" height="14" class="bx2"/>' +
          '<rect x="110" y="50" width="40" height="46" class="bx"/><line x1="130" y1="48" x2="130" y2="16" class="ar"/>' +
          '<text x="140" y="26" class="s2">인장</text><text x="164" y="76" class="s2">시험기</text>' +
          '<text x="236" y="56" class="s2 r">0.39MPa↑</text><text x="40" y="146" class="s2">200㎡당 1회</text>' +
          '</svg>',
        pts: ['접착력 0.39MPa 이상', '200㎡당 1회 (공동주택 10호당 1호)'] }
    ] }
  ],
  end: '타일 하자는 Open time·두께·신축줄눈 관리 불량이 주원인이므로 단계별 관리와 접착력 시험으로 탈락 방지'
},
66: {
  ov: ['① 석재는 천연재료로 원석 물성 편차가 크고 Saw Cutting·Burner 가공 중 결함 발생', '② 채석 단계부터 결함 원인 파악, 가공 전·중·후 대책으로 하자 최소화'],
  tree: { h: '결함 원인', cols: [
      { h: '원석 물성', k: ['강도 부족', '절리·결 방향'] },
      { h: 'Cutting 관리', k: ['절단속도 부적정', '세척 불량'] },
      { h: '가공 후', k: ['Burner 후 급냉', '철선 결속·충격'] }],
    to: '가공 전·중·후 단계별 결함 방지 관리' },
  blocks: [
    { h: '결함 종류·원인', subs: [
      { t: '결함 종류',
        box: [ { h: '구조적', k: ['균열', '파손', '박리'] }, { h: '형상적', k: ['치수오차', '비틀림'] }, { h: '외관적', k: ['녹 발생', '변색'] } ],
        to: '구조·형상·외관 결함 구분 관리' },
      { t: '원석 강도 부족',
        fig: '<svg viewBox="0 0 300 150">' +
          '<path d="M40,70 L200,70 L240,50 L80,50 Z" class="bx2"/><rect x="40" y="70" width="160" height="30" class="bx2"/>' +
          '<line x1="140" y1="14" x2="140" y2="56" class="ar"/>' +
          '<path d="M120,72 L132,86 L124,100" class="rd"/><path d="M196,72 L200,84" class="rd"/>' +
          '<text x="150" y="26" class="r">P</text><text x="80" y="124" class="s2 r">균열</text>' +
          '<text x="206" y="118" class="s2">모서리 파손</text><text x="248" y="62" class="s2">결</text>' +
          '</svg>',
        pts: ['절리·결 방향 하중 → 응력집중', '균열·모서리 파손'] }
    ] },
    { h: '방지대책 (가공 전·중·후)', subs: [
      { t: '가공 전 점검',
        box: [ { h: '채석장', k: ['원석 강도·흡수율', '결 확인'] }, { h: '가공장', k: ['가공기술', '생산능력'] } ],
        to: 'Shop Dwg·BIM 정밀치수, 공장 가공률 확대' },
      { t: 'Saw Cutting 관리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="104" width="200" height="24" class="bx2"/><circle cx="140" cy="72" r="30" class="ln2"/>' +
          '<line x1="110" y1="20" x2="40" y2="20" class="ar"/>' +
          '<line x1="186" y1="44" x2="186" y2="80" class="bl dash"/>' +
          '<text x="140" y="76" text-anchor="middle" class="s2">Saw</text><text x="120" y="24" class="s2">진행방향</text>' +
          '<text x="196" y="64" class="s2 bl">살수</text><text x="250" y="122" class="s2">원석</text>' +
          '</svg>',
        pts: ['절단속도 준수, 톱날 마모 시 교체', '절단 후 고압 세척 (녹·변색 방지)'] },
      { t: 'Burner 가공',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="100" width="180" height="20" class="bx2"/>' +
          '<rect x="60" y="62" width="10" height="20" class="bx"/><rect x="115" y="62" width="10" height="20" class="bx"/><rect x="170" y="62" width="10" height="20" class="bx"/>' +
          '<line x1="20" y1="82" x2="20" y2="100" class="ln2"/>' +
          '<text x="40" y="50" class="s2">Burner</text><text x="220" y="94" class="s2 r">30~40mm</text>' +
          '<text x="120" y="140" text-anchor="middle" class="s2">1,800~2,500℃</text><text x="220" y="120" class="s2 bl">자연건조</text>' +
          '</svg>',
        pts: ['가공거리 30~40mm 유지', '급냉 금지 → 자연건조'] },
      { t: '운반·보관',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="60" width="180" height="30" class="bx2"/>' +
          '<rect x="56" y="90" width="14" height="14" class="bx3"/><rect x="190" y="90" width="14" height="14" class="bx3"/>' +
          '<line x1="100" y1="56" x2="100" y2="94" class="bl"/><line x1="160" y1="56" x2="160" y2="94" class="bl"/>' +
          '<text x="40" y="126" class="s2">고임목</text><text x="130" y="44" text-anchor="middle" class="s2 bl">PVC 밴드</text>' +
          '<text x="228" y="70" class="s2">모서리 완충</text>' +
          '</svg>',
        pts: ['철선 대신 PVC 밴드 (녹 방지)', '가공 후 6면 발수제 도포'] }
    ] }
  ],
  end: '석재 가공 결함은 원석 물성·Cutting·급냉이 원인이므로 채석부터 가공 전·중·후 관리로 하자 최소화'
},
67: {
  ov: ['① 모르타르 바름은 초벌·재벌·정벌 순으로 얇게 여러 번 바르는 공법, 균열은 마감 품질 저하', '② 잉여수 증발 건조수축이 주원인 → 배합·바탕·양생 단계별 대책 수립'],
  tree: { h: '균열 원인', cols: [
      { h: '재료·배합', k: ['단위수량 과다', '시멘트량 과다', '골재 입도 불량'] },
      { h: '환경', k: ['급격한 증발', '직사광선·통풍', '동해'] },
      { h: '바탕·구조', k: ['바탕 흡수', '이질재 접합부', '바탕층 거동'] }],
    to: '건조수축 억제·바탕 처리·습윤 양생 관리' },
  blocks: [
    { h: '시공 절차·균열 Mechanism', subs: [
      { t: '바름 공정',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="20" width="40" height="110" class="conc"/><rect x="80" y="20" width="14" height="110" class="bx3"/>' +
          '<rect x="94" y="20" width="12" height="110" class="bx2"/><rect x="106" y="20" width="8" height="110" class="bx"/>' +
          '<text x="60" y="146" text-anchor="middle" class="s2">바탕</text>' +
          '<text x="130" y="40" class="s2">초벌 (긁어 둠)</text><text x="130" y="76" class="s2">재벌 (고름질)</text>' +
          '<text x="130" y="112" class="s2">정벌</text><text x="20" y="14" class="s2 bl">물축임</text>' +
          '</svg>',
        pts: ['초벌 후 충분 방치 → 균열 유도', '1회 얇게, 두께 균일'] },
      { t: '건조수축 Mechanism',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="90" width="240" height="30" class="conc"/><rect x="30" y="64" width="240" height="26" class="bx3"/>' +
          '<line x1="100" y1="76" x2="60" y2="76" class="ar"/><line x1="200" y1="76" x2="240" y2="76" class="ar"/>' +
          '<path d="M150,64 L146,76 L152,90" class="rd"/><line x1="120" y1="56" x2="120" y2="24" class="bl dash"/>' +
          '<text x="128" y="30" class="s2 bl">잉여수 증발</text><text x="150" y="140" text-anchor="middle" class="s2">바탕 구속</text>' +
          '<text x="166" y="54" class="s2 r">균열</text>' +
          '</svg>',
        pts: ['체적 감소 + 바탕 구속', '인장응력 > 인장강도 → 균열'] }
    ] },
    { h: '균열 방지대책', subs: [
      { t: '시공 전: 배합·바탕',
        box: [ { h: '배합', k: ['W/C 60% 이내', '압축강도 21MPa 이상', '전용 혼화제'] }, { h: '바탕', k: ['청소·평탄화', '1일 전 살수'] } ],
        to: '최적 배합 + 흡수 조절로 건조수축 억제' },
      { t: '균열 예상부 보강',
        fig: '<svg viewBox="0 0 300 150">' +
          '<path d="M30,20 L200,20 L200,80 L130,80 L130,130 L30,130 Z" class="ln"/>' +
          '<rect x="70" y="126" width="34" height="8" class="bx"/>' +
          '<path d="M118,68 L142,92 M126,66 L146,86 M114,76 L134,96" class="bl"/>' +
          '<text x="160" y="104" class="s2 bl">Wire mesh</text><text x="210" y="70" class="s2">코너부</text>' +
          '<text x="40" y="112" class="s2">개구부 모서리</text>' +
          '</svg>',
        pts: ['평면 변화부·개구부 모서리·코너', 'Metal Lath·Wire mesh 선설치'] },
      { t: '바닥 미장 두께',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="110" width="160" height="22" class="conc"/><rect x="30" y="100" width="160" height="10" class="bx3"/>' +
          '<rect x="30" y="76" width="160" height="24" class="bx2"/><rect x="30" y="52" width="160" height="24" class="bx"/>' +
          '<line x1="26" y1="40" x2="26" y2="110" class="rd"/>' +
          '<text x="198" y="68" class="s2">모르타르 40</text><text x="198" y="92" class="s2">경량기포 40</text>' +
          '<text x="198" y="112" class="s2">완충재</text><text x="40" y="34" class="s2 r">측면 완충재</text>' +
          '<text x="160" y="34" class="s2 bl">7mm/3m</text>' +
          '</svg>',
        pts: ['마감 40mm 이상, 평활도 7mm/3m', '측면 완충재로 거동 흡수'] },
      { t: '시공 후 양생·보수',
        steps: ['5℃ 이상 유지·습윤 양생', '초기 3일 출입금지·진동 차단', '0.2mm 이상 V-cut + 충전'] }
    ] }
  ],
  end: '모르타르 균열은 잉여수 증발 건조수축이 주원인이므로 배합·바탕·보강·양생 단계별 관리로 품질 확보'
},
68: {
  ov: ['① 도료는 전색제·안료·용제·첨가제로 구성, 도장 하자는 들뜸·백화·균열·흘러내림 등', '② 바탕·도료·시공·환경 복합 원인 → 건조 전·중·후 단계별 대책으로 마감 품질 확보'],
  tree: { h: '하자 원인', cols: [
      { h: '바탕', k: ['함수율 8% 초과', 'pH 9 초과', '레이턴스·유분'] },
      { h: '시공', k: ['희석제 과다', '건조시간 부족', '도막두께 불균일'] },
      { h: '환경', k: ['5℃ 이하 저온', '습도 85% 이상', '강풍·우천'] }],
    to: '바탕·환경 조건 확인 후 공정별 도장 관리' },
  blocks: [
    { h: '도료 구성·도장 공정', subs: [
      { t: '구성요소',
        box: [ { h: '도막 형성', k: ['전색제 (수지)'] }, { h: '색·은폐', k: ['안료'] }, { h: '보조', k: ['용제·희석제', '첨가제'] } ],
        to: '전색제 + 안료 + 용제 + 첨가제' },
      { t: '도장 공정',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="20" width="50" height="110" class="conc"/><rect x="90" y="20" width="8" height="110" class="bx3"/>' +
          '<rect x="98" y="20" width="8" height="110" class="bx2"/><rect x="106" y="20" width="8" height="110" class="bx"/>' +
          '<text x="65" y="146" text-anchor="middle" class="s2">바탕</text>' +
          '<text x="130" y="40" class="s2">하도 (Primer)</text><text x="130" y="76" class="s2">퍼티·중도</text>' +
          '<text x="130" y="112" class="s2">상도</text>' +
          '</svg>',
        pts: ['동일 제조사 시스템 도료 적용', '층간 건조시간 준수'] }
    ] },
    { h: '방지대책 (건조 전·중·후)', subs: [
      { t: '바탕처리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="20" width="120" height="110" class="bx"/><rect x="170" y="50" width="40" height="50" class="bx2"/>' +
          '<line x1="170" y1="75" x2="150" y2="75" class="ln2"/>' +
          '<text x="190" y="40" text-anchor="middle" class="s2">측정기</text>' +
          '<text x="218" y="70" class="s2 r">함수율 8%↓</text><text x="218" y="96" class="s2 r">pH 9↓</text>' +
          '<text x="90" y="80" text-anchor="middle" class="s2">레이턴스 제거</text>' +
          '</svg>',
        pts: ['레이턴스·유분·먼지 제거', '함수율 8%·pH 9 이하 확인'] },
      { t: '시공 환경',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="124" x2="280" y2="124" class="ln"/><line x1="40" y1="124" x2="40" y2="14" class="ln"/>' +
          '<line x1="90" y1="14" x2="90" y2="124" class="rd dash"/><line x1="40" y1="44" x2="280" y2="44" class="rd dash"/>' +
          '<text x="50" y="26" class="s2">습도</text><text x="280" y="142" text-anchor="end" class="s2">기온</text>' +
          '<text x="90" y="142" text-anchor="middle" class="s2 r">5℃</text><text x="236" y="38" class="s2 r">85%</text>' +
          '<text x="170" y="90" text-anchor="middle" class="s2 bl">도장 가능</text>' +
          '</svg>',
        pts: ['5℃ 이하·습도 85% 이상 중지', '우천·강풍 시 도장 중지'] },
      { t: '스프레이 도장',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="220" y="14" width="10" height="122" class="conc"/>' +
          '<rect x="40" y="62" width="40" height="20" class="bx"/><line x1="80" y1="72" x2="214" y2="72" class="ar"/>' +
          '<line x1="80" y1="100" x2="220" y2="100" class="ln2"/>' +
          '<text x="150" y="120" text-anchor="middle" class="s2 r">30cm 내외</text><text x="150" y="60" text-anchor="middle" class="s2">직각 유지</text>' +
          '<text x="240" y="40" class="s2 bl">1/3 겹침</text><text x="40" y="54" class="s2">Gun</text>' +
          '</svg>',
        pts: ['도장면 거리 30cm 내외 직각', '무늬폭 1/3 겹침, 이음부 최소화'] },
      { t: '건조 후 관리',
        steps: ['5℃ 이상 유지·방풍막', 'Cross-Cut Test (1~2mm 격자)', '박리 면적 0~5등급 판정'] }
    ] }
  ],
  end: '도장 하자는 바탕 함수율·환경·도막 관리 불량이 원인이므로 건조 전·중·후 단계별 관리로 품질 확보'
},
69: {
  ov: ['① 방수공법은 아스팔트·시트·도막·시멘트액체·복합·벤토나이트 등으로 다양', '② 부위별 요구성능·구조체 거동·바탕·환경·유지관리를 종합 검토 후 선정'],
  tree: { h: '선정 고려사항', cols: [
      { h: '부위·바탕', k: ['지붕·지하·실내', '구조체 거동', '바탕 함수율'] },
      { h: '환경·사용', k: ['노출·보행', '수압·자외선', '녹화 (방근)'] },
      { h: '시공·관리', k: ['시공성·공기', '보수 용이성', '경제성·LCC'] }],
    to: '부위·환경에 맞는 공법 선정으로 반복 누수 방지' },
  blocks: [
    { h: '방수공법 선정 시 고려사항', subs: [
      { t: '부위별 적용',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="30" width="120" height="110" class="ln"/><line x1="60" y1="96" x2="180" y2="96" class="ln2"/>' +
          '<line x1="20" y1="96" x2="280" y2="96" class="ln2 dash"/>' +
          '<rect x="60" y="24" width="120" height="6" class="bx3"/><rect x="100" y="60" width="40" height="6" class="bx3"/>' +
          '<text x="188" y="30" class="s2">지붕: 복합·시트</text><text x="188" y="66" class="s2">실내: 도막</text>' +
          '<text x="188" y="126" class="s2">지하: 외방수</text><text x="24" y="90" class="s2">GL</text>' +
          '</svg>',
        pts: ['지붕: 노출·자외선 → 복합·시트', '지하: 수압 → 벤토나이트·외방수'] },
      { t: '구조체 거동',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="80" width="110" height="40" class="conc"/><rect x="160" y="80" width="110" height="40" class="conc"/>' +
          '<path d="M30,76 L140,76 Q150,60 160,76 L270,76" class="bl"/>' +
          '<line x1="120" y1="130" x2="90" y2="130" class="ar"/><line x1="180" y1="130" x2="210" y2="130" class="ar"/>' +
          '<text x="150" y="44" text-anchor="middle" class="s2 bl">방수층 신장</text>' +
          '<text x="150" y="146" text-anchor="middle" class="s2">균열·거동</text><text x="40" y="66" class="s2">방수층</text>' +
          '</svg>',
        pts: ['균열·신축 → 신장률 큰 재료', '시멘트액체 방수는 균열 추종 불가'] },
      { t: '사용 조건',
        box: [ { h: '보행', k: ['누름층 시공'] }, { h: '녹화', k: ['방근층 추가'] }, { h: '노출', k: ['내후성·자외선'] } ],
        to: '사용조건별 보호층·방근층 계획' }
    ] },
    { h: '시공 시 유의사항', subs: [
      { t: '바탕·환경 조건',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="80" width="240" height="40" class="conc"/><line x1="30" y1="76" x2="270" y2="76" class="bl"/>' +
          '<text x="40" y="66" class="s2 bl">프라이머 균일</text>' +
          '<text x="150" y="140" text-anchor="middle" class="s2 r">함수율 8~10% 이하</text>' +
          '<text x="190" y="40" class="s2 r">5℃ 이상</text><text x="190" y="66" class="s2">평탄 확보</text>' +
          '</svg>',
        pts: ['바탕 함수율 8~10% 이하·평탄', '기온 5℃ 이상, 프라이머 균일'] },
      { t: '취약부 선보강',
        fig: '<svg viewBox="0 0 300 150">' +
          '<path d="M40,20 L40,110 L260,110" class="ln"/><path d="M48,30 L48,102 L120,102" class="rd"/>' +
          '<rect x="190" y="110" width="30" height="24" class="bx2"/>' +
          '<text x="60" y="50" class="s2 r">코너 보강</text><text x="205" y="98" text-anchor="middle" class="s2">드레인</text>' +
          '<text x="184" y="140" text-anchor="end" class="s2">시트 겹침 100↑</text>' +
          '</svg>',
        pts: ['드레인·코너·관통부 선보강', '시트 겹침 100mm 이상'] },
      { t: '검사·유지관리',
        steps: ['담수시험 48시간', '누름층·보호재 시공', '유지관리 매뉴얼·하자 이력'] }
    ] }
  ],
  end: '방수공법은 부위·구조체 거동·환경·유지관리를 종합 검토하여 선정해야 반복 누수 하자 방지'
},
70: {
  ov: ['① 시트방수는 합성고분자·개량아스팔트 등 1~3mm 시트를 바탕에 부착해 방수층 형성', '② 하자 대부분 이음부·취약부에서 발생 → 공법별 이음 일체화·보강 관리'],
  tree: { h: '시트 종류·부착', cols: [
      { h: '합성고분자계', k: ['가황 고무계', '비가황 고무계', '염화비닐수지계'] },
      { h: '개량아스팔트', k: ['아스팔트+고무·수지', '토치 가열 부착'] },
      { h: '부착방식', k: ['전면 접착', '부분 접착', '기계적 고정'] }],
    to: '종류별 이음·취약부 관리가 하자방지 핵심' },
  blocks: [
    { h: '부착공법 (Process)', subs: [
      { t: '부착 공정',
        steps: ['바탕처리 (함수율 10% 이내)', '프라이머 균일 도포', '접착제 압착 / 토치 용융', '취약부 보강·이음 처리'] },
      { t: '토치 가열 부착',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="100" width="240" height="30" class="conc"/>' +
          '<path d="M30,96 L150,96 Q190,96 210,60" class="bl"/>' +
          '<line x1="250" y1="40" x2="196" y2="88" class="ar"/>' +
          '<text x="250" y="30" class="s2 r">토치</text><text x="204" y="56" text-anchor="end" class="s2">시트 이면</text>' +
          '<text x="40" y="86" class="s2 bl">용융 부착</text><text x="150" y="146" text-anchor="middle" class="s2">바탕 균일 가열</text>' +
          '</svg>',
        pts: ['시트 이면·바탕 균일 가열', '겹침 길이·폭 100mm 이상'] }
    ] },
    { h: '하자방지 대책', subs: [
      { t: '이음 정밀 시공',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="40" x2="90" y2="40" class="ln"/><line x1="60" y1="34" x2="130" y2="34" class="ln"/>' +
          '<line x1="170" y1="40" x2="230" y2="40" class="ln"/><line x1="230" y1="40" x2="280" y2="40" class="ln"/><line x1="210" y1="34" x2="250" y2="34" class="bl"/>' +
          '<line x1="20" y1="110" x2="80" y2="110" class="ln"/><line x1="80" y1="110" x2="140" y2="110" class="ln"/>' +
          '<text x="75" y="64" text-anchor="middle" class="s2">겹침</text><text x="225" y="64" text-anchor="middle" class="s2">보강 맞대기</text>' +
          '<text x="80" y="134" text-anchor="middle" class="s2">맞대기</text><text x="170" y="116" class="s2 r">겹침 100 이상</text>' +
          '</svg>',
        pts: ['겹침 100mm 이상, 접착강도 확보', '현장 맞춤 이음방식 선정'] },
      { t: '인장·주름 금지',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="60" x2="120" y2="60" class="ln"/><line x1="70" y1="40" x2="20" y2="40" class="ar dash"/><line x1="70" y1="40" x2="120" y2="40" class="ar dash"/>' +
          '<path d="M160,60 L200,60 Q215,40 230,60 L280,60" class="ln"/>' +
          '<text x="70" y="26" text-anchor="middle" class="s2">인장력</text><text x="70" y="90" text-anchor="middle" class="s2 r">(X)</text>' +
          '<text x="215" y="90" text-anchor="middle" class="s2 r">Air pocket</text>' +
          '</svg>',
        pts: ['시트 인장·주름 없이 부착', '들뜸 (Air pocket) 방지'] },
      { t: '취약부 보강',
        fig: '<svg viewBox="0 0 300 150">' +
          '<path d="M30,20 L30,110 L140,110" class="ln"/><path d="M38,40 L38,102 L100,102" class="rd"/>' +
          '<path d="M170,110 L220,110 L220,130 L240,130 L240,110 L280,110" class="ln"/><line x1="196" y1="102" x2="264" y2="102" class="rd"/>' +
          '<text x="50" y="60" class="s2 r">모서리 300</text><text x="230" y="90" text-anchor="middle" class="s2 r">200</text>' +
          '<text x="230" y="146" text-anchor="middle" class="s2">Drain</text><text x="60" y="134" class="s2">보강시트</text>' +
          '</svg>',
        pts: ['모서리·관통부 300mm 보강', 'Drain 주위 200mm 보강'] },
      { t: '물흐름 방향 겹침',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="40" x2="160" y2="80" class="bl"/><line x1="140" y1="70" x2="280" y2="110" class="ln"/>' +
          '<line x1="60" y1="24" x2="120" y2="40" class="ar"/>' +
          '<text x="130" y="26" class="s2 bl">물흐름</text><text x="20" y="74" class="s2">위쪽 시트</text>' +
          '<text x="160" y="136" class="s2">아래쪽 시트</text>' +
          '</svg>',
        pts: ['위쪽 시트가 아래쪽 위로 겹침', '롤은 세워 그늘에 보관'] }
    ] }
  ],
  end: '시트방수 하자는 이음부·취약부에 집중되므로 겹침 100mm·보강·물흐름 방향 관리로 수밀성 확보'
},
71: {
  ov: ['① 도심지 지하구조물은 높은 지하수위·수압·부력으로 누수에 취약', '② 누수는 철근부식·내구성 저하를 유발 → 원인을 물과 틈으로 나누어 차단'],
  tree: { h: '누수 원인', cols: [
      { h: '물', k: ['지하수 처리 미흡', '지하수위 변동', '결로수 처리 미흡'] },
      { h: '틈', k: ['Cold Joint', '지수판 누락', 'Sleeve 미처리'] },
      { h: '보호·관리', k: ['되메우기 손상', '보호판 누락', '균열 방치'] }],
    to: '물은 배수·저감, 틈은 지수·밀실로 대응' },
  blocks: [
    { h: '물 (지하수·결로수) 대책', subs: [
      { t: '지하수 처리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="20" width="160" height="110" class="ln"/><rect x="52" y="32" width="136" height="86" class="bl dash"/>' +
          '<rect x="40" y="20" width="16" height="16" class="bx3"/><rect x="184" y="114" width="16" height="16" class="bx3"/>' +
          '<text x="120" y="80" text-anchor="middle" class="s2">최하층</text><text x="208" y="44" class="s2 bl">유공관</text>' +
          '<text x="208" y="126" class="s2 r">집수정+펌프</text><text x="40" y="146" class="s2">차수벽 병행</text>' +
          '</svg>',
        pts: ['기초 하부 유공관 배설', '강제배수·자동수위조절 펌프'] },
      { t: '결로수 처리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="14" width="14" height="110" class="conc"/><rect x="60" y="14" width="14" height="96" class="bx2"/>' +
          '<rect x="30" y="124" width="240" height="14" class="conc"/><line x1="74" y1="116" x2="260" y2="116" class="bl dash"/>' +
          '<text x="84" y="30" class="s2">블록벽 이격</text><text x="150" y="104" class="s2 bl">배수판</text>' +
          '<text x="84" y="60" class="s2">강제환기</text>' +
          '</svg>',
        pts: ['블록벽 이격시공·배수판', '결로수 바닥배수 → 집수정 유도'] },
      { t: '외벽 방수 立上',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="120" y="20" width="20" height="120" class="conc"/><line x1="20" y1="70" x2="120" y2="70" class="ln"/>' +
          '<line x1="116" y1="44" x2="116" y2="140" class="rd"/><rect x="100" y="76" width="10" height="64" class="bx2"/>' +
          '<text x="24" y="64" class="s2">GL</text><text x="150" y="44" class="s2 r">GL+300 이상</text>' +
          '<text x="150" y="100" class="s2">외방수</text><text x="20" y="110" class="s2">보호판</text>' +
          '</svg>',
        pts: ['수위 변동 고려 GL+300mm 이상', '보호판, 되메우기 골재 20mm 이하'] }
    ] },
    { h: '틈 (관통·이음·균열) 대책', subs: [
      { t: '관통 Sleeve',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="130" y="14" width="40" height="122" class="conc"/><rect x="60" y="64" width="180" height="22" class="bx2"/>' +
          '<rect x="140" y="58" width="6" height="34" class="bx3"/><rect x="154" y="58" width="6" height="34" class="bx3"/>' +
          '<text x="40" y="44" class="s2">외부</text><text x="230" y="44" class="s2">내부</text>' +
          '<text x="60" y="112" class="s2">Sleeve</text><text x="176" y="112" class="s2 r">지수링</text>' +
          '</svg>',
        pts: ['Sleeve 선매립 + 수팽창 지수링', '타설 시 밀림·변형 방지'] },
      { t: '이음부 지수판',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="14" width="30" height="100" class="conc"/><rect x="60" y="114" width="200" height="24" class="conc"/>' +
          '<line x1="75" y1="90" x2="75" y2="130" class="rd"/><line x1="70" y1="124" x2="180" y2="124" class="rd"/>' +
          '<text x="100" y="60" class="s2 r">지수판</text><text x="110" y="104" class="s2">100mm 겹침</text>' +
          '<text x="190" y="104" class="s2">이어치기</text>' +
          '</svg>',
        pts: ['지수판 겹침 100mm 이상', '주위 이물질 제거·다짐 철저'] },
      { t: '타설·균열 관리',
        steps: ['이어치기 25℃ 초과 2.0h / 이하 2.5h', '균열부 V-cut + 에폭시·우레탄 주입', '누수 점검·배면 주입'] }
    ] }
  ],
  end: '지하구조물 누수는 물과 틈의 결합이므로 배수·저감과 지수·밀실 시공으로 내구성 확보'
},
72: {
  ov: ['① 지붕층 방수는 자외선·온도변화·강우에 직접 노출되어 열화·취약부 누수가 가장 많은 부위', '② 설계·재료·시공·양생 고려사항 반영, 하자원인 사전 제거로 수밀성 확보'],
  tree: { h: '시공하자 원인', cols: [
      { h: '바탕', k: ['함수율 과다', '레이턴스·요철'] },
      { h: '취약부·이음', k: ['드레인 보강 누락', '겹침 부족', '역방향 겹침'] },
      { h: '누름층·환경', k: ['신축줄눈 미설치', '저온·강우 시공', '양생 중 보행'] }],
    to: '바탕·취약부·누름층 관리로 들뜸·파단·누수 방지' },
  blocks: [
    { h: '시공 시 고려사항', subs: [
      { t: '구배·드레인',
        fig: '<svg viewBox="0 0 300 150">' +
          '<path d="M30,60 L250,96" class="ln"/><rect x="30" y="20" width="14" height="40" class="conc"/>' +
          '<rect x="250" y="96" width="24" height="30" class="bx2"/><line x1="90" y1="56" x2="170" y2="70" class="ar"/>' +
          '<text x="80" y="40" class="s2 r">구배 1/100~1/50</text><text x="262" y="142" text-anchor="middle" class="s2">드레인</text>' +
          '<text x="20" y="100" class="s2">파라펫</text>' +
          '</svg>',
        pts: ['구배 1/100~1/50 확보', '드레인 수량·위치·Level 확인'] },
      { t: '재료·바탕 조건',
        box: [ { h: '재료', k: ['부착성·신장률', '내후성'] }, { h: '바탕', k: ['함수율 8~10% 이하', '기온 5℃ 이상'] } ],
        to: '노출 조건에 맞는 재료 + 건조 바탕' },
      { t: '하자 Mechanism',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="100" width="240" height="34" class="conc"/>' +
          '<path d="M30,96 L110,96 Q150,50 190,96 L270,96" class="bl"/>' +
          '<line x1="150" y1="114" x2="150" y2="82" class="ar"/>' +
          '<text x="150" y="40" text-anchor="middle" class="s2 r">들뜸·부풀음</text><text x="196" y="124" class="s2">잔류수분</text>' +
          '<text x="30" y="84" class="s2">방수층</text><text x="196" y="80" class="s2">수증기압</text>' +
          '</svg>',
        pts: ['잔류수분 기화 → 수증기압 → 박리', '누름층 신축 → 방수층 파단'] }
    ] },
    { h: '방지대책 (시공 전·중·후)', subs: [
      { t: '취약부 보강',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="200" y="20" width="24" height="110" class="conc"/><line x1="30" y1="130" x2="200" y2="130" class="ln"/>' +
          '<path d="M196,46 L196,124 L120,124" class="rd"/><path d="M190,16 L230,16 L230,30" class="bl"/>' +
          '<text x="20" y="40" class="s2 b">치켜올림</text><text x="120" y="80" text-anchor="middle" class="s2 r">300 보강</text>' +
          '<text x="236" y="32" class="s2 bl">Cap</text><text x="236" y="70" class="s2">실링</text>' +
          '</svg>',
        pts: ['모서리·치켜올림 300mm 보강', '드레인 주위 200mm 보강'] },
      { t: '누름층 신축줄눈',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="20" width="200" height="110" class="bx"/>' +
          '<line x1="96" y1="20" x2="96" y2="130" class="rd"/><line x1="162" y1="20" x2="162" y2="130" class="rd"/><line x1="30" y1="75" x2="230" y2="75" class="rd"/>' +
          '<text x="238" y="50" class="s2 r">신축줄눈</text><text x="129" y="146" text-anchor="middle" class="s2">3m 내외</text>' +
          '<text x="238" y="100" class="s2">누름 Conc</text>' +
          '</svg>',
        pts: ['누름 Conc 신축줄눈 종횡 3m 내외', '누름층 균열 → 방수층 파단 방지'] },
      { t: '검사·양생',
        steps: ['담수시험 48시간', '보호층 시공', '보행·자재 적치 금지·동해 방지'] }
    ] }
  ],
  end: '지붕층 방수는 노출 환경이 가혹하므로 구배·취약부 보강·신축줄눈·담수시험으로 누수 예방'
},
73: {
  ov: ['① 옥상녹화는 구조체 상부에 토양·식재·배수계를 조성하는 공법, 방수·방근이 핵심요소', '② 방수·방근 재료선정과 공법 적합성, 배수·하중 관리의 통합 검토 필요'],
  tree: { h: '방수재 요구성능', cols: [
      { h: '방근·내구', k: ['방근(내근)성', '내수·내구성'] },
      { h: '내화학성', k: ['비료·산성토양', '미생물 저항'] },
      { h: '물리적 성능', k: ['신장·균열 추종', '내충격·내하중'] }],
    to: '방근층·방수층 일체 성능으로 누수 차단' },
  blocks: [
    { h: '녹화 구성·계획 검토', subs: [
      { t: '녹화 구성층',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="14" width="150" height="34" class="soil"/><rect x="30" y="48" width="150" height="8" class="bx2"/>' +
          '<rect x="30" y="56" width="150" height="20" class="bx3"/><rect x="30" y="76" width="150" height="8" class="bx"/>' +
          '<rect x="30" y="84" width="150" height="8" class="bx2"/><rect x="30" y="92" width="150" height="40" class="conc"/>' +
          '<text x="188" y="34" class="s2">육성토양</text><text x="188" y="54" class="s2">여과층</text>' +
          '<text x="188" y="72" class="s2 bl">배수층</text><text x="188" y="88" class="s2 r">방근층·방수층</text>' +
          '<text x="188" y="120" class="s2">구조체</text>' +
          '</svg>',
        pts: ['배수층: 하자 최다 부위', '여과층: 세립토 유출 방지'] },
      { t: '녹화하중 검토',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="124" x2="280" y2="124" class="ln"/><line x1="40" y1="124" x2="40" y2="14" class="ln"/>' +
          '<rect x="80" y="88" width="50" height="36" class="bx3"/><rect x="180" y="40" width="50" height="84" class="bx2"/>' +
          '<text x="105" y="80" text-anchor="middle" class="s2">120 내외</text><text x="205" y="32" text-anchor="middle" class="s2 r">300 이상</text>' +
          '<text x="105" y="142" text-anchor="middle" class="s2">토심 200↓</text><text x="205" y="142" text-anchor="middle" class="s2">토심 200↑</text>' +
          '<text x="48" y="24" class="s2">kgf/㎡</text>' +
          '</svg>',
        pts: ['녹화하중 반영 구조검토 (포화중량)', '토심 200 이하 120kgf/㎡ 내외'] },
      { t: '방수 시스템 결정',
        box: [ { h: '공법', k: ['노출 / 비노출'] }, { h: '방근층', k: ['별도 / 일체형'] }, { h: '조건', k: ['지역 기후', '관계법령 인센티브'] } ],
        to: '녹화 시스템 사전 결정 후 시공' }
    ] },
    { h: '시공 시 검토사항', subs: [
      { t: '바탕·방수층',
        fig: '<svg viewBox="0 0 300 150">' +
          '<path d="M30,90 L270,110" class="ln"/><rect x="30" y="20" width="14" height="70" class="conc"/>' +
          '<path d="M150,96 L156,112 L162,98" class="rd"/>' +
          '<text x="60" y="60" class="s2 r">구배 1/100~1/50</text><text x="160" y="140" text-anchor="middle" class="s2">V-cut + 실링</text>' +
          '<text x="200" y="86" class="s2 bl">방수층</text>' +
          '</svg>',
        pts: ['구배·함수율 확인, 균열 V-cut', '담수시험 48시간 후 방근층'] },
      { t: '방근층 立上',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="14" width="24" height="120" class="conc"/><rect x="64" y="70" width="180" height="64" class="soil"/>' +
          '<line x1="68" y1="44" x2="68" y2="134" class="rd"/>' +
          '<text x="76" y="40" class="s2 r">방근층 立上</text><text x="130" y="110" class="s2">토양</text>' +
          '<text x="160" y="62" class="s2">토양 상단 위</text><text x="20" y="146" class="s2">파라펫</text>' +
          '</svg>',
        pts: ['벽체면까지 연장, 토양 위 立上', '이음 열융착·방근테이프'] },
      { t: '배수·여과층',
        steps: ['배수판 연속 시공', '여과층 겹침 → 토사 유입 차단', '드레인 점검구 확보'] }
    ] }
  ],
  end: '옥상녹화는 방수·방근 성능과 배수·하중을 통합 검토하고 방근층 立上·담수시험으로 누수 예방'
},
74: {
  ov: ['① 방수하자는 평면부보다 이질재 접합부·관통부·이음부 등 취약부에 집중', '② 지붕·외벽·실내·지하 부위별 원인 분석 → 설계·시공·양생 단계에서 차단'],
  tree: { h: '부위별 원인', cols: [
      { h: '지붕', k: ['드레인 보강 누락', '누름층 줄눈 부재', '치켜올림 부족'] },
      { h: '외벽·실내', k: ['실링 3면 접착', '방수 立上 부족', '배관 주위 미처리'] },
      { h: '지하', k: ['Cold Joint', '지수판 누락', '되메우기 손상'] }],
    to: '취약부 선보강 + 부위별 수압·노출 대응' },
  blocks: [
    { h: '부위별 방지대책', subs: [
      { t: '지붕',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="80" x2="130" y2="80" class="ln"/><line x1="170" y1="80" x2="280" y2="80" class="ln"/>' +
          '<rect x="130" y="80" width="40" height="50" class="bx2"/><line x1="90" y1="74" x2="210" y2="74" class="rd"/>' +
          '<rect x="20" y="56" width="100" height="14" class="bx3"/>' +
          '<text x="150" y="146" text-anchor="middle" class="s2">드레인</text><text x="150" y="40" text-anchor="middle" class="s2 r">보강 200</text>' +
          '<text x="20" y="44" class="s2">누름층</text><text x="220" y="70" class="s2 bl">방수층</text>' +
          '</svg>',
        pts: ['드레인 200·모서리 300mm 보강', '누름층 신축줄눈, Cap Flashing'] },
      { t: '외벽 창호·조인트',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="22" width="60" height="104" class="bx2"/><rect x="150" y="22" width="60" height="104" class="bx2"/>' +
          '<rect x="100" y="22" width="50" height="28" class="bx3"/><circle cx="125" cy="62" r="12" class="bf"/>' +
          '<text x="125" y="14" text-anchor="middle" class="s2">Sealant</text>' +
          '<text x="218" y="66" class="s2">Back-up재</text><text x="218" y="40" class="s2 r">2면 접착</text>' +
          '</svg>',
        pts: ['2면 접착, 1/2 ≤ D/W ≤ 1', '물끊기·배수구 확보'] },
      { t: '욕실·발코니',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="14" width="16" height="120" class="conc"/><path d="M50,40 L50,110 L240,118" class="rd"/>' +
          '<rect x="150" y="100" width="14" height="40" class="bx2"/>' +
          '<text x="58" y="34" class="s2 r">방수 立上</text><text x="172" y="140" class="s2">배관 보강</text>' +
          '<text x="140" y="80" class="s2 bl">바닥 구배</text>' +
          '</svg>',
        pts: ['벽체 방수 立上, 배관 주위 보강', '바닥 구배 → 배수구 유도'] },
      { t: '지하',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="120" y="14" width="30" height="100" class="conc"/><rect x="120" y="114" width="160" height="24" class="conc"/>' +
          '<line x1="135" y1="96" x2="135" y2="130" class="rd"/><line x1="116" y1="14" x2="116" y2="114" class="bl"/>' +
          '<rect x="100" y="20" width="10" height="90" class="bx2"/>' +
          '<text x="20" y="40" class="s2">보호판</text><text x="160" y="40" class="s2 bl">외방수</text>' +
          '<text x="160" y="100" class="s2 r">지수판 100 겹침</text>' +
          '</svg>',
        pts: ['지수판 겹침 100mm, Sleeve 지수링', '외방수 보호판 → 되메우기 손상 방지'] }
    ] },
    { h: '품질관리 (시공 전·중·후)', subs: [
      { t: '단계별 관리',
        steps: ['전: Shop Dwg 검토·균열 보수', '중: 취약부 선보강 → 본 방수', '후: 누수시험 → 보호층 시공'] },
      { t: '누수 시험',
        box: [ { h: '담수시험', k: ['지붕·욕실', '48시간'] }, { h: '살수시험', k: ['외벽·창호', '30cm·5분 이상'] } ],
        to: '보호층 시공 전 누수 여부 확인' }
    ] }
  ],
  end: '방수하자는 취약부에 집중되므로 부위별 원인 분석과 선보강·누수시험으로 사전 차단'
},
75: {
  ov: ['① 복층유리는 2장 이상 판유리를 Spacer로 띄우고 건조공기·Ar 충전 후 밀봉한 단열유리', '② 성능은 중공층 기밀에 좌우 → 구성재료 품질·가공 단계별 실링 관리'],
  tree: { h: '구성재료', cols: [
      { h: '판유리·가스', k: ['판유리 (Low-E)', '건조공기·Ar'] },
      { h: '간봉·흡습제', k: ['Spacer (단열간봉)', '흡습제'] },
      { h: '실링', k: ['1차 Butyl', '2차 실리콘'] }],
    to: '중공층 기밀 유지 → 내부결로·성능저하 방지' },
  blocks: [
    { h: '구성·품질기준', subs: [
      { t: '복층유리 단면',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="100" y="10" width="8" height="126" class="bx2"/><rect x="160" y="10" width="8" height="126" class="bx2"/>' +
          '<rect x="112" y="96" width="44" height="18" class="bx"/><rect x="108" y="114" width="52" height="8" class="bx3"/>' +
          '<rect x="100" y="122" width="68" height="14" class="conc"/>' +
          '<text x="134" y="56" text-anchor="middle" class="s2">중공층</text><text x="92" y="30" text-anchor="end" class="s2">판유리</text>' +
          '<text x="176" y="108" class="s2">Spacer·흡습제</text><text x="176" y="126" class="s2 r">1차 Butyl</text>' +
          '<text x="92" y="146" text-anchor="end" class="s2 bl">2차 실링</text>' +
          '</svg>',
        pts: ['Low-E 코팅면 #2·#3면', 'Ar 가스 → 전도·대류 저감'] },
      { t: '품질기준',
        box: [ { h: '이슬점', k: ['중공층 결로 없음', '가속 내구성 후 유지'] }, { h: '치수·외관', k: ['두께·중공층 허용차', '기포·실링 끊김 없음'] }, { h: '단열성', k: ['열관류율', 'TDR 설계값'] } ],
        to: 'KS L 2003 기준 만족' }
    ] },
    { h: '가공 시 단계별 유의사항', subs: [
      { t: '가공 전',
        steps: ['절단·면취 (마이크로 크랙 제거)', '세척·건조 → 즉시 조립', '간봉 흡습제 충전·코너 Bending'] },
      { t: '1차·2차 실링',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="30" width="220" height="10" class="bx2"/><rect x="40" y="110" width="220" height="10" class="bx2"/>' +
          '<rect x="150" y="40" width="40" height="70" class="bx"/><rect x="190" y="40" width="10" height="70" class="bx3"/>' +
          '<rect x="200" y="40" width="60" height="70" class="conc"/>' +
          '<text x="100" y="80" text-anchor="middle" class="s2">중공층</text><text x="196" y="22" text-anchor="middle" class="s2 r">1차 Butyl 연속</text>' +
          '<text x="230" y="140" text-anchor="middle" class="s2 bl">2차 충전 균일</text>' +
          '</svg>',
        pts: ['Butyl 연속 도포, 끊김·기포 금지', '2차 실링 습도 90% 이상 작업 금지'] },
      { t: '가스 주입·양생',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="80" y="30" width="140" height="90" class="bx"/><rect x="88" y="38" width="124" height="74" class="bx2"/>' +
          '<line x1="30" y1="104" x2="86" y2="104" class="ar"/><line x1="214" y1="46" x2="270" y2="46" class="ar"/>' +
          '<text x="20" y="96" class="s2 bl">Ar 주입</text><text x="230" y="36" class="s2">배기</text>' +
          '<text x="150" y="140" text-anchor="middle" class="s2 r">즉시 밀봉</text>' +
          '</svg>',
        pts: ['합판 시 판 어긋남 방지', 'Ar 주입 후 즉시 밀봉, 경화 전 이동 금지'] },
      { t: '설치: 세팅블록',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="20" width="220" height="80" class="bx2"/><line x1="30" y1="114" x2="270" y2="114" class="ln"/>' +
          '<rect x="85" y="100" width="20" height="14" class="bx3"/><rect x="195" y="100" width="20" height="14" class="bx3"/>' +
          '<circle cx="150" cy="122" r="4" class="rf"/>' +
          '<text x="95" y="140" text-anchor="middle" class="s2 r">1/4 지점</text><text x="150" y="64" text-anchor="middle" class="s2">유리폭 L</text>' +
          '<text x="210" y="140" class="s2 bl">배수구 5mm↑</text>' +
          '</svg>',
        pts: ['세팅블록 유리폭 1/4 지점', '하부 배수구 5mm 이상 2개 이상, 4℃ 이상'] }
    ] }
  ],
  end: '복층유리는 중공층 기밀이 성능을 좌우하므로 구성재료 품질과 가공·설치 단계별 실링 관리 철저'
},
76: {
  ov: ['① 실링재는 줄눈에 충전하여 빗물·바람·먼지 유입을 막는 재료, 접착성·신축 추종성으로 수밀 확보', '② 작업 전 무브먼트·기상·바탕 확인, 충전 시 형상·2면 접착 관리로 누수 예방'],
  tree: { h: '조인트 형상 원리', cols: [
      { h: 'Working Joint', k: ['무브먼트 큼', '2면 접착'] },
      { h: 'Non-Working', k: ['무브먼트 작음', '3면 접착 허용'] },
      { h: '줄눈 치수', k: ['1/2≤D/W≤1', '폭 6mm 이상'] }],
    to: '무브먼트 큰 줄눈은 2면 접착으로 자유 신축' },
  blocks: [
    { h: '작업 전 준비사항', subs: [
      { t: '무브먼트·줄눈폭',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="30" width="50" height="80" class="bx2"/><rect x="190" y="30" width="50" height="80" class="bx2"/>' +
          '<path d="M90,40 Q140,56 190,40 L190,80 Q140,64 90,80 Z" class="bx3"/>' +
          '<line x1="90" y1="124" x2="190" y2="124" class="ln2"/><line x1="250" y1="60" x2="282" y2="60" class="ar"/>' +
          '<text x="140" y="142" text-anchor="middle" class="s2">W</text><text x="30" y="64" text-anchor="end" class="s2">D</text>' +
          '<text x="140" y="24" text-anchor="middle" class="s2">실링재</text><text x="250" y="90" class="s2 r">δ</text>' +
          '</svg>',
        pts: ['W ≥ δ/ε×100 + 시공오차', '부위별 실링재 선정·시험시공'] },
      { t: '기상 조건',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="80" x2="280" y2="80" class="ar"/>' +
          '<line x1="90" y1="60" x2="90" y2="100" class="rd"/><line x1="210" y1="60" x2="210" y2="100" class="rd"/>' +
          '<rect x="90" y="70" width="120" height="20" class="bx3"/>' +
          '<text x="90" y="118" text-anchor="middle" class="s2 r">5℃</text><text x="210" y="118" text-anchor="middle" class="s2 r">30℃</text>' +
          '<text x="150" y="52" text-anchor="middle" class="s2 bl">작업 가능</text><text x="280" y="142" text-anchor="end" class="s2">습도 85%↑ 중지</text>' +
          '</svg>',
        pts: ['5℃ 이하·30℃ 이상 작업 금지', '표면 50℃ 이상·습도 85% 이상 중지'] },
      { t: '바탕처리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="30" width="30" height="80" class="bx2"/><rect x="90" y="30" width="30" height="80" class="bx2"/>' +
          '<rect x="180" y="30" width="30" height="80" class="bx2"/><rect x="240" y="30" width="30" height="80" class="bx2"/>' +
          '<circle cx="74" cy="50" r="5" class="dotf"/><circle cx="76" cy="74" r="4" class="dotf"/>' +
          '<line x1="134" y1="70" x2="166" y2="70" class="ar"/>' +
          '<text x="75" y="136" text-anchor="middle" class="s2 r">이물·공극</text><text x="225" y="136" text-anchor="middle" class="s2 bl">청소·보수</text>' +
          '</svg>',
        pts: ['수분·유분·먼지·레이턴스 제거', '결손부 보수, 평탄·건조 확인'] }
    ] },
    { h: '조인트 충전 시 유의사항', subs: [
      { t: 'Back-up·Bond Breaker',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="20" width="30" height="100" class="bx2"/><rect x="100" y="20" width="30" height="100" class="bx2"/>' +
          '<rect x="60" y="20" width="40" height="26" class="bx3"/><circle cx="80" cy="60" r="14" class="bf"/>' +
          '<rect x="170" y="20" width="30" height="40" class="bx2"/><rect x="240" y="20" width="30" height="40" class="bx2"/>' +
          '<rect x="200" y="20" width="40" height="18" class="bx3"/><line x1="200" y1="42" x2="240" y2="42" class="rd"/>' +
          '<text x="80" y="140" text-anchor="middle" class="s2">Back-up재</text><text x="220" y="80" text-anchor="middle" class="s2 r">Bond Breaker</text>' +
          '<text x="220" y="110" text-anchor="middle" class="s2">얕은 줄눈</text>' +
          '</svg>',
        pts: ['줄눈폭보다 3~4mm 큰 것 압입', '얕은 줄눈은 Bond Breaker Tape'] },
      { t: '충전 순서',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="70" x2="220" y2="70" class="ln"/><line x1="120" y1="10" x2="120" y2="140" class="ln"/>' +
          '<circle cx="120" cy="70" r="7" class="rf"/>' +
          '<line x1="130" y1="62" x2="190" y2="62" class="ar"/><line x1="128" y1="80" x2="128" y2="128" class="ar"/>' +
          '<text x="20" y="54" class="s2 r">교차부 먼저</text><text x="228" y="76" class="s2">외부로</text>' +
          '<text x="136" y="124" class="s2">상부 → 하부</text>' +
          '</svg>',
        pts: ['교차부·코너부터 충전', '교차부·코너에서 이음 금지'] },
      { t: '마스킹·양생',
        steps: ['프라이머 전 마스킹 곧게 부착', 'Open Time 내 충전·주걱 마감', '경화 전 마스킹 제거', '24~48시간 양생'] }
    ] }
  ],
  end: '실링재 누수는 형상·접착 불량이 원인이므로 무브먼트 검토와 2면 접착·충전 순서 관리로 수밀성 확보'
},
77: {
  ov: ['① 창호는 수밀·기밀·단열·내풍압 성능을 만족해야 하며 하자는 누수·결로·변형·작동불량', '② 설치 정밀도·창틀 주위 충전·실링·열교 차단을 단계별로 관리'],
  tree: { h: '하자 유형', cols: [
      { h: '누수', k: ['실링 3면 접착', '충전 불량', '배수구 누락'] },
      { h: '결로', k: ['단열바 미적용', 'AL 간봉 열교', '충전 공극'] },
      { h: '변형·작동', k: ['앵커 간격 과다', '폼 과다 팽창', '하드웨어 조정'] }],
    to: '정밀 설치 + 충전·실링 + 열교 차단' },
  blocks: [
    { h: '시공 전', subs: [
      { t: '성능 확인',
        box: [ { h: 'Mock-up', k: ['기밀·수밀·내풍압'] }, { h: '자재 검수', k: ['KS F 2292 기밀', 'KS F 2293 수밀', 'KS F 2296 내풍압'] } ],
        to: 'Shop Dwg + 성적서 확인 후 반입' }
    ] },
    { h: '시공 중', subs: [
      { t: '설치 정밀도',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="20" width="140" height="110" class="bx"/><rect x="72" y="32" width="116" height="86" class="bx2"/>' +
          '<line x1="40" y1="14" x2="40" y2="136" class="bl dash"/><line x1="54" y1="140" x2="210" y2="140" class="bl dash"/>' +
          '<rect x="54" y="50" width="6" height="10" class="bx3"/><rect x="54" y="96" width="6" height="10" class="bx3"/>' +
          '<text x="36" y="80" text-anchor="end" class="s2 bl">수직</text><text x="216" y="144" class="s2 bl">수평</text>' +
          '<text x="210" y="56" class="s2">앵커</text><text x="210" y="102" class="s2 r">쐐기 고정</text>' +
          '</svg>',
        pts: ['먹매김 기준 수직·수평 정밀 설치', '앵커 간격 준수, 쐐기 고정'] },
      { t: '창틀 주위 충전',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="20" width="60" height="110" class="conc"/><rect x="90" y="20" width="30" height="110" class="bx3"/>' +
          '<rect x="120" y="20" width="40" height="110" class="bx2"/>' +
          '<text x="60" y="146" text-anchor="middle" class="s2">구조체</text><text x="170" y="50" class="s2 r">우레탄폼</text>' +
          '<text x="170" y="80" class="s2">단계 충전</text><text x="170" y="120" class="s2">창틀</text>' +
          '</svg>',
        pts: ['우레탄폼 단계 충전 → 변형 방지', '충전 공극 → 결로·누수 원인'] },
      { t: '외부 실링·배수',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="120" y="20" width="60" height="70" class="bx2"/><rect x="30" y="90" width="240" height="30" class="conc"/>' +
          '<rect x="104" y="84" width="16" height="12" class="bx3"/><path d="M98,90 L98,100" class="rd"/>' +
          '<circle cx="150" cy="80" r="4" class="rf"/>' +
          '<text x="20" y="40" class="s2 r">실링 2면 접착</text><text x="30" y="140" class="s2">물끊기</text>' +
          '<text x="190" y="60" class="s2 bl">Weep Hole</text><text x="20" y="74" class="s2">실외</text>' +
          '</svg>',
        pts: ['Back-up재로 2면 접착', '하부 물끊기·Weep Hole 확보'] },
      { t: '결로 방지',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="80" width="50" height="40" class="bx2"/><rect x="110" y="90" width="24" height="20" class="bx3"/><rect x="134" y="80" width="50" height="40" class="bx2"/>' +
          '<rect x="106" y="14" width="6" height="66" class="bx"/><rect x="132" y="14" width="6" height="66" class="bx"/>' +
          '<text x="122" y="140" text-anchor="middle" class="s2 r">단열바</text><text x="146" y="40" class="s2">Low-E 복층</text>' +
          '<text x="20" y="70" class="s2">실외</text><text x="200" y="100" class="s2">실내</text>' +
          '</svg>',
        pts: ['단열바 프레임·Low-E 복층유리', 'TDR 0.16~0.20 이하 (지역별)'] }
    ] },
    { h: '시공 후', subs: [
      { t: '검사·보양',
        steps: ['살수시험 30cm·5분 이상', '개폐·잠금 작동 점검', '보호필름·보양 (후속공정)'] }
    ] }
  ],
  end: '창호 하자는 설치 정밀도·충전·실링·열교 관리 불량이 원인이므로 단계별 관리와 살수시험으로 방지'
},
78: {
  ov: ['① 단열공법은 외피에 열전도율 낮은 단열재를 설치해 열손실·결로를 방지하는 공법', '② 성능은 연속성(열교 차단)과 방습층 위치에 좌우 → 부위별 시공방법 준수'],
  tree: { h: '단열공법 종류', cols: [
      { h: '내단열', k: ['실내측 설치', '열교 발생', '방습층 필수'] },
      { h: '중단열', k: ['벽체 사이 설치', '연결철물 열교'] },
      { h: '외단열', k: ['실외측 연속', '열교 차단', '화재확산방지'] }],
    to: '단열 연속성·방습층 위치 확보가 핵심' },
  blocks: [
    { h: '적용 시 고려사항', subs: [
      { t: '열교 차단',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="120" y="14" width="24" height="122" class="conc"/><rect x="144" y="64" width="140" height="22" class="conc"/>' +
          '<rect x="104" y="14" width="14" height="122" class="bx3"/>' +
          '<line x1="200" y1="96" x2="150" y2="96" class="ar"/>' +
          '<text x="96" y="40" text-anchor="end" class="s2 bl">외단열 연속</text><text x="200" y="56" class="s2">슬래브</text>' +
          '<text x="200" y="114" class="s2 r">열교 차단</text><text x="20" y="130" class="s2">실외</text>' +
          '</svg>',
        pts: ['슬래브 단부·발코니·창호 주위 연속', '단열재 이음 맞댐·틈 없음'] },
      { t: '방습층 위치',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="20" width="30" height="110" class="conc"/><rect x="90" y="20" width="50" height="110" class="bx3"/>' +
          '<line x1="144" y1="20" x2="144" y2="130" class="rd"/><line x1="220" y1="75" x2="152" y2="75" class="ar"/>' +
          '<text x="20" y="146" class="s2">실외</text><text x="115" y="146" text-anchor="middle" class="s2">단열재</text>' +
          '<text x="152" y="40" class="s2 r">방습층</text><text x="180" y="104" class="s2">실내 (고온다습)</text>' +
          '</svg>',
        pts: ['고온다습 실내측에 설치', '관통부 기밀 보강 → 내부결로 방지'] },
      { t: '재료·환경',
        box: [ { h: '재료', k: ['열전도율·흡수율 낮음', '경량·내구성'] }, { h: '환경', k: ['젖음 방지·보양', '접착 5℃ 이상'] }, { h: '법규', k: ['열관류율 기준', '화재확산방지'] } ],
        to: '구비조건 + 시공환경 관리' }
    ] },
    { h: '부위별 시공방법', subs: [
      { t: '벽체',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="140" y="14" width="40" height="122" class="conc"/><rect x="110" y="14" width="30" height="60" class="bx3"/>' +
          '<rect x="110" y="74" width="30" height="62" class="bx3"/><line x1="100" y1="44" x2="160" y2="44" class="ln"/>' +
          '<line x1="100" y1="104" x2="160" y2="104" class="ln"/>' +
          '<text x="190" y="40" class="s2">구조체</text><text x="20" y="40" class="s2 r">앵커</text>' +
          '<text x="20" y="80" class="s2">단열재</text><text x="190" y="120" class="s2 bl">엇갈림 배치</text>' +
          '</svg>',
        pts: ['외단열: 접착+앵커, 엇갈림 배치', '내단열: 맞댐 후 이음 테이핑'] },
      { t: '바닥',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="110" width="170" height="24" class="conc"/><rect x="30" y="92" width="170" height="18" class="bx3"/>' +
          '<rect x="30" y="68" width="170" height="24" class="bx2"/><rect x="30" y="46" width="170" height="22" class="bx"/>' +
          '<text x="208" y="62" class="s2">모르타르</text><text x="208" y="84" class="s2">경량기포</text>' +
          '<text x="208" y="106" class="s2 r">단열재</text><text x="208" y="128" class="s2">슬래브</text>' +
          '<text x="30" y="34" class="s2 bl">측면 단열 연속</text>' +
          '</svg>',
        pts: ['단열재 → 경량기포 → 모르타르', '최하층·외기 면 바닥 단열 강화'] },
      { t: '지붕',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="110" width="180" height="24" class="conc"/><line x1="30" y1="106" x2="210" y2="106" class="bl"/>' +
          '<rect x="30" y="80" width="180" height="22" class="bx3"/><rect x="30" y="64" width="180" height="16" class="bx2"/>' +
          '<rect x="210" y="40" width="20" height="94" class="conc"/>' +
          '<text x="238" y="64" class="s2">파라펫</text><text x="40" y="56" class="s2">보호층</text>' +
          '<text x="120" y="96" text-anchor="middle" class="s2 r">단열재</text><text x="238" y="112" class="s2 bl">방수층</text>' +
          '</svg>',
        pts: ['방수층 위 단열재 + 보호층', '파라펫 立上 단열 연속'] }
    ] }
  ],
  end: '단열 성능은 재료보다 연속성과 방습층 위치에 좌우되므로 열교 차단과 부위별 시공기준 준수'
},
79: {
  ov: ['① 결로는 습한 공기가 노점온도 이하의 표면·구조체 내부에서 응결하는 현상 (표면·내부결로)', '② 우각부·창호·확장 발코니 등 열교 부위별 원인 분석 → 설계·시공·생활 대책'],
  tree: { h: '부위별 원인', cols: [
      { h: '외벽·우각부', k: ['단열 불연속', '가구 밀착', '외기 접촉면 증가'] },
      { h: '창호', k: ['AL 프레임 열교', '간봉 열교', '틀 주위 충전 불량'] },
      { h: '발코니·기타', k: ['확장부 단열 누락', '슬래브 단부 열교', '환기 부족'] }],
    to: '열교 차단 + 환기·습도 관리' },
  blocks: [
    { h: '결로 Mechanism', subs: [
      { t: '노점온도',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="124" x2="280" y2="124" class="ln"/><line x1="40" y1="124" x2="40" y2="14" class="ln"/>' +
          '<path d="M40,118 Q180,110 270,20" class="rd"/>' +
          '<line x1="232" y1="84" x2="176" y2="84" class="ar"/><circle cx="232" cy="84" r="4" class="bf"/>' +
          '<text x="50" y="26" class="s2">수증기압</text><text x="280" y="142" text-anchor="end" class="s2">온도</text>' +
          '<text x="198" y="32" class="s2 r">포화곡선</text><text x="236" y="104" class="s2">25℃·50%</text>' +
          '<text x="70" y="80" class="s2 bl">노점 13.9℃</text>' +
          '</svg>',
        pts: ['실내 25℃·RH 50% → 노점 약 13.9℃', '표면온도 > 노점 유지'] },
      { t: '우각부 결로',
        fig: '<svg viewBox="0 0 300 150">' +
          '<path d="M40,20 L40,130 L270,130" class="ln"/><path d="M60,20 L60,110 L270,110" class="ln"/>' +
          '<rect x="140" y="80" width="80" height="26" class="bx2"/>' +
          '<circle cx="64" cy="106" r="6" class="rf"/>' +
          '<text x="20" y="146" class="s2">외기</text><text x="74" y="90" class="s2 r">우각부</text>' +
          '<text x="140" y="72" class="s2">가구 밀착</text><text x="80" y="40" class="s2 bl">외벽</text>' +
          '</svg>',
        pts: ['외기 접촉면 증가 → 표면온도 저하', '가구 벽체 이격 배치'] }
    ] },
    { h: '부위별 방지대책', subs: [
      { t: '창호',
        box: [ { h: '프레임', k: ['단열바 적용', '틀 주위 밀실 충전'] }, { h: '유리', k: ['Low-E 복층·삼중', '단열간봉'] } ],
        to: '유리 중앙부 TDR 0.16~0.20 이하' },
      { t: '확장 발코니·단부',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="70" width="220" height="22" class="conc"/><rect x="250" y="20" width="22" height="110" class="conc"/>' +
          '<rect x="30" y="92" width="220" height="10" class="bx3"/><rect x="236" y="20" width="10" height="50" class="bx3"/>' +
          '<text x="40" y="56" class="s2">확장 발코니</text><text x="140" y="124" class="s2 bl">단열 연속</text>' +
          '<text x="226" y="146" text-anchor="end" class="s2 r">슬래브 단부 보강</text>' +
          '</svg>',
        pts: ['확장부 단열 연속 시공', '슬래브 단부 단열 보강·맞댐'] },
      { t: '환기·생활',
        steps: ['세대 환기장치 연속 운전', '욕실·주방 국소배기', '실내 습도 관리 (입주자 안내)'] },
      { t: 'TDR 기준',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="120" x2="280" y2="120" class="ln"/>' +
          '<rect x="50" y="30" width="40" height="90" class="bx2"/><rect x="130" y="45" width="40" height="75" class="bx2"/><rect x="210" y="72" width="40" height="48" class="bx3"/>' +
          '<text x="70" y="22" text-anchor="middle" class="s2 r">0.30</text><text x="150" y="37" text-anchor="middle" class="s2 r">0.25</text>' +
          '<text x="230" y="64" text-anchor="middle" class="s2 r">0.16</text>' +
          '<text x="70" y="140" text-anchor="middle" class="s2">출입문</text><text x="150" y="140" text-anchor="middle" class="s2">접합부</text>' +
          '<text x="230" y="140" text-anchor="middle" class="s2">창</text>' +
          '</svg>',
        pts: ['지역Ⅰ 기준, 500세대 이상', '준공 전 열화상 촬영 확인'] }
    ] }
  ],
  end: '공동주택 결로는 열교 부위에 집중되므로 단열 연속·TDR 관리와 환기·생활습관 개선으로 예방'
},
80: {
  ov: ['① 층간소음은 입주자 활동으로 다른 세대에 전달되는 소음, 직접충격·공기전달 소음으로 구분', '② 공동주택 분쟁 주요 원인 → 구조·재료·시공 저감대책과 사후확인제 품질관리'],
  tree: { h: '발생 원인', cols: [
      { h: '구조', k: ['얇은 슬래브', '벽식구조', '강성 부족'] },
      { h: '재료', k: ['완충재 동적강성 과다', '두께 부족'] },
      { h: '시공', k: ['Sound Bridge', '측면 완충재 누락', '기포·모르타르 부족'] }],
    to: '뜬바닥구조 + 슬래브 강성으로 충격음 저감' },
  blocks: [
    { h: '종류·전달 Mechanism', subs: [
      { t: '경량·중량 충격음',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="124" x2="280" y2="124" class="ln"/><line x1="40" y1="124" x2="40" y2="14" class="ln"/>' +
          '<path d="M50,110 Q90,20 130,110" class="rd"/><path d="M160,110 Q210,50 260,110" class="bl"/>' +
          '<text x="50" y="26" class="s2">음압</text><text x="280" y="142" text-anchor="end" class="s2">주파수</text>' +
          '<text x="140" y="40" class="s2 r">중량 (저주파)</text><text x="170" y="74" class="s2 bl">경량 (고주파)</text>' +
          '</svg>',
        pts: ['경량: 완충재·마감재 (유연층)', '중량: 슬래브 질량·강성'] }
    ] },
    { h: '저감대책', subs: [
      { t: '표준바닥구조',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="96" width="160" height="40" class="conc"/><rect x="40" y="84" width="160" height="12" class="bx3"/>' +
          '<rect x="40" y="62" width="160" height="22" class="bx2"/><rect x="40" y="40" width="160" height="22" class="bx"/>' +
          '<rect x="30" y="30" width="8" height="66" class="rd"/>' +
          '<text x="208" y="56" class="s2">모르타르 40</text><text x="208" y="78" class="s2">경량기포 40</text>' +
          '<text x="208" y="96" class="s2 r">완충재 20</text><text x="208" y="124" class="s2">슬래브 210</text>' +
          '<text x="30" y="22" class="s2 bl">측면 완충재</text>' +
          '</svg>',
        pts: ['슬래브 210 + 완충재 20', '경량기포 40 + 모르타르 40mm'] },
      { t: 'Sound Bridge 방지',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="20" width="20" height="110" class="conc"/><rect x="160" y="20" width="20" height="110" class="conc"/>' +
          '<rect x="40" y="70" width="100" height="24" class="bx2"/><rect x="180" y="70" width="100" height="24" class="bx2"/>' +
          '<rect x="180" y="66" width="6" height="28" class="bx3"/>' +
          '<text x="90" y="56" text-anchor="middle" class="s2 r">벽체 접촉 (X)</text>' +
          '<text x="230" y="56" text-anchor="middle" class="s2 bl">측면 완충재 (O)</text>' +
          '<text x="90" y="120" text-anchor="middle" class="s2">Sound Bridge</text>' +
          '</svg>',
        pts: ['측면 완충재 벽체 전 둘레 연속', '완충재 이음 테이핑·밀실 설치'] },
      { t: '구조 강성',
        box: [ { h: '슬래브', k: ['두께 210mm 이상'] }, { h: '구조형식', k: ['라멘·무량판'] }, { h: '천장', k: ['이중천장·흡음재'] } ],
        to: '질량·강성 증가로 중량충격음 저감' }
    ] },
    { h: '품질관리', subs: [
      { t: '성능기준',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="130" x2="280" y2="130" class="ln"/><line x1="40" y1="130" x2="40" y2="14" class="ln"/>' +
          '<line x1="40" y1="50" x2="280" y2="50" class="rd dash"/><line x1="40" y1="96" x2="280" y2="96" class="bl dash"/>' +
          '<text x="50" y="26" class="s2">dB</text><text x="120" y="44" class="s2 r">49dB 이하 (4급)</text>' +
          '<text x="120" y="90" class="s2 bl">37dB 이하 (1급)</text><text x="280" y="146" text-anchor="end" class="s2">등급</text>' +
          '</svg>',
        pts: ['경량·중량 모두 49dB 이하', '2022.8.4 이후 사업계획승인 적용'] },
      { t: '사후확인제',
        steps: ['완충재 성능인정·반입 샘플시험', '시공 중 두께·평탄도 확인', '표본세대 바닥충격음 측정'] }
    ] }
  ],
  end: '층간소음은 구조·재료·시공 복합 원인이므로 뜬바닥구조 밀실시공과 사후확인제로 품질 확보'
}
});
