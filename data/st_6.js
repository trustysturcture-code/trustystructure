// 스터디 우수답안 마감·커튼월·공사관리 — 형식: data/SCHEMA_WR.md
window.MO = window.MO || {};
(function () {
var S = '<svg viewBox="0 0 300 150">', E = '</svg>';
var items = [];
// 커튼월 접합부 구조개선 3종 (원본 손답안 구도: 상향 이음 / 물끊기·Air Pocket / 미로)
var F_CWJ3 = S +
  '<polygon points="15,10 85,10 85,48 15,60" class="bx2"/><polygon points="15,70 85,58 85,112 15,112" class="bx2"/>' +
  '<rect x="115" y="10" width="70" height="46" class="bx2"/><rect x="115" y="66" width="70" height="46" class="bx2"/>' +
  '<rect x="128" y="56" width="8" height="10" class="bx3"/><circle cx="160" cy="61" r="4" class="ln"/>' +
  '<polygon points="215,10 285,10 285,40 255,40 255,50 215,50" class="bx2"/><polygon points="215,60 245,60 245,50 285,50 285,112 215,112" class="bx2"/>' +
  '<text x="50" y="135" text-anchor="middle" class="s2">상향 이음</text>' +
  '<text x="150" y="135" text-anchor="middle" class="s2">물끊기·Air</text>' +
  '<text x="250" y="135" text-anchor="middle" class="s2">미로 형태</text>' + E;
// 온도변화·층간변위 추종 (원본: 멀리언 수축·팽창 + 층간변위 δ)
var F_CWDRIFT = S +
  '<line x1="50" y1="15" x2="50" y2="115" class="ln2"/><line x1="62" y1="15" x2="62" y2="115" class="ln2"/>' +
  '<line x1="85" y1="60" x2="85" y2="22" class="ar"/><line x1="85" y1="70" x2="85" y2="108" class="ar"/>' +
  '<line x1="190" y1="15" x2="190" y2="120" class="ln"/><line x1="190" y1="120" x2="270" y2="15" class="rd"/>' +
  '<line x1="190" y1="50" x2="250" y2="50" class="ln"/><line x1="190" y1="85" x2="250" y2="85" class="ln"/>' +
  '<text x="96" y="45" class="s2">팽창</text><text x="96" y="100" class="s2">수축</text>' +
  '<text x="30" y="140" class="s2">온도변화</text><text x="200" y="140" class="s2">층간변위 δ</text>' + E;

// ================= 1601 실링재 =================
items.push({ no: 1601, topic: '실링재', ss: 76,
  q: '방수공사에서 실링재의 종류 및 시공순서에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요·요구성능 → 종류 3분류 → 시공순서 8단계 → 접착성 Test → 환경조건 결론)',
  tip: '종류(재질·경화형태·용도) + 시공순서 8단계를 그림·수치(W=E/M×100+T, 함수율 7%, 이음 200mm)로',
  key: ['실링재', '줄눈폭 W', 'Back-up재', 'Bond Breaker', '2면 접착', '마스킹테이프', '프라이머', '교차부 이음 금지'],
  wwh: ['줄눈 수밀·기밀 실링재', '접착부재 신축·진동 대응', '순서별 기준 준수'],
  flow: ['줄눈폭 결정', '바탕처리', 'Back-up재', '마스킹·프라이머', '충전·이음', '양생·접착성 Test'],
  figT: '실링재 2면 접착 줄눈 단면',
  svg: '<svg viewBox="0 0 480 280">' +
    '<rect x="40" y="60" width="150" height="180" class="conc"/><rect x="290" y="60" width="110" height="180" class="conc"/>' +
    '<rect x="190" y="60" width="100" height="50" class="bx3"/>' +
    '<circle cx="240" cy="132" r="20" class="rf"/>' +
    '<line x1="195" y1="110" x2="285" y2="110" class="rd"/>' +
    '<line x1="190" y1="42" x2="290" y2="42" class="ar"/>' +
    '<line x1="415" y1="60" x2="415" y2="110" class="ar"/>' +
    '<line x1="205" y1="258" x2="140" y2="258" class="ar"/><line x1="275" y1="258" x2="340" y2="258" class="ar"/>' +
    '<text x="240" y="32" text-anchor="middle">줄눈폭 W</text>' +
    '<text x="422" y="90">깊이 D</text>' +
    '<text x="240" y="92" text-anchor="middle">실링재</text>' +
    '<text x="240" y="182" text-anchor="middle">Back-up재</text>' +
    '<text x="115" y="200" text-anchor="middle">피착재</text>' +
    '<text x="240" y="264" text-anchor="middle">신축·진동</text>' +
    '<text x="150" y="40" class="n">①</text><text x="300" y="140" class="n">②</text><text x="95" y="270" class="n">③</text>' +
    '</svg>',
  read: '①줄눈폭 W·깊이 D 결정 → ②Back-up재(Bond Breaker)로 3면 접착 방지·2면 접착 → ③부재 신축·진동에 실링재가 늘어나며 수밀 유지',
  code: '폭·바·백·마·프·충·이·양 (8순서)',
  ov: ['① 실링재는 마감·방수 줄눈에 충전, 접착부재의 신축·진동에 저항하는 내구성·접착성·비오염성 재료',
       '② 수밀성·기밀성·내구성 요구성능 만족, 시공순서별 기준 준수로 품질 확보'],
  tree: { h: '실링재의 종류', cols: [
      { h: '재질별', k: ['실리콘계', '폴리우레탄계', '폴리설파이드계'] },
      { h: '경화형태별', k: ['1액형: 창호·방수', '2액형: 커튼월'] },
      { h: '용도·부위별', k: ['외벽 조인트용', '창호 주위', '수중·접수부'] }],
    to: '재질·경화형태·용도별 적정 실링재 선정' },
  blocks: [
    { h: '실링재 시공순서 ① (준비 단계)', subs: [
      { t: '줄눈폭 결정',
        fig: S + '<rect x="60" y="40" width="140" height="40" class="bx3"/>' +
          '<line x1="60" y1="100" x2="200" y2="100" class="ar"/><line x1="200" y1="100" x2="240" y2="100" class="ar"/>' +
          '<line x1="40" y1="40" x2="40" y2="80" class="ln"/>' +
          '<text x="130" y="66" text-anchor="middle" class="s2">실링재</text>' +
          '<text x="24" y="66" class="s2">D</text>' +
          '<text x="130" y="118" text-anchor="middle" class="s2">W</text>' +
          '<text x="220" y="118" text-anchor="middle" class="s2">E</text>' +
          '<text x="230" y="60" class="s2 r">W &gt; 2E</text>' + E,
        pts: ['W = E/M×100 + T (단 W는 2E 초과)', 'E: 신축량, M: 허용변위, T: 허용오차'] },
      { t: '바탕면 처리',
        fig: S + '<rect x="30" y="40" width="30" height="80" class="conc"/>' +
          '<polyline points="60,40 66,52 60,64 66,76 60,88 66,100 60,120" fill="none" class="rd"/>' +
          '<line x1="130" y1="80" x2="175" y2="80" class="ar"/>' +
          '<rect x="190" y="40" width="30" height="80" class="conc"/><rect x="220" y="40" width="30" height="80" class="bx3"/>' +
          '<text x="74" y="60" class="s2">이물·공보</text>' +
          '<text x="74" y="110" class="s2">수분·먼지 제거</text>' +
          '<text x="180" y="140" class="s2">청소 후 충전</text>' + E,
        pts: ['수분·먼지·레이턴스 제거', '와이어브러시·샌더 청소 후 충전'] },
      { t: 'Back-up재·Bond Breaker',
        fig: S + '<line x1="40" y1="30" x2="40" y2="120" class="ln"/><line x1="90" y1="30" x2="90" y2="120" class="ln"/>' +
          '<rect x="40" y="30" width="50" height="30" class="bx3"/><circle cx="65" cy="75" r="13" class="rf"/>' +
          '<line x1="170" y1="30" x2="170" y2="90" class="ln"/><line x1="220" y1="30" x2="220" y2="90" class="ln"/><line x1="170" y1="90" x2="220" y2="90" class="ln"/>' +
          '<rect x="170" y="50" width="50" height="37" class="bx3"/><line x1="172" y1="87" x2="218" y2="87" class="rd"/>' +
          '<text x="100" y="50" class="s2">실링재</text>' +
          '<text x="40" y="140" class="s2">Back-up재</text>' +
          '<text x="150" y="112" class="s2">Bond Breaker</text>' +
          '<text x="230" y="60" class="s2 r">2면 접착</text>' + E,
        pts: ['줄눈 깊이 얕으면 Bond Breaker Tape', '2면 접착 → 신축 대응·파손 방지'] },
      { t: '마스킹테이프',
        box: [ { h: '시공', k: ['프라이머 도포 전 부착', '제거 시 접착제 남지 않는 제품'] },
               { h: '제거', k: ['가사시간 내 즉시', '40~60° 각도로 제거'] } ],
        to: '충전부 이외 오염 방지·줄눈선 정리' }
    ] },
    { h: '실링재 시공순서 ② (충전·양생 단계)', subs: [
      { t: '프라이머 도포',
        box: [ { h: '바탕면', k: ['청소 철저', '함수율 7% 이하'] },
               { h: '사용시간', k: ['저온: 30분 건조, 8시간 내', '고온: 20분 건조, 5시간 내'] } ],
        to: '건조·사용시간 관리로 접착력 확보' },
      { t: '충전 작업 순서',
        fig: S + '<line x1="80" y1="20" x2="80" y2="130" class="ln2"/><line x1="20" y1="75" x2="140" y2="75" class="ln2"/>' +
          '<line x1="80" y1="75" x2="80" y2="125" class="ar"/><line x1="80" y1="75" x2="135" y2="75" class="ar"/><line x1="80" y1="75" x2="25" y2="75" class="ar"/>' +
          '<text x="88" y="40" class="s2">교차부</text>' +
          '<text x="160" y="50" class="s2">중앙 → 외부</text>' +
          '<text x="160" y="105" class="s2">상부 → 하부</text>' + E,
        pts: ['수직줄눈: 상부 → 하부', '교차부: 중앙 → 외부 방향'] },
      { t: '경화 후 이음 처리',
        fig: S + '<line x1="140" y1="10" x2="140" y2="140" class="ln2"/><line x1="20" y1="75" x2="280" y2="75" class="ln2"/>' +
          '<line x1="130" y1="44" x2="150" y2="34" class="rd"/><line x1="195" y1="85" x2="205" y2="65" class="rd"/>' +
          '<text x="156" y="30" class="s2">200mm</text>' +
          '<text x="212" y="60" class="s2">200mm</text>' +
          '<text x="150" y="104" class="s2 r">이음 금지</text>' +
          '<text x="40" y="104" class="s2">교차부</text>' +
          '<text x="212" y="112" class="s2">사선 이음</text>' + E,
        pts: ['교차부·코너에서 이음 금지 (200mm 이격)', '이음면 경사(사선) 처리 후 충전'] },
      { t: '양생·접착성 Test',
        fig: S + '<rect x="30" y="100" width="200" height="12" class="bx"/><rect x="80" y="90" width="120" height="10" class="bx3"/>' +
          '<path d="M80,90 Q55,70 85,66" fill="none" class="ln2"/>' +
          '<line x1="95" y1="58" x2="150" y2="58" class="ar"/>' +
          '<text x="160" y="62" class="s2">인장 방향 (180°)</text>' +
          '<text x="30" y="134" class="s2">바탕(피착재)</text>' +
          '<text x="140" y="134" class="s2 r">응집파괴 = 양호</text>' + E,
        pts: ['경화 중 진동·오염·수분 접촉 방지', '경화 후 180° 방향 당겨 응집파괴 시 양호'] }
    ] }
  ],
  end: '환경조건(기온 5~30℃·습도 85% 이하·피착재 50℃ 미만) 준수, 줄눈 Movement 검토로 장기 수밀·기밀성 확보'
});

// ================= 1602 ALC 블록 =================
items.push({ no: 1602, topic: 'ALC 블록', ss: 0,
  q: '경량벽체 공사 중 ALC(Autoclaved Lightweight Concrete) 블록의 물성과 시공순서별 특기사항에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 호칭치수 → 물성표 → 시공 Process·순서별 특기사항 8개 → 결론)',
  tip: '물성(0.5·0.6·0.7품 비중·압축강도 표) + Shop Dwg→먹매김→쌓기→홈파기 순서별 특기사항을 수치로',
  key: ['ALC 블록', '오토클레이브 양생', '0.5·0.6·0.7품', 'Shop Drawing', '첫단 방수블록', '연결철물', 'Control Joint', '1일 쌓기높이'],
  wwh: ['경량기포 콘크리트 블록', '경량·단열·내화', '순서별 특기사항 준수'],
  flow: ['Shop Dwg', '먹매김', '첫단 방수블록', '블록쌓기·연결철물', '홈파기·Control Joint'],
  figT: 'ALC 블록 벽체 쌓기 (첫단·연결철물·상부 처리)',
  svg: '<svg viewBox="0 0 480 280">' +
    '<rect x="20" y="20" width="320" height="20" class="conc"/>' +
    '<rect x="20" y="40" width="20" height="210" class="conc"/>' +
    '<rect x="40" y="40" width="290" height="12" class="bx2"/>' +
    '<rect x="40" y="52" width="290" height="168" class="bx"/>' +
    '<line x1="40" y1="94" x2="330" y2="94" class="ln"/><line x1="40" y1="136" x2="330" y2="136" class="ln"/><line x1="40" y1="178" x2="330" y2="178" class="ln"/>' +
    '<rect x="40" y="220" width="290" height="30" class="bx3"/>' +
    '<line x1="20" y1="250" x2="340" y2="250" class="ln"/>' +
    '<line x1="30" y1="136" x2="72" y2="136" class="rd"/>' +
    '<line x1="340" y1="52" x2="340" y2="218" class="ar"/>' +
    '<text x="350" y="50">상부 15~20mm</text>' +
    '<text x="74" y="128">연결철물</text>' +
    '<text x="185" y="170" text-anchor="middle">ALC 블록</text>' +
    '<text x="185" y="241" text-anchor="middle">첫단 방수블록</text>' +
    '<text x="350" y="150">1일 1.8m 이하</text>' +
    '<text x="350" y="245">고름 모르타르</text>' +
    '<text x="0" y="243" class="n">①</text><text x="50" y="128" class="n">②</text><text x="448" y="54" class="n">③</text>' +
    '</svg>',
  read: '①첫단 고름 모르타르 위 방수블록 → ②콘크리트 벽체 접합부 연결철물로 일체화 → ③슬래브 하부 15~20mm 이격 후 우레탄폼 충전',
  code: '샵·먹·첫·연·쌓·홈·컨 (순서 7)',
  ov: ['① ALC 블록은 생석회·규사 원료에 알루미늄 분말로 기포를 넣고 오토클레이브 양생한 경량기포 콘크리트',
       '② 경량·단열·내화성 우수하나 흡수율 높고 수분에 취약 → 시공순서별 특기사항 준수'],
  tree: { h: 'ALC 블록의 물성', cols: [
      { h: '0.5품 (일반)', k: ['절건비중 0.45~0.55', '압축강도 3MPa 이상'] },
      { h: '0.6품 (고강도)', k: ['절건비중 0.55~0.65', '압축강도 5MPa 이상'] },
      { h: '0.7품 (고강도)', k: ['절건비중 0.65~0.75', '압축강도 7MPa 이상'] }],
    to: '경량·단열·내화성 우수, 흡수율 높아 방수처리 필수' },
  blocks: [
    { h: 'ALC 블록의 규격 및 특성', subs: [
      { t: '호칭치수',
        fig: S + '<rect x="40" y="50" width="200" height="60" class="bx"/>' +
          '<polygon points="40,50 70,30 270,30 240,50" class="bx"/><polygon points="240,50 270,30 270,90 240,110" class="bx"/>' +
          '<text x="140" y="86" text-anchor="middle" class="s2">ALC 블록</text>' +
          '<text x="140" y="132" text-anchor="middle" class="s2">600mm</text>' +
          '<text x="4" y="84" class="s2">높이</text>' +
          '<text x="150" y="22" class="s2">두께 100~250</text>' + E,
        pts: ['표준길이 600mm', '높이 200·300·400mm, 두께 100~250mm'] },
      { t: '장·단점',
        box: [ { h: '장점', k: ['경량성', '단열성', '내화성'] }, { h: '단점', k: ['흡수율 높음', '수분에 취약'] } ],
        to: '방수블록·방수처리 등 습기 대책 필수' }
    ] },
    { h: 'ALC 블록 시공순서별 특기사항 (준비·첫단)', subs: [
      { t: 'Shop Dwg·먹매김',
        steps: ['Shop Dwg: 나누기·기계/전기 간섭 검토', '먹매김: 벽체 중심선 1m 이격 기준먹', '시공 전·후 문틀·개구부 위치 확인'] },
      { t: '첫단 방수블록',
        fig: S + '<line x1="20" y1="120" x2="280" y2="120" class="ln"/>' +
          '<rect x="60" y="30" width="80" height="50" class="bx"/><rect x="60" y="80" width="80" height="38" class="bx3"/>' +
          '<line x1="60" y1="119" x2="140" y2="119" class="rd"/>' +
          '<text x="150" y="60" class="s2">ALC 블록</text>' +
          '<text x="150" y="104" class="s2">방수블록</text>' +
          '<text x="60" y="142" class="s2">고름 모르타르 10~20mm</text>' + E,
        pts: ['최하층 바닥 첫단 방습층·방수블록', '고름 모르타르 10~20mm', '위치 고정 위해 블록간 Shear Plate'] },
      { t: '연결철물·상부 처리',
        fig: S + '<rect x="20" y="10" width="30" height="130" class="conc"/><rect x="50" y="10" width="230" height="20" class="conc"/>' +
          '<rect x="55" y="45" width="145" height="95" class="bx"/>' +
          '<line x1="40" y1="100" x2="85" y2="100" class="rd"/>' +
          '<text x="90" y="80" class="s2">Bent Plate</text>' +
          '<text x="110" y="126" class="s2">ALC</text>' +
          '<text x="210" y="48" class="s2">15~20mm</text>' +
          '<text x="210" y="66" class="s2">우레탄폼</text>' + E,
        pts: ['콘크리트 벽체 접합부 Bent Plate', '슬래브 하부 15~20mm 이격·우레탄폼', '접합부 10mm 압축성 완충재'] }
    ] },
    { h: 'ALC 블록 시공순서별 특기사항 (쌓기·마감)', subs: [
      { t: '블록쌓기 기준',
        steps: ['1일 쌓기높이 1.8m (Max 2.4m)', '높이 허용차 +1mm, -3mm', '상·하단 겹침 100mm 이상', '인방보 걸침길이 200mm 이상'] },
      { t: '홈파기·Control Joint',
        fig: S + '<rect x="20" y="30" width="260" height="80" class="bx"/>' +
          '<line x1="100" y1="30" x2="100" y2="110" class="rd"/><line x1="240" y1="30" x2="240" y2="110" class="rd"/>' +
          '<line x1="100" y1="128" x2="240" y2="128" class="ar"/>' +
          '<text x="110" y="64" class="s2">Control Joint</text>' +
          '<text x="30" y="64" class="s2">코너부</text>' +
          '<text x="170" y="146" text-anchor="middle" class="s2">6m 이하</text>' + E,
        pts: ['홈파기: 충분히 양생 후, 피복 10mm 이상', '벽 길이 6m 초과·코너·이질재 접합부 C.J'] }
    ] }
  ],
  end: 'ALC 블록은 흡수율이 높아 첫단 방수블록·방수처리 필수, Shop Dwg 간섭 검토·Control Joint로 균열 예방'
});

// ================= 1603 도장 하자 =================
items.push({ no: 1603, topic: '도장 하자', ss: 68,
  q: '도장공사에서 발생하는 하자의 원인과 방지대책에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요·도막형성 Mechanism → 하자유형 → 원인 3분류 → 건조 전·중·후 대책 → 결론)',
  tip: '하자유형(들뜸·백화·균열·처짐) → 원인 3분류 → 시공 전·중·후 대책 (함수율 8%, pH 9, Cross-Cut)',
  key: ['들뜸·박리', '백화', '처짐(흘러내림)', '핀홀', '바탕 함수율 8%', 'pH 9 이하', 'Mock-up', '부착력 시험(Cross-Cut)'],
  wwh: ['도막 하자', '미관·내구성 저하', '건조 전·중·후 관리'],
  flow: ['바탕처리·함수율', 'Mock-up', '배합·희석 준수', '균일 도포', '양생·부착력 시험'],
  figT: '도막 형성과 하자 발생 위치',
  svg: '<svg viewBox="0 0 480 280">' +
    '<rect x="40" y="170" width="290" height="70" class="conc"/>' +
    '<rect x="40" y="152" width="290" height="18" class="bx"/><rect x="40" y="137" width="290" height="15" class="bx2"/><rect x="40" y="122" width="290" height="15" class="bx3"/>' +
    '<path d="M80,122 Q100,95 120,122" fill="none" class="rd"/>' +
    '<polyline points="240,122 246,128 238,134 246,142" fill="none" class="rd"/>' +
    '<circle cx="290" cy="114" r="2" class="dotf"/><circle cx="300" cy="110" r="2" class="dotf"/><circle cx="310" cy="115" r="2" class="dotf"/>' +
    '<line x1="60" y1="118" x2="60" y2="52" class="ar"/>' +
    '<text x="40" y="40">용제 증발 → 경화</text>' +
    '<text x="340" y="134" class="s2">상도</text><text x="340" y="150" class="s2">중도</text><text x="340" y="166" class="s2">하도</text>' +
    '<text x="185" y="212" text-anchor="middle">바탕면 (함수율·pH)</text>' +
    '<text x="84" y="88">들뜸</text><text x="226" y="104">균열</text><text x="288" y="96">백화</text>' +
    '<text x="50" y="230" class="n">①</text><text x="124" y="100" class="n">②</text><text x="252" y="150" class="n">③</text>' +
    '</svg>',
  read: '①바탕면 함수율·pH 불량 → ②도막 부착 저하로 들뜸·박리 → ③도막두께 불균일·층간 건조 부족 시 균열',
  code: '바·목·배·이·균·양·부 (대책 7)',
  ov: ['① 도장 하자는 도막의 들뜸·백화·균열·처짐 등 결함으로 미관·내구성·방청성능 저하 유발',
       '② 바탕 함수율·pH 관리와 시공 전·중·후 단계별 대책으로 최종 마감 품질 확보'],
  tree: { h: '도장공사 하자의 원인', cols: [
      { h: '바탕면·재료', k: ['함수율 8% 초과', '레이턴스·유분', 'pH 9 초과'] },
      { h: '시공·환경', k: ['기온 5℃ 이하', '습도 85% 이상', '희석제 과다'] },
      { h: '공법 오류', k: ['층간 건조 부족', '도막두께 불균일'] }],
    to: '박리·부착 저하·처짐·균열 하자 발생' },
  blocks: [
    { h: '도장공사 하자 유형', subs: [
      { t: '하자 유형 분류',
        box: [ { h: '부착 불량', k: ['들뜸·박리', '부풀어 오름'] },
               { h: '외관 불량', k: ['처짐(흘러내림)', '백화·바늘구멍', '붓자국'] },
               { h: '도막 결함', k: ['균열', '오염'] } ],
        to: '재료·시공·공법 원인별 대책 수립' }
    ] },
    { h: '하자 방지대책 (시공 전)', subs: [
      { t: '바탕처리·함수율·pH',
        fig: S + '<rect x="30" y="70" width="240" height="40" class="conc"/>' +
          '<line x1="55" y1="46" x2="70" y2="66" class="ar"/><line x1="175" y1="46" x2="160" y2="66" class="ar"/>' +
          '<text x="30" y="40" class="s2">에어 브로어</text>' +
          '<text x="150" y="40" class="s2">그라인더</text>' +
          '<text x="30" y="134" class="s2 r">함수율 8% 이하</text>' +
          '<text x="180" y="134" class="s2 r">pH 9 이하</text>' + E,
        pts: ['레이턴스·유분·먼지 제거', '바탕면 함수율 8% 이하', '바탕면 pH 9 이하'] },
      { t: 'Mock-up 견본시공',
        fig: S + '<rect x="80" y="30" width="140" height="80" class="bx"/>' +
          '<line x1="20" y1="10" x2="80" y2="30" class="ln"/><line x1="280" y1="10" x2="220" y2="30" class="ln"/>' +
          '<line x1="20" y1="140" x2="80" y2="110" class="ln"/><line x1="280" y1="140" x2="220" y2="110" class="ln"/>' +
          '<text x="92" y="74" class="s2">롤러</text>' +
          '<text x="142" y="74" class="s2">붓</text>' +
          '<text x="170" y="74" class="s2">Spray</text>' +
          '<text x="150" y="132" text-anchor="middle" class="s2">샘플 시공</text>' + E,
        pts: ['실제 바탕면과 동일 조건 샘플시공', '부위별 도구 작업성·품질기준 확인'] }
    ] },
    { h: '하자 방지대책 (시공 중·후)', subs: [
      { t: '배합비·희석비 준수',
        box: [ { h: '2액형 도료', k: ['주제+경화제 규정 비율'] }, { h: '희석제', k: ['과다 사용 금지', '처짐 방지'] } ],
        to: '정확한 배합으로 처짐·경화불량 방지' },
      { t: '이음부·도막두께',
        fig: S + '<line x1="60" y1="40" x2="240" y2="40" class="ln"/>' +
          '<line x1="150" y1="125" x2="90" y2="40" class="ln"/><line x1="150" y1="125" x2="210" y2="40" class="ln"/>' +
          '<circle cx="150" cy="130" r="6" class="rf"/>' +
          '<text x="60" y="24" class="s2">무늬폭 1/3 겹침</text>' +
          '<text x="246" y="44" class="s2">도장면</text>' +
          '<text x="200" y="100" class="s2">30cm 내외</text>' +
          '<text x="170" y="146" class="s2">Spray Gun</text>' + E,
        pts: ['시공 이음부는 붓으로 그라데이션', '무늬폭 1/3씩 겹쳐 균일 도포'] },
      { t: '양생·부착력 시험',
        fig: S + '<line x1="40" y1="30" x2="40" y2="110" class="ln"/><line x1="56" y1="30" x2="56" y2="110" class="ln"/><line x1="72" y1="30" x2="72" y2="110" class="ln"/><line x1="88" y1="30" x2="88" y2="110" class="ln"/><line x1="104" y1="30" x2="104" y2="110" class="ln"/><line x1="120" y1="30" x2="120" y2="110" class="ln"/>' +
          '<line x1="30" y1="40" x2="130" y2="40" class="ln"/><line x1="30" y1="56" x2="130" y2="56" class="ln"/><line x1="30" y1="72" x2="130" y2="72" class="ln"/><line x1="30" y1="88" x2="130" y2="88" class="ln"/><line x1="30" y1="104" x2="130" y2="104" class="ln"/>' +
          '<text x="142" y="44" class="s2">1~2mm 간격</text>' +
          '<text x="142" y="80" class="s2">도막 박리 면적비</text>' +
          '<text x="142" y="116" class="s2 r">0~5 등급 판정</text>' + E,
        pts: ['기온 5℃ 이상, 습도 85% 미만 유지', 'Cross-Cut: 박리 면적비로 등급 판정'] }
    ] }
  ],
  end: '하자 발생 시 하자부위 제거 → V커팅·샌딩 → 재도장, 외벽 도장 로봇 활용으로 균일한 품질·안전 확보'
});

// ================= 1604 바닥미장 균열 =================
items.push({ no: 1604, topic: '바닥 미장균열', ss: 67,
  q: '공동주택 바닥미장 공사에서 시멘트 모르타르 미장균열의 원인과 저감대책에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요·수화/건조수축 Mechanism → 원인 3분류 → 시공 전·중·양생 시 대책 → 결론), 균열 Mechanism 은 다른 답안 보충',
  tip: '균열종류(건조수축·침하·소성수축) + 원인 3분류 + 시공 전·중·후 저감대책 (마감 모르타르 40mm, Flow 200)',
  key: ['건조수축 균열', '침하균열', '소성수축 균열', '단위수량', '수축저감제', '와이어메시', '신축줄눈', '측면완충재'],
  wwh: ['바닥 모르타르 미장균열', '후속 마감·품질 저하', '배합·시공·양생 관리'],
  flow: ['바탕면 청소·물축이기', '배합관리(Flow 200)', '타설·고름질', '단계별 미장', '습윤·온도 양생'],
  figT: '온돌 바닥 구성과 균열 발생 Mechanism',
  svg: '<svg viewBox="0 0 480 280">' +
    '<rect x="40" y="200" width="290" height="50" class="conc"/>' +
    '<rect x="40" y="180" width="290" height="20" class="bx"/>' +
    '<rect x="40" y="140" width="290" height="40" class="bx2"/>' +
    '<rect x="40" y="100" width="290" height="40" class="bx3"/>' +
    '<circle cx="90" cy="125" r="6" class="rf"/><circle cx="150" cy="125" r="6" class="rf"/><circle cx="210" cy="125" r="6" class="rf"/><circle cx="270" cy="125" r="6" class="rf"/>' +
    '<polyline points="120,100 126,108 119,115 125,122" fill="none" class="rd"/>' +
    '<line x1="170" y1="96" x2="170" y2="62" class="ar"/><line x1="230" y1="96" x2="230" y2="62" class="ar"/>' +
    '<text x="150" y="48">수분 증발 (건조수축)</text>' +
    '<text x="340" y="125" class="s2">마감 모르타르 40mm</text>' +
    '<text x="340" y="165" class="s2">기포콘크리트 40mm</text>' +
    '<text x="340" y="195" class="s2">바닥충격음 완충재</text>' +
    '<text x="185" y="232" text-anchor="middle">콘크리트 Slab</text>' +
    '<text x="40" y="274">인장응력 &gt; 인장강도 → 균열</text>' +
    '<text x="180" y="86" class="n">①</text><text x="96" y="134" class="n">②</text><text x="98" y="95" class="n">③</text>' +
    '</svg>',
  read: '①잉여수 증발로 모르타르 체적 감소 → ②온수배관 상부 두께 부족·침하 → ③인장응력이 인장강도 초과 시 균열',
  code: '바·배·보·두·슬·수·측·양 (대책)',
  ov: ['① 바닥미장 균열은 건조수축·침하·소성수축 균열로 후속 마감 공정에 악영향·품질 저하 초래',
       '② 재료·환경·구조적 원인을 파악하고 시공 전·중·후 단계별 저감대책 수립'],
  tree: { h: '미장균열의 원인', cols: [
      { h: '재료·배합', k: ['단위수량 과다', '시멘트량 과다', '골재 품질 불량'] },
      { h: '환경', k: ['급격한 증발', '직사광선·고온', '동해'] },
      { h: '바탕·구조', k: ['바탕면 흡수', '하중 집중', '바탕층 거동'] }],
    to: '건조수축·침하·소성수축 균열 발생' },
  blocks: [
    { h: '균열 저감대책 (시공 전)', subs: [
      { t: '바탕면 청소·물축이기',
        steps: ['바탕면 이물질 제거·요철부 평탄화', '미장 전 살수하여 흡수율 조절'] },
      { t: '최적 배합설계',
        fig: S + '<line x1="40" y1="130" x2="260" y2="130" class="ar"/><line x1="40" y1="130" x2="40" y2="15" class="ar"/>' +
          '<path d="M50,115 Q180,110 240,25" fill="none" class="rd"/>' +
          '<text x="48" y="22" class="s2">건조수축량</text>' +
          '<text x="180" y="146" class="s2">단위수량</text>' +
          '<text x="250" y="50" class="s2 r">급증</text>' + E,
        pts: ['W/C·단위수량 최소화, 압축강도 21MPa 이상', '전용 혼화제로 건조수축 억제'] },
      { t: '균열 예상부위 보강',
        fig: S + '<polyline points="20,20 200,20 200,70 280,70 280,130 20,130 20,20" fill="none" class="ln"/>' +
          '<line x1="180" y1="50" x2="230" y2="100" class="ln2"/><line x1="230" y1="50" x2="180" y2="100" class="ln2"/>' +
          '<line x1="180" y1="75" x2="230" y2="75" class="ln2"/><line x1="205" y1="50" x2="205" y2="100" class="ln2"/>' +
          '<line x1="108" y1="56" x2="176" y2="68" class="ld"/>' +
          '<text x="40" y="60" class="s2">와이어메시</text>' +
          '<text x="236" y="104" class="s2">코너부</text>' +
          '<text x="40" y="115" class="s2">출입구 주변</text>' + E,
        pts: ['평면 변화부·출입구 주변·코너부', '와이어메시 등 타설 전 설치'] }
    ] },
    { h: '균열 저감대책 (시공 중)', subs: [
      { t: '균일한 미장 두께',
        fig: S + '<rect x="20" y="30" width="180" height="30" class="bx3"/><rect x="20" y="60" width="180" height="30" class="bx2"/>' +
          '<rect x="20" y="90" width="180" height="20" class="bx"/><rect x="20" y="110" width="180" height="25" class="conc"/>' +
          '<circle cx="60" cy="48" r="5" class="rf"/><circle cx="110" cy="48" r="5" class="rf"/><circle cx="160" cy="48" r="5" class="rf"/>' +
          '<text x="210" y="50" class="s2">마감 40mm</text>' +
          '<text x="210" y="80" class="s2">기포 40mm</text>' +
          '<text x="210" y="104" class="s2">완충재</text>' +
          '<text x="210" y="128" class="s2">Slab</text>' + E,
        pts: ['마감 모르타르 T=40mm 이상', '경량기포 콘크리트 T=40mm 이상', '평활도 7mm/3m 관리'] },
      { t: '슬럼프·배합 관리',
        box: [ { h: '현장 가수', k: ['임의 가수 금지', '관리자 상주 수시 체크'] },
               { h: '혼화재', k: ['수축저감제·팽창재', 'Flow 200 이하'] } ],
        to: '단위수량 관리로 건조수축 균열 억제' },
      { t: '단계별 쇠흙손 미장',
        steps: ['타설: 실 중앙 → 가장자리', '고름질: 자막대로 평활도 확보', '1차 미장: 1~2시간 내 블리딩수 제거', '2~4차 미장: 1~3시간 간격'] },
      { t: '측면완충재·신축줄눈',
        fig: S + '<rect x="40" y="50" width="220" height="70" class="bx"/><rect x="40" y="50" width="10" height="70" class="bx3"/>' +
          '<line x1="150" y1="50" x2="150" y2="120" class="rd dash"/>' +
          '<line x1="45" y1="40" x2="45" y2="48" class="ld"/><line x1="165" y1="40" x2="152" y2="58" class="ld"/>' +
          '<text x="30" y="34" class="s2">측면완충재</text>' +
          '<text x="160" y="34" class="s2">신축줄눈</text>' +
          '<text x="160" y="140" class="s2 r">균열 유도</text>' + E,
        pts: ['벽 하단 측면완충재 → 신축·팽창 흡수', '신축줄눈 설치로 균열 유도'] }
    ] },
    { h: '균열 저감대책 (양생 시)', subs: [
      { t: '출입통제·습윤양생',
        box: [ { h: '초기 통제', k: ['타설 후 3일 출입금지', '진동·충격 금지', '10MPa 이상 후 후속공정'] },
               { h: '습윤·온도', k: ['5℃ 이상 유지', '1회/일 이상 살수'] } ],
        to: '초기 강도 발현까지 보양 철저' }
    ] }
  ],
  end: '폭 0.2mm 이상 균열은 3개월 경과 후 무기질 결합재+수지로 균열 보수 실시'
});

// ================= 1605 실내공기질 =================
items.push({ no: 1605, topic: '실내공기질', ss: 81,
  q: '내부 도장공사 시 실내공기질 향상을 위한 시공 단계별 조치사항에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 실내공기질 통합관리 개념도 → 시공 전·중·후 조치사항 → 결론)',
  tip: '시공 전(친환경 자재·구간 분리·환기계획) → 중(도료 최소화·환기) → 후(Bake-out·Flush-out) 단계별로',
  key: ['VOCs', 'HB마크', '환경마크', 'MSDS', '공사·비공사 구간 분리', 'Bake-out', 'Flush-out', '광촉매(TiO2)'],
  wwh: ['VOCs 등 유해물질', '실내공기질 악화·건강장해', '단계별 체계적 관리'],
  flow: ['친환경 도료 선정', '구간 분리·환기계획', '도료 반입 최소화', '작업 중 환기', 'Bake-out·Flush-out'],
  figT: '실내공기질 통합관리 개념도',
  svg: '<svg viewBox="0 0 480 280">' +
    '<polyline points="40,80 240,20 440,80" fill="none" class="ln"/>' +
    '<rect x="60" y="80" width="360" height="170" class="bx"/>' +
    '<line x1="180" y1="80" x2="180" y2="250" class="ln"/><line x1="300" y1="80" x2="300" y2="250" class="ln"/>' +
    '<rect x="95" y="84" width="50" height="22" class="bx2"/><rect x="215" y="84" width="50" height="22" class="bx2"/><rect x="335" y="84" width="50" height="22" class="bx2"/>' +
    '<line x1="120" y1="108" x2="120" y2="140" class="ar"/><line x1="240" y1="108" x2="240" y2="140" class="ar"/><line x1="360" y1="108" x2="360" y2="140" class="ar"/>' +
    '<rect x="320" y="185" width="80" height="30" class="bx3"/>' +
    '<text x="120" y="100" text-anchor="middle" class="s2">AHU</text>' +
    '<text x="425" y="100" class="s2">기계환기</text>' +
    '<text x="360" y="205" text-anchor="middle" class="s2">VOC·HCHO</text>' +
    '<text x="360" y="172" text-anchor="middle">실시간 측정</text>' +
    '<text x="120" y="200" text-anchor="middle">구간 분리</text>' +
    '<text x="240" y="200" text-anchor="middle">작업 중 환기</text>' +
    '<text x="70" y="240" class="n">①</text><text x="190" y="240" class="n">②</text><text x="310" y="240" class="n">③</text>' +
    '</svg>',
  read: '①공사·비공사 구간 분리·친환경 자재 → ②작업 중 기계환기로 신선외기 공급 → ③실시간 공기질 측정·Flush-out 확인',
  code: '친·분·환 / 최·확·환 / 베·플·광',
  ov: ['① 내부 도장공사는 VOCs 등 유해물질이 다량 발생하여 실내공기질 악화·재실자 건강장해 우려',
       '② 사전관리-시공관리-사후관리 단계별 체계적 조치로 실내공기질 확보'],
  tree: { h: '실내공기질 저해요소', cols: [
      { h: '유해물질', k: ['VOCs·HCHO', '도료 용제 휘발'] },
      { h: '환기 부족', k: ['자연환기 부족', '기계환기 미설치'] },
      { h: '청소 불량', k: ['바탕면 이물질', '실내 비산먼지'] }],
    to: '공간 사용목적·공사 비산 고려 공기질 개선 조치' },
  blocks: [
    { h: '시공 전 (사전관리)', subs: [
      { t: '저VOC·친환경 도료',
        box: [ { h: '환경마크', k: ['인증 도료'] }, { h: 'HB마크', k: ['오염물질 방출 등급'] }, { h: 'MSDS', k: ['유해성 확인'] } ],
        to: '저VOC 인증 도료 선정으로 오염원 자체 저감' },
      { t: '공사·비공사 구간 분리',
        fig: S + '<rect x="40" y="20" width="160" height="110" class="bx"/>' +
          '<line x1="40" y1="75" x2="200" y2="75" class="ln dash"/>' +
          '<text x="50" y="68" class="s2">N Floor</text>' +
          '<text x="210" y="50" class="s2">도장공사</text>' +
          '<text x="210" y="106" class="s2">마감공사</text>' + E,
        pts: ['작업공간 분리 → 보양', '마감 완료 후 도장공사 실시'] },
      { t: '환기계획·자재 보관',
        fig: S + '<line x1="20" y1="130" x2="280" y2="130" class="ln"/>' +
          '<rect x="60" y="120" width="140" height="10" class="bx2"/><rect x="60" y="62" width="140" height="58" class="bx"/>' +
          '<path d="M55,62 Q130,40 205,62" fill="none" class="ln2"/>' +
          '<text x="20" y="34" class="s2">임시 차단</text>' +
          '<text x="210" y="50" class="s2">천막 보양</text>' +
          '<text x="210" y="100" class="s2">밀폐 보관</text>' + E,
        pts: ['도장공사 전 환기계획 수립', '도료 밀폐 보관, 외부 환경 차단'] }
    ] },
    { h: '시공 중', subs: [
      { t: '작업환경 조건',
        box: [ { h: '온도', k: ['5℃ 이상 유지'] }, { h: '습도', k: ['실내습도 85% 이하'] } ],
        to: '온·습도 조건 충족 후 도장' },
      { t: '사용 도료 최소화',
        fig: S + '<line x1="20" y1="80" x2="110" y2="80" class="ln"/><line x1="190" y1="80" x2="280" y2="80" class="ar"/>' +
          '<rect x="110" y="65" width="80" height="30" class="bx"/>' +
          '<line x1="50" y1="106" x2="60" y2="84" class="ld"/><line x1="240" y1="106" x2="230" y2="84" class="ld"/>' +
          '<text x="150" y="85" text-anchor="middle" class="s2">도장공사</text>' +
          '<text x="20" y="122" class="s2">필요량 반입</text>' +
          '<text x="196" y="122" class="s2">잔여자재 반출</text>' + E,
        pts: ['작업 전 도료 필요량만 반입', '작업 후 잔여자재 즉시 반출'] },
      { t: '오염원 확산방지·환기',
        fig: S + '<rect x="60" y="30" width="180" height="90" class="bx"/>' +
          '<line x1="20" y1="75" x2="58" y2="75" class="ar"/><line x1="242" y1="75" x2="285" y2="75" class="ar"/>' +
          '<text x="20" y="62" class="s2">급기</text>' +
          '<text x="250" y="62" class="s2">배기</text>' +
          '<text x="150" y="80" text-anchor="middle" class="s2">실내 도장</text>' +
          '<text x="150" y="22" text-anchor="middle" class="s2">기계환기</text>' + E,
        pts: ['도장면 외 비닐보양, 롤러·붓 위주', '송풍기·배풍기 별도 설치 → 신선외기'] }
    ] },
    { h: '시공 후 (사후관리)', subs: [
      { t: 'Bake-out',
        steps: ['사전준비: 창호 밀폐·가구 개방', '난방: 33~38℃ 8시간 유지', '환기: 외부창 개방 2시간', '3회 이상 반복'] },
      { t: 'Flush-out',
        steps: ['기계환기설비 TAB 실시', '외기 유입: 바닥 1㎡당 400㎥', '내기 배출: VOCs 배출'] },
      { t: '기능성 마감',
        box: [ { h: '광촉매', k: ['이산화티타늄(TiO2)'] }, { h: '기능성 코팅', k: ['오염물질 흡착·분해'] } ],
        to: '잔류 오염물질 저감' }
    ] }
  ],
  end: '시공 전 오염원 저감, 시공 중 확산 억제, 시공 후 농도 저감·검증으로 공기질 통합관리 체계 적용'
});

// ================= 1606 커튼월 누수 =================
items.push({ no: 1606, topic: '커튼월 누수', ss: 61,
  q: 'Curtain Wall의 누수원인과 방지대책에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요·누수 3요소 → 설계·재료·시공 원인 → 설계적·시공적·공통 대책 → 결론)',
  tip: '누수 3요소(물·틈·압력차) → 설계·재료·시공 원인 → 등압이론·2면 접착·Stack Joint·성능시험 대책',
  key: ['물·틈·압력차', '등압이론(Open Joint)', 'Weep Hole', '층간변위 추종', '2면 접착', 'Stack Joint', 'Mock-up Test', 'Field Test'],
  wwh: ['커튼월 접합부 누수', '수밀·기밀 성능 부족', '설계·시공·시험 관리'],
  flow: ['등압 설계', '층간변위 추종', 'Seal 시공기준', '단열라인 연속', '단계별 성능시험'],
  figT: '등압이론 (Open Joint) 누수 방지 원리',
  svg: '<svg viewBox="0 0 480 280">' +
    '<rect x="60" y="40" width="60" height="80" class="bx2"/><rect x="60" y="150" width="60" height="90" class="bx2"/>' +
    '<rect x="300" y="40" width="40" height="200" class="bx"/><rect x="290" y="120" width="10" height="30" class="bx3"/>' +
    '<polyline points="120,150 200,150 200,110" fill="none" class="ln2"/>' +
    '<line x1="20" y1="72" x2="55" y2="72" class="ar"/>' +
    '<line x1="190" y1="145" x2="130" y2="145" class="ar"/>' +
    '<line x1="278" y1="176" x2="292" y2="152" class="ld"/>' +
    '<text x="10" y="60">빗물</text>' +
    '<text x="10" y="140">외부 (Po)</text>' +
    '<text x="350" y="140">내부 (Pc)</text>' +
    '<text x="140" y="100">등압공간 (Po ≒ Pc)</text>' +
    '<text x="210" y="135" class="s2 r">60mm 이상</text>' +
    '<text x="230" y="182">기밀층</text>' +
    '<text x="126" y="138" class="n">①</text><text x="280" y="100" class="n">②</text><text x="206" y="166" class="n">③</text>' +
    '</svg>',
  read: '①빗물이 외부 개구부로 유입 → ②등압공간 Po≒Pc 로 압력차 제거 → ③60mm 이상 물막이로 차단 후 배수',
  code: '등·배·층 / 실·2면·단·스택 / 시험·환기',
  ov: ['① 커튼월 누수는 물·틈·압력차가 동시에 작용하여 접합부로 빗물이 침투하는 현상, 마감·단열 손상 유발',
       '② 등압·층간변위 추종 설계, Sealing 시공기준, 단계별 성능시험으로 수밀성 확보'],
  tree: { h: 'Curtain Wall 누수발생 원인', cols: [
      { h: '설계', k: ['풍하중 검토 미흡', 'Bar 구조검토 미흡', 'Weep Hole 미계획'] },
      { h: '재료', k: ['Sealing재 성능불량', 'Gasket 불량', '프레임 가공불량'] },
      { h: '시공', k: ['접합부 시공불량', '2면 접착 미준수', '부재 설치위치 불량'] }],
    to: '물+틈+압력차 동시 작용 시 누수 발생' },
  blocks: [
    { h: '누수 방지대책 (설계적 측면)', subs: [
      { t: '등압이론 적용',
        fig: S + '<rect x="40" y="10" width="30" height="50" class="bx2"/><rect x="40" y="90" width="30" height="50" class="bx2"/>' +
          '<rect x="220" y="10" width="30" height="130" class="bx"/><rect x="210" y="60" width="10" height="30" class="bx3"/>' +
          '<text x="12" y="80" class="s2">Po</text>' +
          '<text x="258" y="80" class="s2">Pc</text>' +
          '<text x="110" y="80" class="s2">등압공간</text>' +
          '<text x="150" y="124" class="s2">기밀층</text>' + E,
        pts: ['외부 Po ≒ 내부 Pc → 압력차 제거', '물막이 60mm 이상, 기밀층은 내측'] },
      { t: 'System별 배수 방식',
        fig: S + '<line x1="60" y1="10" x2="60" y2="140" class="ln"/><line x1="80" y1="10" x2="80" y2="140" class="ln"/>' +
          '<rect x="80" y="10" width="160" height="50" class="bx2"/><rect x="80" y="60" width="160" height="20" class="bx"/>' +
          '<line x1="150" y1="82" x2="150" y2="132" class="ar"/>' +
          '<text x="4" y="30" class="s2">Mullion</text>' +
          '<text x="160" y="75" text-anchor="middle" class="s2">Transom</text>' +
          '<text x="170" y="104" class="s2">Weep Hole</text>' + E,
        pts: ['Transom 거터 → 멀리언으로 유도', 'Glazing Pocket 물 → Weep Hole 배출'] },
      { t: '온도·층간변위 추종',
        fig: F_CWDRIFT,
        pts: ['멀리언 수축·팽창 여유 확보', '층간변위: Sliding·Rocking 추종'] }
    ] },
    { h: '누수 방지대책 (시공적 측면)', subs: [
      { t: 'Seal재 시공기준',
        fig: S + '<polyline points="60,30 60,130 160,130 160,30" fill="none" class="ln"/>' +
          '<rect x="100" y="10" width="16" height="110" class="bx2"/>' +
          '<rect x="84" y="30" width="16" height="18" class="bx3"/><rect x="116" y="30" width="16" height="18" class="bx3"/>' +
          '<rect x="84" y="100" width="16" height="20" class="bx"/><rect x="116" y="100" width="16" height="20" class="bx"/>' +
          '<text x="124" y="20" class="s2">유리</text>' +
          '<text x="170" y="44" class="s2">실링 6mm 이상</text>' +
          '<text x="170" y="114" class="s2">가스켓</text>' + E,
        pts: ['유리 물림·실링 6mm 이상', '구조용 실란트 접착폭·두께 6mm 이상'] },
      { t: '2면 접착 (Bond Breaker)',
        fig: S + '<rect x="40" y="40" width="70" height="70" class="conc"/><rect x="190" y="40" width="70" height="70" class="conc"/>' +
          '<rect x="110" y="40" width="80" height="30" class="bx3"/><line x1="112" y1="70" x2="188" y2="70" class="rd"/>' +
          '<line x1="100" y1="25" x2="40" y2="25" class="ar"/><line x1="200" y1="25" x2="260" y2="25" class="ar"/>' +
          '<text x="150" y="60" text-anchor="middle" class="s2">실링재</text>' +
          '<text x="150" y="30" text-anchor="middle" class="s2">신축</text>' +
          '<text x="100" y="132" class="s2">Bond Breaker</text>' + E,
        pts: ['하부 Bond Breaker 설치', '신축에 대응하여 Sealing재 파손 방지'] },
      { t: '단열라인 연속',
        box: [ { h: '취약부', k: ['Glazing Pocket', 'AL Bar'] }, { h: '개선', k: ['단열재·단열바 처리', '단열라인 끊김 방지'] } ],
        to: '단열성능 확보로 결로수 누수 방지' },
      { t: 'Stack Joint 구조개선',
        fig: F_CWJ3,
        pts: ['상향 이음·물끊기: 중력·표면장력 제어', 'Air Pocket·미로: 모세관·운동E 소멸'] }
    ] },
    { h: '누수 방지대책 (시험·유지관리)', subs: [
      { t: '단계별 성능시험',
        steps: ['설계: 풍동실험 (모형제작·풍압력)', '시공 전: 실물대시험 (층간변위·구조)', '시공: Field Test (수밀·기밀 확인)', '사용: 주기적 환기로 결로 억제'] }
    ] }
  ],
  end: '등압 설계·접합부 구조개선과 Sealing 시공기준 준수, 단계별 성능시험으로 누수 예방, 준공 후 정기 점검 필요'
});

// ================= 1607 커튼월 패스너 =================
items.push({ no: 1607, topic: '커튼월 패스너', ss: 60,
  q: '알루미늄 커튼월의 패스너(Fastener)의 요구성능, 긴결방식 및 시공 시 유의사항을 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 요구성능 3분류 → 긴결방식 Sliding·Locking·Fixed → 유의사항 6개 → 결론)',
  tip: '요구성능(힘 전달·변형 흡수·오차 흡수) + 긴결방식 3종 그림 + 유의사항(Loose Hole·풀림·방청·Anchor 오차)',
  key: ['1차·2차 Fastener', '힘의 전달', '변형 흡수', '오차 흡수', 'Sliding', 'Locking', 'Fixed', 'Loose Hole'],
  wwh: ['커튼월-구조체 연결부품', '외력·층간변위 대응', '방식 선정·오차 관리'],
  flow: ['전용 먹매김', '자재 검토·승인', 'Loose Hole 반영', '풀림 방지', '용접부 방청', 'Anchor 오차 관리'],
  figT: '패스너 설치 상세와 작용 외력',
  svg: '<svg viewBox="0 0 480 280">' +
    '<rect x="200" y="150" width="260" height="35" class="conc"/>' +
    '<rect x="90" y="20" width="20" height="240" class="bx2"/>' +
    '<polyline points="230,150 140,150 140,120" fill="none" class="ln2"/>' +
    '<rect x="110" y="110" width="30" height="25" class="bx3"/>' +
    '<rect x="110" y="185" width="90" height="10" class="bx"/>' +
    '<line x1="60" y1="30" x2="60" y2="70" class="ar"/><line x1="20" y1="130" x2="85" y2="130" class="ar"/><line x1="20" y1="200" x2="85" y2="200" class="ar"/>' +
    '<text x="118" y="30" class="s2">Curtain Wall Bar</text>' +
    '<text x="240" y="130" class="s2">1차 Fastener</text>' +
    '<text x="118" y="96" class="s2">2차 Fastener</text>' +
    '<text x="330" y="172" text-anchor="middle">Slab</text>' +
    '<text x="150" y="222" class="s2">층간방화</text>' +
    '<text x="20" y="45">하중</text><text x="20" y="118">풍압</text><text x="20" y="188">지진</text>' +
    '<text x="200" y="140" class="n">①</text><text x="145" y="118" class="n">②</text><text x="60" y="165" class="n">③</text>' +
    '</svg>',
  read: '①1차 Fastener 를 슬래브에 고정 → ②2차 Fastener 로 Bar 연결·오차 조정 → ③하중·풍압·지진력 전달, 층간변위 흡수',
  code: '힘·변·오 / 슬·로·픽 / 먹·자·루·풀·방·앵',
  ov: ['① 패스너는 커튼월을 구조체에 긴결하는 철물로 하중 전달과 층간변위·시공오차 흡수 성능 필요',
       '② 요구성능에 맞는 긴결방식 선정, Loose Hole·풀림 방지·방청 등 시공 유의사항 준수'],
  tree: { h: '패스너의 요구성능', cols: [
      { h: '힘의 전달', k: ['커튼월 자중 지지', '지진력 지지', '풍압력 지지'] },
      { h: '변형 흡수', k: ['수평 변형 추종', '수직 변형 추종', '온도변화 흡수'] },
      { h: '오차 흡수', k: ['구조물 오차', '제품 오차', '설치 오차'] }],
    to: '요구성능을 만족하는 Fastener 설계' },
  blocks: [
    { h: '패스너의 긴결방식', subs: [
      { t: 'Sliding 방식',
        fig: S + '<rect x="30" y="80" width="90" height="50" class="bx"/><rect x="125" y="80" width="90" height="50" class="bx"/>' +
          '<rect x="45" y="25" width="90" height="50" class="bx2"/><rect x="140" y="25" width="90" height="50" class="bx2"/>' +
          '<line x1="60" y1="14" x2="140" y2="14" class="ar"/>' +
          '<text x="150" y="18" class="s2">평행이동</text>' +
          '<text x="240" y="55" class="s2">N+1층</text>' +
          '<text x="240" y="110" class="s2">N층</text>' + E,
        pts: ['면내방향 변위 → 하부 고정·상부 Sliding', '주로 PC 커튼월'] },
      { t: 'Locking(Rocking) 방식',
        fig: S + '<polygon points="40,40 100,30 115,120 55,130" class="bx"/><polygon points="120,40 180,30 195,120 135,130" class="bx"/>' +
          '<path d="M70,100 Q55,70 85,55" fill="none" class="ar"/>' +
          '<text x="210" y="60" class="s2">회전 이동</text>' +
          '<text x="210" y="85" class="s2">PC 패널</text>' +
          '<text x="210" y="110" class="s2">층간변위</text>' + E,
        pts: ['면내방향 변위 → 패널 회전 추종', '상·하부 Loose Hole로 회전 흡수'] },
      { t: 'Fixed 방식',
        fig: S + '<polygon points="50,25 140,25 130,75 40,75" class="bx2"/><polygon points="145,25 230,25 220,75 135,75" class="bx2"/>' +
          '<polygon points="40,80 130,80 120,130 30,130" class="bx"/><polygon points="135,80 220,80 210,130 125,130" class="bx"/>' +
          '<text x="150" y="16" class="s2">Unit 변형 흡수</text>' +
          '<text x="240" y="55" class="s2">N+1층</text>' +
          '<text x="240" y="110" class="s2">N층</text>' + E,
        pts: ['커튼월 Unit 자체 변형으로 흡수', '주로 AL 커튼월에 사용'] }
    ] },
    { h: '시공 시 유의사항', subs: [
      { t: '전용 먹매김·자재 승인',
        steps: ['건축 기준선 확인', '커튼월 기준선 (수직·수평 피아노선)', 'Fastener 위치 결정', '자재 규격·재질·KS 인증 확인'] },
      { t: 'Loose Hole 반영',
        fig: S + '<rect x="110" y="20" width="80" height="110" class="bx"/>' +
          '<rect x="142" y="35" width="16" height="30" class="bx3"/><rect x="142" y="85" width="16" height="30" class="bx3"/>' +
          '<text x="200" y="55" class="s2">Loose Hole</text>' +
          '<text x="20" y="80" class="s2">Fastener</text>' +
          '<text x="200" y="105" class="s2">층간변위</text>' + E,
        pts: ['층간변위에 따른 Loose Hole', '오차범위 산정 후 Fastener 설치'] },
      { t: '풀림·방청·부식 방지',
        box: [ { h: '풀림 방지', k: ['이중너트', '스프링와셔'] },
               { h: '용접부 방청', k: ['Slag 제거 바탕처리', '전용 방청도료'] },
               { h: '이종금속', k: ['절연재·Taping', '접촉부식 방지'] } ],
        to: '체결부 풀림·부식 방지' },
      { t: 'Anchor 시공오차 관리',
        steps: ['수평 시공오차 ±25mm 관리', '수직 시공오차 ±10mm 관리', '매회 설치 시마다 검측'] }
    ] }
  ],
  end: 'Fastener는 외력 전달·층간변위 흡수의 핵심 부품, 긴결방식별 구조검토와 Mock-up 검증·체결 품질관리 필요'
});

// ================= 1608 피난안전구역 =================
items.push({ no: 1608, topic: '피난안전구역', ss: 0,
  q: '초고층 건축물 피난안전구역의 설치대상 및 설치기준에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 설치대상 그림 → 면적·층고·단열·계단·승강기·방재설비·방화·내화 기준 → 결론), 대상 층수·높이는 다른 답안 보충',
  tip: '대상(초고층 30개층마다·준초고층 1/2층 ±5개층) + 기준(면적식·층고 2.1m·단열·특별피난계단·제연·내화 3h)',
  key: ['초고층 50층·200m', '준초고층 30~49층·120m', '30개층마다 1개소', '전체층수 1/2 ±5개층', '면적 산정식', '층고 2.1m', '특별피난계단', '제연설비'],
  wwh: ['피난층 외 중간층 대피공간', '화재 시 인명피해 방지', '대상·기준 법규 준수'],
  flow: ['설치층 결정', '면적·층고 산정', '단열·내화구조', '계단·승강기 연결', '소방·제연설비'],
  figT: '피난안전구역 설치대상 (초고층·준초고층)',
  svg: '<svg viewBox="0 0 480 280">' +
    '<line x1="10" y1="230" x2="470" y2="230" class="ln"/>' +
    '<rect x="60" y="20" width="90" height="210" class="bx"/>' +
    '<rect x="60" y="80" width="90" height="12" class="bx3"/><rect x="60" y="155" width="90" height="12" class="bx3"/>' +
    '<line x1="165" y1="94" x2="165" y2="153" class="ar"/>' +
    '<rect x="290" y="70" width="80" height="160" class="bx"/>' +
    '<rect x="290" y="144" width="80" height="12" class="bx3"/>' +
    '<line x1="280" y1="110" x2="380" y2="110" class="ln dash"/><line x1="280" y1="190" x2="380" y2="190" class="ln dash"/>' +
    '<text x="172" y="130">30개층 이내</text>' +
    '<text x="385" y="155" class="s2">1/2층 ±5개층</text>' +
    '<text x="105" y="250" text-anchor="middle">초고층</text>' +
    '<text x="105" y="270" text-anchor="middle" class="s2">50층·200m 이상</text>' +
    '<text x="330" y="250" text-anchor="middle">준초고층</text>' +
    '<text x="330" y="270" text-anchor="middle" class="s2">30~49층·120m 이상</text>' +
    '<text x="40" y="92" class="n">①</text><text x="172" y="100" class="n">②</text><text x="262" y="158" class="n">③</text>' +
    '</svg>',
  read: '①초고층: 피난안전구역 설치 → ②30개층 이내마다 1개소 이상 → ③준초고층: 전체층수 1/2 해당층 상하 5개층 이내 1개소',
  code: '면·층·단·계·승·설·방·내',
  ov: ['① 피난안전구역은 피난층 또는 지상으로 통하는 직통계단과 직접 연결되는 중간층의 대피공간',
       '② 초고층·준초고층별 설치층 결정, 면적·층고·단열·피난·소방설비 기준 충족'],
  tree: { h: '피난안전구역 설치대상', cols: [
      { h: '초고층', k: ['50층 이상', '높이 200m 이상', '30개층마다 1개소'] },
      { h: '준초고층', k: ['30~49층', '높이 120~200m', '1/2층 ±5개층'] },
      { h: '설치 위치', k: ['직통계단과 직접 연결', '중간층 대피공간'] }],
    to: '층수·높이에 따라 설치층·개소 결정' },
  blocks: [
    { h: '설치기준 (면적·구조)', subs: [
      { t: '면적·층고',
        box: [ { h: '면적', k: ['(위층 재실자수×0.5)×0.28㎡', '바닥면적 산입, 용적률 제외'] }, { h: '층고', k: ['2.1m 이상'] } ],
        to: '재실자 대피 가능 면적·높이 확보' },
      { t: '단열재 설치',
        fig: S + '<rect x="30" y="30" width="170" height="12" class="bx3"/><rect x="30" y="42" width="170" height="66" class="bx"/><rect x="30" y="108" width="170" height="12" class="bx3"/>' +
          '<text x="115" y="80" text-anchor="middle" class="s2">피난안전구역</text>' +
          '<text x="210" y="40" class="s2">상부 단열</text>' +
          '<text x="210" y="118" class="s2">하부 단열</text>' + E,
        pts: ['상부: 최하층 거실 바닥 기준', '하부: 최상층 거실 반자·지붕 기준', '열손실·온도변화 최소화'] },
      { t: '특별피난계단',
        fig: S + '<rect x="20" y="20" width="260" height="110" class="bx"/>' +
          '<line x1="100" y1="20" x2="100" y2="130" class="ln"/><line x1="180" y1="20" x2="180" y2="130" class="ln"/>' +
          '<line x1="190" y1="40" x2="270" y2="40" class="ln"/><line x1="190" y1="55" x2="270" y2="55" class="ln"/><line x1="190" y1="100" x2="270" y2="100" class="ln"/><line x1="190" y1="115" x2="270" y2="115" class="ln"/>' +
          '<text x="60" y="80" text-anchor="middle" class="s2">ELEV</text>' +
          '<text x="140" y="80" text-anchor="middle" class="s2">부속실</text>' +
          '<text x="230" y="80" text-anchor="middle" class="s2">계단</text>' + E,
        pts: ['방화문 피난방향 개방, 자동폐쇄장치', '부속실 제연 (급기가압방식)', '내화구조, 마감은 불연재'] }
    ] },
    { h: '설치기준 (설비·방화)', subs: [
      { t: '피난용 승강기',
        steps: ['전 피난안전구역에 승하차 구조', '승강장 방화구획, 불연재 마감', '예비전원: 초고층 2h·준초고층 1h 이상'] },
      { t: '소방·피난설비',
        box: [ { h: '경보·소화', k: ['스프링클러', '자동화재탐지설비'] },
               { h: '피난·대피', k: ['급수전 1개소 이상', '예비전원 조명·유도등'] },
               { h: '통신', k: ['방재센터 연락 통신시설'] } ],
        to: '대피 중 생존·연락 가능 설비 확보' },
      { t: '제연설비',
        fig: S + '<rect x="30" y="20" width="140" height="110" class="bx"/>' +
          '<line x1="170" y1="60" x2="170" y2="110" class="rd"/>' +
          '<line x1="60" y1="80" x2="160" y2="80" class="ar"/>' +
          '<text x="50" y="62" class="s2">급기가압</text>' +
          '<text x="180" y="50" class="s2">차압 40Pa 이상</text>' +
          '<text x="180" y="124" class="s2">개방력 110N 이하</text>' + E,
        pts: ['차압 40Pa 이상 (SP 설치 시 12.5Pa)', '방화문 개방력 110N 이하'] },
      { t: '방화구획·내화성능',
        box: [ { h: '방화구획', k: ['마감재 불연재', '스프링클러 설치'] }, { h: '내화성능', k: ['기둥·보 3시간 이상', '바닥 2시간 이상'] } ],
        to: '화재 확산 차단·구조 안전 확보' }
    ] }
  ],
  end: '피난안전구역은 인명보호 최후 거점, 급기가압·자동폐쇄장치 연동 시공과 준공 전 제연 TAB 성능 검증 필요'
});

// ================= 1609 건설공해 =================
items.push({ no: 1609, topic: '건설공해', ss: 99,
  q: '공사현장에서 발생하는 건설공해의 종류와 방지대책에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 종류 그림·3분류 → 가설·토공 / 기초·골조 / 마감·기타 대책 → 결론), 소음 기준은 다른 답안 보충',
  tip: '종류(공사공해·건물공해·폐기물공해) + 공종별 방지대책(가설·토공 → 기초·골조 → 마감) + 소음 기준',
  key: ['공사공해', '건물공해', '폐기물공해', '가설울타리 1.8m', '자동식 세륜기', '저소음·저진동', 'OSC', '침사지'],
  wwh: ['공사로 인한 생활·자연환경 저해', '민원·공사 지연', '공종별 저감대책'],
  flow: ['가설울타리·세륜기', '계측관리', '저소음 공법·OSC', '방진막·비산방지', '침사지·분리수거'],
  figT: '건설공해의 종류 (공사공해·건물공해)',
  svg: '<svg viewBox="0 0 480 280">' +
    '<rect x="40" y="40" width="190" height="150" class="bx"/>' +
    '<rect x="40" y="205" width="190" height="35" class="bx3"/>' +
    '<rect x="300" y="50" width="50" height="190" class="bx"/><rect x="410" y="190" width="50" height="50" class="bx"/>' +
    '<line x1="260" y1="240" x2="470" y2="240" class="ln"/>' +
    '<circle cx="275" cy="35" r="10" class="rf"/>' +
    '<line x1="360" y1="95" x2="420" y2="95" class="ar"/>' +
    '<text x="135" y="90" text-anchor="middle">소음·진동·분진</text>' +
    '<text x="135" y="150" text-anchor="middle">지하수 오염</text>' +
    '<text x="135" y="228" text-anchor="middle">도로 (교통장애)</text>' +
    '<text x="360" y="80" class="s2">빌딩풍</text>' +
    '<text x="360" y="130" class="s2">전파 장해</text>' +
    '<text x="360" y="180" class="s2">일조 침해</text>' +
    '<text x="45" y="70" class="n">①</text><text x="44" y="232" class="n">②</text><text x="270" y="170" class="n">③</text>' +
    '</svg>',
  read: '①공사 중 소음·진동·분진·지하수 오염 → ②교통장애 (공사공해) → ③준공 후 일조·전파·빌딩풍 (건물공해)',
  code: '울·세·계 / 저·드·OSC / 방·침·분',
  ov: ['① 건설공해는 착공~준공까지 행해지는 건설공사로 인해 생활환경·자연환경을 저해하는 현상',
       '② 공종별 소음·진동·분진·수질 저감대책과 계측관리로 민원·피해 최소화'],
  tree: { h: '건설공해의 종류', cols: [
      { h: '공사공해', k: ['인접건물 균열', '소음·진동·분진', '지반침하·교통장애'] },
      { h: '건물공해', k: ['일조권 침해', '전파 방해', '빌딩풍해'] },
      { h: '폐기물공해', k: ['벤토나이트 폐액', '폐콘크리트', '아스콘·스티로폼'] }],
    to: '공사 중·준공 후 생활·자연환경 저해' },
  blocks: [
    { h: '방지대책 (가설 및 토공사)', subs: [
      { t: '가설울타리·세륜기',
        fig: S + '<rect x="20" y="40" width="40" height="90" class="bx"/>' +
          '<line x1="150" y1="70" x2="150" y2="130" class="ln2"/>' +
          '<line x1="10" y1="130" x2="290" y2="130" class="ln"/>' +
          '<rect x="190" y="90" width="80" height="30" class="bx2"/>' +
          '<line x1="62" y1="70" x2="146" y2="70" class="ar"/>' +
          '<text x="20" y="28" class="s2">주거시설</text>' +
          '<text x="70" y="60" class="s2">50m 이내</text>' +
          '<text x="78" y="118" class="s2">가설울타리</text>' +
          '<text x="200" y="80" class="s2">세륜기</text>' + E,
        pts: ['가설울타리 1.8m 이상 (50m 내 주거 3.0m)', '자동식 세륜기: 측면 살수시설'] },
      { t: '계측관리로 사전 대응',
        box: [ { h: '1차 (주의)', k: ['주변 침하·균열 점검', '대처공법 검토'] },
               { h: '2차 (경계)', k: ['대처공법 실시', '배면 그라우팅'] },
               { h: '3차 (위험)', k: ['관리치 초과', '공사중지·긴급대책'] } ],
        to: '단계별 계측관리로 균열·침하 사전 대응' }
    ] },
    { h: '방지대책 (기초 및 골조공사)', subs: [
      { t: '저소음·저진동 공법',
        steps: ['타격식 항타 → Pre-Boring 매입말뚝', '방음벽 설치로 소음 전달 방지'] },
      { t: 'Drop Head System',
        fig: S + '<rect x="20" y="30" width="260" height="15" class="conc"/>' +
          '<rect x="130" y="45" width="30" height="15" class="bx3"/><rect x="140" y="60" width="10" height="80" class="bx"/>' +
          '<text x="30" y="24" class="s2">Slab</text>' +
          '<text x="170" y="62" class="s2">Drop Head</text>' +
          '<text x="160" y="110" class="s2">동바리 존치</text>' + E,
        pts: ['콘크리트 타설·양생 후 Drop Head Down', '슬래브 거푸집 해체 소음·진동 저감'] },
      { t: 'OSC 공법',
        fig: S + '<rect x="40" y="20" width="140" height="40" class="bx"/><rect x="40" y="80" width="140" height="40" class="bx"/>' +
          '<line x1="110" y1="62" x2="110" y2="78" class="ar"/>' +
          '<text x="200" y="40" class="s2">Prefab</text>' +
          '<text x="200" y="75" class="s2">운반</text>' +
          '<text x="200" y="110" class="s2">조립</text>' + E,
        pts: ['현장 작업 최소화 → 소음·진동·비산먼지 저감', '레미콘·펌프카 차량 감소 → 교통장애 저감'] }
    ] },
    { h: '방지대책 (마감공사 및 기타)', subs: [
      { t: '비산방지·방진막',
        fig: S + '<rect x="40" y="30" width="100" height="110" class="bx"/>' +
          '<line x1="165" y1="20" x2="165" y2="140" class="ln dash"/>' +
          '<text x="90" y="90" text-anchor="middle" class="s2">건물</text>' +
          '<text x="178" y="50" class="s2">방진막</text>' +
          '<text x="178" y="100" class="s2">외벽 도장</text>' + E,
        pts: ['외부 도장 시 비산 → 방진막 설치', '비산 방지형 도장기구 사용'] },
      { t: '침사지·폐기물 관리',
        fig: S + '<polyline points="30,50 90,50 110,110 190,110 210,50 280,50" fill="none" class="ln"/>' +
          '<line x1="100" y1="80" x2="200" y2="80" class="bl"/>' +
          '<line x1="150" y1="75" x2="150" y2="25" class="ar"/>' +
          '<text x="160" y="30" class="s2">양수</text>' +
          '<text x="125" y="135" class="s2">침사지</text>' +
          '<text x="215" y="90" class="s2">청정수</text>' + E,
        pts: ['상부 청정수 양수, 슬러지 주기적 처리', '성상별 분리수거·순환골재 활용'] }
    ] }
  ],
  end: '주거지역 소음 기준(주간 65·조석 60·야간 50dB(A) 이하) 준수, 스마트 모니터링·친환경 기술 도입으로 ESG 경영 실현'
});

// ================= 1610 시공단계 위험요인 =================
items.push({ no: 1610, topic: '시공단계 Risk', ss: 84,
  q: '건축공사의 시공단계에서 발생할 수 있는 위험(Risk) 요인별 대응방안에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 평가·대응 매트릭스 → 회피·감소·전이·수용 전략별 대응방안 → 결론), 위험요인 분류는 다른 답안 보충',
  tip: '평가 매트릭스(발생확률×영향도) → 회피·감소·전이·수용 4대 전략별 구체적 대응방안',
  key: ['Risk = 확률×영향도', '회피', '감소', '전이', '수용', 'DfS', 'ESC 물가조정', '건설공사보험'],
  wwh: ['시공단계 위험요인', '공기지연·품질저하·안전사고', '4대 전략 대응'],
  flow: ['위험 식별', '분석·평가', '대응 (회피·감소·전이·수용)', '관리·모니터링'],
  figT: 'Risk 평가 및 대응 매트릭스',
  svg: '<svg viewBox="0 0 480 280">' +
    '<line x1="80" y1="240" x2="440" y2="240" class="ar"/><line x1="80" y1="240" x2="80" y2="20" class="ar"/>' +
    '<rect x="100" y="40" width="160" height="95" class="bx"/><rect x="260" y="40" width="160" height="95" class="bx2"/>' +
    '<rect x="100" y="135" width="160" height="95" class="bx3"/><rect x="260" y="135" width="160" height="95" class="bx"/>' +
    '<text x="180" y="95" text-anchor="middle" class="t">감소</text>' +
    '<text x="340" y="95" text-anchor="middle" class="t">회피</text>' +
    '<text x="180" y="190" text-anchor="middle" class="t">수용</text>' +
    '<text x="340" y="190" text-anchor="middle" class="t">전이</text>' +
    '<text x="4" y="30">발생확률</text>' +
    '<text x="380" y="266">영향도 →</text>' +
    '<text x="100" y="266" class="s2">Risk = 확률 × 영향도</text>' +
    '<text x="270" y="64" class="n">①</text><text x="110" y="64" class="n">②</text><text x="270" y="160" class="n">③</text>' +
    '</svg>',
  read: '①회피: 고위험은 계획 변경으로 원천 제거 → ②감소: 보완조치로 확률·피해 최소화 → ③전이: 계약·보험으로 이전, 잔여는 수용',
  code: '회·감·전·수 (DfS / 동바리·계측 / ESC·보험 / 예비비)',
  ov: ['① 건축물 초고층화·대형화·복합화, 중대재해처벌법 등으로 시공단계 리스크 관리 필요성 확대',
       '② 회피·감소·전이·수용 4대 전략을 공종별로 적용, 공정·안전·품질·원가 최적화'],
  tree: { h: '시공단계 위험요인', cols: [
      { h: '공정·원가', k: ['설계변경', '자재수급 지연', '물가상승'] },
      { h: '품질·안전', k: ['시공오류·부실', '추락·붕괴·화재'] },
      { h: '환경·계약', k: ['소음·분진', '계약분쟁', '태풍·집중호우'] }],
    to: '요인별 회피·감소·전이·수용 전략 적용' },
  blocks: [
    { h: '회피 전략 (작업취소·계획변경)', subs: [
      { t: 'DfS 위험원천 차단',
        fig: S + '<line x1="40" y1="20" x2="40" y2="130" class="ln"/><line x1="60" y1="20" x2="60" y2="130" class="ln"/>' +
          '<line x1="40" y1="50" x2="60" y2="50" class="ln"/><line x1="40" y1="80" x2="60" y2="80" class="ln"/><line x1="40" y1="110" x2="60" y2="110" class="ln"/>' +
          '<line x1="110" y1="75" x2="170" y2="75" class="ar"/>' +
          '<line x1="220" y1="20" x2="220" y2="130" class="ln2"/><line x1="220" y1="50" x2="280" y2="50" class="ln"/><line x1="220" y1="100" x2="280" y2="100" class="ln"/>' +
          '<text x="30" y="146" class="s2">비계</text>' +
          '<text x="200" y="146" class="s2">커튼월</text>' +
          '<text x="80" y="40" class="s2">석재·외장</text>' + E,
        pts: ['시공 전 시공자 참여 도면 검토', '비계 설치 작업 제거 → 추락·낙하 제거'] },
      { t: '공법 변경',
        box: [ { h: '토공사', k: ['흙막이 H-Pile → CIP 등', '연약지반·인접구조물 대응'] },
               { h: '골조공사', k: ['RC → PC·모듈러(OSC)', '고소작업 추락 방지'] } ],
        to: '위험요소 자체를 공법 변경으로 제거' },
      { t: '기상 예측 활용',
        steps: ['기상청 AI 예측 데이터 활용', '악천후 예상 시 T/C 양중 일정 변경'] }
    ] },
    { h: '감소 전략 (보완조치)', subs: [
      { t: '동바리 수평연결재·가새',
        fig: S + '<rect x="20" y="20" width="260" height="12" class="conc"/>' +
          '<line x1="40" y1="32" x2="40" y2="140" class="ln"/><line x1="100" y1="32" x2="100" y2="140" class="ln"/><line x1="160" y1="32" x2="160" y2="140" class="ln"/><line x1="220" y1="32" x2="220" y2="140" class="ln"/>' +
          '<line x1="40" y1="90" x2="220" y2="90" class="ln2"/><line x1="40" y1="140" x2="100" y2="32" class="rd"/>' +
          '<text x="110" y="60" class="s2">가새</text>' +
          '<text x="230" y="60" class="s2">동바리</text>' +
          '<text x="230" y="110" class="s2">수평연결재</text>' + E,
        pts: ['구조검토로 횡력 저항 증대', '동바리 붕괴 위험 감소'] },
      { t: '용접·용단 화재 감소',
        box: [ { h: '비산 방지', k: ['불꽃방지 매트', '소화기 배치'] }, { h: '가연물', k: ['반경 11m 이내 제거'] }, { h: '감시', k: ['화재감시자 배치'] } ],
        to: '화재·폭발 위험 감소' },
      { t: '스마트 계측 장비',
        fig: S + '<rect x="120" y="30" width="10" height="110" class="conc"/>' +
          '<line x1="20" y1="30" x2="120" y2="30" class="ln"/>' +
          '<rect x="150" y="10" width="90" height="20" class="bx"/>' +
          '<circle cx="170" cy="20" r="5" class="rf"/><circle cx="195" cy="20" r="5" class="rf"/><circle cx="220" cy="20" r="5" class="rf"/>' +
          '<line x1="130" y1="100" x2="200" y2="130" class="ld"/>' +
          '<text x="150" y="48" class="s2">안전 신호등</text>' +
          '<text x="20" y="60" class="s2">변형률계</text>' +
          '<text x="140" y="90" class="s2">하중계</text>' + E,
        pts: ['실시간 계측 → 신호등 표시', '위험 발생 시 즉시 작업 중단'] }
    ] },
    { h: '전이·수용 전략', subs: [
      { t: 'ESC 계약금액 조정',
        fig: S + '<rect x="10" y="20" width="70" height="30" class="bx"/><rect x="115" y="20" width="70" height="30" class="bx"/><rect x="220" y="20" width="70" height="30" class="bx"/>' +
          '<line x1="150" y1="80" x2="255" y2="80" class="ar"/><line x1="45" y1="120" x2="255" y2="120" class="ar"/>' +
          '<text x="45" y="40" text-anchor="middle" class="s2">입찰일</text>' +
          '<text x="150" y="40" text-anchor="middle" class="s2">계약일</text>' +
          '<text x="255" y="40" text-anchor="middle" class="s2">ESC</text>' +
          '<text x="160" y="100" class="s2">90일 경과</text>' +
          '<text x="60" y="142" class="s2">등락률 3% 이상</text>' + E,
        pts: ['계약 후 90일 경과 + 등락률 3% 이상', '철근·시멘트 가격변동 리스크 전이'] },
      { t: '재무 리스크 보험 이전',
        box: [ { h: '대상', k: ['대형 화재', '구조물 붕괴 재시공·피해보상'] }, { h: '보험', k: ['건설공사보험', '근재보험'] } ],
        to: '재무적 리스크를 보험으로 이전' },
      { t: '수용 전략',
        box: [ { h: '능동적 수용', k: ['비작업일수 반영 (혹서기·동절기)', '공사 예비비 편성'] }, { h: '수동적 수용', k: ['비상연락망·구급약 비치', '모의 대피 훈련'] } ],
        to: '사전예방 후 잔존 위험에 사후 대응' }
    ] }
  ],
  end: 'DfS로 근원적 위험 회피, 스마트 안전기술·계약조정·보험 병행으로 전 단계 리스크 관리 체계화'
});

// ================= 1611 시트방수 =================
items.push({ no: 1611, topic: '시트방수', ss: 70,
  q: '시트(Sheet) 방수 부착공법의 종류 및 하자방지 대책에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요·시트 종류 → 부착공법 2종 순서 → 합성고분자계·개량아스팔트·공통 하자방지 대책 → 결론)',
  tip: '시트 종류(합성고분자계·개량아스팔트) + 부착공법 순서 + 하자방지(이음 100mm·취약부 보강·물흐름 겹침)',
  key: ['합성고분자계 시트', '개량아스팔트 시트', '함수율 10% 이내', '접착제 도포', '이음 100mm 이상', '취약부 보강', '토치 가열', '물흐름 방향 겹침'],
  wwh: ['1~3mm 시트 부착 방수', '이음부·취약부 누수', '이음 일체화·보강'],
  flow: ['바탕면 처리', '프라이머 도포', '접착제 도포', '취약부 보강', '시트 부착·이음처리'],
  figT: '시트 이음부 겹침 (물흐름 방향)',
  svg: '<svg viewBox="0 0 480 280">' +
    '<rect x="30" y="190" width="420" height="40" class="conc"/>' +
    '<line x1="180" y1="186" x2="440" y2="186" class="ln2"/>' +
    '<polyline points="40,186 170,186 180,180 240,180" fill="none" class="ln2"/>' +
    '<line x1="180" y1="160" x2="240" y2="160" class="ar"/>' +
    '<line x1="180" y1="164" x2="180" y2="176" class="ln"/><line x1="240" y1="164" x2="240" y2="176" class="ln"/>' +
    '<line x1="60" y1="120" x2="160" y2="120" class="ar"/>' +
    '<text x="240" y="216" text-anchor="middle">바탕면 (함수율 10% 이내)</text>' +
    '<text x="180" y="150">겹침 100mm 이상</text>' +
    '<text x="40" y="105">물흐름 방향</text>' +
    '<text x="50" y="172">위쪽 시트</text>' +
    '<text x="300" y="172">아래쪽 시트</text>' +
    '<text x="250" y="176" class="n">①</text><text x="170" y="126" class="n">②</text><text x="40" y="222" class="n">③</text>' +
    '</svg>',
  read: '①이음 겹침폭 100mm 이상 확보 → ②물매 위쪽 시트가 아래쪽 시트 위로 (물흐름 방향) → ③바탕면 함수율 10% 이내에서 접착',
  code: '바·프·접·취·부 / 이·인·취·물·금',
  ov: ['① 시트방수는 합성고무·합성수지·고무아스팔트 등 1~3mm 시트를 바탕면에 부착하여 방수층 형성',
       '② 합성고분자계·개량아스팔트 시트방수로 구분, 공법별 유의사항 준수로 하자 예방'],
  tree: { h: '시트의 종류', cols: [
      { h: '가황 고무계', k: ['합성고무+유황성분'] },
      { h: '비가황·염화비닐', k: ['비가황 고무계', '염화비닐수지계'] },
      { h: '개량아스팔트', k: ['천연·합성고무+아스팔트'] }],
    to: '합성고분자계 시트와 개량아스팔트 시트로 구분' },
  blocks: [
    { h: '시트방수 부착공법의 종류', subs: [
      { t: '접착공법 (합성고분자)',
        steps:['바탕면 처리: 함수율 10% 이내', '프라이머 균일 도포 → 접착제 도포', '취약부 보강 (모서리·이음·균열부)', '시트 부착: 시트간 이음처리 유의'] },
      { t: '토치공법 (개량아스팔트)',
        fig: S + '<rect x="20" y="100" width="260" height="30" class="conc"/>' +
          '<line x1="30" y1="98" x2="140" y2="98" class="ln2"/>' +
          '<line x1="170" y1="40" x2="210" y2="90" class="ln2"/>' +
          '<text x="160" y="30" class="s2">Torch</text>' +
          '<text x="212" y="60" class="s2">시트 이면 가열</text>' +
          '<text x="40" y="122" class="s2">바탕면</text>' + E,
        pts: ['시트 이면과 바탕면 토치로 균일 가열', '겹침폭 길이·폭 방향 100mm 이상'] },
      { t: '기계적 고정공법',
        box: [ { h: '금속 고정', k: ['고정철물·디스크 고정', '강도·간격 준수', '시트 상호 열풍 융착'] }, { h: '특징', k: ['접착제 불필요', '바탕 함수율 영향 적음'] } ],
        to: '바탕 습윤·개수 공사에 유리한 부착공법' }
    ] },
    { h: '시트방수 하자방지 대책', subs: [
      { t: '이음처리 정밀 시공',
        fig: S + '<line x1="20" y1="44" x2="70" y2="44" class="ln2"/><line x1="50" y1="40" x2="100" y2="40" class="ln2"/>' +
          '<line x1="110" y1="44" x2="150" y2="44" class="ln2"/><line x1="140" y1="40" x2="190" y2="40" class="ln2"/><line x1="130" y1="36" x2="160" y2="36" class="rd"/>' +
          '<line x1="210" y1="44" x2="240" y2="44" class="ln2"/><line x1="240" y1="44" x2="270" y2="44" class="ln2"/><line x1="225" y1="40" x2="255" y2="40" class="rd"/>' +
          '<text x="20" y="70" class="s2">겹침 맞춤</text>' +
          '<text x="115" y="70" class="s2">보강 겹침</text>' +
          '<text x="215" y="70" class="s2">맞붙임</text>' +
          '<text x="20" y="120" class="s2 r">현장여건에 맞는 이음 선정</text>' + E,
        pts: ['이음 겹침부 100mm 이상', '전압으로 접착강도·수밀성 향상'] },
      { t: '취약부 덧붙임 보강',
        fig: S + '<polyline points="30,20 30,110 130,110" fill="none" class="ln"/>' +
          '<polyline points="36,50 36,104 100,104" fill="none" class="rd"/>' +
          '<line x1="160" y1="90" x2="240" y2="90" class="ln"/><line x1="260" y1="90" x2="290" y2="90" class="ln"/>' +
          '<rect x="240" y="90" width="20" height="50" class="bx"/>' +
          '<line x1="200" y1="86" x2="240" y2="86" class="rd"/>' +
          '<text x="50" y="80" class="s2">모서리 보강</text>' +
          '<text x="140" y="124" class="s2">300mm</text>' +
          '<text x="196" y="74" class="s2">200mm</text>' +
          '<text x="190" y="134" class="s2">Drain</text>' + E,
        pts: ['모서리·출입부 300mm 보강', 'Drain 주위 200mm 보강'] },
      { t: '물흐름 방향 겹침',
        box: [ { h: '겹침 방향', k: ['물매 위쪽 시트가', '아래쪽 시트 위로'] }, { h: '인장·주름', k: ['시트 인장력 금지', 'Air Pocket 방지'] } ],
        to: '물 흐름에 역행하지 않는 겹침으로 누수 방지' },
      { t: '자재보관·담수시험',
        box: [ { h: '자재 보관', k: ['습기 없는 곳', '세워서 보관'] }, { h: '검사·보호', k: ['담수시험 누수 확인', '보호층 조기 시공'] } ],
        to: '보관·검사·보호 관리로 시트 손상·누수 방지' }
    ] }
  ],
  end: '시트방수는 이음부 일체화가 품질 관건, 취약부 보강·물흐름 겹침·담수시험 확인과 보호층 시공으로 누수 예방'
});

// ================= 1612 철골 용접변형 =================
items.push({ no: 1612, topic: '철골 용접변형', ss: 52,
  q: '철골 용접 변형의 발생원인 및 방지대책에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 면내·면외 변형 유형 → 설계·재료·시공 원인 → 용접 전·중·후 대책 → 결론)',
  tip: '변형유형(면내·면외) + 원인(설계·재료·시공) + 용접 전·중·후 대책 (역변형·구속·순서·가열·피닝·PWHT)',
  key: ['면내변형', '면외변형(각변형)', '역변형법', '구속법', '대칭법·후퇴법', '가열교정', '피닝', 'PWHT'],
  wwh: ['용접열에 의한 영구 형상변화', '잔류응력·품질 저하', '용접 전·중·후 대책'],
  flow: ['역변형·개선형상', '가용접', '구속·냉각', '용접순서', '가열·피닝·PWHT'],
  figT: '철골 용접 변형의 유형 (면내·면외)',
  svg: '<svg viewBox="0 0 480 280">' +
    '<rect x="30" y="30" width="110" height="80" class="bx"/><line x1="85" y1="30" x2="85" y2="110" class="rd"/>' +
    '<line x1="105" y1="38" x2="105" y2="62" class="ar"/><line x1="105" y1="102" x2="105" y2="78" class="ar"/>' +
    '<rect x="185" y="30" width="110" height="80" class="bx"/><line x1="240" y1="30" x2="240" y2="110" class="rd"/>' +
    '<line x1="160" y1="70" x2="183" y2="70" class="ar"/><line x1="320" y1="70" x2="297" y2="70" class="ar"/>' +
    '<rect x="340" y="30" width="110" height="80" class="bx"/><line x1="395" y1="30" x2="395" y2="110" class="rd"/>' +
    '<polyline points="345,24 395,14 445,24" fill="none" class="ln dash"/>' +
    '<polyline points="30,205 85,228 140,205" fill="none" class="ln2"/>' +
    '<path d="M185,200 Q240,240 295,200" fill="none" class="ln2"/>' +
    '<path d="M340,210 Q367,185 395,210 Q423,235 450,210" fill="none" class="ln2"/>' +
    '<text x="20" y="20" class="s2">면내 변형</text>' +
    '<text x="20" y="160" class="s2">면외 변형</text>' +
    '<text x="85" y="132" text-anchor="middle">종수축</text>' +
    '<text x="240" y="132" text-anchor="middle">횡수축</text>' +
    '<text x="395" y="132" text-anchor="middle">회전변형</text>' +
    '<text x="85" y="262" text-anchor="middle">각변형</text>' +
    '<text x="240" y="262" text-anchor="middle">종굽힘</text>' +
    '<text x="395" y="262" text-anchor="middle">좌굴변형</text>' +
    '<text x="40" y="64" class="n">①</text><text x="195" y="104" class="n">②</text><text x="40" y="196" class="n">③</text>' +
    '</svg>',
  read: '①용접선 방향 수축(종수축) → ②용접선 직각 방향 수축(횡수축) → ③두께방향 온도차로 각변형 (면외)',
  code: '역·개·가 / 구·냉·순 / 가·피·후',
  ov: ['① 철골 용접 변형은 용접열에 의한 국부적 가열·냉각의 반복으로 모재에 발생하는 영구적 형상 변화',
       '② 용접부 팽창·수축 반복으로 잔류응력 증가, 구조물 품질·내구성 저하 초래'],
  tree: { h: '용접 변형의 발생원인', cols: [
      { h: '설계적', k: ['용접량 과다', '부재 강성 부족', '용접선 비대칭'] },
      { h: '재료적', k: ['열팽창계수 大', '항복강도 높음', '얇은 판두께'] },
      { h: '시공적', k: ['용접 전류 과다', '용접순서 불량', '부재 고정불량'] }],
    to: '용접열 팽창·수축 반복 → 변형·잔류응력' },
  blocks: [
    { h: '방지대책 (용접 전)', subs: [
      { t: '역변형법',
        fig: S + '<polyline points="20,110 90,80 160,110" fill="none" class="ln2"/>' +
          '<line x1="170" y1="95" x2="208" y2="95" class="ar"/>' +
          '<line x1="215" y1="100" x2="290" y2="100" class="ln2"/>' +
          '<text x="20" y="60" class="s2">변형 예상</text>' +
          '<text x="215" y="80" class="s2">용접 후</text>' +
          '<text x="230" y="124" class="s2">평탄</text>' + E,
        pts: ['각변형 발생 예측', '사전에 반대방향으로 소성굽힘'] },
      { t: '개선형상·가용접',
        box: [ { h: '개선형상 변경', k: ['V형 → X형·U형', '수축 단면적 균형'] }, { h: '가용접', k: ['본용접 전 실시', '부재 틀어짐 방지'] } ],
        to: '수축 균형·틀어짐 방지' }
    ] },
    { h: '방지대책 (용접 중)', subs: [
      { t: '구속법',
        fig: S + '<rect x="40" y="90" width="180" height="20" class="bx"/><rect x="80" y="75" width="120" height="15" class="bx2"/>' +
          '<polyline points="40,70 20,70 20,125 230,125 230,70 210,70" fill="none" class="ln2"/>' +
          '<line x1="117" y1="56" x2="117" y2="73" class="ar"/>' +
          '<text x="90" y="50" class="s2">구속 Jig</text>' +
          '<text x="160" y="50" class="s2">스트롱백</text>' +
          '<text x="100" y="104" class="s2">모재</text>' + E,
        pts: ['구속 Jig·스트롱백 체결', '면외변형 강제 억제 (잔류응력 주의)'] },
      { t: '냉각법',
        box: [ { h: '냉각', k: ['열영향부 주변 물·젖은 헝겊', '열전도 차단'] }, { h: '주의', k: ['급랭에 의한 취성파괴'] } ],
        to: '열영향부 냉각으로 팽창 억제' },
      { t: '용접순서 최적화',
        fig: S + '<rect x="10" y="40" width="60" height="30" class="bx"/><rect x="80" y="40" width="60" height="30" class="bx"/><rect x="150" y="40" width="60" height="30" class="bx"/><rect x="220" y="40" width="60" height="30" class="bx"/>' +
          '<line x1="40" y1="55" x2="18" y2="55" class="ar"/><line x1="40" y1="55" x2="62" y2="55" class="ar"/>' +
          '<line x1="100" y1="55" x2="85" y2="55" class="ar"/><line x1="120" y1="55" x2="105" y2="55" class="ar"/><line x1="138" y1="55" x2="123" y2="55" class="ar"/>' +
          '<line x1="155" y1="55" x2="170" y2="55" class="ar"/><line x1="185" y1="55" x2="200" y2="55" class="ar"/>' +
          '<line x1="225" y1="50" x2="245" y2="50" class="ar"/><line x1="275" y1="62" x2="255" y2="62" class="ar"/>' +
          '<text x="40" y="95" text-anchor="middle" class="s2">대칭법</text>' +
          '<text x="110" y="95" text-anchor="middle" class="s2">후퇴법</text>' +
          '<text x="180" y="95" text-anchor="middle" class="s2">비석법</text>' +
          '<text x="250" y="95" text-anchor="middle" class="s2">교호법</text>' + E,
        pts: ['대칭법·후퇴법·비석법·교호법', '용접순서 변경으로 열의 집중 방지'] }
    ] },
    { h: '방지대책 (용접 후)', subs: [
      { t: '가열교정법',
        fig: S + '<path d="M30,60 Q110,110 190,60" fill="none" class="ln2"/>' +
          '<line x1="120" y1="20" x2="108" y2="72" class="ln2"/>' +
          '<line x1="200" y1="85" x2="238" y2="85" class="ar"/>' +
          '<text x="60" y="125" class="s2">굽힘변형</text>' +
          '<text x="130" y="30" class="s2">화염 가열</text>' +
          '<text x="245" y="70" class="s2">교정</text>' + E,
        pts: ['산소-아세틸렌 화염 가열 후 냉각', '수축력으로 변형 교정, 표면온도 관리'] },
      { t: '피닝법',
        fig: S + '<rect x="30" y="100" width="240" height="20" class="bx"/>' +
          '<rect x="140" y="30" width="20" height="50" class="bx2"/>' +
          '<line x1="120" y1="40" x2="120" y2="92" class="ar"/>' +
          '<text x="170" y="50" class="s2">둥근 해머</text>' +
          '<text x="80" y="60" class="s2">타격</text>' +
          '<text x="170" y="94" class="s2">용접부</text>' + E,
        pts: ['냉각 중 끝이 둥근 해머로 타격', '소성변형 유도 → 수축 완화'] },
      { t: '후열처리 (PWHT)',
        steps: ['부재 전체적 가열', '서서히 냉각', '잔류응력 제거'] }
    ] }
  ],
  end: '발생 변형은 가열·기계적 교정(2차 잔류응력 유발), 용접 전·중·후 단계별 조치로 원천 예방이 핵심'
});

// ================= 1613 석재 표면 마무리·설치공법 =================
items.push({ no: 1613, topic: '석재 마무리·설치공법', ss: 0,
  q: '석공사에서 석재 표면 마무리의 종류와 설치공법에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 표면 마무리 3분류(손다듬·화염연마·분사) 입체도 → 건식(Fastener·Anchor·Truss·Open Joint) → 습식(온통사춤·깔기 Mortar) → GPC → 결론)',
  tip: '마무리 3분류(손다듬·화염연마·분사)를 부위별 입체도로, 설치공법은 건식·습식·GPC 단면 그림으로',
  key: ['혹두기·잔다듬·줄다듬', '버너구이', '물갈기·본갈기', 'Sand Blast', 'Fastener (Grouting·Non-Grouting)', 'Open Joint', '온통사춤', '깔기 Mortar', 'GPC'],
  wwh: ['석재 표면 질감·설치방식', '외관·내구성·미끄럼 방지', '부위별 적정 마무리·공법 선정'],
  flow: ['현장여건 검토', '마무리 선정', '설치공법 선정', '시공기준 준수', '외관·품질 확보'],
  figT: '부위별 석재 표면 마무리',
  svg: '<svg viewBox="0 0 480 280">' +
    '<rect x="60" y="30" width="30" height="150" class="bx3"/>' +
    '<rect x="90" y="30" width="240" height="150" class="bx2"/>' +
    '<line x1="90" y1="80" x2="330" y2="80" class="ln"/><line x1="90" y1="130" x2="330" y2="130" class="ln"/>' +
    '<circle cx="120" cy="50" r="2" class="dotf"/><circle cx="160" cy="62" r="2" class="dotf"/><circle cx="200" cy="48" r="2" class="dotf"/><circle cx="240" cy="64" r="2" class="dotf"/><circle cx="280" cy="52" r="2" class="dotf"/>' +
    '<line x1="110" y1="88" x2="110" y2="122" class="ln"/><line x1="140" y1="88" x2="140" y2="122" class="ln"/><line x1="170" y1="88" x2="170" y2="122" class="ln"/><line x1="200" y1="88" x2="200" y2="122" class="ln"/><line x1="230" y1="88" x2="230" y2="122" class="ln"/><line x1="260" y1="88" x2="260" y2="122" class="ln"/><line x1="290" y1="88" x2="290" y2="122" class="ln"/>' +
    '<polyline points="100,160 120,145 140,165 160,148 180,166 200,146 220,164 240,147 260,165 280,148 300,163 320,150" fill="none" class="ln"/>' +
    '<polygon points="60,180 330,180 380,230 110,230" class="bx"/>' +
    '<rect x="110" y="230" width="270" height="20" class="bx3"/>' +
    '<text x="20" y="22" class="s2">Sand Blast</text>' +
    '<text x="345" y="60">잔다듬</text>' +
    '<text x="345" y="110">줄다듬</text>' +
    '<text x="345" y="160">혹두기</text>' +
    '<text x="190" y="212">물갈기·본갈기</text>' +
    '<text x="390" y="246">버너구이</text>' +
    '<text x="390" y="266" class="s2">Non-slip</text>' +
    '<text x="338" y="24" class="n">①</text><text x="70" y="222" class="n">②</text><text x="452" y="246" class="n">③</text>' +
    '</svg>',
  read: '①벽 외부는 손다듬(혹두기·줄다듬·잔다듬) 질감 → ②바닥·내부는 물갈기·본갈기 연마 → ③계단·Ramp 는 버너구이로 미끄럼 방지',
  code: '손(혹·잔·줄) 화(버너·갈기) 분(샌드·솔) / 건(F·A·T·O) 습(온·깔) GPC',
  ov: ['① 석재는 강도·내구성이 우수하고 외관이 미려한 내·외부 마감재, 마무리 종류별로 질감 표현',
       '② 표면 마무리 종류와 설치부위·공법별 특징을 고려해 공법 선정, 시공성·외관 확보'],
  tree: { h: '석재 표면 마무리 종류', cols: [
      { h: '손다듬', k: ['혹두기', '정다듬·잔다듬', '줄다듬'] },
      { h: '화염·연마', k: ['버너구이', '본갈기', '물갈기'] },
      { h: '분사', k: ['Sand Blast', '솔다듬', '브러쉬'] }],
    to: '석공사 마감 위치별 적정 마무리 선정' },
  blocks: [
    { h: '석재 표면 마무리 종류', subs: [
      { t: '손다듬',
        fig: S + '<rect x="15" y="20" width="80" height="80" class="bx2"/><rect x="110" y="20" width="80" height="80" class="bx2"/><rect x="205" y="20" width="80" height="80" class="bx2"/>' +
          '<polyline points="20,60 30,45 40,70 50,42 60,68 70,46 80,66 90,50" fill="none" class="ln"/>' +
          '<circle cx="125" cy="40" r="2" class="dotf"/><circle cx="150" cy="55" r="2" class="dotf"/><circle cx="175" cy="38" r="2" class="dotf"/><circle cx="130" cy="78" r="2" class="dotf"/><circle cx="165" cy="85" r="2" class="dotf"/>' +
          '<line x1="220" y1="28" x2="220" y2="92" class="ln"/><line x1="235" y1="28" x2="235" y2="92" class="ln"/><line x1="250" y1="28" x2="250" y2="92" class="ln"/><line x1="265" y1="28" x2="265" y2="92" class="ln"/>' +
          '<text x="55" y="125" text-anchor="middle" class="s2">혹두기</text>' +
          '<text x="150" y="125" text-anchor="middle" class="s2">잔다듬</text>' +
          '<text x="245" y="125" text-anchor="middle" class="s2">줄다듬</text>' + E,
        pts: ['혹두기 → 정다듬 → 잔다듬 → 줄다듬', '거친 자연 질감, 외벽·기단부'] },
      { t: '화염·연마',
        fig: S + '<rect x="20" y="100" width="120" height="25" class="bx2"/><line x1="40" y1="30" x2="80" y2="80" class="ln2"/><line x1="82" y1="84" x2="90" y2="98" class="rd"/>' +
          '<rect x="170" y="100" width="120" height="25" class="bx2"/><ellipse cx="230" cy="90" rx="35" ry="8" class="bx3"/><line x1="230" y1="82" x2="230" y2="30" class="ln2"/>' +
          '<text x="20" y="25" class="s2">버너</text>' +
          '<text x="98" y="80" class="s2">30~40mm</text>' +
          '<text x="240" y="40" class="s2">연마기</text>' +
          '<text x="80" y="145" text-anchor="middle" class="s2">버너구이</text>' +
          '<text x="230" y="145" text-anchor="middle" class="s2">물갈기·본갈기</text>' + E,
        pts: ['버너구이: 미끄럼 방지, 계단·바닥', '본갈기·물갈기: 광택, 내부 바닥·벽'] },
      { t: '분사',
        box: [ { h: 'Sand Blast', k: ['모래 고압 분사', '균일한 거친 면'] }, { h: '솔다듬·브러쉬', k: ['Brush 마감', '부드러운 질감'] } ],
        to: '분사 마감으로 미끄럼 방지·질감 표현' }
    ] },
    { h: '설치공법 (건식공법)', subs: [
      { t: 'Fastener 형식',
        fig: S + '<rect x="20" y="10" width="40" height="120" class="conc"/><polyline points="60,60 110,60 110,45" fill="none" class="ln2"/>' +
          '<rect x="60" y="62" width="20" height="16" class="bx3"/><line x1="110" y1="52" x2="140" y2="52" class="ln"/>' +
          '<rect x="140" y="10" width="25" height="120" class="bx2"/>' +
          '<text x="40" y="146" text-anchor="middle" class="s2">구조체</text>' +
          '<text x="152" y="146" text-anchor="middle" class="s2">석재</text>' +
          '<text x="180" y="30" class="s2">꽂음촉</text>' +
          '<text x="180" y="56" class="s2">Fastener</text>' +
          '<text x="180" y="85" class="s2">에폭시</text>' + E,
        pts: ['Grouting: 에폭시 충전 고정', 'Non-Grouting: Slot Hole 오차 조정', '고정철물 전부 STS304'] },
      { t: 'Anchor 긴결공법',
        box: [ { h: '상부 Fastener', k: ['석재 고정용'] }, { h: '하부 Fastener', k: ['석재 지지용'] } ],
        to: '상부 석재 하중이 하부 석재로 전달되지 않게 긴결' },
      { t: '강재 Truss 지지',
        steps: ['지상에서 Truss 에 석재 부착', 'Unit 화 후 양중 설치', 'Unit Joint 처리'] },
      { t: 'Open Joint 공법',
        fig: S + '<rect x="60" y="10" width="20" height="130" class="conc"/>' +
          '<polygon points="150,10 175,10 175,60 160,60 160,66 150,66" class="bx2"/><polygon points="150,74 160,74 160,68 175,68 175,140 150,140" class="bx2"/>' +
          '<line x1="260" y1="64" x2="185" y2="64" class="ar"/>' +
          '<text x="265" y="70" class="s2">P</text>' +
          '<text x="105" y="70" class="s2">P1</text>' +
          '<text x="25" y="70" class="s2">P2</text>' +
          '<text x="115" y="35" text-anchor="middle" class="s2">등압공간</text>' +
          '<text x="215" y="125" class="s2">P=P1&gt;P2</text>' + E,
        pts: ['석재 사이 Sealant 없음, 등압공간', '틈으로 물 이동·압력차 제거, 통기'] }
    ] },
    { h: '설치공법 (습식공법·GPC)', subs: [
      { t: '온통사춤 (외벽)',
        fig: S + '<rect x="20" y="10" width="50" height="115" class="conc"/><rect x="70" y="10" width="40" height="115" class="bx3"/><rect x="110" y="10" width="25" height="115" class="bx2"/>' +
          '<polyline points="55,40 122,40 122,32" fill="none" class="ln2"/><line x1="70" y1="132" x2="110" y2="132" class="ld"/>' +
          '<text x="150" y="44" class="s2">연결철물 D10</text>' +
          '<text x="150" y="85" class="s2">사춤 Mortar</text>' +
          '<text x="150" y="118" class="s2">석재</text>' +
          '<text x="72" y="147" class="s2">40mm</text>' + E,
        pts: ['구조체~석재 40mm 사춤 Mortar', '사춤 1:3, 종방향 철근 @600 D10'] },
      { t: '깔기 Mortar (바닥)',
        fig: S + '<rect x="20" y="100" width="260" height="40" class="conc"/><rect x="20" y="70" width="260" height="30" class="bx3"/>' +
          '<rect x="20" y="50" width="128" height="20" class="bx2"/><rect x="152" y="50" width="128" height="20" class="bx2"/>' +
          '<text x="40" y="40" class="s2">석재</text>' +
          '<text x="150" y="90" text-anchor="middle" class="s2">깔기 Mortar (1:3)</text>' +
          '<text x="150" y="126" text-anchor="middle" class="s2">구조체 Slab</text>' +
          '<text x="200" y="40" class="s2">40~70mm</text>' + E,
        pts: ['된비빔 Mortar 40~70mm 깔기', 'Cement paste 살포, 고무망치 다짐'] },
      { t: 'GPC 공법',
        fig: S + '<rect x="20" y="40" width="260" height="60" class="conc"/><rect x="20" y="100" width="260" height="18" class="bx2"/>' +
          '<polyline points="100,100 120,60 140,100" fill="none" class="ln2"/><polyline points="180,100 200,60 220,100" fill="none" class="ln2"/>' +
          '<line x1="150" y1="34" x2="150" y2="58" class="ld"/>' +
          '<text x="150" y="28" text-anchor="middle" class="s2">꺾쇠 Anchor</text>' +
          '<text x="30" y="140" class="s2">석재 (화강석)</text>' +
          '<text x="200" y="140" class="s2">PC Concrete</text>' + E,
        pts: ['석판 뒷면 꺾쇠 → PC 일체 생산', '공기단축·원가절감·안전성 확보'] }
    ] }
  ],
  end: '현장여건 검토 → 적정 마무리·설치공법 선정 → 시공기준 준수로 공법별 품질과 외관 확보'
});

// ================= 1614 커튼월 조인트 유형·누수 =================
items.push({ no: 1614, topic: '커튼월 Joint 유형·누수', ss: 61,
  q: '커튼월 조인트의 유형과 누수원인 및 방지대책에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → Joint 유형(Closed·Open) 단면 → 역학적·설계적 원인 6그림 → 재료·시공·환경 원인 → 구조개선·변위·Sealant 기준·Mock-up 대책 → 결론)',
  tip: 'Joint 유형(Closed·Open) 단면 + 역학적 원인 6그림(중력·표면장력·모세관·운동E·기압차·3요소)이 핵심',
  key: ['Closed Joint', 'Open Joint (등압)', '1차·2차 Seal', '물·틈·압력차', '중력·표면장력·모세관', '운동에너지·기압차', '3면 접착 방지', 'Mock-up Test'],
  wwh: ['커튼월 Joint 의 누수', '마감·단열 손상, 수밀성 저하', 'Joint 구조개선·Sealant 기준'],
  flow: ['Joint 유형 선정', '구조개선 설계', '변위 추종', 'Sealant 기준 시공', 'Mock-up·점검'],
  figT: '커튼월 누수의 역학적 원인',
  svg: '<svg viewBox="0 0 480 280">' +
    '<rect x="20" y="20" width="440" height="240" class="bx"/>' +
    '<line x1="166" y1="20" x2="166" y2="260" class="ln"/><line x1="313" y1="20" x2="313" y2="260" class="ln"/><line x1="20" y1="140" x2="460" y2="140" class="ln"/>' +
    '<polygon points="50,30 140,30 140,60 50,72" class="bx2"/><polygon points="50,82 140,70 140,105 50,105" class="bx2"/><line x1="40" y1="70" x2="70" y2="77" class="ar"/>' +
    '<rect x="196" y="30" width="90" height="35" class="bx2"/><rect x="196" y="75" width="90" height="30" class="bx2"/><polyline points="186,62 200,68 240,68" fill="none" class="ar"/>' +
    '<rect x="343" y="30" width="90" height="38" class="bx2"/><rect x="343" y="72" width="90" height="33" class="bx2"/><line x1="335" y1="70" x2="390" y2="70" class="ar"/>' +
    '<rect x="50" y="150" width="90" height="35" class="bx2"/><rect x="50" y="195" width="90" height="30" class="bx2"/><line x1="26" y1="175" x2="70" y2="190" class="ar"/>' +
    '<rect x="196" y="150" width="90" height="35" class="bx2"/><rect x="196" y="195" width="90" height="30" class="bx2"/><line x1="180" y1="190" x2="270" y2="190" class="ar"/>' +
    '<circle cx="370" cy="185" r="22" class="ln"/><circle cx="405" cy="185" r="22" class="ln"/><circle cx="387" cy="210" r="22" class="ln"/>' +
    '<text x="93" y="130" text-anchor="middle">중력</text>' +
    '<text x="240" y="130" text-anchor="middle">표면장력</text>' +
    '<text x="388" y="130" text-anchor="middle">모세관</text>' +
    '<text x="93" y="252" text-anchor="middle">운동에너지</text>' +
    '<text x="240" y="252" text-anchor="middle">기압차</text>' +
    '<text x="388" y="252" text-anchor="middle">물·틈·압력차</text>' +
    '<text x="30" y="60" class="n">①</text><text x="420" y="160" class="n">②</text><text x="160" y="232" class="n">③</text>' +
    '</svg>',
  read: '①중력·표면장력·모세관으로 틈 사이 물 이동 → ②물·틈·압력차 3요소 동시 작용 시 누수 → ③운동에너지·기압차 제거(미로·등압)로 차단',
  code: '유형: 클로즈(1·2차 Seal) 오픈(등압) / 원인: 중·표·모·운·기 / 대책: 구·변·실·3면·목업',
  ov: ['① 커튼월은 공장 생산 경량 외벽, 건식 조립으로 Joint 부위에서 누수 빈번 발생',
       '② 물·틈·압력차 누수 원인을 설계·재료·시공·관리 측면에서 차단하는 대책 필요'],
  tree: { h: '커튼월 누수의 주요 원인', cols: [
      { h: '역학적·설계적', k: ['중력·표면장력', '모세관·운동E', '기압차'] },
      { h: '재료·시공적', k: ['구조/방수용 혼용', '층간변위 추종불량', 'Bond Breaker 누락'] },
      { h: '환경·관리적', k: ['실내 환기 부족', '내·외부 온도차', '정기 점검 미흡'] }],
    to: '물·틈·압력차 중 하나만 제거해도 누수 방지' },
  blocks: [
    { h: '커튼월 Joint 유형', subs: [
      { t: 'Closed Joint',
        fig: S + '<line x1="90" y1="15" x2="90" y2="130" class="ln2"/><line x1="210" y1="15" x2="210" y2="130" class="ln2"/>' +
          '<circle cx="96" cy="30" r="6" class="rf"/><circle cx="204" cy="30" r="6" class="rf"/>' +
          '<polyline points="110,40 110,70 150,70 130,105" fill="none" class="ln"/><line x1="130" y1="105" x2="112" y2="128" class="ar"/>' +
          '<line x1="68" y1="56" x2="92" y2="36" class="ld"/><line x1="232" y1="56" x2="208" y2="36" class="ld"/>' +
          '<text x="10" y="30" class="s2">실외</text><text x="245" y="30" class="s2">실내</text>' +
          '<text x="10" y="64" class="s2">1차 Seal</text><text x="234" y="64" class="s2">2차 Seal</text>' +
          '<text x="150" y="128" class="s2">배수구멍</text>' + E,
        pts: ['1차 Seal 파손 시 2차 Seal 전 배수', '틈새 제거하는 수밀 System'] },
      { t: 'Open Joint',
        fig: S + '<rect x="40" y="10" width="30" height="50" class="bx2"/><rect x="40" y="80" width="30" height="60" class="bx2"/>' +
          '<polyline points="70,80 100,80 100,64" fill="none" class="ln2"/>' +
          '<rect x="230" y="10" width="30" height="130" class="bx"/><line x1="200" y1="114" x2="230" y2="100" class="ld"/>' +
          '<text x="10" y="76" class="s2">Po</text>' +
          '<text x="190" y="76" class="s2">Pc</text>' +
          '<text x="150" y="40" text-anchor="middle" class="s2">등압공간</text>' +
          '<text x="160" y="128" class="s2">기밀층</text>' + E,
        pts: ['Po ≒ Pc → 압력차 제거, 소량 유입 허용', '외부 우수막 + 내부 기밀층'] }
    ] },
    { h: '커튼월 누수 원인', subs: [
      { t: '역학적·설계적',
        box: [ { h: '물', k: ['빗물·결로수'] }, { h: '틈', k: ['Joint·Sealant 파손'] }, { h: '압력차', k: ['중력·모세관·기압차'] } ],
        to: '3요소 동시 작용 시 누수 발생' },
      { t: '재료·시공적',
        box: [ { h: 'Sealant', k: ['구조용/방수용 혼용', 'Bond Breaker 미사용'] }, { h: 'C/W 자재', k: ['온도변화 추종 불량', '가공·조립 오류'] } ],
        to: '자재 성능·시공 정밀도 부족' },
      { t: '환경·관리적',
        box: [ { h: '환경', k: ['실내 환기·통풍 부족', '내·외부 온도차'] }, { h: '관리', k: ['생활습관', '주기적 점검 미흡'] } ],
        to: '결로수·노후로 인한 누수' }
    ] },
    { h: '커튼월 누수 방지대책', subs: [
      { t: '접합부 구조개선', fig: F_CWJ3,
        pts: ['이음 방향 상향, 물끊기·Air Pocket', '미로 형태로 운동에너지 소멸'] },
      { t: '온도·층간변위 고려', fig: F_CWDRIFT,
        pts: ['수축·팽창 Joint 여유 확보', '층간변위 δ 추종 Fastener'] },
      { t: 'Sealant 폭·깊이',
        fig: S + '<rect x="40" y="30" width="80" height="90" class="conc"/><rect x="180" y="30" width="80" height="90" class="conc"/>' +
          '<rect x="120" y="30" width="60" height="40" class="bx3"/><circle cx="150" cy="80" r="10" class="rf"/>' +
          '<line x1="120" y1="20" x2="180" y2="20" class="ld"/><line x1="150" y1="128" x2="150" y2="92" class="ld"/>' +
          '<text x="146" y="14" class="s2">W</text>' +
          '<text x="104" y="55" class="s2">D</text>' +
          '<text x="150" y="142" text-anchor="middle" class="s2">Back-up재</text>' + E,
        pts: ['W≥15mm: ½W<D≤⅔W', '10≤W<15mm: ⅔W≤D<W', 'Bond Breaker 로 3면 접착 방지'] },
      { t: '성능검증·점검',
        steps: ['적정 Sealant (KS 인증) 사용', '사전 Mock-up Test 성능검증', '기온·날씨 고려 환기, 정기 점검'] }
    ] }
  ],
  end: '누수방지 핵심은 Joint 유형별 설계 검토와 Sealant·C/W 자재 관리, 주기적 점검·관리'
});

// ================= 1615 옥상정원 방수·방근 =================
items.push({ no: 1615, topic: '옥상정원 방수·방근', ss: 73,
  q: '옥상정원을 위한 방수·방근공법 적용 시 시공형태별 특징과 시공환경에 따른 유의사항에 대하여 설명하시오.',
  src: '스터디 우수답안 요약 (구성: 개요 → 옥상정원 구성요소 단면 → 시공형태별 특징(저관리경량형·관리중량형) → 사전검토 → 방수층 → 방근층 → 배수·Filter층 → 결론)',
  tip: '구성요소 단면(방수→방근→배수→여과→토양) + 경량형·중량형 비교 + 시공단계별(사전검토·방수·방근·배수) 유의사항',
  key: ['옥상정원 구성요소', '저관리 경량형', '관리 중량형', '방근층', '방수 치켜올림', '배수층·토양여과층', '담수시험 48h', '시트 겹침 100mm'],
  wwh: ['옥상 녹화층 하부 방수·방근', '누수·뿌리 침투·하중 문제', '형태별 계획 + 단계별 관리'],
  flow: ['사전검토', '바탕처리', '방수층', '방근층', '배수·여과층', '토양·식재'],
  figT: '옥상정원의 구성요소',
  svg: '<svg viewBox="0 0 480 280">' +
    '<rect x="40" y="80" width="20" height="180" class="conc"/>' +
    '<rect x="60" y="225" width="320" height="35" class="conc"/>' +
    '<rect x="60" y="216" width="320" height="9" class="bx3"/>' +
    '<rect x="60" y="207" width="320" height="9" class="bx2"/>' +
    '<rect x="60" y="190" width="320" height="17" class="bx"/>' +
    '<line x1="60" y1="185" x2="380" y2="185" class="ln dash"/>' +
    '<rect x="60" y="130" width="320" height="55" class="soil"/>' +
    '<polyline points="64,216 64,110" fill="none" class="rd"/>' +
    '<line x1="220" y1="130" x2="220" y2="85" class="ln2"/><circle cx="220" cy="62" r="26" class="bx2"/>' +
    '<line x1="380" y1="155" x2="396" y2="116" class="ld"/><line x1="380" y1="185" x2="396" y2="141" class="ld"/>' +
    '<line x1="380" y1="198" x2="396" y2="166" class="ld"/><line x1="380" y1="211" x2="396" y2="191" class="ld"/>' +
    '<line x1="380" y1="220" x2="396" y2="216" class="ld"/><line x1="380" y1="242" x2="396" y2="246" class="ld"/>' +
    '<text x="400" y="120" class="s2">육성토양층</text>' +
    '<text x="400" y="145" class="s2">토양여과층</text>' +
    '<text x="400" y="170" class="s2">배수층</text>' +
    '<text x="400" y="195" class="s2">방근층</text>' +
    '<text x="400" y="220" class="s2">방수층</text>' +
    '<text x="400" y="250" class="s2">구조체</text>' +
    '<text x="70" y="100" class="n">①</text><text x="140" y="70" class="n">②</text><text x="320" y="120" class="n">③</text>' +
    '</svg>',
  read: '①방수층을 파라펫까지 치켜올림 → ②방근층으로 뿌리 침투 차단 → ③배수층·여과층으로 토양 유실·정체수 방지',
  code: '형태: 경량(초화·200↓) 중량(교목·200↑) / 단계: 검토·방수·방근·배수',
  ov: ['① 옥상정원은 상부에 토양·식재·배수계를 구성하는 녹화공법, 구조체 방수·방근이 핵심',
       '② 방수층·방근층 재료 선정, 공법별 시공 적정성, 배수·하중 관리 통합 검토 필요'],
  tree: { h: '옥상정원 하자 요인', cols: [
      { h: '방수', k: ['바탕 함수율 과다', '치켜올림 부족', '이음부 처리불량'] },
      { h: '방근', k: ['뿌리 침투', '방근층 겹침 불량'] },
      { h: '배수·하중', k: ['배수층 막힘', '토양 유실', '녹화하중 과다'] }],
    to: '방수·방근·배수·하중을 형태별로 통합 관리' },
  blocks: [
    { h: '시공형태별 특징', subs: [
      { t: '경량형·중량형',
        fig: S + '<rect x="20" y="110" width="110" height="20" class="conc"/><rect x="20" y="95" width="110" height="15" class="soil"/>' +
          '<line x1="40" y1="95" x2="40" y2="86" class="ln"/><line x1="70" y1="95" x2="70" y2="86" class="ln"/><line x1="100" y1="95" x2="100" y2="86" class="ln"/>' +
          '<rect x="170" y="110" width="110" height="20" class="conc"/><rect x="170" y="60" width="110" height="50" class="soil"/>' +
          '<line x1="225" y1="60" x2="225" y2="34" class="ln2"/><circle cx="225" cy="20" r="14" class="bx2"/>' +
          '<text x="75" y="70" text-anchor="middle" class="s2">200mm 이하</text>' +
          '<text x="225" y="90" text-anchor="middle" class="s2">200mm 초과</text>' +
          '<text x="75" y="146" text-anchor="middle" class="s2">저관리 경량형</text>' +
          '<text x="225" y="146" text-anchor="middle" class="s2">관리 중량형</text>' + E,
        pts: ['경량형: 이끼·초화류, 토심 200mm 이하', '중량형: 관목·교목, 토심 200mm 초과'] },
      { t: '하중·녹화방식',
        box: [ { h: '저관리 경량형', k: ['120kgf/m² 내외', '전면 녹화'] }, { h: '관리 중량형', k: ['300kgf/m² 이상', '부분 녹화'] } ],
        to: '하중·관리 수준에 따라 형태 선정' }
    ] },
    { h: '시공환경 유의사항 (사전검토)', subs: [
      { t: '방수 System 결정',
        box: [ { h: '공법', k: ['비노출·노출 공법', '공법별 방근층 검토'] }, { h: '조건', k: ['옥상녹화 방수 성능', '지역조건·환경'] } ],
        to: '녹화형태에 맞는 방수·방근 System 결정' },
      { t: '구조검토·법령',
        steps: ['녹화하중 반영', 'Simulation 구조 안전성 검토', '조경 관계법령·인센티브 확인'] }
    ] },
    { h: '방수층·방근층 시공단계', subs: [
      { t: '바탕면 처리',
        fig: S + '<polyline points="40,20 40,100" fill="none" class="ln2"/><line x1="40" y1="100" x2="250" y2="120" class="ln2"/>' +
          '<rect x="250" y="116" width="20" height="14" class="bx3"/><line x1="120" y1="86" x2="180" y2="92" class="ar"/>' +
          '<line x1="230" y1="134" x2="252" y2="126" class="ld"/>' +
          '<text x="50" y="30" class="s2">파라펫</text>' +
          '<text x="100" y="74" class="s2">물흐름 구배</text>' +
          '<text x="160" y="146" class="s2">루프드레인</text>' + E,
        pts: ['바탕 건조·레이턴스 제거, 구배 확보', '균열부 V-Cutting + 실링 보강'] },
      { t: '방근층 연장 설치',
        fig: S + '<rect x="30" y="20" width="30" height="120" class="conc"/><rect x="60" y="120" width="220" height="20" class="conc"/>' +
          '<polyline points="64,40 64,116 280,116" fill="none" class="rd"/><rect x="68" y="60" width="212" height="54" class="soil"/>' +
          '<line x1="96" y1="28" x2="66" y2="42" class="ld"/>' +
          '<text x="100" y="32" class="s2">방수·방근층</text>' +
          '<text x="100" y="52" class="s2">토양면 위로 연장</text>' +
          '<text x="175" y="92" text-anchor="middle" class="s2">육성토양</text>' + E,
        pts: ['방수·방근층 토양면 위로 치켜올림', '방근 시트: TPO·EPDM·PVC 등'] },
      { t: '이음부·담수시험',
        steps: ['Expansion Joint 설치기준 준수', '시트 겹침 폭 100mm 이상', '담수시험 48h 이상'] }
    ] },
    { h: '배수층·Filter층 시공단계', subs: [
      { t: '배수층·여과층',
        box: [ { h: '배수층', k: ['배수판 밀실 시공', '배수구 막힘 방지'] }, { h: '토양여과층', k: ['Filter 겹침 시공', '토양 유실 방지'] } ],
        to: '배수·여과층 시공으로 방수층 보호' }
    ] }
  ],
  end: '누수·뿌리침투 방지, 하중·배수계획, 식재·유지관리를 통합 고려, 특히 관통부·모서리 집중관리'
});

window.MO['st6'] = { title: '스터디 우수답안 · 마감·커튼월·공사관리', items: items };
})();

// 중복 정리: 바닥미장 균열은 1405, 용접변형은 1501 (더 완결된 답안) 사용
window.MO['st6'].items = window.MO['st6'].items.filter(function (i) { return i.no !== 1604 && i.no !== 1612; });
