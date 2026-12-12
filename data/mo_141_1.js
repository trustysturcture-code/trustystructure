// 141회 모의고사 1주차 최적 답안 (가설·양중·Jack Support·건설로봇)
window.MO = window.MO || {};
window.MO['141-1'] = {
 "title": "141회 모의고사 1주차",
 "items": [
  {
   "no": 111,
   "topic": "공통가설계획",
   "ss": 1,
   "q": "지하 4층, 지상 20층 건축물의 공통가설공사계획을 수립하고 항목별 유의사항에 대하여 설명하시오.",
   "tip": "조건분석 → 단계별 배치계획 → 유의사항(배치·공급·안전). 지하 4층은 반출·배수·환기, 지상 20층은 수직 공급·양중",
   "key": [
    "B4 반출·배수·환기",
    "20F 수직 공급·양중",
    "굴착→골조→마감 배치",
    "차량문 옆 보행자문",
    "Gate 4.5m↑·4m↑",
    "분전반 30m·누전 30mA",
    "집수정→침사지 배수",
    "방진 1.8m↑(50m 내 3m↑)",
    "지하층 150m²↑ 임시소방"
   ],
   "wwh": [
    "B4·20F 공용 가설시설 단계별 배치",
    "반출 정체·침수·감전·민원 방지",
    "단계별 배치도·동선 분리·용량 산정"
   ],
   "flow": [
    "현장조건 분석",
    "공정 단계 구분",
    "단계별 배치도",
    "용량·구조 검토",
    "설치·운영",
    "이설·철거"
   ],
   "figT": "지하 4층·지상 20층 조건과 공통가설 두 축",
   "svg": "<svg viewBox=\"0 0 480 280\"><rect x=\"10\" y=\"120\" width=\"460\" height=\"118\" class=\"soil\"/><rect x=\"150\" y=\"120\" width=\"150\" height=\"104\" class=\"bx\"/><line x1=\"150\" y1=\"146\" x2=\"300\" y2=\"146\" class=\"ln2 dash\"/><line x1=\"150\" y1=\"172\" x2=\"300\" y2=\"172\" class=\"ln2 dash\"/><line x1=\"150\" y1=\"198\" x2=\"300\" y2=\"198\" class=\"ln2 dash\"/><rect x=\"180\" y=\"20\" width=\"90\" height=\"100\" class=\"bx3\"/><line x1=\"180\" y1=\"55\" x2=\"270\" y2=\"55\" class=\"ln2\"/><line x1=\"180\" y1=\"80\" x2=\"270\" y2=\"80\" class=\"ln2\"/><line x1=\"180\" y1=\"105\" x2=\"270\" y2=\"105\" class=\"ln2\"/><line x1=\"10\" y1=\"120\" x2=\"470\" y2=\"120\" class=\"ln\"/><line x1=\"56\" y1=\"120\" x2=\"104\" y2=\"120\" class=\"rd\"/><path d=\"M165 212 V104 H80 V114\" class=\"ar\"/><rect x=\"278\" y=\"208\" width=\"16\" height=\"12\" class=\"bl\"/><line x1=\"285\" y1=\"112\" x2=\"285\" y2=\"26\" class=\"ar\"/><rect x=\"385\" y=\"80\" width=\"6\" height=\"40\" class=\"conc\"/><rect x=\"405\" y=\"62\" width=\"60\" height=\"58\" class=\"bx2\"/><text x=\"14\" y=\"116\" class=\"s2\">GL</text><text x=\"16\" y=\"96\" class=\"s2 r\">① 반출·배수</text><text x=\"80\" y=\"138\" text-anchor=\"middle\" class=\"s2 r\">Gate</text><text x=\"225\" y=\"42\" text-anchor=\"middle\" class=\"b\">20F</text><text x=\"225\" y=\"216\" text-anchor=\"middle\" class=\"b\">B4</text><text x=\"306\" y=\"218\" class=\"s2 bl\">집수정→배수</text><text x=\"294\" y=\"40\" class=\"s2\">② 수직 공급</text><text x=\"294\" y=\"58\" class=\"s2\">양중 연계</text><text x=\"300\" y=\"100\" class=\"s2\">③ 방음·방진</text><text x=\"435\" y=\"56\" text-anchor=\"middle\" class=\"s2\">인접 주거</text><text x=\"240\" y=\"264\" text-anchor=\"middle\" class=\"s2 r\">④ 굴착기 → 골조기 → 마감기 배치 전환</text></svg>",
   "read": "①B4 반출·배수 → ②20F 수직 공급·양중 → ③인접 방음·방진 → ④굴착·골조·마감 배치 전환",
   "code": "지하 반·배·환 / 지상 수·공·양 / 배치·공급·안전 / 보행자문·30m·150m²",
   "ov": [
    "① 공통가설은 특정 공종에 속하지 않고 공사 전 기간 현장 운영을 받치는 공용 시설",
    "② 지하 4층은 반출·배수, 지상 20층은 수직 공급을 축으로 단계별 배치·이설 시점 계획"
   ],
   "tree": {
    "h": "공정 단계별 공통가설계획",
    "cols": [
     {
      "h": "지하 굴착기(B4)",
      "k": [
       "반출 Gate·덤프 대기",
       "집수정·배수펌프·환기",
       "세륜·침사지·방진벽"
      ]
     },
     {
      "h": "지상 골조기(~20F)",
      "k": [
       "적치장↔양중 반입구",
       "층별 분전반·급수 입상",
       "방음벽·낙하 위험 통제"
      ]
     },
     {
      "h": "마감기",
      "k": [
       "적치장 축소·자재 창고",
       "영구 설비 전환 준비",
       "외부 정리·철거 순서"
      ]
     }
    ],
    "to": "설치·이설·철거 시점을 공정표에 표시, 대체 시설 먼저 확보"
   },
   "blocks": [
    {
     "h": "유의사항 ① 배치·동선",
     "subs": [
      {
       "t": "출입구·Gate (차량·보행자 분리)",
       "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"10\" y1=\"50\" x2=\"70\" y2=\"50\" class=\"ln\"/><line x1=\"70\" y1=\"50\" x2=\"170\" y2=\"50\" class=\"rd dash\"/><line x1=\"170\" y1=\"50\" x2=\"210\" y2=\"50\" class=\"ln\"/><rect x=\"210\" y=\"46\" width=\"30\" height=\"8\" class=\"bx3\"/><line x1=\"240\" y1=\"50\" x2=\"290\" y2=\"50\" class=\"ln\"/><circle cx=\"62\" cy=\"40\" r=\"5\" class=\"rf\"/><line x1=\"120\" y1=\"136\" x2=\"120\" y2=\"58\" class=\"ar\"/><line x1=\"225\" y1=\"136\" x2=\"225\" y2=\"60\" class=\"ar\"/><text x=\"120\" y=\"32\" text-anchor=\"middle\" class=\"s2 r\">차량 Gate 4.5m↑</text><text x=\"225\" y=\"32\" text-anchor=\"middle\" class=\"s2\">보행자문</text><text x=\"10\" y=\"30\" class=\"s2 r\">경보장치</text><text x=\"128\" y=\"112\" class=\"s2\">덤프·레미콘</text><text x=\"290\" y=\"140\" text-anchor=\"end\" class=\"s2\">현장</text></svg>",
       "pts": [
        "차량 Gate 옆 보행자문 별도(제11조)",
        "차량 통로 인접 출입구 경보장치",
        "유효폭 4.5m↑·유효높이 4m↑"
       ]
      },
      {
       "t": "가설도로·적치장",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"10\" y=\"60\" width=\"280\" height=\"85\" class=\"soil\"/><rect x=\"172\" y=\"60\" width=\"118\" height=\"85\" class=\"bx\"/><line x1=\"10\" y1=\"60\" x2=\"166\" y2=\"60\" class=\"ln\"/><rect x=\"166\" y=\"50\" width=\"6\" height=\"95\" class=\"conc\"/><rect x=\"20\" y=\"40\" width=\"50\" height=\"20\" class=\"bx3\"/><rect x=\"128\" y=\"40\" width=\"34\" height=\"20\" class=\"bx2\"/><path d=\"M126 36 L164 64 M164 36 L126 64\" class=\"rd\"/><text x=\"45\" y=\"34\" text-anchor=\"middle\" class=\"s2\">적치장</text><text x=\"96\" y=\"22\" class=\"s2 r\">배면 과재하 금지</text><text x=\"20\" y=\"96\" class=\"s2\">노반 지지력</text><text x=\"20\" y=\"116\" class=\"s2\">배수 경사</text><text x=\"231\" y=\"108\" text-anchor=\"middle\" class=\"s2\">굴착</text></svg>",
       "pts": [
        "굴착 가장자리 적치 금지 → 배면 과재하 방지",
        "장비 하중 맞춘 노반 지지력·배수 경사",
        "소화전 접근로 유지"
       ]
      },
      {
       "t": "가설건물",
       "box": [
        {
         "h": "사무소·창고",
         "k": [
          "신설 구조물 10m↑ 이격",
          "굴착 영향권·양중 선회 밖"
         ]
        },
        {
         "h": "가설건축물",
         "k": [
          "신고 후 착공",
          "존치: 공사 완료일까지"
         ]
        }
       ],
       "to": "지하 골조 뒤 옮길 위치 미리 확보"
      }
     ]
    },
    {
     "h": "유의사항 ② 공급·운반",
     "subs": [
      {
       "t": "가설전기 (단계별 최대 부하)",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"10\" y=\"100\" width=\"280\" height=\"45\" class=\"soil\"/><rect x=\"60\" y=\"10\" width=\"110\" height=\"90\" class=\"bx\"/><line x1=\"60\" y1=\"40\" x2=\"170\" y2=\"40\" class=\"ln2\"/><line x1=\"60\" y1=\"70\" x2=\"170\" y2=\"70\" class=\"ln2\"/><rect x=\"60\" y=\"100\" width=\"110\" height=\"40\" class=\"bx\"/><line x1=\"10\" y1=\"100\" x2=\"290\" y2=\"100\" class=\"ln\"/><line x1=\"150\" y1=\"18\" x2=\"150\" y2=\"136\" class=\"rd\"/><rect x=\"144\" y=\"28\" width=\"12\" height=\"10\" class=\"bx2\"/><rect x=\"144\" y=\"58\" width=\"12\" height=\"10\" class=\"bx2\"/><rect x=\"144\" y=\"118\" width=\"12\" height=\"10\" class=\"bx2\"/><line x1=\"110\" y1=\"54\" x2=\"146\" y2=\"54\" class=\"ld\"/><text x=\"66\" y=\"58\" class=\"s2 r\">입상관</text><text x=\"180\" y=\"24\" class=\"s2\">20F: 양중·용접</text><text x=\"180\" y=\"50\" class=\"s2\">층별 분전반</text><text x=\"180\" y=\"70\" class=\"s2 r\">전선 30m 이내</text><text x=\"178\" y=\"126\" class=\"s2\">B4: 배수펌프·환기팬</text></svg>",
       "pts": [
        "지하 배수·환기 / 지상 양중·용접 부하 별도 산정",
        "분전반: 길이 30m 이내 전선",
        "입상관·층별 분전반 골조 따라 연장"
       ]
      },
      {
       "t": "감전 방지",
       "pts": [
        "누전차단기 30mA 이하·0.03초 이내",
        "금속제 외함 접지(제302·304조)",
        "옥외 분전반 방수구조"
       ]
      },
      {
       "t": "지하 배수·조명·환기",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"10\" y=\"40\" width=\"280\" height=\"105\" class=\"soil\"/><rect x=\"110\" y=\"40\" width=\"170\" height=\"95\" class=\"bx\"/><line x1=\"10\" y1=\"40\" x2=\"110\" y2=\"40\" class=\"ln\"/><rect x=\"236\" y=\"125\" width=\"24\" height=\"16\" class=\"bl\"/><path d=\"M248 124 V16 H72 V30\" class=\"bl\"/><rect x=\"44\" y=\"30\" width=\"56\" height=\"16\" class=\"bx3\"/><line x1=\"44\" y1=\"38\" x2=\"16\" y2=\"38\" class=\"ar\"/><circle cx=\"150\" cy=\"68\" r=\"10\" class=\"ln2\"/><path d=\"M142 68 H158 M150 60 V76\" class=\"ln2\"/><text x=\"68\" y=\"64\" text-anchor=\"middle\" class=\"s2\">침사지</text><text x=\"16\" y=\"28\" class=\"s2\">방류</text><text x=\"166\" y=\"73\" class=\"s2\">강제 환기</text><text x=\"118\" y=\"100\" class=\"s2\">조도 150lux↑</text><text x=\"190\" y=\"120\" class=\"s2 bl\">집수정</text></svg>",
       "pts": [
        "집수정→침사지→방류, 배수계획서 승인",
        "작업면 보통 150lux↑·통로 75lux↑",
        "폐쇄 구역 강제 환기, 정전 대비 예비 전원"
       ]
      }
     ]
    },
    {
     "h": "유의사항 ③ 안전·환경",
     "subs": [
      {
       "t": "세륜·측면살수",
       "pts": [
        "반출 출입구에 배치, 세륜·살수 후 운행",
        "살수 길이 전장 1.5배↑·3kgf/cm²↑",
        "공사장 안 시속 20km 이하"
       ]
      },
      {
       "t": "방진·방음벽 (인접 주거 우선)",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"90\" y=\"30\" width=\"120\" height=\"90\" class=\"ln2\"/><line x1=\"90\" y1=\"30\" x2=\"90\" y2=\"120\" class=\"rd\"/><rect x=\"14\" y=\"50\" width=\"40\" height=\"50\" class=\"bx2\"/><line x1=\"54\" y1=\"112\" x2=\"90\" y2=\"112\" class=\"ln2\"/><text x=\"34\" y=\"80\" text-anchor=\"middle\" class=\"s2\">주거</text><text x=\"20\" y=\"136\" class=\"s2\">50m 이내</text><text x=\"98\" y=\"52\" class=\"s2 r\">방진 3m↑</text><text x=\"150\" y=\"82\" text-anchor=\"middle\" class=\"b\">공사장</text><text x=\"98\" y=\"110\" class=\"s2\">방음 7dB↑</text><text x=\"216\" y=\"80\" class=\"s2\">방진 1.8m↑</text><text x=\"150\" y=\"20\" text-anchor=\"middle\" class=\"s2\">울타리 1.8m↑·발광</text></svg>",
       "pts": [
        "울타리 1.8m↑·야간 발광시설",
        "방진벽 1.8m↑(경계 50m 내 주거 3m↑)",
        "방음벽 7dB↑·3m↑, 풍하중 구조검토"
       ]
      },
      {
       "t": "지하층 임시소방 (150m²↑)",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"10\" y=\"30\" width=\"280\" height=\"115\" class=\"soil\"/><rect x=\"40\" y=\"30\" width=\"220\" height=\"110\" class=\"bx\"/><line x1=\"10\" y1=\"30\" x2=\"290\" y2=\"30\" class=\"ln\"/><line x1=\"40\" y1=\"85\" x2=\"260\" y2=\"85\" class=\"ln2\"/><line x1=\"70\" y1=\"78\" x2=\"240\" y2=\"78\" class=\"gr dash\"/><line x1=\"70\" y1=\"133\" x2=\"240\" y2=\"133\" class=\"gr dash\"/><line x1=\"240\" y1=\"133\" x2=\"240\" y2=\"14\" class=\"gr\"/><circle cx=\"120\" cy=\"44\" r=\"4\" class=\"dotf\"/><circle cx=\"120\" cy=\"100\" r=\"5\" class=\"rf\"/><text x=\"48\" y=\"50\" class=\"b\">B3</text><text x=\"48\" y=\"105\" class=\"b\">B4</text><text x=\"130\" y=\"50\" class=\"s2\">비상조명등</text><text x=\"130\" y=\"105\" class=\"s2 r\">비상경보장치</text><text x=\"70\" y=\"127\" class=\"s2 g\">간이피난유도선</text><text x=\"248\" y=\"24\" class=\"s2 g\">피난</text><text x=\"150\" y=\"20\" class=\"s2 r\">지하층 150m²↑</text></svg>",
       "pts": [
        "비상경보장치·가스누설경보기",
        "간이피난유도선·비상조명등",
        "용접·용단 작업 방화포"
       ]
      },
      {
       "t": "휴게·이설 시점",
       "box": [
        {
         "h": "휴게시설",
         "k": [
          "20억↑: 6m²↑·천장 2.1m↑",
          "분진·소음 장소와 격리"
         ]
        },
        {
         "h": "이설·철거",
         "k": [
          "세륜·침사지: 지하골조 완료 때",
          "방음벽: 소음 공종 종료 때"
         ]
        }
       ],
       "to": "시설별 철거 조건을 공정표에 명시"
      }
     ]
    }
   ],
   "end": "굴착기 반출·배수와 골조기 수직 공급의 두 축을 단계별 배치도로 나눠 이설 공백·안전사고를 줄이고, BIM 4D·IoT 감시로 동선 간섭·지하 침수 위험 관리"
  },
  {
   "no": 112,
   "topic": "공통가설 항목",
   "ss": 1,
   "q": "건축공사에서 공통가설공사의 주요 항목 및 계획 시 유의사항에 대하여 설명하시오.",
   "tip": "주요 항목(운영·공급·보호) → 3묶음별 계획 시 유의사항 → 공정별 설치·이설·철거. 항목마다 위치·규모 근거 한 줄",
   "key": [
    "운영·공급·보호 3분류",
    "측량(경계·B.M)",
    "목적→배치→규모→이설",
    "사무소 구조물 10m↑",
    "시멘트창고 바닥 300mm↑",
    "수전 = 공정별 최대 부하",
    "분전반 30m 이내",
    "울타리 1.8m↑·방음 3m↑",
    "보안시설 착수 10일 내",
    "지중 600mm↑ 제거"
   ],
   "wwh": [
    "공사 전체 공용 운영·공급·보호 시설",
    "공정 간섭·이설 공백·중복 비용 방지",
    "목적→배치·규모→이설 시점 연결"
   ],
   "flow": [
    "설계도서 검토",
    "항목 분류",
    "수요 산정",
    "배치·동선 계획",
    "설치·운영",
    "이설·철거"
   ],
   "figT": "공통가설 주요 항목 배치 (운영·공급·보호)",
   "svg": "<svg viewBox=\"0 0 480 280\"><rect x=\"20\" y=\"20\" width=\"440\" height=\"220\" class=\"ln\"/><line x1=\"200\" y1=\"240\" x2=\"290\" y2=\"240\" class=\"rd\"/><line x1=\"170\" y1=\"20\" x2=\"320\" y2=\"20\" class=\"rd\"/><rect x=\"170\" y=\"70\" width=\"150\" height=\"110\" class=\"conc\"/><rect x=\"36\" y=\"50\" width=\"90\" height=\"30\" class=\"bx3\"/><rect x=\"36\" y=\"92\" width=\"90\" height=\"30\" class=\"bx3\"/><rect x=\"36\" y=\"134\" width=\"90\" height=\"30\" class=\"bx3\"/><rect x=\"36\" y=\"176\" width=\"90\" height=\"30\" class=\"bx2\"/><line x1=\"126\" y1=\"65\" x2=\"170\" y2=\"65\" class=\"ln2 dash\"/><rect x=\"350\" y=\"50\" width=\"90\" height=\"30\" class=\"bx\"/><line x1=\"395\" y1=\"80\" x2=\"395\" y2=\"102\" class=\"ar\"/><rect x=\"350\" y=\"104\" width=\"90\" height=\"30\" class=\"bx\"/><line x1=\"350\" y1=\"119\" x2=\"324\" y2=\"119\" class=\"ar\"/><rect x=\"350\" y=\"176\" width=\"90\" height=\"30\" class=\"bx\"/><rect x=\"215\" y=\"196\" width=\"60\" height=\"24\" class=\"bx2\"/><text x=\"36\" y=\"42\" class=\"b\">① 운영시설</text><text x=\"81\" y=\"70\" text-anchor=\"middle\" class=\"s2\">사무소</text><text x=\"81\" y=\"112\" text-anchor=\"middle\" class=\"s2\">시험실·창고</text><text x=\"81\" y=\"154\" text-anchor=\"middle\" class=\"s2\">휴게·위생</text><text x=\"81\" y=\"196\" text-anchor=\"middle\" class=\"s2\">적치장</text><text x=\"134\" y=\"58\" class=\"s2\">10m↑</text><text x=\"350\" y=\"42\" class=\"b\">② 공급시설</text><text x=\"395\" y=\"70\" text-anchor=\"middle\" class=\"s2\">수전설비</text><text x=\"395\" y=\"124\" text-anchor=\"middle\" class=\"s2\">분전반</text><text x=\"350\" y=\"156\" class=\"s2 r\">30m 이내</text><text x=\"395\" y=\"196\" text-anchor=\"middle\" class=\"s2\">용수·배수</text><text x=\"245\" y=\"130\" text-anchor=\"middle\" class=\"b\">공사구역</text><text x=\"245\" y=\"44\" text-anchor=\"middle\" class=\"s2 r\">방음·방진벽</text><text x=\"245\" y=\"213\" text-anchor=\"middle\" class=\"s2\">세륜</text><text x=\"24\" y=\"264\" class=\"s2\">울타리 1.8m↑</text><text x=\"245\" y=\"264\" text-anchor=\"middle\" class=\"s2 r\">Gate</text><text x=\"300\" y=\"264\" class=\"b\">③ 보호시설</text></svg>",
   "read": "①운영(사무소·창고·적치장)은 구조물 10m↑ 이격 → ②공급은 수전→분전반→작업장 → ③보호는 울타리·방음·Gate·세륜",
   "code": "운·공·보 → 목·배·규·이 / 10m·300mm·30m·1.8m",
   "ov": [
    "① 공통가설은 공사 전체가 함께 쓰는 현장 운영 기반시설로, 운영·공급·보호 시설로 분류",
    "② 시설마다 목적→배치→규모를 연결하고 공정별 수요·이설·철거 시점까지 계획"
   ],
   "tree": {
    "h": "공통가설공사의 주요 항목",
    "cols": [
     {
      "h": "운영시설",
      "k": [
       "사무소·시험실·창고",
       "휴게·위생·공사표지판",
       "가설도로·주차장·적치장"
      ]
     },
     {
      "h": "공급시설",
      "k": [
       "가설전기·조명",
       "상수·하수·현장배수",
       "환기·냉난방·통신"
      ]
     },
     {
      "h": "보호시설",
      "k": [
       "울타리·Gate·방호책",
       "방음벽·방진벽",
       "세륜·침사지·임시소방·보안"
      ]
     }
    ],
    "to": "+ 측량시설(경계측량·B.M) / 비계·양중 등 직접가설과 구분"
   },
   "blocks": [
    {
     "h": "계획 시 유의사항",
     "subs": [
      {
       "t": "운영시설 (위치·구조)",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"10\" y=\"110\" width=\"280\" height=\"35\" class=\"soil\"/><line x1=\"10\" y1=\"110\" x2=\"290\" y2=\"110\" class=\"ln\"/><path d=\"M52 40 L125 16 L198 40\" class=\"ln\"/><rect x=\"60\" y=\"40\" width=\"130\" height=\"50\" class=\"bx\"/><rect x=\"60\" y=\"90\" width=\"130\" height=\"8\" class=\"conc\"/><rect x=\"70\" y=\"98\" width=\"8\" height=\"12\" class=\"conc\"/><rect x=\"172\" y=\"98\" width=\"8\" height=\"12\" class=\"conc\"/><line x1=\"212\" y1=\"90\" x2=\"212\" y2=\"110\" class=\"rd\"/><path d=\"M30 110 V122 H48 V110\" class=\"bl\"/><path d=\"M252 110 V122 H270 V110\" class=\"bl\"/><text x=\"125\" y=\"70\" text-anchor=\"middle\" class=\"s2\">시멘트창고</text><text x=\"218\" y=\"100\" class=\"s2 r\">300mm↑</text><text x=\"16\" y=\"140\" class=\"s2 bl\">배수로</text></svg>",
       "pts": [
        "사무소·시험실: 인원·시험 항목으로 면적, 구조물 10m↑",
        "위험물 창고 격리·방화·불연구조",
        "적치장: 양중 반경 내·지지력·배수"
       ]
      },
      {
       "t": "공급시설 (용량·배선)",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"8\" y=\"40\" width=\"56\" height=\"34\" class=\"bx\"/><rect x=\"84\" y=\"40\" width=\"56\" height=\"34\" class=\"bx\"/><rect x=\"160\" y=\"40\" width=\"56\" height=\"34\" class=\"bx2\"/><rect x=\"236\" y=\"40\" width=\"56\" height=\"34\" class=\"bx3\"/><line x1=\"64\" y1=\"57\" x2=\"82\" y2=\"57\" class=\"ar\"/><line x1=\"140\" y1=\"57\" x2=\"158\" y2=\"57\" class=\"ar\"/><line x1=\"216\" y1=\"57\" x2=\"234\" y2=\"57\" class=\"ar\"/><line x1=\"188\" y1=\"88\" x2=\"264\" y2=\"88\" class=\"rd\"/><text x=\"36\" y=\"62\" text-anchor=\"middle\" class=\"s2\">수전</text><text x=\"112\" y=\"62\" text-anchor=\"middle\" class=\"s2\">배전반</text><text x=\"188\" y=\"62\" text-anchor=\"middle\" class=\"s2 r\">분전반</text><text x=\"264\" y=\"62\" text-anchor=\"middle\" class=\"s2\">작업장</text><text x=\"226\" y=\"108\" text-anchor=\"middle\" class=\"s2 r\">전선 30m 이내</text><text x=\"8\" y=\"24\" class=\"s2\">용량 = 공정별 최대 부하</text><text x=\"8\" y=\"138\" class=\"s2\">누전차단기 30mA·0.03초</text></svg>",
       "pts": [
        "수전 용량 = 공정별 최대 부하(평균 아님)",
        "작업면 조도 750/300/150/75lux(제8조)",
        "상수 동결심도↓·식수불가, 통신선 분리"
       ]
      },
      {
       "t": "보호시설 (경계·민원)",
       "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"10\" y1=\"120\" x2=\"290\" y2=\"120\" class=\"ln\"/><rect x=\"40\" y=\"60\" width=\"6\" height=\"60\" class=\"conc\"/><circle cx=\"43\" cy=\"52\" r=\"4\" class=\"rf\"/><rect x=\"190\" y=\"30\" width=\"8\" height=\"84\" class=\"conc\"/><line x1=\"182\" y1=\"117\" x2=\"206\" y2=\"117\" class=\"rd\"/><line x1=\"120\" y1=\"56\" x2=\"184\" y2=\"56\" class=\"ar\"/><text x=\"52\" y=\"56\" class=\"s2\">야간 발광</text><text x=\"52\" y=\"94\" class=\"s2\">1.8m↑</text><text x=\"20\" y=\"140\" class=\"s2\">울타리·잠금문</text><text x=\"124\" y=\"48\" class=\"s2\">소음</text><text x=\"210\" y=\"26\" class=\"s2\">방음벽</text><text x=\"206\" y=\"70\" class=\"s2\">3m↑·7dB↑</text><text x=\"290\" y=\"140\" text-anchor=\"end\" class=\"s2 r\">하부 틈새 차단</text></svg>",
       "pts": [
        "울타리 1.8m↑·발광·잠금문, 풍하중 검토서",
        "차량 출입구 옆 보행자 출입구(제11조)",
        "방음 7dB↑·3m↑ / 방진 1.8m↑"
       ]
      },
      {
       "t": "공통 원칙",
       "box": [
        {
         "h": "규모·용량",
         "k": [
          "사용 인원·부하·공정 근거",
          "최대 수요 시점 기준"
         ]
        },
        {
         "h": "전용·보안",
         "k": [
          "본공사 수전·급수 가설 전용",
          "착수 후 10일 내 보안시설"
         ]
        }
       ],
       "to": "시설마다 목적→배치→규모→이설 연결"
      }
     ]
    },
    {
     "h": "공정별 조정 (설치·이설·철거)",
     "subs": [
      {
       "t": "측량시설 (착공 전)",
       "pts": [
        "경계측량으로 대지 경계 확정",
        "기준점(B.M) 간섭·침하 없는 곳 복수 설치",
        "보호 조치·정기 확인"
       ]
      },
      {
       "t": "공정별 시설 운영",
       "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"134\" y1=\"26\" x2=\"134\" y2=\"134\" class=\"ln2 dash\"/><line x1=\"186\" y1=\"26\" x2=\"186\" y2=\"134\" class=\"ln2 dash\"/><line x1=\"238\" y1=\"26\" x2=\"238\" y2=\"134\" class=\"ln2 dash\"/><rect x=\"82\" y=\"32\" width=\"206\" height=\"12\" class=\"bx2\"/><rect x=\"82\" y=\"60\" width=\"104\" height=\"12\" class=\"bx3\"/><rect x=\"186\" y=\"60\" width=\"40\" height=\"12\" class=\"ln2 dash\"/><rect x=\"134\" y=\"88\" width=\"52\" height=\"12\" class=\"bx3\"/><rect x=\"186\" y=\"88\" width=\"52\" height=\"12\" class=\"bx2\"/><rect x=\"82\" y=\"116\" width=\"156\" height=\"12\" class=\"bx3\"/><text x=\"108\" y=\"18\" text-anchor=\"middle\" class=\"s2\">착공전</text><text x=\"160\" y=\"18\" text-anchor=\"middle\" class=\"s2\">토공</text><text x=\"212\" y=\"18\" text-anchor=\"middle\" class=\"s2\">골조</text><text x=\"264\" y=\"18\" text-anchor=\"middle\" class=\"s2\">마감</text><text x=\"4\" y=\"43\" class=\"s2 r\">울타리</text><text x=\"4\" y=\"71\" class=\"s2\">세륜</text><text x=\"4\" y=\"99\" class=\"s2\">적치장</text><text x=\"4\" y=\"127\" class=\"s2\">가설전기</text><text x=\"242\" y=\"100\" class=\"s2 r\">재배치</text><text x=\"242\" y=\"127\" class=\"s2 r\">영구</text></svg>",
       "steps": [
        "착공 전: 울타리·Gate·보안·수전·사무소",
        "토공: 세륜·침사지·가설도로 최대",
        "골조: 적치장 재배치·층별 공급 연장",
        "마감: 영구 전환·세륜·적치장 축소"
       ],
       "pts": [
        "가변 시설은 대체 시설 먼저 설치 후 철거",
        "운영 공백·중복 비용 방지"
       ]
      },
      {
       "t": "철거·원상복구",
       "box": [
        {
         "h": "철거",
         "k": [
          "감독자 승인 후 철거",
          "가설건물 이설·철거 순서"
         ]
        },
        {
         "h": "원상복구",
         "k": [
          "지중시설물 600mm↑ 제거",
          "조경·포장 공사 장애 방지"
         ]
        }
       ],
       "to": "준공 전 원상복구까지 계획에 포함"
      }
     ]
    }
   ],
   "end": "주요 항목을 운영·공급·보호로 나누고 시설마다 목적·위치·규모·이설 시점을 연결해 계획 근거를 드러내며, 모듈형 가설건물·디지털 배치도로 운영 효율과 민원 대응을 함께 높임"
  },
  {
   "no": 113,
   "topic": "공통가설 기준",
   "ss": 1,
   "q": "가설공사에 대한 내용 중 공통가설공사 시설의 종류와 설치기준에 대하여 설명하시오.",
   "tip": "종류(운영·공급·보호) → 시설별 설치기준 → 확인방법. 기준은 법정 수치·시방 기준·설계조건으로 구분해 괄호 표기",
   "key": [
    "법정·시방·설계조건 3층",
    "Gate 4.5m↑·4m↑",
    "사무소 10m↑·창고 300mm↑",
    "휴게 6m²↑·2.1m↑",
    "분전반 30m·누전 30mA",
    "작업면 750/300/150/75lux",
    "울타리 1.8m↑(방진망 미포함)",
    "방음 7dB↑·3m↑",
    "측면살수 1.5배↑·3kgf/cm²↑",
    "지하층 150m²↑ 임시소방"
   ],
   "wwh": [
    "시설별 위치·기준·확인방법 체계",
    "법정 미달·전도·감전·민원 방지",
    "3층 기준 구분, 설치 후 측정 기록"
   ],
   "flow": [
    "시설 분류",
    "적용기준 확인",
    "설치위치 결정",
    "구조·용량 검토",
    "설치·측정",
    "유지·철거"
   ],
   "figT": "설치기준의 3층 구조와 확인방법",
   "svg": "<svg viewBox=\"0 0 480 280\"><rect x=\"14\" y=\"30\" width=\"150\" height=\"60\" class=\"bx2\"/><rect x=\"14\" y=\"110\" width=\"150\" height=\"60\" class=\"bx\"/><rect x=\"14\" y=\"190\" width=\"150\" height=\"60\" class=\"bx3\"/><line x1=\"164\" y1=\"60\" x2=\"198\" y2=\"124\" class=\"ar\"/><line x1=\"164\" y1=\"140\" x2=\"198\" y2=\"140\" class=\"ar\"/><line x1=\"164\" y1=\"220\" x2=\"198\" y2=\"156\" class=\"ar\"/><rect x=\"200\" y=\"70\" width=\"120\" height=\"140\" class=\"bx\"/><line x1=\"200\" y1=\"126\" x2=\"320\" y2=\"126\" class=\"ln2\"/><line x1=\"320\" y1=\"140\" x2=\"350\" y2=\"140\" class=\"ar\"/><rect x=\"352\" y=\"80\" width=\"114\" height=\"120\" class=\"bx3\"/><line x1=\"352\" y1=\"114\" x2=\"466\" y2=\"114\" class=\"ln2\"/><text x=\"89\" y=\"54\" text-anchor=\"middle\" class=\"b r\">① 법정 수치</text><text x=\"89\" y=\"76\" text-anchor=\"middle\" class=\"s2\">산안·소방·대기·소음</text><text x=\"89\" y=\"134\" text-anchor=\"middle\" class=\"b\">② 시방 기준</text><text x=\"89\" y=\"156\" text-anchor=\"middle\" class=\"s2\">KCS 21 20 05 등</text><text x=\"89\" y=\"214\" text-anchor=\"middle\" class=\"b\">③ 현장 설계조건</text><text x=\"89\" y=\"236\" text-anchor=\"middle\" class=\"s2\">차량 규격·부하·풍하중</text><text x=\"260\" y=\"94\" text-anchor=\"middle\" class=\"b\">시설별</text><text x=\"260\" y=\"114\" text-anchor=\"middle\" class=\"b\">설치기준</text><text x=\"260\" y=\"150\" text-anchor=\"middle\" class=\"s2\">운영시설</text><text x=\"260\" y=\"172\" text-anchor=\"middle\" class=\"s2\">공급시설</text><text x=\"260\" y=\"194\" text-anchor=\"middle\" class=\"s2\">보호시설</text><text x=\"409\" y=\"102\" text-anchor=\"middle\" class=\"b\">④ 확인방법</text><text x=\"409\" y=\"138\" text-anchor=\"middle\" class=\"s2\">서류 확인</text><text x=\"409\" y=\"162\" text-anchor=\"middle\" class=\"s2\">측정 기록</text><text x=\"409\" y=\"186\" text-anchor=\"middle\" class=\"s2\">정기 점검</text><text x=\"260\" y=\"236\" text-anchor=\"middle\" class=\"s2 r\">법정 수치 = 반드시 지킬 하한</text><text x=\"260\" y=\"22\" text-anchor=\"middle\" class=\"s2\">위치 + 기준 + 확인을 한 쌍으로</text></svg>",
   "read": "①법정 수치 + ②시방 기준 + ③현장 설계조건 → 시설별 설치기준 → ④확인방법(서류·측정·점검)",
   "code": "시·위·기·확 / 법·시·설 / 750·300·150·75 / 1.8m·3m·7dB",
   "ov": [
    "① 공통가설 시설은 공사 전 기간 현장을 운영·공급·보호하는 시설로 3묶음 분류",
    "② 법정 수치·시방 기준·현장 설계조건을 구분해 시설마다 위치·기준·확인방법을 짝지음"
   ],
   "tree": {
    "h": "공통가설시설의 종류",
    "cols": [
     {
      "h": "운영시설",
      "k": [
       "가설도로·Gate·주차장",
       "사무소·시험실·창고",
       "휴게·위생·공사표지판"
      ]
     },
     {
      "h": "공급시설",
      "k": [
       "수전·배전반·분전반",
       "조명·상수·하수·배수",
       "환기·냉난방·통신"
      ]
     },
     {
      "h": "보호시설",
      "k": [
       "울타리·방호책",
       "방음벽·방진벽·세륜",
       "임시소방·방화·보안"
      ]
     }
    ],
    "to": "기준 3층: 법정 수치(하한) · 시방 기준(KCS) · 현장 설계조건"
   },
   "blocks": [
    {
     "h": "운영시설 설치기준",
     "subs": [
      {
       "t": "출입구·Gate",
       "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"10\" y1=\"130\" x2=\"290\" y2=\"130\" class=\"ln\"/><rect x=\"80\" y=\"40\" width=\"8\" height=\"90\" class=\"conc\"/><rect x=\"210\" y=\"40\" width=\"8\" height=\"90\" class=\"conc\"/><line x1=\"88\" y1=\"40\" x2=\"210\" y2=\"40\" class=\"ln2 dash\"/><line x1=\"88\" y1=\"30\" x2=\"210\" y2=\"30\" class=\"ln2\"/><line x1=\"68\" y1=\"40\" x2=\"68\" y2=\"130\" class=\"ln2\"/><rect x=\"238\" y=\"80\" width=\"30\" height=\"50\" class=\"bx3\"/><circle cx=\"226\" cy=\"50\" r=\"5\" class=\"rf\"/><text x=\"149\" y=\"22\" text-anchor=\"middle\" class=\"s2\">유효폭 4.5m↑</text><text x=\"4\" y=\"80\" class=\"s2\">유효높이</text><text x=\"14\" y=\"98\" class=\"s2\">4m↑</text><text x=\"149\" y=\"94\" text-anchor=\"middle\" class=\"s2\">차량</text><text x=\"253\" y=\"74\" text-anchor=\"middle\" class=\"s2\">보행자문</text><text x=\"236\" y=\"44\" class=\"s2 r\">경보장치</text><text x=\"149\" y=\"146\" text-anchor=\"middle\" class=\"s2 r\">법정(제11조) + 설계조건</text></svg>",
       "pts": [
        "보행자 출입구 별도·경보장치(제11조, 법정)",
        "유효폭 4.5m↑·유효높이 4m↑(설계조건)",
        "차량 규격·전면도로 진입각으로 결정"
       ]
      },
      {
       "t": "사무소·창고·휴게",
       "box": [
        {
         "h": "사무소·창고 (KCS)",
         "k": [
          "신설 구조물 10m↑",
          "시멘트창고 바닥 300mm↑"
         ]
        },
        {
         "h": "휴게 (20억↑, 법정)",
         "k": [
          "6m²↑·천장 2.1m↑",
          "18~28℃·100~200lux"
         ]
        }
       ],
       "to": "위험물 창고는 격리·방화 또는 불연구조"
      },
      {
       "t": "가설도로·측량",
       "pts": [
        "가설도로 착공 동시, 소화전 접근 유지",
        "진출입구 세륜·세차 설비",
        "경계측량 → 울타리·Gate 위치, B.M 보호"
       ]
      }
     ]
    },
    {
     "h": "공급·보호시설 설치기준",
     "subs": [
      {
       "t": "가설전기·용수",
       "pts": [
        "분전반 전선 30m 이내·옥외 방수구조",
        "누전차단기 30mA·0.03초, 외함 접지",
        "상수 동결심도↓·식수불가·배수계획서"
       ]
      },
      {
       "t": "조명 (제8조·제21조)",
       "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"34\" y1=\"130\" x2=\"290\" y2=\"130\" class=\"ln\"/><rect x=\"40\" y=\"30\" width=\"34\" height=\"100\" class=\"bx2\"/><rect x=\"90\" y=\"90\" width=\"34\" height=\"40\" class=\"bx\"/><rect x=\"140\" y=\"110\" width=\"34\" height=\"20\" class=\"bx\"/><rect x=\"190\" y=\"120\" width=\"34\" height=\"10\" class=\"bx\"/><rect x=\"240\" y=\"120\" width=\"34\" height=\"10\" class=\"bx3\"/><text x=\"57\" y=\"24\" text-anchor=\"middle\" class=\"s2 r\">750</text><text x=\"107\" y=\"84\" text-anchor=\"middle\" class=\"s2\">300</text><text x=\"157\" y=\"104\" text-anchor=\"middle\" class=\"s2\">150</text><text x=\"207\" y=\"114\" text-anchor=\"middle\" class=\"s2\">75</text><text x=\"257\" y=\"114\" text-anchor=\"middle\" class=\"s2\">75</text><text x=\"57\" y=\"146\" text-anchor=\"middle\" class=\"s2\">초정밀</text><text x=\"107\" y=\"146\" text-anchor=\"middle\" class=\"s2\">정밀</text><text x=\"157\" y=\"146\" text-anchor=\"middle\" class=\"s2\">보통</text><text x=\"207\" y=\"146\" text-anchor=\"middle\" class=\"s2\">그 밖</text><text x=\"257\" y=\"146\" text-anchor=\"middle\" class=\"s2\">통로</text><text x=\"96\" y=\"30\" class=\"s2\">lux 이상 (제8·21조)</text><text x=\"96\" y=\"52\" class=\"s2 r\">갱내·감광재료 예외</text></svg>",
       "pts": [
        "작업면 초정밀 750·정밀 300·보통 150·그 밖 75lux↑",
        "통로 75lux↑",
        "갱내·감광재료 작업장 예외"
       ]
      },
      {
       "t": "울타리·방진·방음",
       "pts": [
        "울타리 1.8m↑·발광·잠금문, 방진망 높이 미포함",
        "방진벽 1.8m↑(50m 내 주거·상가 3m↑)",
        "방음벽 7dB↑·3m↑, 풍하중 구조검토서"
       ]
      },
      {
       "t": "세륜·임시소방",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"20\" y=\"55\" width=\"60\" height=\"40\" class=\"bx3\"/><rect x=\"100\" y=\"48\" width=\"150\" height=\"54\" class=\"rd dash\"/><rect x=\"140\" y=\"62\" width=\"60\" height=\"26\" class=\"bx\"/><line x1=\"82\" y1=\"75\" x2=\"136\" y2=\"75\" class=\"ar\"/><line x1=\"252\" y1=\"75\" x2=\"290\" y2=\"75\" class=\"ar\"/><line x1=\"100\" y1=\"36\" x2=\"250\" y2=\"36\" class=\"rd\"/><line x1=\"140\" y1=\"112\" x2=\"200\" y2=\"112\" class=\"ln2\"/><text x=\"50\" y=\"80\" text-anchor=\"middle\" class=\"s2\">세륜</text><text x=\"175\" y=\"28\" text-anchor=\"middle\" class=\"s2 r\">측면살수 1.5L↑</text><text x=\"170\" y=\"126\" text-anchor=\"middle\" class=\"s2\">L (차량 전장)</text><text x=\"100\" y=\"146\" class=\"s2\">살수압 3kgf/cm²↑</text><text x=\"296\" y=\"122\" text-anchor=\"end\" class=\"s2\">20km/h↓</text></svg>",
       "pts": [
        "측면살수 전장 1.5배↑·3kgf/cm²↑, 20km/h↓",
        "지하층·무창층 150m²↑: 경보·유도선·조명",
        "화재위험작업 소화기, 용접·용단 방화포"
       ]
      }
     ]
    },
    {
     "h": "설치 후 확인방법",
     "subs": [
      {
       "t": "서류·측정·점검 순환",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"20\" y=\"14\" width=\"110\" height=\"34\" class=\"bx\"/><rect x=\"170\" y=\"14\" width=\"110\" height=\"34\" class=\"bx\"/><rect x=\"170\" y=\"100\" width=\"110\" height=\"34\" class=\"bx\"/><rect x=\"20\" y=\"100\" width=\"110\" height=\"34\" class=\"bx2\"/><line x1=\"130\" y1=\"31\" x2=\"168\" y2=\"31\" class=\"ar\"/><line x1=\"225\" y1=\"48\" x2=\"225\" y2=\"98\" class=\"ar\"/><line x1=\"170\" y1=\"117\" x2=\"132\" y2=\"117\" class=\"ar\"/><line x1=\"75\" y1=\"100\" x2=\"75\" y2=\"50\" class=\"ar\"/><text x=\"75\" y=\"36\" text-anchor=\"middle\" class=\"s2\">① 서류 확인</text><text x=\"225\" y=\"36\" text-anchor=\"middle\" class=\"s2\">② 측정</text><text x=\"225\" y=\"122\" text-anchor=\"middle\" class=\"s2\">③ 정기 점검</text><text x=\"75\" y=\"122\" text-anchor=\"middle\" class=\"s2 r\">④ 보완·이설</text><text x=\"150\" y=\"80\" text-anchor=\"middle\" class=\"s2 r\">기록 = 기준 유지 증명</text></svg>",
       "steps": [
        "설치 직후: 구조검토서·신고·배수계획서",
        "측정: 조도·삽입손실·온습도·누전 시험",
        "정기: 강풍·호우 후 점검, 세륜일지 3년"
       ],
       "pts": [
        "측정값 기록 → 기준 유지 증명",
        "감독자 점검·안전점검 체크리스트로 활용"
       ]
      },
      {
       "t": "변경·철거",
       "box": [
        {
         "h": "변경 관리",
         "k": [
          "대체 시설 먼저 설치",
          "배치도 갱신"
         ]
        },
        {
         "h": "철거",
         "k": [
          "감독자 승인·원상복구",
          "지중시설물 600mm↑ 제거"
         ]
        }
       ],
       "to": "바람·퇴적·오염 등 성능 저하 요인 관리"
      }
     ]
    }
   ],
   "end": "법정 수치·시방 기준·현장 설계조건을 구분해 시설마다 설치기준을 짝짓고, 설치 후 측정·점검 기록과 센서 기반 상시 모니터링으로 기준 유지를 증명"
  },
  {
   "no": 121,
   "topic": "잭서포트 보강",
   "ss": 0,
   "q": "지하주차장 슬래브의 균열 방지를 위한 Jack Support 설치 시 사전 검토사항과 설치 시 유의사항에 대하여 설명하시오.",
   "tip": "원리 → 사전 검토(하중·슬래브·지지층) → 설치 유의 → 사용·해체. 핵심은 하중이 기초까지 끊김 없이 가는가",
   "key": [
    "설계하중 < 시공하중",
    "하중전달 경로",
    "최불리 위치",
    "휨·전단·펀칭",
    "길이별 허용하중",
    "각 층 동일 위치",
    "밀착·과조임 금지",
    "3.5m 초과 2m 수평재",
    "축력·처짐 계측",
    "구조검토 후 해체"
   ],
   "wwh": [
    "시공하중을 하부층으로 보내는 강관 지지대",
    "휨·전단·펀칭 균열·처짐 방지",
    "구조검토 → 동일 위치·밀착 → 계측·해체"
   ],
   "flow": [
    "하중·동선 조사",
    "구조검토",
    "배치도",
    "설치·밀착",
    "축력·처짐 계측",
    "구조검토 후 해체"
   ],
   "figT": "Jack Support 하중전달 경로",
   "svg": "<svg viewBox=\"0 0 480 280\"><rect x=\"14\" y=\"238\" width=\"452\" height=\"36\" class=\"soil\"/><rect x=\"20\" y=\"222\" width=\"340\" height=\"16\" class=\"conc\"/><rect x=\"20\" y=\"70\" width=\"340\" height=\"10\" class=\"conc\"/><rect x=\"20\" y=\"146\" width=\"340\" height=\"10\" class=\"conc\"/><rect x=\"150\" y=\"34\" width=\"120\" height=\"36\" class=\"bx2\"/><text x=\"210\" y=\"57\" text-anchor=\"middle\" class=\"s2 b\">펌프카·적치</text><line x1=\"180\" y1=\"4\" x2=\"180\" y2=\"30\" class=\"ar\"/><line x1=\"240\" y1=\"4\" x2=\"240\" y2=\"30\" class=\"ar\"/><text x=\"280\" y=\"24\" class=\"s2\">① 시공하중</text><line x1=\"160\" y1=\"80\" x2=\"160\" y2=\"140\" class=\"rd\"/><line x1=\"260\" y1=\"80\" x2=\"260\" y2=\"140\" class=\"rd\"/><line x1=\"160\" y1=\"156\" x2=\"160\" y2=\"216\" class=\"rd\"/><line x1=\"260\" y1=\"156\" x2=\"260\" y2=\"216\" class=\"rd\"/><rect x=\"152\" y=\"140\" width=\"16\" height=\"6\" class=\"bx3\"/><rect x=\"252\" y=\"140\" width=\"16\" height=\"6\" class=\"bx3\"/><rect x=\"152\" y=\"216\" width=\"16\" height=\"6\" class=\"bx3\"/><rect x=\"252\" y=\"216\" width=\"16\" height=\"6\" class=\"bx3\"/><text x=\"210\" y=\"112\" text-anchor=\"middle\" class=\"s2 r\">처짐·균열 방지</text><text x=\"268\" y=\"122\" class=\"s2 r\">③ Jack Support</text><text x=\"268\" y=\"196\" class=\"s2\">동일 위치 연속</text><text x=\"368\" y=\"80\" class=\"s2\">② 보강 슬래브</text><text x=\"368\" y=\"156\" class=\"s2\">④ 하부층 내력</text><text x=\"368\" y=\"235\" class=\"s2\">→ 기초까지</text><text x=\"26\" y=\"64\" class=\"s2\">B1</text><text x=\"26\" y=\"140\" class=\"s2\">B2</text><text x=\"30\" y=\"235\" class=\"s2\">기초</text><line x1=\"70\" y1=\"86\" x2=\"70\" y2=\"216\" class=\"ar\"/><text x=\"78\" y=\"118\" class=\"s2\">연속 전달</text></svg>",
   "read": "①장비 시공하중 → ②보강 슬래브 → ③Jack Support → ④하부층 내력 → 기초까지 연속 전달",
   "code": "원검설관 / 검토 하·슬·지 / 설치 동·밀·수·받 / 관리 표·계·해",
   "ov": [
    "① 지하주차장 슬래브에 설계하중을 넘는 장비·적치·복토 시공하중이 걸리면 휨·전단 균열 발생",
    "② Jack Support로 하중을 하부 지지층까지 연속 전달, 하부층 내력·강성은 구조검토로 확인"
   ],
   "tree": {
    "h": "사전 검토사항 (하중·슬래브·지지층)",
    "cols": [
     {
      "h": "하중",
      "k": [
       "장비 중량·아웃리거 반력",
       "적치·복토·충격",
       "최불리 위치 선정"
      ]
     },
     {
      "h": "슬래브",
      "k": [
       "휨·전단·펀칭·처짐",
       "재령 강도·두께·배근",
       "기존 균열·처짐 조사"
      ]
     },
     {
      "h": "지지층",
      "k": [
       "하부층 내력·지지 층수",
       "길이·세장비별 허용하중",
       "손상 강관 배제"
      ]
     }
    ],
    "to": "하중 → 슬래브 → 지지층 순으로 내려가며 구조검토"
   },
   "blocks": [
    {
     "h": "설치 시 유의사항",
     "subs": [
      {
       "t": "각 층 동일 위치",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"10\" y=\"22\" width=\"280\" height=\"7\" class=\"conc\"/><rect x=\"10\" y=\"74\" width=\"280\" height=\"7\" class=\"conc\"/><rect x=\"10\" y=\"126\" width=\"280\" height=\"7\" class=\"conc\"/><line x1=\"60\" y1=\"29\" x2=\"60\" y2=\"74\" class=\"ln\"/><line x1=\"60\" y1=\"81\" x2=\"60\" y2=\"126\" class=\"ln\"/><line x1=\"200\" y1=\"29\" x2=\"200\" y2=\"74\" class=\"rd\"/><line x1=\"275\" y1=\"81\" x2=\"275\" y2=\"126\" class=\"ln\"/><path d=\"M170,82 Q200,100 230,82\" class=\"rd dash\"/><text x=\"68\" y=\"56\" class=\"s2\">동일 수직선</text><text x=\"68\" y=\"108\" class=\"s2\">하중 연속</text><text x=\"200\" y=\"15\" text-anchor=\"middle\" class=\"s2 r\">위치 어긋남</text><text x=\"198\" y=\"118\" text-anchor=\"middle\" class=\"s2 r\">경간 중앙 가압·균열</text></svg>",
       "pts": [
        "구조검토 배치도대로, 임의 이동·생략 금지",
        "어긋나면 구조검토로 확인"
       ]
      },
      {
       "t": "밀착·과조임 금지",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"20\" y=\"40\" width=\"260\" height=\"10\" class=\"conc\"/><path d=\"M30,38 Q150,14 270,38\" class=\"rd dash\"/><rect x=\"145\" y=\"50\" width=\"10\" height=\"58\" class=\"bx\"/><rect x=\"143\" y=\"108\" width=\"14\" height=\"18\" class=\"bx2\"/><rect x=\"132\" y=\"126\" width=\"36\" height=\"6\" class=\"bx3\"/><line x1=\"20\" y1=\"132\" x2=\"280\" y2=\"132\" class=\"ln\"/><line x1=\"175\" y1=\"104\" x2=\"175\" y2=\"58\" class=\"ar\"/><text x=\"150\" y=\"12\" text-anchor=\"middle\" class=\"s2 r\">과조임 → 상면 역균열</text><text x=\"30\" y=\"80\" class=\"s2\">밀착(무재하)</text><text x=\"182\" y=\"86\" class=\"s2\">과도한 잭업</text><text x=\"182\" y=\"122\" class=\"s2\">Jack·받침판</text></svg>",
       "pts": [
        "변형 없이 밀착, 별도 하중 금지",
        "과조임 → 상향 휨 → 상면 균열"
       ]
      },
      {
       "t": "수평연결재·받침",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"20\" y=\"14\" width=\"260\" height=\"7\" class=\"conc\"/><line x1=\"110\" y1=\"21\" x2=\"110\" y2=\"122\" class=\"ln\"/><line x1=\"200\" y1=\"21\" x2=\"200\" y2=\"122\" class=\"ln\"/><line x1=\"110\" y1=\"58\" x2=\"200\" y2=\"58\" class=\"ln2\"/><line x1=\"110\" y1=\"98\" x2=\"200\" y2=\"98\" class=\"ln2\"/><rect x=\"98\" y=\"122\" width=\"24\" height=\"6\" class=\"bx3\"/><rect x=\"188\" y=\"122\" width=\"24\" height=\"6\" class=\"bx3\"/><line x1=\"20\" y1=\"128\" x2=\"280\" y2=\"128\" class=\"ln\"/><line x1=\"222\" y1=\"58\" x2=\"222\" y2=\"98\" class=\"ld\"/><text x=\"230\" y=\"83\" class=\"s2\">2m 이내</text><text x=\"155\" y=\"52\" text-anchor=\"middle\" class=\"s2\">수평연결재</text><text x=\"24\" y=\"70\" class=\"s2\">3.5m 초과</text><text x=\"24\" y=\"88\" class=\"s2\">양방향</text><text x=\"155\" y=\"148\" text-anchor=\"middle\" class=\"s2\">받침판·침하 방지</text></svg>",
       "pts": [
        "3.5m 초과 시 2m 이내 양방향 수평연결재",
        "상하 받침판 지압 분산·미끄러짐 방지",
        "침하 방지·상하 고정·동일 수직선"
       ]
      },
      {
       "t": "설치 시기·위치",
       "box": [
        {
         "h": "시기",
         "k": [
          "장비 진입·적치 전 설치",
          "하중 재하 후 설치 금지"
         ]
        },
        {
         "h": "위치",
         "k": [
          "기존 균열 직상·직하 금지",
          "균열 보수 후 위치 조정"
         ]
        }
       ],
       "to": "배치도·시기·위치를 지켜 하중 경로 유지"
      }
     ]
    },
    {
     "h": "사용 중 관리 및 해체",
     "subs": [
      {
       "t": "하중 통제·점검",
       "pts": [
        "하중제한 표지·장비 동선 통제, 과적 금지",
        "재령별 허용하중 추정 → 분산 적치",
        "잭 풀림·기울기·받침 침하 정기 점검"
       ]
      },
      {
       "t": "축력·처짐 계측",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"20\" y=\"20\" width=\"260\" height=\"8\" class=\"conc\"/><line x1=\"90\" y1=\"28\" x2=\"90\" y2=\"126\" class=\"ln\"/><rect x=\"82\" y=\"38\" width=\"16\" height=\"14\" class=\"bx2\"/><rect x=\"80\" y=\"126\" width=\"20\" height=\"6\" class=\"bx3\"/><line x1=\"20\" y1=\"132\" x2=\"280\" y2=\"132\" class=\"ln\"/><line x1=\"200\" y1=\"28\" x2=\"200\" y2=\"100\" class=\"ld\"/><rect x=\"190\" y=\"100\" width=\"20\" height=\"32\" class=\"bx\"/><text x=\"104\" y=\"50\" class=\"s2\">로드셀(축력)</text><text x=\"216\" y=\"112\" class=\"s2\">변위계</text><text x=\"216\" y=\"128\" class=\"s2\">(처짐)</text><text x=\"24\" y=\"148\" class=\"s2 r\">이상 시 작업 중지·추가 보강</text></svg>",
       "pts": [
        "로드셀(축력)·변위계(처짐) 계측",
        "균열 폭·처짐 기록 → 이상 징후 조기 포착"
       ]
      },
      {
       "t": "해체",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"20\" y=\"30\" width=\"260\" height=\"8\" class=\"conc\"/><path d=\"M30,40 Q150,58 270,40\" class=\"ld\"/><line x1=\"60\" y1=\"38\" x2=\"60\" y2=\"122\" class=\"ln\"/><line x1=\"150\" y1=\"38\" x2=\"150\" y2=\"122\" class=\"rd\"/><line x1=\"240\" y1=\"38\" x2=\"240\" y2=\"122\" class=\"ln\"/><line x1=\"20\" y1=\"122\" x2=\"280\" y2=\"122\" class=\"ln\"/><text x=\"158\" y=\"88\" class=\"s2 r\">① 중앙</text><text x=\"68\" y=\"88\" class=\"s2\">② 양측</text><text x=\"248\" y=\"88\" class=\"s2\">②</text><text x=\"150\" y=\"20\" text-anchor=\"middle\" class=\"s2\">하중 제거 → 구조검토</text><text x=\"150\" y=\"142\" text-anchor=\"middle\" class=\"s2 r\">처짐 큰 중앙부터 서서히 이완</text></svg>",
       "steps": [
        "하중 모두 제거",
        "설계하중 상회 시 구조검토",
        "처짐 큰 중앙부터 서서히 이완"
       ],
       "pts": [
        "임의 해체·전용 금지"
       ]
      }
     ]
    }
   ],
   "end": "Jack Support의 효과는 개수가 아니라 하중이 기초까지 끊김 없이 내려가는지에 달려 있으므로, 사전 구조검토와 축력·처짐 계측으로 보강 효과를 수치로 확인"
  },
  {
   "no": 131,
   "topic": "자재양중계획",
   "ss": 3,
   "q": "고층건축물 공사현장의 자재양중계획 수립 시 고려사항에 대하여 설명하시오.",
   "tip": "원리 → 수요 → 장비 → 운영 순서. 수요곡선 vs 실제 처리능력, 정격하중은 '작업반경별', T/C 풍속 기준 일반화 금지",
   "key": [
    "수요 ≤ 실제 처리능력",
    "횟수 = 물량 ÷ 1회량",
    "최대 부재 중량·규격",
    "피크 수요곡선",
    "작업반경별 정격하중",
    "실가동 = 시간×가동률÷사이클",
    "자립고 이상 벽체 지지",
    "반입→적치→수직→층내",
    "T/C 10·15m/s"
   ],
   "wwh": [
    "무엇을 언제·얼마나·어떤 장비로 올릴지 계획",
    "양중 병목 → 공기 지연·사고 방지",
    "수요곡선 → 처리능력 → 대수·배치·운영"
   ],
   "flow": [
    "공정·물량 분석",
    "양중 횟수 산정",
    "피크 수요곡선",
    "처리능력 산정",
    "기종·대수·배치",
    "운영·실적 갱신"
   ],
   "figT": "양중 수요곡선과 실제 처리능력 대조",
   "svg": "<svg viewBox=\"0 0 480 280\"><line x1=\"50\" y1=\"240\" x2=\"330\" y2=\"240\" class=\"ln\"/><line x1=\"50\" y1=\"240\" x2=\"50\" y2=\"36\" class=\"ln\"/><text x=\"56\" y=\"30\" class=\"s2\">일 양중 횟수</text><text x=\"330\" y=\"262\" text-anchor=\"end\" class=\"s2\">공정(월)</text><line x1=\"142\" y1=\"40\" x2=\"142\" y2=\"236\" class=\"rd dash\"/><line x1=\"253\" y1=\"40\" x2=\"253\" y2=\"236\" class=\"rd dash\"/><line x1=\"50\" y1=\"120\" x2=\"330\" y2=\"120\" class=\"bl dash\"/><path d=\"M52,226 Q105,220 135,140 Q165,60 205,80 Q255,110 320,210\" class=\"ln\"/><text x=\"197\" y=\"56\" text-anchor=\"middle\" class=\"s2 r\">③ 초과</text><text x=\"88\" y=\"186\" class=\"s2\">①</text><text x=\"290\" y=\"112\" class=\"s2 bl\">②</text><text x=\"342\" y=\"64\" class=\"s2 b\">① 수요곡선</text><text x=\"342\" y=\"84\" class=\"s2\">물량·중량·시기</text><text x=\"342\" y=\"122\" class=\"s2 bl\">② 실제 처리능력</text><text x=\"342\" y=\"142\" class=\"s2\">반경·사이클·가동률</text><text x=\"342\" y=\"180\" class=\"s2 r\">③ 초과 구간</text><text x=\"342\" y=\"200\" class=\"s2\">대수·분담·운영 조정</text></svg>",
   "read": "①수요곡선(물량·중량·시기)과 ②실제 처리능력을 같은 시간단위로 대조 → ③초과 구간에 대수·분담·운영 조정",
   "code": "원수능운 / 수요 ≤ 처리능력 / 반경별 정격·사이클 / T/C 10·15m/s",
   "ov": [
    "① 고층건축물(30층 이상 또는 120m 이상) 자재양중계획은 공종·층별 양중 수요를 먼저 산정",
    "② 반경별 정격하중·사이클 타임으로 구한 실제 처리능력과 대조해 기종·대수·배치·운영 결정"
   ],
   "tree": {
    "h": "고려사항 3묶음 (수요·장비·운영)",
    "cols": [
     {
      "h": "수요",
      "k": [
       "공종·층별 물량·횟수",
       "최대 부재 중량·규격",
       "피크 수요곡선"
      ]
     },
     {
      "h": "장비",
      "k": [
       "작업반경별 정격하중",
       "사이클·실가동 능력",
       "지지·배치·해체 경로"
      ]
     },
     {
      "h": "운영",
      "k": [
       "공종 간 시간 배정",
       "반입→층내 한 흐름",
       "신호·풍속 기준"
      ]
     }
    ],
    "to": "수요를 숫자로 만든 뒤 장비 선정, 운영 조정으로 초과 구간 해소"
   },
   "blocks": [
    {
     "h": "양중 수요 분석",
     "subs": [
      {
       "t": "양중 단위·횟수 산정",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"10\" y=\"30\" width=\"80\" height=\"40\" class=\"bx\"/><text x=\"50\" y=\"55\" text-anchor=\"middle\" class=\"s2\">층별 물량</text><text x=\"100\" y=\"56\" text-anchor=\"middle\" class=\"s2 b\">÷</text><rect x=\"110\" y=\"30\" width=\"80\" height=\"40\" class=\"bx\"/><text x=\"150\" y=\"55\" text-anchor=\"middle\" class=\"s2\">1회 양중량</text><text x=\"200\" y=\"56\" text-anchor=\"middle\" class=\"s2 b\">=</text><rect x=\"210\" y=\"30\" width=\"80\" height=\"40\" class=\"bx2\"/><text x=\"250\" y=\"55\" text-anchor=\"middle\" class=\"s2 b\">양중 횟수</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" class=\"s2\">단위: 철골·철근 묶음·갱폼</text><text x=\"150\" y=\"120\" text-anchor=\"middle\" class=\"s2\">커튼월 유닛·설비 장비</text><text x=\"150\" y=\"144\" text-anchor=\"middle\" class=\"s2 r\">최대 부재 → 장비 용량·운반구</text></svg>",
       "pts": [
        "공종별 양중 단위 설정 → 물량을 횟수로 환산",
        "최대 중량·길이·부피 → 용량·운반구·줄걸이"
       ]
      },
      {
       "t": "공종 중첩 피크",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"40\" y=\"26\" width=\"180\" height=\"18\" class=\"bx\"/><rect x=\"150\" y=\"56\" width=\"120\" height=\"18\" class=\"bx3\"/><rect x=\"170\" y=\"86\" width=\"110\" height=\"18\" class=\"bx\"/><rect x=\"166\" y=\"18\" width=\"58\" height=\"92\" class=\"rd dash\"/><line x1=\"8\" y1=\"114\" x2=\"292\" y2=\"114\" class=\"ln\"/><text x=\"8\" y=\"40\" class=\"s2\">골조</text><text x=\"100\" y=\"70\" class=\"s2\">커튼월</text><text x=\"132\" y=\"100\" class=\"s2\">설비</text><text x=\"195\" y=\"134\" text-anchor=\"middle\" class=\"s2 r\">피크</text><text x=\"292\" y=\"134\" text-anchor=\"end\" class=\"s2\">공정 →</text></svg>",
       "pts": [
        "골조·커튼월·설비 동시 진행 → 피크",
        "반입 시기·적치량 → 적기 반입(JIT) 여부"
       ]
      }
     ]
    },
    {
     "h": "장비 처리능력 검토·배치",
     "subs": [
      {
       "t": "작업반경별 정격하중",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"34\" y=\"24\" width=\"12\" height=\"110\" class=\"bx\"/><line x1=\"14\" y1=\"24\" x2=\"285\" y2=\"24\" class=\"ln\"/><line x1=\"110\" y1=\"24\" x2=\"110\" y2=\"70\" class=\"ln2\"/><rect x=\"88\" y=\"70\" width=\"44\" height=\"30\" class=\"bx2\"/><line x1=\"250\" y1=\"24\" x2=\"250\" y2=\"80\" class=\"ln2\"/><rect x=\"238\" y=\"80\" width=\"24\" height=\"20\" class=\"bx2\"/><line x1=\"10\" y1=\"134\" x2=\"290\" y2=\"134\" class=\"ln\"/><line x1=\"40\" y1=\"112\" x2=\"110\" y2=\"112\" class=\"ld\"/><line x1=\"40\" y1=\"126\" x2=\"250\" y2=\"126\" class=\"ld\"/><text x=\"75\" y=\"108\" text-anchor=\"middle\" class=\"s2\">R1</text><text x=\"180\" y=\"122\" text-anchor=\"middle\" class=\"s2\">R2</text><text x=\"138\" y=\"92\" class=\"s2\">큰 하중</text><text x=\"244\" y=\"66\" text-anchor=\"end\" class=\"s2\">작은 하중</text><text x=\"150\" y=\"149\" text-anchor=\"middle\" class=\"s2 r\">반경↑ → 정격하중↓</text></svg>",
       "pts": [
        "최대 정격 아닌 작업반경별 하중표",
        "최원단 부재 반경에서 판독"
       ]
      },
      {
       "t": "사이클 타임·실가동 능력",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"10\" y=\"14\" width=\"80\" height=\"26\" class=\"bx\"/><rect x=\"110\" y=\"14\" width=\"80\" height=\"26\" class=\"bx\"/><rect x=\"210\" y=\"14\" width=\"80\" height=\"26\" class=\"bx\"/><rect x=\"10\" y=\"74\" width=\"80\" height=\"26\" class=\"bx\"/><rect x=\"110\" y=\"74\" width=\"80\" height=\"26\" class=\"bx\"/><rect x=\"210\" y=\"74\" width=\"80\" height=\"26\" class=\"bx\"/><text x=\"50\" y=\"32\" text-anchor=\"middle\" class=\"s2\">걸기</text><text x=\"150\" y=\"32\" text-anchor=\"middle\" class=\"s2\">인양</text><text x=\"250\" y=\"32\" text-anchor=\"middle\" class=\"s2\">선회</text><text x=\"250\" y=\"92\" text-anchor=\"middle\" class=\"s2\">정위치</text><text x=\"150\" y=\"92\" text-anchor=\"middle\" class=\"s2\">풀기</text><text x=\"50\" y=\"92\" text-anchor=\"middle\" class=\"s2\">복귀</text><line x1=\"90\" y1=\"27\" x2=\"108\" y2=\"27\" class=\"ar\"/><line x1=\"190\" y1=\"27\" x2=\"208\" y2=\"27\" class=\"ar\"/><line x1=\"250\" y1=\"40\" x2=\"250\" y2=\"72\" class=\"ar\"/><line x1=\"210\" y1=\"87\" x2=\"192\" y2=\"87\" class=\"ar\"/><line x1=\"110\" y1=\"87\" x2=\"92\" y2=\"87\" class=\"ar\"/><line x1=\"50\" y1=\"74\" x2=\"50\" y2=\"42\" class=\"ar\"/><text x=\"150\" y=\"126\" text-anchor=\"middle\" class=\"s2 r\">실가동 = 시간 × 가동률 ÷ 사이클</text><text x=\"150\" y=\"146\" text-anchor=\"middle\" class=\"s2\">높이↑ → 사이클↑ → 횟수↓</text></svg>",
       "pts": [
        "줄걸이→인양→선회→정위치→풀기→복귀",
        "기상·대기 손실을 가동률에 반영"
       ]
      },
      {
       "t": "지지·배치",
       "box": [
        {
         "h": "지지",
         "k": [
          "자립고 이상 벽체 지지",
          "서면심사서류·기술사 확인",
          "기초 지지력"
         ]
        },
        {
         "h": "배치",
         "k": [
          "적치장·반입로 반경 안",
          "사각지대 최소·간섭 검토",
          "설치·상승·해체 경로"
         ]
        }
       ],
       "to": "능력·지지·배치를 함께 확정"
      }
     ]
    },
    {
     "h": "운영 고려사항",
     "subs": [
      {
       "t": "공종 간 시간 배정",
       "fig": "<svg viewBox=\"0 0 300 150\"><text x=\"10\" y=\"30\" class=\"s2\">오전</text><text x=\"290\" y=\"30\" text-anchor=\"end\" class=\"s2\">오후</text><rect x=\"10\" y=\"40\" width=\"50\" height=\"34\" class=\"bx3\"/><rect x=\"60\" y=\"40\" width=\"100\" height=\"34\" class=\"bx\"/><rect x=\"160\" y=\"40\" width=\"70\" height=\"34\" class=\"bx2\"/><rect x=\"230\" y=\"40\" width=\"60\" height=\"34\" class=\"bx3\"/><text x=\"35\" y=\"62\" text-anchor=\"middle\" class=\"s2\">조기</text><text x=\"110\" y=\"62\" text-anchor=\"middle\" class=\"s2\">골조</text><text x=\"195\" y=\"62\" text-anchor=\"middle\" class=\"s2\">커튼월</text><text x=\"260\" y=\"62\" text-anchor=\"middle\" class=\"s2\">설비</text><line x1=\"10\" y1=\"88\" x2=\"290\" y2=\"88\" class=\"ar\"/><text x=\"150\" y=\"112\" text-anchor=\"middle\" class=\"s2\">시간대별 우선순위</text><text x=\"150\" y=\"136\" text-anchor=\"middle\" class=\"s2 r\">조기·야간 양중 → 피크 분산</text></svg>",
       "pts": [
        "공종 동시 집중 → 대기 발생",
        "우선순위 시간표로 분산"
       ]
      },
      {
       "t": "반입→층내 한 흐름",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"8\" y=\"50\" width=\"56\" height=\"30\" class=\"bx\"/><rect x=\"82\" y=\"50\" width=\"56\" height=\"30\" class=\"bx3\"/><rect x=\"156\" y=\"50\" width=\"56\" height=\"30\" class=\"bx2\"/><rect x=\"230\" y=\"50\" width=\"56\" height=\"30\" class=\"bx\"/><text x=\"36\" y=\"70\" text-anchor=\"middle\" class=\"s2\">반입</text><text x=\"110\" y=\"70\" text-anchor=\"middle\" class=\"s2\">적치</text><text x=\"184\" y=\"70\" text-anchor=\"middle\" class=\"s2\">수직</text><text x=\"258\" y=\"70\" text-anchor=\"middle\" class=\"s2\">층내</text><line x1=\"64\" y1=\"65\" x2=\"80\" y2=\"65\" class=\"ar\"/><line x1=\"138\" y1=\"65\" x2=\"154\" y2=\"65\" class=\"ar\"/><line x1=\"212\" y1=\"65\" x2=\"228\" y2=\"65\" class=\"ar\"/><text x=\"184\" y=\"40\" text-anchor=\"middle\" class=\"s2\">T/C·리프트</text><text x=\"150\" y=\"116\" text-anchor=\"middle\" class=\"s2 r\">층내 운반 미계획 → 양중 정지</text></svg>",
       "pts": [
        "반입·적치·수직·수평 운반을 한 흐름으로",
        "층내 적치·운반 수단 함께 계획"
       ]
      },
      {
       "t": "신호·기상 기준",
       "box": [
        {
         "h": "신호",
         "k": [
          "일정한 신호방법",
          "T/C마다 신호수 배치"
         ]
        },
        {
         "h": "기상",
         "k": [
          "T/C 10m/s 초과 설치·해체 중지",
          "15m/s 초과 운전 중지",
          "타 장비는 기종·제작사 기준"
         ]
        }
       ],
       "to": "중량물·경로·장비 변경 시 양중계획서 재작성"
      }
     ]
    }
   ],
   "end": "자재양중계획의 품질은 장비 사양보다 수요곡선과 실제 처리능력의 차이를 얼마나 메우느냐에 달려 있으며, BIM 4D 시뮬레이션과 양중 실적으로 계속 갱신"
  },
  {
   "no": 132,
   "topic": "초고층 양중",
   "ss": 3,
   "q": "초고층 건축물 양중계획 수립절차, 검토사항, 양중기계 배치계획에 대하여 설명하시오.",
   "tip": "수립절차(흐름도) → 검토사항(수요·능력·안전) → 배치계획(평면+단면). 세 요구 모두 대제목, 검토만 쓰면 누락",
   "key": [
    "순환 절차(Feed-back)",
    "피크 수요곡선",
    "수요·능력·안전",
    "Floor·Mast Climbing",
    "리프트 지지 6m·18m",
    "T/C 10·15m/s",
    "30m/s 후 점검",
    "충돌방지장치",
    "T/C → 리프트·E/V 전환"
   ],
   "wwh": [
    "초고층 양중 수요·장비·배치·운영 계획",
    "양중 병목·장비 간섭·강풍·지지부 사고 방지",
    "순환 절차 + 평면·단면 배치"
   ],
   "flow": [
    "공정·물량 분석",
    "피크 수요 산정",
    "기종·대수 선정",
    "평면·단면 배치",
    "운영 계획",
    "검증·수정"
   ],
   "figT": "초고층 양중계획 수립절차 (순환)",
   "svg": "<svg viewBox=\"0 0 480 280\"><rect x=\"60\" y=\"12\" width=\"170\" height=\"28\" class=\"bx\"/><text x=\"145\" y=\"31\" text-anchor=\"middle\" class=\"s2 b\">① 공정·물량 분석</text><text x=\"244\" y=\"31\" class=\"s2\">골조·외장·설비·인원 분류</text><line x1=\"145\" y1=\"40\" x2=\"145\" y2=\"52\" class=\"ar\"/><rect x=\"60\" y=\"54\" width=\"170\" height=\"28\" class=\"bx\"/><text x=\"145\" y=\"73\" text-anchor=\"middle\" class=\"s2 b\">② 피크 수요 산정</text><text x=\"244\" y=\"73\" class=\"s2\">층별·시간대별 수요곡선</text><line x1=\"145\" y1=\"82\" x2=\"145\" y2=\"94\" class=\"ar\"/><rect x=\"60\" y=\"96\" width=\"170\" height=\"28\" class=\"bx\"/><text x=\"145\" y=\"115\" text-anchor=\"middle\" class=\"s2 b\">③ 기종·대수 선정</text><text x=\"244\" y=\"115\" class=\"s2\">T/C·리프트·CPB·펌프</text><line x1=\"145\" y1=\"124\" x2=\"145\" y2=\"136\" class=\"ar\"/><rect x=\"60\" y=\"138\" width=\"170\" height=\"28\" class=\"bx2\"/><text x=\"145\" y=\"157\" text-anchor=\"middle\" class=\"s2 b\">④ 평면·단면 배치</text><text x=\"244\" y=\"157\" class=\"s2 r\">기초·지지·상승·해체 포함</text><line x1=\"145\" y1=\"166\" x2=\"145\" y2=\"178\" class=\"ar\"/><rect x=\"60\" y=\"180\" width=\"170\" height=\"28\" class=\"bx\"/><text x=\"145\" y=\"199\" text-anchor=\"middle\" class=\"s2 b\">⑤ 운영 계획</text><text x=\"244\" y=\"199\" class=\"s2\">시간 배정·신호·기상 기준</text><line x1=\"145\" y1=\"208\" x2=\"145\" y2=\"220\" class=\"ar\"/><rect x=\"60\" y=\"222\" width=\"170\" height=\"28\" class=\"bx\"/><text x=\"145\" y=\"241\" text-anchor=\"middle\" class=\"s2 b\">⑥ 검증·수정</text><text x=\"244\" y=\"241\" class=\"s2\">BIM 4D·실적 비교</text><path d=\"M145,250 V268 H30 V68 H58\" class=\"ar\"/><text x=\"160\" y=\"274\" class=\"s2 r\">공정 변화 시 ②부터 재수행</text></svg>",
   "read": "①공정·물량 → ②피크 수요 → ③기종·대수 → ④평면·단면 배치 → ⑤운영 → ⑥검증, 공정 변화 시 ②부터 순환",
   "code": "절검평단 / 공→피→기→배→운→검 순환 / 수·능·안 / 리프트 6m·18m",
   "ov": [
    "① 초고층(50층 이상 또는 200m 이상) 양중계획은 공정·물량 → 피크 수요 → 기종·대수 → 배치·운영 → 검증의 순환 절차",
    "② 높이에 따라 클라이밍·벽체 지지와 장비 전환이 달라지므로 평면·단면 배치를 함께 확정"
   ],
   "tree": {
    "h": "주요 검토사항 (수요·능력·안전)",
    "cols": [
     {
      "h": "수요",
      "k": [
       "층당 골조 사이클 물량",
       "커튼월·설비 동시 피크",
       "출퇴근 인원 피크"
      ]
     },
     {
      "h": "능력",
      "k": [
       "반경별 정격·사이클·대수",
       "T/C 벽체 지지·클라이밍",
       "리프트 지지 6m·18m"
      ]
     },
     {
      "h": "안전",
      "k": [
       "T/C 10·15m/s 작업중지",
       "30m/s 후 점검·리프트 35m/s",
       "충돌방지·고장 대체"
      ]
     }
    ],
    "to": "수요·능력·안전이 겹치는 곳에서 기종·대수·배치 확정"
   },
   "blocks": [
    {
     "h": "양중기계 평면 배치계획",
     "subs": [
      {
       "t": "T/C 반경·대지경계",
       "fig": "<svg viewBox=\"0 0 300 150\"><circle cx=\"110\" cy=\"75\" r=\"68\" class=\"ln2 dash\"/><rect x=\"62\" y=\"40\" width=\"96\" height=\"70\" class=\"ln\"/><rect x=\"96\" y=\"62\" width=\"28\" height=\"26\" class=\"conc\"/><rect x=\"106\" y=\"71\" width=\"8\" height=\"8\" class=\"rf\"/><rect x=\"88\" y=\"114\" width=\"44\" height=\"24\" class=\"bx3\"/><line x1=\"168\" y1=\"4\" x2=\"168\" y2=\"146\" class=\"ld\"/><text x=\"110\" y=\"57\" text-anchor=\"middle\" class=\"s2\">T/C</text><text x=\"110\" y=\"131\" text-anchor=\"middle\" class=\"s2\">적치</text><text x=\"184\" y=\"30\" class=\"s2\">대지경계</text><text x=\"184\" y=\"64\" class=\"s2 r\">넘으면</text><text x=\"184\" y=\"82\" class=\"s2 r\">Luffing Crane</text><text x=\"184\" y=\"120\" class=\"s2\">최원단·적치장</text><text x=\"184\" y=\"138\" class=\"s2\">반경 안</text></svg>",
       "pts": [
        "최원단 부재·적치장을 반경 안",
        "사각지대 최소, 반경 밖은 보조 장비",
        "인접대지·도로 넘으면 Luffing Crane"
       ]
      },
      {
       "t": "복수 T/C 운용",
       "fig": "<svg viewBox=\"0 0 300 150\"><circle cx=\"102\" cy=\"74\" r=\"52\" class=\"ln2\"/><circle cx=\"198\" cy=\"74\" r=\"52\" class=\"ln2\"/><rect x=\"98\" y=\"70\" width=\"8\" height=\"8\" class=\"bx2\"/><rect x=\"194\" y=\"70\" width=\"8\" height=\"8\" class=\"bx2\"/><line x1=\"150\" y1=\"55\" x2=\"150\" y2=\"93\" class=\"rd dash\"/><text x=\"98\" y=\"98\" text-anchor=\"middle\" class=\"s2\">T/C-1</text><text x=\"202\" y=\"98\" text-anchor=\"middle\" class=\"s2\">T/C-2</text><text x=\"150\" y=\"16\" text-anchor=\"middle\" class=\"s2 r\">충돌방지장치</text><text x=\"150\" y=\"149\" text-anchor=\"middle\" class=\"s2\">존 분할·지브 높이차</text></svg>",
       "pts": [
        "작업 존 분할·지브 높이차",
        "겹치는 구역 운용 규칙·충돌방지장치"
       ]
      },
      {
       "t": "리프트·적치·동선",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"40\" y=\"20\" width=\"150\" height=\"90\" class=\"ln\"/><rect x=\"150\" y=\"110\" width=\"22\" height=\"18\" class=\"bx2\"/><rect x=\"40\" y=\"120\" width=\"70\" height=\"24\" class=\"bx3\"/><line x1=\"270\" y1=\"136\" x2=\"114\" y2=\"136\" class=\"ar\"/><line x1=\"290\" y1=\"56\" x2=\"194\" y2=\"56\" class=\"gr dash\"/><text x=\"115\" y=\"70\" text-anchor=\"middle\" class=\"s2\">커튼월 간섭 검토</text><text x=\"178\" y=\"124\" class=\"s2\">리프트</text><text x=\"75\" y=\"137\" text-anchor=\"middle\" class=\"s2\">적치·하역</text><text x=\"290\" y=\"124\" text-anchor=\"end\" class=\"s2\">게이트</text><text x=\"290\" y=\"44\" text-anchor=\"end\" class=\"s2 g\">보행 동선 분리</text></svg>",
       "pts": [
        "리프트: 외벽 동선·커튼월 간섭·철거 후 마감",
        "적치·하역·게이트를 반경·승강장에 연결",
        "보행 동선은 장비 동선과 분리"
       ]
      },
      {
       "t": "양중계획서 도면",
       "pts": [
        "장비·중량물 위치, 운반경로",
        "신호수 위치·장애물·출입통제구역 표시"
       ]
      }
     ]
    },
    {
     "h": "단면 배치 및 장비 전환",
     "subs": [
      {
       "t": "T/C 상승 방식",
       "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"10\" y1=\"140\" x2=\"290\" y2=\"140\" class=\"ln\"/><rect x=\"60\" y=\"50\" width=\"120\" height=\"90\" class=\"ln\"/><rect x=\"100\" y=\"34\" width=\"30\" height=\"106\" class=\"conc\"/><line x1=\"115\" y1=\"110\" x2=\"115\" y2=\"18\" class=\"rd\"/><line x1=\"60\" y1=\"18\" x2=\"175\" y2=\"18\" class=\"ln\"/><line x1=\"100\" y1=\"96\" x2=\"130\" y2=\"96\" class=\"ln\"/><line x1=\"100\" y1=\"110\" x2=\"130\" y2=\"110\" class=\"ln\"/><line x1=\"240\" y1=\"140\" x2=\"240\" y2=\"36\" class=\"ln\"/><line x1=\"190\" y1=\"36\" x2=\"290\" y2=\"36\" class=\"ln\"/><line x1=\"180\" y1=\"80\" x2=\"240\" y2=\"80\" class=\"ln2\"/><line x1=\"180\" y1=\"116\" x2=\"240\" y2=\"116\" class=\"ln2\"/><text x=\"20\" y=\"12\" class=\"s2\">Floor Climbing</text><text x=\"290\" y=\"30\" text-anchor=\"end\" class=\"s2\">Mast Climbing</text><text x=\"12\" y=\"104\" class=\"s2 r\">지지층</text><line x1=\"54\" y1=\"100\" x2=\"100\" y2=\"100\" class=\"ld\"/><text x=\"244\" y=\"102\" class=\"s2\">벽체</text><text x=\"244\" y=\"132\" class=\"s2\">지지</text></svg>",
       "pts": [
        "자립고 초과 → 벽체 지지·Floor Climbing",
        "지지층 슬래브·코어벽 강도·앵커 검토",
        "상승 주기를 골조 사이클과 맞춤"
       ]
      },
      {
       "t": "리프트 지지·존 운행",
       "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"10\" y1=\"140\" x2=\"290\" y2=\"140\" class=\"ln\"/><rect x=\"30\" y=\"10\" width=\"100\" height=\"130\" class=\"ln\"/><rect x=\"150\" y=\"10\" width=\"12\" height=\"130\" class=\"bx\"/><line x1=\"130\" y1=\"122\" x2=\"150\" y2=\"122\" class=\"rd\"/><line x1=\"130\" y1=\"82\" x2=\"150\" y2=\"82\" class=\"rd\"/><line x1=\"130\" y1=\"42\" x2=\"150\" y2=\"42\" class=\"rd\"/><line x1=\"130\" y1=\"14\" x2=\"150\" y2=\"14\" class=\"rd\"/><line x1=\"30\" y1=\"80\" x2=\"130\" y2=\"80\" class=\"ld\"/><text x=\"80\" y=\"50\" text-anchor=\"middle\" class=\"s2\">고층 존</text><text x=\"80\" y=\"112\" text-anchor=\"middle\" class=\"s2\">저층 존</text><text x=\"170\" y=\"20\" class=\"s2\">최상부 필수</text><text x=\"170\" y=\"66\" class=\"s2\">중간 18m 이내</text><text x=\"170\" y=\"128\" class=\"s2 r\">최하층 6m 이내</text></svg>",
       "pts": [
        "마스트 지지: 최하층 6m·중간 18m 이내·최상부",
        "저층·고층 존 구분 운행, 환승은 수요·비용 맞을 때"
       ]
      },
      {
       "t": "장비 전환·해체",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"10\" y=\"24\" width=\"150\" height=\"22\" class=\"bx2\"/><rect x=\"40\" y=\"56\" width=\"220\" height=\"22\" class=\"bx\"/><rect x=\"170\" y=\"88\" width=\"120\" height=\"22\" class=\"bx3\"/><line x1=\"160\" y1=\"14\" x2=\"160\" y2=\"116\" class=\"rd dash\"/><line x1=\"10\" y1=\"122\" x2=\"290\" y2=\"122\" class=\"ar\"/><text x=\"85\" y=\"40\" text-anchor=\"middle\" class=\"s2\">T/C (골조 양중)</text><text x=\"100\" y=\"72\" text-anchor=\"middle\" class=\"s2\">리프트(인원·마감)</text><text x=\"230\" y=\"104\" text-anchor=\"middle\" class=\"s2\">영구 E/V 조기 사용</text><text x=\"166\" y=\"40\" class=\"s2 r\">해체 장비 위치</text><text x=\"75\" y=\"142\" text-anchor=\"middle\" class=\"s2\">골조</text><text x=\"225\" y=\"142\" text-anchor=\"middle\" class=\"s2\">마감</text></svg>",
       "pts": [
        "골조 완료 후 T/C → 리프트·영구 E/V",
        "최종 해체 장비 위치·하중·반출 경로 확보"
       ]
      }
     ]
    }
   ],
   "end": "초고층 양중계획은 수립 흐름도와 평면·단면 배치도가 함께 있어야 실행 가능하며, BIM 4D·IoT 운행 기록으로 실적 차이를 줄이고 장비 전환 시점마다 갱신"
  },
  {
   "no": 141,
   "topic": "건설로봇 활용",
   "ss": 6,
   "q": "스마트 건설현장에서 로봇의 공종별 활용방안에 대하여 설명하시오.",
   "tip": "공종별(토공·골조·마감·설비·점검) 활용 → 적용조건·안전 → 효과 검증. 공종마다 작업→기능→조건→효과 한 줄",
   "key": [
    "작업 ↔ 로봇 기능",
    "머신 가이던스·컨트롤",
    "BIM 좌표 먹매김",
    "반복 결속·자동 용접",
    "천장 상향 천공",
    "도장·뿜칠 경로 제어",
    "울타리 1.8m 이상",
    "감응형 방호장치",
    "Mock-up 효과 검증"
   ],
   "wwh": [
    "공종별 반복·정밀·위험 작업의 로봇 대체",
    "인력 부족·근골격 부담·품질 편차 감소",
    "작업 선정 → 기능 매칭 → 조건·방호 → 시험시공"
   ],
   "flow": [
    "작업 대상 선정",
    "로봇 기능 매칭",
    "적용조건·방호",
    "시험시공·측정",
    "확대·보완"
   ],
   "figT": "공종별 건설로봇 활용 배치",
   "svg": "<svg viewBox=\"0 0 480 280\"><rect x=\"14\" y=\"238\" width=\"456\" height=\"36\" class=\"soil\"/><path d=\"M20,256 L150,256\" class=\"rd dash\"/><text x=\"24\" y=\"270\" class=\"s2 r\">설계면</text><rect x=\"40\" y=\"214\" width=\"40\" height=\"22\" class=\"bx2\"/><path d=\"M80,220 L110,196 L128,234\" class=\"ln\"/><text x=\"14\" y=\"180\" class=\"s2\">① 토공: 설계면 제어</text><rect x=\"170\" y=\"230\" width=\"270\" height=\"8\" class=\"conc\"/><rect x=\"170\" y=\"170\" width=\"270\" height=\"6\" class=\"conc\"/><rect x=\"170\" y=\"110\" width=\"270\" height=\"6\" class=\"conc\"/><rect x=\"170\" y=\"116\" width=\"6\" height=\"114\" class=\"conc\"/><rect x=\"434\" y=\"116\" width=\"6\" height=\"114\" class=\"conc\"/><rect x=\"190\" y=\"206\" width=\"30\" height=\"24\" class=\"bx3\"/><line x1=\"205\" y1=\"206\" x2=\"205\" y2=\"177\" class=\"rd\"/><text x=\"232\" y=\"206\" class=\"s2\">③ 설비: 상향 천공</text><rect x=\"404\" y=\"146\" width=\"22\" height=\"24\" class=\"bx3\"/><path d=\"M415,146 L420,128 L433,128\" class=\"rd\"/><text x=\"190\" y=\"146\" class=\"s2\">③ 마감: 도장·뿜칠</text><rect x=\"196\" y=\"96\" width=\"28\" height=\"14\" class=\"bx3\"/><text x=\"232\" y=\"106\" class=\"s2\">② 골조: 반복 결속·용접</text><rect x=\"380\" y=\"34\" width=\"20\" height=\"8\" class=\"bx\"/><line x1=\"368\" y1=\"32\" x2=\"412\" y2=\"32\" class=\"ln\"/><line x1=\"390\" y1=\"42\" x2=\"438\" y2=\"106\" class=\"ld\"/><line x1=\"390\" y1=\"42\" x2=\"374\" y2=\"108\" class=\"ld\"/><text x=\"190\" y=\"40\" class=\"s2\">④ 점검·측량: 드론·스캔</text></svg>",
   "read": "①토공 설계면 제어 → ②골조 반복 결속·용접 → ③설비 천공·마감 도장 → ④드론·스캔 점검, 작업마다 로봇 기능 짝짓기",
   "code": "토마조효 / 작업→기능→조건→효과 / 울타리 1.8m / Mock-up 검증",
   "ov": [
    "① 건설로봇은 공종별 작업 대상에 위치인식·반복 동작·원격 조작 기능을 짝지어 적용",
    "② 적용 조건·방호조치 확인 후 시험시공으로 효과 검증, 실증 사례는 현장 조건에 맞춰 단계 확대"
   ],
   "tree": {
    "h": "공종별 분류",
    "cols": [
     {
      "h": "토공·측량",
      "k": [
       "머신 가이던스·컨트롤",
       "드론·3D 스캔 토량·기성",
       "BIM 좌표 먹매김"
      ]
     },
     {
      "h": "골조",
      "k": [
       "슬래브 교차부 반복 결속",
       "기둥 이음 자동 용접",
       "바닥 미장·3D 프린팅"
      ]
     },
     {
      "h": "마감·설비·점검",
      "k": [
       "천장 상향 천공",
       "도장·뿜칠 경로 제어",
       "순찰·3D 스캔 편차 확인"
      ]
     }
    ],
    "to": "작업 → 로봇 기능 → 적용 조건 → 효과를 한 줄로 짝지음"
   },
   "blocks": [
    {
     "h": "공종별 활용방안",
     "subs": [
      {
       "t": "토공·측량",
       "fig": "<svg viewBox=\"0 0 300 150\"><path d=\"M10,100 L170,100 L210,120 L290,120 L290,148 L10,148 Z\" class=\"soil\"/><path d=\"M150,100 L190,130 L290,130\" class=\"rd dash\"/><rect x=\"40\" y=\"72\" width=\"50\" height=\"26\" class=\"bx2\"/><rect x=\"46\" y=\"76\" width=\"16\" height=\"12\" class=\"bx\"/><path d=\"M90,80 L130,56 L168,98\" class=\"ln\"/><rect x=\"220\" y=\"24\" width=\"20\" height=\"8\" class=\"bx\"/><line x1=\"208\" y1=\"22\" x2=\"252\" y2=\"22\" class=\"ln\"/><line x1=\"230\" y1=\"32\" x2=\"196\" y2=\"112\" class=\"ld\"/><line x1=\"230\" y1=\"32\" x2=\"270\" y2=\"116\" class=\"ld\"/><text x=\"20\" y=\"56\" class=\"s2\">MG·MC 화면</text><text x=\"290\" y=\"14\" text-anchor=\"end\" class=\"s2\">드론·3D 스캔</text><text x=\"230\" y=\"144\" text-anchor=\"middle\" class=\"s2 r\">설계면</text></svg>",
       "pts": [
        "MG·MC: 설계면 기준 깊이·경사 제어",
        "위험 지반은 원격 조종",
        "드론·3D 스캔 → 토량·기성 산출"
       ]
      },
      {
       "t": "먹매김·골조",
       "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"40\" y1=\"20\" x2=\"40\" y2=\"104\" class=\"ln2\"/><line x1=\"80\" y1=\"20\" x2=\"80\" y2=\"104\" class=\"ln2\"/><line x1=\"120\" y1=\"20\" x2=\"120\" y2=\"104\" class=\"ln2\"/><line x1=\"160\" y1=\"20\" x2=\"160\" y2=\"104\" class=\"ln2\"/><line x1=\"200\" y1=\"20\" x2=\"200\" y2=\"104\" class=\"ln2\"/><line x1=\"240\" y1=\"20\" x2=\"240\" y2=\"104\" class=\"ln2\"/><line x1=\"30\" y1=\"30\" x2=\"250\" y2=\"30\" class=\"ln2\"/><line x1=\"30\" y1=\"60\" x2=\"250\" y2=\"60\" class=\"ln2\"/><line x1=\"30\" y1=\"90\" x2=\"250\" y2=\"90\" class=\"ln2\"/><circle cx=\"40\" cy=\"30\" r=\"3\" class=\"rf\"/><circle cx=\"80\" cy=\"30\" r=\"3\" class=\"rf\"/><circle cx=\"120\" cy=\"30\" r=\"3\" class=\"rf\"/><circle cx=\"160\" cy=\"30\" r=\"3\" class=\"rf\"/><rect x=\"150\" y=\"50\" width=\"20\" height=\"20\" class=\"bx3\"/><line x1=\"172\" y1=\"60\" x2=\"196\" y2=\"60\" class=\"ar\"/><text x=\"150\" y=\"126\" text-anchor=\"middle\" class=\"s2\">교차부 반복 결속</text><text x=\"150\" y=\"146\" text-anchor=\"middle\" class=\"s2 r\">허리 굽힘 작업 감소</text></svg>",
       "pts": [
        "BIM 좌표 자동 마킹 → 누적 오차 감소",
        "슬래브 교차부 반복 결속",
        "기둥 현장 이음 자동 용접 → 품질 균일"
       ]
      },
      {
       "t": "콘크리트",
       "pts": [
        "바닥 미장·연마 경로 제어",
        "3D 프린팅: 압출성·층간 부착 별도 시험"
       ]
      },
      {
       "t": "마감·설비·점검",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"20\" y=\"14\" width=\"260\" height=\"12\" class=\"conc\"/><line x1=\"20\" y1=\"128\" x2=\"280\" y2=\"128\" class=\"ln\"/><rect x=\"90\" y=\"100\" width=\"50\" height=\"28\" class=\"bx3\"/><line x1=\"115\" y1=\"100\" x2=\"115\" y2=\"34\" class=\"ln\"/><rect x=\"108\" y=\"26\" width=\"14\" height=\"8\" class=\"bx2\"/><circle cx=\"60\" cy=\"30\" r=\"3\" class=\"rf\"/><circle cx=\"180\" cy=\"30\" r=\"3\" class=\"rf\"/><circle cx=\"235\" cy=\"30\" r=\"3\" class=\"rf\"/><text x=\"130\" y=\"50\" class=\"s2 r\">상향 천공</text><text x=\"160\" y=\"72\" class=\"s2\">BIM 행거 좌표</text><text x=\"150\" y=\"146\" text-anchor=\"middle\" class=\"s2\">분진·근골격 부담 감소</text></svg>",
       "pts": [
        "천장 상향 천공 → BIM 행거 위치 연동",
        "도장·뿜칠 경로 제어 → 두께 균일",
        "자율 운반·순찰·3D 스캔 편차 확인"
       ]
      }
     ]
    },
    {
     "h": "적용조건 및 안전관리",
     "subs": [
      {
       "t": "작업·로봇 조건",
       "box": [
        {
         "h": "작업",
         "k": [
          "반복성·정밀도·작업량",
          "작업면 평탄·접근",
          "작업구역 분리·양중 계획"
         ]
        },
        {
         "h": "로봇",
         "k": [
          "BIM 좌표·기준점 정확도",
          "통신·센서 오류 시 비상정지",
          "수동 복귀 절차"
         ]
        }
       ],
       "to": "소량·조건 변동 작업은 세팅 부담 증가"
      },
      {
       "t": "사람 방호",
       "fig": "<svg viewBox=\"0 0 300 150\"><path d=\"M190,60 V30 H40 V120 H190 V90\" class=\"ln\"/><line x1=\"190\" y1=\"60\" x2=\"190\" y2=\"90\" class=\"rd\"/><rect x=\"90\" y=\"60\" width=\"40\" height=\"30\" class=\"bx3\"/><circle cx=\"250\" cy=\"70\" r=\"7\" class=\"bx\"/><line x1=\"250\" y1=\"77\" x2=\"250\" y2=\"100\" class=\"ln\"/><text x=\"110\" y=\"80\" text-anchor=\"middle\" class=\"s2\">로봇</text><text x=\"40\" y=\"22\" class=\"s2\">울타리 1.8m 이상</text><text x=\"196\" y=\"52\" class=\"s2 r\">감응형</text><text x=\"250\" y=\"118\" text-anchor=\"middle\" class=\"s2\">작업자</text><text x=\"150\" y=\"142\" text-anchor=\"middle\" class=\"s2\">교시·수리 시 정지·스위치 잠금</text></svg>",
       "pts": [
        "운전 중 울타리 1.8m 이상",
        "설치 불가 구간은 감응형 방호장치",
        "교시 지침·수리 시 기동스위치 잠금"
       ]
      }
     ]
    },
    {
     "h": "도입효과 검증 및 정착",
     "subs": [
      {
       "t": "시험시공 검증",
       "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"10\" y=\"16\" width=\"70\" height=\"28\" class=\"bx\"/><rect x=\"115\" y=\"16\" width=\"80\" height=\"28\" class=\"bx2\"/><rect x=\"220\" y=\"16\" width=\"70\" height=\"28\" class=\"bx\"/><rect x=\"220\" y=\"80\" width=\"70\" height=\"28\" class=\"bx\"/><rect x=\"115\" y=\"80\" width=\"80\" height=\"28\" class=\"bx3\"/><text x=\"45\" y=\"35\" text-anchor=\"middle\" class=\"s2\">선정</text><text x=\"155\" y=\"35\" text-anchor=\"middle\" class=\"s2 b\">시험시공</text><text x=\"255\" y=\"35\" text-anchor=\"middle\" class=\"s2\">측정</text><text x=\"255\" y=\"99\" text-anchor=\"middle\" class=\"s2\">판단</text><text x=\"155\" y=\"99\" text-anchor=\"middle\" class=\"s2\">확대·보완</text><line x1=\"80\" y1=\"30\" x2=\"113\" y2=\"30\" class=\"ar\"/><line x1=\"195\" y1=\"30\" x2=\"218\" y2=\"30\" class=\"ar\"/><line x1=\"255\" y1=\"44\" x2=\"255\" y2=\"78\" class=\"ar\"/><line x1=\"220\" y1=\"94\" x2=\"197\" y2=\"94\" class=\"ar\"/><text x=\"12\" y=\"99\" class=\"s2\">조건 확인</text><text x=\"150\" y=\"136\" text-anchor=\"middle\" class=\"s2 r\">지표: 시간·인원·오차·재작업</text></svg>",
       "pts": [
        "도입 ≠ 공기·인원 감소 → Mock-up 측정",
        "지표: 시간·인원·오차·재작업·아차사고"
       ]
      },
      {
       "t": "실증 사례 적용",
       "pts": [
        "평면 반복성·층고·공정 조건 확인 후 적용",
        "시연 사례를 보편 공법으로 단정 금지"
       ]
      },
      {
       "t": "정착 방안",
       "box": [
        {
         "h": "제도",
         "k": [
          "표준시방·품셈·대가 반영",
          "임대·공유로 초기비용 분산"
         ]
        },
        {
         "h": "데이터·인력",
         "k": [
          "BIM·디지털트윈 연계",
          "운용 인력 양성"
         ]
        }
       ],
       "to": "작업 지시·결과 기록 체계로 현장 확산"
      }
     ]
    }
   ],
   "end": "건설로봇 계획은 장비 목록이 아니라 대체할 작업 선정에서 출발하며, 적용조건·방호조치·시험시공 지표와 BIM 연계·품셈 제도가 갖춰져야 현장 확산"
  }
 ]
};
