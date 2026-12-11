// 스터디 우수답안 총론·안전 — 형식: data/SCHEMA_WR.md (NotebookLM 답안지 정리, 이름 없음)
window.MO = window.MO || {};
(function () {
var F = {};
// ── 1901 방화구획 ──
F.fLayer = '<svg viewBox="0 0 300 150">' +
  '<rect x="40" y="20" width="120" height="125" class="bx"/>' +
  '<line x1="40" y1="48" x2="160" y2="48" class="rd"/><line x1="40" y1="76" x2="160" y2="76" class="rd"/><line x1="40" y1="104" x2="160" y2="104" class="rd"/>' +
  '<line x1="10" y1="118" x2="290" y2="118" class="ln2"/>' +
  '<text x="170" y="40" class="s2">3층 이상 층마다</text>' +
  '<text x="172" y="80" class="s2">바닥·벽 내화구조</text>' +
  '<text x="268" y="110" class="s2">GL</text>' +
  '<text x="170" y="140" class="s2 r">지하층 층마다</text>' +
  '</svg>';
F.fPilo = '<svg viewBox="0 0 300 150">' +
  '<rect x="40" y="20" width="220" height="50" class="bx"/>' +
  '<rect x="60" y="70" width="10" height="50" class="conc"/><rect x="140" y="70" width="10" height="50" class="conc"/><rect x="245" y="70" width="10" height="50" class="conc"/>' +
  '<rect x="85" y="100" width="40" height="18" class="bx3"/>' +
  '<line x1="180" y1="70" x2="180" y2="120" class="rd"/>' +
  '<line x1="10" y1="120" x2="290" y2="120" class="ln2"/>' +
  '<text x="110" y="50" class="s2">상부 건축물</text>' +
  '<text x="186" y="98" class="s2 r">구획벽</text>' +
  '<text x="60" y="140" class="s2">주차장 부분</text>' +
  '<text x="190" y="140" class="s2">기타 부분</text>' +
  '</svg>';
F.fDoor = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="20" width="110" height="110" class="bx"/>' +
  '<rect x="50" y="50" width="50" height="80" class="bx3"/>' +
  '<circle cx="90" cy="92" r="3" class="bf"/>' +
  '<text x="145" y="36" class="s2">60분+ : 연기·불꽃 60분</text>' +
  '<text x="160" y="54" class="s2 r">+ 열 30분 차단</text>' +
  '<text x="145" y="82" class="s2">60분 : 연기·불꽃 60분</text>' +
  '<text x="145" y="110" class="s2">30분 : 30~60분 미만</text>' +
  '<text x="20" y="145" class="s2">내화구조 벽</text>' +
  '</svg>';
F.fShut = '<svg viewBox="0 0 300 150">' +
  '<line x1="20" y1="40" x2="280" y2="40" class="ln2"/><line x1="20" y1="110" x2="280" y2="110" class="ln2"/>' +
  '<line x1="150" y1="40" x2="150" y2="110" class="rd dash"/>' +
  '<rect x="200" y="30" width="30" height="10" class="bx3"/>' +
  '<line x1="150" y1="25" x2="215" y2="25" class="ld"/>' +
  '<line x1="110" y1="76" x2="146" y2="76" class="ld"/>' +
  '<text x="160" y="18" class="s2 r">3m 이내</text>' +
  '<text x="30" y="80" class="s2 bl">자동방화셔터</text>' +
  '<text x="236" y="58" class="s2">방화문</text>' +
  '<text x="120" y="135" class="s2">연기감지 자동폐쇄</text>' +
  '</svg>';
F.fPen = '<svg viewBox="0 0 300 150">' +
  '<rect x="130" y="10" width="16" height="130" class="conc"/>' +
  '<line x1="40" y1="50" x2="260" y2="50" class="ln"/><line x1="40" y1="62" x2="260" y2="62" class="ln"/>' +
  '<rect x="130" y="44" width="16" height="24" class="dotf"/>' +
  '<rect x="40" y="95" width="220" height="26" class="bx"/>' +
  '<line x1="152" y1="98" x2="168" y2="118" class="rd"/>' +
  '<text x="40" y="40" class="s2">배관</text>' +
  '<text x="160" y="40" class="s2 r">내화충전</text>' +
  '<text x="40" y="88" class="s2">덕트</text>' +
  '<text x="190" y="88" class="s2">댐퍼</text>' +
  '<text x="150" y="148" class="s2">방화구획 벽</text>' +
  '</svg>';
F.fCW = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="60" width="180" height="24" class="conc"/>' +
  '<line x1="240" y1="10" x2="240" y2="140" class="ln2"/><line x1="252" y1="10" x2="252" y2="140" class="ln2"/>' +
  '<rect x="200" y="62" width="40" height="20" class="dotf"/>' +
  '<line x1="200" y1="84" x2="240" y2="84" class="rd"/>' +
  '<line x1="187" y1="34" x2="215" y2="62" class="ld"/>' +
  '<line x1="204" y1="98" x2="216" y2="86" class="ld"/>' +
  '<text x="40" y="50" class="s2">슬래브</text>' +
  '<text x="258" y="30" class="s2">커튼월</text>' +
  '<text x="120" y="30" class="s2">내화채움재</text>' +
  '<text x="140" y="104" class="s2 r">T1.6 철판</text>' +
  '</svg>';
F.fPS = '<svg viewBox="0 0 300 150">' +
  '<rect x="10" y="70" width="280" height="30" class="conc"/>' +
  '<line x1="70" y1="20" x2="70" y2="120" class="ln"/><line x1="90" y1="20" x2="90" y2="120" class="ln"/>' +
  '<rect x="58" y="70" width="12" height="30" class="dotf"/><rect x="90" y="70" width="12" height="30" class="dotf"/>' +
  '<line x1="210" y1="20" x2="210" y2="120" class="ln"/><line x1="230" y1="20" x2="230" y2="120" class="ln"/>' +
  '<line x1="204" y1="66" x2="204" y2="104" class="ln2"/><line x1="236" y1="66" x2="236" y2="104" class="ln2"/>' +
  '<text x="120" y="60" class="s2">슬래브</text>' +
  '<text x="245" y="60" class="s2">슬리브</text>' +
  '<text x="10" y="140" class="s2">모르타르 충전</text>' +
  '<text x="170" y="140" class="s2 r">불연재 충전</text>' +
  '</svg>';
F.fWall = '<svg viewBox="0 0 300 150">' +
  '<path d="M70,130 L70,60 L150,34 L230,60 L230,130" class="ln dash"/>' +
  '<path d="M58,130 L58,54 L150,20 L242,54 L242,130" class="ln2"/>' +
  '<rect x="130" y="85" width="40" height="45" class="bx3"/>' +
  '<text x="160" y="16" class="s2 r">0.5m 이상</text>' +
  '<text x="176" y="112" class="s2">방화문</text>' +
  '<text x="120" y="146" class="s2 r">2.5m 이하</text>' +
  '<text x="8" y="146" class="s2">방화벽</text>' +
  '</svg>';
var SVG1 = '<svg viewBox="0 0 480 280">' +
  '<rect x="250" y="28" width="120" height="224" class="bx"/>' +
  '<line x1="250" y1="44" x2="370" y2="44" class="ln"/><line x1="250" y1="76" x2="370" y2="76" class="ln"/><line x1="250" y1="92" x2="370" y2="92" class="ln"/>' +
  '<line x1="250" y1="108" x2="370" y2="108" class="ln"/><line x1="250" y1="124" x2="370" y2="124" class="ln"/><line x1="250" y1="140" x2="370" y2="140" class="ln"/>' +
  '<line x1="250" y1="156" x2="370" y2="156" class="ln"/><line x1="250" y1="172" x2="370" y2="172" class="ln"/><line x1="250" y1="188" x2="370" y2="188" class="ln"/>' +
  '<line x1="250" y1="204" x2="370" y2="204" class="ln"/><line x1="250" y1="236" x2="370" y2="236" class="ln"/>' +
  '<line x1="250" y1="60" x2="370" y2="60" class="rd"/>' +
  '<line x1="200" y1="220" x2="420" y2="220" class="ln2"/>' +
  '<line x1="238" y1="30" x2="238" y2="58" class="ld"/><line x1="238" y1="62" x2="238" y2="218" class="ld"/>' +
  '<line x1="218" y1="212" x2="252" y2="212" class="ld"/>' +
  '<text x="160" y="48">11층 이상</text>' +
  '<text x="160" y="145">10층 이하</text>' +
  '<text x="120" y="216">필로티</text>' +
  '<text x="380" y="48" class="s2 r">200·500㎡ 구획</text>' +
  '<text x="380" y="145" class="s2 r">1,000㎡ 구획</text>' +
  '<text x="376" y="250" class="s2">지하층 층별 구획</text>' +
  '<text x="425" y="216" class="s2">GL</text>' +
  '<text x="140" y="48" class="n">①</text><text x="140" y="145" class="n">②</text><text x="100" y="216" class="n">③</text>' +
  '</svg>';

// ── 1902 안전관리계획서 ──
F.saExc = '<svg viewBox="0 0 300 150">' +
  '<rect x="10" y="30" width="80" height="110" class="soil"/>' +
  '<rect x="90" y="30" width="10" height="110" class="conc"/>' +
  '<line x1="10" y1="30" x2="90" y2="30" class="ln"/>' +
  '<line x1="100" y1="60" x2="290" y2="60" class="ln2"/>' +
  '<line x1="10" y1="80" x2="90" y2="80" class="bl dash"/>' +
  '<text x="110" y="24" class="s2">흙막이벽</text>' +
  '<text x="200" y="52" class="s2">버팀보</text>' +
  '<text x="150" y="95" class="s2 r">계측관리</text>' +
  '<text x="110" y="125" class="s2 bl">지하수위</text>' +
  '</svg>';
F.saForm = '<svg viewBox="0 0 300 150">' +
  '<rect x="20" y="30" width="260" height="14" class="conc"/>' +
  '<line x1="60" y1="44" x2="60" y2="130" class="ln"/><line x1="120" y1="44" x2="120" y2="130" class="ln"/>' +
  '<line x1="180" y1="44" x2="180" y2="130" class="ln"/><line x1="240" y1="44" x2="240" y2="130" class="ln"/>' +
  '<line x1="10" y1="130" x2="290" y2="130" class="ln2"/>' +
  '<text x="20" y="22" class="s2">구조계산·해체순서</text>' +
  '<text x="66" y="90" class="s2">동바리</text>' +
  '<text x="126" y="90" class="s2 r">5m 이상</text>' +
  '</svg>';
var SVG2 = '<svg viewBox="0 0 480 280">' +
  '<line x1="40" y1="40" x2="40" y2="190" class="ln2"/><line x1="52" y1="40" x2="52" y2="190" class="ln2"/>' +
  '<line x1="30" y1="40" x2="200" y2="40" class="ln2"/>' +
  '<line x1="190" y1="40" x2="190" y2="66" class="ld"/>' +
  '<rect x="90" y="70" width="90" height="120" class="bx"/>' +
  '<line x1="84" y1="70" x2="84" y2="190" class="ln dash"/>' +
  '<line x1="200" y1="130" x2="260" y2="130" class="rd"/>' +
  '<line x1="210" y1="130" x2="210" y2="190" class="ln"/><line x1="230" y1="130" x2="230" y2="190" class="ln"/><line x1="250" y1="130" x2="250" y2="190" class="ln"/>' +
  '<line x1="10" y1="190" x2="470" y2="190" class="ln"/>' +
  '<line x1="300" y1="190" x2="300" y2="260" class="ln2"/><line x1="380" y1="190" x2="380" y2="260" class="ln2"/><line x1="300" y1="260" x2="380" y2="260" class="ln"/>' +
  '<line x1="410" y1="80" x2="410" y2="190" class="ln2"/>' +
  '<text x="60" y="30" class="s2">타워크레인</text>' +
  '<text x="96" y="62" class="s2 r">비계 31m 이상</text>' +
  '<text x="96" y="110" class="s2">10층 이상</text>' +
  '<text x="96" y="128" class="s2">16층 미만</text>' +
  '<text x="200" y="122" class="s2 r">동바리 5m 이상</text>' +
  '<text x="320" y="90" class="s2">항타기·천공기</text>' +
  '<text x="320" y="108" class="s2 r">높이 10m 이상</text>' +
  '<text x="300" y="276" class="s2 r">굴착 10m 이상</text>' +
  '<text x="18" y="30" class="n">①</text><text x="266" y="168" class="n">②</text><text x="390" y="232" class="n">③</text>' +
  '</svg>';

// ── 1903 위험성평가 ──
F.raGrade = '<svg viewBox="0 0 300 150">' +
  '<rect x="10" y="30" width="85" height="34" class="bx3"/><rect x="108" y="30" width="85" height="34" class="bx2"/><rect x="206" y="30" width="85" height="34" class="bx"/>' +
  '<line x1="20" y1="90" x2="280" y2="90" class="ar"/>' +
  '<text x="52" y="52" class="s2 r" text-anchor="middle">고위험</text>' +
  '<text x="150" y="52" class="s2" text-anchor="middle">중위험</text>' +
  '<text x="248" y="52" class="s2" text-anchor="middle">저위험</text>' +
  '<text x="60" y="120" class="s2 r">R = 빈도 × 강도</text>' +
  '</svg>';
var SVG3 = '<svg viewBox="0 0 480 280">' +
  '<rect x="30" y="20" width="170" height="30" class="bx"/><rect x="30" y="70" width="170" height="30" class="bx3"/><rect x="30" y="120" width="170" height="30" class="bx"/>' +
  '<rect x="30" y="170" width="170" height="30" class="bx"/><rect x="30" y="220" width="170" height="30" class="bx"/>' +
  '<line x1="115" y1="50" x2="115" y2="68" class="ar"/><line x1="115" y1="100" x2="115" y2="118" class="ar"/><line x1="115" y1="150" x2="115" y2="168" class="ar"/><line x1="115" y1="200" x2="115" y2="218" class="ar"/>' +
  '<line x1="200" y1="85" x2="270" y2="85" class="ln"/><line x1="270" y1="54" x2="270" y2="204" class="ln"/>' +
  '<line x1="270" y1="54" x2="290" y2="54" class="ar"/><line x1="270" y1="104" x2="290" y2="104" class="ar"/><line x1="270" y1="154" x2="290" y2="154" class="ar"/><line x1="270" y1="204" x2="290" y2="204" class="ar"/>' +
  '<rect x="290" y="40" width="160" height="28" class="bx2"/><rect x="290" y="90" width="160" height="28" class="bx2"/><rect x="290" y="140" width="160" height="28" class="bx2"/><rect x="290" y="190" width="160" height="28" class="bx2"/>' +
  '<text x="115" y="40" class="s2" text-anchor="middle">사전준비·공종 선정</text>' +
  '<text x="115" y="90" class="s2 b" text-anchor="middle">위험요인 파악</text>' +
  '<text x="115" y="140" class="s2" text-anchor="middle">위험성 결정(빈도×강도)</text>' +
  '<text x="115" y="190" class="s2" text-anchor="middle">감소대책 수립</text>' +
  '<text x="115" y="240" class="s2" text-anchor="middle">실행·공유·기록</text>' +
  '<text x="300" y="30" class="s2 r">4M 위험요인</text>' +
  '<text x="298" y="59" class="s2">Machine: 장비·기계</text>' +
  '<text x="298" y="109" class="s2">Media: 소음·분진·환경</text>' +
  '<text x="298" y="159" class="s2">Man: 불안전 행동</text>' +
  '<text x="298" y="209" class="s2">Management: 관리 결함</text>' +
  '<text x="8" y="40" class="n">①</text><text x="8" y="90" class="n">②</text><text x="456" y="60" class="n">③</text>' +
  '</svg>';

window.MO['st9'] = { title: '스터디 우수답안 · 총론·안전', items: [
  // =====================================================================
  { no: 1901, topic: '방화구획', ss: 82,
    q: '건축물의 화재 발생 시 확산을 방지하기 위한 방화구획에 대하여 설명하시오.',
    src: '스터디 우수답안 요약 (구성: 개요 → 방화구획 설치기준(층·면적·필로티) → 방화구획 구조 및 기준(개구부·관통부·커튼월·PS) → 내화·불연 아닌 건축물 방화벽 → 결론)',
    tip: '설치기준 3가지(층·면적·필로티) 수치 + 개구부·관통부 구조 도해 + 내화구조 아닌 건축물 방화벽까지 써야 완결',
    key: ['연면적 1,000㎡', '층마다 구획', '10층 이하 1,000㎡', '11층 이상 200㎡', '불연 마감 500㎡', 'SP 설치 3배', '60분+ 방화문', '자동방화셔터 3m', '내화채움구조', '방화벽 0.5m 돌출'],
    wwh: ['내화구조 바닥·벽·방화문 구획', '화재·연기 확산 방지', '설치기준·관통부 시공관리'],
    flow: ['구획 계획(설계)', '방화문·셔터 설치', '관통부 내화충전', '댐퍼·층간 방화', '검사·유지관리'],
    figT: '층·면적별 방화구획 설치기준', svg: SVG1,
    read: '①11층 이상 200㎡(불연 500㎡) 구획 → ②10층 이하 1,000㎡ 구획 → ③필로티 주차장 부분 구획',
    code: '층·면·필 (설치기준) / 문·셔·관·댐·커 (구조)',
    ov: ['① 주요구조부가 내화구조·불연재료인 연면적 1,000㎡ 초과 건축물은 내화구조 바닥·벽·방화문으로 구획',
         '② 건축법 설치기준에 따라 방화구획을 시공하여 화재 시 인명·재산피해 최소화'],
    tree: { h: '방화구획 설치기준', cols: [
        { h: '층 구획', k: ['3층 이상 층마다', '지하층 층마다'] },
        { h: '면적 구획', k: ['10층 이하 1,000㎡', '11층 이상 200㎡'] },
        { h: '필로티', k: ['주차장 부분 구획'] }],
      to: '층·면적·용도 부분별로 내화구조 구획 형성' },
    blocks: [
      { h: '방화구획 설치기준', subs: [
        { t: '층 단위 구획', fig: F.fLayer, pts: ['3층 이상 층·지하층 층마다 구획', '지하1층↔지상 직통 경사로 부위 제외', '내화구조 바닥·벽으로 구획'] },
        { t: '바닥면적 기준 구획',
          box: [ { h: '10층 이하', k: ['1,000㎡ 이내', 'SP 설치 3,000㎡'] }, { h: '11층 이상 불연마감', k: ['500㎡ 이내', 'SP 설치 1,500㎡'] }, { h: '11층 이상 기타', k: ['200㎡ 이내', 'SP 설치 600㎡'] } ],
          to: '자동식 소화설비 설치 시 구획면적 3배 완화' },
        { t: '필로티 주차장', fig: F.fPilo, pts: ['필로티 주차장 부분과', '건축물 다른 부분 구획'] }
      ] },
      { h: '방화구획 구조 — 개구부', subs: [
        { t: '방화문', fig: F.fDoor, pts: ['항상 닫힌 상태로 유지', '연기·불꽃 감지 자동 닫힘 구조', '60분+ / 60분 / 30분 등급 구분'] },
        { t: '자동방화셔터', fig: F.fShut, pts: ['피난 방화문에서 3m 이내 설치', '연기·열 감지 자동 폐쇄', '셔터 하부 장애물 금지'] }
      ] },
      { h: '방화구획 구조 — 관통부', subs: [
        { t: '배관·덕트 관통부', fig: F.fPen, pts: ['관통 틈은 내화채움구조로 메움', '덕트 관통부 방화댐퍼 설치', '댐퍼: 비차열·방연성능 기준'] },
        { t: '커튼월 층간 방화', fig: F.fCW, pts: ['슬래브-커튼월 틈 내화채움재', '하부 철판(T1.6) 받침', '층간 수직 화재확산 차단'] },
        { t: 'Pipe Shaft 층간방화', fig: F.fPS, pts: ['합판 거푸집 후 모르타르 충전', '슬리브 주위 불연재 충전', '층마다 PS 바닥 구획'] }
      ] },
      { h: '내화·불연 아닌 건축물 방화벽', subs: [
        { t: '방화벽 구획', fig: F.fWall, pts: ['1,000㎡ 미만마다 방화벽 구획', '외벽·지붕면에서 0.5m 이상 돌출', '개구부 폭·높이 2.5m 이하 방화문'] },
        { t: '연소우려 부분',
          box: [ { h: '방화벽', k: ['내화구조', '자립 가능 구조'] }, { h: '외벽·처마', k: ['방화구조'] }, { h: '지붕', k: ['불연재료'] } ],
          to: '연소우려 부분을 방화구조·불연재료로 처리' }
      ] }
    ],
    end: '방화구획은 설계단계에서 명확히 구획도를 작성하고 시공 시 관통부 틈을 내화채움으로 완벽히 메우는 품질관리가 핵심'
  },
  // =====================================================================
  { no: 1902, term: true, topic: '안전관리계획서', ss: 96,
    q: '안전관리계획서',
    src: '스터디 우수답안 요약 (구성: 정의 → 수립대상 공사(현장 도해) → 수립·승인 절차 → 주요 위험공종 계획 내용)',
    tip: '수립대상을 현장 그림 한 장(크레인·비계·동바리·굴착·항타기)으로 + 승인 흐름(시공사→감리→발주청→CSI)',
    key: ['건설기술진흥법 제62조', '착공 전 수립', '10층 이상 16층 미만', '31m 이상 비계', '5m 이상 동바리', '10m 이상 굴착', '타워크레인', '건설공사 안전관리 종합정보망(CSI)'],
    wwh: ['착공 전 현장 안전관리계획', '건설공사 중 안전사고 예방', '수립·승인·이행 점검'],
    flow: ['위험요소 발굴', '계획서 작성', '감리 검토', '발주청 승인', 'CSI 제출·이행'],
    figT: '안전관리계획서 수립대상 공사', svg: SVG2,
    read: '①타워크레인·31m 이상 비계 → ②5m 이상 동바리 → ③10m 이상 굴착·10m 이상 항타기',
    code: '층·비·동·굴·항·크 (수립대상 6)',
    ov: ['① 착공 전 건설사업자 등이 시공 시 위험요소를 발굴하여 현장에 적합한 안전관리계획을 수립하는 것',
         '② 계획 수립·유지로 건설공사 중 안전사고를 예방하기 위한 건설기술진흥법상 제도'],
    tree: { h: '수립대상 공사', cols: [
        { h: '건축물', k: ['10층 이상 16층 미만', '10층 이상 리모델링·해체'] },
        { h: '가설·장비', k: ['높이 31m 비계', '높이 5m 동바리', '타워크레인 사용'] },
        { h: '굴착·지반', k: ['깊이 10m 굴착', '항타기·천공기 10m', '폭발물 사용 공사'] }],
      to: '대상 공사는 착공 전 계획서 수립·승인 필수' },
    blocks: [
      { h: '수립 및 승인 절차', subs: [
        { t: '승인 흐름', steps: ['시공사: 착공 전 작성', '건설사업관리기술인 검토', '발주청·인허가기관 승인', 'CSI 제출, 이행 점검'] }
      ] },
      { h: '주요 위험공종 계획 내용', subs: [
        { t: '굴착공사', fig: F.saExc, pts: ['흙막이 구조 검토', '계측관리 계획', '지하수 처리 계획'] },
        { t: '거푸집·동바리·가설', fig: F.saForm, pts: ['구조계산서 첨부', '설치·해체 순서 계획', '작업발판 일체형 거푸집 포함'] },
        { t: '고소·중량 작업',
          box: [ { h: '고소작업', k: ['추락방지시설', '작업발판·안전난간'] }, { h: '중량작업', k: ['양중계획', '작업허가제'] } ],
          to: '추락·낙하·협착 재해 방지계획 포함' }
      ] }
    ],
    end: '안전관리계획서는 착공 전 수립·승인으로 끝나지 않고 공정별 이행 여부를 점검·보완해야 실효성 확보'
  },
  // =====================================================================
  { no: 1903, term: true, topic: '위험성평가', ss: 0,
    q: '위험성평가 (Risk Assessment)',
    src: '스터디 우수답안 요약 (구성: 정의 → 평가 단계 및 위험요인 도출(4M) → 평가 종류·시기 → 위험성 등급별 관리)',
    tip: '5단계 절차 + 4M 도출 트리 + 최초·정기·수시 시기 + 등급별 감소대책을 한 장에',
    key: ['산업안전보건법 제36조', '유해·위험요인', '빈도 × 강도', '4M', '최초평가', '정기평가(매년)', '수시평가', '근로자 참여', '감소대책'],
    wwh: ['유해·위험요인 파악·위험성 결정', '재해 예방 자기규율 체계', '단계별 평가·감소대책 실행'],
    flow: ['사전준비', '위험요인 파악', '위험성 결정', '감소대책 수립', '실행·공유·기록'],
    figT: '위험성평가 5단계와 4M 위험요인 도출', svg: SVG3,
    read: '①사전준비·공종 선정 → ②4M으로 위험요인 파악 → ③위험성 결정 후 감소대책 수립·실행',
    code: '준·파·결·대·실 (5단계) / 기·환·인·관 (4M)',
    ov: ['① 유해·위험요인을 파악하고 위험성 수준을 결정하여 위험성을 낮추는 조치를 마련·실행하는 과정',
         '② 사업주 주도·근로자 참여로 현장 스스로 재해를 예방하는 자기규율 예방체계'],
    tree: { h: '위험성평가 종류(시기)', cols: [
        { h: '최초평가', k: ['실착공 1개월 내 착수'] },
        { h: '정기평가', k: ['최초평가 후 매년'] },
        { h: '수시평가', k: ['설비·작업방법 변경', '재해 발생 시'] }],
      to: '공정 변화에 맞춰 최초·정기·수시로 반복 평가' },
    blocks: [
      { h: '평가 절차 및 위험요인 도출', subs: [
        { t: '평가 단계', steps: ['사전준비·대상공종 선정', '위험요인 파악', '위험성 결정(빈도×강도)', '감소대책 수립·실행'] },
        { t: '4M 위험요인',
          box: [ { h: 'Machine·Media', k: ['장비·기계 결함', '소음·분진·환경'] }, { h: 'Man', k: ['불안전 행동', '인적 위험'] }, { h: 'Management', k: ['관리적 결함'] } ],
          to: '4M 분류로 누락 없이 유해·위험요인 도출' }
      ] },
      { h: '위험성 등급별 관리', subs: [
        { t: '등급별 감소대책', fig: F.raGrade, pts: ['고위험: 작업방법 개선·기술 검토', '중위험: 안전시설·위험표지 설치', '저위험: 보호구 착용·교육 전파'] }
      ] }
    ],
    end: '위험성평가는 형식적 서류가 아닌 근로자 참여와 결과 공유(TBM)로 현장 위험을 실제로 낮추는 것이 핵심'
  }
] };
})();
