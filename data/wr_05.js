// 빠른 답안 (답안지 그대로 보고 쓰기) — 서술 81~100 · 형식: data/SCHEMA_WR.md
window.WR = window.WR || { s: {} };
Object.assign(window.WR.s, {
81: {
  ov: ['① 내부 도장 시 VOCs·폼알데하이드 방출로 실내공기질 악화, 새집증후군 유발', '② 시공 전 오염원 저감 → 시공 중 확산 억제 → 시공 후 배출·검증 단계별 관리'],
  tree: { h: '실내공기질 저해요소', cols: [
      { h: '유해물질', k: ['VOCs·HCHO', '휘발성 용제'] },
      { h: '환기부족', k: ['자연환기 부족', '기계환기 미설치'] },
      { h: '청소불량', k: ['바탕면 이물질', '실내 비산먼지'] }],
    to: '오염원 저감·확산 억제·배출의 3단 차단' },
  blocks: [
    { h: '시공 전 (사전관리)', subs: [
      { t: '친환경 인증 도료',
        box: [ { h: '인증', k: ['환경마크', 'HB마크'] }, { h: '확인', k: ['MSDS', '시험성적서'] } ],
        to: '친환경 도료 사용 시 VOCs 30~50% 저감' },
      { t: '공사·비공사 구간 분리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="20" width="160" height="110" class="bx"/><line x1="20" y1="75" x2="180" y2="75" class="ln2 dash"/>' +
          '<line x1="10" y1="130" x2="290" y2="130" class="ln"/>' +
          '<text x="100" y="52" text-anchor="middle" class="s2">도장공사</text>' +
          '<text x="100" y="108" text-anchor="middle" class="s2">마감공사</text>' +
          '<text x="192" y="80" class="s2 r">구획·보양</text>' +
          '<text x="192" y="40" class="s2">비닐 보양</text>' +
          '</svg>',
        pts: ['작업공간 분리 → 보양 → 도장', '마감 보양 후 도장 실시'] }
    ] },
    { h: '시공 중', subs: [
      { t: '작업환경 조건',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="50" y="20" width="24" height="110" class="bx"/><rect x="50" y="70" width="24" height="60" class="bx3"/>' +
          '<line x1="40" y1="70" x2="84" y2="70" class="rd"/><text x="90" y="74" class="s2 r">5℃ 이상</text>' +
          '<text x="62" y="146" text-anchor="middle" class="s2">온도</text>' +
          '<rect x="180" y="20" width="24" height="110" class="bx"/><rect x="180" y="50" width="24" height="80" class="bx3"/>' +
          '<line x1="170" y1="50" x2="214" y2="50" class="rd"/><text x="220" y="54" class="s2 r">85% 이하</text>' +
          '<text x="192" y="146" text-anchor="middle" class="s2">습도</text>' +
          '</svg>',
        pts: ['온도 5℃ 이상 유지', '습도 85% 이하 시공'] },
      { t: '롤러·붓 시공',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="130" x2="280" y2="130" class="ln"/><line x1="40" y1="130" x2="40" y2="15" class="ln"/>' +
          '<text x="46" y="22" class="s2">손실률</text>' +
          '<rect x="80" y="100" width="50" height="30" class="bx3"/><text x="105" y="94" text-anchor="middle" class="s2 bl">10~15%</text>' +
          '<rect x="180" y="45" width="50" height="85" class="bx2"/><text x="205" y="39" text-anchor="middle" class="s2 r">20~50%</text>' +
          '<text x="105" y="146" text-anchor="middle" class="s2">롤러·붓</text>' +
          '<text x="205" y="146" text-anchor="middle" class="s2">Spray</text>' +
          '</svg>',
        pts: ['Spray 지양 → 비산·흡착 방지', '비닐 보양, 필요량만 반입'] },
      { t: '작업 중 환기',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="90" y="30" width="120" height="90" class="bx"/><text x="150" y="80" text-anchor="middle" class="s2">도장실</text>' +
          '<line x1="20" y1="60" x2="88" y2="60" class="ar"/><text x="20" y="50" class="s2 bl">급기(외기)</text>' +
          '<rect x="20" y="85" width="44" height="26" class="bx2"/><text x="42" y="103" text-anchor="middle" class="s2">AHU</text>' +
          '<line x1="212" y1="60" x2="285" y2="60" class="ar"/><text x="285" y="50" text-anchor="end" class="s2 r">배기</text>' +
          '</svg>',
        pts: ['AHU 기계 강제환기', '송풍기·배풍기 설치'] }
    ] },
    { h: '시공 후 (사후관리)', subs: [
      { t: 'Bake out',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="125" x2="285" y2="125" class="ln"/><line x1="30" y1="125" x2="30" y2="15" class="ln"/>' +
          '<text x="36" y="22" class="s2">온도</text><text x="285" y="143" text-anchor="end" class="s2">시간</text>' +
          '<path d="M30,115 L50,55 L130,55 L145,110 L165,110 L180,55 L260,55" class="rd"/>' +
          '<text x="60" y="48" class="s2 r">33~38℃</text>' +
          '<text x="90" y="75" text-anchor="middle" class="s2">8시간</text>' +
          '<text x="155" y="143" text-anchor="middle" class="s2 bl">환기 2시간</text>' +
          '</svg>',
        pts: ['창호 폐쇄 → 33~38℃ 8시간', '2시간 환기 × 3회 이상'] },
      { t: 'Flush out·측정',
        steps: ['기계환기설비 TAB', '바닥 1m²당 외기 400m³ 이상 공급', '실내공기질 측정 → 입주 전 공고'] }
    ] }
  ],
  end: '시공 전 오염원 저감, 시공 중 확산 억제, 시공 후 배출·검증의 통합관리로 재실자 건강 확보'
},
82: {
  ov: ['① 초고층 화재 시 층간 틈·관통부·Shaft로 상층 연소·연기가 급속 확산', '② 바닥·벽 내화구조, 층간 틈 충전, 관통부 Fire Stop으로 수직 구획 연속성 확보'],
  tree: { h: '수직 확산 경로', cols: [
      { h: '바닥·벽', k: ['내화성능 부족', '구획 누락'] },
      { h: '층간 틈', k: ['커튼월 Spandrel', '충전재 탈락'] },
      { h: '관통부', k: ['배관·전선 Sleeve', 'Duct·Shaft'] }],
    to: '구획 요소별 내화충전·차연으로 연속성 확보' },
  blocks: [
    { h: '층간 구획 요소별 시공기준', subs: [
      { t: '커튼월 층간 틈 충전',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="60" width="180" height="22" class="conc"/><rect x="240" y="10" width="10" height="130" class="bx2"/>' +
          '<rect x="200" y="60" width="40" height="22" class="bx3"/><line x1="200" y1="58" x2="240" y2="58" class="rd"/>' +
          '<text x="40" y="50" class="s2">슬래브</text><text x="255" y="30" class="s2">커튼월</text>' +
          '<line x1="196" y1="44" x2="208" y2="56" class="ld"/><text x="130" y="40" class="s2 r">차연 Seal</text>' +
          '<line x1="220" y1="84" x2="200" y2="104" class="ld"/><text x="196" y="116" text-anchor="end" class="s2">미네랄울</text>' +
          '<text x="30" y="116" class="s2 r">높이 400mm↑</text>' +
          '</svg>',
        pts: ['Spandrel 내화충전재 + 차연 Seal', '높이 400mm↑, 탈락 방지 Clip'] },
      { t: '배관 관통부 Fire Stop',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="60" width="260" height="30" class="conc"/>' +
          '<rect x="126" y="60" width="9" height="30" class="bx3"/><rect x="155" y="60" width="9" height="30" class="bx3"/>' +
          '<line x1="125" y1="60" x2="125" y2="90" class="ln2"/><line x1="165" y1="60" x2="165" y2="90" class="ln2"/>' +
          '<rect x="135" y="10" width="20" height="130" class="bx"/><line x1="120" y1="57" x2="170" y2="57" class="rd"/>' +
          '<text x="160" y="24" class="s2">배관</text>' +
          '<line x1="80" y1="48" x2="123" y2="62" class="ld"/><text x="30" y="50" class="s2">Sleeve</text>' +
          '<text x="190" y="44" class="s2 r">내화 실런트</text>' +
          '<line x1="166" y1="80" x2="198" y2="104" class="ld"/><text x="200" y="114" class="s2">내화충전재</text>' +
          '<text x="30" y="114" class="s2">슬래브</text>' +
          '</svg>',
        pts: ['Sleeve + 내화충전재·실런트', '인정 구조 그대로 시공'] },
      { t: 'Duct 관통부',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="140" y="10" width="18" height="130" class="conc"/><rect x="20" y="55" width="260" height="34" class="bx"/>' +
          '<rect x="128" y="50" width="42" height="44" class="bx3"/><line x1="135" y1="88" x2="163" y2="56" class="rd"/>' +
          '<rect x="100" y="89" width="20" height="8" class="bx2"/>' +
          '<text x="40" y="78" class="s2">Duct</text><text x="164" y="26" class="s2">방화벽</text>' +
          '<text x="180" y="46" class="s2 r">온도퓨즈</text>' +
          '<line x1="170" y1="94" x2="198" y2="108" class="ld"/><text x="200" y="118" class="s2">Fire Damper</text>' +
          '<text x="60" y="118" class="s2">점검구</text>' +
          '</svg>',
        pts: ['Fire Damper (온도퓨즈 작동)', '점검구 확보'] },
      { t: '방화문·Shaft',
        box: [ { h: '방화문', k: ['자동폐쇄장치', '차염 60분·차열 30분'] }, { h: 'Shaft·천장 속', k: ['Shaft 내화 차단', '구획 누락 방지'] } ],
        to: '개구부·은폐공간까지 구획 연속성 유지' }
    ] },
    { h: '설치기준 및 품질관리', subs: [
      { t: '층별 구획 면적',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="15" width="90" height="125" class="bx"/>' +
          '<line x1="40" y1="35" x2="130" y2="35" class="ln2"/><line x1="40" y1="55" x2="130" y2="55" class="ln2"/>' +
          '<line x1="30" y1="80" x2="140" y2="80" class="rd dash"/>' +
          '<line x1="40" y1="100" x2="130" y2="100" class="ln2"/><line x1="40" y1="120" x2="130" y2="120" class="ln2"/>' +
          '<text x="150" y="40" class="s2">11층 이상</text><text x="150" y="60" class="s2 r">200m² 이내</text>' +
          '<text x="150" y="105" class="s2">10층 이하</text><text x="150" y="125" class="s2 r">1,000m² 이내</text>' +
          '</svg>',
        pts: ['10층 이하 1,000m² (SP 3,000m²)', '11층 이상 200m² (SP 600m²)', '매 층마다 구획'] },
      { t: '자재 성능 확인',
        box: [ { h: '불연재료', k: ['가열 20분 20K 이하', '질량감소 30% 이하'] }, { h: '인정구조', k: ['KS F 2257 내화시험', 'KFI 인정제품'] } ],
        to: '인정제품·시험성적서로 내화성능 확인' },
      { t: '공정단계별 검측',
        steps: ['관통부 시공 확인', '내화충전재 검측', '은폐 전 사진기록 → 마감'] }
    ] }
  ],
  end: '층간 틈·관통부·Shaft 등 취약부의 내화충전과 단계별 검측으로 수직 구획 연속성을 확보하여 피난시간 확보'
},
83: {
  ov: ['① 건설사업관리는 발주자를 대신하여 기획~유지관리 전 단계를 통합 관리하는 제도', '② 사업 초기 참여로 설계VE·시공성 반영, 공정·원가·품질 통합관리로 사업비 절감'],
  tree: { h: '적용 대상', cols: [
      { h: '감독권한대행', k: ['총공사비 200억↑', '교량·터널·댐 등'] },
      { h: '발주청 판단', k: ['200억 미만', '필요 인정 시'] },
      { h: '민간 CM', k: ['CM for Fee', 'CM at Risk'] }],
    to: '사업 규모·성격에 맞는 CM 형태 선정' },
  blocks: [
    { h: 'CM 계약형태', subs: [
      { t: 'CM for Fee·at Risk',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="10" width="64" height="24" class="bx3"/><text x="72" y="27" text-anchor="middle" class="s2">발주자</text>' +
          '<rect x="10" y="70" width="50" height="24" class="bx"/><text x="35" y="87" text-anchor="middle" class="s2">CMr</text>' +
          '<rect x="84" y="70" width="56" height="24" class="bx"/><text x="112" y="87" text-anchor="middle" class="s2">시공자</text>' +
          '<line x1="72" y1="34" x2="35" y2="70" class="ln2 dash"/><line x1="72" y1="34" x2="112" y2="70" class="ln"/>' +
          '<text x="72" y="125" text-anchor="middle" class="s2 bl">For Fee</text>' +
          '<rect x="193" y="10" width="64" height="24" class="bx3"/><text x="225" y="27" text-anchor="middle" class="s2">발주자</text>' +
          '<rect x="200" y="50" width="50" height="24" class="bx2"/><text x="225" y="67" text-anchor="middle" class="s2">CMr</text>' +
          '<rect x="193" y="90" width="64" height="24" class="bx"/><text x="225" y="107" text-anchor="middle" class="s2">하도급</text>' +
          '<line x1="225" y1="34" x2="225" y2="50" class="ln"/><line x1="225" y1="74" x2="225" y2="90" class="ln"/>' +
          '<text x="225" y="140" text-anchor="middle" class="s2 r">At Risk</text>' +
          '</svg>',
        pts: ['For Fee: 대리인·용역비, 위험 발주자', 'At Risk: 시공자 지위, GMP 보증'] }
    ] },
    { h: '단계별 업무내용', subs: [
      { t: '설계 전·설계 단계',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="125" x2="285" y2="125" class="ln"/><line x1="30" y1="125" x2="30" y2="15" class="ln"/>' +
          '<path d="M35,25 Q120,40 280,115" class="bl"/><path d="M35,118 Q200,110 280,25" class="rd"/>' +
          '<text x="110" y="28" class="s2 bl">원가 영향력</text><text x="280" y="20" text-anchor="end" class="s2 r">투입비용</text>' +
          '<text x="60" y="143" text-anchor="middle" class="s2">기획</text><text x="150" y="143" text-anchor="middle" class="s2">설계</text>' +
          '<text x="245" y="143" text-anchor="middle" class="s2">시공</text>' +
          '</svg>',
        pts: ['사업계획·타당성, 설계자 선정', '설계VE·시공성·LCC 검토'] },
      { t: '구매조달·시공',
        box: [ { h: '구매조달', k: ['입찰·계약 지원', '장기자재 구매'] }, { h: '시공', k: ['공정·원가·품질·안전', '기성·설계변경 검토'] } ],
        to: '감독권한대행 업무로 시공 품질 확보' },
      { t: '시공 후',
        steps: ['시운전·준공검사', '인수인계·하자관리', '유지관리 지침·FM 이관'] }
    ] },
    { h: '기대효과 및 개선방안', subs: [
      { t: 'Fast Track 공기단축',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="20" width="100" height="18" class="bx"/><text x="70" y="34" text-anchor="middle" class="s2">설계</text>' +
          '<rect x="120" y="20" width="150" height="18" class="bx2"/><text x="195" y="34" text-anchor="middle" class="s2">시공</text>' +
          '<rect x="20" y="70" width="100" height="18" class="bx"/><text x="70" y="84" text-anchor="middle" class="s2">설계</text>' +
          '<text x="130" y="84" class="s2 bl">Fast Track</text>' +
          '<rect x="70" y="95" width="150" height="18" class="bx2"/><text x="145" y="109" text-anchor="middle" class="s2">시공</text>' +
          '<line x1="270" y1="125" x2="222" y2="125" class="ar"/><text x="246" y="143" text-anchor="middle" class="s2 r">공기단축</text>' +
          '</svg>',
        pts: ['분할발주로 설계·시공 병행', '공기단축·조기 사업화'] },
      { t: '문제점 개선',
        box: [ { h: '권한·책임', k: ['업무범위 명확화', '위임전결 기준'] }, { h: '대가·인력', k: ['실비정액가산식', 'BIM·PMIS 교육'] } ],
        to: '권한 명확화·대가 현실화로 CM 실효성 확보' }
    ] }
  ],
  end: 'CM은 사업 초기부터 참여할수록 효과가 크므로 권한·책임 명확화와 적정 대가로 발주자 관리역량 보완 필요'
},
84: {
  ov: ['① 건설사업은 기획·설계·시공 단계마다 불확실성이 존재하여 사업비·공기 손실 유발', '② 리스크 인지 → 분석 → 대응(회피·감소·전가·보유) 체계로 초기 단계부터 관리'],
  tree: { h: '단계별 리스크 요인', cols: [
      { h: '기획', k: ['사업성·수요 예측', '인허가·민원', '자금조달'] },
      { h: '설계', k: ['설계 오류·누락', '시공성 미반영', '지반조사 부족'] },
      { h: '시공', k: ['공기지연·안전사고', '물가·자재 수급', '기상악화'] }],
    to: '요인별 회피·감소·전가·보유 대응 전략 수립' },
  blocks: [
    { h: '리스크 평가 및 대응 전략', subs: [
      { t: '평가·대응 Matrix',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="50" y1="125" x2="280" y2="125" class="ar"/><line x1="50" y1="125" x2="50" y2="20" class="ar"/>' +
          '<line x1="165" y1="20" x2="165" y2="125" class="ln2 dash"/><line x1="50" y1="70" x2="280" y2="70" class="ln2 dash"/>' +
          '<text x="56" y="16" class="s2">영향도</text><text x="280" y="143" text-anchor="end" class="s2">발생확률</text>' +
          '<text x="107" y="50" text-anchor="middle" class="s2 bl">전가</text><text x="222" y="50" text-anchor="middle" class="s2 r">회피</text>' +
          '<text x="107" y="102" text-anchor="middle" class="s2">보유</text><text x="222" y="102" text-anchor="middle" class="s2 bl">감소</text>' +
          '</svg>',
        pts: ['고빈도·고영향 → 회피', '저빈도·저영향 → 보유(예비비)'] },
      { t: '전가 (재무적 이전)',
        box: [ { h: '보험·보증', k: ['공사보험', '이행보증'] }, { h: '계약', k: ['물가변동 조정조항', '하도급 조건 명확화'] } ],
        to: '재무적 책임 이전으로 손실 위험 분산' }
    ] },
    { h: '단계별 요인별 대응방안', subs: [
      { t: '기획: 사업성·인허가',
        box: [ { h: '사업성', k: ['타당성조사', '민감도 분석'] }, { h: '인허가', k: ['사전 협의', '대안 비교'] } ],
        to: '회피·감소 전략으로 사업 초기 위험 제거' },
      { t: '설계: DfS 회피',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="15" width="12" height="120" class="conc"/>' +
          '<line x1="40" y1="20" x2="40" y2="135" class="ln2"/><line x1="52" y1="20" x2="52" y2="135" class="ln2"/>' +
          '<line x1="40" y1="40" x2="52" y2="40" class="ln2"/><line x1="40" y1="65" x2="52" y2="65" class="ln2"/>' +
          '<line x1="40" y1="90" x2="52" y2="90" class="ln2"/><line x1="40" y1="115" x2="52" y2="115" class="ln2"/>' +
          '<text x="10" y="148" class="s2">비계·고소작업</text>' +
          '<line x1="100" y1="75" x2="160" y2="75" class="ar"/><text x="130" y="65" text-anchor="middle" class="s2">설계 변경</text>' +
          '<line x1="270" y1="135" x2="270" y2="15" class="ln"/><line x1="190" y1="20" x2="285" y2="20" class="ln"/>' +
          '<line x1="215" y1="20" x2="215" y2="50" class="ln2"/><rect x="195" y="50" width="40" height="28" class="bx3"/>' +
          '<text x="242" y="68" class="s2">양중</text>' +
          '<rect x="180" y="95" width="70" height="40" class="bx"/><text x="215" y="120" text-anchor="middle" class="s2">PC·모듈러</text>' +
          '<text x="130" y="100" text-anchor="middle" class="s2 r">추락위험 제거</text>' +
          '</svg>',
        pts: ['DfS로 위험공종 설계 단계 제거', 'BIM 간섭검토·Pre-con 시공성'] },
      { t: '시공: 동바리 보강',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="15" width="260" height="14" class="conc"/>' +
          '<line x1="50" y1="29" x2="50" y2="135" class="ln"/><line x1="110" y1="29" x2="110" y2="135" class="ln"/>' +
          '<line x1="190" y1="29" x2="190" y2="135" class="ln"/><line x1="250" y1="29" x2="250" y2="135" class="ln"/>' +
          '<line x1="40" y1="85" x2="260" y2="85" class="bl"/><line x1="50" y1="135" x2="110" y2="40" class="rd"/>' +
          '<text x="150" y="12" text-anchor="middle" class="s2">슬래브</text>' +
          '<text x="14" y="112" class="s2 r">가새</text>' +
          '<text x="150" y="102" text-anchor="middle" class="s2 bl">수평연결재</text>' +
          '<text x="255" y="125" class="s2">동바리</text>' +
          '</svg>',
        pts: ['수평연결재·가새 → 횡력 저항', '구조검토로 붕괴위험 감소'] },
      { t: '시공: 공정·기상',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="50" width="40" height="30" class="bx2"/><rect x="60" y="50" width="70" height="30" class="bx3"/>' +
          '<rect x="130" y="50" width="120" height="30" class="bx"/><rect x="250" y="50" width="30" height="30" class="bx2"/>' +
          '<text x="40" y="100" text-anchor="middle" class="s2">준비</text><text x="95" y="40" text-anchor="middle" class="s2 r">비작업일수</text>' +
          '<text x="190" y="70" text-anchor="middle" class="s2">작업일수</text><text x="265" y="100" text-anchor="middle" class="s2">정리</text>' +
          '<line x1="20" y1="118" x2="280" y2="118" class="ar"/><text x="150" y="140" text-anchor="middle" class="s2 b">공사기간</text>' +
          '</svg>',
        pts: ['비작업일수 반영 공기 산정', 'C.P 관리, Crashing·Fast Track'] }
    ] },
    { h: '리스크 관리 절차', subs: [
      { t: '관리 절차·DB',
        steps: ['리스크 인지 (Risk Register)', '분석 (발생확률·영향)', '대응·모니터링 → DB Feedback'] }
    ] }
  ],
  end: '리스크는 초기 단계일수록 대응비용이 작으므로 기획·설계 단계 집중 관리와 DB 축적으로 사업 손실 최소화'
},
85: {
  ov: ['① VE는 최소 LCC로 필요 기능을 달성하기 위한 기능분석 중심의 조직적 개선활동', '② V = F/C, 기획·설계 초기 단계 적용 시 원가절감 효과 최대'],
  tree: { h: 'VE 수행단계 (Job Plan)', cols: [
      { h: '준비', k: ['대상 선정', 'VE팀 구성', '정보 수집'] },
      { h: '분석', k: ['기능정의·FAST', '기능평가(F/C)', '아이디어·대안'] },
      { h: '실행', k: ['제안·승인', '실시', 'Follow up'] }],
    to: '기능분석 중심 Job Plan으로 가치 향상' },
  blocks: [
    { h: 'VE 원리 및 적용시기', subs: [
      { t: 'V = F/C 향상 유형',
        box: [ { h: '원가절감형', k: ['F 유지', 'C ↓'] }, { h: '기능향상형', k: ['F ↑', 'C 유지'] }, { h: '가치혁신형', k: ['F ↑', 'C ↓'] } ],
        to: '기능강조형(F↑↑ C↑) 포함 4유형' },
      { t: '적용시기',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="125" x2="285" y2="125" class="ln"/><line x1="30" y1="125" x2="30" y2="15" class="ln"/>' +
          '<path d="M35,25 Q110,45 280,115" class="bl"/><path d="M35,115 Q200,110 280,25" class="rd"/>' +
          '<text x="100" y="30" class="s2 bl">절감 가능액</text><text x="280" y="20" text-anchor="end" class="s2 r">변경 비용</text>' +
          '<text x="60" y="143" text-anchor="middle" class="s2">기획</text><text x="150" y="143" text-anchor="middle" class="s2">설계</text>' +
          '<text x="245" y="143" text-anchor="middle" class="s2">시공</text>' +
          '</svg>',
        pts: ['초기 단계일수록 절감효과 최대', '시공 단계 → 변경비용 증가'] }
    ] },
    { h: 'VE 수행단계', subs: [
      { t: '기능정의·FAST',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="270" y1="25" x2="30" y2="25" class="ar"/><text x="150" y="18" text-anchor="middle" class="s2">Why</text>' +
          '<rect x="20" y="55" width="70" height="30" class="bx"/><text x="55" y="75" text-anchor="middle" class="s2">상위기능</text>' +
          '<rect x="115" y="55" width="70" height="30" class="bx3"/><text x="150" y="75" text-anchor="middle" class="s2">기본기능</text>' +
          '<rect x="210" y="55" width="70" height="30" class="bx"/><text x="245" y="75" text-anchor="middle" class="s2">2차기능</text>' +
          '<line x1="90" y1="70" x2="115" y2="70" class="ln"/><line x1="185" y1="70" x2="210" y2="70" class="ln"/>' +
          '<line x1="30" y1="110" x2="270" y2="110" class="ar"/><text x="150" y="130" text-anchor="middle" class="s2">How</text>' +
          '</svg>',
        pts: ['기능 = 명사 + 동사로 정의', 'FAST로 기능 체계 정리'] },
      { t: '기능평가 (F/C)',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="125" x2="285" y2="125" class="ln"/>' +
          '<rect x="50" y="60" width="20" height="65" class="bx"/><rect x="72" y="70" width="20" height="55" class="bx2"/>' +
          '<rect x="130" y="80" width="20" height="45" class="bx"/><rect x="152" y="30" width="20" height="95" class="bx2"/>' +
          '<rect x="210" y="55" width="20" height="70" class="bx"/><rect x="232" y="65" width="20" height="60" class="bx2"/>' +
          '<text x="60" y="54" text-anchor="middle" class="s2 bl">F</text><text x="82" y="64" text-anchor="middle" class="s2">C</text>' +
          '<text x="151" y="22" text-anchor="middle" class="s2 r">개선 대상</text>' +
          '<text x="71" y="143" text-anchor="middle" class="s2">기능1</text><text x="151" y="143" text-anchor="middle" class="s2">기능2</text>' +
          '<text x="231" y="143" text-anchor="middle" class="s2">기능3</text>' +
          '</svg>',
        pts: ['F/C 낮은 기능 → 개선 대상', 'Brain Storming·LCC 비교'] },
      { t: '실행 단계',
        steps: ['제안서 작성', '발주자 승인 → 실시', 'Follow up·효과 DB화'] }
    ] },
    { h: '수행방안', subs: [
      { t: '설계VE·시공VE',
        box: [ { h: '설계VE', k: ['총공사비 100억↑', '기본·실시설계 각 1회↑'] }, { h: '시공VE', k: ['시공자 제안·승인', '절감액 공유'] } ],
        to: '공사비 10%↑ 증가 설계변경 시 재검토' },
      { t: '조직·Workshop',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="105" y="58" width="90" height="32" class="bx3"/><text x="150" y="79" text-anchor="middle" class="s2">Workshop</text>' +
          '<text x="150" y="30" text-anchor="middle" class="s2">발주자</text><line x1="150" y1="36" x2="150" y2="58" class="ln"/>' +
          '<text x="50" y="78" text-anchor="middle" class="s2">설계자</text><line x1="72" y1="74" x2="105" y2="74" class="ln"/>' +
          '<text x="250" y="78" text-anchor="middle" class="s2">시공자</text><line x1="195" y1="74" x2="228" y2="74" class="ln"/>' +
          '<line x1="150" y1="90" x2="150" y2="112" class="ln"/><text x="150" y="128" text-anchor="middle" class="s2">VE 전문가</text>' +
          '<text x="285" y="145" text-anchor="end" class="s2 r">40시간 집중</text>' +
          '</svg>',
        pts: ['합동 Workshop 집중 검토', 'BIM 대안 비교·LCC 정량 검증'] }
    ] }
  ],
  end: 'VE는 원가절감 위주가 아닌 기능분석·LCC 중심으로 기획·설계 초기에 적용하고 제안 인센티브 확대 필요'
},
86: {
  ov: ['① BIM은 3D 형상에 공정·원가·속성정보를 결합하여 전 생애주기 정보를 통합 관리', '② 시공 전 간섭검토 → 시공 중 4D·5D 관리 → 시공 후 FM 이관으로 생산성 향상'],
  tree: { h: 'BIM 활용 체계', cols: [
      { h: '3D·4D', k: ['간섭검토', '공정 시뮬레이션'] },
      { h: '5D', k: ['물량 자동산출', '기성 관리'] },
      { h: '6D·7D', k: ['에너지 분석', 'FM·BEMS 연계'] }],
    to: '시공 단계별 nD BIM 적용으로 재시공·공기 감소' },
  blocks: [
    { h: '시공 전 적용방안', subs: [
      { t: '간섭검토 (Clash)',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="40" width="260" height="40" class="conc"/><rect x="140" y="10" width="22" height="130" class="bx"/>' +
          '<circle cx="151" cy="60" r="30" class="rd dash"/>' +
          '<text x="40" y="65" class="s2">보</text><text x="170" y="22" class="s2">배관</text>' +
          '<text x="190" y="105" class="s2 r">간섭(Clash)</text>' +
          '<text x="20" y="120" class="s2 bl">Sleeve 반영</text>' +
          '</svg>',
        pts: ['구조·설비·전기 간섭검토', '설계오류·재시공 감소'] },
      { t: '물량·가설 계획',
        box: [ { h: '5D 물량', k: ['BIM Library 물량 산출', '정확한 실행예산'] }, { h: '가설·양중', k: ['T/C 배치 시뮬레이션', '가설 동선 검토'] } ],
        to: '시공 전 사전 검증으로 계획 정밀도 향상' }
    ] },
    { h: '시공 중 적용방안', subs: [
      { t: '4D 공정 시뮬레이션',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="125" x2="285" y2="125" class="ln"/><line x1="30" y1="125" x2="30" y2="15" class="ln"/>' +
          '<text x="36" y="22" class="s2">진도율</text><text x="285" y="143" text-anchor="end" class="s2">시간</text>' +
          '<path d="M30,125 C100,120 160,40 280,25" class="bl"/><path d="M30,125 C100,122 160,70 210,60" class="rd dash"/>' +
          '<text x="255" y="48" class="s2 bl">계획</text><text x="215" y="80" class="s2 r">실적</text>' +
          '</svg>',
        pts: ['3D + 공정 → 공정 마찰 확인', '기성 연동·공기단축'] },
      { t: '시공상세도·Prefab',
        steps: ['BIM 모델 확정', 'Shop Drawing 추출', '철근·철골·설비 Prefab 제작'] },
      { t: '안전·품질 확인',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="15" width="40" height="14" class="bx2"/><text x="80" y="26" class="s2">드론·Scan</text>' +
          '<line x1="50" y1="29" x2="120" y2="90" class="ln2 dash"/><line x1="50" y1="29" x2="200" y2="90" class="ln2 dash"/>' +
          '<rect x="110" y="90" width="100" height="45" class="bx"/><text x="160" y="118" text-anchor="middle" class="s2">BIM 모델 비교</text>' +
          '<rect x="210" y="105" width="60" height="30" class="bx3"/><text x="240" y="98" text-anchor="middle" class="s2 r">위험구간</text>' +
          '<text x="240" y="148" text-anchor="middle" class="s2">추락·협착</text>' +
          '</svg>',
        pts: ['추락·협착 위험구간 사전 표시', 'Scan과 모델 비교로 품질 확인'] }
    ] },
    { h: '시공 후 및 관리기준', subs: [
      { t: '정보표준 IFC',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="122" y="60" width="56" height="30" class="bx3"/><text x="150" y="80" text-anchor="middle" class="s2 b">IFC</text>' +
          '<rect x="10" y="15" width="80" height="25" class="bx"/><text x="50" y="32" text-anchor="middle" class="s2">건축 S/W</text>' +
          '<rect x="210" y="15" width="80" height="25" class="bx"/><text x="250" y="32" text-anchor="middle" class="s2">구조 S/W</text>' +
          '<rect x="110" y="110" width="80" height="25" class="bx"/><text x="150" y="127" text-anchor="middle" class="s2">설비 S/W</text>' +
          '<line x1="90" y1="35" x2="122" y2="65" class="ln"/><line x1="210" y1="35" x2="178" y2="65" class="ln"/>' +
          '<line x1="150" y1="90" x2="150" y2="110" class="ln"/>' +
          '<text x="200" y="100" class="s2 r">ISO 16739</text>' +
          '</svg>',
        pts: ['IFC 기반 개방형 BIM', 'LOD 100~500 단계별 협의'] },
      { t: 'As-built·FM 이관',
        box: [ { h: 'As-built', k: ['준공 모델', 'FM·BEMS 이관'] }, { h: '관리기준', k: ['BEP 실행계획서', '부재 1:1 치수'] } ],
        to: 'Digital Twin으로 유지관리 정보 일원화' }
    ] }
  ],
  end: 'BIM은 시공 전 간섭검토, 시공 중 4D·5D, 시공 후 FM 연계로 활용하고 IFC 표준·전문인력 확보로 확산 필요'
},
87: {
  ov: ['① 콘크리트 균열은 인장응력이 인장강도를 초과할 때 발생, 내구성·수밀성·미관 저하', '② 경화 전·후 원인을 구분하고 진행성 판단 후 보수(내구성)·보강(내력) 선정'],
  tree: { h: '균열 종류·원인', cols: [
      { h: '경화 전', k: ['소성수축균열', '침하균열', '거푸집 변형'] },
      { h: '경화 후 (재료·환경)', k: ['건조수축균열', '온도균열', '중성화·염해·ASR'] },
      { h: '경화 후 (구조)', k: ['휨·전단균열', '과하중·부등침하'] }],
    to: '원인 제거 후 균열폭·진행성에 따른 보수·보강' },
  blocks: [
    { h: '종류별 발생원인', subs: [
      { t: '소성수축·침하균열',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="50" width="260" height="70" class="conc"/>' +
          '<circle cx="90" cy="80" r="6" class="dotf"/><circle cx="210" cy="80" r="6" class="dotf"/>' +
          '<path d="M90,50 L94,62 L90,72" class="rd"/><path d="M210,50 L214,62 L210,72" class="rd"/>' +
          '<line x1="150" y1="45" x2="150" y2="15" class="ar"/><line x1="170" y1="45" x2="170" y2="15" class="ar"/>' +
          '<text x="180" y="24" class="s2">수분 증발</text><text x="110" y="24" text-anchor="end" class="s2 bl">소성수축</text>' +
          '<text x="30" y="42" class="s2">블리딩</text>' +
          '<text x="90" y="108" text-anchor="middle" class="s2">철근</text>' +
          '<text x="210" y="140" text-anchor="middle" class="s2 r">침하균열</text>' +
          '</svg>',
        pts: ['증발속도 > 블리딩 → 망상균열', '철근 구속 침하 → 철근 상부 선형'] },
      { t: '건조수축·온도균열',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="15" width="260" height="120" class="bx"/><rect x="110" y="50" width="80" height="50" class="bx2"/>' +
          '<line x1="110" y1="50" x2="85" y2="25" class="rd"/><line x1="190" y1="50" x2="215" y2="25" class="rd"/>' +
          '<line x1="110" y1="100" x2="85" y2="125" class="rd"/><line x1="190" y1="100" x2="215" y2="125" class="rd"/>' +
          '<text x="150" y="80" text-anchor="middle" class="s2">개구부</text>' +
          '<text x="225" y="42" class="s2 r">사선 균열</text>' +
          '<text x="30" y="80" class="s2">건조수축</text>' +
          '</svg>',
        pts: ['단위수량 과다·양생 불량·구속', 'Mass 부재 내외부 온도차 → 관통'] },
      { t: '구조균열',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="50" width="260" height="40" class="conc"/>' +
          '<path d="M40,90 L30,108 L50,108 Z" class="ln"/><path d="M260,90 L250,108 L270,108 Z" class="ln"/>' +
          '<line x1="150" y1="15" x2="150" y2="48" class="ar"/><text x="158" y="28" class="s2 b">P</text>' +
          '<line x1="140" y1="90" x2="140" y2="70" class="rd"/><line x1="155" y1="90" x2="155" y2="66" class="rd"/>' +
          '<line x1="170" y1="90" x2="170" y2="72" class="rd"/>' +
          '<line x1="60" y1="90" x2="80" y2="60" class="rd"/><line x1="240" y1="90" x2="220" y2="60" class="rd"/>' +
          '<text x="155" y="124" text-anchor="middle" class="s2 r">휨균열</text>' +
          '<text x="75" y="134" text-anchor="middle" class="s2 r">전단균열</text>' +
          '</svg>',
        pts: ['중앙 하부 수직 → 휨', '지점부 사선 → 전단'] }
    ] },
    { h: '보수공법 (내구성 회복)', subs: [
      { t: '균열폭별 보수',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="60" x2="285" y2="60" class="ar"/><text x="285" y="48" text-anchor="end" class="s2">균열폭</text>' +
          '<line x1="100" y1="54" x2="100" y2="66" class="ln"/><text x="100" y="82" text-anchor="middle" class="s2 r">0.2mm</text>' +
          '<line x1="190" y1="54" x2="190" y2="66" class="ln"/><text x="190" y="82" text-anchor="middle" class="s2 r">0.5mm</text>' +
          '<rect x="20" y="95" width="76" height="30" class="bx"/><text x="58" y="115" text-anchor="middle" class="s2">표면처리</text>' +
          '<rect x="104" y="95" width="82" height="30" class="bx3"/><text x="145" y="115" text-anchor="middle" class="s2">주입</text>' +
          '<rect x="194" y="95" width="90" height="30" class="bx2"/><text x="239" y="115" text-anchor="middle" class="s2">충전</text>' +
          '</svg>',
        pts: ['0.2mm 미만: 표면처리', '0.2mm↑ 주입, 0.5mm↑ U·V Cut 충전'] },
      { t: '주입공법',
        steps: ['표면 청소 → 주입 Pipe 20~30cm', '실링 → 저압·저속 에폭시 주입', '경화 후 Core 확인'] }
    ] },
    { h: '보강공법 (내력 회복)', subs: [
      { t: '탄소섬유 Sheet',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="30" width="260" height="60" class="conc"/>' +
          '<rect x="30" y="90" width="150" height="6" class="bx3"/><rect x="150" y="96" width="120" height="6" class="bx3"/>' +
          '<line x1="150" y1="112" x2="180" y2="112" class="rd"/>' +
          '<text x="150" y="66" text-anchor="middle" class="s2">보</text>' +
          '<text x="30" y="126" class="s2 bl">탄소섬유 Sheet</text>' +
          '<text x="190" y="126" class="s2 r">겹침 200mm↑</text>' +
          '</svg>',
        pts: ['바탕 면취·함침 탈포', '겹침 200mm 이상'] },
      { t: '기타 보강공법',
        box: [ { h: '강판 접착', k: ['인장측 에폭시·Anchor', '부식·내화 피복'] }, { h: '단면 증대', k: ['철근 추가·증타', '전단연결재 일체화'] }, { h: '외부 Prestress', k: ['강선 긴장', '정착부 보강'] } ],
        to: '내력 부족 정도에 따른 보강공법 선정' }
    ] }
  ],
  end: '균열은 원인 규명과 진행성 판정이 우선이며 보수는 내구성, 보강은 내력 회복 목적으로 균열폭에 맞는 공법 적용'
},
88: {
  ov: ['① 노후 건축물 해체 시 붕괴·추락·비산먼지·석면 노출 등 중대재해·민원 위험이 큼', '② 사전조사 → 허가·해체계획서 → 상부→하부 순서 해체와 감리·모니터링으로 안전 확보'],
  tree: { h: '사전조사 항목', cols: [
      { h: '구조물', k: ['설계도서·구조형식', '노후도·균열', '증축 이력'] },
      { h: '유해물질', k: ['석면조사 50m²↑', 'PCB·냉매'] },
      { h: '주변환경', k: ['인접건물·도로', '지하매설물', '소음·진동 민원'] }],
    to: '조사 결과로 해체 순서·공법·안전대책 결정' },
  blocks: [
    { h: '조치사항 (법적 절차·사전조치)', subs: [
      { t: '해체허가·계획서',
        box: [ { h: '허가 대상', k: ['연면적 500m²↑', '높이 12m↑', '지상+지하 3개층 초과'] }, { h: '해체계획서', k: ['작업순서·구조안전', '구조기술사 검토'] } ],
        to: '허가대상은 해체감리자 지정·상주 점검' },
      { t: '사전조치',
        steps: ['전기·가스·수도 차단', '석면 해체·제거 선행', '가설울타리·방진막 설치'] }
    ] },
    { h: '안전대책', subs: [
      { t: '해체 순서 준수',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="20" width="120" height="110" class="bx"/>' +
          '<line x1="60" y1="45" x2="180" y2="45" class="ln2"/><line x1="60" y1="75" x2="180" y2="75" class="ln2"/>' +
          '<line x1="60" y1="105" x2="180" y2="105" class="ln2"/>' +
          '<rect x="55" y="130" width="130" height="12" class="conc"/>' +
          '<text x="120" y="64" text-anchor="middle" class="s2">내부 마감 선행</text>' +
          '<line x1="200" y1="25" x2="200" y2="125" class="ar"/>' +
          '<text x="210" y="36" class="s2 r">상층 구조체</text><text x="210" y="100" class="s2">하층 구조체</text>' +
          '<text x="210" y="142" class="s2">기초</text>' +
          '</svg>',
        pts: ['내부 마감·설비 → 석면 → 상층', '하층 → 기초 (상부 → 하부)'] },
      { t: '장비 하중 보강',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="40" y="35" width="160" height="6" class="conc"/><rect x="40" y="65" width="160" height="6" class="conc"/>' +
          '<rect x="40" y="95" width="160" height="6" class="conc"/><rect x="40" y="125" width="160" height="6" class="conc"/>' +
          '<rect x="90" y="17" width="50" height="18" class="bx2"/><line x1="140" y1="22" x2="170" y2="8" class="ln"/>' +
          '<line x1="80" y1="41" x2="80" y2="65" class="bl"/><line x1="120" y1="41" x2="120" y2="65" class="bl"/>' +
          '<line x1="160" y1="41" x2="160" y2="65" class="bl"/><line x1="80" y1="71" x2="80" y2="95" class="bl"/>' +
          '<line x1="120" y1="71" x2="120" y2="95" class="bl"/><line x1="160" y1="71" x2="160" y2="95" class="bl"/>' +
          '<text x="210" y="24" class="s2">압쇄기</text><text x="210" y="60" class="s2 bl">잭서포트</text>' +
          '<text x="210" y="86" class="s2 r">하부 2~3층</text>' +
          '<text x="120" y="148" text-anchor="middle" class="s2">잔재물 적재 금지</text>' +
          '</svg>',
        pts: ['장비 탑재 전 구조검토', '하부 2~3개층 잭서포트 보강'] },
      { t: '비산·소음 방지',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="135" x2="290" y2="135" class="ln"/>' +
          '<rect x="90" y="30" width="90" height="105" class="bx"/><rect x="80" y="20" width="110" height="115" class="ln2 dash"/>' +
          '<text x="135" y="14" text-anchor="middle" class="s2">방진막</text>' +
          '<line x1="250" y1="40" x2="200" y2="60" class="bl dash"/><text x="250" y="34" class="s2 bl">살수</text>' +
          '<rect x="30" y="95" width="8" height="40" class="conc"/><text x="10" y="88" class="s2">방음벽</text>' +
          '<text x="200" y="120" class="s2 r">저소음 압쇄</text>' +
          '</svg>',
        pts: ['방진막·방음벽, 살수설비', '저소음 압쇄·와이어쏘'] },
      { t: '추락·모니터링',
        box: [ { h: '추락·낙하', k: ['안전난간·개구부 덮개', '하부 출입통제'] }, { h: '모니터링', k: ['CCTV·기울기 계측', '감리 상주·TBM'] } ],
        to: '실시간 감시와 작업 전 TBM으로 사고 예방' }
    ] }
  ],
  end: '해체공사는 사전조사와 해체계획서에 따른 상부→하부 순서 준수, 장비 하중 보강과 감리 상주로 붕괴·환경 재해 방지'
},
89: {
  ov: ['① 석면은 1급 발암물질로 해체·제거 시 비산되면 근로자·주변 주민 건강장해 유발', '② 작업 전 조사·신고 → 격리·습식 해체 → 음압 유지·농도 측정으로 비산 차단'],
  tree: { h: '석면 비산 경로', cols: [
      { h: '작업장', k: ['격리 불량', '음압 미유지'] },
      { h: '작업방법', k: ['건식 절단·파쇄', '고속 절단기'] },
      { h: '근로자·폐기물', k: ['보호구 미착용', '밀봉 불량'] }],
    to: '격리·습식·음압·밀봉으로 외부 유출 차단' },
  blocks: [
    { h: '작업 전 준비사항', subs: [
      { t: '석면조사·신고',
        box: [ { h: '석면조사', k: ['건축물 연면적 50m²↑', '주택 200m²↑'] }, { h: '신고·계획', k: ['등록업체·작업 신고', '작업계획서·감리인'] } ],
        to: '조사 결과에 따른 해체·제거 계획 수립' },
      { t: '작업장 구성',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="20" width="130" height="110" class="bx"/><text x="75" y="80" text-anchor="middle" class="s2">작업구역</text>' +
          '<rect x="150" y="20" width="45" height="30" class="bx3"/><text x="172" y="40" text-anchor="middle" class="s2">탈의</text>' +
          '<rect x="195" y="20" width="45" height="30" class="bx2"/><text x="217" y="40" text-anchor="middle" class="s2">샤워</text>' +
          '<rect x="240" y="20" width="45" height="30" class="bx"/><text x="262" y="40" text-anchor="middle" class="s2">청결</text>' +
          '<line x1="285" y1="62" x2="160" y2="62" class="ar"/>' +
          '<rect x="110" y="95" width="40" height="25" class="bx2"/><line x1="150" y1="108" x2="166" y2="108" class="ar"/>' +
          '<text x="170" y="112" class="s2 r">음압기(HEPA)</text>' +
          '</svg>',
        pts: ['바닥·벽 비닐 2중 보양', '위생설비 3단계 통과'] }
    ] },
    { h: '작업절차', subs: [
      { t: '습식 해체',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="20" width="260" height="14" class="bx3"/><text x="150" y="14" text-anchor="middle" class="s2">석면 천장재</text>' +
          '<line x1="60" y1="110" x2="80" y2="38" class="bl dash"/><line x1="60" y1="110" x2="110" y2="38" class="bl dash"/>' +
          '<text x="20" y="130" class="s2 bl">분무 습윤</text>' +
          '<line x1="180" y1="100" x2="170" y2="38" class="ln"/><text x="185" y="100" class="s2">수공구</text>' +
          '<rect x="230" y="90" width="40" height="45" class="bx2"/><text x="250" y="82" text-anchor="middle" class="s2">봉투</text>' +
          '</svg>',
        pts: ['분무 습윤 → 수공구 해체', '건식 절단·파쇄 금지'] },
      { t: '해체·청소·보양 해체',
        steps: ['격리·보양', '습윤 → 해체 → 즉시 봉투 투입', 'HEPA 진공청소', '비산방지제 도포 → 보양 해체'] }
    ] },
    { h: '작업 시 유의사항', subs: [
      { t: '음압 유지',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="135" x2="40" y2="15" class="ln"/><line x1="40" y1="135" x2="285" y2="135" class="ln"/>' +
          '<line x1="40" y1="45" x2="285" y2="45" class="ln2 dash"/><line x1="40" y1="80" x2="285" y2="80" class="rd dash"/>' +
          '<path d="M40,100 Q100,95 160,105 T285,98" class="bl"/>' +
          '<text x="46" y="20" class="s2">압력</text><text x="285" y="38" text-anchor="end" class="s2">외부 대기압</text>' +
          '<text x="285" y="74" text-anchor="end" class="s2 r">-0.508mmH2O</text>' +
          '<text x="60" y="125" class="s2 bl">음압 유지</text>' +
          '</svg>',
        pts: ['음압기 상시 가동', '차압계 기록 관리'] },
      { t: '폐기물·농도 측정',
        box: [ { h: '폐기물', k: ['비닐 2중 밀봉', '석면 표시·지정폐기물'] }, { h: '농도 측정', k: ['작업 중·종료 후', '0.01개/cc 이하 확인'] } ],
        to: '농도 확인 후 보양 해체' }
    ] }
  ],
  end: '석면 해체는 사전조사·신고, 격리·음압·습식 작업, 밀봉 폐기와 농도 측정으로 비산을 원천 차단'
},
90: {
  ov: ['① 공동도급은 2개 이상 업체가 공동수급체를 구성하여 단일 계약으로 공사를 수행하는 방식', '② 위험 분산·기술 보완 장점, Paper Joint 등 문제는 협정서·실질 참여 확인으로 관리'],
  tree: { h: '이행방식', cols: [
      { h: '공동이행', k: ['출자비율 공동시공', '연대책임'] },
      { h: '분담이행', k: ['공구·공종 분담', '분담부분 책임'] },
      { h: '주계약자관리', k: ['주계약자 종합관리', '부계약자 분담'] }],
    to: '공사 특성·규모에 맞는 이행방식 선정' },
  blocks: [
    { h: '계약 구조 및 이행방식', subs: [
      { t: '계약 구조',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="115" y="10" width="70" height="24" class="bx3"/><text x="150" y="27" text-anchor="middle" class="s2">발주자</text>' +
          '<line x1="150" y1="34" x2="150" y2="60" class="ln"/><text x="158" y="52" class="s2 r">단일 계약</text>' +
          '<rect x="20" y="60" width="260" height="80" class="ln2 dash"/><text x="30" y="78" class="s2">공동수급체</text>' +
          '<rect x="40" y="92" width="70" height="30" class="bx3"/><text x="75" y="112" text-anchor="middle" class="s2">대표사</text>' +
          '<rect x="125" y="92" width="70" height="30" class="bx"/><text x="160" y="112" text-anchor="middle" class="s2">구성원 A</text>' +
          '<rect x="210" y="92" width="70" height="30" class="bx"/><text x="245" y="112" text-anchor="middle" class="s2">구성원 B</text>' +
          '</svg>',
        pts: ['발주자 ↔ 공동수급체 단일 계약', '대표사: 대외 업무·대금 수령'] },
      { t: '공동이행·분담이행',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="30" width="110" height="80" class="bx3"/><text x="75" y="75" text-anchor="middle" class="s2">A+B 공동</text>' +
          '<text x="75" y="135" text-anchor="middle" class="s2 b">공동이행</text>' +
          '<rect x="170" y="30" width="55" height="80" class="bx"/><rect x="225" y="30" width="55" height="80" class="bx2"/>' +
          '<text x="197" y="75" text-anchor="middle" class="s2">A 공구</text><text x="252" y="75" text-anchor="middle" class="s2">B 공구</text>' +
          '<text x="225" y="135" text-anchor="middle" class="s2 b">분담이행</text>' +
          '</svg>',
        pts: ['공동이행: 연대책임·출자비율 손익', '분담이행: 분담부분 각자 책임'] },
      { t: '주계약자관리방식',
        box: [ { h: '주계약자', k: ['계획·관리·조정', '전체 책임'] }, { h: '부계약자', k: ['분담 시공', '전문업체 직접 참여'] } ],
        to: '불공정 하도급 근절' }
    ] },
    { h: '장점 및 단점', subs: [
      { t: '장점',
        box: [ { h: '위험·능력', k: ['위험 분산', '자본력·시공능력 증대'] }, { h: '기술·기회', k: ['기술·경험 보완', '중소·지역업체 참여'] } ],
        to: '공사 이행 확실성 향상' },
      { t: '단점',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="30" y="30" width="60" height="30" class="bx"/><text x="60" y="50" text-anchor="middle" class="s2">A사</text>' +
          '<rect x="210" y="30" width="60" height="30" class="bx"/><text x="240" y="50" text-anchor="middle" class="s2">B사</text>' +
          '<rect x="120" y="95" width="60" height="30" class="bx"/><text x="150" y="115" text-anchor="middle" class="s2">C사</text>' +
          '<line x1="92" y1="45" x2="208" y2="45" class="rd dash"/><line x1="70" y1="60" x2="125" y2="95" class="rd dash"/>' +
          '<line x1="230" y1="60" x2="175" y2="95" class="rd dash"/>' +
          '<text x="150" y="36" text-anchor="middle" class="s2 r">이해충돌</text>' +
          '<text x="285" y="145" text-anchor="end" class="s2">의사결정 지연</text>' +
          '</svg>',
        pts: ['책임소재 불명확·의사결정 지연', '관리 복잡 → 현장경비 증가'] }
    ] },
    { h: '문제점 및 개선방안', subs: [
      { t: 'Paper Joint 방지',
        box: [ { h: 'Paper Joint', k: ['실질 시공 참여 확인', '위반 시 제재 강화'] }, { h: '손익 분쟁', k: ['협정서 구체화', '공동 운영위원회'] } ],
        to: '주계약자관리방식 확대로 하도급 단계 축소' }
    ] }
  ],
  end: '공동도급은 위험 분산과 기술 보완 효과가 크나 실질 참여 확인과 협정서 구체화로 Paper Joint·분쟁 방지 필요'
},
91: {
  ov: ['① 설계변경은 계약 후 설계서 오류·현장상태 상이 등으로 시공내용을 변경하는 것', '② 실정보고·서면지시로 근거를 확보하고 단가 적용기준에 따라 계약금액 조정'],
  tree: { h: '설계변경 사유', cols: [
      { h: '설계서', k: ['불분명·누락·오류', '설계서 간 모순'] },
      { h: '현장상태', k: ['지질·용수 상이', '지장물 발견'] },
      { h: '제안·필요', k: ['신기술·VE 제안', '발주기관 필요'] }],
    to: '사유별 단가기준 적용 → 계약금액 조정' },
  blocks: [
    { h: '설계변경 사유', subs: [
      { t: '현장상태 상이',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="35" x2="290" y2="35" class="ln"/><text x="10" y="28" class="s2">GL</text>' +
          '<line x1="10" y1="110" x2="290" y2="110" class="ln2 dash"/>' +
          '<path d="M10,90 Q100,60 180,95 T290,80" class="rd"/>' +
          '<rect x="80" y="45" width="24" height="12" class="bx2"/><text x="110" y="56" class="s2">지장물</text>' +
          '<text x="20" y="128" class="s2">설계 암반선</text><text x="200" y="70" class="s2 r">실제 암반선</text>' +
          '</svg>',
        pts: ['지질·용수·매설물 설계서와 상이', '실정보고 (현황·사진·의견)'] },
      { t: '설계서 오류·VE',
        box: [ { h: '설계서', k: ['도면·시방서 상이', '물량·규격 누락'] }, { h: 'VE·발주기관', k: ['신공법 제안', '용도·층수 변경'] } ],
        to: '사유 발생 즉시 서면 통지' }
    ] },
    { h: '계약금액 조정 절차', subs: [
      { t: '처리 절차',
        steps: ['실정보고 → 서면 지시', '변경도면·변경내역서 작성', '조정 청구 → 30일 이내 조정', '변경계약·기성 반영'] },
      { t: '처리기한',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="70" x2="285" y2="70" class="ar"/>' +
          '<circle cx="40" cy="70" r="4" class="dotf"/><circle cx="110" cy="70" r="4" class="dotf"/>' +
          '<circle cx="180" cy="70" r="4" class="dotf"/><circle cx="250" cy="70" r="4" class="dotf"/>' +
          '<text x="40" y="55" text-anchor="middle" class="s2">실정보고</text><text x="110" y="55" text-anchor="middle" class="s2">서면지시</text>' +
          '<text x="180" y="55" text-anchor="middle" class="s2">조정 청구</text><text x="250" y="55" text-anchor="middle" class="s2 b">조정</text>' +
          '<line x1="180" y1="92" x2="250" y2="92" class="rd"/><text x="215" y="112" text-anchor="middle" class="s2 r">30일 이내</text>' +
          '</svg>',
        pts: ['구두 지시 시공 금지', '청구일로부터 30일 이내 조정'] }
    ] },
    { h: '단가 적용기준', subs: [
      { t: '증감물량·신규비목',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="125" x2="285" y2="125" class="ln"/><line x1="30" y1="125" x2="30" y2="15" class="ln"/>' +
          '<text x="36" y="22" class="s2">단가</text>' +
          '<rect x="70" y="40" width="50" height="85" class="bx2"/><rect x="170" y="65" width="50" height="60" class="bx"/>' +
          '<line x1="70" y1="65" x2="230" y2="65" class="rd dash"/><text x="232" y="58" class="s2 r">적용 상한</text>' +
          '<text x="95" y="143" text-anchor="middle" class="s2">계약단가</text><text x="195" y="143" text-anchor="middle" class="s2">예정가격</text>' +
          '</svg>',
        pts: ['증감물량: 계약단가 (예정가격 단가 상한)', '신규비목: 당시단가 × 낙찰률'] },
      { t: '발주기관 필요 시',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="70" x2="270" y2="70" class="ln"/>' +
          '<circle cx="50" cy="70" r="5" class="dotf"/><circle cx="250" cy="70" r="5" class="dotf"/>' +
          '<line x1="150" y1="62" x2="150" y2="78" class="rd"/><text x="150" y="55" text-anchor="middle" class="s2 r">산술평균</text>' +
          '<text x="20" y="100" class="s2">낙찰률 적용 단가</text><text x="270" y="100" text-anchor="end" class="s2">당시 단가</text>' +
          '<line x1="50" y1="112" x2="250" y2="112" class="ln2 dash"/><text x="150" y="132" text-anchor="middle" class="s2 bl">협의 범위</text>' +
          '</svg>',
        pts: ['범위 내 협의 단가 결정', '협의 불성립 시 산술평균'] },
      { t: 'VE 제안·개선',
        box: [ { h: 'VE 제안', k: ['절감액 30% 감액', '나머지 계약상대자'] }, { h: '개선', k: ['PMIS 전자문서', '단가기준 계약서 명시'] } ],
        to: '근거·기준 명확화로 분쟁 예방' }
    ] }
  ],
  end: '설계변경은 실정보고·서면지시로 근거를 확보하고 단가 적용기준과 처리기한을 준수하여 분쟁·공기지연 방지'
},
92: {
  ov: ['① 건설클레임은 계약당사자가 계약상 권리에 따라 공기연장·추가비용을 청구하는 행위', '② 근거자료 확보와 단계별 처리 → 협상·조정·중재·소송 순으로 경제적 해결'],
  tree: { h: 'Claim 발생 원인', cols: [
      { h: '계약·설계', k: ['계약서류 불일치', '설계도면 누락', '시방서 오류'] },
      { h: '현장·외부', k: ['현장조건 상이', '자재 Escalation', '지하매설물'] },
      { h: '시공계획', k: ['공정마찰·간섭', '무리한 설계변경', '하도급 관리 미흡'] }],
    to: '원인별 사전 예방 + 근거 기반 청구' },
  blocks: [
    { h: 'Claim 유형', subs: [
      { t: '공기지연·촉진',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="35" width="180" height="22" class="bx"/><text x="110" y="51" text-anchor="middle" class="s2">계약공기</text>' +
          '<rect x="20" y="85" width="180" height="22" class="bx"/><text x="110" y="101" text-anchor="middle" class="s2">실제 공기</text>' +
          '<rect x="200" y="85" width="70" height="22" class="bx3"/><text x="235" y="101" text-anchor="middle" class="s2">공기연장</text>' +
          '<line x1="200" y1="30" x2="200" y2="120" class="ln2 dash"/>' +
          '<text x="290" y="24" text-anchor="end" class="s2 bl">발주자 기인</text>' +
          '<text x="235" y="130" text-anchor="middle" class="s2 r">+ 간접비</text>' +
          '</svg>',
        pts: ['발주자 기인 지연 → 공기연장·간접비', '가속 지시 → 추가 인력·장비비'] },
      { t: '현장·설계·문서 해석',
        box: [ { h: '현장조건 상이', k: ['지반·매설물 상이', '실정보고·조사자료'] }, { h: '설계변경·범위', k: ['누락·오류', '추가 공사범위'] }, { h: '문서 해석', k: ['계약문서 모순', '우선순위 적용'] } ],
        to: '유형별 입증자료 사전 확보' }
    ] },
    { h: 'Claim 처리 절차', subs: [
      { t: '단계별 처리',
        steps: ['사전 평가 (기한·타당성)', '근거 확보 (일지·사진·회의록)', '공정·원가 영향 분석 (CPM)', 'Claim 문서·금액 산정 → 청구'] },
      { t: '공정 영향분석',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="40" y1="70" x2="90" y2="40" class="rd"/><line x1="110" y1="40" x2="170" y2="70" class="rd"/>' +
          '<line x1="190" y1="75" x2="260" y2="75" class="rd"/>' +
          '<line x1="40" y1="80" x2="90" y2="110" class="ln"/><line x1="110" y1="110" x2="170" y2="80" class="ln"/>' +
          '<circle cx="30" cy="75" r="10" class="bx"/><circle cx="100" cy="35" r="10" class="bx"/>' +
          '<circle cx="100" cy="115" r="10" class="bx"/><circle cx="180" cy="75" r="10" class="bx"/><circle cx="270" cy="75" r="10" class="bx"/>' +
          '<text x="118" y="30" class="s2 r">주공정선(CP)</text>' +
          '<text x="128" y="78" class="s2 r">지연</text>' +
          '<text x="270" y="105" text-anchor="middle" class="s2">공기연장</text>' +
          '<text x="150" y="128" text-anchor="middle" class="s2">여유(Float)</text>' +
          '</svg>',
        pts: ['CP상 지연만 공기연장 인정', '동시발생 지연 → 책임 배분'] }
    ] },
    { h: 'Claim 해결 방안', subs: [
      { t: '분쟁 해결 단계',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="125" x2="285" y2="125" class="ln"/><line x1="30" y1="125" x2="30" y2="10" class="ln"/>' +
          '<text x="36" y="18" class="s2">비용·기간</text>' +
          '<rect x="45" y="105" width="55" height="20" class="bx3"/><text x="72" y="98" text-anchor="middle" class="s2 bl">협상</text>' +
          '<rect x="105" y="85" width="55" height="40" class="bx3"/><text x="132" y="78" text-anchor="middle" class="s2">조정</text>' +
          '<rect x="165" y="60" width="55" height="65" class="bx2"/><text x="192" y="53" text-anchor="middle" class="s2">중재</text>' +
          '<rect x="225" y="32" width="55" height="93" class="bx2"/><text x="252" y="25" text-anchor="middle" class="s2 r">소송</text>' +
          '</svg>',
        pts: ['협상: 가장 경제적·관계 유지', '중재: 단심제, 확정판결 효력'] },
      { t: '사전 예방',
        box: [ { h: '계약', k: ['계약문서 명확화', 'Claim 기한 관리'] }, { h: '기록', k: ['공사일지·사진', '회의록·지시서'] } ],
        to: '기록 관리로 분쟁 최소화' }
    ] }
  ],
  end: 'Claim은 사전 예방과 근거자료 관리가 핵심이며 협상·조정 등 ADR 우선 활용으로 시간·비용 최소화'
},
93: {
  ov: ['① 전문협력업체는 실제 시공 주체로 공사 품질·공기·안전을 좌우하는 핵심 파트너', '② 객관적 평가로 선정, 적정성 심사·대금보증으로 계약, 공정·기성·노무비 관리로 육성'],
  tree: { h: '선정·관리 체계', cols: [
      { h: '선정', k: ['경영상태', '시공경험·기술', '신인도·안전'] },
      { h: '계약', k: ['적정성 심사', '재하도급 금지', '대금 지급보증'] },
      { h: '관리', k: ['공정·기성 관리', '노무비 구분관리', '정기평가·육성'] }],
    to: '선정 → 계약 → 관리 Process로 상생 협력' },
  blocks: [
    { h: '선정 방법', subs: [
      { t: '선정 Process',
        steps: ['입찰공고 → 현장설명', '입찰 → 적정성 검토', '낙찰·하도급 통지', '계약 → 하도급 승인(통보)'] },
      { t: '평가항목',
        box: [ { h: '경영·경험', k: ['신용등급·부채비율', '최근 10년 유사실적'] }, { h: '기술·신인도', k: ['기술자·장비', '안전·품질 실적'] } ],
        to: '공종 특수성 고려 선정방식 결정' }
    ] },
    { h: '계약 시 고려사항', subs: [
      { t: '하도급 적정성 심사',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="30" width="250" height="22" class="bx"/><text x="145" y="46" text-anchor="middle" class="s2">원도급 금액</text>' +
          '<rect x="20" y="62" width="205" height="22" class="bx3"/><text x="110" y="78" text-anchor="middle" class="s2">하도급 금액</text>' +
          '<line x1="225" y1="25" x2="225" y2="92" class="rd dash"/><text x="230" y="80" class="s2 r">82% 미만</text>' +
          '<rect x="20" y="105" width="250" height="18" class="bx"/><text x="90" y="119" text-anchor="middle" class="s2">예정가격</text>' +
          '<line x1="170" y1="100" x2="170" y2="130" class="rd dash"/><text x="176" y="143" class="s2 r">60% 미만</text>' +
          '</svg>',
        pts: ['82%·60% 미만 → 발주자 심사', '점수 미달 → 계약 변경·해지'] },
      { t: '재하도급·지급보증',
        box: [ { h: '재하도급', k: ['원칙적 금지', '법령 범위 예외'] }, { h: '대금', k: ['지급보증서 교부', '설계변경 시 하도급 변경'] } ],
        to: '불공정 하도급·체불 방지' }
    ] },
    { h: '협력업체 관리 기법', subs: [
      { t: '공정관리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<text x="20" y="40" class="s2">공종 A</text><rect x="70" y="28" width="100" height="16" class="bx"/>' +
          '<text x="20" y="75" class="s2">공종 B</text><rect x="140" y="63" width="120" height="16" class="bx3"/>' +
          '<text x="20" y="110" class="s2">공종 C</text><rect x="100" y="98" width="90" height="16" class="bx"/>' +
          '<line x1="120" y1="20" x2="120" y2="125" class="ln2 dash"/><line x1="200" y1="20" x2="200" y2="125" class="ln2 dash"/>' +
          '<text x="266" y="76" class="s2 r">CP</text>' +
          '<text x="285" y="142" text-anchor="end" class="s2">주간 공정회의</text>' +
          '</svg>',
        pts: ['공종별 진행상황·작업일보', '주간 공정회의 → CP 관리'] },
      { t: '기성·노무비 관리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="20" width="75" height="26" class="bx3"/><text x="57" y="38" text-anchor="middle" class="s2">원도급사</text>' +
          '<rect x="112" y="20" width="75" height="26" class="bx"/><text x="149" y="38" text-anchor="middle" class="s2">협력업체</text>' +
          '<rect x="210" y="20" width="75" height="26" class="bx"/><text x="247" y="38" text-anchor="middle" class="s2">근로자</text>' +
          '<line x1="95" y1="33" x2="112" y2="33" class="ar"/><line x1="187" y1="33" x2="210" y2="33" class="ar"/>' +
          '<path d="M57,46 L57,95 L247,95 L247,48" class="rd"/>' +
          '<text x="150" y="118" text-anchor="middle" class="s2 r">노무비 직접지급</text>' +
          '</svg>',
        pts: ['노무비 구분관리·직접지급', '기성고 조서·물량 확인'] },
      { t: '정기 평가·육성',
        steps: ['정기 평가', '우수: 입찰 우대·인센티브', '부진: 퇴출 → 상생 육성'] }
    ] }
  ],
  end: '협력업체는 객관적 평가로 선정하고 적정성 심사·대금보증 및 공정·노무비 관리와 정기평가로 상생 협력체계 구축'
},
94: {
  ov: ['① 공기지연은 계약공기 내 공사 미완료로 지체상금·간접비 증가 및 분쟁을 유발', '② 설계·계약·시공 단계별 원인을 사전 제거하고 CP 관리·만회공정으로 공기 확보'],
  tree: { h: '단계별 지연 원인', cols: [
      { h: '설계', k: ['도서 누락·오류', '잦은 설계변경', '인허가 지연'] },
      { h: '계약', k: ['무리한 공기 산정', '비작업일수 미반영', '부지 인도 지연'] },
      { h: '시공', k: ['인력·장비 부족', '공정마찰·재시공', '자재 납기·기상'] }],
    to: '단계별 원인 제거 + 지연 유형별 책임 배분' },
  blocks: [
    { h: '설계·계약 단계 대책', subs: [
      { t: 'Pre-con 설계검토',
        box: [ { h: 'Pre-con', k: ['도면·내역 누락 검토', '현장 상이 종합검토'] }, { h: 'BIM·VE', k: ['간섭검토', '설계VE'] } ],
        to: '착공 전 설계 리스크 제거' },
      { t: '적정 공기 산정',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="50" width="40" height="30" class="bx2"/><rect x="60" y="50" width="70" height="30" class="bx3"/>' +
          '<rect x="130" y="50" width="120" height="30" class="bx"/><rect x="250" y="50" width="30" height="30" class="bx2"/>' +
          '<text x="40" y="100" text-anchor="middle" class="s2">준비</text><text x="95" y="40" text-anchor="middle" class="s2 r">비작업일수</text>' +
          '<text x="190" y="70" text-anchor="middle" class="s2">작업일수</text><text x="265" y="100" text-anchor="middle" class="s2">정리</text>' +
          '<text x="95" y="100" text-anchor="middle" class="s2 bl">5개년 기상</text>' +
          '<line x1="20" y1="118" x2="280" y2="118" class="ar"/><text x="150" y="140" text-anchor="middle" class="s2 b">공사기간</text>' +
          '</svg>',
        pts: ['과거 5개년 기상 Data 반영', '공기연장·간접비 조건 명시'] }
    ] },
    { h: '시공 단계 대책', subs: [
      { t: 'CP 재검토·Crashing',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="125" x2="285" y2="125" class="ln"/><line x1="30" y1="125" x2="30" y2="10" class="ln"/>' +
          '<path d="M50,30 Q90,100 270,115" class="bl"/><path d="M50,118 Q200,110 270,40" class="rd"/>' +
          '<path d="M50,20 Q150,140 270,30" class="ln"/><line x1="150" y1="80" x2="150" y2="125" class="ln2 dash"/>' +
          '<text x="36" y="18" class="s2">비용</text><text x="285" y="18" text-anchor="end" class="s2">총공사비</text>' +
          '<text x="240" y="104" text-anchor="end" class="s2 bl">직접비</text><text x="180" y="60" text-anchor="end" class="s2 r">간접비</text>' +
          '<text x="150" y="143" text-anchor="middle" class="s2">최적공기</text><text x="285" y="143" text-anchor="end" class="s2">공기</text>' +
          '</svg>',
        pts: ['CP 재검토 → 인력·장비 집중투입', '병행시공 (Fast Track)'] },
      { t: '자재 선구매·JIT',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="70" x2="285" y2="70" class="ar"/>' +
          '<circle cx="40" cy="70" r="5" class="dotf"/><circle cx="200" cy="70" r="5" class="dotf"/>' +
          '<text x="40" y="55" text-anchor="middle" class="s2 bl">선구매</text><text x="200" y="55" text-anchor="middle" class="s2">현장 투입</text>' +
          '<line x1="40" y1="95" x2="200" y2="95" class="rd"/><text x="120" y="115" text-anchor="middle" class="s2 r">2~3개월 전</text>' +
          '<text x="265" y="95" text-anchor="middle" class="s2">JIT 반입</text>' +
          '</svg>',
        pts: ['주요자재 2~3개월 전 선구매', '공급망 다변화'] },
      { t: '진도 점검·만회',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="125" x2="285" y2="125" class="ln"/><line x1="30" y1="125" x2="30" y2="10" class="ln"/>' +
          '<text x="36" y="18" class="s2">진도율</text><text x="285" y="143" text-anchor="end" class="s2">시간</text>' +
          '<path d="M30,125 L110,100 L190,50 L280,25" class="bl"/><path d="M30,125 L110,108 L190,85" class="rd"/>' +
          '<path d="M190,85 L280,25" class="rd dash"/>' +
          '<text x="230" y="22" text-anchor="end" class="s2 bl">계획</text><text x="200" y="100" class="s2 r">실적</text>' +
          '<text x="240" y="82" class="s2 r">만회공정</text>' +
          '</svg>',
        pts: ['주간 진도율 점검·EVMS', '지연 시 만회공정 계획서'] }
    ] },
    { h: '공정관리 기준', subs: [
      { t: '지연 유형별 책임',
        box: [ { h: '발주자 기인', k: ['공기연장', '간접비 보상'] }, { h: '불가항력', k: ['공기연장만 인정'] }, { h: '시공자 기인', k: ['지체상금 부과'] } ],
        to: '동시발생 지연은 공정 영향분석으로 배분' },
      { t: '공기연장 절차',
        steps: ['사유 발생 즉시 서면 요청', '공정 영향분석 (CPM) 첨부', '간접비 산정·이력 보관'] }
    ] }
  ],
  end: '공기지연은 설계·계약 단계 사전 검토와 적정 공기 산정, 시공 단계 CP·자재·진도 관리로 예방하고 이력 관리로 분쟁 대비'
},
95: {
  ov: ['① 공사비 예측은 사업 단계별 가용 정보 수준에 맞는 견적기법으로 사업비를 산정하는 것', '② 초기 단계일수록 원가 영향력이 크므로 DB·공사비지수 보정과 BIM 5D로 정확도 향상'],
  tree: { h: '단계별 예측 방법', cols: [
      { h: '기획', k: ['단위기준법', '비례·지수법'] },
      { h: '기본설계', k: ['부위별 견적', '매개변수법'] },
      { h: '실시설계', k: ['명세견적', 'BIM 물량산출'] }],
    to: '설계 진척에 따라 개산 → 명세견적으로 정밀화' },
  blocks: [
    { h: '기획 단계 (개산견적)', subs: [
      { t: '단위기준법',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="10" y="50" width="90" height="40" class="bx"/><text x="55" y="75" text-anchor="middle" class="s2">단위 공사비</text>' +
          '<text x="113" y="76" text-anchor="middle" class="b">×</text>' +
          '<rect x="125" y="50" width="60" height="40" class="bx"/><text x="155" y="75" text-anchor="middle" class="s2">규모</text>' +
          '<text x="198" y="76" text-anchor="middle" class="b">=</text>' +
          '<rect x="210" y="50" width="80" height="40" class="bx3"/><text x="250" y="75" text-anchor="middle" class="s2">개산 공사비</text>' +
          '<text x="55" y="112" text-anchor="middle" class="s2 bl">㎡·세대·병상</text><text x="155" y="112" text-anchor="middle" class="s2 bl">연면적</text>' +
          '</svg>',
        pts: ['㎡·세대·병상·객실당 공사비 × 규모', '유사 실적 DB 활용'] },
      { t: '비례·지수법',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="125" x2="285" y2="125" class="ln"/><line x1="30" y1="125" x2="30" y2="10" class="ln"/>' +
          '<path d="M30,125 Q120,50 280,30" class="bl"/>' +
          '<circle cx="113" cy="74" r="4" class="dotf"/><circle cx="204" cy="43" r="4" class="dotf"/>' +
          '<line x1="113" y1="78" x2="113" y2="125" class="ln2 dash"/><line x1="204" y1="47" x2="204" y2="125" class="ln2 dash"/>' +
          '<text x="100" y="66" text-anchor="end" class="s2 r">C1</text><text x="196" y="34" text-anchor="end" class="s2 r">C2</text>' +
          '<text x="113" y="143" text-anchor="middle" class="s2">Q1</text><text x="204" y="143" text-anchor="middle" class="s2">Q2</text>' +
          '<text x="36" y="18" class="s2">공사비</text><text x="285" y="115" text-anchor="end" class="s2">규모</text>' +
          '</svg>',
        pts: ['C2 = C1 × (Q2/Q1)ⁿ', '유사 실적 규모비 보정'] }
    ] },
    { h: '기본·실시설계 단계', subs: [
      { t: '부위별(요소별) 견적',
        fig: '<svg viewBox="0 0 300 150">' +
          '<path d="M60,40 L130,15 L200,40 Z" class="ln"/><rect x="70" y="40" width="120" height="80" class="bx"/>' +
          '<rect x="60" y="120" width="140" height="15" class="conc"/>' +
          '<text x="130" y="85" text-anchor="middle" class="s2">마감·설비</text>' +
          '<line x1="175" y1="30" x2="210" y2="27" class="ld"/><text x="215" y="30" class="s2">지붕</text>' +
          '<line x1="190" y1="70" x2="210" y2="70" class="ld"/><text x="215" y="74" class="s2">외벽·골조</text>' +
          '<line x1="200" y1="128" x2="210" y2="128" class="ld"/><text x="215" y="132" class="s2">기초</text>' +
          '</svg>',
        pts: ['부위별 단가 × 수량', '설계VE 연계 목표원가'] },
      { t: '매개변수·명세견적',
        box: [ { h: '매개변수법', k: ['층수·층고·연면적', '회귀식 활용'] }, { h: '명세견적', k: ['물량 × 단가', '표준품셈·시장단가'] } ],
        to: '실시설계 → 발주 예정가격 근거' }
    ] },
    { h: '보정 및 정확도 향상', subs: [
      { t: '시점·지역 보정',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="125" x2="285" y2="125" class="ln"/><line x1="30" y1="125" x2="30" y2="10" class="ln"/>' +
          '<path d="M30,110 Q150,95 280,35" class="rd"/>' +
          '<line x1="80" y1="40" x2="80" y2="125" class="ln2 dash"/><line x1="250" y1="40" x2="250" y2="125" class="ln2 dash"/>' +
          '<text x="36" y="18" class="s2">공사비지수</text>' +
          '<text x="80" y="143" text-anchor="middle" class="s2">과거</text><text x="250" y="143" text-anchor="middle" class="s2">현재</text>' +
          '<text x="165" y="60" text-anchor="middle" class="s2 bl">시점 보정</text>' +
          '</svg>',
        pts: ['과거 공사비 × (현재/과거 지수)', '지역·규모·사양 보정'] },
      { t: '정확도 향상',
        steps: ['실적 DB 부위별 축적 (WBS·CBS)', 'BIM 5D 물량 자동산출', '예비비 (Contingency) 계상'] }
    ] }
  ],
  end: '공사비는 단계별 정보 수준에 맞는 기법으로 예측하고 실적 DB·지수 보정·BIM 5D로 정확도를 높여 의사결정 지원'
},
96: {
  ov: ['① 안전관리계획서는 건진법에 따라 공사 목적물·주변 공중 안전 확보를 위해 착공 전 수립', '② 대상 공사 확인 → 총괄·세부 계획 수립 → 검토·심사 → 이행·점검 체계 운영'],
  tree: { h: '수립 대상 공사', cols: [
      { h: '시설물·건축물', k: ['1·2종 시설물', '10층↑ 16층 미만', '10층↑ 리모델링·해체'] },
      { h: '굴착·발파', k: ['지하 10m↑ 굴착', '폭발물 20m·100m'] },
      { h: '건설기계·가설', k: ['천공기·항타기·T/C', '31m↑ 비계', '5m↑ 동바리'] }],
    to: '대상 공사는 착공 전 안전관리계획서 제출' },
  blocks: [
    { h: '수립 대상 건설공사', subs: [
      { t: '건축물·굴착',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="90" x2="290" y2="90" class="ln"/><text x="20" y="84" class="s2">GL</text>' +
          '<rect x="60" y="10" width="70" height="80" class="bx"/><rect x="60" y="90" width="70" height="50" class="ln2 dash"/>' +
          '<line x1="145" y1="10" x2="145" y2="88" class="ar"/><text x="155" y="50" class="s2">10층↑ 16층 미만</text>' +
          '<line x1="145" y1="92" x2="145" y2="140" class="ar"/><text x="155" y="122" class="s2 r">지하 10m↑ 굴착</text>' +
          '</svg>',
        pts: ['10층↑ 16층 미만 건축물', '지하 10m 이상 굴착'] },
      { t: '가설구조물',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="135" x2="290" y2="135" class="ln"/>' +
          '<line x1="30" y1="15" x2="30" y2="135" class="ln2"/><line x1="50" y1="15" x2="50" y2="135" class="ln2"/>' +
          '<line x1="30" y1="35" x2="50" y2="35" class="ln2"/><line x1="30" y1="60" x2="50" y2="60" class="ln2"/>' +
          '<line x1="30" y1="85" x2="50" y2="85" class="ln2"/><line x1="30" y1="110" x2="50" y2="110" class="ln2"/>' +
          '<text x="60" y="30" class="s2 r">비계 31m↑</text>' +
          '<rect x="160" y="40" width="120" height="10" class="conc"/>' +
          '<line x1="180" y1="50" x2="180" y2="135" class="ln2"/><line x1="220" y1="50" x2="220" y2="135" class="ln2"/>' +
          '<line x1="260" y1="50" x2="260" y2="135" class="ln2"/>' +
          '<text x="220" y="30" text-anchor="middle" class="s2 r">동바리 5m↑</text>' +
          '<text x="100" y="100" text-anchor="middle" class="s2">흙막이 2m↑</text>' +
          '</svg>',
        pts: ['31m↑ 비계·브라켓 비계', '5m↑ 거푸집·동바리, 2m↑ 흙막이'] },
      { t: '폭발물 사용',
        fig: '<svg viewBox="0 0 300 150">' +
          '<circle cx="80" cy="75" r="65" class="ln2 dash"/><circle cx="80" cy="75" r="30" class="rd dash"/>' +
          '<circle cx="80" cy="75" r="6" class="rf"/><text x="80" y="100" text-anchor="middle" class="s2">폭발물</text>' +
          '<line x1="108" y1="65" x2="156" y2="57" class="ld"/><text x="160" y="60" class="s2 r">20m 시설물</text>' +
          '<line x1="140" y1="100" x2="156" y2="106" class="ld"/><text x="160" y="112" class="s2">100m 가축</text>' +
          '</svg>',
        pts: ['20m 내 시설물 피해 우려', '100m 내 가축 피해 우려'] }
    ] },
    { h: '구성 항목', subs: [
      { t: '총괄 안전관리계획',
        box: [ { h: '조직·점검', k: ['안전관리 조직', '공정별 점검 계획'] }, { h: '주변·교통', k: ['주변 안전관리', '교통소통 대책'] }, { h: '비용·교육', k: ['안전관리비 집행', '교육·비상조치'] } ],
        to: '공사 전반 총괄 안전관리 체계' },
      { t: '공종별 세부계획',
        box: [ { h: '가설·굴착', k: ['가설공사', '굴착·발파'] }, { h: '골조·해체', k: ['거푸집·동바리', '해체·타워크레인'] } ],
        to: '공종별 작업절차·안전시설·점검표' }
    ] },
    { h: '제출·심사', subs: [
      { t: '제출·심사 절차',
        steps: ['착공 전 제출', '건설사업관리기술인 검토', '국토안전관리원 검토 (1·2종)', '적정·조건부 적정·부적정'] },
      { t: '유해위험방지계획서',
        box: [ { h: '안전관리계획서', k: ['건진법', '공중 안전', '발주청 제출'] }, { h: '유해위험방지', k: ['산안법', '근로자 안전', '안전보건공단'] } ],
        to: '근거법·목적·제출처 구분 적용' }
    ] }
  ],
  end: '안전관리계획서는 대상 공사를 정확히 판단하여 착공 전 수립·검토하고 정기점검과 변경 시 수정으로 실효성 확보'
},
97: {
  ov: ['① 중대산업재해는 산업재해 중 사망·중상·직업성 질병 기준을 충족하는 중대한 재해', '② 경영책임자등에게 안전보건관리체계 구축 의무를 부과하여 예방 실효성 확보'],
  tree: { h: '중대산업재해 정의', cols: [
      { h: '사망', k: ['사망자 1명 이상'] },
      { h: '부상', k: ['6개월↑ 치료', '동일 사고 2명↑'] },
      { h: '직업성 질병', k: ['동일 유해요인', '1년 내 3명↑'] }],
    to: '하나라도 해당 시 경영책임자등 처벌 대상' },
  blocks: [
    { h: '적용 범위', subs: [
      { t: '적용 사업장',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="70" x2="285" y2="70" class="ar"/>' +
          '<line x1="80" y1="55" x2="80" y2="85" class="rd"/><line x1="170" y1="60" x2="170" y2="80" class="ln2 dash"/>' +
          '<text x="80" y="100" text-anchor="middle" class="s2 r">5명</text><text x="170" y="100" text-anchor="middle" class="s2">50명</text>' +
          '<text x="45" y="55" text-anchor="middle" class="s2">제외</text><text x="255" y="55" text-anchor="middle" class="s2 r">적용</text>' +
          '<text x="170" y="50" text-anchor="middle" class="s2 bl">2024.1.27 확대</text>' +
          '<text x="285" y="128" text-anchor="end" class="s2">상시근로자</text>' +
          '</svg>',
        pts: ['상시근로자 5명 이상 사업장', '50명 미만(50억 미만) 2024.1.27 적용'] },
      { t: '의무 주체·보호 대상',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="95" y="10" width="110" height="28" class="bx3"/><text x="150" y="29" text-anchor="middle" class="s2">경영책임자등</text>' +
          '<line x1="150" y1="38" x2="150" y2="60" class="ln"/><line x1="50" y1="60" x2="250" y2="60" class="ln"/>' +
          '<line x1="50" y1="60" x2="50" y2="80" class="ln"/><line x1="150" y1="60" x2="150" y2="80" class="ln"/><line x1="250" y1="60" x2="250" y2="80" class="ln"/>' +
          '<rect x="10" y="80" width="80" height="28" class="bx"/><text x="50" y="99" text-anchor="middle" class="s2">근로자</text>' +
          '<rect x="105" y="80" width="90" height="28" class="bx"/><text x="150" y="99" text-anchor="middle" class="s2">노무제공자</text>' +
          '<rect x="205" y="80" width="90" height="28" class="bx"/><text x="250" y="99" text-anchor="middle" class="s2">도급 종사자</text>' +
          '<text x="150" y="135" text-anchor="middle" class="s2 r">보호 대상</text>' +
          '</svg>',
        pts: ['개인사업주·법인 경영책임자등', '실질 지배·운영·관리 시 도급 포함'] }
    ] },
    { h: '경영책임자등의 의무 (제4조)', subs: [
      { t: '안전보건관리체계',
        box: [ { h: '체계', k: ['목표·경영방침', '전담조직·예산'] }, { h: '절차', k: ['유해·위험요인 개선', '반기 1회 점검'] }, { h: '대응', k: ['종사자 의견청취', '중대재해 매뉴얼'] } ],
        to: '안전보건관리체계 구축·이행' },
      { t: '재발방지·법령 의무',
        steps: ['재해 발생 → 재발방지대책', '개선·시정명령 이행', '관계법령 의무이행 점검 (반기 1회↑)'] }
    ] },
    { h: '처벌 및 건설현장 대응', subs: [
      { t: '처벌',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="15" y="15" width="130" height="120" class="bx"/><rect x="155" y="15" width="130" height="120" class="bx"/>' +
          '<line x1="15" y1="50" x2="145" y2="50" class="ln"/><line x1="155" y1="50" x2="285" y2="50" class="ln"/>' +
          '<text x="80" y="38" text-anchor="middle" class="b r">사망</text><text x="220" y="38" text-anchor="middle" class="b">부상·질병</text>' +
          '<text x="80" y="80" text-anchor="middle" class="s2">1년↑ 징역</text><text x="80" y="112" text-anchor="middle" class="s2">10억↓ 벌금</text>' +
          '<text x="220" y="80" text-anchor="middle" class="s2">7년↓ 징역</text><text x="220" y="112" text-anchor="middle" class="s2">1억↓ 벌금</text>' +
          '</svg>',
        pts: ['법인 벌금 사망 50억 이하', '손해액 5배 이내 징벌적 배상'] },
      { t: '건설현장 대응',
        box: [ { h: '본사', k: ['경영방침·전담조직', '협력업체 평가'] }, { h: '현장·기술', k: ['위험성평가 상시화', '스마트 안전장비'] } ],
        to: '이행 결과 문서화로 의무 이행 입증' }
    ] }
  ],
  end: '중대재해처벌법은 경영책임자등의 안전보건관리체계 구축 의무가 핵심이므로 위험성평가 상시화와 이행 기록화로 재해 예방'
},
98: {
  ov: ['① 스마트 안전관리는 IoT·AI·무선통신으로 현장 위험정보를 실시간 수집·분석·대응하는 체계', '② 감지 → 전송·분석 → 경보·작업중지로 추락·붕괴·끼임 등 재해를 사전 차단'],
  tree: { h: '시스템 구성', cols: [
      { h: '감지', k: ['스마트 안전모·안전대', 'AI CCTV', '가스·계측 IoT'] },
      { h: '분석', k: ['LTE·5G·LoRa', '통합관제·AI', 'BIM·디지털 트윈'] },
      { h: '대응', k: ['경보·안전신호등', 'Push 알림', '작업중지·대피'] }],
    to: '감지 → 분석 → 대응 실시간 연계' },
  blocks: [
    { h: '스마트 안전장비 종류', subs: [
      { t: '안전모·안전대',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="20" y="20" width="150" height="10" class="conc"/>' +
          '<circle cx="90" cy="70" r="9" class="ln"/><line x1="90" y1="79" x2="90" y2="110" class="ln"/>' +
          '<line x1="90" y1="110" x2="80" y2="128" class="ln"/><line x1="90" y1="110" x2="100" y2="128" class="ln"/>' +
          '<line x1="90" y1="88" x2="110" y2="30" class="rd"/><rect x="105" y="30" width="10" height="8" class="bx3"/>' +
          '<text x="118" y="48" class="s2 r">체결 감지</text><text x="76" y="66" text-anchor="end" class="s2">안전모</text>' +
          '<path d="M180,60 Q190,70 180,80" class="bl"/><path d="M192,55 Q205,70 192,85" class="bl"/>' +
          '<rect x="215" y="55" width="70" height="30" class="bx"/><text x="250" y="75" text-anchor="middle" class="s2">관제</text>' +
          '<text x="250" y="110" text-anchor="middle" class="s2 r">경보</text>' +
          '<text x="90" y="143" text-anchor="middle" class="s2">충격·쓰러짐</text>' +
          '</svg>',
        pts: ['위치·충격·심박 감지', '고리 미체결 경보 → 추락 방지'] },
      { t: '근접경보·AI CCTV',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="130" x2="290" y2="130" class="ln"/>' +
          '<rect x="40" y="95" width="60" height="30" class="bx2"/><path d="M100,100 L140,65 L160,105" class="ln"/>' +
          '<circle cx="80" cy="100" r="50" class="rd dash"/>' +
          '<circle cx="180" cy="95" r="6" class="ln"/><line x1="180" y1="101" x2="180" y2="125" class="ln"/>' +
          '<line x1="215" y1="112" x2="188" y2="112" class="ar"/>' +
          '<line x1="270" y1="130" x2="270" y2="35" class="ln"/><rect x="245" y="27" width="25" height="10" class="bx3"/>' +
          '<text x="70" y="147" text-anchor="middle" class="s2">굴착기</text>' +
          '<text x="80" y="44" text-anchor="middle" class="s2 r">근접 감지</text>' +
          '<text x="196" y="90" class="s2">작업자</text>' +
          '<text x="285" y="20" text-anchor="end" class="s2 bl">AI CCTV</text>' +
          '</svg>',
        pts: ['Tag·카메라로 접근 감지', '위험구역 침입·미착용 감지'] },
      { t: '계측 IoT·신호등',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="60" y="20" width="8" height="115" class="conc"/><line x1="45" y1="20" x2="45" y2="130" class="ln2 dash"/>' +
          '<rect x="40" y="30" width="10" height="10" class="bx3"/>' +
          '<line x1="80" y1="45" x2="210" y2="45" class="ar"/><text x="145" y="36" text-anchor="middle" class="s2 bl">실시간 전송</text>' +
          '<rect x="220" y="20" width="30" height="80" class="bx"/>' +
          '<circle cx="235" cy="35" r="9" class="rf"/><circle cx="235" cy="60" r="9" class="ln"/><circle cx="235" cy="85" r="9" class="ln"/>' +
          '<text x="15" y="148" class="s2">경사계</text><text x="75" y="80" class="s2">변형률계</text>' +
          '<text x="235" y="120" text-anchor="middle" class="s2">안전신호등</text>' +
          '<text x="235" y="145" text-anchor="middle" class="s2 r">적색 → 작업중단</text>' +
          '</svg>',
        pts: ['실시간 계측 → 신호등 표시', '적색 시 즉시 작업중단'] }
    ] },
    { h: '현장 적용방안', subs: [
      { t: '공종별 적용',
        box: [ { h: '토공·흙막이', k: ['계측 IoT', '장비 근접경보'] }, { h: '골조·고소', k: ['스마트 안전대', 'T/C 충돌방지'] }, { h: '밀폐·양생', k: ['가스농도 감지', 'O2·CO·H2S 측정'] } ],
        to: '공통: AI CCTV·출입관리·통합관제' },
      { t: '운영 절차',
        steps: ['센서 감지·임계치 초과', '통합관제 분석 → Push', '경보 → 작업중지·대피'] }
    ] },
    { h: '도입 근거 및 유의사항', subs: [
      { t: '비용 계상',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="125" x2="285" y2="125" class="ln"/><line x1="30" y1="125" x2="30" y2="10" class="ln"/>' +
          '<text x="36" y="18" class="s2">사용비율</text>' +
          '<rect x="50" y="105" width="36" height="20" class="bx"/><rect x="110" y="85" width="36" height="40" class="bx"/>' +
          '<rect x="170" y="55" width="36" height="70" class="bx"/><rect x="230" y="25" width="36" height="100" class="bx3"/>' +
          '<text x="68" y="98" text-anchor="middle" class="s2">20%</text><text x="248" y="18" text-anchor="middle" class="s2 r">100%</text>' +
          '<text x="68" y="143" text-anchor="middle" class="s2">2022</text><text x="128" y="143" text-anchor="middle" class="s2">2024</text>' +
          '<text x="188" y="143" text-anchor="middle" class="s2">2025</text><text x="248" y="143" text-anchor="middle" class="s2">2026</text>' +
          '</svg>',
        pts: ['구입·임대비 산안비 100% 인정', '산안비 총액 20% 이내'] },
      { t: '적용 시 유의사항',
        box: [ { h: '통신·장비', k: ['음영지역 중계기', '내구성·오경보 관리'] }, { h: '개인정보', k: ['위치정보 수집 동의', '교육·대응절차 정립'] } ],
        to: '300억↑ 공공공사 도입 의무 → 설계서 명시' }
    ] }
  ],
  end: '스마트 안전관리는 감지·분석·대응의 실시간 체계로 재해를 사전 차단하며 안전관리비 계상과 운영절차 정립 필요'
},
99: {
  ov: ['① 건설공해는 공사 중 소음·진동·분진·지반침하 등으로 주변 주민·환경에 피해를 주는 현상', '② 공정 단계별 저공해 공법·차단시설과 계측관리, 규제기준 준수로 민원·분쟁 예방'],
  tree: { h: '건설공해 종류', cols: [
      { h: '직접 공해', k: ['소음·진동·분진', '지반침하·균열', '교통장애'] },
      { h: '간접 공해', k: ['일조권 침해', '전파 방해', '빌딩풍해'] },
      { h: '폐기물·수질', k: ['벤토나이트 폐액', '폐콘크리트', '지하수 오염'] }],
    to: '공정 단계별 발생원 차단·전파경로 차단' },
  blocks: [
    { h: '가설·토공 단계', subs: [
      { t: '가설울타리·세륜기',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="110" x2="290" y2="110" class="ln"/>' +
          '<rect x="15" y="40" width="40" height="70" class="bx"/><text x="35" y="30" text-anchor="middle" class="s2">주거시설</text>' +
          '<rect x="118" y="60" width="5" height="50" class="conc"/>' +
          '<line x1="57" y1="80" x2="116" y2="80" class="ar"/><text x="86" y="72" text-anchor="middle" class="s2 r">50m 이내</text>' +
          '<text x="120" y="130" text-anchor="middle" class="s2">가설울타리</text>' +
          '<rect x="170" y="70" width="80" height="30" class="bx2"/><circle cx="185" cy="104" r="6" class="ln"/><circle cx="235" cy="104" r="6" class="ln"/>' +
          '<rect x="160" y="110" width="110" height="6" class="bx3"/>' +
          '<text x="215" y="135" text-anchor="middle" class="s2 bl">자동식 세륜기</text>' +
          '</svg>',
        pts: ['가설울타리 1.8m↑ (주거 50m 내 3.0m↑)', '자동식 세륜기·측면 살수'] },
      { t: '계측관리 사전 대응',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="30" y1="125" x2="285" y2="125" class="ln"/><line x1="30" y1="125" x2="30" y2="10" class="ln"/>' +
          '<line x1="30" y1="85" x2="240" y2="85" class="ln2 dash"/><line x1="30" y1="60" x2="240" y2="60" class="ln2 dash"/>' +
          '<line x1="30" y1="35" x2="240" y2="35" class="rd dash"/>' +
          '<path d="M30,125 Q150,110 230,45" class="bl"/>' +
          '<text x="248" y="89" class="s2">주의 I</text><text x="248" y="64" class="s2">주의 II</text><text x="248" y="39" class="s2 r">위험</text>' +
          '<text x="36" y="18" class="s2">변위</text><text x="285" y="143" text-anchor="end" class="s2">시간</text>' +
          '</svg>',
        pts: ['인접건물 균열계·경사계', '주의 → 대책공법, 위험 → 공사중지'] }
    ] },
    { h: '기초·골조 단계', subs: [
      { t: '저소음·저진동 공법',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="50" y="50" width="14" height="80" class="conc"/><rect x="40" y="25" width="34" height="20" class="bx2"/>' +
          '<path d="M82,30 Q92,40 82,50" class="rd"/><path d="M92,25 Q106,40 92,55" class="rd"/>' +
          '<text x="57" y="145" text-anchor="middle" class="s2 r">타격식</text>' +
          '<line x1="115" y1="80" x2="160" y2="80" class="ar"/><text x="137" y="70" text-anchor="middle" class="s2">저소음</text>' +
          '<rect x="200" y="60" width="20" height="70" class="bx3"/><line x1="210" y1="20" x2="210" y2="130" class="ln2"/>' +
          '<text x="210" y="145" text-anchor="middle" class="s2 bl">Pre-boring</text>' +
          '<rect x="260" y="50" width="8" height="80" class="conc"/><text x="264" y="40" text-anchor="middle" class="s2">방음벽</text>' +
          '</svg>',
        pts: ['타격식 → Pre-boring 매입말뚝', '이동식 방음벽 1차 차단'] },
      { t: 'Drop Head·OSC',
        steps: ['콘크리트 타설·양생', 'Drop Head Down', '슬래브 거푸집 해체 (동바리 존치)', 'OSC (PC·모듈러)로 현장작업↓'] }
    ] },
    { h: '마감·기타 및 관리기준', subs: [
      { t: '비산·수질 방지',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="40" x2="60" y2="40" class="ln"/><line x1="240" y1="40" x2="290" y2="40" class="ln"/>' +
          '<path d="M60,40 L80,110 L220,110 L240,40" class="ln"/>' +
          '<line x1="66" y1="60" x2="234" y2="60" class="bl dash"/><rect x="82" y="96" width="136" height="14" class="soil"/>' +
          '<line x1="10" y1="52" x2="62" y2="52" class="ar"/><text x="10" y="30" class="s2">오탁수</text>' +
          '<line x1="238" y1="50" x2="290" y2="50" class="ar"/><text x="290" y="30" text-anchor="end" class="s2 bl">정화수 방류</text>' +
          '<text x="150" y="85" text-anchor="middle" class="s2">침사지</text>' +
          '<text x="150" y="130" text-anchor="middle" class="s2">토사 침전</text>' +
          '</svg>',
        pts: ['외부 도장 방진막·비산방지', '침사지 → 상부 정화수 방류'] },
      { t: '규제기준',
        box: [ { h: '소음', k: ['주간 65 dB(A)', '야간 50 dB(A)'] }, { h: '진동', k: ['주간 65 dB(V)', '심야 60 dB(V)'] }, { h: '폐기물', k: ['성상별 분리배출', '순환골재 활용'] } ],
        to: '규제기준 준수·IoT 실시간 모니터링' }
    ] }
  ],
  end: '건설공해는 공정 단계별 저공해 공법과 차단시설, 계측·모니터링으로 사전 예방하여 민원·공기지연·분쟁 최소화'
},
100: {
  ov: ['① 건설폐기물은 공사 중 5톤 이상 발생하는 폐기물로 혼합배출 시 재활용률·품질 저하', '② 설계·조달·시공·해체 단계 발생저감 + 성상별 분리배출 + 순환골재 재활용'],
  tree: { h: '건설폐기물 종류', cols: [
      { h: '불연성', k: ['폐콘크리트', '폐아스콘', '폐벽돌·블록'] },
      { h: '가연성', k: ['폐목재', '폐합성수지', '폐벽지·폐섬유'] },
      { h: '기타·혼합', k: ['건설오니', '폐금속류', '혼합건설폐기물'] }],
    to: '성상별 분리 → 중간처리 → 순환자원화' },
  blocks: [
    { h: '발생저감 대책', subs: [
      { t: 'OSC·표준화',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="110" x2="290" y2="110" class="ln"/>' +
          '<path d="M15,110 L15,60 L45,45 L45,60 L75,45 L75,110 Z" class="ln"/><text x="45" y="130" text-anchor="middle" class="s2">공장 제작</text>' +
          '<line x1="85" y1="85" x2="125" y2="85" class="ar"/>' +
          '<rect x="135" y="65" width="45" height="35" class="bx3"/><text x="157" y="130" text-anchor="middle" class="s2">모듈</text>' +
          '<line x1="190" y1="85" x2="220" y2="85" class="ar"/>' +
          '<rect x="230" y="60" width="55" height="50" class="bx"/><text x="257" y="130" text-anchor="middle" class="s2">현장 조립</text>' +
          '<text x="150" y="30" text-anchor="middle" class="s2 r">폐기물↓</text>' +
          '</svg>',
        pts: ['표준화·모듈화, OSC (PC·모듈러)', '건식공법·BIM 물량 정확화'] },
      { t: 'Pre-cut·시스템 거푸집',
        box: [ { h: 'Pre-cut', k: ['철근 공장가공', '석고보드 Pre-cut'] }, { h: '시스템 거푸집', k: ['알루미늄·갱폼', '합판 폐기 감소'] } ],
        to: '자재 손실·잔재 최소화' },
      { t: '분별해체',
        steps: ['내장재 해체', '설비 해체', '구조체 해체', '성상별 분리 반출'] }
    ] },
    { h: '분리·처리', subs: [
      { t: '성상별 분리배출',
        fig: '<svg viewBox="0 0 300 150">' +
          '<path d="M20,50 L30,120 L80,120 L90,50 Z" class="bx"/><path d="M115,50 L125,120 L175,120 L185,50 Z" class="bx3"/>' +
          '<path d="M210,50 L220,120 L270,120 L280,50 Z" class="bx2"/>' +
          '<text x="55" y="140" text-anchor="middle" class="s2">불연성</text><text x="150" y="140" text-anchor="middle" class="s2">가연성</text>' +
          '<text x="245" y="140" text-anchor="middle" class="s2">금속·기타</text>' +
          '<text x="150" y="30" text-anchor="middle" class="s2 r">성상별 분리</text>' +
          '</svg>',
        pts: ['현장 분리수거함 설치', '처리용역 분리발주'] }
    ] },
    { h: '재활용 방안', subs: [
      { t: '순환골재',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="10" y="25" width="75" height="30" class="bx"/><text x="47" y="45" text-anchor="middle" class="s2">폐콘크리트</text>' +
          '<line x1="85" y1="40" x2="105" y2="40" class="ar"/>' +
          '<rect x="105" y="25" width="70" height="30" class="bx"/><text x="140" y="45" text-anchor="middle" class="s2">파쇄·선별</text>' +
          '<line x1="175" y1="40" x2="195" y2="40" class="ar"/>' +
          '<rect x="195" y="25" width="90" height="30" class="bx3"/><text x="240" y="45" text-anchor="middle" class="s2 b">순환골재</text>' +
          '<line x1="240" y1="55" x2="240" y2="85" class="ar"/><line x1="210" y1="55" x2="110" y2="85" class="ar"/>' +
          '<rect x="170" y="85" width="115" height="30" class="bx"/><text x="227" y="105" text-anchor="middle" class="s2">도로 보조기층</text>' +
          '<rect x="40" y="85" width="100" height="30" class="bx"/><text x="90" y="105" text-anchor="middle" class="s2">성토·복토</text>' +
          '</svg>',
        pts: ['도로 보조기층·성토·복토', '품질기준 충족 시 콘크리트용'] },
      { t: '기타 재활용',
        box: [ { h: '폐아스콘', k: ['재생아스콘', '도로 포장'] }, { h: '폐목재', k: ['칩·보드 원료', '고형연료(SRF)'] }, { h: '폐금속', k: ['선별 → 재생 원료'] } ],
        to: '올바로 시스템 전자인계로 추적 관리' }
    ] }
  ],
  end: '건설폐기물은 설계 단계부터 발생을 줄이고 현장 분리배출과 순환골재 품질관리로 재활용률을 높여 자원순환 실현'
}
});
