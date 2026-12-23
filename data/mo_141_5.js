// 141회 모의고사 5주차 최적 답안 (콘크리트 타설·압송관·막힘·표면결함·초기균열·Bleeding·폭렬·노출콘크리트)
// 근거: 서술100 No.30·31·33·34·35·40·41 + 스터디 1304·1401·1402·1403·1709·2105·2216·2233 (수치는 근거 답안에 있는 것만)
window.MO = window.MO || {};
window.MO['141-5'] = {
 "title": "141회 모의고사 5주차",
 "items": [
  {
   "ss": 30,
   "figT": "초고층 압송 System (펌프 → 수직관 → CPB)",
   "svg": "<svg viewBox=\"0 0 480 280\"><line class=\"ln\" x1=\"10\" y1=\"258\" x2=\"470\" y2=\"258\"/><rect class=\"bx\" x=\"24\" y=\"226\" width=\"70\" height=\"32\"/><path class=\"rd\" d=\"M94 244 H170 V44\"/><rect class=\"bx2\" x=\"134\" y=\"236\" width=\"12\" height=\"16\"/><path class=\"ln2\" d=\"M150 218 H400 M150 178 H400 M150 138 H400 M150 98 H400 M150 58 H400 M400 58 V258\"/><rect class=\"bx3\" x=\"260\" y=\"58\" width=\"60\" height=\"40\"/><path class=\"ln\" d=\"M170 44 V30 H320 V54\"/><text class=\"b\" x=\"10\" y=\"20\">[단면도] 초고층 압송 System</text><text class=\"s2\" x=\"59\" y=\"218\" text-anchor=\"middle\">고압 펌프</text><text class=\"n\" x=\"59\" y=\"200\" text-anchor=\"middle\">①</text><text class=\"s2\" x=\"140\" y=\"276\" text-anchor=\"middle\">Shut-off 밸브</text><text class=\"s2\" x=\"178\" y=\"160\">수직관 각 층 고정</text><text class=\"n\" x=\"190\" y=\"124\" text-anchor=\"middle\">②</text><text class=\"s2\" x=\"326\" y=\"46\">CPB</text><text class=\"n\" x=\"372\" y=\"46\" text-anchor=\"middle\">③</text><text class=\"s2\" x=\"290\" y=\"84\" text-anchor=\"middle\">ACS</text><text class=\"s2\" x=\"406\" y=\"120\">타설 구획</text><text class=\"s2\" x=\"406\" y=\"140\">수직→수평</text></svg>",
   "read": "①고압 펌프 능력 ≥ 압송부하×1.25 → ②수직관을 각 층 Slab에 고정, 하부 Shut-off → ③CPB로 구획별 분배 타설",
   "wwh": [
    "초고층 고압·장거리 압송 타설",
    "막힘·품질 변동·고소작업 위험",
    "타설 전 검증 + 부하 산정 장비 선정"
   ],
   "no": 511,
   "topic": "타설 전 관리·압송장비 선정",
   "q": "초고층 건축물의 콘크리트공사에서 타설 전 관리사항과 압송장비 선정방안에 대하여 설명하시오.",
   "tip": "대제목 2개(타설 전 관리사항 / 압송장비 선정방안) 그대로 + 펌프 능력 1.25배·관경 100·125A·3개층 동바리",
   "key": [
    "고압 콘크리트 펌프",
    "Mock-up Test",
    "타설 구획·순서",
    "하부 3개층 동바리",
    "압송부하·수평환산길이",
    "펌프 능력 ×1.25",
    "관경 100·125A",
    "CPB·ACS"
   ],
   "flow": [
    "타설 특성 분석",
    "배합·Mock-up",
    "압송부하 산정",
    "펌프·배관 선정",
    "비상 대응"
   ],
   "code": "타설 전 “배·목·계·구·수·안” / 장비 “부하→펌프(×1.25)→배관(125A)→CPB”",
   "ov": [
    "① 초고층 타설은 장거리·고압 압송과 고소작업이 복합되어 막힘·품질 변동 위험이 큼",
    "② 타설 전 배합·Mock-up·구획을 검증하고 압송부하로 펌프·배관·CPB 선정"
   ],
   "tree": {
    "h": "관리 구분",
    "cols": [
     {
      "h": "타설 전 관리",
      "k": [
       "배합·Mock-up",
       "타설계획·구획",
       "구조·동바리"
      ]
     },
     {
      "h": "압송장비 선정",
      "k": [
       "압송부하 산정",
       "펌프 능력 1.25배",
       "배관 125A·고정"
      ]
     },
     {
      "h": "비상·운용",
      "k": [
       "Shut-off 밸브",
       "선송 Mortar",
       "압력 모니터링"
      ]
     }
    ],
    "to": "부하 산정 → 장비 선정 → 비상 대응으로 연속타설"
   },
   "blocks": [
    {
     "h": "타설 전 관리사항",
     "subs": [
      {
       "t": "배합·Mock-up Test",
       "box": [
        {
         "h": "배합",
         "k": [
          "고강도·고유동",
          "Slump Flow·온도·응결"
         ]
        },
        {
         "h": "Mock-up",
         "k": [
          "실제 높이·배관 압송",
          "압력·품질 변화 확인"
         ]
        }
       ],
       "to": "장비·압송성 사전 검증"
      },
      {
       "t": "타설 구획·순서",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"bx3\" x=\"20\" y=\"30\" width=\"180\" height=\"96\"/><path class=\"ln2 dash\" d=\"M80 30 V126 M140 30 V126\"/><line class=\"ar\" x1=\"190\" y1=\"118\" x2=\"30\" y2=\"118\"/><rect class=\"bx\" x=\"214\" y=\"94\" width=\"30\" height=\"30\"/><text class=\"s2\" x=\"8\" y=\"14\">[평면도] 타설 구획·순서</text><text class=\"s2\" x=\"50\" y=\"80\" text-anchor=\"middle\">구획1</text><text class=\"s2\" x=\"110\" y=\"80\" text-anchor=\"middle\">구획2</text><text class=\"s2\" x=\"170\" y=\"80\" text-anchor=\"middle\">구획3</text><text class=\"s2\" x=\"229\" y=\"88\" text-anchor=\"middle\">펌프</text><text class=\"s2 r\" x=\"150\" y=\"146\" text-anchor=\"middle\">먼 곳 → 가까운 곳</text></svg>",
       "pts": [
        "구획 작을수록 품질·공정 유리",
        "먼 곳 → 가까운 곳, 수직 → 수평"
       ]
      },
      {
       "t": "구조·동바리 검토",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"30\" y=\"24\" width=\"180\" height=\"10\"/><rect class=\"conc\" x=\"30\" y=\"64\" width=\"180\" height=\"8\"/><rect class=\"conc\" x=\"30\" y=\"100\" width=\"180\" height=\"8\"/><path class=\"ln\" d=\"M60 34 V64 M120 34 V64 M180 34 V64 M60 72 V100 M120 72 V100 M180 72 V100 M60 108 V136 M120 108 V136 M180 108 V136\"/><line class=\"ln\" x1=\"20\" y1=\"136\" x2=\"220\" y2=\"136\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 동바리 존치</text><text class=\"s2\" x=\"224\" y=\"32\">타설층</text><text class=\"s2\" x=\"224\" y=\"72\">하부 1층</text><text class=\"s2\" x=\"224\" y=\"108\">하부 2·3층</text><text class=\"s2 r\" x=\"120\" y=\"146\" text-anchor=\"middle\">하부 3개층 존치</text></svg>",
       "pts": [
        "반복 타설하중 검토",
        "하부 3개층 동바리 존치"
       ]
      },
      {
       "t": "공급-압송-타설 연계",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"bx\" x=\"14\" y=\"60\" width=\"60\" height=\"34\"/><rect class=\"bx2\" x=\"118\" y=\"60\" width=\"60\" height=\"34\"/><rect class=\"bx3\" x=\"222\" y=\"60\" width=\"64\" height=\"34\"/><line class=\"ar\" x1=\"76\" y1=\"77\" x2=\"116\" y2=\"77\"/><line class=\"ar\" x1=\"180\" y1=\"77\" x2=\"220\" y2=\"77\"/><text class=\"s2\" x=\"8\" y=\"14\">[계통도] 공급-압송-타설</text><text class=\"s2\" x=\"44\" y=\"82\" text-anchor=\"middle\">레미콘</text><text class=\"s2\" x=\"148\" y=\"82\" text-anchor=\"middle\">펌프</text><text class=\"s2\" x=\"254\" y=\"82\" text-anchor=\"middle\">타설</text><text class=\"s2 r\" x=\"150\" y=\"126\" text-anchor=\"middle\">25℃↑ 1.5h · 미만 2h</text></svg>",
       "pts": [
        "레미콘 Batch 위치·운반시간",
        "Cold Joint 방지 계획"
       ]
      }
     ]
    },
    {
     "h": "압송장비 선정방안",
     "subs": [
      {
       "t": "압송부하 산정",
       "steps": [
        "배관계획(수평환산길이)",
        "압력손실 × 환산길이 + 위치압",
        "수직 1m ≒ 수평 4m (100A)"
       ]
      },
      {
       "t": "펌프 능력 선정",
       "fig": "<svg viewBox=\"0 0 300 150\"><line class=\"ln\" x1=\"8\" y1=\"134\" x2=\"292\" y2=\"134\"/><rect class=\"bx\" x=\"18\" y=\"110\" width=\"52\" height=\"24\"/><path class=\"rd\" d=\"M70 124 H150 V30\"/><path class=\"ln2\" d=\"M120 106 H200 M120 82 H200 M120 58 H200 M120 34 H200\"/><path class=\"ln\" d=\"M150 30 V20 H236 V40\"/><rect class=\"bx2\" x=\"96\" y=\"118\" width=\"10\" height=\"12\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 압송 계통</text><text class=\"s2\" x=\"44\" y=\"104\" text-anchor=\"middle\">고압 펌프</text><text class=\"s2\" x=\"101\" y=\"148\" text-anchor=\"middle\">Shut-off</text><text class=\"s2\" x=\"206\" y=\"72\">수직관 고정</text><text class=\"s2\" x=\"242\" y=\"36\">CPB</text><text class=\"s2 r\" x=\"292\" y=\"124\" text-anchor=\"end\">능력≥부하×1.25</text></svg>",
       "pts": [
        "펌프 능력 ≥ 압송부하 × 1.25",
        "최대 이론 토출압 80% 이하 사용"
       ]
      },
      {
       "t": "배관·관경 선정",
       "fig": "<svg viewBox=\"0 0 300 150\"><circle class=\"ln\" cx=\"70\" cy=\"80\" r=\"30\"/><circle class=\"ln\" cx=\"200\" cy=\"80\" r=\"38\"/><circle class=\"dotf\" cx=\"64\" cy=\"76\" r=\"4\"/><circle class=\"dotf\" cx=\"196\" cy=\"74\" r=\"7\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 관경 선정</text><text class=\"s2 r\" x=\"70\" y=\"132\" text-anchor=\"middle\">100mm 이상</text><text class=\"s2 r\" x=\"200\" y=\"136\" text-anchor=\"middle\">125mm 이상</text><text class=\"s2\" x=\"70\" y=\"40\" text-anchor=\"middle\">Gmax 20·25</text><text class=\"s2\" x=\"200\" y=\"32\" text-anchor=\"middle\">Gmax 40</text></svg>",
       "pts": [
        "Gmax 20·25 → 100A 이상",
        "Gmax 40 → 125A 이상"
       ]
      },
      {
       "t": "분배장비 CPB",
       "fig": "<svg viewBox=\"0 0 300 150\"><circle class=\"ln2 dash\" cx=\"120\" cy=\"80\" r=\"58\"/><rect class=\"bx\" x=\"112\" y=\"72\" width=\"16\" height=\"16\"/><path class=\"rd\" d=\"M120 80 L166 46\"/><rect class=\"bx3\" x=\"200\" y=\"60\" width=\"80\" height=\"40\"/><text class=\"s2\" x=\"8\" y=\"14\">[평면도] CPB 타설 반경</text><text class=\"s2\" x=\"120\" y=\"108\" text-anchor=\"middle\">CPB</text><text class=\"s2\" x=\"176\" y=\"40\">붐 반경</text><text class=\"s2\" x=\"240\" y=\"84\" text-anchor=\"middle\">ACS 코어</text><text class=\"s2 r\" x=\"150\" y=\"148\" text-anchor=\"middle\">코어와 함께 상승</text></svg>",
       "pts": [
        "CPB는 ACS와 함께 상승",
        "타설 반경 내 배치"
       ]
      }
     ]
    }
   ],
   "end": "초고층 타설은 배합·Mock-up·구획을 사전 검증하고 압송부하로 펌프·배관·CPB를 선정해 연속타설 확보",
   "g": "콘크리트"
  },
  {
   "ss": 30,
   "figT": "초고층 압송 System (펌프 → 수직관 → CPB)",
   "svg": "<svg viewBox=\"0 0 480 280\"><line class=\"ln\" x1=\"10\" y1=\"258\" x2=\"470\" y2=\"258\"/><rect class=\"bx\" x=\"24\" y=\"226\" width=\"70\" height=\"32\"/><path class=\"rd\" d=\"M94 244 H170 V44\"/><rect class=\"bx2\" x=\"134\" y=\"236\" width=\"12\" height=\"16\"/><path class=\"ln2\" d=\"M150 218 H400 M150 178 H400 M150 138 H400 M150 98 H400 M150 58 H400 M400 58 V258\"/><rect class=\"bx3\" x=\"260\" y=\"58\" width=\"60\" height=\"40\"/><path class=\"ln\" d=\"M170 44 V30 H320 V54\"/><text class=\"b\" x=\"10\" y=\"20\">[단면도] 초고층 압송 System</text><text class=\"s2\" x=\"59\" y=\"218\" text-anchor=\"middle\">고압 펌프</text><text class=\"n\" x=\"59\" y=\"200\" text-anchor=\"middle\">①</text><text class=\"s2\" x=\"140\" y=\"276\" text-anchor=\"middle\">Shut-off 밸브</text><text class=\"s2\" x=\"178\" y=\"160\">수직관 각 층 고정</text><text class=\"n\" x=\"190\" y=\"124\" text-anchor=\"middle\">②</text><text class=\"s2\" x=\"326\" y=\"46\">CPB</text><text class=\"n\" x=\"372\" y=\"46\" text-anchor=\"middle\">③</text><text class=\"s2\" x=\"290\" y=\"84\" text-anchor=\"middle\">ACS</text><text class=\"s2\" x=\"406\" y=\"120\">타설 구획</text><text class=\"s2\" x=\"406\" y=\"140\">수직→수평</text></svg>",
   "read": "①고압 펌프 능력 ≥ 압송부하×1.25 → ②수직관을 각 층 Slab에 고정, 하부 Shut-off → ③CPB로 구획별 분배 타설",
   "wwh": [
    "초고층 고압·장거리 압송 타설",
    "막힘·품질 변동·고소작업 위험",
    "타설 전 검증 + 부하 산정 장비 선정"
   ],
   "no": 512,
   "topic": "타설 고려사항·압송장비 운용",
   "q": "초고층 건축공사에서 콘크리트 타설 시 고려사항과 콘크리트 압송장비의 운용방법에 대하여 설명하시오.",
   "tip": "고려사항(배합·구획·운반시간·동바리) + 운용방법(선정 3단계·배관 고정·선송·압력 감시) 두 대제목",
   "key": [
    "Pumpability",
    "타설 구획·순서",
    "운반시간 1.5·2h",
    "하부 3개층 동바리",
    "장비출력 0.04×타설량×압력",
    "배관 각 층 고정",
    "선송 Mortar",
    "Shut-off·Diversion",
    "압력 모니터링"
   ],
   "flow": [
    "배합·품질 검토",
    "구획·순서 결정",
    "장비 선정",
    "배관 설치·시험압송",
    "압력 감시·비상 대응"
   ],
   "code": "고려 “배·구·운·동” / 운용 “선정·고정·선송·감시”",
   "ov": [
    "① 초고층은 고압·장거리 압송으로 압송성 저하·막힘·Cold Joint 위험이 큼",
    "② 타설 고려사항을 사전 검토하고 장비 선정·배관·선송·압력 감시로 운용"
   ],
   "tree": {
    "h": "타설 시 위험요소",
    "cols": [
     {
      "h": "재료·배합",
      "k": [
       "압송성 저하",
       "슬럼프 손실"
      ]
     },
     {
      "h": "장비·배관",
      "k": [
       "압송부하 증가",
       "배관 진동·탈락"
      ]
     },
     {
      "h": "시공·환경",
      "k": [
       "배차 지연",
       "고소·강풍"
      ]
     }
    ],
    "to": "고려사항 검토 + 장비 운용 체계로 연속타설"
   },
   "blocks": [
    {
     "h": "콘크리트 타설 시 고려사항",
     "subs": [
      {
       "t": "배합·품질",
       "box": [
        {
         "h": "배합",
         "k": [
          "고강도·고유동",
          "W/B 저감"
         ]
        },
        {
         "h": "품질",
         "k": [
          "Slump Flow·온도",
          "응결시간 관리"
         ]
        }
       ],
       "to": "압송성(Pumpability) 확보"
      },
      {
       "t": "타설 구획·순서",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"bx3\" x=\"20\" y=\"30\" width=\"180\" height=\"96\"/><path class=\"ln2 dash\" d=\"M80 30 V126 M140 30 V126\"/><line class=\"ar\" x1=\"190\" y1=\"118\" x2=\"30\" y2=\"118\"/><rect class=\"bx\" x=\"214\" y=\"94\" width=\"30\" height=\"30\"/><text class=\"s2\" x=\"8\" y=\"14\">[평면도] 타설 구획·순서</text><text class=\"s2\" x=\"50\" y=\"80\" text-anchor=\"middle\">구획1</text><text class=\"s2\" x=\"110\" y=\"80\" text-anchor=\"middle\">구획2</text><text class=\"s2\" x=\"170\" y=\"80\" text-anchor=\"middle\">구획3</text><text class=\"s2\" x=\"229\" y=\"88\" text-anchor=\"middle\">펌프</text><text class=\"s2 r\" x=\"150\" y=\"146\" text-anchor=\"middle\">먼 곳 → 가까운 곳</text></svg>",
       "pts": [
        "층별 타설량·구획 결정",
        "먼 곳 → 가까운 곳, 수직 → 수평"
       ]
      },
      {
       "t": "운반시간·연속타설",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"bx\" x=\"14\" y=\"60\" width=\"60\" height=\"34\"/><rect class=\"bx2\" x=\"118\" y=\"60\" width=\"60\" height=\"34\"/><rect class=\"bx3\" x=\"222\" y=\"60\" width=\"64\" height=\"34\"/><line class=\"ar\" x1=\"76\" y1=\"77\" x2=\"116\" y2=\"77\"/><line class=\"ar\" x1=\"180\" y1=\"77\" x2=\"220\" y2=\"77\"/><text class=\"s2\" x=\"8\" y=\"14\">[계통도] 공급-압송-타설</text><text class=\"s2\" x=\"44\" y=\"82\" text-anchor=\"middle\">레미콘</text><text class=\"s2\" x=\"148\" y=\"82\" text-anchor=\"middle\">펌프</text><text class=\"s2\" x=\"254\" y=\"82\" text-anchor=\"middle\">타설</text><text class=\"s2 r\" x=\"150\" y=\"126\" text-anchor=\"middle\">25℃↑ 1.5h · 미만 2h</text></svg>",
       "pts": [
        "비빔~타설 25℃↑ 1.5h·미만 2h",
        "배차 연계로 Cold Joint 방지"
       ]
      },
      {
       "t": "구조·동바리·안전",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"30\" y=\"24\" width=\"180\" height=\"10\"/><rect class=\"conc\" x=\"30\" y=\"64\" width=\"180\" height=\"8\"/><rect class=\"conc\" x=\"30\" y=\"100\" width=\"180\" height=\"8\"/><path class=\"ln\" d=\"M60 34 V64 M120 34 V64 M180 34 V64 M60 72 V100 M120 72 V100 M180 72 V100 M60 108 V136 M120 108 V136 M180 108 V136\"/><line class=\"ln\" x1=\"20\" y1=\"136\" x2=\"220\" y2=\"136\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 동바리 존치</text><text class=\"s2\" x=\"224\" y=\"32\">타설층</text><text class=\"s2\" x=\"224\" y=\"72\">하부 1층</text><text class=\"s2\" x=\"224\" y=\"108\">하부 2·3층</text><text class=\"s2 r\" x=\"120\" y=\"146\" text-anchor=\"middle\">하부 3개층 존치</text></svg>",
       "pts": [
        "하부 3개층 동바리 존치",
        "고소·야간·강풍 안전"
       ]
      }
     ]
    },
    {
     "h": "압송장비 운용방법",
     "subs": [
      {
       "t": "장비 선정 3단계",
       "steps": [
        "발생압력: 배관길이·이음 개수",
        "시간당 타설량: 작업효율",
        "장비출력 = 0.04×타설량×압력"
       ]
      },
      {
       "t": "배관 설치·고정",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"20\" y=\"36\" width=\"120\" height=\"8\"/><rect class=\"conc\" x=\"20\" y=\"90\" width=\"120\" height=\"8\"/><path class=\"rd\" d=\"M80 20 V136\"/><path class=\"ln\" d=\"M66 40 H94 M66 94 H94\"/><path class=\"ln\" d=\"M180 120 H270 M180 120 Q160 120 160 100 V60\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 배관 고정</text><text class=\"s2\" x=\"150\" y=\"40\">슬래브 고정</text><text class=\"s2\" x=\"150\" y=\"146\" text-anchor=\"middle\">곡관 최소화</text><text class=\"s2\" x=\"276\" y=\"100\" text-anchor=\"end\">직관</text></svg>",
       "pts": [
        "수직관 각 층 Slab 고정",
        "곡관 최소·하부 곡관 지양"
       ]
      },
      {
       "t": "선송·시험압송",
       "fig": "<svg viewBox=\"0 0 300 150\"><path class=\"ln\" d=\"M10 60 H290 M10 100 H290\"/><rect class=\"bx2\" x=\"160\" y=\"61\" width=\"80\" height=\"38\"/><rect class=\"conc\" x=\"20\" y=\"61\" width=\"140\" height=\"38\"/><line class=\"ar\" x1=\"250\" y1=\"80\" x2=\"286\" y2=\"80\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 선송 모르타르</text><text class=\"s2\" x=\"90\" y=\"124\" text-anchor=\"middle\">압송 콘크리트</text><text class=\"s2\" x=\"200\" y=\"50\" text-anchor=\"middle\">선송분</text><text class=\"s2 r\" x=\"270\" y=\"124\" text-anchor=\"middle\">폐기</text><text class=\"s2 r\" x=\"200\" y=\"146\" text-anchor=\"middle\">필요량 약 3배</text></svg>",
       "pts": [
        "선송 Mortar로 배관 윤활",
        "저속에서 점진적 증속"
       ]
      },
      {
       "t": "압력 감시·비상 대응",
       "fig": "<svg viewBox=\"0 0 300 150\"><path class=\"ln\" d=\"M30 130 H290 M30 130 V20\"/><path class=\"bl\" d=\"M30 100 C90 98 140 96 180 94 C200 92 210 50 222 34\"/><path class=\"rd dash\" d=\"M30 50 H290\"/><text class=\"s2\" x=\"8\" y=\"14\">[그래프] 압송압력</text><text class=\"s2\" x=\"36\" y=\"30\">압력</text><text class=\"s2\" x=\"286\" y=\"146\" text-anchor=\"end\">시간</text><text class=\"s2 r\" x=\"120\" y=\"46\" text-anchor=\"middle\">중지 기준</text><text class=\"s2\" x=\"100\" y=\"120\" text-anchor=\"middle\">정상 압송</text><text class=\"s2\" x=\"228\" y=\"76\">급상승</text></svg>",
       "pts": [
        "압력 급상승 시 즉시 중지",
        "예비 펌프·배관 2계열"
       ]
      }
     ]
    }
   ],
   "end": "초고층 타설은 배합·구획·운반시간을 먼저 검토하고 장비 선정·배관 고정·압력 감시로 연속타설 확보",
   "g": "콘크리트"
  },
  {
   "ss": 30,
   "figT": "초고층 압송 System (펌프 → 수직관 → CPB)",
   "svg": "<svg viewBox=\"0 0 480 280\"><line class=\"ln\" x1=\"10\" y1=\"258\" x2=\"470\" y2=\"258\"/><rect class=\"bx\" x=\"24\" y=\"226\" width=\"70\" height=\"32\"/><path class=\"rd\" d=\"M94 244 H170 V44\"/><rect class=\"bx2\" x=\"134\" y=\"236\" width=\"12\" height=\"16\"/><path class=\"ln2\" d=\"M150 218 H400 M150 178 H400 M150 138 H400 M150 98 H400 M150 58 H400 M400 58 V258\"/><rect class=\"bx3\" x=\"260\" y=\"58\" width=\"60\" height=\"40\"/><path class=\"ln\" d=\"M170 44 V30 H320 V54\"/><text class=\"b\" x=\"10\" y=\"20\">[단면도] 초고층 압송 System</text><text class=\"s2\" x=\"59\" y=\"218\" text-anchor=\"middle\">고압 펌프</text><text class=\"n\" x=\"59\" y=\"200\" text-anchor=\"middle\">①</text><text class=\"s2\" x=\"140\" y=\"276\" text-anchor=\"middle\">Shut-off 밸브</text><text class=\"s2\" x=\"178\" y=\"160\">수직관 각 층 고정</text><text class=\"n\" x=\"190\" y=\"124\" text-anchor=\"middle\">②</text><text class=\"s2\" x=\"326\" y=\"46\">CPB</text><text class=\"n\" x=\"372\" y=\"46\" text-anchor=\"middle\">③</text><text class=\"s2\" x=\"290\" y=\"84\" text-anchor=\"middle\">ACS</text><text class=\"s2\" x=\"406\" y=\"120\">타설 구획</text><text class=\"s2\" x=\"406\" y=\"140\">수직→수평</text></svg>",
   "read": "①고압 펌프 능력 ≥ 압송부하×1.25 → ②수직관을 각 층 Slab에 고정, 하부 Shut-off → ③CPB로 구획별 분배 타설",
   "wwh": [
    "초고층 고압·장거리 압송 타설",
    "막힘·품질 변동·고소작업 위험",
    "타설 전 검증 + 부하 산정 장비 선정"
   ],
   "no": 513,
   "topic": "공동주택 타설·CPB 운용",
   "q": "초고층 공동주택에서 콘크리트 타설 시 고려사항과 콘크리트 압송장비(CPB: Concrete Placing Boom) 운용방법에 대하여 설명하시오.",
   "tip": "공동주택 반복층 타설(구획·동바리·운반시간) + CPB 운용(배치·상승·배관·감시) — CPB 그림 필수",
   "key": [
    "반복층 타설",
    "타설 구획·순서",
    "하부 3개층 동바리",
    "운반시간 1.5·2h",
    "CPB 타설 반경",
    "ACS와 동시 상승",
    "수직관 각 층 고정",
    "Shut-off 밸브",
    "선송 Mortar"
   ],
   "flow": [
    "층별 타설량 검토",
    "구획·순서 결정",
    "CPB 배치·고정",
    "선송·압송",
    "압력 감시·청소"
   ],
   "code": "고려 “배·구·운·동” / CPB “배치·상승·고정·감시”",
   "ov": [
    "① 초고층 공동주택은 기준층 반복 타설로 CPB·배관을 층마다 올리며 연속 타설",
    "② 구획·동바리·운반시간을 검토하고 CPB 배치·상승·배관 고정·압력 감시로 운용"
   ],
   "tree": {
    "h": "고려 구분",
    "cols": [
     {
      "h": "품질",
      "k": [
       "배합·Slump Flow",
       "운반시간 준수"
      ]
     },
     {
      "h": "공정",
      "k": [
       "구획·타설 순서",
       "층별 반복 Cycle"
      ]
     },
     {
      "h": "안전",
      "k": [
       "3개층 동바리",
       "고소·강풍"
      ]
     }
    ],
    "to": "CPB 운용 계획으로 반복층 연속타설"
   },
   "blocks": [
    {
     "h": "콘크리트 타설 시 고려사항",
     "subs": [
      {
       "t": "배합·품질",
       "box": [
        {
         "h": "배합",
         "k": [
          "고강도·고유동",
          "W/B 저감"
         ]
        },
        {
         "h": "품질",
         "k": [
          "Slump Flow·온도",
          "응결시간 관리"
         ]
        }
       ],
       "to": "압송성(Pumpability) 확보"
      },
      {
       "t": "타설 구획·순서",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"bx3\" x=\"20\" y=\"30\" width=\"180\" height=\"96\"/><path class=\"ln2 dash\" d=\"M80 30 V126 M140 30 V126\"/><line class=\"ar\" x1=\"190\" y1=\"118\" x2=\"30\" y2=\"118\"/><rect class=\"bx\" x=\"214\" y=\"94\" width=\"30\" height=\"30\"/><text class=\"s2\" x=\"8\" y=\"14\">[평면도] 타설 구획·순서</text><text class=\"s2\" x=\"50\" y=\"80\" text-anchor=\"middle\">구획1</text><text class=\"s2\" x=\"110\" y=\"80\" text-anchor=\"middle\">구획2</text><text class=\"s2\" x=\"170\" y=\"80\" text-anchor=\"middle\">구획3</text><text class=\"s2\" x=\"229\" y=\"88\" text-anchor=\"middle\">펌프</text><text class=\"s2 r\" x=\"150\" y=\"146\" text-anchor=\"middle\">먼 곳 → 가까운 곳</text></svg>",
       "pts": [
        "층별 타설량·구획 결정",
        "먼 곳 → 가까운 곳, 수직 → 수평"
       ]
      },
      {
       "t": "운반시간·연속타설",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"bx\" x=\"14\" y=\"60\" width=\"60\" height=\"34\"/><rect class=\"bx2\" x=\"118\" y=\"60\" width=\"60\" height=\"34\"/><rect class=\"bx3\" x=\"222\" y=\"60\" width=\"64\" height=\"34\"/><line class=\"ar\" x1=\"76\" y1=\"77\" x2=\"116\" y2=\"77\"/><line class=\"ar\" x1=\"180\" y1=\"77\" x2=\"220\" y2=\"77\"/><text class=\"s2\" x=\"8\" y=\"14\">[계통도] 공급-압송-타설</text><text class=\"s2\" x=\"44\" y=\"82\" text-anchor=\"middle\">레미콘</text><text class=\"s2\" x=\"148\" y=\"82\" text-anchor=\"middle\">펌프</text><text class=\"s2\" x=\"254\" y=\"82\" text-anchor=\"middle\">타설</text><text class=\"s2 r\" x=\"150\" y=\"126\" text-anchor=\"middle\">25℃↑ 1.5h · 미만 2h</text></svg>",
       "pts": [
        "비빔~타설 25℃↑ 1.5h·미만 2h",
        "배차 연계로 Cold Joint 방지"
       ]
      },
      {
       "t": "구조·동바리·안전",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"30\" y=\"24\" width=\"180\" height=\"10\"/><rect class=\"conc\" x=\"30\" y=\"64\" width=\"180\" height=\"8\"/><rect class=\"conc\" x=\"30\" y=\"100\" width=\"180\" height=\"8\"/><path class=\"ln\" d=\"M60 34 V64 M120 34 V64 M180 34 V64 M60 72 V100 M120 72 V100 M180 72 V100 M60 108 V136 M120 108 V136 M180 108 V136\"/><line class=\"ln\" x1=\"20\" y1=\"136\" x2=\"220\" y2=\"136\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 동바리 존치</text><text class=\"s2\" x=\"224\" y=\"32\">타설층</text><text class=\"s2\" x=\"224\" y=\"72\">하부 1층</text><text class=\"s2\" x=\"224\" y=\"108\">하부 2·3층</text><text class=\"s2 r\" x=\"120\" y=\"146\" text-anchor=\"middle\">하부 3개층 존치</text></svg>",
       "pts": [
        "하부 3개층 동바리 존치",
        "고소·야간·강풍 안전"
       ]
      }
     ]
    },
    {
     "h": "CPB 운용방법",
     "subs": [
      {
       "t": "CPB 배치·타설 반경",
       "fig": "<svg viewBox=\"0 0 300 150\"><circle class=\"ln2 dash\" cx=\"120\" cy=\"80\" r=\"58\"/><rect class=\"bx\" x=\"112\" y=\"72\" width=\"16\" height=\"16\"/><path class=\"rd\" d=\"M120 80 L166 46\"/><rect class=\"bx3\" x=\"200\" y=\"60\" width=\"80\" height=\"40\"/><text class=\"s2\" x=\"8\" y=\"14\">[평면도] CPB 타설 반경</text><text class=\"s2\" x=\"120\" y=\"108\" text-anchor=\"middle\">CPB</text><text class=\"s2\" x=\"176\" y=\"40\">붐 반경</text><text class=\"s2\" x=\"240\" y=\"84\" text-anchor=\"middle\">ACS 코어</text><text class=\"s2 r\" x=\"150\" y=\"148\" text-anchor=\"middle\">코어와 함께 상승</text></svg>",
       "pts": [
        "타설 반경 내 구획 배치",
        "CPB는 ACS와 함께 상승"
       ]
      },
      {
       "t": "배관 설치·고정",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"20\" y=\"36\" width=\"120\" height=\"8\"/><rect class=\"conc\" x=\"20\" y=\"90\" width=\"120\" height=\"8\"/><path class=\"rd\" d=\"M80 20 V136\"/><path class=\"ln\" d=\"M66 40 H94 M66 94 H94\"/><path class=\"ln\" d=\"M180 120 H270 M180 120 Q160 120 160 100 V60\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 배관 고정</text><text class=\"s2\" x=\"150\" y=\"40\">슬래브 고정</text><text class=\"s2\" x=\"150\" y=\"146\" text-anchor=\"middle\">곡관 최소화</text><text class=\"s2\" x=\"276\" y=\"100\" text-anchor=\"end\">직관</text></svg>",
       "pts": [
        "수직관 각 층 Slab 고정",
        "하부 Shut-off 밸브 설치"
       ]
      },
      {
       "t": "선송·압송 운용",
       "fig": "<svg viewBox=\"0 0 300 150\"><path class=\"ln\" d=\"M10 60 H290 M10 100 H290\"/><rect class=\"bx2\" x=\"160\" y=\"61\" width=\"80\" height=\"38\"/><rect class=\"conc\" x=\"20\" y=\"61\" width=\"140\" height=\"38\"/><line class=\"ar\" x1=\"250\" y1=\"80\" x2=\"286\" y2=\"80\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 선송 모르타르</text><text class=\"s2\" x=\"90\" y=\"124\" text-anchor=\"middle\">압송 콘크리트</text><text class=\"s2\" x=\"200\" y=\"50\" text-anchor=\"middle\">선송분</text><text class=\"s2 r\" x=\"270\" y=\"124\" text-anchor=\"middle\">폐기</text><text class=\"s2 r\" x=\"200\" y=\"146\" text-anchor=\"middle\">필요량 약 3배</text></svg>",
       "pts": [
        "선송 Mortar 후 점진적 증속",
        "배차간격 균일·연속 압송"
       ]
      },
      {
       "t": "감시·비상·청소",
       "steps": [
        "압력 급상승 → 즉시 중지",
        "예비 배관·Diversion 밸브",
        "타설 후 배관 청소"
       ]
      }
     ]
    }
   ],
   "end": "공동주택은 구획·동바리·운반시간을 검토하고 CPB 배치·상승·배관 고정·압력 감시로 반복층 연속타설 확보",
   "g": "콘크리트"
  },
  {
   "ss": 31,
   "figT": "압송관 막힘(Plug) 발생 Mechanism",
   "svg": "<svg viewBox=\"0 0 480 280\"><path class=\"ln\" d=\"M20 140 H300 Q360 140 360 80 V20 M20 196 H300 Q416 196 416 80 V20\"/><path class=\"ln2 dash\" d=\"M20 150 H296 M20 186 H296\"/><rect class=\"conc\" x=\"40\" y=\"151\" width=\"120\" height=\"34\"/><circle class=\"dotf\" cx=\"350\" cy=\"160\" r=\"8\"/><circle class=\"dotf\" cx=\"372\" cy=\"146\" r=\"8\"/><circle class=\"dotf\" cx=\"334\" cy=\"176\" r=\"7\"/><circle class=\"dotf\" cx=\"386\" cy=\"168\" r=\"6\"/><text class=\"b\" x=\"10\" y=\"20\">[단면도] 압송관 막힘(Plug)</text><text class=\"s2\" x=\"100\" y=\"128\" text-anchor=\"middle\">선송 모르타르 윤활층</text><text class=\"n\" x=\"100\" y=\"110\" text-anchor=\"middle\">①</text><text class=\"s2\" x=\"230\" y=\"214\" text-anchor=\"middle\">Paste·수분 분리</text><text class=\"s2 r\" x=\"300\" y=\"248\" text-anchor=\"middle\">곡관부 골재 맞물림</text><text class=\"n\" x=\"300\" y=\"230\" text-anchor=\"middle\">②</text><text class=\"s2 r\" x=\"350\" y=\"64\" text-anchor=\"end\">압력 급상승</text><text class=\"n\" x=\"310\" y=\"44\" text-anchor=\"middle\">③</text><text class=\"s2\" x=\"20\" y=\"232\">펌프 →</text></svg>",
   "read": "①선송 모르타르가 관 내면 윤활 → ②Paste·수분 분리로 곡관부에 골재 맞물림 → ③압송압력 급상승·맥동 → 즉시 중지",
   "wwh": [
    "압송관 막힘(Plug)",
    "타설 중단·Cold Joint·배관 파열",
    "재료·배관·선송·압력 관리"
   ],
   "flow": [
    "장비·배관 계획",
    "배관 설치·고정",
    "선송 모르타르",
    "연속 압송",
    "청소·점검"
   ],
   "no": 521,
   "topic": "압송배관 막힘 원인·대책",
   "q": "콘크리트 타설 중 압송배관 막힘 현상 발생 원인과 대책에 대하여 설명하시오.",
   "tip": "Mechanism(윤활층 소실 → 곡관부 맞물림) + 원인 3분류 → 대책(배합·관경·선송·기온·조치)",
   "key": [
    "막힘(Plug)",
    "수분·Paste 분리",
    "곡관부 골재 맞물림",
    "압력 급상승·맥동",
    "Slump 120~180mm",
    "관경 100·125mm",
    "선송 Mortar 약 3배",
    "역압송 2~3회"
   ],
   "code": "원인 “재·장·시” / 대책 “배합·관경·선송·기온·역압송”",
   "ov": [
    "① 압송 중 수분·Paste 분리로 압송부하가 증가하여 곡관부 등에서 관이 막히는 현상",
    "② 타설 중단·Cold Joint로 직결되므로 재료·배관·선송·기온 단계별 관리"
   ],
   "tree": {
    "h": "막힘 원인",
    "cols": [
     {
      "h": "재료·배합",
      "k": [
       "Slump 저하",
       "이물질 혼입",
       "비빔 후 시간경과"
      ]
     },
     {
      "h": "장비·배관",
      "k": [
       "관경 선정 오류",
       "청소 불량",
       "배관 노후·마모"
      ]
     },
     {
      "h": "시공·환경",
      "k": [
       "선송 부족",
       "배차 불균일",
       "서중·한중 기온"
      ]
     }
    ],
    "to": "수분·Paste 분리 → 압송부하 증가 → 유동정지"
   },
   "blocks": [
    {
     "h": "막힘 발생 원인",
     "subs": [
      {
       "t": "막힘 Mechanism",
       "fig": "<svg viewBox=\"0 0 300 150\"><path class=\"ln\" d=\"M10 70 H170 Q200 70 200 40 V10 M10 100 H170 Q230 100 230 40 V10\"/><path class=\"ln2 dash\" d=\"M10 76 H166 M10 94 H166\"/><circle class=\"dotf\" cx=\"196\" cy=\"80\" r=\"5\"/><circle class=\"dotf\" cx=\"208\" cy=\"70\" r=\"5\"/><circle class=\"dotf\" cx=\"186\" cy=\"90\" r=\"5\"/><circle class=\"dotf\" cx=\"214\" cy=\"84\" r=\"4\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 곡관부 막힘</text><text class=\"s2\" x=\"60\" y=\"122\" text-anchor=\"middle\">윤활층 소실</text><text class=\"s2 r\" x=\"296\" y=\"122\" text-anchor=\"end\">골재 맞물림</text><text class=\"s2\" x=\"240\" y=\"30\">곡관</text></svg>",
       "pts": [
        "수분·Paste 분리 → 윤활층 소실",
        "곡관부 골재 맞물림 → Plug"
       ]
      },
      {
       "t": "막힘 징후",
       "fig": "<svg viewBox=\"0 0 300 150\"><path class=\"ln\" d=\"M30 130 H290 M30 130 V20\"/><path class=\"bl\" d=\"M30 100 C90 98 140 96 180 94 C200 92 210 50 222 34\"/><path class=\"rd dash\" d=\"M30 50 H290\"/><text class=\"s2\" x=\"8\" y=\"14\">[그래프] 압송압력</text><text class=\"s2\" x=\"36\" y=\"30\">압력</text><text class=\"s2\" x=\"286\" y=\"146\" text-anchor=\"end\">시간</text><text class=\"s2 r\" x=\"120\" y=\"46\" text-anchor=\"middle\">중지 기준</text><text class=\"s2\" x=\"100\" y=\"120\" text-anchor=\"middle\">정상 압송</text><text class=\"s2\" x=\"228\" y=\"76\">급상승</text></svg>",
       "pts": [
        "압송압력 급상승·맥동(Surging)",
        "토출량 감소 → 즉시 압송 중지"
       ]
      },
      {
       "t": "원인 3분류",
       "box": [
        {
         "h": "재료·배합",
         "k": [
          "Slump 저하",
          "이물질 혼입"
         ]
        },
        {
         "h": "장비·배관",
         "k": [
          "관경 부적정",
          "청소 불량·노후"
         ]
        },
        {
         "h": "시공·환경",
         "k": [
          "선송 부족",
          "배차 지연·기온"
         ]
        }
       ],
       "to": "수분 탈수·재료분리 → 압송부하 증가"
      }
     ]
    },
    {
     "h": "막힘 방지대책",
     "subs": [
      {
       "t": "배합 관리",
       "box": [
        {
         "h": "골재",
         "k": [
          "굵은골재 25mm 이하"
         ]
        },
        {
         "h": "W/B·Slump",
         "k": [
          "W/B 40~65%",
          "Slump 120~180mm"
         ]
        }
       ],
       "to": "압송성 확보 배합 검토·변경"
      },
      {
       "t": "관경·배관 경로",
       "fig": "<svg viewBox=\"0 0 300 150\"><circle class=\"ln\" cx=\"70\" cy=\"80\" r=\"30\"/><circle class=\"ln\" cx=\"200\" cy=\"80\" r=\"38\"/><circle class=\"dotf\" cx=\"64\" cy=\"76\" r=\"4\"/><circle class=\"dotf\" cx=\"196\" cy=\"74\" r=\"7\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 관경 선정</text><text class=\"s2 r\" x=\"70\" y=\"132\" text-anchor=\"middle\">100mm 이상</text><text class=\"s2 r\" x=\"200\" y=\"136\" text-anchor=\"middle\">125mm 이상</text><text class=\"s2\" x=\"70\" y=\"40\" text-anchor=\"middle\">Gmax 20·25</text><text class=\"s2\" x=\"200\" y=\"32\" text-anchor=\"middle\">Gmax 40</text></svg>",
       "pts": [
        "Gmax 20·25 → 100mm 이상",
        "배관 최단·곡관 최소"
       ]
      },
      {
       "t": "선송 모르타르",
       "fig": "<svg viewBox=\"0 0 300 150\"><path class=\"ln\" d=\"M10 60 H290 M10 100 H290\"/><rect class=\"bx2\" x=\"160\" y=\"61\" width=\"80\" height=\"38\"/><rect class=\"conc\" x=\"20\" y=\"61\" width=\"140\" height=\"38\"/><line class=\"ar\" x1=\"250\" y1=\"80\" x2=\"286\" y2=\"80\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 선송 모르타르</text><text class=\"s2\" x=\"90\" y=\"124\" text-anchor=\"middle\">압송 콘크리트</text><text class=\"s2\" x=\"200\" y=\"50\" text-anchor=\"middle\">선송분</text><text class=\"s2 r\" x=\"270\" y=\"124\" text-anchor=\"middle\">폐기</text><text class=\"s2 r\" x=\"200\" y=\"146\" text-anchor=\"middle\">필요량 약 3배</text></svg>",
       "pts": [
        "강도 30~40% 높게, 약 3배 선송",
        "선송분 폐기 — 타설 혼입 금지"
       ]
      },
      {
       "t": "기온·배차 관리",
       "steps": [
        "서중: 배관 햇빛가리개·살수",
        "한중: 배관 보온",
        "레미콘 배차간격 균일"
       ]
      }
     ]
    }
   ],
   "end": "압송배관 막힘은 배합·관경·선송 모르타르·배차 관리로 예방하고 압력 감시로 조기 감지",
   "g": "콘크리트"
  },
  {
   "ss": 31,
   "figT": "압송관 막힘(Plug) 발생 Mechanism",
   "svg": "<svg viewBox=\"0 0 480 280\"><path class=\"ln\" d=\"M20 140 H300 Q360 140 360 80 V20 M20 196 H300 Q416 196 416 80 V20\"/><path class=\"ln2 dash\" d=\"M20 150 H296 M20 186 H296\"/><rect class=\"conc\" x=\"40\" y=\"151\" width=\"120\" height=\"34\"/><circle class=\"dotf\" cx=\"350\" cy=\"160\" r=\"8\"/><circle class=\"dotf\" cx=\"372\" cy=\"146\" r=\"8\"/><circle class=\"dotf\" cx=\"334\" cy=\"176\" r=\"7\"/><circle class=\"dotf\" cx=\"386\" cy=\"168\" r=\"6\"/><text class=\"b\" x=\"10\" y=\"20\">[단면도] 압송관 막힘(Plug)</text><text class=\"s2\" x=\"100\" y=\"128\" text-anchor=\"middle\">선송 모르타르 윤활층</text><text class=\"n\" x=\"100\" y=\"110\" text-anchor=\"middle\">①</text><text class=\"s2\" x=\"230\" y=\"214\" text-anchor=\"middle\">Paste·수분 분리</text><text class=\"s2 r\" x=\"300\" y=\"248\" text-anchor=\"middle\">곡관부 골재 맞물림</text><text class=\"n\" x=\"300\" y=\"230\" text-anchor=\"middle\">②</text><text class=\"s2 r\" x=\"350\" y=\"64\" text-anchor=\"end\">압력 급상승</text><text class=\"n\" x=\"310\" y=\"44\" text-anchor=\"middle\">③</text><text class=\"s2\" x=\"20\" y=\"232\">펌프 →</text></svg>",
   "read": "①선송 모르타르가 관 내면 윤활 → ②Paste·수분 분리로 곡관부에 골재 맞물림 → ③압송압력 급상승·맥동 → 즉시 중지",
   "wwh": [
    "압송관 막힘(Plug)",
    "타설 중단·Cold Joint·배관 파열",
    "재료·배관·선송·압력 관리"
   ],
   "flow": [
    "장비·배관 계획",
    "배관 설치·고정",
    "선송 모르타르",
    "연속 압송",
    "청소·점검"
   ],
   "no": 522,
   "topic": "펌프압송 막힘 예방·조치",
   "q": "생콘크리트 펌프압송 시 막힘현상의 원인 및 예방대책과 막힘 발생 시 조치사항에 대하여 설명하시오.",
   "tip": "대제목 3개(원인 / 예방대책 / 발생 시 조치사항) — 조치는 중지 → 역압송 2~3회 → 분리·청소 순서",
   "key": [
    "막힘(Plug)",
    "윤활층 소실",
    "압력 급상승",
    "W/B 40~65%",
    "Slump 120~180mm",
    "선송 Mortar 30~40% 고강도",
    "역압송 2~3회",
    "분리·청소·재조립"
   ],
   "code": "원인 “재·장·시” / 예방 “배·관·선·기” / 조치 “중·역·분”",
   "ov": [
    "① 펌프압송 중 Slump 저하·수분 분리로 유동성을 잃어 배관 내부가 폐색되는 현상",
    "② 원인별 예방대책을 세우고 막힘 발생 시 중지 → 역압송 → 분리·청소로 조치"
   ],
   "tree": {
    "h": "막힘 원인",
    "cols": [
     {
      "h": "재료·배합",
      "k": [
       "Slump 과소",
       "S/a 부적정"
      ]
     },
     {
      "h": "배관·장비",
      "k": [
       "급격한 굴곡",
       "이물질·청소 불량"
      ]
     },
     {
      "h": "시공·환경",
      "k": [
       "장시간 정지",
       "한중 동결·서중 건조"
      ]
     }
    ],
    "to": "수분 탈수·재료분리 → Plug"
   },
   "blocks": [
    {
     "h": "막힘현상의 원인",
     "subs": [
      {
       "t": "막힘 Mechanism",
       "fig": "<svg viewBox=\"0 0 300 150\"><path class=\"ln\" d=\"M10 70 H170 Q200 70 200 40 V10 M10 100 H170 Q230 100 230 40 V10\"/><path class=\"ln2 dash\" d=\"M10 76 H166 M10 94 H166\"/><circle class=\"dotf\" cx=\"196\" cy=\"80\" r=\"5\"/><circle class=\"dotf\" cx=\"208\" cy=\"70\" r=\"5\"/><circle class=\"dotf\" cx=\"186\" cy=\"90\" r=\"5\"/><circle class=\"dotf\" cx=\"214\" cy=\"84\" r=\"4\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 곡관부 막힘</text><text class=\"s2\" x=\"60\" y=\"122\" text-anchor=\"middle\">윤활층 소실</text><text class=\"s2 r\" x=\"296\" y=\"122\" text-anchor=\"end\">골재 맞물림</text><text class=\"s2\" x=\"240\" y=\"30\">곡관</text></svg>",
       "pts": [
        "수분·Paste 분리 → 윤활층 소실",
        "곡관부 골재 맞물림 → Plug"
       ]
      },
      {
       "t": "막힘 징후",
       "fig": "<svg viewBox=\"0 0 300 150\"><path class=\"ln\" d=\"M30 130 H290 M30 130 V20\"/><path class=\"bl\" d=\"M30 100 C90 98 140 96 180 94 C200 92 210 50 222 34\"/><path class=\"rd dash\" d=\"M30 50 H290\"/><text class=\"s2\" x=\"8\" y=\"14\">[그래프] 압송압력</text><text class=\"s2\" x=\"36\" y=\"30\">압력</text><text class=\"s2\" x=\"286\" y=\"146\" text-anchor=\"end\">시간</text><text class=\"s2 r\" x=\"120\" y=\"46\" text-anchor=\"middle\">중지 기준</text><text class=\"s2\" x=\"100\" y=\"120\" text-anchor=\"middle\">정상 압송</text><text class=\"s2\" x=\"228\" y=\"76\">급상승</text></svg>",
       "pts": [
        "압송압력 급상승·맥동(Surging)",
        "토출량 감소 → 즉시 압송 중지"
       ]
      }
     ]
    },
    {
     "h": "예방대책",
     "subs": [
      {
       "t": "배합 관리",
       "box": [
        {
         "h": "골재",
         "k": [
          "굵은골재 25mm 이하"
         ]
        },
        {
         "h": "W/B·Slump",
         "k": [
          "W/B 40~65%",
          "Slump 120~180mm"
         ]
        }
       ],
       "to": "압송성 확보 배합 검토·변경"
      },
      {
       "t": "관경·배관 경로",
       "fig": "<svg viewBox=\"0 0 300 150\"><circle class=\"ln\" cx=\"70\" cy=\"80\" r=\"30\"/><circle class=\"ln\" cx=\"200\" cy=\"80\" r=\"38\"/><circle class=\"dotf\" cx=\"64\" cy=\"76\" r=\"4\"/><circle class=\"dotf\" cx=\"196\" cy=\"74\" r=\"7\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 관경 선정</text><text class=\"s2 r\" x=\"70\" y=\"132\" text-anchor=\"middle\">100mm 이상</text><text class=\"s2 r\" x=\"200\" y=\"136\" text-anchor=\"middle\">125mm 이상</text><text class=\"s2\" x=\"70\" y=\"40\" text-anchor=\"middle\">Gmax 20·25</text><text class=\"s2\" x=\"200\" y=\"32\" text-anchor=\"middle\">Gmax 40</text></svg>",
       "pts": [
        "Gmax 20·25 → 100mm 이상",
        "배관 최단·곡관 최소"
       ]
      },
      {
       "t": "선송 모르타르",
       "fig": "<svg viewBox=\"0 0 300 150\"><path class=\"ln\" d=\"M10 60 H290 M10 100 H290\"/><rect class=\"bx2\" x=\"160\" y=\"61\" width=\"80\" height=\"38\"/><rect class=\"conc\" x=\"20\" y=\"61\" width=\"140\" height=\"38\"/><line class=\"ar\" x1=\"250\" y1=\"80\" x2=\"286\" y2=\"80\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 선송 모르타르</text><text class=\"s2\" x=\"90\" y=\"124\" text-anchor=\"middle\">압송 콘크리트</text><text class=\"s2\" x=\"200\" y=\"50\" text-anchor=\"middle\">선송분</text><text class=\"s2 r\" x=\"270\" y=\"124\" text-anchor=\"middle\">폐기</text><text class=\"s2 r\" x=\"200\" y=\"146\" text-anchor=\"middle\">필요량 약 3배</text></svg>",
       "pts": [
        "강도 30~40% 높게, 약 3배 선송",
        "선송분 폐기 — 타설 혼입 금지"
       ]
      }
     ]
    },
    {
     "h": "막힘 발생 시 조치사항",
     "subs": [
      {
       "t": "즉시 조치",
       "steps": [
        "압송 즉시 중지",
        "역압송 2~3회",
        "해소 안 되면 해당 관 분리"
       ]
      },
      {
       "t": "분리·청소·재조립",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"20\" y=\"36\" width=\"120\" height=\"8\"/><rect class=\"conc\" x=\"20\" y=\"90\" width=\"120\" height=\"8\"/><path class=\"rd\" d=\"M80 20 V136\"/><path class=\"ln\" d=\"M66 40 H94 M66 94 H94\"/><path class=\"ln\" d=\"M180 120 H270 M180 120 Q160 120 160 100 V60\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 배관 고정</text><text class=\"s2\" x=\"150\" y=\"40\">슬래브 고정</text><text class=\"s2\" x=\"150\" y=\"146\" text-anchor=\"middle\">곡관 최소화</text><text class=\"s2\" x=\"276\" y=\"100\" text-anchor=\"end\">직관</text></svg>",
       "pts": [
        "막힌 관 분리·잔여물 제거",
        "마모·변형관 교체 후 재조립"
       ]
      }
     ]
    }
   ],
   "end": "펌프압송 막힘은 배합·관경·선송으로 예방하고 발생 시 즉시 중지·역압송·분리 청소로 Cold Joint 최소화",
   "g": "콘크리트"
  },
  {
   "ss": 31,
   "figT": "압송관 막힘(Plug) 발생 Mechanism",
   "svg": "<svg viewBox=\"0 0 480 280\"><path class=\"ln\" d=\"M20 140 H300 Q360 140 360 80 V20 M20 196 H300 Q416 196 416 80 V20\"/><path class=\"ln2 dash\" d=\"M20 150 H296 M20 186 H296\"/><rect class=\"conc\" x=\"40\" y=\"151\" width=\"120\" height=\"34\"/><circle class=\"dotf\" cx=\"350\" cy=\"160\" r=\"8\"/><circle class=\"dotf\" cx=\"372\" cy=\"146\" r=\"8\"/><circle class=\"dotf\" cx=\"334\" cy=\"176\" r=\"7\"/><circle class=\"dotf\" cx=\"386\" cy=\"168\" r=\"6\"/><text class=\"b\" x=\"10\" y=\"20\">[단면도] 압송관 막힘(Plug)</text><text class=\"s2\" x=\"100\" y=\"128\" text-anchor=\"middle\">선송 모르타르 윤활층</text><text class=\"n\" x=\"100\" y=\"110\" text-anchor=\"middle\">①</text><text class=\"s2\" x=\"230\" y=\"214\" text-anchor=\"middle\">Paste·수분 분리</text><text class=\"s2 r\" x=\"300\" y=\"248\" text-anchor=\"middle\">곡관부 골재 맞물림</text><text class=\"n\" x=\"300\" y=\"230\" text-anchor=\"middle\">②</text><text class=\"s2 r\" x=\"350\" y=\"64\" text-anchor=\"end\">압력 급상승</text><text class=\"n\" x=\"310\" y=\"44\" text-anchor=\"middle\">③</text><text class=\"s2\" x=\"20\" y=\"232\">펌프 →</text></svg>",
   "read": "①선송 모르타르가 관 내면 윤활 → ②Paste·수분 분리로 곡관부에 골재 맞물림 → ③압송압력 급상승·맥동 → 즉시 중지",
   "wwh": [
    "압송관 막힘(Plug)",
    "타설 중단·Cold Joint·배관 파열",
    "재료·배관·선송·압력 관리"
   ],
   "flow": [
    "장비·배관 계획",
    "배관 설치·고정",
    "선송 모르타르",
    "연속 압송",
    "청소·점검"
   ],
   "no": 523,
   "topic": "압송관 관리·막힘 대책",
   "q": "초고층 건축물 콘크리트 타설 시 압송관 관리사항과 펌프 압송 시 막힘현상의 대책에 대하여 설명하시오.",
   "tip": "압송관 관리(관경·두께·고정·부하 80%·청소) + 막힘 대책(배합·선송·기온·조치) 두 대제목",
   "key": [
    "압송관 관경 100·125mm",
    "관두께 고압 7.1mm",
    "배관 고정",
    "압송부하 80% 이하",
    "선송 Mortar",
    "Slump 120~180mm",
    "역압송·분리 청소",
    "스펀지볼 청소"
   ],
   "code": "관리 “관·고·부·청” / 대책 “배합·선송·기온·조치”",
   "ov": [
    "① 초고층은 고압·장거리 압송으로 배관 마모·진동과 막힘 위험이 큼",
    "② 압송관 관경·두께·고정·청소를 관리하고 배합·선송·기온 대책으로 막힘 방지"
   ],
   "tree": {
    "h": "막힘 원인",
    "cols": [
     {
      "h": "재료·배합",
      "k": [
       "Slump 저하",
       "이물질 혼입"
      ]
     },
     {
      "h": "장비·배관",
      "k": [
       "관경 부적정",
       "배관 노후·마모"
      ]
     },
     {
      "h": "시공·환경",
      "k": [
       "선송 부족",
       "서중·한중 기온"
      ]
     }
    ],
    "to": "압송관 관리 + 막힘 대책으로 연속타설"
   },
   "blocks": [
    {
     "h": "압송관 관리사항",
     "subs": [
      {
       "t": "관경·두께 선정",
       "fig": "<svg viewBox=\"0 0 300 150\"><circle class=\"ln\" cx=\"70\" cy=\"80\" r=\"30\"/><circle class=\"ln\" cx=\"200\" cy=\"80\" r=\"38\"/><circle class=\"dotf\" cx=\"64\" cy=\"76\" r=\"4\"/><circle class=\"dotf\" cx=\"196\" cy=\"74\" r=\"7\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 관경 선정</text><text class=\"s2 r\" x=\"70\" y=\"132\" text-anchor=\"middle\">100mm 이상</text><text class=\"s2 r\" x=\"200\" y=\"136\" text-anchor=\"middle\">125mm 이상</text><text class=\"s2\" x=\"70\" y=\"40\" text-anchor=\"middle\">Gmax 20·25</text><text class=\"s2\" x=\"200\" y=\"32\" text-anchor=\"middle\">Gmax 40</text></svg>",
       "pts": [
        "Gmax 40 → 125mm 이상",
        "고압 7.1mm·저압 4mm 이상"
       ]
      },
      {
       "t": "배관 설치·고정",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"20\" y=\"36\" width=\"120\" height=\"8\"/><rect class=\"conc\" x=\"20\" y=\"90\" width=\"120\" height=\"8\"/><path class=\"rd\" d=\"M80 20 V136\"/><path class=\"ln\" d=\"M66 40 H94 M66 94 H94\"/><path class=\"ln\" d=\"M180 120 H270 M180 120 Q160 120 160 100 V60\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 배관 고정</text><text class=\"s2\" x=\"150\" y=\"40\">슬래브 고정</text><text class=\"s2\" x=\"150\" y=\"146\" text-anchor=\"middle\">곡관 최소화</text><text class=\"s2\" x=\"276\" y=\"100\" text-anchor=\"end\">직관</text></svg>",
       "pts": [
        "진동 전달 차단 고정",
        "거푸집·철근에 직접 지지 금지"
       ]
      },
      {
       "t": "압송부하 관리",
       "pts": [
        "압송부하 ≤ 최대 토출압 80%",
        "시험압송·배관 두께 정기 측정"
       ],
       "fig": "<svg viewBox=\"0 0 300 150\"><path class=\"ln\" d=\"M30 130 H290 M30 130 V20\"/><path class=\"bl\" d=\"M30 100 C90 98 140 96 180 94 C200 92 210 50 222 34\"/><path class=\"rd dash\" d=\"M30 50 H290\"/><text class=\"s2\" x=\"8\" y=\"14\">[그래프] 압송압력</text><text class=\"s2\" x=\"36\" y=\"30\">압력</text><text class=\"s2\" x=\"286\" y=\"146\" text-anchor=\"end\">시간</text><text class=\"s2 r\" x=\"120\" y=\"46\" text-anchor=\"middle\">중지 기준</text><text class=\"s2\" x=\"100\" y=\"120\" text-anchor=\"middle\">정상 압송</text><text class=\"s2\" x=\"228\" y=\"76\">급상승</text></svg>"
      },
      {
       "t": "청소·교체",
       "box": [
        {
         "h": "청소",
         "k": [
          "스펀지볼·압축공기",
          "이물질 혼입 방지"
         ]
        },
        {
         "h": "교체",
         "k": [
          "마모·변형관 교체"
         ]
        }
       ],
       "to": "배관 상태 관리로 국부 막힘·파열 방지"
      }
     ]
    },
    {
     "h": "막힘현상의 대책",
     "subs": [
      {
       "t": "배합 관리",
       "box": [
        {
         "h": "골재",
         "k": [
          "굵은골재 25mm 이하"
         ]
        },
        {
         "h": "W/B·Slump",
         "k": [
          "W/B 40~65%",
          "Slump 120~180mm"
         ]
        }
       ],
       "to": "압송성 확보 배합 검토·변경"
      },
      {
       "t": "선송 모르타르",
       "fig": "<svg viewBox=\"0 0 300 150\"><path class=\"ln\" d=\"M10 60 H290 M10 100 H290\"/><rect class=\"bx2\" x=\"160\" y=\"61\" width=\"80\" height=\"38\"/><rect class=\"conc\" x=\"20\" y=\"61\" width=\"140\" height=\"38\"/><line class=\"ar\" x1=\"250\" y1=\"80\" x2=\"286\" y2=\"80\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 선송 모르타르</text><text class=\"s2\" x=\"90\" y=\"124\" text-anchor=\"middle\">압송 콘크리트</text><text class=\"s2\" x=\"200\" y=\"50\" text-anchor=\"middle\">선송분</text><text class=\"s2 r\" x=\"270\" y=\"124\" text-anchor=\"middle\">폐기</text><text class=\"s2 r\" x=\"200\" y=\"146\" text-anchor=\"middle\">필요량 약 3배</text></svg>",
       "pts": [
        "강도 30~40% 높게, 약 3배 선송",
        "선송분 폐기 — 타설 혼입 금지"
       ]
      },
      {
       "t": "기온·배차 관리",
       "steps": [
        "서중: 배관 햇빛가리개·살수",
        "한중: 배관 보온",
        "레미콘 배차간격 균일"
       ]
      },
      {
       "t": "즉시 조치",
       "steps": [
        "압송 즉시 중지",
        "역압송 2~3회",
        "해소 안 되면 해당 관 분리"
       ]
      }
     ]
    }
   ],
   "end": "초고층 압송은 관경·두께·고정·청소로 압송관을 관리하고 배합·선송·기온 대책과 즉시 조치로 막힘 방지",
   "g": "콘크리트"
  },
  {
   "ss": 33,
   "figT": "벽체 입면 표면결함 분포",
   "svg": "<svg viewBox=\"0 0 480 280\"><rect class=\"conc\" x=\"60\" y=\"40\" width=\"240\" height=\"210\"/><rect class=\"bx2\" x=\"60\" y=\"40\" width=\"240\" height=\"12\"/><path class=\"rd dash\" d=\"M60 130 H300\"/><circle class=\"dotf\" cx=\"110\" cy=\"90\" r=\"3\"/><circle class=\"dotf\" cx=\"160\" cy=\"80\" r=\"3\"/><circle class=\"dotf\" cx=\"220\" cy=\"96\" r=\"3\"/><path class=\"ln2\" d=\"M80 230 l8 -8 l8 8 l8 -8 l8 8 l8 -8 l8 8\"/><path class=\"ln\" d=\"M300 210 Q316 230 300 250\"/><path class=\"ln2\" d=\"M250 140 V196 M262 140 V180\"/><text class=\"b\" x=\"10\" y=\"20\">[입면도] 벽체 표면결함</text><text class=\"s2\" x=\"310\" y=\"50\">레이턴스</text><text class=\"s2\" x=\"310\" y=\"92\">기포(Bug hole)</text><text class=\"n\" x=\"318\" y=\"114\" text-anchor=\"middle\">③</text><text class=\"s2 r\" x=\"310\" y=\"136\">Cold Joint</text><text class=\"n\" x=\"332\" y=\"156\" text-anchor=\"middle\">②</text><text class=\"s2\" x=\"310\" y=\"186\">백화·녹물</text><text class=\"s2\" x=\"320\" y=\"236\">하부 배부름</text><text class=\"s2\" x=\"120\" y=\"270\" text-anchor=\"middle\">곰보(Honeycomb)</text><text class=\"n\" x=\"48\" y=\"230\" text-anchor=\"middle\">①</text></svg>",
   "read": "①하부 다짐 부족·Paste 누출로 곰보·배부름 → ②이어치기 시간 초과로 Cold Joint → ③표면 기포·백화·레이턴스",
   "flow": [
    "재료·배합",
    "거푸집 조립",
    "타설·다짐",
    "양생",
    "해체·보수"
   ],
   "no": 531,
   "topic": "표면 손상·결함",
   "q": "콘크리트 구조물 표면의 손상 및 결함의 종류에 대한 원인과 방지대책에 대하여 설명하시오.",
   "tip": "결함 종류를 입면 그림 1개로(곰보·기포·Cold Joint·백화·레이턴스·배부름) → 원인(재료·거푸집·타설) → 대책·보수",
   "key": [
    "곰보(Honeycomb)",
    "기포(Bug hole)",
    "Cold Joint",
    "백화·녹물",
    "레이턴스",
    "하부 배부름",
    "해체 5MPa·2/3 fck",
    "낙하 1.5m·진동 0.5m"
   ],
   "wwh": [
    "콘크리트 표면결함",
    "미관·내구성 저하",
    "재료·거푸집·타설 관리"
   ],
   "code": "곰·기·콜·백·레·배 / 곰보는 다짐, 콜드는 시간",
   "ov": [
    "① 곰보·기포·Cold Joint·백화 등 표면결함은 미관 저해와 내구성 저하의 원인",
    "② 주로 거푸집·타설 공정에서 발생하므로 재료·거푸집·타설 단계별 방지"
   ],
   "tree": {
    "h": "결함 원인",
    "cols": [
     {
      "h": "재료·배합",
      "k": [
       "흡수성 큰 골재",
       "W/B 과다"
      ]
     },
     {
      "h": "거푸집",
      "k": [
       "틈새·변형",
       "조기 해체"
      ]
     },
     {
      "h": "타설·다짐",
      "k": [
       "높은 낙하",
       "다짐 불충분"
      ]
     }
    ],
    "to": "거푸집 수밀·해체시기 + 연속 타설·다짐 관리"
   },
   "blocks": [
    {
     "h": "결함의 종류와 원인",
     "subs": [
      {
       "t": "곰보·기포",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"30\" y=\"24\" width=\"150\" height=\"112\"/><path class=\"rd dash\" d=\"M30 70 H180\"/><circle class=\"dotf\" cx=\"60\" cy=\"46\" r=\"2\"/><circle class=\"dotf\" cx=\"90\" cy=\"40\" r=\"2\"/><circle class=\"dotf\" cx=\"120\" cy=\"50\" r=\"2\"/><path class=\"ln2\" d=\"M40 120 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6\"/><text class=\"s2\" x=\"8\" y=\"14\">[입면도] 벽체 결함</text><text class=\"s2\" x=\"188\" y=\"50\">기포</text><text class=\"s2 r\" x=\"188\" y=\"74\">Cold Joint</text><text class=\"s2\" x=\"188\" y=\"124\">곰보</text></svg>",
       "pts": [
        "곰보: 다짐 부족·Paste 누출",
        "기포: 기포 미배출·박리제 과다"
       ]
      },
      {
       "t": "Cold Joint·백화",
       "box": [
        {
         "h": "Cold Joint",
         "k": [
          "이어치기 시간 초과"
         ]
        },
        {
         "h": "백화·녹물",
         "k": [
          "수분 이동",
          "결속선 노출"
         ]
        }
       ],
       "to": "시간·수분 관리 미흡이 원인"
      },
      {
       "t": "레이턴스·배부름",
       "box": [
        {
         "h": "레이턴스",
         "k": [
          "블리딩 상부 취약층"
         ]
        },
        {
         "h": "하부 배부름",
         "k": [
          "측압·거푸집 변형"
         ]
        }
       ],
       "to": "배합·거푸집 강성 부족"
      }
     ]
    },
    {
     "h": "방지대책",
     "subs": [
      {
       "t": "거푸집 수밀·해체시기",
       "fig": "<svg viewBox=\"0 0 300 150\"><path class=\"ln\" d=\"M30 130 H290 M30 130 V20\"/><path class=\"bl\" d=\"M30 130 C70 70 140 40 280 30\"/><path class=\"rd dash\" d=\"M30 92 H290\"/><text class=\"s2\" x=\"8\" y=\"14\">[그래프] 해체 강도</text><text class=\"s2\" x=\"286\" y=\"146\" text-anchor=\"end\">재령</text><text class=\"s2\" x=\"36\" y=\"30\">강도</text><text class=\"s2 r\" x=\"196\" y=\"86\">측면 5MPa↑</text><text class=\"s2\" x=\"170\" y=\"122\">해체 가능 시점</text></svg>",
       "pts": [
        "측면 5MPa↑·슬래브 2/3 fck",
        "틈막이·박리제 균일 도포"
       ]
      },
      {
       "t": "낙하높이·연속 타설",
       "fig": "<svg viewBox=\"0 0 300 150\"><line class=\"ln\" x1=\"10\" y1=\"132\" x2=\"290\" y2=\"132\"/><rect class=\"conc\" x=\"40\" y=\"104\" width=\"160\" height=\"28\"/><path class=\"ln\" d=\"M120 18 V64\"/><line class=\"ar\" x1=\"120\" y1=\"66\" x2=\"120\" y2=\"100\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 낙하높이</text><text class=\"s2\" x=\"130\" y=\"40\">호스·슈트</text><text class=\"s2 r\" x=\"130\" y=\"88\">1.5m 이하</text><text class=\"s2\" x=\"210\" y=\"124\">연속 타설</text></svg>",
       "pts": [
        "호스·슈트 낮춰 1.5m 이하",
        "이어치기 2.0h(25℃↑)·2.5h"
       ]
      },
      {
       "t": "다짐·기포 배출",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"20\" y=\"30\" width=\"260\" height=\"70\"/><path class=\"ln2 dash\" d=\"M20 72 H280\"/><path class=\"rd\" d=\"M80 20 V82 M180 20 V82\"/><line class=\"ln\" x1=\"80\" y1=\"112\" x2=\"180\" y2=\"112\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 진동다짐</text><text class=\"s2 r\" x=\"130\" y=\"132\" text-anchor=\"middle\">간격 0.5m 이하</text><text class=\"s2\" x=\"196\" y=\"86\">하층 0.1m 삽입</text><text class=\"s2\" x=\"24\" y=\"66\">상층</text></svg>",
       "pts": [
        "진동기 0.5m 간격·하층 0.1m",
        "거푸집 외부 두드림 → 기포 배출"
       ]
      }
     ]
    },
    {
     "h": "결함 보수",
     "subs": [
      {
       "t": "결함별 보수",
       "box": [
        {
         "h": "곰보",
         "k": [
          "쪼아내기",
          "폴리머 모르타르"
         ]
        },
        {
         "h": "백화",
         "k": [
          "세척",
          "발수제"
         ]
        }
       ],
       "to": "원인 제거 후 내구성 회복 위주 보수"
      }
     ]
    }
   ],
   "end": "표면결함은 거푸집 수밀·해체시기와 연속 타설·다짐 기준으로 예방하고 발생 시 내구성 회복 위주 보수",
   "g": "콘크리트"
  },
  {
   "ss": 33,
   "figT": "벽체 입면 표면결함 분포",
   "svg": "<svg viewBox=\"0 0 480 280\"><rect class=\"conc\" x=\"60\" y=\"40\" width=\"240\" height=\"210\"/><rect class=\"bx2\" x=\"60\" y=\"40\" width=\"240\" height=\"12\"/><path class=\"rd dash\" d=\"M60 130 H300\"/><circle class=\"dotf\" cx=\"110\" cy=\"90\" r=\"3\"/><circle class=\"dotf\" cx=\"160\" cy=\"80\" r=\"3\"/><circle class=\"dotf\" cx=\"220\" cy=\"96\" r=\"3\"/><path class=\"ln2\" d=\"M80 230 l8 -8 l8 8 l8 -8 l8 8 l8 -8 l8 8\"/><path class=\"ln\" d=\"M300 210 Q316 230 300 250\"/><path class=\"ln2\" d=\"M250 140 V196 M262 140 V180\"/><text class=\"b\" x=\"10\" y=\"20\">[입면도] 벽체 표면결함</text><text class=\"s2\" x=\"310\" y=\"50\">레이턴스</text><text class=\"s2\" x=\"310\" y=\"92\">기포(Bug hole)</text><text class=\"n\" x=\"318\" y=\"114\" text-anchor=\"middle\">③</text><text class=\"s2 r\" x=\"310\" y=\"136\">Cold Joint</text><text class=\"n\" x=\"332\" y=\"156\" text-anchor=\"middle\">②</text><text class=\"s2\" x=\"310\" y=\"186\">백화·녹물</text><text class=\"s2\" x=\"320\" y=\"236\">하부 배부름</text><text class=\"s2\" x=\"120\" y=\"270\" text-anchor=\"middle\">곰보(Honeycomb)</text><text class=\"n\" x=\"48\" y=\"230\" text-anchor=\"middle\">①</text></svg>",
   "read": "①하부 다짐 부족·Paste 누출로 곰보·배부름 → ②이어치기 시간 초과로 Cold Joint → ③표면 기포·백화·레이턴스",
   "flow": [
    "재료·배합",
    "거푸집 조립",
    "타설·다짐",
    "양생",
    "해체·보수"
   ],
   "no": 532,
   "topic": "응결·경화 중 표면결함",
   "q": "콘크리트 타설 후, 응결 및 경화과정에서 콘크리트의 표면에서 발생할 수 있는 결함의 종류와 원인 및 대책에 대하여 기술하시오.",
   "tip": "응결·경화 과정 결함 = 블리딩·레이턴스·침하균열·소성수축균열·백화 → 원인(수분 이동) → 대책(배합·Tamping·초기양생)",
   "key": [
    "Bleeding",
    "레이턴스",
    "침하균열 1~3h",
    "소성수축균열 2.5~9h",
    "증발 > 블리딩",
    "백화",
    "Tamping",
    "Mist·피막양생"
   ],
   "wwh": [
    "응결·경화 중 표면결함",
    "내구성·수밀성 저하",
    "수분 이동 제어·초기양생"
   ],
   "code": "블·레·침·소·백 / 배합↓·Tamping·즉시 양생",
   "ov": [
    "① 응결·경화 과정 표면결함은 블리딩·레이턴스·침하균열·소성수축균열·백화 등",
    "② 대부분 수분 이동이 원인이므로 배합·타설·초기양생 단계에서 수분 관리"
   ],
   "tree": {
    "h": "결함 종류",
    "cols": [
     {
      "h": "블리딩 계열",
      "k": [
       "레이턴스",
       "침하균열"
      ]
     },
     {
      "h": "증발 계열",
      "k": [
       "소성수축균열",
       "표면 건조"
      ]
     },
     {
      "h": "수분 이동",
      "k": [
       "백화",
       "녹물 얼룩"
      ]
     }
    ],
    "to": "블리딩·증발 균형 관리 + 초기양생"
   },
   "blocks": [
    {
     "h": "결함의 종류와 원인",
     "subs": [
      {
       "t": "블리딩·레이턴스",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"30\" y=\"40\" width=\"160\" height=\"96\"/><rect class=\"bx2\" x=\"30\" y=\"30\" width=\"160\" height=\"10\"/><line class=\"ar\" x1=\"70\" y1=\"120\" x2=\"70\" y2=\"46\"/><line class=\"ar\" x1=\"150\" y1=\"52\" x2=\"150\" y2=\"120\"/><circle class=\"dotf\" cx=\"110\" cy=\"96\" r=\"5\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] Bleeding</text><text class=\"s2\" x=\"198\" y=\"38\">레이턴스</text><text class=\"s2 bl\" x=\"198\" y=\"70\">물 상승</text><text class=\"s2\" x=\"198\" y=\"112\">고체입자 침하</text></svg>",
       "pts": [
        "물 상승·고체입자 침하",
        "상부 취약층(레이턴스) 형성"
       ]
      },
      {
       "t": "침하균열",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"20\" y=\"40\" width=\"200\" height=\"90\"/><circle class=\"dotf\" cx=\"80\" cy=\"64\" r=\"7\"/><circle class=\"dotf\" cx=\"160\" cy=\"64\" r=\"7\"/><path class=\"rd\" d=\"M80 40 l-3 8 l4 6 M160 40 l3 8 l-4 6\"/><line class=\"ar\" x1=\"120\" y1=\"56\" x2=\"120\" y2=\"78\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 침하균열</text><text class=\"s2 r\" x=\"296\" y=\"30\" text-anchor=\"end\">철근 위 균열</text><text class=\"s2\" x=\"228\" y=\"90\">자중 침하</text><text class=\"s2 r\" x=\"120\" y=\"146\" text-anchor=\"middle\">타설 후 1~3h</text></svg>",
       "pts": [
        "블리딩 침하가 철근에 구속",
        "타설 후 1~3시간 발생"
       ]
      },
      {
       "t": "소성수축균열",
       "fig": "<svg viewBox=\"0 0 300 150\"><path class=\"ln\" d=\"M30 130 H290 M30 130 V20\"/><path class=\"rd\" d=\"M30 110 C100 80 180 60 280 40\"/><path class=\"bl\" d=\"M30 60 C100 80 180 110 280 120\"/><text class=\"s2\" x=\"8\" y=\"14\">[그래프] 증발 vs 블리딩</text><text class=\"s2\" x=\"286\" y=\"146\" text-anchor=\"end\">시간</text><text class=\"s2 r\" x=\"226\" y=\"34\" text-anchor=\"end\">증발속도</text><text class=\"s2 bl\" x=\"200\" y=\"98\">블리딩속도</text><text class=\"s2\" x=\"140\" y=\"50\">교차 후 균열</text></svg>",
       "pts": [
        "증발속도 > 블리딩속도",
        "타설 후 2.5~9시간 발생"
       ]
      }
     ]
    },
    {
     "h": "방지대책",
     "subs": [
      {
       "t": "배합 관리",
       "box": [
        {
         "h": "배합",
         "k": [
          "단위수량 최소",
          "W/B 낮게"
         ]
        },
        {
         "h": "혼화제",
         "k": [
          "AE제·감수제"
         ]
        }
       ],
       "to": "블리딩량 저감"
      },
      {
       "t": "Tamping·재진동",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"20\" y=\"70\" width=\"200\" height=\"60\"/><path class=\"ln\" d=\"M70 70 L130 70 M100 70 L120 40 L150 40\"/><path class=\"rd\" d=\"M170 70 l-3 8 l4 6\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] Tamping</text><text class=\"s2\" x=\"156\" y=\"36\">흙손·Tamping</text><text class=\"s2 r\" x=\"176\" y=\"98\">균열 폐합</text><text class=\"s2 r\" x=\"120\" y=\"146\" text-anchor=\"middle\">초결 전 실시</text></svg>",
       "pts": [
        "초결 전 Tamping으로 폐합",
        "과도한 Tamping 금지"
       ]
      },
      {
       "t": "초기양생",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"20\" y=\"96\" width=\"260\" height=\"34\"/><path class=\"ln2 dash\" d=\"M60 40 L50 90 M100 40 L100 90 M140 40 L150 90\"/><rect class=\"bx\" x=\"200\" y=\"40\" width=\"10\" height=\"56\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 초기 양생</text><text class=\"s2\" x=\"100\" y=\"34\" text-anchor=\"middle\">Mist 분무</text><text class=\"s2\" x=\"218\" y=\"60\">바람막이</text><text class=\"s2 r\" x=\"150\" y=\"146\" text-anchor=\"middle\">피막양생제·습윤</text></svg>",
       "pts": [
        "타설 직후 Mist·습윤양생",
        "피막양생제·바람막이"
       ]
      },
      {
       "t": "레이턴스·백화 처리",
       "steps": [
        "블리딩수 제거",
        "레이턴스 제거 후 이어치기",
        "백화: 세척·발수제"
       ]
      }
     ]
    }
   ],
   "end": "응결·경화 중 표면결함은 단위수량 저감, 초결 전 Tamping, 타설 직후 습윤·피막양생으로 수분 이동을 제어해 예방",
   "g": "콘크리트"
  },
  {
   "ss": 35,
   "figT": "경화 전 초기균열 (침하·소성수축)",
   "svg": "<svg viewBox=\"0 0 480 280\"><rect class=\"conc\" x=\"40\" y=\"70\" width=\"300\" height=\"160\"/><circle class=\"dotf\" cx=\"120\" cy=\"110\" r=\"9\"/><circle class=\"dotf\" cx=\"260\" cy=\"110\" r=\"9\"/><path class=\"rd\" d=\"M120 70 l-4 10 l5 8 l-3 8 M260 70 l4 10 l-5 8 l3 8\"/><line class=\"ar\" x1=\"190\" y1=\"200\" x2=\"190\" y2=\"120\"/><line class=\"ar\" x1=\"80\" y1=\"140\" x2=\"80\" y2=\"210\"/><line class=\"ar\" x1=\"170\" y1=\"66\" x2=\"170\" y2=\"30\"/><line class=\"ar\" x1=\"230\" y1=\"66\" x2=\"230\" y2=\"30\"/><path class=\"rd\" d=\"M300 70 l-6 6 l8 4 l-6 6\"/><text class=\"b\" x=\"10\" y=\"20\">[단면도] 경화 전 초기균열</text><text class=\"s2 bl\" x=\"198\" y=\"170\">블리딩수 상승</text><text class=\"n\" x=\"214\" y=\"150\" text-anchor=\"middle\">①</text><text class=\"s2\" x=\"48\" y=\"250\">골재 침하</text><text class=\"s2 r\" x=\"120\" y=\"60\" text-anchor=\"middle\">침하균열</text><text class=\"n\" x=\"66\" y=\"60\" text-anchor=\"middle\">②</text><text class=\"s2\" x=\"200\" y=\"40\" text-anchor=\"middle\">증발</text><text class=\"s2 r\" x=\"350\" y=\"80\">소성수축균열</text><text class=\"n\" x=\"364\" y=\"104\" text-anchor=\"middle\">③</text><text class=\"s2\" x=\"350\" y=\"130\">1~3h / 2.5~9h</text></svg>",
   "read": "①블리딩으로 물 상승·골재 침하 → ②철근에 걸려 침하균열(1~3h) → ③증발>블리딩이면 소성수축균열(2.5~9h)",
   "flow": [
    "타설",
    "블리딩·침하",
    "표면 증발",
    "초기균열",
    "Tamping·양생"
   ],
   "no": 541,
   "topic": "침하균열 시기·원인·대책",
   "q": "미경화 콘크리트의 침하균열에 대하여 기술하시오. 1) 발생 시기 2) 원인 3) 대책",
   "tip": "요구 3항목(발생 시기 / 원인 / 대책) 그대로 — 1~3시간, 블리딩 침하+철근 구속, 다짐·타설높이·Tamping",
   "key": [
    "침하균열",
    "Bleeding 침하",
    "철근 상부 구속",
    "타설 후 1~3시간",
    "진동 0.5m·하층 0.1m",
    "낙하높이 1.5m",
    "30분당 1~1.5m",
    "초결 전 Tamping"
   ],
   "wwh": [
    "미경화 침하균열",
    "철근 부식·수밀성 저하",
    "다짐·타설높이·Tamping"
   ],
   "code": "시기 1~3h / 원인 “재·철·시” / 대책 “다·타·탬”",
   "ov": [
    "① 타설 후 Bleeding으로 상면이 침하할 때 철근 상부를 따라 표면에 생기는 균열",
    "② 보·넓은 Slab 상부 철근을 따라 1~3시간 내 발생 → 즉시 Tamping으로 폐합"
   ],
   "tree": {
    "h": "침하균열 원인",
    "cols": [
     {
      "h": "재료",
      "k": [
       "Slump 큼",
       "Bleeding 과다"
      ]
     },
     {
      "h": "철근",
      "k": [
       "철근 직경 큼",
       "피복두께 작음"
      ]
     },
     {
      "h": "시공",
      "k": [
       "다짐 불충분",
       "타설 높이 과다"
      ]
     }
    ],
    "to": "침하 종료 전 균열 → 즉시 재다짐"
   },
   "blocks": [
    {
     "h": "발생 시기",
     "subs": [
      {
       "t": "타설 후 1~3시간",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"20\" y=\"40\" width=\"200\" height=\"90\"/><circle class=\"dotf\" cx=\"80\" cy=\"64\" r=\"7\"/><circle class=\"dotf\" cx=\"160\" cy=\"64\" r=\"7\"/><path class=\"rd\" d=\"M80 40 l-3 8 l4 6 M160 40 l3 8 l-4 6\"/><line class=\"ar\" x1=\"120\" y1=\"56\" x2=\"120\" y2=\"78\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 침하균열</text><text class=\"s2 r\" x=\"296\" y=\"30\" text-anchor=\"end\">철근 위 균열</text><text class=\"s2\" x=\"228\" y=\"90\">자중 침하</text><text class=\"s2 r\" x=\"120\" y=\"146\" text-anchor=\"middle\">타설 후 1~3h</text></svg>",
       "pts": [
        "블리딩 진행 중 자중 침하",
        "보·Slab 상부 철근 따라 발생"
       ]
      }
     ]
    },
    {
     "h": "원인",
     "subs": [
      {
       "t": "블리딩·침하 Mechanism",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"30\" y=\"40\" width=\"160\" height=\"96\"/><rect class=\"bx2\" x=\"30\" y=\"30\" width=\"160\" height=\"10\"/><line class=\"ar\" x1=\"70\" y1=\"120\" x2=\"70\" y2=\"46\"/><line class=\"ar\" x1=\"150\" y1=\"52\" x2=\"150\" y2=\"120\"/><circle class=\"dotf\" cx=\"110\" cy=\"96\" r=\"5\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] Bleeding</text><text class=\"s2\" x=\"198\" y=\"38\">레이턴스</text><text class=\"s2 bl\" x=\"198\" y=\"70\">물 상승</text><text class=\"s2\" x=\"198\" y=\"112\">고체입자 침하</text></svg>",
       "pts": [
        "물 상승·고체입자 침하",
        "철근·단면변화부에서 구속"
       ]
      },
      {
       "t": "재료·시공 원인",
       "box": [
        {
         "h": "재료",
         "k": [
          "단위수량·Slump 큼"
         ]
        },
        {
         "h": "시공",
         "k": [
          "다짐 불충분",
          "타설 높이 과다"
         ]
        }
       ],
       "to": "침하량 증가 → 철근 위 인장균열"
      }
     ]
    },
    {
     "h": "대책",
     "subs": [
      {
       "t": "진동다짐 관리",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"20\" y=\"30\" width=\"260\" height=\"70\"/><path class=\"ln2 dash\" d=\"M20 72 H280\"/><path class=\"rd\" d=\"M80 20 V82 M180 20 V82\"/><line class=\"ln\" x1=\"80\" y1=\"112\" x2=\"180\" y2=\"112\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 진동다짐</text><text class=\"s2 r\" x=\"130\" y=\"132\" text-anchor=\"middle\">간격 0.5m 이하</text><text class=\"s2\" x=\"196\" y=\"86\">하층 0.1m 삽입</text><text class=\"s2\" x=\"24\" y=\"66\">상층</text></svg>",
       "pts": [
        "연직 삽입, 간격 0.5m 이하",
        "하층 0.1m 삽입"
       ]
      },
      {
       "t": "타설 높이·속도",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"40\" y=\"96\" width=\"140\" height=\"34\"/><rect class=\"conc\" x=\"40\" y=\"62\" width=\"140\" height=\"34\"/><rect class=\"bx3\" x=\"40\" y=\"28\" width=\"140\" height=\"34\"/><path class=\"rd\" d=\"M196 130 V62\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 분할타설</text><text class=\"s2 r\" x=\"204\" y=\"100\">30분당 1~1.5m</text><text class=\"s2\" x=\"110\" y=\"50\" text-anchor=\"middle\">다음 층</text><text class=\"s2\" x=\"110\" y=\"146\" text-anchor=\"middle\">침하 안정 후 이어치기</text></svg>",
       "pts": [
        "30분당 1~1.5m, 낙하 1.5m 이하",
        "벽·기둥 침하 후 슬래브 타설"
       ]
      },
      {
       "t": "Tamping·현장조치",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"20\" y=\"70\" width=\"200\" height=\"60\"/><path class=\"ln\" d=\"M70 70 L130 70 M100 70 L120 40 L150 40\"/><path class=\"rd\" d=\"M170 70 l-3 8 l4 6\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] Tamping</text><text class=\"s2\" x=\"156\" y=\"36\">흙손·Tamping</text><text class=\"s2 r\" x=\"176\" y=\"98\">균열 폐합</text><text class=\"s2 r\" x=\"120\" y=\"146\" text-anchor=\"middle\">초결 전 실시</text></svg>",
       "pts": [
        "응결 전: 재진동·Tamping",
        "경화 후: Sealing·주입 보수"
       ]
      }
     ]
    }
   ],
   "end": "침하균열은 단위수량·타설높이·다짐 관리로 예방하고 발생 즉시 응결 전 Tamping으로 제거",
   "g": "콘크리트"
  },
  {
   "ss": 35,
   "figT": "경화 전 초기균열 (침하·소성수축)",
   "svg": "<svg viewBox=\"0 0 480 280\"><rect class=\"conc\" x=\"40\" y=\"70\" width=\"300\" height=\"160\"/><circle class=\"dotf\" cx=\"120\" cy=\"110\" r=\"9\"/><circle class=\"dotf\" cx=\"260\" cy=\"110\" r=\"9\"/><path class=\"rd\" d=\"M120 70 l-4 10 l5 8 l-3 8 M260 70 l4 10 l-5 8 l3 8\"/><line class=\"ar\" x1=\"190\" y1=\"200\" x2=\"190\" y2=\"120\"/><line class=\"ar\" x1=\"80\" y1=\"140\" x2=\"80\" y2=\"210\"/><line class=\"ar\" x1=\"170\" y1=\"66\" x2=\"170\" y2=\"30\"/><line class=\"ar\" x1=\"230\" y1=\"66\" x2=\"230\" y2=\"30\"/><path class=\"rd\" d=\"M300 70 l-6 6 l8 4 l-6 6\"/><text class=\"b\" x=\"10\" y=\"20\">[단면도] 경화 전 초기균열</text><text class=\"s2 bl\" x=\"198\" y=\"170\">블리딩수 상승</text><text class=\"n\" x=\"214\" y=\"150\" text-anchor=\"middle\">①</text><text class=\"s2\" x=\"48\" y=\"250\">골재 침하</text><text class=\"s2 r\" x=\"120\" y=\"60\" text-anchor=\"middle\">침하균열</text><text class=\"n\" x=\"66\" y=\"60\" text-anchor=\"middle\">②</text><text class=\"s2\" x=\"200\" y=\"40\" text-anchor=\"middle\">증발</text><text class=\"s2 r\" x=\"350\" y=\"80\">소성수축균열</text><text class=\"n\" x=\"364\" y=\"104\" text-anchor=\"middle\">③</text><text class=\"s2\" x=\"350\" y=\"130\">1~3h / 2.5~9h</text></svg>",
   "read": "①블리딩으로 물 상승·골재 침하 → ②철근에 걸려 침하균열(1~3h) → ③증발>블리딩이면 소성수축균열(2.5~9h)",
   "flow": [
    "타설",
    "블리딩·침하",
    "표면 증발",
    "초기균열",
    "Tamping·양생"
   ],
   "no": 542,
   "topic": "경화 전 초기균열",
   "q": "현장 콘크리트 타설 후 경화되기 전에 발생하는 초기 균열 및 방지대책에 대하여 설명하시오.",
   "tip": "종류 3가지(침하·소성수축·거푸집 변형)를 그림 1개로 → 원인 각각 → 대책은 공통 + 종류별",
   "key": [
    "침하균열",
    "소성수축균열",
    "거푸집 변형 균열",
    "증발속도 > 블리딩속도",
    "1~3h·2.5~9h",
    "Tamping",
    "Mist·피막양생",
    "동바리 강성"
   ],
   "wwh": [
    "경화 전 초기균열",
    "내구성·수밀성 저하",
    "블리딩·증발·거푸집 관리"
   ],
   "code": "침·소·거 / 침하는 Tamping, 소성은 Mist·피막",
   "ov": [
    "① 경화 전 블리딩에 따른 침하균열, 표면 증발에 따른 소성수축균열이 대표적",
    "② 내구성·수밀성 저하의 시작점이므로 수분관리·Tamping·즉시 양생으로 방지"
   ],
   "tree": {
    "h": "초기균열 종류",
    "cols": [
     {
      "h": "침하균열",
      "k": [
       "블리딩 침하",
       "철근 구속",
       "타설 후 1~3h"
      ]
     },
     {
      "h": "소성수축균열",
      "k": [
       "증발 > 블리딩",
       "표면 수분 손실",
       "타설 후 2.5~9h"
      ]
     },
     {
      "h": "거푸집 변형",
      "k": [
       "경화 전 진동",
       "동바리 침하"
      ]
     }
    ],
    "to": "블리딩·증발 균형 관리 + 거푸집 강성 확보"
   },
   "blocks": [
    {
     "h": "초기균열 종류별 원인",
     "subs": [
      {
       "t": "침하균열",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"20\" y=\"40\" width=\"200\" height=\"90\"/><circle class=\"dotf\" cx=\"80\" cy=\"64\" r=\"7\"/><circle class=\"dotf\" cx=\"160\" cy=\"64\" r=\"7\"/><path class=\"rd\" d=\"M80 40 l-3 8 l4 6 M160 40 l3 8 l-4 6\"/><line class=\"ar\" x1=\"120\" y1=\"56\" x2=\"120\" y2=\"78\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 침하균열</text><text class=\"s2 r\" x=\"296\" y=\"30\" text-anchor=\"end\">철근 위 균열</text><text class=\"s2\" x=\"228\" y=\"90\">자중 침하</text><text class=\"s2 r\" x=\"120\" y=\"146\" text-anchor=\"middle\">타설 후 1~3h</text></svg>",
       "pts": [
        "블리딩 → 상면 침하",
        "철근·단차부 구속 → 인장균열"
       ]
      },
      {
       "t": "소성수축균열",
       "fig": "<svg viewBox=\"0 0 300 150\"><path class=\"ln\" d=\"M30 130 H290 M30 130 V20\"/><path class=\"rd\" d=\"M30 110 C100 80 180 60 280 40\"/><path class=\"bl\" d=\"M30 60 C100 80 180 110 280 120\"/><text class=\"s2\" x=\"8\" y=\"14\">[그래프] 증발 vs 블리딩</text><text class=\"s2\" x=\"286\" y=\"146\" text-anchor=\"end\">시간</text><text class=\"s2 r\" x=\"226\" y=\"34\" text-anchor=\"end\">증발속도</text><text class=\"s2 bl\" x=\"200\" y=\"98\">블리딩속도</text><text class=\"s2\" x=\"140\" y=\"50\">교차 후 균열</text></svg>",
       "pts": [
        "Bleeding < 증발속도",
        "수분 손실 → 체적 감소"
       ]
      },
      {
       "t": "거푸집 변형 균열",
       "box": [
        {
         "h": "외력",
         "k": [
          "바람·진동",
          "경화 전 하중"
         ]
        },
        {
         "h": "지보",
         "k": [
          "지보공 침하",
          "거푸집 누수"
         ]
        }
       ],
       "to": "국부 단차·장방향 균열"
      }
     ]
    },
    {
     "h": "방지대책",
     "subs": [
      {
       "t": "공통: 배합·주변 공정",
       "box": [
        {
         "h": "배합",
         "k": [
          "W/B·Slump 낮게",
          "AE제·감수제"
         ]
        },
        {
         "h": "주변 공정",
         "k": [
          "항타·진동 작업 금지"
         ]
        }
       ],
       "to": "블리딩·침하량 저감"
      },
      {
       "t": "침하: 다짐·Tamping",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"20\" y=\"70\" width=\"200\" height=\"60\"/><path class=\"ln\" d=\"M70 70 L130 70 M100 70 L120 40 L150 40\"/><path class=\"rd\" d=\"M170 70 l-3 8 l4 6\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] Tamping</text><text class=\"s2\" x=\"156\" y=\"36\">흙손·Tamping</text><text class=\"s2 r\" x=\"176\" y=\"98\">균열 폐합</text><text class=\"s2 r\" x=\"120\" y=\"146\" text-anchor=\"middle\">초결 전 실시</text></svg>",
       "pts": [
        "진동 0.5m·하층 0.1m",
        "초결 전 Tamping"
       ]
      },
      {
       "t": "소성수축: 초기양생",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"20\" y=\"96\" width=\"260\" height=\"34\"/><path class=\"ln2 dash\" d=\"M60 40 L50 90 M100 40 L100 90 M140 40 L150 90\"/><rect class=\"bx\" x=\"200\" y=\"40\" width=\"10\" height=\"56\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 초기 양생</text><text class=\"s2\" x=\"100\" y=\"34\" text-anchor=\"middle\">Mist 분무</text><text class=\"s2\" x=\"218\" y=\"60\">바람막이</text><text class=\"s2 r\" x=\"150\" y=\"146\" text-anchor=\"middle\">피막양생제·습윤</text></svg>",
       "pts": [
        "Mist 분무·수시 살수",
        "피막양생제·바람막이"
       ]
      },
      {
       "t": "거푸집·동바리 강성",
       "steps": [
        "긴결·강성 확보",
        "누수 방지 실링",
        "타설 중 변형 감시"
       ]
      }
     ]
    }
   ],
   "end": "초기균열은 단위수량 저감, 초결 전 Tamping, 타설 직후 습윤·피막양생, 거푸집 강성 확보로 사전 대응",
   "g": "콘크리트"
  },
  {
   "ss": 34,
   "figT": "경화 전 초기균열 (침하·소성수축)",
   "svg": "<svg viewBox=\"0 0 480 280\"><rect class=\"conc\" x=\"40\" y=\"70\" width=\"300\" height=\"160\"/><circle class=\"dotf\" cx=\"120\" cy=\"110\" r=\"9\"/><circle class=\"dotf\" cx=\"260\" cy=\"110\" r=\"9\"/><path class=\"rd\" d=\"M120 70 l-4 10 l5 8 l-3 8 M260 70 l4 10 l-5 8 l3 8\"/><line class=\"ar\" x1=\"190\" y1=\"200\" x2=\"190\" y2=\"120\"/><line class=\"ar\" x1=\"80\" y1=\"140\" x2=\"80\" y2=\"210\"/><line class=\"ar\" x1=\"170\" y1=\"66\" x2=\"170\" y2=\"30\"/><line class=\"ar\" x1=\"230\" y1=\"66\" x2=\"230\" y2=\"30\"/><path class=\"rd\" d=\"M300 70 l-6 6 l8 4 l-6 6\"/><text class=\"b\" x=\"10\" y=\"20\">[단면도] 경화 전 초기균열</text><text class=\"s2 bl\" x=\"198\" y=\"170\">블리딩수 상승</text><text class=\"n\" x=\"214\" y=\"150\" text-anchor=\"middle\">①</text><text class=\"s2\" x=\"48\" y=\"250\">골재 침하</text><text class=\"s2 r\" x=\"120\" y=\"60\" text-anchor=\"middle\">침하균열</text><text class=\"n\" x=\"66\" y=\"60\" text-anchor=\"middle\">②</text><text class=\"s2\" x=\"200\" y=\"40\" text-anchor=\"middle\">증발</text><text class=\"s2 r\" x=\"350\" y=\"80\">소성수축균열</text><text class=\"n\" x=\"364\" y=\"104\" text-anchor=\"middle\">③</text><text class=\"s2\" x=\"350\" y=\"130\">1~3h / 2.5~9h</text></svg>",
   "read": "①블리딩으로 물 상승·골재 침하 → ②철근에 걸려 침하균열(1~3h) → ③증발>블리딩이면 소성수축균열(2.5~9h)",
   "flow": [
    "타설",
    "블리딩·침하",
    "표면 증발",
    "초기균열",
    "Tamping·양생"
   ],
   "no": 543,
   "topic": "Bleeding 원인·저감대책",
   "q": "콘크리트공사에서 Bleeding 발생원인 및 저감대책에 대하여 설명하시오.",
   "tip": "고체입자 침하 ↔ 물 상승 그림 + 피해(레이턴스·철근 하부 수막·침하균열) + 원인(배합·타설·부재) → 저감대책",
   "key": [
    "Bleeding",
    "고체입자 침하·물 상승",
    "레이턴스",
    "철근 하부 수막",
    "물-결합재비",
    "단위수량 185kg/m³ 이하",
    "감수제·AE제",
    "분할타설"
   ],
   "wwh": [
    "블리딩(물 분리)",
    "부착강도·수밀성 저하",
    "배합·분할타설·다짐"
   ],
   "code": "원인 “배·타·부” / 저감 “W/B↓·단위수량↓·분할·다짐”",
   "ov": [
    "① 굳지 않은 콘크리트에서 무거운 고체입자가 침하하고 물과 미세입자가 상승하는 현상",
    "② 레이턴스·철근 하부 수막·침하균열을 유발하므로 배합설계·타설관리로 억제"
   ],
   "tree": {
    "h": "Bleeding 원인",
    "cols": [
     {
      "h": "배합",
      "k": [
       "W/B 큼",
       "골재 치수 부적정"
      ]
     },
     {
      "h": "타설",
      "k": [
       "과도한 다짐",
       "타설속도 빠름"
      ]
     },
     {
      "h": "부재",
      "k": [
       "타설 높이 높음",
       "단면적 넓음"
      ]
     }
    ],
    "to": "배합·타설 요인으로 재료분리 발생"
   },
   "blocks": [
    {
     "h": "Bleeding 발생원인",
     "subs": [
      {
       "t": "발생 Mechanism",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"30\" y=\"40\" width=\"160\" height=\"96\"/><rect class=\"bx2\" x=\"30\" y=\"30\" width=\"160\" height=\"10\"/><line class=\"ar\" x1=\"70\" y1=\"120\" x2=\"70\" y2=\"46\"/><line class=\"ar\" x1=\"150\" y1=\"52\" x2=\"150\" y2=\"120\"/><circle class=\"dotf\" cx=\"110\" cy=\"96\" r=\"5\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] Bleeding</text><text class=\"s2\" x=\"198\" y=\"38\">레이턴스</text><text class=\"s2 bl\" x=\"198\" y=\"70\">물 상승</text><text class=\"s2\" x=\"198\" y=\"112\">고체입자 침하</text></svg>",
       "pts": [
        "비중차로 고체입자 침하",
        "물·미세입자 상승 → 레이턴스"
       ]
      },
      {
       "t": "피해",
       "box": [
        {
         "h": "상부",
         "k": [
          "레이턴스",
          "침하균열"
         ]
        },
        {
         "h": "내부",
         "k": [
          "철근 하부 수막",
          "부착강도 저하"
         ]
        }
       ],
       "to": "수밀성·내구성 저하"
      },
      {
       "t": "원인",
       "steps": [
        "물-결합재비 큼",
        "골재 최대치수 부적정",
        "과도한 다짐·빠른 타설"
       ]
      }
     ]
    },
    {
     "h": "Bleeding 저감대책",
     "subs": [
      {
       "t": "배합 설계",
       "box": [
        {
         "h": "배합",
         "k": [
          "W/B 낮게",
          "단위수량 185kg/m³↓"
         ]
        },
        {
         "h": "혼화제",
         "k": [
          "감수제·AE제"
         ]
        }
       ],
       "to": "블리딩량 저감"
      },
      {
       "t": "분할타설·속도",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"40\" y=\"96\" width=\"140\" height=\"34\"/><rect class=\"conc\" x=\"40\" y=\"62\" width=\"140\" height=\"34\"/><rect class=\"bx3\" x=\"40\" y=\"28\" width=\"140\" height=\"34\"/><path class=\"rd\" d=\"M196 130 V62\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 분할타설</text><text class=\"s2 r\" x=\"204\" y=\"100\">30분당 1~1.5m</text><text class=\"s2\" x=\"110\" y=\"50\" text-anchor=\"middle\">다음 층</text><text class=\"s2\" x=\"110\" y=\"146\" text-anchor=\"middle\">침하 안정 후 이어치기</text></svg>",
       "pts": [
        "단면 높으면 분할타설",
        "30분당 1~1.5m"
       ]
      },
      {
       "t": "적정 다짐",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"20\" y=\"30\" width=\"260\" height=\"70\"/><path class=\"ln2 dash\" d=\"M20 72 H280\"/><path class=\"rd\" d=\"M80 20 V82 M180 20 V82\"/><line class=\"ln\" x1=\"80\" y1=\"112\" x2=\"180\" y2=\"112\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 진동다짐</text><text class=\"s2 r\" x=\"130\" y=\"132\" text-anchor=\"middle\">간격 0.5m 이하</text><text class=\"s2\" x=\"196\" y=\"86\">하층 0.1m 삽입</text><text class=\"s2\" x=\"24\" y=\"66\">상층</text></svg>",
       "pts": [
        "진동 0.5m·하층 0.1m",
        "진동기로 콘크리트 이동 금지"
       ]
      },
      {
       "t": "블리딩수 처리",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"20\" y=\"70\" width=\"200\" height=\"60\"/><path class=\"ln\" d=\"M70 70 L130 70 M100 70 L120 40 L150 40\"/><path class=\"rd\" d=\"M170 70 l-3 8 l4 6\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] Tamping</text><text class=\"s2\" x=\"156\" y=\"36\">흙손·Tamping</text><text class=\"s2 r\" x=\"176\" y=\"98\">균열 폐합</text><text class=\"s2 r\" x=\"120\" y=\"146\" text-anchor=\"middle\">초결 전 실시</text></svg>",
       "pts": [
        "블리딩수 제거",
        "초결 전 Tamping"
       ]
      }
     ]
    }
   ],
   "end": "Bleeding은 낮은 물-결합재비·단위수량과 분할타설·적정 다짐으로 억제하여 부착강도·수밀성 확보",
   "g": "콘크리트"
  },
  {
   "ss": 40,
   "figT": "기둥 단면 폭렬 Mechanism",
   "svg": "<svg viewBox=\"0 0 480 280\"><rect class=\"conc\" x=\"160\" y=\"50\" width=\"180\" height=\"180\"/><circle class=\"dotf\" cx=\"186\" cy=\"76\" r=\"6\"/><circle class=\"dotf\" cx=\"314\" cy=\"76\" r=\"6\"/><circle class=\"dotf\" cx=\"186\" cy=\"204\" r=\"6\"/><circle class=\"dotf\" cx=\"314\" cy=\"204\" r=\"6\"/><path class=\"rd\" d=\"M160 100 L186 112 L176 140 L160 148\"/><line class=\"ar\" x1=\"40\" y1=\"124\" x2=\"150\" y2=\"124\"/><line class=\"ar\" x1=\"40\" y1=\"160\" x2=\"150\" y2=\"160\"/><circle class=\"ln2 dash\" cx=\"250\" cy=\"140\" r=\"34\"/><path class=\"ln2\" d=\"M228 126 l18 8 M252 158 l16 -6\"/><text class=\"b\" x=\"10\" y=\"20\">[단면도] 기둥 폭렬 Mechanism</text><text class=\"s2\" x=\"40\" y=\"110\">화재 급가열</text><text class=\"n\" x=\"60\" y=\"186\" text-anchor=\"middle\">①</text><text class=\"s2\" x=\"250\" y=\"144\" text-anchor=\"middle\">수증기압</text><text class=\"n\" x=\"250\" y=\"196\" text-anchor=\"middle\">②</text><text class=\"s2 r\" x=\"70\" y=\"260\">표면 박리·비산</text><text class=\"n\" x=\"150\" y=\"228\" text-anchor=\"middle\">③</text><text class=\"s2\" x=\"350\" y=\"100\">치밀 조직</text><text class=\"s2\" x=\"350\" y=\"160\">PP섬유 → 증기 통로</text></svg>",
   "read": "①화재로 표면 급가열 → ②치밀한 내부에 수증기압 축적 → ③인장강도 초과로 표면 박리·비산(폭렬)",
   "flow": [
    "화재 발생",
    "표면 가열",
    "수증기압 증가",
    "팽창·인장",
    "폭렬"
   ],
   "no": 551,
   "topic": "화재 시 폭렬·방지대책",
   "q": "콘크리트 구조물의 화재 시 발생하는 폭렬(爆裂)현상 및 방지대책을 설명하시오.",
   "tip": "폭렬 Mechanism 그림(가열 → 수증기압 → 박리) + 대책 3원리(열 차단·증기 배출·비산 방지) + 발생 후 보수",
   "key": [
    "폭렬(Spalling)",
    "수증기압",
    "치밀 조직·저투수",
    "내화피복",
    "PP섬유",
    "Metal Lath·강재 띠",
    "CFT",
    "내화시간 3시간"
   ],
   "wwh": [
    "화재 시 폭렬",
    "단면손실·내력 저하",
    "차열·증기 배출·비산 방지"
   ],
   "code": "치밀→증기압→폭렬 / 피복·섬유·띠",
   "ov": [
    "① 화재 시 콘크리트 내부 수증기압과 열응력으로 표면이 박리·비산하는 현상",
    "② 단면 손실·철근 노출로 내력이 저하되므로 열 차단·증기 배출·비산 방지 대책"
   ],
   "tree": {
    "h": "폭렬 Mechanism",
    "cols": [
     {
      "h": "조직 치밀",
      "k": [
       "모세관 공극 감소",
       "저투수성"
      ]
     },
     {
      "h": "화재 가열",
      "k": [
       "표면 급가열",
       "수분 기화",
       "열응력"
      ]
     },
     {
      "h": "결과",
      "k": [
       "증기압 > 인장강도",
       "표면 박리·비산"
      ]
     }
    ],
    "to": "열 차단 + 수증기 배출 + 비산 방지"
   },
   "blocks": [
    {
     "h": "폭렬현상",
     "subs": [
      {
       "t": "폭렬 Mechanism",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"90\" y=\"30\" width=\"96\" height=\"96\"/><path class=\"rd\" d=\"M90 54 L104 60 L98 76 L90 80\"/><line class=\"ar\" x1=\"20\" y1=\"66\" x2=\"84\" y2=\"66\"/><circle class=\"ln2\" cx=\"138\" cy=\"78\" r=\"12\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 기둥 폭렬</text><text class=\"s2\" x=\"20\" y=\"56\">화재 가열</text><text class=\"s2\" x=\"196\" y=\"82\">수증기압</text><text class=\"s2 r\" x=\"138\" y=\"146\" text-anchor=\"middle\">표면 박리·비산</text></svg>",
       "pts": [
        "내부 수분 기화 → 수증기압 증가",
        "열응력 + 증기압 > 인장강도"
       ]
      },
      {
       "t": "피해",
       "box": [
        {
         "h": "구조",
         "k": [
          "단면 손실",
          "철근 노출·내력 저하"
         ]
        },
        {
         "h": "안전",
         "k": [
          "비산 파편",
          "피난·소화 지장"
         ]
        }
       ],
       "to": "보수·보강 비용 증가"
      }
     ]
    },
    {
     "h": "방지대책",
     "subs": [
      {
       "t": "열 차단: 내화피복",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"110\" y=\"40\" width=\"80\" height=\"80\"/><rect class=\"bx2\" x=\"100\" y=\"30\" width=\"100\" height=\"100\"/><rect class=\"conc\" x=\"110\" y=\"40\" width=\"80\" height=\"80\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 내화피복</text><text class=\"s2\" x=\"208\" y=\"52\">건식 석고보드</text><text class=\"s2\" x=\"208\" y=\"84\">습식 뿜칠</text><text class=\"s2 r\" x=\"150\" y=\"146\" text-anchor=\"middle\">기둥·보 3시간</text></svg>",
       "pts": [
        "건식(석고보드)·습식(뿜칠)·도료",
        "12층·50m 초과 기둥·보 3시간"
       ]
      },
      {
       "t": "증기 배출: PP섬유",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"20\" y=\"40\" width=\"160\" height=\"80\"/><path class=\"ln2\" d=\"M40 60 l20 10 M80 90 l22 -8 M120 56 l18 14 M60 104 l24 4\"/><path class=\"rd dash\" d=\"M180 80 H260\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] PP섬유 혼입</text><text class=\"s2 r\" x=\"196\" y=\"70\">증기 배출</text><text class=\"s2\" x=\"100\" y=\"140\" text-anchor=\"middle\">섬유 용융 → 미세 통로</text></svg>",
       "pts": [
        "화재 시 섬유 용융 → 미세 통로",
        "수증기압 배출로 폭렬 억제"
       ]
      },
      {
       "t": "비산 방지",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"100\" y=\"30\" width=\"96\" height=\"96\"/><rect class=\"rd\" x=\"94\" y=\"24\" width=\"108\" height=\"108\"/><path class=\"ln2\" d=\"M94 60 H202 M94 96 H202\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 비산 방지</text><text class=\"s2\" x=\"208\" y=\"46\">Metal Lath</text><text class=\"s2\" x=\"208\" y=\"80\">강재 띠</text><text class=\"s2\" x=\"148\" y=\"146\" text-anchor=\"middle\">탄소섬유·CFT</text></svg>",
       "pts": [
        "기둥 Metal Lath·강재 띠",
        "탄소섬유 부착·CFT 기둥"
       ]
      }
     ]
    },
    {
     "h": "발생 후 보수",
     "subs": [
      {
       "t": "조사·보수·보강",
       "steps": [
        "현장조사",
        "구조안전 진단",
        "보수: 표면처리·충전·주입",
        "보강: 강판·단면증대·탄소섬유"
       ]
      }
     ]
    }
   ],
   "end": "폭렬은 내화피복·PP섬유·비산 방지 대책을 설계에 반영하고 발생 시 진단 후 보수·보강으로 내력 회복",
   "g": "콘크리트"
  },
  {
   "ss": 40,
   "figT": "기둥 단면 폭렬 Mechanism",
   "svg": "<svg viewBox=\"0 0 480 280\"><rect class=\"conc\" x=\"160\" y=\"50\" width=\"180\" height=\"180\"/><circle class=\"dotf\" cx=\"186\" cy=\"76\" r=\"6\"/><circle class=\"dotf\" cx=\"314\" cy=\"76\" r=\"6\"/><circle class=\"dotf\" cx=\"186\" cy=\"204\" r=\"6\"/><circle class=\"dotf\" cx=\"314\" cy=\"204\" r=\"6\"/><path class=\"rd\" d=\"M160 100 L186 112 L176 140 L160 148\"/><line class=\"ar\" x1=\"40\" y1=\"124\" x2=\"150\" y2=\"124\"/><line class=\"ar\" x1=\"40\" y1=\"160\" x2=\"150\" y2=\"160\"/><circle class=\"ln2 dash\" cx=\"250\" cy=\"140\" r=\"34\"/><path class=\"ln2\" d=\"M228 126 l18 8 M252 158 l16 -6\"/><text class=\"b\" x=\"10\" y=\"20\">[단면도] 기둥 폭렬 Mechanism</text><text class=\"s2\" x=\"40\" y=\"110\">화재 급가열</text><text class=\"n\" x=\"60\" y=\"186\" text-anchor=\"middle\">①</text><text class=\"s2\" x=\"250\" y=\"144\" text-anchor=\"middle\">수증기압</text><text class=\"n\" x=\"250\" y=\"196\" text-anchor=\"middle\">②</text><text class=\"s2 r\" x=\"70\" y=\"260\">표면 박리·비산</text><text class=\"n\" x=\"150\" y=\"228\" text-anchor=\"middle\">③</text><text class=\"s2\" x=\"350\" y=\"100\">치밀 조직</text><text class=\"s2\" x=\"350\" y=\"160\">PP섬유 → 증기 통로</text></svg>",
   "read": "①화재로 표면 급가열 → ②치밀한 내부에 수증기압 축적 → ③인장강도 초과로 표면 박리·비산(폭렬)",
   "flow": [
    "화재 발생",
    "표면 가열",
    "수증기압 증가",
    "팽창·인장",
    "폭렬"
   ],
   "no": 552,
   "topic": "고강도 폭렬·내화성능 관리",
   "q": "고강도콘크리트의 폭렬현상 발생원인과 방지대책 및 내화성능관리 기준에 대하여 설명하시오.",
   "tip": "대제목 3개(발생원인 / 방지대책 / 내화성능관리 기준) — 고강도 40MPa↑, 내화시간 기둥·보 3h, 50MPa↑ 관리기준",
   "key": [
    "고강도 40MPa 이상",
    "모세관 공극 감소",
    "수증기압",
    "내화피복",
    "PP섬유",
    "Metal Lath·강재 띠",
    "기둥·보 3시간",
    "50MPa↑ 내화성능 관리"
   ],
   "wwh": [
    "고강도 폭렬",
    "단면손실·내력 저하",
    "차열·증기 배출·관리기준"
   ],
   "code": "원인 “치밀·가열·함수” / 대책 “피·섬·띠” / 기준 “3h·50MPa”",
   "ov": [
    "① 고강도 콘크리트는 치밀한 조직으로 화재 시 수증기압이 빠지지 못해 폭렬 발생",
    "② 열 차단·증기 배출·비산 방지 대책과 내화성능 관리기준으로 화재 시 내력 유지"
   ],
   "tree": {
    "h": "발생원인",
    "cols": [
     {
      "h": "조직 치밀",
      "k": [
       "단위수량 감소",
       "모세관 공극 감소"
      ]
     },
     {
      "h": "화재 가열",
      "k": [
       "표면 급가열",
       "열응력"
      ]
     },
     {
      "h": "영향인자",
      "k": [
       "함수율 높음",
       "압축응력 부재"
      ]
     }
    ],
    "to": "수증기압 > 인장강도 → 폭렬"
   },
   "blocks": [
    {
     "h": "폭렬현상 발생원인",
     "subs": [
      {
       "t": "폭렬 Mechanism",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"90\" y=\"30\" width=\"96\" height=\"96\"/><path class=\"rd\" d=\"M90 54 L104 60 L98 76 L90 80\"/><line class=\"ar\" x1=\"20\" y1=\"66\" x2=\"84\" y2=\"66\"/><circle class=\"ln2\" cx=\"138\" cy=\"78\" r=\"12\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 기둥 폭렬</text><text class=\"s2\" x=\"20\" y=\"56\">화재 가열</text><text class=\"s2\" x=\"196\" y=\"82\">수증기압</text><text class=\"s2 r\" x=\"138\" y=\"146\" text-anchor=\"middle\">표면 박리·비산</text></svg>",
       "pts": [
        "내부 수분 기화 → 수증기압 증가",
        "열응력 + 증기압 > 인장강도"
       ]
      },
      {
       "t": "고강도화 영향",
       "steps": [
        "고성능 감수제·혼화재",
        "단위수량↓·C-S-H 증가",
        "모세관 공극 감소 → 저투수"
       ]
      }
     ]
    },
    {
     "h": "방지대책",
     "subs": [
      {
       "t": "열 차단: 내화피복",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"110\" y=\"40\" width=\"80\" height=\"80\"/><rect class=\"bx2\" x=\"100\" y=\"30\" width=\"100\" height=\"100\"/><rect class=\"conc\" x=\"110\" y=\"40\" width=\"80\" height=\"80\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 내화피복</text><text class=\"s2\" x=\"208\" y=\"52\">건식 석고보드</text><text class=\"s2\" x=\"208\" y=\"84\">습식 뿜칠</text><text class=\"s2 r\" x=\"150\" y=\"146\" text-anchor=\"middle\">기둥·보 3시간</text></svg>",
       "pts": [
        "건식(석고보드)·습식(뿜칠)·도료",
        "12층·50m 초과 기둥·보 3시간"
       ]
      },
      {
       "t": "증기 배출: PP섬유",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"20\" y=\"40\" width=\"160\" height=\"80\"/><path class=\"ln2\" d=\"M40 60 l20 10 M80 90 l22 -8 M120 56 l18 14 M60 104 l24 4\"/><path class=\"rd dash\" d=\"M180 80 H260\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] PP섬유 혼입</text><text class=\"s2 r\" x=\"196\" y=\"70\">증기 배출</text><text class=\"s2\" x=\"100\" y=\"140\" text-anchor=\"middle\">섬유 용융 → 미세 통로</text></svg>",
       "pts": [
        "화재 시 섬유 용융 → 미세 통로",
        "수증기압 배출로 폭렬 억제"
       ]
      },
      {
       "t": "비산 방지",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"100\" y=\"30\" width=\"96\" height=\"96\"/><rect class=\"rd\" x=\"94\" y=\"24\" width=\"108\" height=\"108\"/><path class=\"ln2\" d=\"M94 60 H202 M94 96 H202\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 비산 방지</text><text class=\"s2\" x=\"208\" y=\"46\">Metal Lath</text><text class=\"s2\" x=\"208\" y=\"80\">강재 띠</text><text class=\"s2\" x=\"148\" y=\"146\" text-anchor=\"middle\">탄소섬유·CFT</text></svg>",
       "pts": [
        "기둥 Metal Lath·강재 띠",
        "탄소섬유 부착·CFT 기둥"
       ]
      }
     ]
    },
    {
     "h": "내화성능관리 기준",
     "subs": [
      {
       "t": "내화시간·적용",
       "box": [
        {
         "h": "내화시간",
         "k": [
          "기둥·보 3시간",
          "바닥 2h·지붕 1h"
         ]
        },
        {
         "h": "대상",
         "k": [
          "12층·50m 초과",
          "50MPa↑ 기둥·보"
         ]
        }
       ],
       "to": "내화성능 인정·시험으로 확인"
      }
     ]
    }
   ],
   "end": "고강도 콘크리트 폭렬은 PP섬유·내화피복·비산 방지를 설계에 반영하고 내화성능 관리기준으로 성능 확인",
   "g": "콘크리트"
  },
  {
   "ss": 40,
   "figT": "기둥 단면 폭렬 Mechanism",
   "svg": "<svg viewBox=\"0 0 480 280\"><rect class=\"conc\" x=\"160\" y=\"50\" width=\"180\" height=\"180\"/><circle class=\"dotf\" cx=\"186\" cy=\"76\" r=\"6\"/><circle class=\"dotf\" cx=\"314\" cy=\"76\" r=\"6\"/><circle class=\"dotf\" cx=\"186\" cy=\"204\" r=\"6\"/><circle class=\"dotf\" cx=\"314\" cy=\"204\" r=\"6\"/><path class=\"rd\" d=\"M160 100 L186 112 L176 140 L160 148\"/><line class=\"ar\" x1=\"40\" y1=\"124\" x2=\"150\" y2=\"124\"/><line class=\"ar\" x1=\"40\" y1=\"160\" x2=\"150\" y2=\"160\"/><circle class=\"ln2 dash\" cx=\"250\" cy=\"140\" r=\"34\"/><path class=\"ln2\" d=\"M228 126 l18 8 M252 158 l16 -6\"/><text class=\"b\" x=\"10\" y=\"20\">[단면도] 기둥 폭렬 Mechanism</text><text class=\"s2\" x=\"40\" y=\"110\">화재 급가열</text><text class=\"n\" x=\"60\" y=\"186\" text-anchor=\"middle\">①</text><text class=\"s2\" x=\"250\" y=\"144\" text-anchor=\"middle\">수증기압</text><text class=\"n\" x=\"250\" y=\"196\" text-anchor=\"middle\">②</text><text class=\"s2 r\" x=\"70\" y=\"260\">표면 박리·비산</text><text class=\"n\" x=\"150\" y=\"228\" text-anchor=\"middle\">③</text><text class=\"s2\" x=\"350\" y=\"100\">치밀 조직</text><text class=\"s2\" x=\"350\" y=\"160\">PP섬유 → 증기 통로</text></svg>",
   "read": "①화재로 표면 급가열 → ②치밀한 내부에 수증기압 축적 → ③인장강도 초과로 표면 박리·비산(폭렬)",
   "flow": [
    "화재 발생",
    "표면 가열",
    "수증기압 증가",
    "팽창·인장",
    "폭렬"
   ],
   "no": 553,
   "topic": "폭렬 영향인자·원인·대책",
   "q": "고강도 콘크리트의 폭렬 현상 중 폭렬에 미치는 영향인자와 폭렬 현상의 발생원인과 대책에 대하여 설명하시오.",
   "tip": "대제목 3개(영향인자 / 발생원인 / 대책) — 영향인자 그래프(함수율·강도·가열속도↑ → 위험↑)",
   "key": [
    "함수율",
    "압축강도(치밀도)",
    "가열속도",
    "압축응력 부재(기둥)",
    "수증기압",
    "PP섬유",
    "내화피복",
    "비산 방지"
   ],
   "wwh": [
    "고강도 폭렬",
    "내력 급감·붕괴 위험",
    "영향인자 제어·차열"
   ],
   "code": "인자 “함·강·가·응” / 대책 “피·섬·띠”",
   "ov": [
    "① 고강도 콘크리트 폭렬은 함수율·강도·가열속도·압축응력이 클수록 커지는 현상",
    "② 영향인자를 제어하고 열 차단·증기 배출·비산 방지로 화재 시 내력 유지"
   ],
   "tree": {
    "h": "영향인자",
    "cols": [
     {
      "h": "재료",
      "k": [
       "함수율 높음",
       "강도 높음(치밀)"
      ]
     },
     {
      "h": "화재",
      "k": [
       "가열속도 빠름"
      ]
     },
     {
      "h": "부재",
      "k": [
       "압축응력 작용",
       "기둥 부재"
      ]
     }
    ],
    "to": "인자 제어 + 차열·증기 배출·비산 방지"
   },
   "blocks": [
    {
     "h": "폭렬에 미치는 영향인자",
     "subs": [
      {
       "t": "영향인자",
       "fig": "<svg viewBox=\"0 0 300 150\"><path class=\"ln\" d=\"M30 130 H290 M30 130 V20\"/><path class=\"rd\" d=\"M30 120 C110 110 190 70 280 30\"/><text class=\"s2\" x=\"8\" y=\"14\">[그래프] 폭렬 영향인자</text><text class=\"s2\" x=\"36\" y=\"30\">폭렬 위험</text><text class=\"s2\" x=\"286\" y=\"146\" text-anchor=\"end\">함수율·강도</text><text class=\"s2 r\" x=\"200\" y=\"92\">가열속도↑</text></svg>",
       "pts": [
        "함수율·강도·가열속도 클수록 위험",
        "압축응력 부재(기둥) 취약"
       ]
      }
     ]
    },
    {
     "h": "폭렬 현상의 발생원인",
     "subs": [
      {
       "t": "폭렬 Mechanism",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"90\" y=\"30\" width=\"96\" height=\"96\"/><path class=\"rd\" d=\"M90 54 L104 60 L98 76 L90 80\"/><line class=\"ar\" x1=\"20\" y1=\"66\" x2=\"84\" y2=\"66\"/><circle class=\"ln2\" cx=\"138\" cy=\"78\" r=\"12\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 기둥 폭렬</text><text class=\"s2\" x=\"20\" y=\"56\">화재 가열</text><text class=\"s2\" x=\"196\" y=\"82\">수증기압</text><text class=\"s2 r\" x=\"138\" y=\"146\" text-anchor=\"middle\">표면 박리·비산</text></svg>",
       "pts": [
        "내부 수분 기화 → 수증기압 증가",
        "열응력 + 증기압 > 인장강도"
       ]
      },
      {
       "t": "고강도화 조직",
       "steps": [
        "고성능 감수제·혼화재",
        "모세관 공극 감소",
        "수증기 배출 경로 부족"
       ]
      }
     ]
    },
    {
     "h": "대책",
     "subs": [
      {
       "t": "열 차단: 내화피복",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"110\" y=\"40\" width=\"80\" height=\"80\"/><rect class=\"bx2\" x=\"100\" y=\"30\" width=\"100\" height=\"100\"/><rect class=\"conc\" x=\"110\" y=\"40\" width=\"80\" height=\"80\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 내화피복</text><text class=\"s2\" x=\"208\" y=\"52\">건식 석고보드</text><text class=\"s2\" x=\"208\" y=\"84\">습식 뿜칠</text><text class=\"s2 r\" x=\"150\" y=\"146\" text-anchor=\"middle\">기둥·보 3시간</text></svg>",
       "pts": [
        "건식(석고보드)·습식(뿜칠)·도료",
        "12층·50m 초과 기둥·보 3시간"
       ]
      },
      {
       "t": "증기 배출: PP섬유",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"20\" y=\"40\" width=\"160\" height=\"80\"/><path class=\"ln2\" d=\"M40 60 l20 10 M80 90 l22 -8 M120 56 l18 14 M60 104 l24 4\"/><path class=\"rd dash\" d=\"M180 80 H260\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] PP섬유 혼입</text><text class=\"s2 r\" x=\"196\" y=\"70\">증기 배출</text><text class=\"s2\" x=\"100\" y=\"140\" text-anchor=\"middle\">섬유 용융 → 미세 통로</text></svg>",
       "pts": [
        "화재 시 섬유 용융 → 미세 통로",
        "수증기압 배출로 폭렬 억제"
       ]
      },
      {
       "t": "함수율·골재",
       "box": [
        {
         "h": "함수율",
         "k": [
          "충분한 건조"
         ]
        },
        {
         "h": "골재",
         "k": [
          "열팽창 작은 골재"
         ]
        }
       ],
       "to": "수증기압·열응력 저감"
      },
      {
       "t": "비산 방지",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"100\" y=\"30\" width=\"96\" height=\"96\"/><rect class=\"rd\" x=\"94\" y=\"24\" width=\"108\" height=\"108\"/><path class=\"ln2\" d=\"M94 60 H202 M94 96 H202\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] 비산 방지</text><text class=\"s2\" x=\"208\" y=\"46\">Metal Lath</text><text class=\"s2\" x=\"208\" y=\"80\">강재 띠</text><text class=\"s2\" x=\"148\" y=\"146\" text-anchor=\"middle\">탄소섬유·CFT</text></svg>",
       "pts": [
        "기둥 Metal Lath·강재 띠",
        "탄소섬유 부착·CFT 기둥"
       ]
      }
     ]
    }
   ],
   "end": "폭렬은 함수율·골재 등 영향인자를 제어하고 PP섬유·내화피복·비산 방지로 화재 시 내력 유지",
   "g": "콘크리트"
  },
  {
   "ss": 41,
   "figT": "노출콘크리트 거푸집 Cone·Form Tie 상세",
   "svg": "<svg viewBox=\"0 0 480 280\"><rect class=\"bx2\" x=\"80\" y=\"30\" width=\"20\" height=\"220\"/><rect class=\"bx2\" x=\"300\" y=\"30\" width=\"20\" height=\"220\"/><rect class=\"conc\" x=\"100\" y=\"120\" width=\"200\" height=\"130\"/><path class=\"rd\" d=\"M100 150 H300\"/><path class=\"ln\" d=\"M100 140 L124 144 V156 L100 160 M300 140 L276 144 V156 L300 160\"/><path class=\"ln2\" d=\"M140 30 V250 M260 30 V250\"/><path class=\"ln\" d=\"M194 10 V110 M206 10 V110\"/><path class=\"ln2 dash\" d=\"M100 200 H140\"/><text class=\"b\" x=\"10\" y=\"20\">[단면도] 노출콘크리트 거푸집</text><text class=\"s2\" x=\"20\" y=\"70\">코팅 합판</text><text class=\"n\" x=\"40\" y=\"96\" text-anchor=\"middle\">①</text><text class=\"s2\" x=\"330\" y=\"136\">Cone</text><text class=\"s2 r\" x=\"330\" y=\"166\">Packing Tape</text><text class=\"n\" x=\"420\" y=\"150\" text-anchor=\"middle\">②</text><text class=\"s2\" x=\"200\" y=\"270\" text-anchor=\"middle\">Form Tie</text><text class=\"s2\" x=\"216\" y=\"60\">트레미관</text><text class=\"n\" x=\"250\" y=\"100\" text-anchor=\"middle\">③</text><text class=\"s2\" x=\"20\" y=\"206\">피복두께</text><text class=\"s2\" x=\"330\" y=\"220\">연속타설</text></svg>",
   "read": "①코팅 합판으로 마감면 형성 → ②Cone·Packing Tape로 Tie 자국·Paste 누출 차단 → ③트레미관 연속타설",
   "wwh": [
    "무마감 노출콘크리트면",
    "미관·내구성 동시 확보",
    "Mock-up·거푸집·연속타설"
   ],
   "flow": [
    "Shop Dwg",
    "Mock-up",
    "거푸집·철근",
    "연속타설",
    "해체·보양"
   ],
   "no": 561,
   "topic": "제치장 거푸집·철근·타설",
   "q": "제치장콘크리트(Exposed Concrete)의 거푸집설치, 철근배근 및 콘크리트 타설 시 유의사항에 대하여 설명하시오.",
   "tip": "요구 3항목(거푸집설치 / 철근배근 / 타설) 그대로 — 합판 나누기·Cone·Packing Tape, 사보강근·녹물, 연속타설",
   "key": [
    "제치장(노출)콘크리트",
    "합판 나누기",
    "Cone·Form Tie",
    "Packing Tape",
    "박리제 미사용",
    "사보강근",
    "스테인리스 결속선",
    "연속타설·1.5m"
   ],
   "code": "거 “나누기·테이프·코팅” / 철 “사보강·녹물” / 타 “동일재료·연속·보양”",
   "ov": [
    "① 제치장콘크리트는 탈형 후 별도 마감 없이 콘크리트면 자체를 마감으로 쓰는 콘크리트",
    "② 거푸집·철근·타설 전 과정 품질이 그대로 마감면이므로 단계별 유의사항 관리"
   ],
   "tree": {
    "h": "하자 원인",
    "cols": [
     {
      "h": "거푸집",
      "k": [
       "합판 나누기 불량",
       "Paste 누출"
      ]
     },
     {
      "h": "철근",
      "k": [
       "피복 부족",
       "결속선 녹물"
      ]
     },
     {
      "h": "타설·양생",
      "k": [
       "Cold Joint",
       "색상 불균일"
      ]
     }
    ],
    "to": "거푸집·철근·타설 전 과정 품질이 곧 마감면"
   },
   "blocks": [
    {
     "h": "거푸집 설치 시 유의사항",
     "subs": [
      {
       "t": "합판 나누기",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"bx3\" x=\"20\" y=\"24\" width=\"200\" height=\"110\"/><path class=\"ln2\" d=\"M70 24 V134 M120 24 V134 M170 24 V134 M20 79 H220\"/><circle class=\"dotf\" cx=\"45\" cy=\"52\" r=\"3\"/><circle class=\"dotf\" cx=\"95\" cy=\"52\" r=\"3\"/><circle class=\"dotf\" cx=\"145\" cy=\"52\" r=\"3\"/><circle class=\"dotf\" cx=\"195\" cy=\"52\" r=\"3\"/><circle class=\"dotf\" cx=\"45\" cy=\"106\" r=\"3\"/><circle class=\"dotf\" cx=\"195\" cy=\"106\" r=\"3\"/><text class=\"s2\" x=\"8\" y=\"14\">[입면도] 합판 나누기</text><text class=\"s2\" x=\"228\" y=\"56\">Cone</text><text class=\"s2\" x=\"228\" y=\"84\">줄눈</text><text class=\"s2 r\" x=\"120\" y=\"148\" text-anchor=\"middle\">수평 중앙→양단</text></svg>",
       "pts": [
        "수평 중앙→양단, 수직 바닥→위",
        "Shop Dwg로 개구부 위치 반영"
       ]
      },
      {
       "t": "Paste 누출 방지",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"bx2\" x=\"40\" y=\"20\" width=\"14\" height=\"116\"/><rect class=\"bx2\" x=\"186\" y=\"20\" width=\"14\" height=\"116\"/><path class=\"rd\" d=\"M54 78 H186\"/><path class=\"ln\" d=\"M54 70 L72 74 V82 L54 86 M186 70 L168 74 V82 L186 86\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] Cone·Form Tie</text><text class=\"s2\" x=\"120\" y=\"70\" text-anchor=\"middle\">Form Tie</text><text class=\"s2\" x=\"206\" y=\"60\">Cone</text><text class=\"s2 r\" x=\"206\" y=\"100\">Packing Tape</text><text class=\"s2\" x=\"120\" y=\"148\" text-anchor=\"middle\">코팅 합판</text></svg>",
       "pts": [
        "Cone·Form Tie 사이 Packing Tape",
        "거푸집 이음부 Film 부착"
       ]
      },
      {
       "t": "합판 등급·박리제",
       "box": [
        {
         "h": "합판",
         "k": [
          "코팅·필름 최상등급",
          "전용 1회 원칙"
         ]
        },
        {
         "h": "박리제·모따기",
         "k": [
          "박리제 원칙 미사용",
          "모따기 하지 않음"
         ]
        }
       ],
       "to": "표면 얼룩 방지·선형 미관 확보"
      }
     ]
    },
    {
     "h": "철근 배근 시 유의사항",
     "subs": [
      {
       "t": "개구부 사보강근",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"20\" y=\"20\" width=\"200\" height=\"116\"/><rect class=\"bx\" x=\"80\" y=\"50\" width=\"80\" height=\"56\"/><path class=\"rd\" d=\"M70 40 L92 62 M170 40 L148 62 M70 116 L92 94 M170 116 L148 94\"/><text class=\"s2\" x=\"8\" y=\"14\">[입면도] 개구부 보강</text><text class=\"s2 r\" x=\"228\" y=\"50\">사보강근</text><text class=\"s2\" x=\"120\" y=\"82\" text-anchor=\"middle\">개구부</text><text class=\"s2\" x=\"228\" y=\"110\">모서리 균열</text></svg>",
       "pts": [
        "개구부 모서리 사보강근",
        "피복두께 준수"
       ]
      },
      {
       "t": "녹물 방지",
       "box": [
        {
         "h": "트레미관",
         "k": [
          "설치 위치 고려 배근"
         ]
        },
        {
         "h": "결속선",
         "k": [
          "스테인리스",
          "내부 방향 시공"
         ]
        }
       ],
       "to": "녹물 오염·피복 부족 방지"
      }
     ]
    },
    {
     "h": "콘크리트 타설 시 유의사항",
     "subs": [
      {
       "t": "연속타설·다짐",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"bx2\" x=\"60\" y=\"20\" width=\"12\" height=\"116\"/><rect class=\"bx2\" x=\"168\" y=\"20\" width=\"12\" height=\"116\"/><rect class=\"conc\" x=\"72\" y=\"96\" width=\"96\" height=\"40\"/><path class=\"ln\" d=\"M114 8 V88 M126 8 V88\"/><text class=\"s2\" x=\"8\" y=\"30\">[단면도] 트레미</text><text class=\"s2\" x=\"188\" y=\"50\">트레미관</text><text class=\"s2 r\" x=\"188\" y=\"112\">1.5m 이내</text><text class=\"s2\" x=\"120\" y=\"148\" text-anchor=\"middle\">고주파 진동기</text></svg>",
       "pts": [
        "동일 공장·재료로 색상 균일",
        "타설 높이 1.5m 이내, 연속타설"
       ]
      },
      {
       "t": "해체·보양",
       "steps": [
        "해체: 모서리 파손 방지",
        "양생: 살수·양생포 보양",
        "마감: 표면코팅·발수제"
       ]
      }
     ]
    }
   ],
   "end": "제치장콘크리트는 시공 과정 품질이 그대로 마감면이므로 Mock-up 기준 확정과 단계별 관리로 미관·내구성 확보",
   "g": "콘크리트"
  },
  {
   "ss": 41,
   "figT": "노출콘크리트 거푸집 Cone·Form Tie 상세",
   "svg": "<svg viewBox=\"0 0 480 280\"><rect class=\"bx2\" x=\"80\" y=\"30\" width=\"20\" height=\"220\"/><rect class=\"bx2\" x=\"300\" y=\"30\" width=\"20\" height=\"220\"/><rect class=\"conc\" x=\"100\" y=\"120\" width=\"200\" height=\"130\"/><path class=\"rd\" d=\"M100 150 H300\"/><path class=\"ln\" d=\"M100 140 L124 144 V156 L100 160 M300 140 L276 144 V156 L300 160\"/><path class=\"ln2\" d=\"M140 30 V250 M260 30 V250\"/><path class=\"ln\" d=\"M194 10 V110 M206 10 V110\"/><path class=\"ln2 dash\" d=\"M100 200 H140\"/><text class=\"b\" x=\"10\" y=\"20\">[단면도] 노출콘크리트 거푸집</text><text class=\"s2\" x=\"20\" y=\"70\">코팅 합판</text><text class=\"n\" x=\"40\" y=\"96\" text-anchor=\"middle\">①</text><text class=\"s2\" x=\"330\" y=\"136\">Cone</text><text class=\"s2 r\" x=\"330\" y=\"166\">Packing Tape</text><text class=\"n\" x=\"420\" y=\"150\" text-anchor=\"middle\">②</text><text class=\"s2\" x=\"200\" y=\"270\" text-anchor=\"middle\">Form Tie</text><text class=\"s2\" x=\"216\" y=\"60\">트레미관</text><text class=\"n\" x=\"250\" y=\"100\" text-anchor=\"middle\">③</text><text class=\"s2\" x=\"20\" y=\"206\">피복두께</text><text class=\"s2\" x=\"330\" y=\"220\">연속타설</text></svg>",
   "read": "①코팅 합판으로 마감면 형성 → ②Cone·Packing Tape로 Tie 자국·Paste 누출 차단 → ③트레미관 연속타설",
   "wwh": [
    "무마감 노출콘크리트면",
    "미관·내구성 동시 확보",
    "Mock-up·거푸집·연속타설"
   ],
   "flow": [
    "Shop Dwg",
    "Mock-up",
    "거푸집·철근",
    "연속타설",
    "해체·보양"
   ],
   "no": 562,
   "topic": "노출콘크리트 시공계획·유의사항",
   "q": "건축공사에서 노출콘크리트 구조물의 품질확보를 위한 시공계획 및 시공 시 유의사항에 대하여 설명하시오.",
   "tip": "시공계획(Shop Dwg·Mock-up·합판 나누기·재료) + 시공 시 유의사항(거푸집·철근·타설·보양) 두 대제목",
   "key": [
    "Shop Drawing",
    "Mock-up Test",
    "합판 나누기",
    "동일 공장·재료",
    "Cone·Packing Tape",
    "사보강근",
    "연속타설",
    "표면코팅·발수제"
   ],
   "code": "계획 “샵·목·나·재” / 시공 “거·철·타·보”",
   "ov": [
    "① 노출콘크리트는 거푸집 면이 그대로 마감이 되어 색상 균일성·충전성·내구성이 요구됨",
    "② Shop Dwg·Mock-up으로 품질기준을 정하고 거푸집·철근·타설 단계별로 관리"
   ],
   "tree": {
    "h": "품질 요구성능",
    "cols": [
     {
      "h": "미관",
      "k": [
       "색상 균일성",
       "줄눈·Cone 배열"
      ]
     },
     {
      "h": "충전",
      "k": [
       "곰보·Cold Joint↓"
      ]
     },
     {
      "h": "내구",
      "k": [
       "내균열성",
       "녹물·백화↓"
      ]
     }
    ],
    "to": "계획 단계 기준 확정 → 시공 단계 관리"
   },
   "blocks": [
    {
     "h": "품질확보를 위한 시공계획",
     "subs": [
      {
       "t": "Shop Drawing",
       "box": [
        {
         "h": "점·선·면",
         "k": [
          "Cone·줄눈 위치",
          "색상·질감"
         ]
        },
        {
         "h": "개구부",
         "k": [
          "위치·보강 결정"
         ]
        }
       ],
       "to": "시공 정밀도·재시공 방지"
      },
      {
       "t": "Mock-up Test",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"bx3\" x=\"20\" y=\"30\" width=\"120\" height=\"96\"/><rect class=\"conc\" x=\"160\" y=\"30\" width=\"120\" height=\"96\"/><line class=\"ar\" x1=\"142\" y1=\"78\" x2=\"158\" y2=\"78\"/><text class=\"s2\" x=\"8\" y=\"14\">[입면도] Mock-up Test</text><text class=\"s2\" x=\"80\" y=\"82\" text-anchor=\"middle\">실물 시험</text><text class=\"s2\" x=\"220\" y=\"82\" text-anchor=\"middle\">견본 확정</text><text class=\"s2 r\" x=\"150\" y=\"146\" text-anchor=\"middle\">색상·질감·Tie 위치</text></svg>",
       "pts": [
        "실물 크기 시험시공",
        "색상·질감·Tie 위치 확정"
       ]
      },
      {
       "t": "합판 나누기 도면화",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"bx3\" x=\"20\" y=\"24\" width=\"200\" height=\"110\"/><path class=\"ln2\" d=\"M70 24 V134 M120 24 V134 M170 24 V134 M20 79 H220\"/><circle class=\"dotf\" cx=\"45\" cy=\"52\" r=\"3\"/><circle class=\"dotf\" cx=\"95\" cy=\"52\" r=\"3\"/><circle class=\"dotf\" cx=\"145\" cy=\"52\" r=\"3\"/><circle class=\"dotf\" cx=\"195\" cy=\"52\" r=\"3\"/><circle class=\"dotf\" cx=\"45\" cy=\"106\" r=\"3\"/><circle class=\"dotf\" cx=\"195\" cy=\"106\" r=\"3\"/><text class=\"s2\" x=\"8\" y=\"14\">[입면도] 합판 나누기</text><text class=\"s2\" x=\"228\" y=\"56\">Cone</text><text class=\"s2\" x=\"228\" y=\"84\">줄눈</text><text class=\"s2 r\" x=\"120\" y=\"148\" text-anchor=\"middle\">수평 중앙→양단</text></svg>",
       "pts": [
        "노출부·비노출부 구분",
        "수평 중앙→양단 배열"
       ]
      }
     ]
    },
    {
     "h": "시공 시 유의사항",
     "subs": [
      {
       "t": "거푸집: Paste 누출",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"bx2\" x=\"40\" y=\"20\" width=\"14\" height=\"116\"/><rect class=\"bx2\" x=\"186\" y=\"20\" width=\"14\" height=\"116\"/><path class=\"rd\" d=\"M54 78 H186\"/><path class=\"ln\" d=\"M54 70 L72 74 V82 L54 86 M186 70 L168 74 V82 L186 86\"/><text class=\"s2\" x=\"8\" y=\"14\">[단면도] Cone·Form Tie</text><text class=\"s2\" x=\"120\" y=\"70\" text-anchor=\"middle\">Form Tie</text><text class=\"s2\" x=\"206\" y=\"60\">Cone</text><text class=\"s2 r\" x=\"206\" y=\"100\">Packing Tape</text><text class=\"s2\" x=\"120\" y=\"148\" text-anchor=\"middle\">코팅 합판</text></svg>",
       "pts": [
        "Cone·Tie 사이 Packing Tape",
        "박리제 원칙 미사용"
       ]
      },
      {
       "t": "철근: 사보강·녹물",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"conc\" x=\"20\" y=\"20\" width=\"200\" height=\"116\"/><rect class=\"bx\" x=\"80\" y=\"50\" width=\"80\" height=\"56\"/><path class=\"rd\" d=\"M70 40 L92 62 M170 40 L148 62 M70 116 L92 94 M170 116 L148 94\"/><text class=\"s2\" x=\"8\" y=\"14\">[입면도] 개구부 보강</text><text class=\"s2 r\" x=\"228\" y=\"50\">사보강근</text><text class=\"s2\" x=\"120\" y=\"82\" text-anchor=\"middle\">개구부</text><text class=\"s2\" x=\"228\" y=\"110\">모서리 균열</text></svg>",
       "pts": [
        "개구부 사보강근 배근",
        "스테인리스 결속선·내부 방향"
       ]
      },
      {
       "t": "타설: 연속·다짐",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect class=\"bx2\" x=\"60\" y=\"20\" width=\"12\" height=\"116\"/><rect class=\"bx2\" x=\"168\" y=\"20\" width=\"12\" height=\"116\"/><rect class=\"conc\" x=\"72\" y=\"96\" width=\"96\" height=\"40\"/><path class=\"ln\" d=\"M114 8 V88 M126 8 V88\"/><text class=\"s2\" x=\"8\" y=\"30\">[단면도] 트레미</text><text class=\"s2\" x=\"188\" y=\"50\">트레미관</text><text class=\"s2 r\" x=\"188\" y=\"112\">1.5m 이내</text><text class=\"s2\" x=\"120\" y=\"148\" text-anchor=\"middle\">고주파 진동기</text></svg>",
       "pts": [
        "트레미관·고주파 진동기",
        "연속타설로 Cold Joint 방지"
       ]
      },
      {
       "t": "해체·보양",
       "steps": [
        "모서리 파손 방지 해체",
        "살수·양생포 보양",
        "표면코팅·발수제"
       ]
      }
     ]
    }
   ],
   "end": "노출콘크리트는 Shop Dwg·Mock-up으로 기준을 확정하고 거푸집·철근·타설·보양 단계별 관리로 미관·내구성 확보",
   "g": "콘크리트"
  }
 ]
};
