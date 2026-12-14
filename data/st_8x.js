// 141회 모의고사 4주차 합격자 답안형 9문제 → 합격자·모범답안 요약 ② (1813~1821)
(function () {
var g = window.MO && window.MO['st8']; if (!g) return;
var add = [
 {
  "no": 1813,
  "topic": "주상복합 결로",
  "ss": 62,
  "q": "주상복합 건물에서 알루미늄 커튼월공사의 부위별 결로발생 원인 및 대책에 대하여 설명하시오.",
  "src": "합격자 답안 구성 참고 (구성: 일반사항·Mechanism·주상복합 조건 → 원인 5갈래(부위) → 설계·재료 / 시공·관리 대책 → 부위별 매칭 → 결론)",
  "tip": "일반사항(Mechanism·주상복합) → 원인 5갈래 유리·Bar·Panel·시공·사용(부위 표시) → 대책 설계·재료 / 시공·관리 → 매칭",
  "key": [
   "공기 냉각 → Ts < Td",
   "노점 13.9℃(50%)·16.7℃(60%)",
   "고습·완충공간 없음·연돌효과",
   "유리·Bar·Panel·시공·사용",
   "Low-E #3면·Ar·Warm-edge",
   "단열 Bar PA 0.3·PU 0.12",
   "차습층·격리재·우레탄폼",
   "백패널 50mm↑·암면 50kg/m³↑",
   "결로수 받이·Weep Hole·Baffle",
   "환기 Unit·창가 방열기"
  ],
  "wwh": [
   "주상복합 AL 커튼월 부위별 결로",
   "고습 실내 + AL 열교 → 마감 오염·곰팡이",
   "설계·재료 + 시공·관리 두 칸 대책"
  ],
  "flow": [
   "사전 계획·TDR",
   "전열해석·Mock-up",
   "반입검사",
   "이음부·단열·차습 시공",
   "결로수 배수 확인",
   "열화상·환기 안내"
  ],
  "figT": "결로 원인 5갈래 Fishbone (부위 표시)",
  "svg": "<svg viewBox=\"0 0 480 280\"><line x1=\"14\" y1=\"140\" x2=\"380\" y2=\"140\" class=\"ln\"/><line x1=\"60\" y1=\"44\" x2=\"116\" y2=\"138\" class=\"ln\"/><line x1=\"13.063829787234042\" y1=\"76\" x2=\"79.06382978723404\" y2=\"76\" class=\"ln2\"/><text x=\"65\" y=\"72\" text-anchor=\"end\" class=\"s2 g\">가장자리</text><line x1=\"33.31914893617022\" y1=\"110\" x2=\"99.31914893617022\" y2=\"110\" class=\"ln2\"/><text x=\"85\" y=\"106\" text-anchor=\"end\" class=\"s2\">Al 간봉·밀봉</text><line x1=\"170\" y1=\"44\" x2=\"226\" y2=\"138\" class=\"ln\"/><line x1=\"123.06382978723406\" y1=\"76\" x2=\"189.06382978723406\" y2=\"76\" class=\"ln2\"/><text x=\"175\" y=\"72\" text-anchor=\"end\" class=\"s2 g\">멀리언·트랜섬</text><line x1=\"143.31914893617022\" y1=\"110\" x2=\"209.31914893617022\" y2=\"110\" class=\"ln2\"/><text x=\"195\" y=\"106\" text-anchor=\"end\" class=\"s2\">분절·대류</text><line x1=\"280\" y1=\"44\" x2=\"336\" y2=\"138\" class=\"ln\"/><line x1=\"233.06382978723406\" y1=\"76\" x2=\"299.06382978723406\" y2=\"76\" class=\"ln2\"/><text x=\"285\" y=\"72\" text-anchor=\"end\" class=\"s2 g\">스팬드럴</text><line x1=\"253.31914893617022\" y1=\"110\" x2=\"319.3191489361702\" y2=\"110\" class=\"ln2\"/><text x=\"305\" y=\"106\" text-anchor=\"end\" class=\"s2\">차습층·열교</text><line x1=\"110\" y1=\"240\" x2=\"166\" y2=\"142\" class=\"ln\"/><line x1=\"80.57142857142856\" y1=\"176\" x2=\"146.57142857142856\" y2=\"176\" class=\"ln2\"/><text x=\"143\" y=\"172\" text-anchor=\"end\" class=\"s2 g\">슬래브 단부</text><line x1=\"61.14285714285714\" y1=\"210\" x2=\"127.14285714285714\" y2=\"210\" class=\"ln2\"/><text x=\"123\" y=\"206\" text-anchor=\"end\" class=\"s2\">Sealing·틈</text><line x1=\"250\" y1=\"240\" x2=\"306\" y2=\"142\" class=\"ln\"/><line x1=\"220.57142857142856\" y1=\"176\" x2=\"286.57142857142856\" y2=\"176\" class=\"ln2\"/><text x=\"283\" y=\"172\" text-anchor=\"end\" class=\"s2 g\">실내</text><line x1=\"201.14285714285717\" y1=\"210\" x2=\"267.14285714285717\" y2=\"210\" class=\"ln2\"/><text x=\"263\" y=\"206\" text-anchor=\"end\" class=\"s2\">고습·환기↓</text><text x=\"34\" y=\"30\" class=\"b\">① 유리</text><text x=\"144\" y=\"30\" class=\"b\">② Bar</text><text x=\"254\" y=\"30\" class=\"b\">③ Panel</text><text x=\"84\" y=\"264\" class=\"b\">④ 시공</text><text x=\"224\" y=\"264\" class=\"b\">⑤ 사용</text><rect x=\"384\" y=\"116\" width=\"88\" height=\"48\" class=\"rd\"/><text x=\"428\" y=\"136\" text-anchor=\"middle\" class=\"b\">결로</text><text x=\"428\" y=\"155\" text-anchor=\"middle\" class=\"s2 r\">Ts &lt; Td</text><line x1=\"428\" y1=\"166\" x2=\"428\" y2=\"186\" class=\"ar\"/><rect x=\"384\" y=\"190\" width=\"88\" height=\"26\" class=\"bx\"/><text x=\"428\" y=\"208\" text-anchor=\"middle\" class=\"s2\">설계·재료</text><rect x=\"384\" y=\"222\" width=\"88\" height=\"26\" class=\"bx3\"/><text x=\"428\" y=\"240\" text-anchor=\"middle\" class=\"s2\">시공·관리</text><text x=\"14\" y=\"272\" class=\"s2 g\">초록 = 부위</text></svg>",
  "read": "①유리(가장자리)·②Bar(멀리언)·③Panel(스팬드럴) + ④시공(슬래브 단부)·⑤사용(실내) → 결로 Ts<Td → 대책 설계·재료 / 시공·관리",
  "code": "원인 유·바·판·시·사 / 설계·재료 로·웜·바·차·격 / 시공·관리 이·보·받·웁·환",
  "ov": [
   "① 초고층 주상복합은 주거 고습 공기가 완충공간 없이 AL 커튼월에 닿아 결로 하자 증가",
   "② 원인 5갈래를 부위와 묶고 설계·재료와 시공·관리 대책으로 결로 방지"
  ],
  "tree": {
   "h": "원인 5갈래 → 3묶음",
   "cols": [
    {
     "h": "재료(유리·Bar·Panel)",
     "k": [
      "Al 간봉·단판 유리",
      "단열 Bar 분절·대류",
      "Panel 차습층 없음"
     ]
    },
    {
     "h": "시공",
     "k": [
      "Sealing 파손·틈",
      "Fastener 주변 단열 누락",
      "Stack Joint 틈 냉기"
     ]
    },
    {
     "h": "사용",
     "k": [
      "조리·가습 고습",
      "환기 부족",
      "연돌효과 습기 유출"
     ]
    }
   ],
   "to": "열교 부위(가장자리·멀리언·슬래브 단부)부터 결로 → 대책 두 칸으로 짝짓기"
  },
  "blocks": [
   {
    "h": "일반사항 — 결로 Mechanism·주상복합 조건",
    "subs": [
     {
      "t": "프레임 온도선·노점",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"30\" y1=\"130\" x2=\"290\" y2=\"130\" class=\"ln\"/><line x1=\"30\" y1=\"130\" x2=\"30\" y2=\"12\" class=\"ar\"/><rect x=\"110\" y=\"30\" width=\"40\" height=\"96\" class=\"bx\"/><path d=\"M30,118 L110,110 L150,100 Q170,40 284,26\" class=\"ln\"/><path d=\"M150,100 Q155,88 161,78\" class=\"rd\"/><path d=\"M30,78 L290,78\" class=\"bl dash\"/><line x1=\"40\" y1=\"62\" x2=\"104\" y2=\"62\" class=\"ar\"/><text x=\"42\" y=\"54\" class=\"s2\">냉기</text><text x=\"200\" y=\"96\" class=\"s2 bl\">노점 Td</text><text x=\"198\" y=\"20\" class=\"s2\">온도선</text><circle cx=\"158\" cy=\"108\" r=\"2.5\" class=\"bf\"/><circle cx=\"163\" cy=\"119\" r=\"2.5\" class=\"bf\"/><text x=\"172\" y=\"124\" class=\"s2 r\">결로</text><text x=\"56\" y=\"146\" text-anchor=\"middle\" class=\"s2\">외기</text><text x=\"130\" y=\"146\" text-anchor=\"middle\" class=\"s2\">AL 프레임</text><text x=\"240\" y=\"146\" text-anchor=\"middle\" class=\"s2\">실내</text><text x=\"36\" y=\"22\" class=\"s2\">온도</text></svg>",
      "pts": [
       "외기 냉기 → AL 프레임 냉각 → 실내 공기 냉각",
       "온도선 < 노점선 구간 = 결로(Ts < Td)",
       "25℃ 실내 RH 50% → 13.9℃, 60% → 16.7℃"
      ]
     },
     {
      "t": "주상복합 결로 조건",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"100\" y=\"16\" width=\"90\" height=\"116\" class=\"bx\"/><line x1=\"100\" y1=\"96\" x2=\"190\" y2=\"96\" class=\"ln\"/><line x1=\"70\" y1=\"132\" x2=\"230\" y2=\"132\" class=\"ln\"/><rect x=\"94\" y=\"20\" width=\"6\" height=\"74\" class=\"bx3\"/><line x1=\"88\" y1=\"64\" x2=\"202\" y2=\"64\" class=\"ln2 dash\"/><text x=\"206\" y=\"68\" class=\"s2\">중성대</text><text x=\"145\" y=\"40\" text-anchor=\"middle\" class=\"b\">주거</text><text x=\"145\" y=\"58\" text-anchor=\"middle\" class=\"s2\">조리·가습</text><text x=\"145\" y=\"120\" text-anchor=\"middle\" class=\"b\">상가</text><line x1=\"190\" y1=\"32\" x2=\"222\" y2=\"24\" class=\"ar\"/><line x1=\"224\" y1=\"112\" x2=\"192\" y2=\"106\" class=\"ar\"/><text x=\"226\" y=\"28\" class=\"s2 r\">습기 유출</text><text x=\"226\" y=\"124\" class=\"s2 bl\">냉기 유입</text><text x=\"8\" y=\"46\" class=\"s2\">완충공간</text><text x=\"8\" y=\"62\" class=\"s2 r\">없음</text><line x1=\"48\" y1=\"70\" x2=\"92\" y2=\"74\" class=\"ld\"/></svg>",
      "pts": [
       "주거 조리·가습 고습, 발코니 완충공간 없음",
       "연돌효과: 상층 습기 유출·저층 냉기 유입",
       "상가·주거 혼재, 고층 강풍 → 외표면 냉각"
      ]
     }
    ]
   },
   {
    "h": "설계·재료 대책",
    "subs": [
     {
      "t": "사전 시험 계획",
      "box": [
       {
        "h": "설계",
        "k": [
         "TDR 25℃·RH 50%",
         "−20/−15/−10℃",
         "AL 바 전열해석"
        ]
       },
       {
        "h": "시험",
        "k": [
         "Mock-up AAMA 1503",
         "열순환 AAMA 501.5",
         "(공사시방서 지정 시)"
        ]
       }
      ],
      "to": "단열·차습층·환기 3방안을 설계 기준으로"
     },
     {
      "t": "유리 단열 — 복층·삼중·로이",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"40\" y=\"24\" width=\"6\" height=\"96\" class=\"bx\"/><rect x=\"60\" y=\"24\" width=\"6\" height=\"96\" class=\"bx\"/><rect x=\"46\" y=\"106\" width=\"14\" height=\"8\" class=\"bx2\"/><text x=\"53\" y=\"70\" text-anchor=\"middle\" class=\"s2 bl\">Ar</text><rect x=\"128\" y=\"24\" width=\"5\" height=\"96\" class=\"bx\"/><rect x=\"144\" y=\"24\" width=\"5\" height=\"96\" class=\"bx\"/><rect x=\"160\" y=\"24\" width=\"5\" height=\"96\" class=\"bx\"/><rect x=\"133\" y=\"106\" width=\"11\" height=\"8\" class=\"bx2\"/><rect x=\"149\" y=\"106\" width=\"11\" height=\"8\" class=\"bx2\"/><rect x=\"230\" y=\"24\" width=\"6\" height=\"96\" class=\"bx\"/><rect x=\"250\" y=\"24\" width=\"6\" height=\"96\" class=\"bx\"/><line x1=\"249\" y1=\"28\" x2=\"249\" y2=\"102\" class=\"gr\"/><rect x=\"236\" y=\"106\" width=\"14\" height=\"8\" class=\"rd\"/><text x=\"262\" y=\"56\" class=\"s2 g\">#3면</text><text x=\"53\" y=\"16\" text-anchor=\"middle\" class=\"b\">복층</text><text x=\"146\" y=\"16\" text-anchor=\"middle\" class=\"b\">삼중</text><text x=\"243\" y=\"16\" text-anchor=\"middle\" class=\"b\">로이 복층</text><text x=\"53\" y=\"140\" text-anchor=\"middle\" class=\"s2\">2중 밀봉</text><text x=\"146\" y=\"140\" text-anchor=\"middle\" class=\"s2\">중공층 2개</text><text x=\"243\" y=\"140\" text-anchor=\"middle\" class=\"s2 r\">Warm-edge</text></svg>",
      "pts": [
       "로이 코팅 복층 #3면·삼중 #5면, Ar 가스",
       "Warm-edge Spacer로 가장자리 열교↓",
       "1차 PIB·2차 실링 2중 밀봉, 흡습제 30분 이내"
      ]
     },
     {
      "t": "Bar·Panel 단열·차습층",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"12\" y=\"10\" width=\"6\" height=\"130\" class=\"bx3\"/><line x1=\"18\" y1=\"24\" x2=\"70\" y2=\"24\" class=\"ln2\"/><text x=\"20\" y=\"42\" class=\"s2\">50mm↑</text><rect x=\"70\" y=\"10\" width=\"4\" height=\"130\" class=\"conc\"/><rect x=\"74\" y=\"10\" width=\"36\" height=\"130\" class=\"bx2\"/><line x1=\"112\" y1=\"10\" x2=\"112\" y2=\"140\" class=\"rd\"/><rect x=\"76\" y=\"48\" width=\"46\" height=\"6\" class=\"bx\"/><rect x=\"70\" y=\"44\" width=\"8\" height=\"14\" class=\"bx3\"/><rect x=\"150\" y=\"92\" width=\"150\" height=\"26\" class=\"conc\"/><rect x=\"114\" y=\"92\" width=\"36\" height=\"26\" class=\"soil\"/><path d=\"M190,92 L190,80 L116,80\" class=\"ln\"/><rect x=\"184\" y=\"74\" width=\"12\" height=\"6\" class=\"rf\"/><text x=\"126\" y=\"30\" class=\"s2 r\">차습층(실내측)</text><text x=\"126\" y=\"52\" class=\"s2\">격리재·우레탄폼</text><text x=\"202\" y=\"74\" class=\"s2 r\">단열 패드</text><text x=\"114\" y=\"136\" class=\"s2\">암면 50kg/m³↑</text><text x=\"250\" y=\"136\" class=\"s2\">슬래브</text></svg>",
      "pts": [
       "단열 Bar(Azon·폴리아미드) PA 0.3·PU 0.12 W/m·K",
       "스팬드럴 백패널+단열재, 유리–백패널 50mm↑",
       "차습층 실내측 연속, 격리재·우레탄폼, Fastener 단열 패드"
      ]
     }
    ]
   },
   {
    "h": "시공·관리 대책",
    "subs": [
     {
      "t": "이음부·취약부 보강",
      "pts": [
       "이질재 접합부·Bar 이음 Sealing, Gasket 모서리 접착",
       "Fire Stop·실외기실 경계 단열 보강, 틈새 금지",
       "층간 틈 T1.2 철판 + 암면 50kg/m³↑ + 방습 덮기"
      ]
     },
     {
      "t": "결로수 집수·Weep Hole",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"110\" y=\"6\" width=\"5\" height=\"70\" class=\"bx3\"/><rect x=\"126\" y=\"6\" width=\"5\" height=\"70\" class=\"bx3\"/><rect x=\"96\" y=\"76\" width=\"70\" height=\"22\" class=\"bx\"/><rect x=\"128\" y=\"78\" width=\"8\" height=\"18\" class=\"bx2\"/><path d=\"M134,62 V74 H160 V62\" class=\"rd\"/><circle cx=\"138\" cy=\"40\" r=\"2.5\" class=\"bf\"/><circle cx=\"138\" cy=\"52\" r=\"2.5\" class=\"bf\"/><path d=\"M150,74 V104 H96\" class=\"bl dash\"/><rect x=\"88\" y=\"98\" width=\"8\" height=\"10\" class=\"soil\"/><line x1=\"88\" y1=\"110\" x2=\"50\" y2=\"132\" class=\"ar\"/><text x=\"166\" y=\"62\" class=\"s2 r\">결로수 받이</text><text x=\"172\" y=\"90\" class=\"s2\">단열 Bar</text><text x=\"172\" y=\"112\" class=\"s2\">배수구멍 Ø5mm↑</text><text x=\"8\" y=\"146\" class=\"s2 bl\">Weep Hole·Baffle</text><text x=\"8\" y=\"20\" class=\"s2\">외부</text><text x=\"250\" y=\"20\" class=\"s2\">실내</text><rect x=\"110\" y=\"98\" width=\"26\" height=\"48\" class=\"bx3\"/></svg>",
      "pts": [
       "AL 바 물받이에 모아 자연 증발",
       "Transom Gutter → Mullion 또는 Weep Hole 배출",
       "배수구멍 Ø5mm↑ 2개↑, 역류 방지 Baffle"
      ]
     },
     {
      "t": "생활환경·부위별 매칭",
      "box": [
       {
        "h": "생활환경",
        "k": [
         "환기 Unit → 노점↓",
         "창가 방열기·컨벡터",
         "조리·가습 때 환기"
        ]
       },
       {
        "h": "부위별 매칭",
        "k": [
         "유리: Low-E·Warm-edge",
         "멀리언: 단열 Bar",
         "스팬드럴: 차습층·격리재",
         "슬래브 단부: 암면+방습"
        ]
       }
      ],
      "to": "반입검사(Weep Hole·Baffle) + 준공 전 열화상 점검"
     }
    ]
   }
  ],
  "end": "주상복합 커튼월 결로는 고습 실내와 AL 열교가 만나는 부위 문제이므로, 설계·재료로 단열 라인·차습층을 정하고 시공·관리로 이음부·결로수 배수·환기를 마무리하며, 전열해석–Mock-up–열화상 점검으로 품질을 확인"
 },
 {
  "no": 1814,
  "topic": "PC품질 합격형",
  "ss": 43,
  "q": "Precast Concrete 설치공사에서 부재의 운반, 반입과정 부터 설치완료 시까지 공사품질관리 유의사항에 대하여 설명하시오.(제작계획, 운반계획 조립 및 품질관리계획)",
  "src": "합격자 답안 구성 참고 (구성: 일반사항·시공 순서 → 제작계획 → 운반계획(적재·반입·보관) → 조립 및 품질관리계획(Leveling·요구성능·이력) → 결론)",
  "tip": "Ⅰ 시공 순서 → Ⅱ 제작 → Ⅲ 운반 → Ⅳ 조립 및 품질관리. 그림은 순서 입면·받침 O/X·Lead Time·기초 단면, 수치 14일·l/180·60°",
  "key": [
   "시공 순서 Anchoring→Topping",
   "Shop Drawing·BIM",
   "평치기·증기양생",
   "14일 강도·QR Tag",
   "받침목 상하 일치",
   "Lead Time·JIT 반입",
   "Leveling Shim·무수축",
   "Sleeve 하부 주입",
   "요구성능 → 검사 항목",
   "로트 이력·검측"
  ],
  "wwh": [
   "시공 순서대로 단계별 품질관리",
   "접합부가 품질 좌우·오차 누적",
   "계획 3묶음 + 단계별 검사·이력"
  ],
  "flow": [
   "Shop Dwg 승인",
   "증기양생·출하",
   "적재·운송",
   "Lead Time·반입",
   "Leveling·Sleeve",
   "검측·이력"
  ],
  "figT": "PC 골조 조립 순서와 단계별 관리",
  "svg": "<svg viewBox=\"0 0 480 280\"><rect x=\"0\" y=\"244\" width=\"480\" height=\"36\" class=\"soil\"/><rect x=\"60\" y=\"224\" width=\"360\" height=\"20\" class=\"conc\"/><rect x=\"110\" y=\"112\" width=\"22\" height=\"108\" class=\"conc\"/><rect x=\"330\" y=\"112\" width=\"22\" height=\"108\" class=\"conc\"/><line x1=\"104\" y1=\"222\" x2=\"138\" y2=\"222\" class=\"rd\"/><line x1=\"324\" y1=\"222\" x2=\"358\" y2=\"222\" class=\"rd\"/><path d=\"M116,224 L116,238 M126,224 L126,238 M336,224 L336,238 M346,224 L346,238\" class=\"ln2\"/><rect x=\"110\" y=\"96\" width=\"242\" height=\"16\" class=\"conc\"/><rect x=\"70\" y=\"88\" width=\"322\" height=\"8\" class=\"bx\"/><rect x=\"70\" y=\"74\" width=\"322\" height=\"14\" class=\"bx3\"/><path d=\"M352,140 L420,224 M412,224 L428,224\" class=\"ln\"/><line x1=\"240\" y1=\"8\" x2=\"240\" y2=\"30\" class=\"ln\"/><path d=\"M240,30 L214,44 M240,30 L266,44\" class=\"ln\"/><rect x=\"200\" y=\"44\" width=\"80\" height=\"6\" class=\"bx\"/><text x=\"8\" y=\"268\" class=\"s2 b\">① 먹매김·Anchor</text><text x=\"146\" y=\"212\" class=\"s2 r\">② Leveling·무수축 몰탈</text><text x=\"360\" y=\"132\" class=\"s2\">③ 기둥·버팀대</text><text x=\"146\" y=\"134\" class=\"s2\">④ 보 걸침 l/180</text><text x=\"396\" y=\"96\" class=\"s2\">⑤ Half PC</text><text x=\"300\" y=\"66\" class=\"s2\">⑥ Topping 일체</text><text x=\"8\" y=\"40\" class=\"s2 b\">시공 순서</text><text x=\"8\" y=\"58\" class=\"s2\">아래 → 위</text></svg>",
  "read": "①먹매김·Anchor → ②Leveling·무수축 → ③기둥·버팀대 → ④보 걸침 l/180 → ⑤Half PC → ⑥Topping 일체 (아래에서 위로)",
  "code": "그·굳·쌓·맞·채·적 / 14일·한 줄·l/180·60°",
  "ov": [
   "① PC 공사는 공장 부재를 시공 순서대로 운반·조립 → 접합부 성능이 전체 품질 좌우",
   "② 제작·운반·조립 및 품질관리계획을 시공 순서에 겹쳐 단계별 검사·기록"
  ],
  "tree": {
   "h": "지문 3묶음 × 합격 키워드",
   "cols": [
    {
     "h": "제작계획",
     "k": [
      "Shop Dwg·BIM",
      "평치기·증기양생",
      "14일·QR Tag"
     ]
    },
    {
     "h": "운반계획",
     "k": [
      "받침 상하 일치",
      "Lead Time·JIT",
      "반입검사·덮개"
     ]
    },
    {
     "h": "조립·품질관리",
     "k": [
      "Leveling·Sleeve",
      "요구성능 → 검사",
      "이력·검측"
     ]
    }
   ],
   "to": "시공 순서(Anchoring→Topping)마다 검사하고 기록"
  },
  "blocks": [
   {
    "h": "제작계획 (Shop Dwg·생산·출하)",
    "subs": [
     {
      "t": "공장 생산 (평치기·증기양생)",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"8\" y=\"8\" width=\"46\" height=\"32\" class=\"bx\"/><path d=\"M14,18 L48,18 M14,26 L48,26 M14,34 L36,34\" class=\"ln2\"/><text x=\"60\" y=\"28\" class=\"s2 b\">Shop Dwg</text><path d=\"M12,128 L12,62 L176,62 L176,128\" class=\"ln dash\"/><line x1=\"70\" y1=\"112\" x2=\"70\" y2=\"80\" class=\"ar\"/><line x1=\"110\" y1=\"112\" x2=\"110\" y2=\"80\" class=\"ar\"/><rect x=\"8\" y=\"128\" width=\"176\" height=\"8\" class=\"ln\"/><rect x=\"20\" y=\"114\" width=\"152\" height=\"14\" class=\"conc\"/><text x=\"60\" y=\"56\" class=\"s2 r\">증기양생</text><line x1=\"240\" y1=\"50\" x2=\"240\" y2=\"70\" class=\"ln\"/><path d=\"M240,70 L216,90 M240,70 L264,90\" class=\"ln\"/><rect x=\"206\" y=\"90\" width=\"68\" height=\"10\" class=\"conc\"/><rect x=\"254\" y=\"104\" width=\"24\" height=\"14\" class=\"rd\"/><text x=\"196\" y=\"136\" class=\"s2\">탈형·출하 14일</text></svg>",
      "pts": [
       "Shop Drawing·BIM: 철근·인서트·슬리브 간섭 검토",
       "평치기 타설 → 증기양생: 온도 상승·강하율 관리",
       "탈형·출하 = 단계별 소요강도, 14일 강도"
      ]
     },
     {
      "t": "출하 (QR Tag)",
      "box": [
       {
        "h": "출하검사",
        "k": [
         "육안: 해로운 균열 없음",
         "fck 21MPa 이상"
        ]
       },
       {
        "h": "표시",
        "k": [
         "생산번호·제작날짜",
         "설치 위치·QR"
        ]
       }
      ],
      "to": "출하 기록 = 이력 추적의 시작"
     }
    ]
   },
   {
    "h": "운반계획 (적재·반입·보관)",
    "subs": [
     {
      "t": "적재 (받침 O/X)",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"6\" y1=\"130\" x2=\"294\" y2=\"130\" class=\"ln\"/><rect x=\"14\" y=\"112\" width=\"112\" height=\"10\" class=\"conc\"/><rect x=\"14\" y=\"96\" width=\"112\" height=\"10\" class=\"conc\"/><rect x=\"14\" y=\"80\" width=\"112\" height=\"10\" class=\"conc\"/><path d=\"M26,122 h8 v8 h-8 Z M104,122 h8 v8 h-8 Z M26,106 h8 v6 h-8 Z M104,106 h8 v6 h-8 Z M26,90 h8 v6 h-8 Z M104,90 h8 v6 h-8 Z\" class=\"ln\"/><path d=\"M30,70 L30,134 M108,70 L108,134\" class=\"ld\"/><rect x=\"170\" y=\"112\" width=\"112\" height=\"10\" class=\"conc\"/><rect x=\"170\" y=\"96\" width=\"112\" height=\"10\" class=\"conc\"/><path d=\"M182,122 h8 v8 h-8 Z M262,122 h8 v8 h-8 Z M212,106 h8 v6 h-8 Z M232,106 h8 v6 h-8 Z\" class=\"ln\"/><path d=\"M224,122 L228,116 M228,116 L223,113 M223,113 L227,108\" class=\"rd\"/><text x=\"14\" y=\"24\" class=\"s2 b\">상하 일치 O</text><text x=\"14\" y=\"44\" class=\"s2 g\">설치 방향 그대로</text><text x=\"170\" y=\"24\" class=\"s2 r\">어긋남 X</text><text x=\"170\" y=\"44\" class=\"s2 r\">→ 휨 균열</text></svg>",
      "pts": [
       "2단 이상: 받침목 상하 일치",
       "설치 방향 그대로 적재(슬래브 눕혀·벽판 세워)",
       "결속·편하중 금지, 진동·충격 방지"
      ]
     },
     {
      "t": "Lead Time·JIT 반입",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"14\" y1=\"70\" x2=\"286\" y2=\"70\" class=\"ln\"/><path d=\"M11,67 h6 v6 h-6 Z M81,67 h6 v6 h-6 Z M151,67 h6 v6 h-6 Z M279,67 h6 v6 h-6 Z\" class=\"ln\"/><rect x=\"213\" y=\"63\" width=\"14\" height=\"14\" class=\"rd\"/><text x=\"14\" y=\"56\" text-anchor=\"middle\" class=\"s2\">승인</text><text x=\"84\" y=\"56\" text-anchor=\"middle\" class=\"s2\">제작</text><text x=\"154\" y=\"56\" text-anchor=\"middle\" class=\"s2\">운반</text><text x=\"220\" y=\"56\" text-anchor=\"middle\" class=\"s2 r\">반입</text><text x=\"282\" y=\"56\" text-anchor=\"middle\" class=\"s2\">설치</text><path d=\"M14,88 L220,88 M14,84 L14,92 M220,84 L220,92\" class=\"ld\"/><text x=\"80\" y=\"106\" class=\"s2 b\">Lead Time</text><line x1=\"228\" y1=\"88\" x2=\"280\" y2=\"88\" class=\"ar\"/><text x=\"238\" y=\"106\" class=\"s2 k3\">JIT</text><line x1=\"212\" y1=\"24\" x2=\"100\" y2=\"24\" class=\"ar\"/><text x=\"108\" y=\"18\" class=\"s2 r\">불합격 반송</text><text x=\"14\" y=\"136\" class=\"s2\">조립일에서 거꾸로 승인 시점</text></svg>",
      "pts": [
       "Lead Time = 승인~반입, 조립일에서 거꾸로",
       "JIT: 조립 순서대로 필요한 만큼만",
       "Check List 반입검사 → 불합격 반송"
      ]
     },
     {
      "t": "야적·보관",
      "box": [
       {
        "h": "야적",
        "k": [
         "작업반경 안·평탄·배수",
         "받침 = 운반 때와 같게"
        ]
       },
       {
        "h": "보관",
        "k": [
         "덮개: 철물 녹 방지",
         "이상응력·소성변형 방지"
        ]
       }
      ],
      "to": "재취급 줄이면 손상도 준다"
     }
    ]
   },
   {
    "h": "조립 및 품질관리계획 (Leveling·요구성능·이력)",
    "subs": [
     {
      "t": "기초-기둥 접합 (Leveling·Sleeve)",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"30\" y=\"110\" width=\"240\" height=\"40\" class=\"conc\"/><rect x=\"110\" y=\"10\" width=\"56\" height=\"94\" class=\"conc\"/><rect x=\"104\" y=\"104\" width=\"68\" height=\"6\" class=\"rd\"/><path d=\"M116,60 h10 v44 h-10 Z M150,60 h10 v44 h-10 Z\" class=\"ln\"/><path d=\"M121,66 L121,140 M155,66 L155,140\" class=\"ln2\"/><line x1=\"70\" y1=\"98\" x2=\"114\" y2=\"98\" class=\"ar\"/><line x1=\"116\" y1=\"66\" x2=\"76\" y2=\"66\" class=\"ar\"/><path d=\"M166,30 L250,110 M242,110 L258,110\" class=\"ln\"/><text x=\"8\" y=\"94\" class=\"s2 k3\">하부 주입</text><text x=\"8\" y=\"62\" class=\"s2 k3\">상부 배출</text><text x=\"176\" y=\"128\" class=\"s2 r\">무수축 몰탈</text><text x=\"214\" y=\"56\" class=\"s2\">버팀대</text><text x=\"36\" y=\"136\" class=\"s2\">Leveling Shim</text></svg>",
      "pts": [
       "먹매김·Anchor → Leveling Shim·무수축 몰탈",
       "Sleeve 하부 주입 → 상부 배출 = 충전 완료",
       "버팀대·받침대는 영구 접합까지, 줄걸이 60°"
      ]
     },
     {
      "t": "접합부 요구성능 → 검사",
      "box": [
       {
        "h": "요구성능",
        "k": [
         "응력전달·일체성",
         "수밀·기밀·Tolerance"
        ]
       },
       {
        "h": "검사",
        "k": [
         "충전 기록·줄눈 육안",
         "높이·위치 실측"
        ]
       }
      ],
      "to": "요구성능을 그대로 검사 항목으로"
     },
     {
      "t": "단계별 검사·이력",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"8\" y=\"52\" width=\"52\" height=\"28\" class=\"conc\"/><rect x=\"42\" y=\"38\" width=\"18\" height=\"14\" class=\"rd\"/><line x1=\"64\" y1=\"66\" x2=\"84\" y2=\"66\" class=\"ar\"/><rect x=\"88\" y=\"54\" width=\"50\" height=\"20\" class=\"bx\"/><rect x=\"138\" y=\"60\" width=\"14\" height=\"14\" class=\"bx\"/><line x1=\"156\" y1=\"66\" x2=\"176\" y2=\"66\" class=\"ar\"/><path d=\"M186,96 L186,40 M226,96 L226,40 M266,96 L266,40 M182,40 L270,40 M182,68 L270,68 M180,96 L272,96\" class=\"ln\"/><rect x=\"228\" y=\"65\" width=\"36\" height=\"6\" class=\"rd\"/><rect x=\"80\" y=\"112\" width=\"140\" height=\"28\" class=\"bx2\"/><text x=\"150\" y=\"131\" text-anchor=\"middle\" class=\"s2 b\">로트 이력 기록</text><text x=\"10\" y=\"30\" class=\"s2\">공장 QR</text><text x=\"94\" y=\"46\" class=\"s2\">반입검사</text><text x=\"196\" y=\"30\" class=\"s2 r\">설치 위치</text></svg>",
      "pts": [
       "출하·반입·접합·완료 단계별 검사",
       "생산번호·로트 기록 ↔ 설치 위치(QR·BIM)",
       "위치·높이·수직도, 걸침 l/180·보 75mm"
      ]
     }
    ]
   }
  ],
  "end": "PC 품질은 운반·반입·조립 단계에서 더 자주 무너지므로 시공 순서마다 검사하고, Lead Time·JIT와 요구성능 기반 검사·QR 이력으로 끝까지 추적"
 },
 {
  "no": 1815,
  "topic": "PC종류 합격형",
  "ss": 43,
  "q": "PC공법의 종류를 나열하고, PC부재의 운반 및 반입관리, 부재조립과 접합관리 방안을 설명하시오.",
  "src": "합격자 답안 구성 참고 (구성: 개요 → 공법 종류 → 접합부 요구성능 → 시공 전 운반·반입관리 → 시공 중 조립·접합관리 → 결론)",
  "tip": "종류 → 요구성능 → 운반 → 반입 → 조립 → 접합. 종류는 그림+표, 요구성능 6칸, 경로 3가지·Check List·수직도 2방향·l/180",
  "key": [
   "골조식·판식·상자식·복합식",
   "All PC·Half PC·VH",
   "응력전달·수밀·Tolerance",
   "경로: 높이·회전·교량",
   "설치 방향·받침 상하 일치",
   "Check List 반입검사",
   "균열 0.3mm 사용 불가",
   "Leveling·수직도 2방향",
   "걸침 l/180·Topping",
   "Back-up·코킹"
  ],
  "wwh": [
   "PC 종류와 운반·반입·조립·접합 관리",
   "종류마다 부재·접합 달라 손상·오차",
   "요구성능 기준 시공 전·중 관리"
  ],
  "flow": [
   "공법·접합 시스템 선정",
   "경로 조사·적재",
   "Check List 반입",
   "Leveling·버팀대",
   "Topping·건식 접합",
   "코킹·검측"
  ],
  "figT": "PC 접합부 요구성능 6가지",
  "svg": "<svg viewBox=\"0 0 480 280\"><rect x=\"20\" y=\"30\" width=\"104\" height=\"30\" class=\"bx\"/><text x=\"72\" y=\"50\" text-anchor=\"middle\" class=\"s2 b\">① 응력전달</text><rect x=\"20\" y=\"120\" width=\"104\" height=\"30\" class=\"bx\"/><text x=\"72\" y=\"140\" text-anchor=\"middle\" class=\"s2 b\">② 일체성</text><rect x=\"20\" y=\"210\" width=\"104\" height=\"30\" class=\"bx\"/><text x=\"72\" y=\"230\" text-anchor=\"middle\" class=\"s2 b\">③ 수밀·기밀</text><rect x=\"356\" y=\"30\" width=\"104\" height=\"30\" class=\"bx\"/><text x=\"408\" y=\"50\" text-anchor=\"middle\" class=\"s2 b\">④ 차음·내화</text><rect x=\"356\" y=\"120\" width=\"104\" height=\"30\" class=\"bx\"/><text x=\"408\" y=\"140\" text-anchor=\"middle\" class=\"s2 b\">⑤ 시공성</text><rect x=\"356\" y=\"210\" width=\"104\" height=\"30\" class=\"bx\"/><text x=\"408\" y=\"230\" text-anchor=\"middle\" class=\"s2 b\">⑥ Tolerance</text><path d=\"M124,45 L184,110 M124,135 L184,140 M124,225 L184,170 M356,45 L296,110 M356,135 L296,140 M356,225 L296,170\" class=\"ln2\"/><rect x=\"184\" y=\"100\" width=\"50\" height=\"80\" class=\"conc\"/><rect x=\"246\" y=\"100\" width=\"50\" height=\"80\" class=\"conc\"/><rect x=\"234\" y=\"100\" width=\"12\" height=\"80\" class=\"bx3\"/><line x1=\"232\" y1=\"100\" x2=\"248\" y2=\"100\" class=\"rd\"/><circle cx=\"240\" cy=\"112\" r=\"4\" class=\"ln\"/><text x=\"240\" y=\"80\" text-anchor=\"middle\" class=\"s2 b\">접합부 요구성능</text><text x=\"240\" y=\"246\" text-anchor=\"middle\" class=\"s2\">구조 ①② · 내구 ③④ · 시공 ⑤⑥</text><text x=\"240\" y=\"272\" text-anchor=\"middle\" class=\"s2 r\">→ 접합 시스템 선정 기준 = 검사 항목</text></svg>",
  "read": "①응력전달·②일체성(구조) → ③수밀·기밀·④차음·내화(내구) → ⑤시공성·⑥Tolerance(시공) = 접합 시스템 선정 기준이자 검사 항목",
  "code": "골·판·상·복 / 올·하프 / 힘·물·오차 / 길·검·맞·잡·잇·막",
  "ov": [
   "① PC공법은 공장 부재를 현장에서 조립·접합하는 OSC 공법 → 종류마다 부재·접합 방식이 다름",
   "② 접합부 요구성능을 기준으로 시공 전(운반·반입)·시공 중(조립·접합) 관리"
  ],
  "tree": {
   "h": "지문 3항목 × 합격 흐름",
   "cols": [
    {
     "h": "종류·요구성능",
     "k": [
      "골조·판·상자·복합",
      "All·Half PC·VH",
      "응력전달·Tolerance"
     ]
    },
    {
     "h": "시공 전: 운반·반입",
     "k": [
      "경로: 높이·회전·교량",
      "설치 방향·받침 일치",
      "Check List·0.3mm"
     ]
    },
    {
     "h": "시공 중: 조립·접합",
     "k": [
      "먹매김·Leveling",
      "수직도 2방향·버팀대",
      "l/180·Topping·코킹"
     ]
    }
   ],
   "to": "요구성능 = 시공 전 설계 기준 + 시공 후 검사 항목"
  },
  "blocks": [
   {
    "h": "종류와 접합부 요구성능",
    "subs": [
     {
      "t": "All PC·Half PC(VH) 비교",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"6\" y1=\"136\" x2=\"294\" y2=\"136\" class=\"ln\"/><rect x=\"16\" y=\"60\" width=\"10\" height=\"76\" class=\"conc\"/><rect x=\"104\" y=\"60\" width=\"10\" height=\"76\" class=\"conc\"/><rect x=\"16\" y=\"50\" width=\"98\" height=\"10\" class=\"conc\"/><rect x=\"10\" y=\"42\" width=\"110\" height=\"8\" class=\"conc\"/><rect x=\"170\" y=\"60\" width=\"12\" height=\"76\" class=\"ln2\"/><rect x=\"266\" y=\"60\" width=\"12\" height=\"76\" class=\"ln2\"/><rect x=\"164\" y=\"52\" width=\"120\" height=\"8\" class=\"conc\"/><rect x=\"164\" y=\"40\" width=\"120\" height=\"12\" class=\"bx3\"/><text x=\"20\" y=\"24\" class=\"s2 b\">All PC</text><text x=\"44\" y=\"112\" class=\"s2\">전체</text><text x=\"170\" y=\"18\" class=\"s2 b\">Half PC (VH)</text><text x=\"186\" y=\"100\" class=\"s2 k3\">수직 현장타설</text><text x=\"186\" y=\"36\" class=\"s2 g\">Topping</text></svg>",
      "pts": [
       "All PC: 기둥·보·바닥 모두 공장 생산",
       "Half PC: 현장타설 + PC 패널 혼용",
       "VH 공법: 수직부재 현장타설 → Half PC 바닥판·Topping"
      ]
     },
     {
      "t": "구조형식·시공방식",
      "box": [
       {
        "h": "구조형식",
        "k": [
         "골조식(RPC)·판식",
         "상자식·복합식"
        ]
       },
       {
        "h": "시공·부재",
        "k": [
         "적층식·VH 공법",
         "Hollow Core·Double-T"
        ]
       }
      ],
      "to": "종류 = 부재 모양·무게·접합 방식 결정"
     }
    ]
   },
   {
    "h": "시공 전: 운반 및 반입관리",
    "subs": [
     {
      "t": "운반 경로 사전조사",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"8\" y=\"14\" width=\"50\" height=\"30\" class=\"bx\"/><text x=\"33\" y=\"34\" text-anchor=\"middle\" class=\"s2 b\">공장</text><path d=\"M58,24 L190,24 Q226,24 226,60 L226,118 M58,38 L186,38 Q212,38 212,64 L212,118\" class=\"ln\"/><path d=\"M112,14 L112,48 M118,14 L118,48\" class=\"rd\"/><text x=\"84\" y=\"64\" class=\"s2 r\">① 높이 제한</text><path d=\"M196,16 Q240,16 240,60\" class=\"ld\"/><text x=\"232\" y=\"36\" class=\"s2\">② 회전</text><path d=\"M206,80 L206,100 M232,80 L232,100\" class=\"ln\"/><text x=\"238\" y=\"94\" class=\"s2\">③ 교량</text><rect x=\"150\" y=\"118\" width=\"140\" height=\"28\" class=\"ln2 dash\"/><text x=\"160\" y=\"138\" class=\"s2 k3\">현장 Gate·하역</text></svg>",
      "pts": [
       "육교 높이 제한·회전반경·교량 하중 확인",
       "출하검사 통과분만, 결속·편하중 금지",
       "반입 시간: 교통 혼잡 피해 Gate 대기"
      ]
     },
     {
      "t": "반입검사 Check List",
      "fig": "<svg viewBox=\"0 0 300 150\"><polygon points=\"30,30 230,30 248,44 248,120 30,120\" class=\"bx\"/><path d=\"M230,30 L248,30 L248,44\" class=\"ld\"/><path d=\"M30,18 L220,18 M30,14 L30,22 M220,14 L220,22 M262,30 L262,120 M258,30 L266,30 M258,120 L266,120\" class=\"ln2\"/><path d=\"M30,30 L248,120 M30,120 L230,30\" class=\"ld\"/><rect x=\"46\" y=\"44\" width=\"10\" height=\"10\" class=\"ln\"/><path d=\"M110,120 L116,108 L110,98 L118,86\" class=\"rd\"/><rect x=\"30\" y=\"128\" width=\"40\" height=\"16\" class=\"ln\"/><text x=\"120\" y=\"14\" class=\"s2\">길이</text><text x=\"268\" y=\"80\" class=\"s2\">폭</text><text x=\"124\" y=\"140\" class=\"s2 r\">0.3mm 초과·관통 = 사용 불가</text><text x=\"36\" y=\"141\" class=\"s2\">No.</text></svg>",
      "pts": [
       "매장마다 길이·폭·대각선·매입철물 위치",
       "균열 0.3mm 초과·관통 = 사용 불가",
       "균열 0.15mm 이상 = 에폭시 주입 보수"
      ]
     },
     {
      "t": "적재·보관",
      "box": [
       {
        "h": "적재",
        "k": [
         "벽판 A-Frame 세워",
         "슬래브 눕혀·받침 일치"
        ]
       },
       {
        "h": "보관",
        "k": [
         "Rack·덮개·녹 방지",
         "작업반경 안 야적"
        ]
       }
      ],
      "to": "설치 방향 그대로 싣고 보관"
     }
    ]
   },
   {
    "h": "시공 중: 부재조립과 접합관리",
    "subs": [
     {
      "t": "조립 정밀도 (Level·수직도)",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"8\" y=\"130\" width=\"284\" height=\"14\" class=\"conc\"/><rect x=\"130\" y=\"20\" width=\"26\" height=\"108\" class=\"conc\"/><rect x=\"136\" y=\"126\" width=\"14\" height=\"4\" class=\"rd\"/><path d=\"M40,128 L48,96 L56,128 M42,96 h12 v-6 h-12 Z\" class=\"ln\"/><path d=\"M54,92 L126,92\" class=\"ld\"/><path d=\"M164,22 L164,128\" class=\"ld\"/><path d=\"M156,50 L240,130 M232,130 L248,130\" class=\"ln\"/><text x=\"20\" y=\"82\" class=\"s2 b\">Level</text><text x=\"170\" y=\"40\" class=\"s2 k3\">수직도 2방향</text><text x=\"214\" y=\"84\" class=\"s2\">버팀대</text><text x=\"82\" y=\"124\" class=\"s2 r\">Shim</text></svg>",
      "pts": [
       "먹매김·Anchoring → Leveling Shim·무수축 몰탈",
       "Level 높이, 수직도 2방향, 책임기술자 승인",
       "Push-pull 버팀대, 기둥 → 보 → 슬래브"
      ]
     },
     {
      "t": "보+Half Slab 접합",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"116\" y=\"74\" width=\"70\" height=\"66\" class=\"conc\"/><rect x=\"8\" y=\"66\" width=\"140\" height=\"8\" class=\"bx\"/><rect x=\"156\" y=\"66\" width=\"62\" height=\"8\" class=\"bx\"/><rect x=\"222\" y=\"66\" width=\"70\" height=\"8\" class=\"bx\"/><rect x=\"8\" y=\"48\" width=\"284\" height=\"18\" class=\"bx3\"/><path d=\"M146,74 L146,54 L156,54 L156,74\" class=\"ln\"/><line x1=\"16\" y1=\"56\" x2=\"284\" y2=\"56\" class=\"ln2\"/><line x1=\"216\" y1=\"74\" x2=\"224\" y2=\"74\" class=\"rd\"/><circle cx=\"220\" cy=\"78\" r=\"3\" class=\"ln\"/><path d=\"M116,84 L148,84 M116,80 L116,88 M148,80 L148,88\" class=\"ln2\"/><text x=\"8\" y=\"40\" class=\"s2 g\">Topping 일체</text><text x=\"8\" y=\"100\" class=\"s2 r\">l/180·75mm</text><text x=\"196\" y=\"120\" class=\"s2 b\">PC 보</text><text x=\"226\" y=\"96\" class=\"s2\">Back-up·코킹</text></svg>",
      "pts": [
       "걸침 l/180·보 75mm·슬래브 50mm 이상",
       "돌출 철근 + 연결 보강근 + Topping 일체",
       "Half Slab 끝선 Back-up·코킹"
      ]
     },
     {
      "t": "습식 충전·건식 용접 관리",
      "box": [
       {
        "h": "습식",
        "k": [
         "접합면 청소·충전",
         "Sleeve 하부 주입"
        ]
       },
       {
        "h": "건식",
        "k": [
         "용접·볼트: 자격자",
         "검사·방청"
        ]
       }
      ],
      "to": "마찰력만의 접합 금지"
     }
    ]
   }
  ],
  "end": "PC공법은 종류에 따라 운반·조립·접합 방법이 함께 정해지므로, 요구성능을 시공 전 기준·시공 후 검사 항목으로 쓰고 Check List·접합 기록을 생산번호에 묶어 관리"
 },
 {
  "no": 1816,
  "topic": "하프PC 하자",
  "ss": 0,
  "q": "공동주택 지하주차장 Half-PC(Precast Concrete)슬래브공법의 하자발생원인과 방지대책에 대하여 설명하시오.",
  "src": "합격자 답안 구성 참고 (구성: 개요·지하주차장 조건 → 하자 부위 단면 → 원인 3갈래 설계·제작·시공 → 대책 설계·제작 / 반입·거치 / 접합·양생 → 결론)",
  "tip": "개요·조건 → 하자 부위 → 원인 3갈래(설계·제작·시공) → 대책 3단계(설계·제작 / 반입·거치 / 접합·양생)",
  "key": [
   "받침부·이음부·접합면",
   "설계·제작·시공 3갈래",
   "ℓ/180·50mm↑",
   "판 사이 5mm↓·연결 보강근",
   "약 6mm 거칠기",
   "Jack Support 보 중앙",
   "펌프카 H형강",
   "분산 타설·습윤 5일",
   "HP 3번"
  ],
  "wwh": [
   "지하주차장 Half-PC 바닥 하자",
   "토사·우수 → 균열이 곧 누수",
   "3갈래 원인 → 단계별 대책·HP"
  ],
  "flow": [
   "반입검사",
   "보·Slab 거치",
   "Jack Support",
   "접합부 처리",
   "Topping 타설·양생",
   "해체·균열 조사"
  ],
  "figT": "하자 원인 3갈래 → 단계별 대책",
  "svg": "<svg viewBox=\"0 0 480 280\"><rect x=\"14\" y=\"120\" width=\"96\" height=\"40\" class=\"bx2\"/><text x=\"62\" y=\"146\" text-anchor=\"middle\" class=\"b\">하자 원인</text><path d=\"M110,140 H130 M130,50 V230 M130,50 H150 M130,140 H150 M130,230 H150\" class=\"ln\"/><rect x=\"150\" y=\"36\" width=\"60\" height=\"28\" class=\"bx3\"/><text x=\"180\" y=\"55\" text-anchor=\"middle\" class=\"b\">설계</text><rect x=\"150\" y=\"126\" width=\"60\" height=\"28\" class=\"bx3\"/><text x=\"180\" y=\"145\" text-anchor=\"middle\" class=\"b\">제작</text><rect x=\"150\" y=\"216\" width=\"60\" height=\"28\" class=\"bx3\"/><text x=\"180\" y=\"235\" text-anchor=\"middle\" class=\"b\">시공</text><line x1=\"210\" y1=\"50\" x2=\"262\" y2=\"50\" class=\"ar\"/><line x1=\"210\" y1=\"140\" x2=\"262\" y2=\"140\" class=\"ar\"/><line x1=\"210\" y1=\"230\" x2=\"262\" y2=\"230\" class=\"ar\"/><rect x=\"266\" y=\"28\" width=\"204\" height=\"44\" class=\"bx\"/><text x=\"276\" y=\"46\" class=\"s2\">① 지지길이·합성 전 하중</text><text x=\"276\" y=\"64\" class=\"s2 r\">→ ℓ/180·50mm↑·Jack Support</text><rect x=\"266\" y=\"118\" width=\"204\" height=\"44\" class=\"bx\"/><text x=\"276\" y=\"136\" class=\"s2\">② 거칠기·치수 오차</text><text x=\"276\" y=\"154\" class=\"s2 r\">→ 약 6mm 거칠기·반입검사</text><rect x=\"266\" y=\"208\" width=\"204\" height=\"44\" class=\"bx\"/><text x=\"276\" y=\"226\" class=\"s2\">③ Level·집중 타설·양생</text><text x=\"276\" y=\"244\" class=\"s2 r\">→ HP·분산 타설·습윤 5일</text><text x=\"240\" y=\"272\" text-anchor=\"middle\" class=\"s2\">하자 3곳: 받침부·이음부·접합면 → 균열이 곧 누수</text></svg>",
  "read": "①설계(지지길이·합성 전 하중) ②제작(거칠기·치수) ③시공(Level·타설·양생) → 같은 단계 대책",
  "code": "설·제·시 → 걸침 180·판 틈 5·보 중앙 1본",
  "ov": [
   "① Half-PC는 공장 Half PC판 위에 Topping을 쳐 일체화하는 복합공법, 지하주차장은 토사·우수로 균열이 곧 누수",
   "② 하자는 설계·제작·시공 한 단계만 부실해도 생김 → 단계별 대책과 Hold Point"
  ],
  "tree": {
   "h": "하자발생 부위",
   "cols": [
    {
     "h": "균열·누수",
     "k": [
      "보 위 Topping 균열",
      "이음부 누수·백화",
      "관통 → 철근 부식"
     ]
    },
    {
     "h": "접합",
     "k": [
      "걸침부 모서리 파손",
      "기둥–보 충전 불량",
      "접합면 박리"
     ]
    },
    {
     "h": "변형",
     "k": [
      "경간 중앙 처짐",
      "Level·수직도 불량",
      "판 사이 단차"
     ]
    }
   ],
   "to": "하자 3곳(받침부·이음부·접합면)이 원인·대책의 기준선"
  },
  "blocks": [
   {
    "h": "하자발생원인 (3갈래)",
    "subs": [
     {
      "t": "설계",
      "pts": [
       "지지길이 부족·편심 걸침 → 단부 파손",
       "합성 전 하중·동바리 계획 누락 → 처짐",
       "판 분할·슬리브 누락 → 현장 천공"
      ]
     },
     {
      "t": "제작",
      "pts": [
       "판 윗면 거칠기 부족·레이턴스 → 박리",
       "치수·평탄도·Camber 오차 → 단차",
       "강도 전 탈형 → 미세 균열"
      ]
     },
     {
      "t": "시공",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"8\" y1=\"140\" x2=\"292\" y2=\"140\" class=\"ln\"/><rect x=\"20\" y=\"70\" width=\"30\" height=\"70\" class=\"conc\"/><rect x=\"250\" y=\"70\" width=\"30\" height=\"70\" class=\"conc\"/><rect x=\"14\" y=\"58\" width=\"272\" height=\"12\" class=\"conc\"/><rect x=\"14\" y=\"46\" width=\"272\" height=\"12\" class=\"bx\"/><path d=\"M60,70 Q150,96 240,70\" class=\"rd\"/><line x1=\"150\" y1=\"84\" x2=\"150\" y2=\"140\" class=\"ln2 dash\"/><path d=\"M142,104 L158,120 M158,104 L142,120\" class=\"rd\"/><rect x=\"60\" y=\"24\" width=\"40\" height=\"14\" class=\"bx2\"/><rect x=\"60\" y=\"10\" width=\"40\" height=\"14\" class=\"bx2\"/><line x1=\"80\" y1=\"38\" x2=\"80\" y2=\"44\" class=\"ar\"/><path d=\"M250,66 L280,62\" class=\"rd\"/><text x=\"106\" y=\"22\" class=\"s2 r\">① 집중 타설·적치</text><text x=\"166\" y=\"112\" class=\"s2 r\">② 동바리 누락</text><text x=\"292\" y=\"34\" text-anchor=\"end\" class=\"s2 r\">③ Level 불량</text></svg>",
      "pts": [
       "반입 불량 판·Level·Shim 불량",
       "Jack Support 누락·조기 해체, 집중 타설·양생 부족"
      ]
     }
    ]
   },
   {
    "h": "방지대책 ① 설계·제작",
    "subs": [
     {
      "t": "Slab+Slab 접합 상세 (기술지침)",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"110\" y=\"92\" width=\"80\" height=\"40\" class=\"conc\"/><rect x=\"14\" y=\"78\" width=\"132\" height=\"14\" class=\"conc\"/><rect x=\"154\" y=\"78\" width=\"132\" height=\"14\" class=\"conc\"/><rect x=\"14\" y=\"44\" width=\"272\" height=\"34\" class=\"bx\"/><path d=\"M24,90 L36,56 L48,90 L60,56 L72,90 M36,56 H60\" class=\"ln2\"/><line x1=\"100\" y1=\"60\" x2=\"200\" y2=\"60\" class=\"rd\"/><path d=\"M220,78 l6,-4 l6,4 l6,-4 l6,4 l6,-4 l6,4\" class=\"ln\"/><line x1=\"110\" y1=\"140\" x2=\"146\" y2=\"140\" class=\"ln2\"/><text x=\"110\" y=\"30\" class=\"s2 r\">② 현장연결 보강근</text><text x=\"14\" y=\"112\" class=\"s2 r\">① 판 사이 5mm↓</text><text x=\"196\" y=\"112\" class=\"s2 r\">③ 약 6mm 거칠기</text><text x=\"14\" y=\"30\" class=\"s2\">Truss근</text><text x=\"150\" y=\"146\">걸침</text></svg>",
      "pts": [
       "판 사이 5mm 이하 + 현장연결 보강근(길이·간격은 구조계산서)",
       "Truss근 4배·600mm 이하, 청결·약 6mm 거칠기"
      ]
     },
     {
      "t": "구조검토·제작 관리",
      "box": [
       {
        "h": "설계",
        "k": [
         "지지길이 ℓ/180·50mm↑",
         "합성 전 시공하중 검토",
         "BIM 판 분할·슬리브 매립"
        ]
       },
       {
        "h": "제작",
        "k": [
         "공작도면 승인",
         "치수·Camber 검측",
         "탈형강도 확인"
        ]
       }
      ],
      "to": "제작도 승인 = 첫 Hold Point"
     }
    ]
   },
   {
    "h": "방지대책 ② 반입·거치 · ③ 접합·양생",
    "subs": [
     {
      "t": "Jack Support 배치 (기술지침)",
      "fig": "<svg viewBox=\"0 0 300 150\"><path d=\"M30,20 V120 M150,20 V120 M270,20 V120 M20,30 H280 M20,110 H280\" class=\"ln\"/><rect x=\"25\" y=\"25\" width=\"10\" height=\"10\" class=\"conc\"/><rect x=\"145\" y=\"25\" width=\"10\" height=\"10\" class=\"conc\"/><rect x=\"265\" y=\"25\" width=\"10\" height=\"10\" class=\"conc\"/><rect x=\"25\" y=\"105\" width=\"10\" height=\"10\" class=\"conc\"/><rect x=\"145\" y=\"105\" width=\"10\" height=\"10\" class=\"conc\"/><rect x=\"265\" y=\"105\" width=\"10\" height=\"10\" class=\"conc\"/><circle cx=\"90\" cy=\"30\" r=\"5\" class=\"rf\"/><circle cx=\"90\" cy=\"110\" r=\"5\" class=\"rf\"/><circle cx=\"30\" cy=\"70\" r=\"5\" class=\"rf\"/><circle cx=\"150\" cy=\"70\" r=\"5\" class=\"rf\"/><line x1=\"150\" y1=\"56\" x2=\"270\" y2=\"56\" class=\"rd\"/><line x1=\"150\" y1=\"84\" x2=\"270\" y2=\"84\" class=\"rd\"/><rect x=\"186\" y=\"62\" width=\"48\" height=\"16\" class=\"bx2\"/><text x=\"90\" y=\"76\" text-anchor=\"middle\" class=\"s2\">자재 야적</text><text x=\"196\" y=\"50\">H형강</text><text x=\"210\" y=\"75\" text-anchor=\"middle\">펌프카</text><circle cx=\"12\" cy=\"140\" r=\"5\" class=\"rf\"/><text x=\"22\" y=\"145\">Jack Support 보 중앙·하부 2~3개 층</text></svg>",
      "pts": [
       "설계하중 < 자중+시공하중 → 보강, 보 중앙 최소 1본·하부 2~3개 층",
       "펌프카: H형강을 보 사이에 → Outrigger 하중 분산"
      ]
     },
     {
      "t": "접합·Topping 관리",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"14\" y=\"58\" width=\"272\" height=\"30\" class=\"bx\"/><rect x=\"14\" y=\"88\" width=\"132\" height=\"12\" class=\"conc\"/><rect x=\"154\" y=\"88\" width=\"132\" height=\"12\" class=\"conc\"/><rect x=\"110\" y=\"100\" width=\"80\" height=\"42\" class=\"conc\"/><circle cx=\"150\" cy=\"94\" r=\"4\" class=\"rf\"/><path d=\"M144,58 L150,68 L156,58\" class=\"rd\"/><line x1=\"14\" y1=\"52\" x2=\"286\" y2=\"52\" class=\"ln2 dash\"/><line x1=\"40\" y1=\"16\" x2=\"40\" y2=\"46\" class=\"bl\"/><line x1=\"56\" y1=\"16\" x2=\"56\" y2=\"46\" class=\"bl\"/><line x1=\"230\" y1=\"14\" x2=\"230\" y2=\"46\" class=\"ar\"/><line x1=\"254\" y1=\"14\" x2=\"254\" y2=\"46\" class=\"ar\"/><line x1=\"278\" y1=\"14\" x2=\"278\" y2=\"46\" class=\"ar\"/><text x=\"64\" y=\"30\" class=\"s2 bl\">청소·살수</text><text x=\"222\" y=\"30\" text-anchor=\"end\" class=\"s2\">분산 타설</text><text x=\"196\" y=\"120\">Back-up·코킹</text><text x=\"166\" y=\"74\" class=\"s2 r\">Saw Cut</text><text x=\"14\" y=\"120\" class=\"s2\">습윤 양생 5일</text></svg>",
      "pts": [
       "Back-up·코킹, 접합면 청소·살수, 분산 타설·가수 금지",
       "습윤 양생 5일(15℃↑), Saw Cut 수축이음"
      ]
     },
     {
      "t": "Hold Point 3번",
      "box": [
       {
        "h": "거치 후",
        "k": [
         "Level·걸침·판 틈",
         "사진 기록"
        ]
       },
       {
        "h": "타설 전·해체 후",
        "k": [
         "청소·보강근·동바리",
         "균열 0.2mm↑ 주입"
        ]
       }
      ],
      "to": "합성 전 단계에서 하자를 거름"
     }
    ]
   }
  ],
  "end": "Half-PC 하자는 받침부·이음부·접합면에 모이므로, 설계·제작·시공 3갈래 원인을 같은 단계 대책으로 끊고 BIM 판 분할·제작 이력과 Hold Point 점검표로 합성 전 단계에서 거르는 관리가 필요"
 },
 {
  "no": 1817,
  "topic": "토핑 균열 요인",
  "ss": 0,
  "q": "공동주택 지하주차장 Half PC(Precast Concrete)Slab 상부의 Topping Concrete에서 발생되는 균열의 원인과 원인별 저감방안에 대하여 설명하시오.",
  "src": "합격·스터디 답안 구성 참고 (구성: 개요·균열 발생 시점 → 원인 3요인 하중·부재·재료시공 → 하중 저감 Jack Support / 부재·재료·시공 저감 → 결론)",
  "tip": "개요·발생 시점 → 원인 3요인(하중·부재·재료시공) → 하중 저감(Jack Support) → 부재·재료·시공 저감 → 매칭",
  "key": [
   "구속 + 과하중 → 인장 > 강도",
   "하중·부재·재료시공",
   "보 위 부모멘트·판 이음부",
   "증발 1kg/m²·h",
   "보 중앙 1본·2~3개 층",
   "펌프카 H형강",
   "강도 확인 후 해체",
   "Wire Mesh·Saw Cut",
   "습윤 양생 5일",
   "0.2mm↑ 주입"
  ],
  "wwh": [
   "Half PC판 위 Topping 균열",
   "구속 + 과하중·수축 → 누수",
   "요인별 원인 ↔ 저감 짝"
  ],
  "flow": [
   "하중 검토·Jack Support",
   "배합·가수 금지",
   "청소·살수",
   "분산 타설·Tamping",
   "습윤 양생",
   "강도 확인 후 해체"
  ],
  "figT": "Topping 균열 원인 Fishbone",
  "svg": "<svg viewBox=\"0 0 480 280\"><line x1=\"30\" y1=\"140\" x2=\"360\" y2=\"140\" class=\"ar\"/><rect x=\"364\" y=\"112\" width=\"108\" height=\"56\" class=\"bx2\"/><text x=\"418\" y=\"136\" text-anchor=\"middle\" class=\"b\">Topping 균열</text><text x=\"418\" y=\"156\" text-anchor=\"middle\" class=\"s2 r\">→ 누수·백화</text><path d=\"M80,40 L130,140 M190,40 L240,140 M300,40 L350,140 M80,240 L130,140 M190,240 L240,140\" class=\"ln\"/><text x=\"56\" y=\"32\" class=\"b\">하중</text><text x=\"166\" y=\"32\" class=\"b\">부재·구속</text><text x=\"276\" y=\"32\" class=\"b\">재료·시공</text><text x=\"56\" y=\"260\" class=\"b\">동바리</text><text x=\"166\" y=\"260\" class=\"b\">양생</text><text x=\"103\" y=\"72\" class=\"s2\">펌프카·자재</text><text x=\"117\" y=\"104\" class=\"s2\">합성 전 처짐</text><text x=\"213\" y=\"72\" class=\"s2 r\">보 위 부모멘트</text><text x=\"227\" y=\"104\" class=\"s2\">판 이음부</text><text x=\"323\" y=\"72\" class=\"s2\">가수·W/B↑</text><text x=\"337\" y=\"104\" class=\"s2\">증발·침하</text><text x=\"118\" y=\"200\" class=\"s2\">조기 철거</text><text x=\"100\" y=\"228\" class=\"s2\">상하 불일치</text><text x=\"228\" y=\"200\" class=\"s2\">습윤 부족</text><text x=\"210\" y=\"228\" class=\"s2\">초기 건조</text></svg>",
  "read": "하중·동바리 / 부재·구속 / 재료·시공·양생 가시 → 머리(균열·누수), 빨강 = 보 위 부모멘트",
  "code": "하·부·재 → 보 중앙 1본·증발 1kg·습윤 5일",
  "ov": [
   "① Topping은 Half PC판 위 현장 타설 덧침 콘크리트로, 먼저 굳은 PC판·보·벽에 구속된 상태",
   "② 시공 중 과하중·강도 발현 전 하중과 수축이 겹쳐 인장 > 강도 → 균열, 지하주차장은 곧 누수"
  ],
  "tree": {
   "h": "균열 발생 시점",
   "cols": [
    {
     "h": "굳기 전",
     "k": [
      "침하균열: 타설 당일",
      "소성수축: 마무리",
      "증발 > 블리딩"
     ]
    },
    {
     "h": "굳은 후",
     "k": [
      "건조수축: 수개월",
      "이음부·모서리 관통",
      "PC판 구속"
     ]
    },
    {
     "h": "하중·사용",
     "k": [
      "처짐 균열: 해체 후",
      "보 위 부모멘트",
      "관통 → 누수·백화"
     ]
    }
   ],
   "to": "발생 시점으로 원인 요인을 거꾸로 추정"
  },
  "blocks": [
   {
    "h": "균열 원인 3요인",
    "subs": [
     {
      "t": "하중 요인",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"20\" y=\"10\" width=\"50\" height=\"16\" class=\"bx2\"/><circle cx=\"30\" cy=\"30\" r=\"4\" fill=\"none\" class=\"ln\"/><circle cx=\"60\" cy=\"30\" r=\"4\" fill=\"none\" class=\"ln\"/><rect x=\"200\" y=\"18\" width=\"34\" height=\"8\" class=\"bx2\"/><rect x=\"200\" y=\"10\" width=\"34\" height=\"8\" class=\"bx2\"/><rect x=\"10\" y=\"36\" width=\"280\" height=\"14\" class=\"conc\"/><path d=\"M50,50 Q150,70 250,50\" class=\"rd\"/><rect x=\"10\" y=\"96\" width=\"280\" height=\"12\" class=\"conc\"/><line x1=\"8\" y1=\"146\" x2=\"292\" y2=\"146\" class=\"ln\"/><line x1=\"90\" y1=\"50\" x2=\"90\" y2=\"96\" class=\"ln\"/><line x1=\"130\" y1=\"108\" x2=\"130\" y2=\"146\" class=\"ln\"/><line x1=\"210\" y1=\"50\" x2=\"210\" y2=\"96\" class=\"ln2 dash\"/><path d=\"M203,66 L217,80 M217,66 L203,80\" class=\"rd\"/><line x1=\"250\" y1=\"108\" x2=\"250\" y2=\"146\" class=\"ln\"/><text x=\"76\" y=\"22\" class=\"s2\">① 펌프카</text><text x=\"290\" y=\"22\" text-anchor=\"end\" class=\"s2\">② 자재</text><text x=\"100\" y=\"74\" class=\"s2 r\">③ 처짐</text><text x=\"220\" y=\"90\">④ 조기 철거</text><text x=\"138\" y=\"132\">⑤ 상하 불일치</text></svg>",
      "pts": [
       "강도 발현 전 펌프카·자재 집중, 합성 전 PC판 처짐",
       "동바리 조기 철거·상하층 위치 불일치"
      ]
     },
     {
      "t": "부재·구속 요인",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"6\" y=\"30\" width=\"12\" height=\"110\" class=\"conc\"/><rect x=\"18\" y=\"50\" width=\"272\" height=\"22\" class=\"bx\"/><rect x=\"18\" y=\"72\" width=\"122\" height=\"10\" class=\"conc\"/><rect x=\"146\" y=\"72\" width=\"60\" height=\"10\" class=\"conc\"/><rect x=\"212\" y=\"72\" width=\"78\" height=\"10\" class=\"conc\"/><rect x=\"116\" y=\"82\" width=\"56\" height=\"36\" class=\"conc\"/><path d=\"M143,50 L139,56 L146,62 L141,70\" class=\"rd\"/><path d=\"M209,72 L206,64 L211,58 L208,52\" class=\"ln\"/><line x1=\"90\" y1=\"61\" x2=\"60\" y2=\"61\" class=\"ar\"/><line x1=\"40\" y1=\"77\" x2=\"70\" y2=\"77\" class=\"ar\"/><text x=\"100\" y=\"40\" class=\"s2 r\">① 보 위 부모멘트</text><text x=\"196\" y=\"104\" class=\"s2\">② 판 이음부</text><text x=\"26\" y=\"104\">③ PC판 구속</text><text x=\"26\" y=\"140\">④ 벽 단부</text></svg>",
      "pts": [
       "보 위 부모멘트 → 윗면 인장, 판 이음부 얇은 단면",
       "먼저 굳은 PC판·벽이 Topping 수축을 붙잡음"
      ]
     },
     {
      "t": "재료·시공 요인",
      "pts": [
       "현장 가수·단위수량↑, 미세분·시멘트↑",
       "증발률 1kg/m²·h↑ 소성수축, 철근 위 침하, Cold Joint, 초기 건조"
      ]
     }
    ]
   },
   {
    "h": "하중 원인별 저감",
    "subs": [
     {
      "t": "Jack Support 입면 (기술지침)",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"20\" y=\"8\" width=\"56\" height=\"16\" class=\"bx2\"/><rect x=\"14\" y=\"24\" width=\"90\" height=\"5\" class=\"conc\"/><line x1=\"176\" y1=\"4\" x2=\"176\" y2=\"26\" class=\"ar\"/><line x1=\"198\" y1=\"4\" x2=\"198\" y2=\"26\" class=\"ar\"/><line x1=\"220\" y1=\"4\" x2=\"220\" y2=\"26\" class=\"ar\"/><rect x=\"10\" y=\"29\" width=\"280\" height=\"14\" class=\"conc\"/><rect x=\"10\" y=\"86\" width=\"280\" height=\"12\" class=\"conc\"/><line x1=\"8\" y1=\"144\" x2=\"292\" y2=\"144\" class=\"ln\"/><line x1=\"150\" y1=\"43\" x2=\"150\" y2=\"86\" class=\"rd\"/><line x1=\"150\" y1=\"98\" x2=\"150\" y2=\"144\" class=\"rd\"/><line x1=\"150\" y1=\"20\" x2=\"150\" y2=\"148\" class=\"ln2 dash\"/><line x1=\"250\" y1=\"43\" x2=\"250\" y2=\"86\" class=\"ln\"/><line x1=\"250\" y1=\"98\" x2=\"250\" y2=\"144\" class=\"ln\"/><text x=\"108\" y=\"22\">H형강</text><text x=\"292\" y=\"22\" text-anchor=\"end\">분산 타설</text><text x=\"14\" y=\"64\">설계 &lt; 자중+시공</text><text x=\"160\" y=\"64\" class=\"s2 r\">보 중앙</text><text x=\"160\" y=\"124\" class=\"s2 r\">동일 수직선</text><text x=\"14\" y=\"124\">강도 확인 후 해체</text></svg>",
      "pts": [
       "설계하중 < 자중+시공하중 → 보강, 보 중앙 1본·2~3개 층 동일 수직선",
       "펌프카 H형강 분산, 분산 타설·감시자"
      ]
     },
     {
      "t": "강도·해체",
      "box": [
       {
        "h": "타설 직후",
        "k": [
         "24시간 내 하중 금지",
         "3일간 진동 금지"
        ]
       },
       {
        "h": "해체",
        "k": [
         "Topping 강도 확인",
         "2/3 fck·14MPa 참고"
        ]
       }
      ],
      "to": "강도 발현 전 하중을 끊음"
     }
    ]
   },
   {
    "h": "부재·재료·시공 원인별 저감",
    "subs": [
     {
      "t": "보 위 저감 상세",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"50\" y1=\"8\" x2=\"50\" y2=\"40\" class=\"ar\"/><line x1=\"252\" y1=\"8\" x2=\"252\" y2=\"40\" class=\"bl\"/><line x1=\"274\" y1=\"8\" x2=\"274\" y2=\"40\" class=\"bl\"/><line x1=\"14\" y1=\"48\" x2=\"286\" y2=\"48\" class=\"ln2 dash\"/><rect x=\"14\" y=\"52\" width=\"272\" height=\"32\" class=\"bx\"/><rect x=\"14\" y=\"84\" width=\"132\" height=\"12\" class=\"conc\"/><rect x=\"154\" y=\"84\" width=\"132\" height=\"12\" class=\"conc\"/><rect x=\"116\" y=\"96\" width=\"68\" height=\"40\" class=\"conc\"/><line x1=\"96\" y1=\"62\" x2=\"204\" y2=\"62\" class=\"rd\"/><line x1=\"84\" y1=\"72\" x2=\"216\" y2=\"72\" class=\"ln2 dash\"/><path d=\"M144,52 L150,60 L156,52\" class=\"ln\"/><text x=\"60\" y=\"24\" class=\"s2\">Tamping</text><text x=\"244\" y=\"24\" text-anchor=\"end\" class=\"s2 bl\">습윤 양생 5일</text><text x=\"160\" y=\"44\">Saw Cut</text><text x=\"196\" y=\"116\">Wire Mesh</text><text x=\"14\" y=\"116\" class=\"s2 r\">상부근 정착</text><text x=\"14\" y=\"146\">청소·살수 · 가수 금지</text></svg>",
      "pts": [
       "상부근 정착·이음 보강근·Wire Mesh로 균열 폭 분산",
       "Saw Cut 수축이음, 장대 바닥 Delay Joint 4주 후"
      ]
     },
     {
      "t": "재료·타설·양생",
      "box": [
       {
        "h": "재료·타설",
        "k": [
         "가수 금지·감수제",
         "차양·Fog로 증발↓",
         "초결 전 Tamping·재진동"
        ]
       },
       {
        "h": "양생·보수",
        "k": [
         "습윤 양생 5일(15℃↑)",
         "0.2mm↑ 주입",
         "0.5mm↑ U·V 충전"
        ]
       }
      ],
      "to": "원인과 같은 요인 이름으로 저감 짝"
     }
    ]
   }
  ],
  "end": "Topping 균열은 구속 위에 과하중·수축이 겹친 결과이므로, 하중(Jack Support·H형강·강도 확인 후 해체)·부재(상부근·Wire Mesh·Saw Cut)·재료시공(가수 금지·Tamping·습윤 5일)을 요인별로 짝지어 관리하고 균열 이력을 다음 현장에 되돌려야 함"
 },
 {
  "no": 1818,
  "topic": "패스너 긴결방식",
  "ss": 60,
  "q": "알루미늄 커튼월의 패스너(Fastener)의 요구성능, 긴결방식 및 시공 시 유의사항을 설명하시오.",
  "src": "합격·스터디 답안 구성 참고 (구성: 일반사항·1·2차 구성 → 요구성능 3분류 → 긴결방식 변위추종 / 앵커·설치 위치 → 시공 유의 시공 전·중 / 체결 후 → 결론)",
  "tip": "Ⅰ 구성(평면) → Ⅱ 요구성능 3분류 → Ⅲ 긴결 2축(부재 형태·골조 조건) → Ⅳ 유의(기준층 / 체결 후)",
  "key": [
   "1차·2차 Fastener·Teflon",
   "힘 전달·변형 흡수·오차 흡수",
   "+82~−18℃·보수 없이 사용",
   "가로 Sliding·세로 Locking",
   "AL C/W = Fixed+Sleeve",
   "Locking 줄눈 20~25mm",
   "Set·Embed·Cast-in Channel",
   "피아노선 5~10층·기준층 5~6층",
   "연직 ±10·수평 ±25mm",
   "이중 너트·와셔 용접"
  ],
  "wwh": [
   "AL 커튼월을 슬래브에 거는 1·2차 철물",
   "3성능 중 하나라도 빠지면 파손·누수·탈락",
   "2축 선정·기준층 먹매김·체결 후 품질"
  ],
  "flow": [
   "Shop Dwg·구조계산",
   "기준층 먹매김·앵커 실측",
   "1차 Fastener",
   "거치·3방향 조정",
   "2차 고정·와셔 용접",
   "방청·절연·검측"
  ],
  "figT": "Fastener 선정 2축 (부재 형태 × 골조 조건)",
  "svg": "<svg viewBox=\"0 0 480 280\"><rect x=\"14\" y=\"12\" width=\"206\" height=\"30\" class=\"bx3\"/><text x=\"117\" y=\"32\" text-anchor=\"middle\" class=\"b\">① 부재 형태 → 변위추종</text><rect x=\"256\" y=\"12\" width=\"210\" height=\"30\" class=\"bx3\"/><text x=\"361\" y=\"32\" text-anchor=\"middle\" class=\"b\">② 골조 조건 → 앵커</text><rect x=\"14\" y=\"58\" width=\"92\" height=\"30\" class=\"bx\"/><text x=\"60.0\" y=\"78\" text-anchor=\"middle\" class=\"s2\">가로 긴 패널</text><line x1=\"106\" y1=\"73\" x2=\"120\" y2=\"73\" class=\"ar\"/><rect x=\"120\" y=\"58\" width=\"100\" height=\"30\" class=\"bx2\"/><text x=\"170.0\" y=\"78\" text-anchor=\"middle\" class=\"s2 b\">Sliding</text><rect x=\"14\" y=\"102\" width=\"92\" height=\"30\" class=\"bx\"/><text x=\"60.0\" y=\"122\" text-anchor=\"middle\" class=\"s2\">세로 긴 패널</text><line x1=\"106\" y1=\"117\" x2=\"120\" y2=\"117\" class=\"ar\"/><rect x=\"120\" y=\"102\" width=\"100\" height=\"30\" class=\"bx2\"/><text x=\"170.0\" y=\"122\" text-anchor=\"middle\" class=\"s2 b\">Locking</text><rect x=\"14\" y=\"146\" width=\"92\" height=\"30\" class=\"bx\"/><text x=\"60.0\" y=\"166\" text-anchor=\"middle\" class=\"s2\">Mullion·AL</text><line x1=\"106\" y1=\"161\" x2=\"120\" y2=\"161\" class=\"ar\"/><rect x=\"120\" y=\"146\" width=\"100\" height=\"30\" class=\"bx3\"/><text x=\"170.0\" y=\"166\" text-anchor=\"middle\" class=\"s2 r\">Fixed</text><rect x=\"256\" y=\"58\" width=\"82\" height=\"30\" class=\"bx\"/><text x=\"297.0\" y=\"78\" text-anchor=\"middle\" class=\"s2\">오차 큰 골조</text><line x1=\"338\" y1=\"73\" x2=\"352\" y2=\"73\" class=\"ar\"/><rect x=\"352\" y=\"58\" width=\"114\" height=\"30\" class=\"bx2\"/><text x=\"409.0\" y=\"78\" text-anchor=\"middle\" class=\"s2 b\">Set Anchor</text><rect x=\"256\" y=\"102\" width=\"82\" height=\"30\" class=\"bx\"/><text x=\"297.0\" y=\"122\" text-anchor=\"middle\" class=\"s2\">강도 우선</text><line x1=\"338\" y1=\"117\" x2=\"352\" y2=\"117\" class=\"ar\"/><rect x=\"352\" y=\"102\" width=\"114\" height=\"30\" class=\"bx2\"/><text x=\"409.0\" y=\"122\" text-anchor=\"middle\" class=\"s2 b\">Embed Plate</text><rect x=\"256\" y=\"146\" width=\"82\" height=\"30\" class=\"bx\"/><text x=\"297.0\" y=\"166\" text-anchor=\"middle\" class=\"s2\">규격·무용접</text><line x1=\"338\" y1=\"161\" x2=\"352\" y2=\"161\" class=\"ar\"/><rect x=\"352\" y=\"146\" width=\"114\" height=\"30\" class=\"bx2\"/><text x=\"409.0\" y=\"166\" text-anchor=\"middle\" class=\"s2 b\">Cast-in Channel</text><line x1=\"238\" y1=\"12\" x2=\"238\" y2=\"182\" class=\"ln2 dash\"/><rect x=\"14\" y=\"200\" width=\"452\" height=\"66\" class=\"bx\"/><text x=\"26\" y=\"222\" class=\"s2\">③ 설치 위치: 슬래브 상부 → 1·2차 장공 2곳, 앵커는 실내 쪽</text><text x=\"26\" y=\"246\" class=\"s2 r\">AL 커튼월 = 대부분 Fixed + Mullion Sleeve 신축</text></svg>",
  "read": "①부재 형태로 Sliding·Locking·Fixed → ②골조 조건으로 앵커 3종 → ③슬래브 상부·실내 쪽 설치",
  "code": "요구 힘·변·오 / 긴결 형태→슬·로·픽, 골조→셋·엠·채 / 유의 기준층·±10·25·이중 너트",
  "ov": [
   "① Fastener는 AL 커튼월을 슬래브에 거는 1·2차 철물과 볼트·와셔, 힘 전달·변형 흡수·오차 흡수가 요구성능",
   "② 긴결은 부재 형태(변위추종)와 골조 조건(앵커) 2축으로 고르고, 기준층 먹매김과 체결 후 품질로 마무리"
  ],
  "tree": {
   "h": "요구성능 3분류",
   "cols": [
    {
     "h": "힘의 전달",
     "k": [
      "자중·지진력 지지",
      "풍압 → Mullion → 슬래브",
      "설계하중 수치 증명"
     ]
    },
    {
     "h": "변형 흡수",
     "k": [
      "층간변위 보수 없이 사용",
      "열신축 +82~−18℃",
      "AAMA 501.4·501.7"
     ]
    },
    {
     "h": "오차 흡수",
     "k": [
      "골조·제품·설치 오차",
      "Loose Hole·Shim",
      "σ=±(L−d)/2"
     ]
    }
   ],
   "to": "요구성능 3개 = 긴결 상세·시공 확인 항목의 기준"
  },
  "blocks": [
   {
    "h": "Ⅰ·Ⅱ 구성과 요구성능",
    "subs": [
     {
      "t": "고정방식 표준상세 (평면)",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"20\" y1=\"12\" x2=\"280\" y2=\"12\" class=\"ln2\"/><line x1=\"20\" y1=\"16\" x2=\"280\" y2=\"16\" class=\"ln2\"/><rect x=\"130\" y=\"18\" width=\"40\" height=\"44\" class=\"bx3\"/><rect x=\"120\" y=\"28\" width=\"10\" height=\"52\" class=\"bx2\"/><rect x=\"170\" y=\"28\" width=\"10\" height=\"52\" class=\"bx2\"/><line x1=\"130\" y1=\"30\" x2=\"130\" y2=\"62\" class=\"rd\"/><line x1=\"170\" y1=\"30\" x2=\"170\" y2=\"62\" class=\"rd\"/><rect x=\"90\" y=\"80\" width=\"120\" height=\"26\" class=\"bx2\"/><rect x=\"110\" y=\"84\" width=\"10\" height=\"18\" class=\"ln\"/><rect x=\"180\" y=\"84\" width=\"10\" height=\"18\" class=\"ln\"/><rect x=\"176\" y=\"82\" width=\"18\" height=\"22\" class=\"rd\"/><rect x=\"10\" y=\"106\" width=\"280\" height=\"40\" class=\"conc\"/><circle cx=\"104\" cy=\"124\" r=\"4\" class=\"dotf\"/><circle cx=\"196\" cy=\"124\" r=\"4\" class=\"dotf\"/><text x=\"14\" y=\"50\" class=\"s2\">③ 2차 F</text><text x=\"14\" y=\"96\" class=\"s2\">② 1차 F</text><text x=\"14\" y=\"136\" class=\"s2\">① 앵커</text><text x=\"186\" y=\"48\" class=\"s2 r\">④ Teflon</text><text x=\"214\" y=\"96\" class=\"s2 r\">⑤ 와셔 용접</text><text x=\"190\" y=\"34\">Mullion</text></svg>",
      "pts": [
       "1차 F: 슬래브 앵커 위 아연도금 앵글·장공",
       "2차 F: Mullion 양쪽, Teflon 1.0mm로 발음·부식 차단",
       "사각와셔: 조정 후 용접 → 볼트 풀림 방지"
      ]
     },
     {
      "t": "요구성능 3칸",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"100\" y1=\"6\" x2=\"100\" y2=\"146\" class=\"ln2 dash\"/><line x1=\"200\" y1=\"6\" x2=\"200\" y2=\"146\" class=\"ln2 dash\"/><text x=\"50\" y=\"18\" text-anchor=\"middle\" class=\"b\">① 힘</text><text x=\"150\" y=\"18\" text-anchor=\"middle\" class=\"b\">② 변형</text><text x=\"250\" y=\"18\" text-anchor=\"middle\" class=\"b\">③ 오차</text><line x1=\"30\" y1=\"28\" x2=\"30\" y2=\"120\" class=\"ln\"/><rect x=\"10\" y=\"120\" width=\"80\" height=\"22\" class=\"conc\"/><line x1=\"90\" y1=\"50\" x2=\"36\" y2=\"50\" class=\"ar\"/><line x1=\"18\" y1=\"40\" x2=\"18\" y2=\"100\" class=\"ar\"/><text x=\"54\" y=\"44\">풍압</text><text x=\"34\" y=\"84\">자중</text><rect x=\"116\" y=\"42\" width=\"46\" height=\"66\" class=\"ln2 dash\"/><path d=\"M116,108 L162,108 L180,42 L134,42 Z\" class=\"rd\"/><line x1=\"162\" y1=\"32\" x2=\"180\" y2=\"32\" class=\"ar\"/><text x=\"184\" y=\"37\" class=\"s2 r\">Δ</text><text x=\"150\" y=\"128\" text-anchor=\"middle\" class=\"s2\">층간변위</text><text x=\"150\" y=\"144\" text-anchor=\"middle\">+82~−18℃</text><rect x=\"216\" y=\"50\" width=\"68\" height=\"20\" class=\"ln\"/><circle cx=\"250\" cy=\"60\" r=\"6\" class=\"dotf\"/><line x1=\"242\" y1=\"78\" x2=\"222\" y2=\"78\" class=\"ar\"/><line x1=\"258\" y1=\"78\" x2=\"278\" y2=\"78\" class=\"ar\"/><text x=\"250\" y=\"104\" text-anchor=\"middle\" class=\"s2 r\">σ=±(L−d)/2</text><text x=\"250\" y=\"128\" text-anchor=\"middle\">Loose Hole</text><text x=\"250\" y=\"144\" text-anchor=\"middle\">Shim</text></svg>",
      "pts": [
       "① 힘: 자중·지진력·풍압 → 2차 → 1차 → 앵커 → 슬래브",
       "② 변형: 층간변위 후 보수 없이 사용, +82~−18℃",
       "③ 오차: 장공·Shim, σ=±(L−d)/2 → ±22mm"
      ]
     }
    ]
   },
   {
    "h": "Ⅲ 긴결방식 2축",
    "subs": [
     {
      "t": "변위추종 — 부위별 적용 (입면)",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"14\" y=\"20\" width=\"120\" height=\"36\" class=\"bx\"/><rect x=\"14\" y=\"74\" width=\"50\" height=\"66\" class=\"bx\"/><rect x=\"82\" y=\"74\" width=\"50\" height=\"66\" class=\"bx\"/><rect x=\"30\" y=\"16\" width=\"22\" height=\"6\" class=\"rd\"/><rect x=\"96\" y=\"16\" width=\"22\" height=\"6\" class=\"rd\"/><circle cx=\"39\" cy=\"140\" r=\"4\" class=\"dotf\"/><circle cx=\"107\" cy=\"140\" r=\"4\" class=\"dotf\"/><line x1=\"180\" y1=\"10\" x2=\"180\" y2=\"146\" class=\"ln\"/><line x1=\"260\" y1=\"10\" x2=\"260\" y2=\"146\" class=\"ln\"/><line x1=\"180\" y1=\"78\" x2=\"260\" y2=\"78\" class=\"ln2\"/><line x1=\"150\" y1=\"40\" x2=\"290\" y2=\"40\" class=\"ld\"/><line x1=\"150\" y1=\"116\" x2=\"290\" y2=\"116\" class=\"ld\"/><rect x=\"176\" y=\"36\" width=\"8\" height=\"8\" class=\"rf\"/><rect x=\"256\" y=\"36\" width=\"8\" height=\"8\" class=\"rf\"/><rect x=\"176\" y=\"112\" width=\"8\" height=\"8\" class=\"rf\"/><rect x=\"256\" y=\"112\" width=\"8\" height=\"8\" class=\"rf\"/><circle cx=\"184\" cy=\"78\" r=\"3\" class=\"dotf\"/><circle cx=\"256\" cy=\"78\" r=\"3\" class=\"dotf\"/><text x=\"74\" y=\"43\" text-anchor=\"middle\" class=\"s2\">① Sliding</text><text x=\"73\" y=\"68\" text-anchor=\"middle\">② Locking</text><text x=\"220\" y=\"62\" text-anchor=\"middle\" class=\"s2 r\">③ Fixed</text><text x=\"220\" y=\"98\" text-anchor=\"middle\">④ Pin</text><text x=\"220\" y=\"138\" text-anchor=\"middle\">Mullion</text></svg>",
      "pts": [
       "가로 긴 패널 → Sliding: 상부 장공·STS판 1mm",
       "세로 긴 패널 → Locking: 하부 볼트 미체결 Pin, 줄눈 20~25mm",
       "Mullion → Fixed, Transom·AL Panel은 Pin 연결"
      ]
     },
     {
      "t": "앵커 방식 3종",
      "box": [
       {
        "h": "매립(타설 전)",
        "k": [
         "Embed Plate: 강도 유리·밑면 충전",
         "Cast-in Channel: T볼트·무용접"
        ]
       },
       {
        "h": "후시공",
        "k": [
         "Set Anchor: 위치 정밀",
         "천공 후 내력시험"
        ]
       }
      ],
      "to": "정착력·시공오차·정밀도로 선택, 수량·간격은 구조계산"
     },
     {
      "t": "설치 위치 — 슬래브 상부",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"140\" y=\"70\" width=\"150\" height=\"40\" class=\"conc\"/><rect x=\"60\" y=\"6\" width=\"20\" height=\"140\" class=\"bx3\"/><rect x=\"80\" y=\"44\" width=\"40\" height=\"10\" class=\"bx2\"/><rect x=\"110\" y=\"54\" width=\"10\" height=\"16\" class=\"bx2\"/><rect x=\"110\" y=\"62\" width=\"90\" height=\"8\" class=\"bx2\"/><rect x=\"90\" y=\"46\" width=\"16\" height=\"6\" class=\"rd\"/><rect x=\"150\" y=\"63\" width=\"18\" height=\"6\" class=\"rd\"/><line x1=\"186\" y1=\"70\" x2=\"186\" y2=\"96\" class=\"ln\"/><line x1=\"192\" y1=\"70\" x2=\"192\" y2=\"96\" class=\"ln\"/><text x=\"150\" y=\"128\" class=\"b\">슬래브 상부</text><text x=\"84\" y=\"34\" class=\"s2 r\">① 2차 장공</text><text x=\"124\" y=\"56\" class=\"s2 r\">② 1차 장공</text><text x=\"200\" y=\"88\" class=\"s2\">③ 앵커</text><text x=\"200\" y=\"104\">실내 쪽</text><text x=\"4\" y=\"140\">Mullion</text></svg>",
      "pts": [
       "슬래브 상부: 1·2차 장공 2곳 → 오차 흡수 쉬움",
       "마구리 1곳·슬래브 하부는 피함",
       "앵커는 실내 쪽 삽입 → 작업 안전·용이"
      ]
     }
    ]
   },
   {
    "h": "Ⅳ 시공 시 유의사항",
    "subs": [
     {
      "t": "시공 전·중 — 기준층·앵커 허용차",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"30\" y1=\"18\" x2=\"170\" y2=\"18\" class=\"ln2\"/><line x1=\"30\" y1=\"40\" x2=\"170\" y2=\"40\" class=\"ln2\"/><line x1=\"30\" y1=\"62\" x2=\"170\" y2=\"62\" class=\"ln2\"/><line x1=\"30\" y1=\"84\" x2=\"170\" y2=\"84\" class=\"ln2\"/><line x1=\"30\" y1=\"106\" x2=\"170\" y2=\"106\" class=\"ln2\"/><line x1=\"30\" y1=\"128\" x2=\"170\" y2=\"128\" class=\"ln2\"/><line x1=\"30\" y1=\"128\" x2=\"170\" y2=\"128\" class=\"rd\"/><line x1=\"30\" y1=\"18\" x2=\"170\" y2=\"18\" class=\"rd\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"144\" class=\"bl dash\"/><line x1=\"160\" y1=\"8\" x2=\"160\" y2=\"144\" class=\"bl dash\"/><line x1=\"100\" y1=\"122\" x2=\"100\" y2=\"26\" class=\"ar\"/><rect x=\"196\" y=\"40\" width=\"92\" height=\"70\" class=\"bx\"/><rect x=\"222\" y=\"60\" width=\"40\" height=\"26\" class=\"rd\"/><text x=\"26\" y=\"132\" text-anchor=\"end\" class=\"b\">N</text><text x=\"26\" y=\"22\" text-anchor=\"end\" class=\"b\">N+5</text><text x=\"106\" y=\"80\">이관</text><text x=\"44\" y=\"146\" class=\"s2 bl\">피아노선</text><text x=\"242\" y=\"30\" text-anchor=\"middle\" class=\"b\">앵커 허용차</text><text x=\"242\" y=\"104\" text-anchor=\"middle\" class=\"s2 r\">연직 ±10</text><text x=\"242\" y=\"128\" text-anchor=\"middle\" class=\"s2 r\">수평 ±25mm</text></svg>",
      "pts": [
       "피아노선 5~10층마다 1선, 기준층 5~6층마다",
       "앵커 위치: 연직 ±10·수평 ±25mm",
       "초과 시 제작 전 Shop Dwg 반영·구조 검토"
      ]
     },
     {
      "t": "체결 후 — 풀림·방청·절연",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"14\" y=\"10\" width=\"30\" height=\"130\" class=\"bx3\"/><line x1=\"44\" y1=\"10\" x2=\"44\" y2=\"140\" class=\"rd\"/><path d=\"M46,40 H70 V120 H46 Z\" class=\"bx2\"/><rect x=\"90\" y=\"30\" width=\"10\" height=\"100\" class=\"bx2\"/><line x1=\"70\" y1=\"80\" x2=\"170\" y2=\"80\" class=\"ln\"/><rect x=\"104\" y=\"64\" width=\"8\" height=\"32\" class=\"rd\"/><rect x=\"116\" y=\"68\" width=\"6\" height=\"24\" class=\"bx\"/><rect x=\"126\" y=\"70\" width=\"10\" height=\"20\" class=\"bx\"/><rect x=\"138\" y=\"70\" width=\"10\" height=\"20\" class=\"bx\"/><rect x=\"98\" y=\"54\" width=\"60\" height=\"52\" class=\"ln2 dash\"/><text x=\"186\" y=\"30\" class=\"s2\">① 이중 너트</text><text x=\"186\" y=\"56\" class=\"s2\">② 스프링 와셔</text><text x=\"186\" y=\"82\" class=\"s2 r\">③ 와셔 용접</text><text x=\"186\" y=\"108\" class=\"s2\">④ 방청 범위</text><text x=\"104\" y=\"146\" class=\"s2 r\">⑤ Teflon</text><text x=\"186\" y=\"134\">수직 3m당 2mm</text></svg>",
      "pts": [
       "이중 너트·스프링 와셔, 고정부 사각와셔 용접",
       "용접부 방청·징크로메이트, Sleeve 나사못 금지",
       "Teflon 1mm 절연, 수직도 3m당 2mm·줄눈 ±3mm"
      ]
     },
     {
      "t": "요구성능 ↔ 시공 확인",
      "box": [
       {
        "h": "힘·오차",
        "k": [
         "인발시험·와셔 용접",
         "±10·±25mm 실측"
        ]
       },
       {
        "h": "변형·내구",
        "k": [
         "이동부 용접 금지",
         "방청·절연 확인"
        ]
       }
      ],
      "to": "은폐 전 층별 사진·체크리스트로 기록"
     }
    ]
   }
  ],
  "end": "Fastener는 하중·변형·오차가 모이는 곳이므로 요구성능을 계산서·시험으로 증명하고, 부재 형태·골조 조건 2축으로 긴결을 고르며, 기준층 3D 측량값의 Shop Dwg 반영과 층별 체결 기록으로 탈락·누수 방지"
 },
 {
  "no": 1819,
  "topic": "패스너 조립순서",
  "ss": 60,
  "q": "커튼월(Curtain Wall) 패스너(Fastener)의 기능 및 조립 시 유의사항에 대하여 설명하시오.",
  "src": "합격·스터디 답안 구성 참고 (구성: 일반사항·Unit 걸이 → 기능 3가지 → 종류 고정·Sliding·Locking → 조립 유의 조립 전 / 조립 중 / 조립 후 → 결론)",
  "tip": "Ⅰ Unit 걸이 → Ⅱ 기능 3(힘·변형·오차) → Ⅲ 종류(체결 상태) → Ⅳ 조립 전·중·후. 레벨 전 용접 금지",
  "key": [
   "1차·2차 F·Head Bar",
   "Stack Joint·Splice Sleeve",
   "힘 전달·변형 흡수·오차 흡수",
   "면내·면외·높이 3방향",
   "고정·Sliding·Locking",
   "Locking 하부 볼트 = Pin",
   "반입 육안검사·QC 서명",
   "면내·면외 기준먹",
   "앵커→1차→결속→인양→연결→레벨→2차",
   "Slag 제거·Isolator·Shim"
  ],
  "wwh": [
   "Unit·Mullion을 슬래브에 거는 1·2차 철물",
   "조립 순서·체결 상태가 틀리면 기능 상실",
   "조립 전 검토 → 순서 조립 → 체결·검사"
  ],
  "flow": [
   "Shop Dwg·반입검사",
   "면내·면외 기준먹",
   "매립 앵커·1차 F",
   "Unit 인양·1차 연결",
   "레벨 체크·2차 고정",
   "Slag 제거·방청·설치검사"
  ],
  "figT": "조립 순서 두 갈래 (Stick vs Unit)",
  "svg": "<svg viewBox=\"0 0 480 280\"><text x=\"10\" y=\"34\" class=\"b\">① 공통</text><rect x=\"90\" y=\"12\" width=\"120\" height=\"34\" class=\"bx\"/><text x=\"150.0\" y=\"34\" text-anchor=\"middle\" class=\"s2\">매립 앵커</text><line x1=\"210\" y1=\"29\" x2=\"236\" y2=\"29\" class=\"ar\"/><rect x=\"236\" y=\"12\" width=\"130\" height=\"34\" class=\"bx2\"/><text x=\"301.0\" y=\"34\" text-anchor=\"middle\" class=\"s2\">1차 Fastener</text><text x=\"10\" y=\"100\" class=\"b\">② Stick</text><rect x=\"70\" y=\"80\" width=\"96\" height=\"34\" class=\"bx\"/><text x=\"118.0\" y=\"102\" text-anchor=\"middle\" class=\"s2\">Semi-Unit</text><line x1=\"166\" y1=\"97\" x2=\"178\" y2=\"97\" class=\"ar\"/><rect x=\"178\" y=\"80\" width=\"86\" height=\"34\" class=\"bx\"/><text x=\"221.0\" y=\"102\" text-anchor=\"middle\" class=\"s2\">배열·설치</text><line x1=\"264\" y1=\"97\" x2=\"276\" y2=\"97\" class=\"ar\"/><rect x=\"276\" y=\"80\" width=\"92\" height=\"34\" class=\"bx\"/><text x=\"322.0\" y=\"102\" text-anchor=\"middle\" class=\"s2\">Shear Block</text><line x1=\"368\" y1=\"97\" x2=\"380\" y2=\"97\" class=\"ar\"/><rect x=\"380\" y=\"80\" width=\"90\" height=\"34\" class=\"bx\"/><text x=\"425.0\" y=\"102\" text-anchor=\"middle\" class=\"s2\">Knock-Down</text><text x=\"10\" y=\"170\" class=\"b\">③ Unit</text><rect x=\"70\" y=\"150\" width=\"72\" height=\"34\" class=\"bx\"/><text x=\"106.0\" y=\"172\" text-anchor=\"middle\" class=\"s2\">윈치 결속</text><line x1=\"142\" y1=\"167\" x2=\"150\" y2=\"167\" class=\"ar\"/><rect x=\"150\" y=\"150\" width=\"72\" height=\"34\" class=\"bx\"/><text x=\"186.0\" y=\"172\" text-anchor=\"middle\" class=\"s2\">인양</text><line x1=\"222\" y1=\"167\" x2=\"230\" y2=\"167\" class=\"ar\"/><rect x=\"230\" y=\"150\" width=\"76\" height=\"34\" class=\"bx\"/><text x=\"268.0\" y=\"172\" text-anchor=\"middle\" class=\"s2\">1차 연결</text><line x1=\"306\" y1=\"167\" x2=\"314\" y2=\"167\" class=\"ar\"/><rect x=\"314\" y=\"150\" width=\"72\" height=\"34\" class=\"bx\"/><text x=\"350.0\" y=\"172\" text-anchor=\"middle\" class=\"s2\">레벨 체크</text><line x1=\"386\" y1=\"167\" x2=\"394\" y2=\"167\" class=\"ar\"/><rect x=\"394\" y=\"150\" width=\"76\" height=\"34\" class=\"bx3\"/><text x=\"432.0\" y=\"172\" text-anchor=\"middle\" class=\"s2 r\">2차 고정</text><line x1=\"14\" y1=\"196\" x2=\"466\" y2=\"196\" class=\"ln2 dash\"/><text x=\"14\" y=\"224\" class=\"s2 r\">레벨 확인 전 용접 금지 · 1차 연결 전 윈치 해제 금지</text><text x=\"14\" y=\"252\" class=\"s2\">앵커 연직 ±10·수평 ±25mm 확인 후 1차 체결</text></svg>",
  "read": "①공통: 매립 앵커 → 1차 F / ②Stick: Semi-Unit 배열·설치 → Shear Block → Knock-Down / ③Unit: 결속 → 인양 → 연결 → 레벨 → 2차 고정",
  "code": "기능 힘·변·오 / 종류 고·슬·로 / 전 도·반·먹 · 중 앵·1·결·인·연·레·2 · 후 풀·용·방·절·검",
  "ov": [
   "① 패스너는 커튼월 Unit·Mullion을 슬래브 앵커에 거는 1·2차 연결철물, 힘 전달·변형 흡수·오차 흡수 3기능",
   "② 기능은 조립이 결정: 조립 전 도서·반입·먹매김 → 조립 중 순서·레벨 → 조립 후 체결·방청·설치검사"
  ],
  "tree": {
   "h": "Fastener 종류 (체결 상태)",
   "cols": [
    {
     "h": "고정",
     "k": [
      "AL 커튼월·Mullion",
      "조정 후 와셔 용접",
      "Sleeve 나사못 금지"
     ]
    },
    {
     "h": "Sliding",
     "k": [
      "가로로 긴 패널",
      "상부 장공·STS판 1mm",
      "접촉 볼트만 용접"
     ]
    },
    {
     "h": "Locking",
     "k": [
      "세로로 긴 패널",
      "하부 볼트 미체결 Pin",
      "상부 상하 이동"
     ]
    }
   ],
   "to": "같은 볼트도 조이느냐 풀어 두느냐가 방식을 바꿈"
  },
  "blocks": [
   {
    "h": "Ⅰ·Ⅱ 구성과 기능",
    "subs": [
     {
      "t": "Unit 걸이 구성 (단면)",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"150\" y=\"70\" width=\"140\" height=\"24\" class=\"conc\"/><rect x=\"40\" y=\"8\" width=\"36\" height=\"54\" class=\"bx3\"/><rect x=\"40\" y=\"68\" width=\"36\" height=\"78\" class=\"bx3\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"146\" class=\"bl\"/><line x1=\"40\" y1=\"62\" x2=\"76\" y2=\"62\" class=\"rd\"/><rect x=\"76\" y=\"56\" width=\"6\" height=\"16\" class=\"ln2 dash\"/><rect x=\"76\" y=\"46\" width=\"52\" height=\"10\" class=\"bx\"/><rect x=\"124\" y=\"58\" width=\"86\" height=\"12\" class=\"bx2\"/><circle cx=\"176\" cy=\"82\" r=\"3\" class=\"dotf\"/><text x=\"86\" y=\"38\" class=\"s2\">③ 2차 F</text><text x=\"214\" y=\"54\" class=\"s2\">② 1차 F</text><text x=\"196\" y=\"118\" class=\"s2\">① 앵커</text><text x=\"90\" y=\"112\" class=\"s2 r\">④ Head Bar</text><text x=\"90\" y=\"134\">⑤ Stack Joint</text><text x=\"4\" y=\"140\" class=\"s2 bl\">유리</text><line x1=\"88\" y1=\"102\" x2=\"70\" y2=\"64\" class=\"ln2\"/><line x1=\"88\" y1=\"128\" x2=\"80\" y2=\"72\" class=\"ln2\"/></svg>",
      "pts": [
       "앵커·1차 F(슬래브 상부) = 구조체 쪽 기준",
       "2차 F: Unit 쪽, Head Bar에 윈치고리",
       "Stack Joint·Splice Sleeve: 상하 변위 흡수"
      ]
     },
     {
      "t": "기능 3가지 (Unit 입면)",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"30\" y=\"10\" width=\"70\" height=\"60\" class=\"bx3\"/><rect x=\"104\" y=\"10\" width=\"70\" height=\"60\" class=\"bx3\"/><rect x=\"30\" y=\"76\" width=\"70\" height=\"60\" class=\"bx3\"/><rect x=\"104\" y=\"76\" width=\"70\" height=\"60\" class=\"bx3\"/><line x1=\"20\" y1=\"73\" x2=\"186\" y2=\"73\" class=\"rd\"/><circle cx=\"40\" cy=\"10\" r=\"4\" class=\"rf\"/><circle cx=\"164\" cy=\"10\" r=\"4\" class=\"rf\"/><circle cx=\"40\" cy=\"76\" r=\"4\" class=\"rf\"/><circle cx=\"164\" cy=\"76\" r=\"4\" class=\"rf\"/><line x1=\"200\" y1=\"40\" x2=\"180\" y2=\"40\" class=\"ar\"/><line x1=\"186\" y1=\"108\" x2=\"210\" y2=\"108\" class=\"ar\"/><text x=\"196\" y=\"22\" class=\"s2\">① 고정점: 힘 전달</text><text x=\"212\" y=\"46\">② 풍압</text><text x=\"196\" y=\"78\" class=\"s2 r\">③ Stack Joint</text><text x=\"214\" y=\"113\">④ Δ 변형</text><text x=\"196\" y=\"140\">⑤ 장공·Shim 오차</text></svg>",
      "pts": [
       "힘 전달: 자중·지진력·풍압 → 앵커 → 슬래브",
       "변형 흡수: 층간·수직 변위, +82~−18℃",
       "오차 흡수: 면내·면외·높이, σ=±(L−d)/2"
      ]
     }
    ]
   },
   {
    "h": "Ⅲ 종류 — 체결 상태로 구분",
    "subs": [
     {
      "t": "상·하부 Fastener 비교",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"100\" y1=\"6\" x2=\"100\" y2=\"146\" class=\"ln2 dash\"/><line x1=\"200\" y1=\"6\" x2=\"200\" y2=\"146\" class=\"ln2 dash\"/><text x=\"50\" y=\"18\" text-anchor=\"middle\" class=\"b\">고정</text><text x=\"150\" y=\"18\" text-anchor=\"middle\" class=\"b\">Sliding</text><text x=\"250\" y=\"18\" text-anchor=\"middle\" class=\"b\">Locking</text><rect x=\"42\" y=\"28\" width=\"16\" height=\"50\" class=\"bx3\"/><rect x=\"42\" y=\"84\" width=\"16\" height=\"42\" class=\"bx3\"/><rect x=\"38\" y=\"74\" width=\"24\" height=\"16\" class=\"ln2 dash\"/><path d=\"M32,24 L42,34 M68,24 L58,34\" class=\"rd\"/><rect x=\"112\" y=\"46\" width=\"76\" height=\"40\" class=\"bx\"/><rect x=\"124\" y=\"38\" width=\"18\" height=\"6\" class=\"rd\"/><rect x=\"158\" y=\"38\" width=\"18\" height=\"6\" class=\"rd\"/><rect x=\"128\" y=\"86\" width=\"10\" height=\"8\" class=\"rf\"/><rect x=\"162\" y=\"86\" width=\"10\" height=\"8\" class=\"rf\"/><rect x=\"230\" y=\"30\" width=\"40\" height=\"92\" class=\"bx\"/><rect x=\"246\" y=\"22\" width=\"8\" height=\"14\" class=\"rd\"/><circle cx=\"250\" cy=\"124\" r=\"4\" class=\"dotf\"/><text x=\"50\" y=\"146\" text-anchor=\"middle\" class=\"s2\">와셔 용접</text><text x=\"150\" y=\"112\" text-anchor=\"middle\" class=\"s2\">상부 장공</text><text x=\"150\" y=\"132\" text-anchor=\"middle\">STS판 1mm</text><text x=\"250\" y=\"146\" text-anchor=\"middle\" class=\"s2 r\">하부 Pin</text></svg>",
      "pts": [
       "고정: Mullion 상단 고정, 조정 후 사각와셔 용접",
       "Sliding: 상부 장공 미끄럼·STS판 1mm",
       "Locking: 하부 볼트 미체결 → 회전 Pin"
      ]
     },
     {
      "t": "조립 금지 사항",
      "box": [
       {
        "h": "고정부",
        "k": [
         "레벨 전 용접",
         "Sleeve 상부 나사못"
        ]
       },
       {
        "h": "이동부",
        "k": [
         "열신축 구속 용접",
         "Locking 하부 볼트 조임"
        ]
       }
      ],
      "to": "Shop Dwg에 고정·이동 표시 → 현장 혼동 방지"
     }
    ]
   },
   {
    "h": "Ⅳ 조립 시 유의사항 (전·중·후)",
    "subs": [
     {
      "t": "조립 전 — 도서·반입·먹매김",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"10\" y=\"10\" width=\"70\" height=\"44\" class=\"bx2\"/><text x=\"18\" y=\"30\" class=\"b\">Shop</text><text x=\"18\" y=\"46\" class=\"b\">Dwg ✓</text><rect x=\"10\" y=\"80\" width=\"70\" height=\"30\" class=\"bx2\"/><text x=\"16\" y=\"100\" class=\"b\">반입 ✓</text><rect x=\"130\" y=\"34\" width=\"140\" height=\"90\" class=\"conc\"/><line x1=\"118\" y1=\"26\" x2=\"282\" y2=\"26\" class=\"ld\"/><line x1=\"118\" y1=\"26\" x2=\"118\" y2=\"132\" class=\"ld\"/><line x1=\"100\" y1=\"34\" x2=\"290\" y2=\"34\" class=\"bl\"/><line x1=\"130\" y1=\"16\" x2=\"130\" y2=\"146\" class=\"bl\"/><line x1=\"160\" y1=\"30\" x2=\"160\" y2=\"40\" class=\"rd\"/><line x1=\"190\" y1=\"30\" x2=\"190\" y2=\"40\" class=\"rd\"/><line x1=\"220\" y1=\"30\" x2=\"220\" y2=\"40\" class=\"rd\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"40\" class=\"rd\"/><text x=\"150\" y=\"16\" class=\"s2 r\">면내 분할</text><text x=\"150\" y=\"84\">슬래브</text><text x=\"10\" y=\"140\">면외 기준먹</text><text x=\"204\" y=\"146\" class=\"s2 bl\">피아노선</text></svg>",
      "pts": [
       "Shop Dwg: 공차·층간변위·재질·이종금속, 시방·도면 불일치 확인",
       "반입: 육안검사·QC 서명·도금·손상",
       "면내 기준먹(분할·앵커)·면외 기준먹(F 위치)"
      ]
     },
     {
      "t": "조립 중 — 순서·조정",
      "steps": [
       "① 매립 앵커 실측(연직 ±10·수평 ±25mm) → 1차 체결",
       "② Head Bar 윈치 결속 → 인양 → 1차와 연결",
       "③ 레벨 체크 → 3방향 조정 → 2차 고정"
      ],
      "pts": [
       "레벨 전 용접 금지, 연결 전 윈치 해제 금지",
       "장공 범위 ±22mm 초과 → Shop Dwg 반영"
      ]
     },
     {
      "t": "조립 후 — 체결·방청·설치검사",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"14\" y=\"10\" width=\"26\" height=\"130\" class=\"bx3\"/><rect x=\"40\" y=\"10\" width=\"6\" height=\"130\" class=\"rf\"/><path d=\"M48,40 H72 V110 H48 Z\" class=\"bx2\"/><rect x=\"72\" y=\"98\" width=\"110\" height=\"10\" class=\"bx2\"/><rect x=\"92\" y=\"108\" width=\"30\" height=\"4\" class=\"bx\"/><rect x=\"92\" y=\"112\" width=\"30\" height=\"4\" class=\"bx\"/><rect x=\"60\" y=\"116\" width=\"230\" height=\"30\" class=\"conc\"/><line x1=\"60\" y1=\"76\" x2=\"150\" y2=\"76\" class=\"ln\"/><rect x=\"84\" y=\"66\" width=\"8\" height=\"20\" class=\"rd\"/><rect x=\"98\" y=\"68\" width=\"8\" height=\"16\" class=\"bx\"/><rect x=\"110\" y=\"68\" width=\"8\" height=\"16\" class=\"bx\"/><text x=\"160\" y=\"30\" class=\"s2\">① 이중 너트 ✓</text><text x=\"160\" y=\"56\" class=\"s2 r\">② 와셔 용접 ✓</text><text x=\"160\" y=\"82\">③ Slag·방청 ✓</text><text x=\"196\" y=\"108\">④ Shim ✓</text><text x=\"48\" y=\"26\">⑤ Isolator</text></svg>",
      "pts": [
       "이중 너트·스프링 와셔, 고정부 와셔 용접",
       "Steel F 용접부 Slag 제거·방청, Isolator·Teflon 1mm",
       "Shim·Spring Washer 누락, 수직도 3m당 2mm"
      ]
     }
    ]
   }
  ],
  "end": "패스너 기능은 조립 단계에서 살거나 죽으므로, 조립 전 Shop Dwg에 고정·이동 표시를 의무화하고 레벨 확인 후 2차 고정 원칙과 설치검사 체크리스트를 층별 디지털 기록으로 운영해 탈락·누수·발음 방지"
 },
 {
  "no": 1820,
  "topic": "초고층 누수",
  "ss": 61,
  "q": "초고층건물 Curtain Wall의 누수발생원인 및 대책에 대하여 설명하시오.",
  "src": "합격자 답안 구성 참고 (구성: 일반사항·누수 3요소 → 원인 높이별(고층·Outrigger·저층)·요인별 4갈래 → 대책 설계단계 / 시공단계 → 성능 검증·원인-대책 매칭 → 결론)",
  "tip": "물·틈·힘 → 원인 높이별(고층·Outrigger·저층)+요인별 → 대책 설계·시공단계 → 검증. 60mm·8mm·3.4L 15분",
  "key": [
   "물·틈·힘 3요소",
   "고층부 풍압·층간변위",
   "Outrigger N+1층 역시공",
   "저층부 연돌효과",
   "풍동실험 1/400~1/600",
   "Fastener 이동점",
   "물턱 60mm↑·Pipe 8mm↑",
   "Splice Sleeve·3일 양생",
   "Mock-up 3.4L 15분",
   "Field Test AAMA 503"
  ],
  "wwh": [
   "초고층 CW 줄눈 누수, 높이마다 원인 다름",
   "마감 손상·부식, 고소 보수 곤란",
   "설계(풍동·변위)·시공(검사·역시공)·시험"
  ],
  "flow": [
   "풍동실험",
   "층간변위·등압 설계",
   "Mock-up",
   "설치검사·역시공",
   "Field Test",
   "BMU 점검"
  ],
  "figT": "높이별 누수 원인과 대책 지도",
  "svg": "<svg viewBox=\"0 0 480 280\"><line x1=\"20\" y1=\"252\" x2=\"240\" y2=\"252\" class=\"ln\"/><rect x=\"70\" y=\"24\" width=\"70\" height=\"228\" class=\"bx\"/><path d=\"M70 60 H140 M70 96 H140 M70 168 H140 M70 204 H140\" class=\"ln2 dash\"/><rect x=\"70\" y=\"132\" width=\"70\" height=\"14\" class=\"conc\"/><rect x=\"70\" y=\"118\" width=\"70\" height=\"14\" class=\"rd\"/><line x1=\"16\" y1=\"44\" x2=\"66\" y2=\"44\" class=\"ar\"/><line x1=\"16\" y1=\"66\" x2=\"66\" y2=\"66\" class=\"ar\"/><line x1=\"16\" y1=\"216\" x2=\"66\" y2=\"216\" class=\"ar\"/><line x1=\"16\" y1=\"236\" x2=\"66\" y2=\"236\" class=\"ar\"/><line x1=\"56\" y1=\"184\" x2=\"154\" y2=\"184\" class=\"ld dash\"/><line x1=\"142\" y1=\"50\" x2=\"160\" y2=\"50\" class=\"ld\"/><line x1=\"142\" y1=\"126\" x2=\"160\" y2=\"126\" class=\"ld\"/><line x1=\"142\" y1=\"222\" x2=\"160\" y2=\"222\" class=\"ld\"/><text x=\"16\" y=\"34\" class=\"s2\">풍압</text><text x=\"16\" y=\"206\" class=\"s2\">연돌</text><text x=\"150\" y=\"188\" class=\"s2\">중성대</text><text x=\"166\" y=\"46\" class=\"s2 r\">① 고층부: 풍압↑·층간변위</text><text x=\"176\" y=\"68\" class=\"s2\">→ 풍동실험·Fastener 이동점</text><text x=\"166\" y=\"122\" class=\"s2 r\">② Outrigger층: N+1 역시공</text><text x=\"176\" y=\"144\" class=\"s2\">→ 전용 장비·조립 순서</text><text x=\"166\" y=\"218\" class=\"s2 r\">③ 저층부: 연돌효과 외기 유입</text><text x=\"176\" y=\"240\" class=\"s2\">→ 층간 기밀·내화채움</text><text x=\"240\" y=\"272\" text-anchor=\"middle\" class=\"b\">물·틈·힘 중 하나만 끊어도 누수 0</text></svg>",
  "read": "①고층부 풍압·변위 → ②Outrigger층 N+1 역시공 → ③저층부 연돌 유입, 구간마다 대책 하나씩",
  "code": "위 바람·가운데 역시공·아래 굴뚝 / 설계(풍동·이동점)·시공(검사·순서)·시험(Mock-up·Field)",
  "ov": [
   "① 커튼월 누수는 물·틈·힘이 함께 있을 때 발생, 하나만 끊어도 멈춤",
   "② 초고층은 높이마다 원인이 달라 구간별로 짚고 설계·시공·검증 3단으로 막음"
  ],
  "tree": {
   "h": "높이별 누수 원인",
   "cols": [
    {
     "h": "고층부",
     "k": [
      "강풍·풍압차 → 기압차↑",
      "층간변위 → 줄눈 전단",
      "열신축 +82~−18℃"
     ]
    },
    {
     "h": "Outrigger층",
     "k": [
      "골조 지연·기계실 반입",
      "N+1층 역시공",
      "Stack Joint 이음 단절"
     ]
    },
    {
     "h": "저층부",
     "k": [
      "겨울 연돌효과 외기 유입",
      "중성대 아래 압력↑",
      "슬래브 틈 층간 기류"
     ]
    }
   ],
   "to": "높이 구간별로 원인이 달라 대책도 구간마다 짝지음"
  },
  "blocks": [
   {
    "h": "누수발생원인 (높이별·요인별)",
    "subs": [
     {
      "t": "고층부: 층간변위 검토",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"10\" y1=\"138\" x2=\"150\" y2=\"138\" class=\"ln\"/><path d=\"M40 138 V40 M120 138 V40 M40 40 H120\" class=\"ln2 dash\"/><path d=\"M40 138 Q42 80 60 40 M120 138 Q122 80 140 40 M60 40 H140\" class=\"ln\"/><line x1=\"14\" y1=\"60\" x2=\"36\" y2=\"60\" class=\"ar\"/><line x1=\"14\" y1=\"90\" x2=\"36\" y2=\"90\" class=\"ar\"/><line x1=\"40\" y1=\"26\" x2=\"60\" y2=\"26\" class=\"rd\"/><text x=\"44\" y=\"20\" class=\"s2 r\">Δx</text><line x1=\"150\" y1=\"40\" x2=\"150\" y2=\"138\" class=\"ld\"/><text x=\"156\" y=\"94\" class=\"s2\">h</text><text x=\"176\" y=\"60\" class=\"b\">층간변위</text><text x=\"176\" y=\"82\" class=\"s2\">= Δx / h</text><text x=\"176\" y=\"110\" class=\"s2 r\">→ 줄눈 폭</text><text x=\"176\" y=\"130\" class=\"s2 r\">→ Stack 여유</text></svg>",
      "pts": [
       "바람·지진으로 위·아래층 수평 어긋남",
       "층간변위 = Δx / h → 줄눈 폭·Stack 여유",
       "풍압↑ → 기압차가 줄눈에 물을 밂"
      ]
     },
     {
      "t": "Outrigger층: N+1층 역시공",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"40\" y=\"8\" width=\"56\" height=\"136\" class=\"bx\"/><path d=\"M40 30 H96 M40 52 H96 M40 98 H96 M40 120 H96\" class=\"ln2 dash\"/><rect x=\"40\" y=\"74\" width=\"56\" height=\"14\" class=\"conc\"/><rect x=\"40\" y=\"60\" width=\"56\" height=\"14\" class=\"rd\"/><line x1=\"104\" y1=\"140\" x2=\"104\" y2=\"96\" class=\"ar\"/><line x1=\"104\" y1=\"54\" x2=\"104\" y2=\"14\" class=\"ar\"/><text x=\"112\" y=\"70\" class=\"s2 r\">N+1 역시공</text><text x=\"112\" y=\"88\" class=\"s2\">N Outrigger층</text><text x=\"150\" y=\"104\" class=\"s2\">① 피스 고정</text><text x=\"150\" y=\"123\" class=\"s2\">② 트랜섬 → ③ 커버</text><text x=\"150\" y=\"142\" class=\"s2\">전용 장비(흡착판)</text></svg>",
      "pts": [
       "골조 지연·기계실 장비 반입 → CW 지연",
       "Stack Joint 특성상 N+1층도 비워 둠",
       "역시공 순서 어긋나면 이음 단절"
      ]
     },
     {
      "t": "요인별 4갈래",
      "box": [
       {
        "h": "설계·재료",
        "k": [
         "풍압 과소·Closed 단독",
         "배수경로 누락·Gasket 들뜸"
        ]
       },
       {
        "h": "시공·관리",
        "k": [
         "3면 접착·Splice 누락·우천",
         "Weep 막힘·노후 방치"
        ]
       }
      ],
      "to": "설계 결함은 Shop Dwg에서, 시공 결함은 설치검사에서 거름"
     }
    ]
   },
   {
    "h": "방지대책 (설계단계·시공단계)",
    "subs": [
     {
      "t": "설계: Fastener 이동점·층간 기밀",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"40\" y=\"6\" width=\"12\" height=\"140\" class=\"bx\"/><rect x=\"110\" y=\"30\" width=\"180\" height=\"14\" class=\"conc\"/><rect x=\"110\" y=\"110\" width=\"180\" height=\"14\" class=\"conc\"/><path d=\"M52 24 H120 V30 M52 104 H120 V110\" class=\"ln\"/><line x1=\"76\" y1=\"100\" x2=\"96\" y2=\"100\" class=\"rd\"/><rect x=\"53\" y=\"32\" width=\"56\" height=\"10\" class=\"bx3\"/><rect x=\"53\" y=\"112\" width=\"56\" height=\"10\" class=\"bx3\"/><line x1=\"26\" y1=\"70\" x2=\"26\" y2=\"40\" class=\"ar\"/><line x1=\"26\" y1=\"70\" x2=\"26\" y2=\"100\" class=\"ar\"/><text x=\"130\" y=\"20\" class=\"s2\">고정점: 자중 지지</text><text x=\"130\" y=\"100\" class=\"s2 r\">이동점: 스테인리스판</text><text x=\"160\" y=\"72\" class=\"s2\">틈 = 내화·기밀채움</text><text x=\"58\" y=\"146\" class=\"s2\">신축·변위</text></svg>",
      "pts": [
       "고정점 자중 지지, 이동점 스테인리스판 미끄럼",
       "열신축 +82~−18℃, 실링 팽창률 25% 이하",
       "슬래브 틈 내화·기밀채움 → 연돌 기류 차단"
      ]
     },
     {
      "t": "설계: 풍동실험·등압·배수",
      "fig": "<svg viewBox=\"0 0 300 150\"><path d=\"M60 10 H150 V60 H100 V100 H60 Z\" class=\"bx\"/><path d=\"M60 116 L120 104 V70 H180 V146 H60 Z\" class=\"bx\"/><rect x=\"126\" y=\"60\" width=\"20\" height=\"10\" class=\"rd\"/><line x1=\"14\" y1=\"108\" x2=\"80\" y2=\"108\" class=\"ar\"/><line x1=\"196\" y1=\"70\" x2=\"196\" y2=\"104\" class=\"ld\"/><text x=\"14\" y=\"96\" class=\"s2\">Po</text><text x=\"104\" y=\"90\" class=\"b\">Pc</text><text x=\"158\" y=\"52\" class=\"s2 r\">기밀재</text><text x=\"204\" y=\"92\" class=\"s2\">물턱 H</text><text x=\"204\" y=\"110\" class=\"s2 r\">60mm↑</text><text x=\"196\" y=\"140\" class=\"s2\">Pipe 8mm↑</text></svg>",
      "pts": [
       "풍동실험 모형 1/400~1/600 → 외장 풍하중",
       "등압 Po≈Pc, 물턱 60mm 이상",
       "Closed 부위 배수 Pipe 안지름 8mm 이상"
      ]
     },
     {
      "t": "시공: 설치검사·Stack Joint",
      "steps": [
       "반입: Weep·Baffle Sponge",
       "설치검사: Bolt·Shim·Isolator",
       "Splice 실링 후 끼움",
       "실링 → 3일 양생"
      ],
      "pts": [
       "강설·강우·저온·젖은 바탕 실링 금지",
       "역시공층 별도 검측 기록"
      ]
     }
    ]
   },
   {
    "h": "성능 검증·원인-대책 매칭",
    "subs": [
     {
      "t": "시공 전·중·후 시험",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"8\" y=\"30\" width=\"84\" height=\"44\" class=\"bx3\"/><rect x=\"108\" y=\"30\" width=\"84\" height=\"44\" class=\"bx3\"/><rect x=\"208\" y=\"30\" width=\"84\" height=\"44\" class=\"bx3\"/><line x1=\"92\" y1=\"52\" x2=\"106\" y2=\"52\" class=\"ar\"/><line x1=\"192\" y1=\"52\" x2=\"206\" y2=\"52\" class=\"ar\"/><text x=\"50\" y=\"57\" text-anchor=\"middle\" class=\"b\">Mock-up</text><text x=\"150\" y=\"57\" text-anchor=\"middle\" class=\"b\">Field Test</text><text x=\"250\" y=\"57\" text-anchor=\"middle\" class=\"b\">BMU 점검</text><text x=\"50\" y=\"20\" text-anchor=\"middle\" class=\"s2\">시공 전</text><text x=\"150\" y=\"20\" text-anchor=\"middle\" class=\"s2\">시공 중</text><text x=\"250\" y=\"20\" text-anchor=\"middle\" class=\"s2\">시공 후</text><text x=\"50\" y=\"96\" text-anchor=\"middle\" class=\"s2\">2개층 3 span</text><text x=\"50\" y=\"114\" text-anchor=\"middle\" class=\"s2\">3.4L 15분</text><text x=\"50\" y=\"132\" text-anchor=\"middle\" class=\"s2\">15mL 이하</text><text x=\"150\" y=\"96\" text-anchor=\"middle\" class=\"s2\">AAMA 503</text><text x=\"150\" y=\"114\" text-anchor=\"middle\" class=\"s2\">501.2</text><text x=\"150\" y=\"132\" text-anchor=\"middle\" class=\"s2\">하부→상부</text><text x=\"250\" y=\"96\" text-anchor=\"middle\" class=\"s2\">실링 열화</text><text x=\"250\" y=\"114\" text-anchor=\"middle\" class=\"s2\">제거 후</text><text x=\"250\" y=\"132\" text-anchor=\"middle\" class=\"s2\">Primer 재시공</text></svg>",
      "pts": [
       "Mock-up 2개층 3 span, 3.4L/m²·min 15분",
       "Field Test 1개층 3개 커튼월·AAMA 503",
       "불합격 → 보수·재시험 → 남은 층 반영"
      ]
     },
     {
      "t": "원인-대책 매칭",
      "box": [
       {
        "h": "고층·중간층",
        "k": [
         "풍압·변위 → 풍동·이동점",
         "역시공 → 전용 장비·순서"
        ]
       },
       {
        "h": "저층·줄눈",
        "k": [
         "연돌 → 층간 기밀·내화",
         "3면 접착 → 2면 접착·검사"
        ]
       }
      ],
      "to": "구간별 원인마다 대책과 확인 시험을 하나씩 짝"
     }
    ]
   }
  ],
  "end": "초고층 커튼월 누수는 고층부 풍압·변위, Outrigger층 역시공, 저층부 연돌효과처럼 높이마다 원인이 다르므로 구간별 대책을 세우고 풍동실험–Mock-up–Field Test 정지점과 BMU 점검으로 관리"
 },
 {
  "no": 1821,
  "topic": "조인트 누수",
  "ss": 61,
  "q": "커튼월 조인트의 유형과 누수원인 및 방지대책에 대하여 설명하시오",
  "src": "합격자 답안 구성 참고 (구성: 일반사항·요구성능 → 조인트 유형 Closed·Open → 누수원인 역학적·재료시공적·환경관리적 → 방지대책 접합부 구조 개선·Sealant 기준·검사 → 결론)",
  "tip": "요구성능 → 유형(Closed 틈·Open 힘) → 원인(역학 6요인·재료시공·환경관리) → 대책(구조 개선 6칸·2면 접착). 6mm·2:1·60mm",
  "key": [
   "요구성능 6(변위·풍압·오차)",
   "Closed: 1차·2차 Seal",
   "Open: 등압 Po≈Pc",
   "물턱 60mm↑·Pipe 8mm↑",
   "이동력 6요인",
   "3면 접착 → 파단",
   "물끊기·Air Pocket·미로",
   "A 6mm↑·A:B 2:1·B≤12",
   "실링 3일 양생",
   "Mock-up·정기점검"
  ],
  "wwh": [
   "Unit·부재 사이 줄눈의 유형과 누수",
   "움직임·물을 함께 받아 누수 최다",
   "구조 개선·2면 접착·Mock-up·점검"
  ],
  "flow": [
   "요구성능 확인",
   "유형 선정",
   "접합부 상세",
   "실링재·줄눈 치수",
   "실링 시공·양생",
   "Mock-up·점검"
  ],
  "figT": "누수 3요소를 끊는 조인트 유형",
  "svg": "<svg viewBox=\"0 0 480 280\"><text x=\"30\" y=\"22\" class=\"b\">누수 3요소</text><text x=\"160\" y=\"22\" class=\"b\">끊는 방법(조인트 유형)</text><rect x=\"30\" y=\"36\" width=\"70\" height=\"50\" class=\"bx3\"/><text x=\"65\" y=\"67\" text-anchor=\"middle\" class=\"b\">물</text><line x1=\"100\" y1=\"61\" x2=\"156\" y2=\"61\" class=\"ar\"/><rect x=\"160\" y=\"36\" width=\"200\" height=\"50\" class=\"bx\"/><text x=\"172\" y=\"58\" class=\"b\">배수 처리</text><text x=\"172\" y=\"78\" class=\"s2\">Weep·Baffle·Pipe 8mm↑</text><rect x=\"30\" y=\"110\" width=\"70\" height=\"50\" class=\"bx\"/><text x=\"65\" y=\"141\" text-anchor=\"middle\" class=\"b\">틈</text><line x1=\"100\" y1=\"135\" x2=\"156\" y2=\"135\" class=\"ar\"/><rect x=\"160\" y=\"110\" width=\"200\" height=\"50\" class=\"bx\"/><text x=\"172\" y=\"132\" class=\"b\">Closed Joint</text><text x=\"172\" y=\"152\" class=\"s2\">1차·2차 Seal</text><rect x=\"30\" y=\"184\" width=\"70\" height=\"50\" class=\"bx2\"/><text x=\"65\" y=\"215\" text-anchor=\"middle\" class=\"b\">힘</text><line x1=\"100\" y1=\"209\" x2=\"156\" y2=\"209\" class=\"ar\"/><rect x=\"160\" y=\"184\" width=\"200\" height=\"50\" class=\"bx\"/><text x=\"172\" y=\"206\" class=\"b\">Open Joint</text><text x=\"172\" y=\"226\" class=\"s2\">등압 Po≈Pc·물턱 60mm↑</text><text x=\"372\" y=\"86\" class=\"s2 r\">하나만</text><text x=\"372\" y=\"106\" class=\"s2 r\">끊어도</text><text x=\"372\" y=\"126\" class=\"s2 r\">누수 0</text><text x=\"240\" y=\"272\" text-anchor=\"middle\" class=\"b\">고층·강풍은 Closed 단독보다 Open + 배수 조합</text></svg>",
  "read": "물 → 배수 처리, 틈 → Closed Joint(실링), 힘 → Open Joint(등압): 하나만 끊어도 누수 0",
  "code": "요구 6(물2·움3·오차1) / Closed 틈·Open 힘 / 원인 6칸 = 대책 6칸 / 6·2:1·12·60·8",
  "ov": [
   "① 조인트는 공장 부재를 현장에서 잇는 줄눈, 변위·풍압·오차를 받으며 물을 막아야 함",
   "② 유형은 Closed(틈 차단)·Open(힘 제거), 원인은 역학·재료시공·환경관리로 나눠 대책 짝"
  ],
  "tree": {
   "h": "누수원인 3갈래",
   "cols": [
    {
     "h": "역학적",
     "k": [
      "중력·표면장력·모세관",
      "운동에너지·기압차·기류",
      "이음 방향·물끊기 누락"
     ]
    },
    {
     "h": "재료·시공적",
     "k": [
      "3면 접착·실링재 오선정",
      "Gasket 코너 들뜸",
      "Splice Sleeve 누락"
     ]
    },
    {
     "h": "환경·관리적",
     "k": [
      "자외선·온도 노후",
      "우천 시공 → 접착 불량",
      "Weep 막힘·점검 누락"
     ]
    }
   ],
   "to": "역학 원인은 모양으로, 재료·시공 원인은 기준·검사로, 관리 원인은 점검으로"
  },
  "blocks": [
   {
    "h": "일반사항·조인트 유형",
    "subs": [
     {
      "t": "조인트 요구성능 6",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"110\" y=\"55\" width=\"80\" height=\"40\" class=\"bx3\"/><text x=\"150\" y=\"80\" text-anchor=\"middle\" class=\"b\">조인트</text><text x=\"16\" y=\"30\" class=\"s2\">① 우수 침투</text><line x1=\"100\" y1=\"26\" x2=\"110\" y2=\"75\" class=\"ld\"/><text x=\"16\" y=\"80\" class=\"s2\">② 수밀</text><line x1=\"100\" y1=\"76\" x2=\"110\" y2=\"75\" class=\"ld\"/><text x=\"16\" y=\"130\" class=\"s2 r\">③ 층간변위</text><line x1=\"100\" y1=\"126\" x2=\"110\" y2=\"75\" class=\"ld\"/><text x=\"196\" y=\"30\" class=\"s2\">④ 내풍압</text><line x1=\"190\" y1=\"26\" x2=\"190\" y2=\"75\" class=\"ld\"/><text x=\"196\" y=\"80\" class=\"s2\">⑤ 신축</text><line x1=\"190\" y1=\"76\" x2=\"190\" y2=\"75\" class=\"ld\"/><text x=\"196\" y=\"130\" class=\"s2\">⑥ 오차</text><line x1=\"190\" y1=\"126\" x2=\"190\" y2=\"75\" class=\"ld\"/></svg>",
      "pts": [
       "물 막기: 우수 침투 방지·수밀성",
       "움직임: 층간변위·내풍압·열팽창 신축 흡수",
       "제작·설치 오차를 줄눈 폭으로 흡수"
      ]
     },
     {
      "t": "Closed Joint ↔ Open Joint",
      "fig": "<svg viewBox=\"0 0 300 150\"><text x=\"10\" y=\"16\" class=\"b\">Closed</text><text x=\"160\" y=\"16\" class=\"b\">Open</text><line x1=\"150\" y1=\"6\" x2=\"150\" y2=\"146\" class=\"ld dash\"/><rect x=\"40\" y=\"24\" width=\"50\" height=\"50\" class=\"bx\"/><rect x=\"40\" y=\"84\" width=\"50\" height=\"56\" class=\"bx\"/><rect x=\"40\" y=\"74\" width=\"8\" height=\"10\" class=\"rd\"/><circle cx=\"84\" cy=\"79\" r=\"5\" class=\"ln\"/><path d=\"M60 84 V104 L30 114\" class=\"bl\"/><text x=\"94\" y=\"132\" class=\"s2\">Pipe 8mm↑</text><path d=\"M180 24 H250 V70 H200 V100 H180 Z\" class=\"bx\"/><path d=\"M180 116 L220 108 V80 H280 V146 H180 Z\" class=\"bx\"/><rect x=\"226\" y=\"70\" width=\"18\" height=\"10\" class=\"rd\"/><line x1=\"156\" y1=\"108\" x2=\"196\" y2=\"108\" class=\"ar\"/><text x=\"158\" y=\"96\" class=\"s2\">Po</text><text x=\"204\" y=\"94\" class=\"s2\">Pc</text><text x=\"256\" y=\"60\" class=\"s2 r\">기밀재</text><text x=\"230\" y=\"128\" class=\"s2\">물턱</text><text x=\"230\" y=\"142\" class=\"s2\">60mm↑</text></svg>",
      "pts": [
       "Closed: 1차 Seal → 배수로(Pipe 8mm↑) → 2차 Gasket",
       "Open: 외기도입구 → 등압공간 Po≈Pc → 기밀재",
       "Open 물턱 60mm↑, 약점은 기밀층 단절"
      ]
     }
    ]
   },
   {
    "h": "누수원인 (역학적·재료시공·환경관리)",
    "subs": [
     {
      "t": "역학적: 이동력 6요인",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"4\" y=\"4\" width=\"95\" height=\"69\" class=\"ln2 dash\"/><path d=\"M44 10 H92 V38 L44 30 Z M44 36 L92 44 V56 H44 Z\" class=\"bx\"/><line x1=\"12\" y1=\"30\" x2=\"88\" y2=\"42\" class=\"ar\"/><text x=\"52\" y=\"70\" text-anchor=\"middle\" class=\"s2\">① 중력</text><rect x=\"103\" y=\"4\" width=\"95\" height=\"69\" class=\"ln2 dash\"/><rect x=\"143\" y=\"10\" width=\"48\" height=\"22\" class=\"bx\"/><rect x=\"143\" y=\"40\" width=\"48\" height=\"16\" class=\"bx\"/><line x1=\"111\" y1=\"36.0\" x2=\"187\" y2=\"36.0\" class=\"ar\"/><text x=\"151\" y=\"70\" text-anchor=\"middle\" class=\"s2\">② 표면장력</text><rect x=\"202\" y=\"4\" width=\"95\" height=\"69\" class=\"ln2 dash\"/><rect x=\"242\" y=\"10\" width=\"48\" height=\"22\" class=\"bx\"/><rect x=\"242\" y=\"34\" width=\"48\" height=\"22\" class=\"bx\"/><line x1=\"210\" y1=\"33.0\" x2=\"286\" y2=\"33.0\" class=\"ar\"/><text x=\"250\" y=\"70\" text-anchor=\"middle\" class=\"s2\">③ 모세관</text><rect x=\"4\" y=\"77\" width=\"95\" height=\"69\" class=\"ln2 dash\"/><rect x=\"44\" y=\"83\" width=\"48\" height=\"22\" class=\"bx\"/><rect x=\"44\" y=\"113\" width=\"48\" height=\"16\" class=\"bx\"/><line x1=\"12\" y1=\"109.0\" x2=\"88\" y2=\"109.0\" class=\"ar\"/><text x=\"52\" y=\"143\" text-anchor=\"middle\" class=\"s2\">④ 운동에너지</text><rect x=\"103\" y=\"77\" width=\"95\" height=\"69\" class=\"ln2 dash\"/><rect x=\"143\" y=\"83\" width=\"48\" height=\"22\" class=\"bx\"/><rect x=\"143\" y=\"113\" width=\"48\" height=\"16\" class=\"bx\"/><line x1=\"143\" y1=\"109.0\" x2=\"191\" y2=\"109.0\" class=\"rd\"/><line x1=\"111\" y1=\"109.0\" x2=\"187\" y2=\"109.0\" class=\"ar\"/><text x=\"151\" y=\"143\" text-anchor=\"middle\" class=\"s2\">⑤ 기압차</text><rect x=\"202\" y=\"77\" width=\"95\" height=\"69\" class=\"ln2 dash\"/><rect x=\"242\" y=\"83\" width=\"48\" height=\"22\" class=\"bx\"/><rect x=\"242\" y=\"113\" width=\"48\" height=\"16\" class=\"bx\"/><line x1=\"210\" y1=\"109.0\" x2=\"286\" y2=\"109.0\" class=\"ar\"/><text x=\"250\" y=\"143\" text-anchor=\"middle\" class=\"s2\">⑥ 기류</text></svg>",
      "pts": [
       "형상 힘: 중력·표면장력·모세관",
       "압력 힘: 운동에너지·기압차·기류",
       "바람 셀수록 압력 힘이 지배"
      ]
     },
     {
      "t": "재료·시공적",
      "box": [
       {
        "h": "Sealant",
        "k": [
         "3면 접착(Backer 누락)",
         "실링재 오선정·폭 부족"
        ]
       },
       {
        "h": "C/W 자재",
        "k": [
         "Gasket 코너 들뜸",
         "Splice 누락·조립 오차"
        ]
       }
      ],
      "to": "줄눈 폭 < 변위·신축량 → 팽창률 25% 초과"
     },
     {
      "t": "환경·관리적",
      "pts": [
       "자외선·온도 변화로 실링 노후",
       "강우·저온·젖은 바탕 실링 → 접착 불량",
       "Weep Hole 막힘·정기점검 누락"
      ]
     }
    ]
   },
   {
    "h": "방지대책 (구조 개선·Sealant·검사)",
    "subs": [
     {
      "t": "접합부 구조 개선 6칸",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"4\" y=\"4\" width=\"95\" height=\"69\" class=\"ln2 dash\"/><path d=\"M44 10 H92 V28 L44 36 Z M44 42 L92 34 V56 H44 Z\" class=\"bx\"/><line x1=\"88\" y1=\"34\" x2=\"18\" y2=\"48\" class=\"ar\"/><text x=\"52\" y=\"70\" text-anchor=\"middle\" class=\"s2\">① 하향 경사</text><rect x=\"103\" y=\"4\" width=\"95\" height=\"69\" class=\"ln2 dash\"/><rect x=\"143\" y=\"10\" width=\"48\" height=\"22\" class=\"bx\"/><rect x=\"143\" y=\"40\" width=\"48\" height=\"16\" class=\"bx\"/><line x1=\"147\" y1=\"34\" x2=\"137\" y2=\"54\" class=\"ar\"/><text x=\"151\" y=\"70\" text-anchor=\"middle\" class=\"s2\">② 물끊기</text><rect x=\"202\" y=\"4\" width=\"95\" height=\"69\" class=\"ln2 dash\"/><rect x=\"242\" y=\"10\" width=\"48\" height=\"22\" class=\"bx\"/><rect x=\"242\" y=\"40\" width=\"48\" height=\"16\" class=\"bx\"/><circle cx=\"272\" cy=\"36.0\" r=\"6\" class=\"ln\"/><text x=\"250\" y=\"70\" text-anchor=\"middle\" class=\"s2\">③ Air Pocket</text><rect x=\"4\" y=\"77\" width=\"95\" height=\"69\" class=\"ln2 dash\"/><rect x=\"44\" y=\"83\" width=\"48\" height=\"22\" class=\"bx\"/><rect x=\"44\" y=\"113\" width=\"48\" height=\"16\" class=\"bx\"/><path d=\"M44 109.0 H60 V101.0 H74 V109.0\" class=\"ln\"/><line x1=\"12\" y1=\"109.0\" x2=\"40\" y2=\"109.0\" class=\"ar\"/><text x=\"52\" y=\"143\" text-anchor=\"middle\" class=\"s2\">④ 미로형</text><rect x=\"103\" y=\"77\" width=\"95\" height=\"69\" class=\"ln2 dash\"/><rect x=\"143\" y=\"83\" width=\"48\" height=\"22\" class=\"bx\"/><rect x=\"143\" y=\"113\" width=\"48\" height=\"16\" class=\"bx\"/><rect x=\"185\" y=\"105\" width=\"6\" height=\"8\" class=\"rd\"/><line x1=\"111\" y1=\"109.0\" x2=\"139\" y2=\"109.0\" class=\"ar\"/><text x=\"151\" y=\"143\" text-anchor=\"middle\" class=\"s2\">⑤ 등압</text><rect x=\"202\" y=\"77\" width=\"95\" height=\"69\" class=\"ln2 dash\"/><rect x=\"242\" y=\"83\" width=\"48\" height=\"22\" class=\"bx\"/><rect x=\"242\" y=\"113\" width=\"48\" height=\"16\" class=\"bx\"/><rect x=\"284\" y=\"105\" width=\"6\" height=\"8\" class=\"bx2\"/><line x1=\"210\" y1=\"109.0\" x2=\"280\" y2=\"109.0\" class=\"ar\"/><text x=\"250\" y=\"143\" text-anchor=\"middle\" class=\"s2\">⑥ 기밀층</text></svg>",
      "pts": [
       "① 외부 하향 경사 ② 물끊기 ③ Air Pocket",
       "④ 미로·Baffle ⑤ 등압 Po≈Pc ⑥ 기밀층 연속",
       "원인 6칸과 같은 자리·같은 번호"
      ]
     },
     {
      "t": "Sealant 2면 접착·치수",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"14\" y=\"30\" width=\"28\" height=\"90\" class=\"conc\"/><rect x=\"64\" y=\"30\" width=\"28\" height=\"90\" class=\"conc\"/><rect x=\"42\" y=\"70\" width=\"22\" height=\"50\" class=\"conc\"/><rect x=\"42\" y=\"30\" width=\"22\" height=\"40\" class=\"bx2\"/><path d=\"M46 36 L56 46 L48 56 L58 66\" class=\"rd\"/><rect x=\"118\" y=\"30\" width=\"28\" height=\"90\" class=\"conc\"/><rect x=\"168\" y=\"30\" width=\"28\" height=\"90\" class=\"conc\"/><path d=\"M146 30 Q157 40 168 30 V46 Q157 40 146 46 Z\" class=\"bx2\"/><circle cx=\"157\" cy=\"54\" r=\"8\" class=\"ln\"/><line x1=\"146\" y1=\"20\" x2=\"168\" y2=\"20\" class=\"ld\"/><text x=\"112\" y=\"12\" class=\"s2\">A 6mm↑ · A:B 2:1 · B≤12</text><rect x=\"226\" y=\"20\" width=\"12\" height=\"100\" class=\"conc\"/><rect x=\"238\" y=\"108\" width=\"56\" height=\"12\" class=\"conc\"/><path d=\"M238 82 L264 108 L238 108 Z\" class=\"bx2\"/><line x1=\"238\" y1=\"108\" x2=\"264\" y2=\"108\" class=\"rd dash\"/><text x=\"53\" y=\"140\" text-anchor=\"middle\" class=\"s2 r\">3면 접착(파단)</text><text x=\"157\" y=\"140\" text-anchor=\"middle\" class=\"s2\">2면 접착</text><text x=\"250\" y=\"140\" text-anchor=\"middle\" class=\"s2\">Bond Breaker</text></svg>",
      "pts": [
       "Backer Rod·Bond Breaker로 2면 접착",
       "A·C 6mm↑, A:B 2:1, B 12mm 이하",
       "청소 → Primer → 충전 → 3일 양생"
      ]
     },
     {
      "t": "검사·관리",
      "pts": [
       "Mock-up 2개층 3 span으로 수밀 확인",
       "Field Test AAMA 503·501.2 하부→상부",
       "열화 실링 제거 후 Primer부터 재시공"
      ]
     }
    ]
   }
  ],
  "end": "커튼월 조인트 누수는 틈과 힘을 함께 다스려야 하므로 Closed 실링 한 겹이 아닌 등압·배수를 겹친 접합부 구조와 2면 접착 기준으로 막고, Mock-up–Field Test와 정기점검으로 관리"
 }
];
add.forEach(function (it) { var i = g.items.findIndex(function (x) { return x.no === it.no; }); if (i >= 0) g.items[i] = it; else g.items.push(it); });
})();
