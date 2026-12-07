// 빠른 답안 (답안지 그대로 보고 쓰기) — 형식: data/SCHEMA_WR.md · 기준 예시 s.14
window.WR = window.WR || { s: {} };
Object.assign(window.WR.s, {
14: {
  ov: ['① 흙막이벽 붕괴는 인명피해와 더불어 중대재해로 이어지므로 원인을 사전에 파악', '② 설계·시공 단계별로 흙막이·지하수·지반 대책 수립, 계측관리로 사고 예방'],
  tree: { h: '붕괴 원인', cols: [
      { h: '흙막이', k: ['근입장 부족', '강성 부족', '자재 변형'] },
      { h: '지하수', k: ['지하수위 상승', 'Piping', '양압력'] },
      { h: '지반', k: ['연약지반', '상부 과재하', 'Boiling·Heaving'] }],
    to: '흙막이·지하수·지반에 대한 설계·시공 대책 수립' },
  blocks: [
    { h: '붕괴 원인에 따른 방지대책 (시공 전)', subs: [
      { t: '지하안전평가·지반조사',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="62" x2="290" y2="62" class="ln"/>' +
          '<line x1="45" y1="62" x2="45" y2="138" class="ln2 dash"/><text x="53" y="134" class="s2">Boring</text>' +
          '<text x="53" y="88" class="s2 bl">▽ 지하수위</text>' +
          '<rect x="128" y="40" width="7" height="104" class="conc"/><text x="140" y="36" class="s2">흙막이</text>' +
          '<rect x="200" y="22" width="62" height="40" class="bx"/><text x="231" y="47" text-anchor="middle" class="s2">인접건물</text>' +
          '<path d="M196,68 Q231,98 266,68" class="rd dash"/><text x="231" y="114" text-anchor="middle" class="s2 r">침하·균열</text>' +
          '<text x="45" y="20" text-anchor="middle" class="s2">부지 내</text>' +
          '</svg>',
        pts: ['부지 내: 지층·토질·지하수위', '부지 외: 인접건물 균열·매설물'] },
      { t: '흙막이 구조안전성',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="22" x2="146" y2="22" class="ln"/><rect x="146" y="14" width="7" height="122" class="conc"/>' +
          '<line x1="153" y1="104" x2="290" y2="104" class="ln"/>' +
          '<path d="M146,22 L92,104 L146,104" class="rd"/>' +
          '<line x1="104" y1="84" x2="142" y2="84" class="ar"/><line x1="122" y1="58" x2="142" y2="58" class="ar"/>' +
          '<text x="62" y="76" class="r">PA</text>' +
          '<line x1="153" y1="40" x2="290" y2="40" class="ln2"/><text x="220" y="32" text-anchor="middle" class="s2">R (Strut)</text>' +
          '<path d="M153,104 L153,136 L186,136" class="bl"/><text x="192" y="132" class="bl">PP</text>' +
          '<text x="20" y="132" class="s2 r">근입장 확보</text>' +
          '</svg>',
        pts: ['PA ≤ PP + R 상태 유지', '근입장 확보 (Boiling·Heaving 검토)', 'Strut·Racker 강성 확보'] },
      { t: '투수계수별 차수공법',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="20" y1="36" x2="282" y2="36" class="ar"/><text x="20" y="24" class="s2">투수계수 k 작음</text><text x="282" y="24" text-anchor="end" class="s2">k 큼</text>' +
          '<text x="58" y="66" text-anchor="middle" class="s2">점토</text><text x="150" y="66" text-anchor="middle" class="s2">실트·모래</text><text x="244" y="66" text-anchor="middle" class="s2">자갈</text>' +
          '<rect x="22" y="88" width="72" height="34" class="bx"/><text x="58" y="110" text-anchor="middle" class="b">JSP</text>' +
          '<rect x="114" y="88" width="72" height="34" class="bx"/><text x="150" y="110" text-anchor="middle" class="b">SGR</text>' +
          '<rect x="208" y="88" width="72" height="34" class="bx"/><text x="244" y="110" text-anchor="middle" class="b">LW</text>' +
          '</svg>',
        pts: ['점토 JSP · 실트·모래 SGR · 자갈 LW', '이음부 누수 → 차수 보강 선행'] }
    ] },
    { h: '시공 시 주의사항', subs: [
      { t: '지보공 변위 보강',
        fig: '<svg viewBox="0 0 300 150">' +
          '<rect x="14" y="22" width="272" height="9" class="conc"/><text x="286" y="16" text-anchor="end" class="s2">흙막이벽</text>' +
          '<line x1="14" y1="44" x2="286" y2="44" class="ln2"/>' +
          '<rect x="86" y="32" width="10" height="12" class="bx2"/><rect x="196" y="32" width="10" height="12" class="bx2"/>' +
          '<line x1="91" y1="44" x2="91" y2="142" class="ln2"/><line x1="201" y1="44" x2="201" y2="142" class="ln2"/>' +
          '<rect x="83" y="92" width="16" height="14" class="bx3"/><rect x="193" y="92" width="16" height="14" class="bx3"/>' +
          '<text x="104" y="64" class="s2">띠장 + Stiffener</text>' +
          '<text x="290" y="124" text-anchor="end" class="s2 r">Jack 선행하중</text>' +
          '<text x="100" y="138" class="s2">Strut</text>' +
          '</svg>',
        pts: ['Stiffener → 띠장 국부 변형 방지', 'Jack → 축력 손실 보정', '단계 굴착 즉시 지보 설치'] },
      { t: '지하수 유도·수압 저감',
        box: [ { h: '차수', k: ['이음부 JSP·SGR', '누수부 유도배수'] }, { h: '수압 저감', k: ['배수 Pipe 설치', '영구배수 연계'] } ],
        to: '수위·수압 관리로 Piping·Boiling 방지' },
      { t: '배면 지반 안전성 확보',
        box: [ { h: '중량물', k: ['굴착 배면 적치 금지', '중장비 우회 유도'] }, { h: '침투수', k: ['배면 천막 보양', '배수로·표면수 차단'] } ],
        to: '배면 상부 중량물·침투수 관리로 안정성 확보' }
    ] },
    { h: '기타 방지대책', subs: [
      { t: '주기적 계측·단계별 관리',
        fig: '<svg viewBox="0 0 300 150">' +
          '<line x1="10" y1="44" x2="290" y2="44" class="ln"/><rect x="150" y="44" width="7" height="100" class="conc"/>' +
          '<rect x="22" y="14" width="40" height="30" class="bx"/><text x="68" y="26" class="s2">건물경사계</text>' +
          '<line x1="110" y1="44" x2="110" y2="140" class="ln2 dash"/><text x="104" y="96" text-anchor="end" class="s2">지중경사계</text>' +
          '<line x1="130" y1="44" x2="130" y2="140" class="ln2 dash"/><text x="104" y="130" text-anchor="end" class="s2 bl">지하수위계</text>' +
          '<line x1="157" y1="70" x2="290" y2="70" class="ln2"/><rect x="214" y="64" width="12" height="12" class="bx3"/><text x="232" y="92" class="s2 r">하중계</text>' +
          '<text x="200" y="60" class="s2">변형률계</text>' +
          '</svg>',
        steps: ['1단계(주의): 측정치 검토·재측정', '2단계(경계): 원인분석·대책수립', '3단계(위험): 공사중지·보강'],
        pts: ['주변(경사계·균열계) + 흙막이(하중계)', '실시간 Graph화 → 예측 관리'] }
    ] }
  ],
  end: '흙막이 공사 전·후 붕괴 원인을 파악하고 PA ≤ PP + R 평형과 계측관리로 하자를 예방하여 안전 확보'
}
});
