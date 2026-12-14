/* ==========================================================================
   ROCKFISH WEATHERWEAR — AI QUANTUM JUMP FULL-STACK APPLICATION
   Dual-Protocol Ready (HTTPS Live + Local file:// Native WASM Support)
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. CATALOG, WEATHER MODES & MULTILINGUAL DATA
     ------------------------------------------------------------------------ */
  const WEATHER_MODES = {
    rain: {
      labelKr: '서울 성수 · 우천 21°C (14mm/h)',
      chapter: '2027 WEATHER ARCHIVE · SEOUL SEONGSU · RAIN 14MM/H',
      headEn: 'Born in Cornwall,\nWorn in Every Weather.',
      headKr: '콘월의 빗소리에서 시작되어, 성수의 계절이 되다.',
      poetic: '천연고무 위로 튀어 오르는 아침 빗방울부터 창가 너머 번지는 안개까지. 비가 내릴수록 선명해지는 브리티시 웨더웨어를 경험하세요.',
      crm: '<strong>[실시간 성수 강수 감지 혜택]</strong> 오리지널 브리티시 레인부츠 구매 시 리브드 웨더 니트삭스 번들 15% 즉시 할인 · 명동/홍대 투숙 호텔 당일 직배송 지원',
      gzTitle: '우천 예보 실시간 골든존 — 방수 부츠 & 웨더 기어 최우선 배치',
      temp: 21, rain: 14, snow: 0, rh: 90, wind: 4.8,
      heroVideo: 'assets/media/v2/rockfish_master_2027.mp4',
      heroPoster: 'assets/media/v2/kf_01_macro_splash.jpg'
    },
    snow: {
      labelKr: '서울 성수 · 첫눈·한파 -3°C (적설 6cm)',
      chapter: 'CHAPTER WINTER · TANGLED IN SNOW · SEOUL -3°C',
      headEn: 'Tangled in Wool,\nWarmth in First Snow.',
      headKr: '첫눈이 내리는 오후, 발끝에 머무는 영국의 겨울 온기.',
      poetic: '창밖으로 흰 눈이 쌓이는 순간, 고밀도 시어링 퍼 부츠와 브러시드 모헤어 니트, 몽고메리 더플코트로 완성하는 포근한 겨울 컬렉션.',
      crm: '<strong>[영하권 한파 · 대설 특보 큐레이션]</strong> 클라우디 시어링 퍼 부츠 & 모헤어 니트 글러브 방한 번들 15% 혜택이 자동 활성화되었습니다.',
      gzTitle: '영하권 한파 실시간 골든존 — 시어링 퍼 부츠 & 더플코트 최우선 배치',
      temp: -3, rain: 0, snow: 6, rh: 64, wind: 6.2,
      heroVideo: 'assets/media/v2/v2_shot4_winter.mp4',
      heroPoster: 'assets/media/v2/kf_04_winter_cozy.jpg'
    },
    clear: {
      labelKr: '서울 성수 · 맑은 오후 18°C (강수 0mm)',
      chapter: 'SPRING SUNLIGHT · SEONGSU & LONDON · CLEAR 18°C',
      headEn: 'Soft Velvet Steps\nin Golden Daylight.',
      headKr: '햇살이 머무는 골목, 사계절 클래식이 된 벨라 메리제인.',
      poetic: '가벼운 발걸음마다 은은하게 빛나는 다이아몬드 퀼팅 벨벳과 새틴 리본. 비가 오지 않는 날에도 가장 사랑받는 브리티시 데일리 슈즈.',
      crm: '<strong>[청명한 야외 나들이 날씨 감지]</strong> 벨라 퀼티드 메리제인 구매 시 시어 리브드 니삭스 봄 큐레이션 세트가 즉시 매칭됩니다.',
      gzTitle: '맑은 봄·가을 실시간 골든존 — 벨라 메리제인 & 스니커즈 최우선 배치',
      temp: 18, rain: 0, snow: 0, rh: 48, wind: 2.5,
      heroVideo: 'assets/media/v2/v2_shot3_maryjane.mp4',
      heroPoster: 'assets/media/v2/kf_03_maryjane_step.jpg'
    },
    mist: {
      labelKr: '영국 콘월 · 안개비 14°C (강수 3mm)',
      chapter: 'CORNWALL HARBOR MIST · 14°C DRIZZLE',
      headEn: 'Through Sea Mist\nand Cobblestone Alleys.',
      headKr: '안개비 내리는 간절기, 기능과 실루엣의 완벽한 균형.',
      poetic: '변덕스러운 해안 안개비와 도심의 젖은 콘크리트 위에서도 쾌적함을 유지하는 락피쉬 노드(Node) 테크니컬 쉘 & 발레 스니커즈.',
      crm: '<strong>[간절기 안개비 · 일교차 감지]</strong> 블리스 투웨이 스니커즈 & 발수 프로텍터 케어 키트 전용 혜택이 적용 중입니다.',
      gzTitle: '안개비·간절기 실시간 골든존 — 방수 스니커즈 & 메리제인 하이브리드 배치',
      temp: 14, rain: 3, snow: 0, rh: 82, wind: 5.4,
      heroVideo: 'assets/media/v2/v2_shot5_node.mp4',
      heroPoster: 'assets/media/v2/kf_05_node_urban.jpg'
    }
  };

  const STORE_CATALOG = [
    {
      id: 'rainboot',
      catKey: 'rain',
      skuCategory: 0,
      line: 'Rockfish Weatherwear · Core Heritage',
      name: '오리지널 브리티시 레인부츠 (Cornwall Butter)',
      price: 87000,
      bundle: '+ 리브드 웨더 니트삭스 15% 번들',
      img: 'assets/media/v2/kf_01_macro_splash.jpg',
      studioImg: 'assets/media/prod_rainboot.jpg',
      altImg: 'assets/media/v2/ed_diptych_heritage.jpg',
      weatherTag: '강우 최적',
      stockRatio: 0.94,
      marginRatio: 0.69,
      returnRatio: 0.06,
      story: '28개 수작업 공정을 거친 천연고무 배합으로 장시간 도보에도 발목 피로가 적으며, 무광과 유광 사이의 깊이감 있는 브리티시 코팅과 황동 사이드 버클이 돋보이는 시그니처 레인부츠입니다.'
    },
    {
      id: 'maryjane',
      catKey: 'maryjane',
      skuCategory: 1,
      line: 'Rockfish Weatherwear · Signature Flat',
      name: '벨라 다이아몬드 퀼티드 벨벳 메리제인',
      price: 84000,
      bundle: '+ 시어 크림 리브드 니삭스 번들',
      img: 'assets/media/v2/kf_03_maryjane_step.jpg',
      studioImg: 'assets/media/prod_maryjane.jpg',
      altImg: 'assets/media/v2/ed_diptych_heritage.jpg',
      weatherTag: '사계절 스테디',
      stockRatio: 0.89,
      marginRatio: 0.72,
      returnRatio: 0.08,
      story: '은은한 광택의 딥 버건디 퀼티드 벨벳 어퍼와 발등을 부드럽게 감싸는 새틴 리본 스트랩을 결합했습니다. 고밀도 라텍스 인솔로 플랫슈즈 특유의 지면 충격을 대폭 완화했습니다.'
    },
    {
      id: 'furmule',
      catKey: 'winter',
      skuCategory: 3,
      line: 'Rockfish Weatherwear · Chapter Winter',
      name: '클라우디 컬리 시어링 플랫폼 부츠',
      price: 118000,
      bundle: '+ 브러시드 모헤어 니트 워머 세트',
      img: 'assets/media/v2/kf_04_winter_cozy.jpg',
      studioImg: 'assets/media/prod_winter_mule.jpg',
      altImg: 'assets/media/v2/kf_02_muse_portrait.jpg',
      weatherTag: '한파·설경 특화',
      stockRatio: 0.87,
      marginRatio: 0.68,
      returnRatio: 0.09,
      story: '발끝까지 감싸는 풍성한 컬리 시어링 퍼 안감과 미끄럼 방지 러그 플랫폼 아웃솔을 적용해 영하권 눈길에서도 보온성과 비율 보정 효과를 동시에 제공합니다.'
    },
    {
      id: 'sneaker',
      catKey: 'node',
      skuCategory: 2,
      line: 'Rockfish Node · Urban Gorpcore',
      name: '블리스 투웨이 레이스업 발레 스니커즈',
      price: 115000,
      bundle: '+ 오간자 리본 & 코드 듀얼 슈레이스 포함',
      img: 'assets/media/v2/kf_05_node_urban.jpg',
      studioImg: 'assets/media/prod_bliss_sneaker.jpg',
      altImg: 'assets/media/keyframe_seongsu_maryjane.jpg',
      weatherTag: '간절기·어반 방수',
      stockRatio: 0.84,
      marginRatio: 0.67,
      returnRatio: 0.07,
      story: '생활 발수 나일론 메쉬와 메탈릭 오버레이, 발레코어 감성의 투웨이 레이스업 디테일을 결합한 Rockfish Node 핵심 히어로 스니커즈입니다.'
    },
    {
      id: 'duffle',
      catKey: 'node',
      skuCategory: 4,
      line: 'Montgomery Original · UK 1896',
      name: '몽고메리 영국 정통 혼토글 울 더플코트',
      price: 328000,
      bundle: '+ 브리티시 타탄 울 머플러 매칭',
      img: 'assets/media/prod_montgomery_coat.jpg',
      studioImg: 'assets/media/prod_montgomery_coat.jpg',
      altImg: 'assets/media/v2/kf_02_muse_portrait.jpg',
      weatherTag: '프리미엄 방한 아우터',
      stockRatio: 0.81,
      marginRatio: 0.65,
      returnRatio: 0.06,
      story: '1896년 영국 해군 납품에서 출발한 몽고메리(Montgomery) 오리지널 라인으로, 이탈리아산 고중량 메리노 울 혼방과 천연 혼토글 여밈으로 완성한 평생 소장용 아우터입니다.'
    },
    {
      id: 'knitbonnet',
      catKey: 'winter',
      skuCategory: 3,
      line: 'Rockfish Weatherwear · Winter Knit',
      name: '브러시드 모헤어 보닛 햇 & 타탄 머플러',
      price: 68000,
      bundle: '+ 성수 플래그십 기프트 패키징 무상 제공',
      img: 'assets/media/v2/kf_02_muse_portrait.jpg',
      studioImg: 'assets/media/prod_weather_acc.jpg',
      altImg: 'assets/media/v2/kf_04_winter_cozy.jpg',
      weatherTag: '겨울 기프트 베스트',
      stockRatio: 0.92,
      marginRatio: 0.74,
      returnRatio: 0.03,
      story: '피부에 닿아도 까슬거림 없는 헤어리한 브러시드 모헤어 원사로 직조한 니트 보닛과 콘월 체크 머플러 세트입니다. 사이즈 구애가 없어 외국인 관광객 선물 구매율 1위 품목입니다.'
    },
    {
      id: 'umbrella',
      catKey: 'rain',
      skuCategory: 5,
      line: 'Rockfish Weatherwear · Weather Goods',
      name: '콘월 솔리드 우드핸들 클래식 장우산',
      price: 58000,
      bundle: '+ 레인부츠 동시 구매 시 20% 추가 할인',
      img: 'assets/media/prod_weather_acc.jpg',
      studioImg: 'assets/media/prod_weather_acc.jpg',
      altImg: 'assets/media/v2/ed_diptych_heritage.jpg',
      weatherTag: '우천 객단가 부스터',
      stockRatio: 0.96,
      marginRatio: 0.75,
      returnRatio: 0.02,
      story: '고밀도 발수 원단과 천연 원목 손잡이, 황동 각인 링을 적용한 브리티시 클래식 우산입니다. 레인부츠 단품 구매 고객의 장바구니 객단가(AOV)를 높이는 핵심 크로스셀 아이템입니다.'
    },
    {
      id: 'oliveboot',
      catKey: 'rain',
      skuCategory: 0,
      line: 'Rockfish Weatherwear · Archive Edition',
      name: '오리지널 브리티시 레인부츠 (Sage Olive)',
      price: 89000,
      bundle: '+ 전용 러버 케어 광택 클리너 증정',
      img: 'assets/media/v2/ed_diptych_heritage.jpg',
      studioImg: 'assets/media/prod_rainboot.jpg',
      altImg: 'assets/media/keyframe_cornwall_rain.jpg',
      weatherTag: '우천·아웃도어 겸용',
      stockRatio: 0.91,
      marginRatio: 0.70,
      returnRatio: 0.05,
      story: '콘월 해안의 이끼와 세이지 허브에서 영감을 받은 로우 채도 올리브 컬러웨이로, 트렌치코트 및 데님 팬츠 모두에 세련되게 어우러집니다.'
    }
  ];

  const LOOKBOOK_EXPANDER_DATA = {
    rainboot: {
      srcImg: 'assets/media/prod_rainboot.jpg',
      meta: '<strong>원본 입력:</strong> 오리지널 브리티시 레인부츠 기본 스튜디오 컷 1장<br/><strong>보존 요소:</strong> 버터/올리브 컬러톤, 폭싱 단차, 측면 황동 버클 비례 100% 고정',
      scenes: [
        { img: 'assets/media/v2/kf_01_macro_splash.jpg', loc: 'CORNWALL COBBLESTONE · 100MM MACRO', desc: '빗물 스플래시 물리 디테일 & 니트삭스 스타일링 컷' },
        { img: 'assets/media/keyframe_cornwall_rain.jpg', loc: 'CORNWALL HARBOR CLIFF · WIDE', desc: '영국 항구 석조 부두 풀샷 캠페인 룩북' },
        { img: 'assets/media/v2/ed_diptych_heritage.jpg', loc: 'ENGLISH OAK TABLE · STILL LIFE', desc: '중형 필름 질감의 브리티시 헤리티지 오브제 화보' },
        { img: 'assets/media/flagship_seongsu_concept.jpg', loc: 'SEONGSU YEONMUJANG-GIL · OMNICHANNEL', desc: '성수 붉은 벽돌 플래그십 우천 익스테리어 비주얼' }
      ]
    },
    maryjane: {
      srcImg: 'assets/media/prod_maryjane.jpg',
      meta: '<strong>원본 입력:</strong> 벨라 다이아몬드 퀼티드 메리제인 누끼 1장<br/><strong>보존 요소:</strong> 버건디 벨벳 다이아몬드 퀼팅 스티치, 새틴 리본 스트랩 형태 완벽 유지',
      scenes: [
        { img: 'assets/media/v2/kf_03_maryjane_step.jpg', loc: 'LONDON RED-BRICK TOWNHOUSE · 50MM', desc: '비 개인 라임스톤 보도 위 랜턴 반사광 워킹 화보' },
        { img: 'assets/media/keyframe_seongsu_maryjane.jpg', loc: 'SEONGSU ALLEYWAY · FULL LOOK', desc: '왁스 재킷·타탄 스커트 매칭 성수 스트릿 룩북' },
        { img: 'assets/media/v2/ed_diptych_heritage.jpg', loc: 'CORNWALL ARCHIVE FLAT-LAY', desc: '모헤어 글러브·티포트와 결합한 매거진 에디토리얼' },
        { img: 'assets/media/v2/kf_02_muse_portrait.jpg', loc: 'COTTAGE TEA HOUSE MOOD', desc: '브랜드 감도를 높이는 35mm 인물 무드 페어링' }
      ]
    },
    winter: {
      srcImg: 'assets/media/prod_winter_mule.jpg',
      meta: '<strong>원본 입력:</strong> 클라우디 컬리 시어링 윈터 부츠 스튜디오 컷 1장<br/><strong>보존 요소:</strong> 컬리 퍼 볼륨감, 스웨이드 리본 타이, 플랫폼 아웃솔 두께 고정',
      scenes: [
        { img: 'assets/media/v2/kf_04_winter_cozy.jpg', loc: 'SNOWY BRITISH CONSERVATORY · 35MM', desc: '눈 내리는 선룸 소파 · 크로셰 블랭킷 · 화이트 캣 캠페인' },
        { img: 'assets/media/v2/kf_02_muse_portrait.jpg', loc: 'WINTER WINDOW PORTRAIT · 85MM', desc: '브러시드 모헤어 보닛 & 따뜻한 홍차 김 연출 컷' },
        { img: 'assets/media/prod_montgomery_coat.jpg', loc: 'MONTGOMERY WINTER PAIRING', desc: '영국 정통 혼토글 더플코트와의 하이엔드 방한 코디' },
        { img: 'assets/media/v2/ed_diptych_heritage.jpg', loc: 'HERITAGE WOOL & LEATHER ARCHIVE', desc: '겨울 선물 시즌 겨냥 감성 스틸라이프' }
      ]
    },
    node: {
      srcImg: 'assets/media/prod_bliss_sneaker.jpg',
      meta: '<strong>원본 입력:</strong> 블리스 투웨이 레이스업 스니커즈 스튜디오 컷 1장<br/><strong>보존 요소:</strong> 실버/아이보리 어퍼 패널링, 듀얼 레이스업 구조 완벽 보존',
      scenes: [
        { img: 'assets/media/v2/kf_05_node_urban.jpg', loc: 'SEONGSU CONCRETE COURTYARD · TWILIGHT', desc: '젖은 노출콘크리트 바닥 반사와 테크니컬 쉘 매칭 화보' },
        { img: 'assets/media/flagship_seongsu_concept.jpg', loc: 'SEONGSU FLAGSHIP NIGHT', desc: '도심 야간 우천 무드 공간 캠페인 비주얼' },
        { img: 'assets/media/v2/kf_03_maryjane_step.jpg', loc: 'URBAN RAIN TRANSITION', desc: '간절기 도심 출퇴근·여행 데일리 착화 레퍼런스' },
        { img: 'assets/media/keyframe_seongsu_maryjane.jpg', loc: 'STREET EDITORIAL LOOK', desc: '2030 여성 코어 타겟 스트릿 스냅 스타일' }
      ]
    }
  };

  const MD_SCENARIOS = {
    monsoon: {
      title: '향후 14일 기상 시나리오: 서울·수도권·도쿄 장마 전선 북상 (강수확률 85%, 누적 120mm 예보)',
      rows: [
        { sku: '오리지널 레인부츠 · Butter / UK 4.5 (240)', stock: '112족', demand: '340족', dday: 'D-4 결품 위험', action: '한남점 여유분 35족 성수 이동 + 공장 긴급 리오더 250족', urgent: true },
        { sku: '오리지널 레인부츠 · Sage Olive / UK 4.0 (235)', stock: '94족', demand: '265족', dday: 'D-5 결품 위험', action: '온라인 물류 40족 성수 배정 + 리오더 200족 발주', urgent: true },
        { sku: '콘월 우드핸들 클래식 장우산 · Classic Check', stock: '310개', demand: '480개', dday: 'D-8 주의', action: '레인부츠 15% 번들 자동 묶음 + 추가 250개 입고 예약', urgent: false },
        { sku: '벨라 퀼티드 메리제인 · Burgundy / 전 사이즈', stock: '420족', demand: '190족', dday: '재고 안정 (D-31)', action: '우천 주간 유료광고 비중 -30% 축소 → 비 그친 뒤 자동 증액', urgent: false }
      ]
    },
    coldwave: {
      title: '향후 14일 기상 시나리오: 12월 북극발 한파 & 첫눈 대설 특보 (최저 -8°C, 적설 7cm 예보)',
      rows: [
        { sku: '클라우디 컬리 시어링 부츠 · Taupe / UK 4.5 (240)', stock: '86족', demand: '390족', dday: 'D-3 긴급 결품', action: '전 매장 안전재고 성수·명동 집중 배치 + 항공 리오더 320족', urgent: true },
        { sku: '브러시드 모헤어 보닛 햇 & 타탄 머플러 세트', stock: '145세트', demand: '410세트', dday: 'D-5 결품 위험', action: '국내 니트 협력사 2주 단납기 300세트 즉시 발주', urgent: true },
        { sku: '몽고메리 오리지널 혼토글 더플코트 · Navy', stock: '62벌', demand: '115벌', dday: 'D-7 주의', action: '고단가 VIP CRM 프라이빗 쿠폰 발송 및 UK 본사 물량 확보', urgent: false },
        { sku: '오리지널 레인부츠 · Butter (춘하 코어)', stock: '510족', demand: '65족', dday: '재고 여유', action: '검색 방어 키워드만 유지, 겨울 퍼 부츠로 예산 자동 전환', urgent: false }
      ]
    },
    spring: {
      title: '향후 14일 기상 시나리오: 서울숲·연무장길 봄 개화기 청명 (낮 최고 19°C, 강수 0mm)',
      rows: [
        { sku: '벨라 다이아몬드 퀼티드 메리제인 · Burgundy / UK 4.0', stock: '108족', demand: '360족', dday: 'D-4 결품 위험', action: '시어 니삭스 번들 골든존 1위 고정 + 280족 추가 생산 투입', urgent: true },
        { sku: '블리스 투웨이 발레 스니커즈 · Silver Ivory / UK 4.5', stock: '92족', demand: '275족', dday: 'D-5 결품 위험', action: '샤오홍슈·인스타 릴스 예산 +45% 증액 & 220족 리오더', urgent: true },
        { sku: '클라우디 시어링 윈터 부츠 (시즌오프 잔여)', stock: '130족', demand: '25족', dday: '이월 전환 대상', action: '정상몰 하단 이동 및 프라이빗 아울렛 기획전으로 재고 현금화', urgent: false }
      ]
    }
  };

  const CARE_I18N = {
    kr: {
      greeting: '안녕하세요, 락피쉬웨더웨어 AI 웨더 컨시어지입니다. 발 실측 기반 UK 정사이즈 추천, 성수·한남 플래그십 실시간 재고 확인, 투숙 호텔 당일 직배송을 즉시 도와드립니다.',
      prompts: ['235 발볼 넓음 레인부츠 사이즈', '성수 플래그십 버터 재고 있어?', '비 오는 날 코디 번들 할인'],
      replies: [
        '실측 235mm + 발볼 넓음 기준, 신축성이 없는 천연고무 레인부츠는 [UK 4.5 (KR 240)] 적합도가 98%로 가장 높습니다. 리브드 니트삭스와 함께 신으셔도 발등 압박 없이 쾌적합니다.',
        '성수 플래그십(연무장길 40) 실시간 조회 결과: 오리지널 레인부츠 버터 [UK 4.0: 4족 / UK 4.5: 품절 임박(1족)]. 매장 방문 전 QR 웨더패스로 홀드하시거나 숙소 당일 직배송으로 결제 가능합니다.',
        '현재 강수 감지 혜택으로 [오리지널 레인부츠 + 리브드 웨더 니트삭스] 함께 구매 시 15% 온사이트 즉시 할인이 장바구니에서 자동 적용됩니다.'
      ]
    },
    en: {
      greeting: 'Welcome to Rockfish Weatherwear AI Concierge. Ask about UK sizing, live Seongsu/Hannam flagship stock, or Same-Day Seoul Hotel Delivery with instant Tax-Free.',
      prompts: ['240mm wide foot Mary Jane size?', 'Seongsu store stock & Hotel Delivery?', 'Rainy Day Bundle Offer'],
      replies: [
        'For 240mm with a wider forefoot, our physical tolerance engine recommends [UK 5.0 (KR 245)] in the Bella Quilted Mary Jane (97% fit match) for zero toe pinch.',
        'Seongsu Flagship (Yeonmujang-gil 40): Butter Rainboots UK 4.5 in stock. If your size sells out in-store, scan our Smart QR for Free Same-Day Delivery to your Myeongdong or Hongdae hotel with instant Tax-Free!',
        'Rain Privilege Active: Pair the Original British Rainboots with our Ribbed Weather Socks for an automatic 15% bundle discount.'
      ]
    },
    jp: {
      greeting: 'こんにちは、Rockfish Weatherwear AIコンシェルジュです。UKサイズ診断、聖水(ソンス)・漢南フラッグシップの在庫確認、明洞・弘大ホテル当日配送をご案内します。',
      prompts: ['230mm 甲高 メリージェーンのサイズ', '聖水ストアの待ち時間・ホテル配送は？', '雨の日限定セット特典'],
      replies: [
        '実寸230mm・甲高のお客様には、ベラ キルティング メリージェーン【UK 4.0 (235mm)】が適合度97%で最適です。シアーソックスを合わせても快適にご着用いただけます。',
        '聖水フラッグシップはQRスマート待機に対応しています。店頭でサイズ欠品の場合も、その場で明洞・弘大エリアのご宿泊ホテルへ当日無料配送＆即時免税(Tax-Free)が可能です。',
        '本日の降水予報に合わせ、オリジナルレインブーツ＋ウェザーソックスの15%OFF特典が自動適用されています。'
      ]
    },
    cn: {
      greeting: '您好，欢迎使用 Rockfish Weatherwear 智能天气管家。为您提供 UK 尺码精准测算、圣水洞/汉南洞旗舰店实时库存，以及首尔酒店当日直送与即时退税服务。',
      prompts: ['37码宽脚 玛丽珍鞋选什么UK码？', '圣水店排队久吗？缺货能送酒店吗？', '小红书热门雨天穿搭套装'],
      replies: [
        '脚长235mm（37码）偏宽脚型，物理公差引擎推荐 Bella 菱格丝绒玛丽珍鞋选择【UK 4.5 (240)】，匹配度达 98%，搭配堆堆袜舒适不磨脚。',
        '圣水洞旗舰店已开启 Weather Pass 扫码免排队！可在二楼英式茶屋休息；如遇断码，现场扫码即可享即时退税并当日免费直送至明洞/弘大下榻酒店。',
        '已为您激活实时天气礼遇：经典英伦雨靴 + 中筒针织袜组合立享 85 折专属优惠。'
      ]
    }
  };

  /* ------------------------------------------------------------------------
     2. APPLICATION STATE & NATIVE WASM INITIALIZATION
     ------------------------------------------------------------------------ */
  const state = {
    activePart: 'store',
    weatherMode: 'rain',
    storeCategory: 'all',
    oosGuardActive: false,
    xrayActive: false,
    adStorePatched: false,
    bagCount: 0,
    fitWidth: 1,
    fitSock: 1,
    careLang: 'kr',
    embeddedCareLang: 'kr',
    audioEnabled: false,
    crowdMode: 0
  };

  let rustExports = null;
  let cppExports = null;
  let cppMemory = null;
  let ambientAudioCtx = null;
  let ambientNodes = [];

  function base64ToBytes(b64) {
    const bin = atob(b64);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr;
  }

  async function bootWasmEngines() {
    try {
      if (window.__ROCKFISH_WASM_BUNDLE__) {
        const rBytes = base64ToBytes(window.__ROCKFISH_WASM_BUNDLE__.rust);
        const cBytes = base64ToBytes(window.__ROCKFISH_WASM_BUNDLE__.cpp);
        const [rInst, cInst] = await Promise.all([
          WebAssembly.instantiate(rBytes, {}),
          WebAssembly.instantiate(cBytes, {})
        ]);
        rustExports = rInst.instance.exports;
        cppExports = cInst.instance.exports;
        cppMemory = cppExports.memory;
      } else {
        const [rRes, cRes] = await Promise.all([
          fetch('assets/wasm/rockfish_weather_engine.wasm').then(r => r.arrayBuffer()),
          fetch('assets/wasm/rockfish_spatial_sim.wasm').then(r => r.arrayBuffer())
        ]);
        rustExports = (await WebAssembly.instantiate(rRes, {})).instance.exports;
        const cInst = (await WebAssembly.instantiate(cRes, {})).instance;
        cppExports = cInst.exports;
        cppMemory = cppExports.memory;
      }
      if (cppExports && cppExports.sim_init) {
        cppExports.sim_init(0);
      }
    } catch (err) {
      console.warn('WASM fallback active:', err);
    }

    renderStoreProducts();
    updateFitPrediction();
    selectLookbookSku('rainboot');
    renderMdForecast('monsoon');
    setCareLang('kr');
    setEmbeddedCareLang('kr');
    updatePnlSimulation();
    initHeroWeatherParticles();
    startCrowdSimulator();
    init3DStudio();
  }

  /* ------------------------------------------------------------------------
     3. TOP 3-PART NAVIGATION & SUB-TABS
     ------------------------------------------------------------------------ */
  window.switchShowcasePart = function (part) {
    state.activePart = part;
    ['store', 'studio', 'ops'].forEach(p => {
      const view = document.getElementById('view-' + p);
      const btn = document.getElementById('tabBtn-' + p);
      if (view) view.classList.toggle('active', p === part);
      if (btn) btn.classList.toggle('active', p === part);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (part === 'studio') {
      setTimeout(() => window.dispatchEvent(new Event('resize')), 80);
      const vid = document.getElementById('studioTheaterVideo');
      if (vid) vid.play().catch(() => {});
    }
  };

  window.switchOpsTab = function (tabKey) {
    document.querySelectorAll('.ops-tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.opstab === tabKey);
    });
    ['audit', 'md', 'care', 'crowd', 'pnl'].forEach(k => {
      const pane = document.getElementById('ops-pane-' + k);
      if (pane) pane.classList.toggle('active', k === tabKey);
    });
  };

  /* ------------------------------------------------------------------------
     4. PART 01 — AI OFFICIAL STORE (WEATHER CURATION, X-RAY, PDP, AUDIO)
     ------------------------------------------------------------------------ */
  window.setStoreWeatherMode = function (modeKey) {
    const m = WEATHER_MODES[modeKey] || WEATHER_MODES.rain;
    state.weatherMode = modeKey;

    document.querySelectorAll('.w-mode-chip').forEach(c => {
      c.classList.toggle('active', c.dataset.wmode === modeKey);
    });

    document.getElementById('heroChapterTag').textContent = m.chapter;
    document.getElementById('heroHeadlineEn').innerHTML = m.headEn.replace('\n', '<br />');
    document.getElementById('heroHeadlineKr').textContent = m.headKr;
    document.getElementById('heroPoeticDesc').textContent = m.poetic;
    document.getElementById('storeCrmRibbonText').innerHTML = m.crm;
    document.getElementById('gzEyebrow').textContent = m.chapter;
    document.getElementById('gzMainTitle').textContent = m.gzTitle;

    const v = document.getElementById('storeHeroVideo');
    if (v && v.getAttribute('src') !== m.heroVideo) {
      v.poster = m.heroPoster;
      v.src = m.heroVideo;
      v.muted = !state.audioEnabled;
      v.play().catch(() => {});
    }

    renderStoreProducts();
  };

  window.changeHeroReel = function (src, poster, btnEl) {
    const v = document.getElementById('storeHeroVideo');
    if (v) {
      v.poster = poster;
      v.src = src;
      v.muted = !state.audioEnabled;
      v.play().catch(() => {});
    }
    if (btnEl) {
      btnEl.parentElement.querySelectorAll('.reel-tab').forEach(b => b.classList.remove('active'));
      btnEl.classList.add('active');
    }
  };

  window.filterStoreCategory = function (cat, btnEl) {
    state.storeCategory = cat;
    if (btnEl && btnEl.parentElement) {
      btnEl.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btnEl.classList.add('active');
    }
    renderStoreProducts();
    const gz = document.getElementById('storeGoldenZone');
    if (gz && btnEl && btnEl.closest('.store-gnb')) {
      gz.scrollIntoView({ behavior: 'smooth' });
    }
  };

  window.toggleStoreOosTest = function () {
    state.oosGuardActive = !state.oosGuardActive;
    const btn = document.getElementById('btnOosGuardTest');
    btn.classList.toggle('active', state.oosGuardActive);
    btn.textContent = state.oosGuardActive
      ? '품절 자동 강등 작동 중: 벨라 메리제인 재고 10% (최하단 이동)'
      : '품절 자동 강등 테스트: OFF';
    renderStoreProducts();
  };

  window.toggleStoreXray = function () {
    state.xrayActive = !state.xrayActive;
    const btn = document.getElementById('btnStoreXray');
    const grid = document.getElementById('storeProductGrid');
    btn.classList.toggle('active', state.xrayActive);
    grid.classList.toggle('show-xray', state.xrayActive);
  };

  function computeSkuScore(item) {
    const wm = WEATHER_MODES[state.weatherMode];
    const effStock = (item.id === 'maryjane' && state.oosGuardActive) ? 0.10 : item.stockRatio;
    let score = 65.0;
    if (rustExports && rustExports.compute_merchandising_score) {
      score = rustExports.compute_merchandising_score(
        item.skuCategory,
        wm.temp,
        wm.rain,
        wm.snow,
        wm.rh,
        wm.wind,
        effStock,
        item.marginRatio,
        item.returnRatio
      );
    }
    if (state.adStorePatched && item.catKey === 'rain' && wm.rain >= 5) {
      score = Math.min(99.8, score + 4.2);
    }
    return { effStock, score };
  }

  function renderStoreProducts() {
    const grid = document.getElementById('storeProductGrid');
    if (!grid) return;

    const list = STORE_CATALOG
      .filter(it => {
        if (state.storeCategory === 'all') return true;
        if (state.storeCategory === 'outer') return it.id === 'duffle';
        return it.catKey === state.storeCategory;
      })
      .map(it => {
        const { effStock, score } = computeSkuScore(it);
        return { ...it, effStock, score };
      })
      .sort((a, b) => b.score - a.score);

    grid.innerHTML = list.map((item, idx) => {
      const isOos = item.effStock < 0.15;
      const netContrib = Math.round((item.marginRatio - item.returnRatio * 1.3) * 100);
      const rankBadge = isOos
        ? '결품 방어 자동 하단 이동 (유료광고 차단)'
        : `GOLDEN ZONE #0${idx + 1}`;

      return `
        <article class="lux-card ${isOos ? 'oos-demoted' : ''}">
          <div class="lux-thumb" onclick="openPdpModal('${item.id}')">
            <img src="${item.img}" alt="${item.name}" loading="lazy" />
            <span class="lux-rank-tag">${rankBadge}</span>
            <span class="lux-weather-match">${item.weatherTag}</span>
            <div class="lux-xray-panel">
              <div><strong>Rust WASM 진열 점수:</strong> ${item.score.toFixed(1)}점</div>
              <div><strong>코어 사이즈 재고율:</strong> ${Math.round(item.effStock * 100)}% &nbsp;|&nbsp; <strong>순공헌이익률:</strong> ${netContrib}%</div>
            </div>
          </div>

          <div class="lux-info">
            <div class="lux-brand-line">${item.line}</div>
            <div class="lux-title-row">
              <h3 class="lux-name" onclick="openPdpModal('${item.id}')">${item.name}</h3>
              <span class="lux-price">₩${item.price.toLocaleString()}</span>
            </div>
            <div class="lux-bundle-caption">${item.bundle}</div>
            <div class="lux-quick-row">
              <select class="lux-size-select" aria-label="사이즈 선택">
                <option>UK 3.5 (KR 230)</option>
                <option>UK 4.0 (KR 235)</option>
                <option selected>UK 4.5 (KR 240 · AI 추천)</option>
                <option>UK 5.0 (KR 245)</option>
                <option>UK 5.5 (KR 250)</option>
              </select>
              <button class="lux-detail-btn" onclick="quickAddBag('${item.name}')">
                ${isOos ? '호텔배송 예약' : '쇼핑백 담기'}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  window.quickAddBag = function (name) {
    state.bagCount += 1;
    document.getElementById('storeBagCount').textContent = state.bagCount;
    window.toggleCareWidget(true);
    pushCareBubble('rfcMessages', `[Shopping Bag 연동] '${name}' 상품과 오늘 기상 맞춤 15% 번들 혜택이 담겼습니다. 성수 매장 픽업 또는 호텔 당일배송도 선택하실 수 있습니다.`, false);
  };

  window.openPdpModal = function (skuId) {
    const item = STORE_CATALOG.find(s => s.id === skuId) || STORE_CATALOG[0];
    document.getElementById('pdpBrandLine').textContent = item.line;
    document.getElementById('pdpTitle').textContent = item.name;
    document.getElementById('pdpPrice').textContent = `₩${item.price.toLocaleString()}  (${item.bundle})`;
    document.getElementById('pdpStory').textContent = item.story;
    document.getElementById('pdpMainImg').src = item.img;
    document.getElementById('pdpSubImg1').src = item.studioImg;
    document.getElementById('pdpSubImg2').src = item.altImg;

    const btn = document.getElementById('pdpAddBagBtn');
    btn.onclick = function () {
      closeModal('pdpModal');
      window.quickAddBag(item.name);
    };
    document.getElementById('pdpModal').classList.add('open');
  };

  window.swapPdpMain = function (src) {
    document.getElementById('pdpMainImg').src = src;
  };

  /* Ambient Felt-Piano & Rain Foley Audio Engine */
  window.toggleCinemaAudio = function () {
    state.audioEnabled = !state.audioEnabled;
    const heroVid = document.getElementById('storeHeroVideo');
    const studioVid = document.getElementById('studioTheaterVideo');
    const btn = document.getElementById('btnHeroAudio');

    if (heroVid) heroVid.muted = !state.audioEnabled;
    if (studioVid) studioVid.muted = !state.audioEnabled;
    if (btn) {
      btn.textContent = state.audioEnabled ? '사운드 끄기 (재생 중)' : '사운드 켜기 (Felt Piano & Rain)';
    }

    // Gentle WebAudio rain texture fallback when playing individual silent shot clips
    if (state.audioEnabled) {
      try {
        if (!ambientAudioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          ambientAudioCtx = new AC();
          const bufSize = ambientAudioCtx.sampleRate * 2;
          const noiseBuf = ambientAudioCtx.createBuffer(1, bufSize, ambientAudioCtx.sampleRate);
          const out = noiseBuf.getChannelData(0);
          for (let i = 0; i < bufSize; i++) out[i] = (Math.random() * 2 - 1) * 0.035;
          const white = ambientAudioCtx.createBufferSource();
          white.buffer = noiseBuf;
          white.loop = true;
          const filter = ambientAudioCtx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.value = 950;
          const gain = ambientAudioCtx.createGain();
          gain.gain.value = 0.14;
          white.connect(filter);
          filter.connect(gain);
          gain.connect(ambientAudioCtx.destination);
          white.start();
          ambientNodes.push(gain);
        } else if (ambientAudioCtx.state === 'suspended') {
          ambientAudioCtx.resume();
        }
      } catch (_) {}
    } else if (ambientAudioCtx && ambientAudioCtx.state === 'running') {
      ambientAudioCtx.suspend();
    }
  };

  function initHeroWeatherParticles() {
    const canvas = document.getElementById('storeWeatherCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const particles = Array.from({ length: 85 }, () => ({
      x: Math.random() * 1920,
      y: Math.random() * 1080,
      len: 14 + Math.random() * 16,
      spd: 9 + Math.random() * 7
    }));

    function renderParticles() {
      if (state.activePart === 'store') {
        const w = canvas.clientWidth || 1280;
        const h = canvas.clientHeight || 720;
        if (canvas.width !== w) canvas.width = w;
        if (canvas.height !== h) canvas.height = h;
        ctx.clearRect(0, 0, w, h);

        const wm = WEATHER_MODES[state.weatherMode];
        if (wm.snow > 0) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
          particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x % w, p.y % h, 2.3, 0, Math.PI * 2);
            ctx.fill();
            p.y = (p.y + 1.4) % h;
            p.x = (p.x + 0.45) % w;
          });
        } else if (wm.rain > 0) {
          const cnt = Math.min(particles.length, wm.rain * 5);
          ctx.strokeStyle = 'rgba(235, 240, 246, 0.34)';
          ctx.lineWidth = 1.05;
          for (let i = 0; i < cnt; i++) {
            const p = particles[i];
            const px = p.x % w;
            const py = p.y % h;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(px - 2.5, py + p.len);
            ctx.stroke();
            p.y = (p.y + p.spd) % h;
          }
        }
      }
      requestAnimationFrame(renderParticles);
    }
    requestAnimationFrame(renderParticles);
  }

  /* ------------------------------------------------------------------------
     5. PART 02 — AI CREATIVE STUDIO (THEATER, LOOKBOOK EXPANDER, 3D LAB)
     ------------------------------------------------------------------------ */
  window.playStudioShot = function (src, label, btnEl) {
    const vid = document.getElementById('studioTheaterVideo');
    if (vid) {
      vid.src = src;
      vid.muted = !state.audioEnabled;
      vid.play().catch(() => {});
    }
    document.getElementById('studioNowPlayingLabel').innerHTML = `<strong>현재 재생:</strong> ${label}`;
    if (btnEl) {
      btnEl.parentElement.querySelectorAll('.shot-card-btn').forEach(b => b.classList.remove('active'));
      btnEl.classList.add('active');
    }
  };

  window.selectLookbookSku = function (key, btnEl) {
    const pack = LOOKBOOK_EXPANDER_DATA[key] || LOOKBOOK_EXPANDER_DATA.rainboot;
    if (btnEl) {
      btnEl.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btnEl.classList.add('active');
    }
    const imgEl = document.getElementById('lbSourceImg');
    const metaEl = document.getElementById('lbSourceMeta');
    const gridEl = document.getElementById('lbGeneratedGrid');
    if (!imgEl || !gridEl) return;

    imgEl.src = pack.srcImg;
    metaEl.innerHTML = pack.meta;
    gridEl.innerHTML = pack.scenes.map(sc => `
      <div class="gen-scene-card" onclick="openImageLightbox('${sc.img}', '${sc.loc} — ${sc.desc}')">
        <img src="${sc.img}" alt="${sc.desc}" loading="lazy" />
        <div class="gen-scene-meta">
          <div style="font-size:10.5px; font-weight:800; color:var(--ink-muted); letter-spacing:0.06em;">${sc.loc}</div>
          <strong style="font-size:13.5px; display:block; margin-top:3px;">${sc.desc}</strong>
        </div>
      </div>
    `).join('');
  };

  /* Three.js WebGL Studio + Automatic Offline file:// Interactive Canvas Fallback */
  let threeApi = null;
  let current3DGroup = null;
  let current3DKey = 'rainboot';
  let fallback3DState = { color1: '#e8dbb3', color2: '#334530', wetness: 0.82, yaw: 0.65, model: 'rainboot' };

  async function init3DStudio() {
    const container = document.getElementById('threeViewport');
    if (!container) return;

    if (window.location.protocol === 'file:') {
      initOffline3DCanvas(container);
      return;
    }

    try {
      const [THREE, orbitMod, gltfMod] = await Promise.all([
        import('three'),
        import('three/addons/controls/OrbitControls.js'),
        import('three/addons/loaders/GLTFLoader.js')
      ]);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0xeceae4);

      const w = container.clientWidth || 720;
      const h = container.clientHeight || 460;
      const camera = new THREE.PerspectiveCamera(34, w / h, 0.05, 50);
      camera.position.set(0.56, 0.36, 0.72);

      const renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.16;
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const controls = new orbitMod.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.target.set(0, 0.19, 0);

      scene.add(new THREE.HemisphereLight(0xffffff, 0x6c6860, 1.45));
      const keyLight = new THREE.DirectionalLight(0xfff9ef, 2.3);
      keyLight.position.set(2.6, 4.2, 2.8);
      scene.add(keyLight);
      const rimLight = new THREE.DirectionalLight(0xd4e2f0, 1.1);
      rimLight.position.set(-2.4, 2.2, -2.2);
      scene.add(rimLight);

      const loader = new gltfMod.GLTFLoader();
      threeApi = { THREE, scene, camera, renderer, controls, loader };

      window.load3DModel('rainboot');

      window.addEventListener('resize', () => {
        const cw = container.clientWidth;
        const ch = container.clientHeight;
        if (!cw || !ch) return;
        camera.aspect = cw / ch;
        camera.updateProjectionMatrix();
        renderer.setSize(cw, ch);
      });

      (function loop3D() {
        requestAnimationFrame(loop3D);
        if (current3DGroup && current3DKey !== 'flagship') {
          current3DGroup.rotation.y += 0.003;
        }
        controls.update();
        renderer.render(scene, camera);
      })();
    } catch (e) {
      initOffline3DCanvas(container);
    }
  }

  function initOffline3DCanvas(container) {
    const cvs = document.createElement('canvas');
    cvs.width = 760;
    cvs.height = 460;
    cvs.style.width = '100%';
    cvs.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(cvs);
    const ctx = cvs.getContext('2d');
    let dragging = false;
    let lastX = 0;

    cvs.addEventListener('mousedown', e => { dragging = true; lastX = e.clientX; });
    window.addEventListener('mouseup', () => { dragging = false; });
    window.addEventListener('mousemove', e => {
      if (dragging) {
        fallback3DState.yaw += (e.clientX - lastX) * 0.012;
        lastX = e.clientX;
      }
    });

    function drawFallback() {
      fallback3DState.yaw += dragging ? 0 : 0.005;
      ctx.fillStyle = '#eceae4';
      ctx.fillRect(0, 0, cvs.width, cvs.height);

      const cx = cvs.width / 2;
      const cy = cvs.height / 2 + 75;
      const cos = Math.cos(fallback3DState.yaw);
      const sin = Math.sin(fallback3DState.yaw);

      // Plinth
      ctx.fillStyle = '#252422';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 28, 175, 42, 0, 0, Math.PI * 2);
      ctx.fill();

      // Interactive 360° Stylized PBR Boot Pair
      [-56, 56].forEach((offset, idx) => {
        const bx = cx + offset * cos;
        const bz = offset * sin;
        const scale = 1 + bz * 0.0012;
        ctx.save();
        ctx.translate(bx, cy + bz * 0.14);
        ctx.scale(scale, scale);

        // Shaft
        const grad = ctx.createLinearGradient(-34, -180, 38, 0);
        grad.addColorStop(0, fallback3DState.color1);
        grad.addColorStop(0.55, '#ffffff' + Math.round(fallback3DState.wetness * 90).toString(16).padStart(2, '0'));
        grad.addColorStop(1, fallback3DState.color1);
        ctx.fillStyle = fallback3DState.color1;
        ctx.beginPath();
        if (fallback3DState.model === 'maryjane') {
          ctx.ellipse(12 * sin, -12, 54, 22, 0, 0, Math.PI * 2);
        } else {
          ctx.roundRect(-30, -185, 60, 175, 12);
        }
        ctx.fill();

        // Gloss highlight
        ctx.fillStyle = `rgba(255,255,255,${0.08 + fallback3DState.wetness * 0.34})`;
        ctx.fillRect(-16, fallback3DState.model === 'maryjane' ? -24 : -178, 11, fallback3DState.model === 'maryjane' ? 18 : 155);

        // Foxing & Sole
        ctx.fillStyle = fallback3DState.color2;
        ctx.beginPath();
        ctx.ellipse(18 * cos, 0, 56, 18, 0, 0, Math.PI * 2);
        ctx.fill();

        // Brass Buckle
        if (fallback3DState.model !== 'maryjane') {
          ctx.fillStyle = '#c89d54';
          ctx.fillRect(idx === 0 ? -32 : 18, -152, 14, 9);
        }
        ctx.restore();
      });

      ctx.fillStyle = '#5c5a54';
      ctx.font = '600 12px Pretendard, sans-serif';
      ctx.fillText('인터랙티브 360° PBR 턴테이블 (마우스 드래그 회전 · 라이브 URL에서 전체 Blender GLB 구동)', 18, 28);
      requestAnimationFrame(drawFallback);
    }
    drawFallback();
  }

  window.load3DModel = function (key, btnEl) {
    current3DKey = key;
    fallback3DState.model = key;
    if (btnEl) {
      btnEl.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btnEl.classList.add('active');
    }
    if (!threeApi) return;

    const { scene, camera, controls, loader } = threeApi;
    if (current3DGroup) {
      scene.remove(current3DGroup);
      current3DGroup = null;
    }

    const map = {
      rainboot: 'assets/models/original_rainboot.glb',
      maryjane: 'assets/models/bella_maryjane.glb',
      flagship: 'assets/models/seongsu_flagship_twin.glb'
    };

    loader.load(map[key], gltf => {
      current3DGroup = gltf.scene;
      scene.add(current3DGroup);

      if (key === 'rainboot') {
        current3DGroup.rotation.y = Math.PI * 0.62; // Sculpted 3/4 pair profile
        camera.position.set(0.56, 0.35, 0.70);
        controls.target.set(0, 0.18, 0);
      } else if (key === 'maryjane') {
        current3DGroup.rotation.y = Math.PI * 0.62;
        camera.position.set(0.42, 0.26, 0.50);
        controls.target.set(0, 0.06, 0);
      } else {
        current3DGroup.rotation.y = 0;
        camera.position.set(4.6, 3.7, -5.0);
        controls.target.set(0, 0.85, 0.35);
      }
      controls.update();
    });
  };

  window.apply3DColor = function (hex1, hex2, labelText, btnEl) {
    fallback3DState.color1 = hex1;
    fallback3DState.color2 = hex2;
    if (btnEl) {
      btnEl.parentElement.querySelectorAll('.swatch-dot').forEach(d => d.classList.remove('active'));
      btnEl.classList.add('active');
    }
    const lbl = document.getElementById('selected3DColorLabel');
    if (lbl && labelText) lbl.textContent = '현재 선택: ' + labelText;

    if (!threeApi || !current3DGroup) return;
    const c1 = new threeApi.THREE.Color(hex1);
    const c2 = new threeApi.THREE.Color(hex2);
    current3DGroup.traverse(node => {
      if (node.isMesh && node.material) {
        const mn = node.material.name || '';
        if (mn.includes('BootUpper') || mn.includes('QuiltedUpper') || mn.includes('DispBootButter')) {
          node.material.color.copy(c1);
        } else if (mn.includes('BootLower') || mn.includes('SatinRibbon')) {
          node.material.color.copy(c2);
        }
      }
    });
  };

  window.update3DWetness = function (val) {
    const wet = parseFloat(val) / 100.0;
    fallback3DState.wetness = wet;
    const lbl = document.getElementById('lbl3DWetness');
    if (lbl) lbl.textContent = `${val}% (${wet > 0.6 ? 'High-Gloss Wet' : wet > 0.3 ? 'Satin Matte' : 'Dry Matte'})`;

    if (!current3DGroup) return;
    const rough = 0.72 - wet * 0.60;
    current3DGroup.traverse(node => {
      if (node.isMesh && node.material && !(node.material.name || '').includes('Plinth')) {
        node.material.roughness = Math.max(0.06, rough);
        node.material.needsUpdate = true;
      }
    });
  };

  /* ------------------------------------------------------------------------
     6. PART 03 — AI OPERATIONS SYSTEMS (AUDIT, MD, CARE, C++ CROWD, P&L)
     ------------------------------------------------------------------------ */

  /* System 01: 5-Step Ad x Store Approval Gate */
  window.approveAdStorePatch = function () {
    state.adStorePatched = true;
    document.querySelectorAll('[data-patch-badge]').forEach(el => {
      el.className = 'badge-state ok';
      el.textContent = 'API 반영 완료';
    });
    document.getElementById('btnExecApprove').style.display = 'none';
    document.getElementById('btnExecRollback').style.display = 'inline-flex';
    document.getElementById('patchCheckpointMsg').innerHTML =
      '<strong>[Step 03~04 반영 및 캡처 완료]</strong> 공식몰 골든존·404 라우팅·광고 직랜딩 API 동시 패치 완료 (체크포인트 CP-20261214 저장됨)';
    renderStoreProducts();
  };

  window.rollbackAdStorePatch = function () {
    state.adStorePatched = false;
    document.querySelectorAll('[data-patch-badge]').forEach(el => {
      el.className = 'badge-state warn';
      el.textContent = '승인 대기';
    });
    document.getElementById('btnExecApprove').style.display = 'inline-flex';
    document.getElementById('btnExecRollback').style.display = 'none';
    document.getElementById('patchCheckpointMsg').innerHTML =
      '<strong>[즉시 롤백 복원 완료]</strong> 모든 광고 입찰 및 쇼핑몰 진열 설정이 직전 스냅샷으로 1초 만에 원복되었습니다.';
    renderStoreProducts();
  };

  /* System 02: Smart MD Inventory & Reorder Predictor */
  window.renderMdForecast = function (scKey, btnEl) {
    const sc = MD_SCENARIOS[scKey] || MD_SCENARIOS.monsoon;
    if (btnEl) {
      btnEl.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btnEl.classList.add('active');
    }
    document.getElementById('mdScenarioTitle').textContent = sc.title;
    document.getElementById('mdActionToast').style.display = 'none';
    document.getElementById('mdForecastBody').innerHTML = sc.rows.map(r => `
      <tr>
        <td><strong>${r.sku}</strong></td>
        <td>${r.stock}</td>
        <td><strong>${r.demand}</strong></td>
        <td><span class="badge-state ${r.urgent ? 'warn' : 'ok'}">${r.dday}</span></td>
        <td>${r.action}</td>
        <td><span class="badge-state ${r.urgent ? 'warn' : 'ok'}" data-md-status>${r.urgent ? '발주 승인 대기' : '자동 스케줄'}</span></td>
      </tr>
    `).join('');
  };

  window.issueMdTransferOrder = function () {
    document.querySelectorAll('[data-md-status]').forEach(el => {
      el.className = 'badge-state ok';
      el.textContent = '발주·이동 지시 완료';
    });
    const toast = document.getElementById('mdActionToast');
    toast.style.display = 'block';
    toast.innerHTML = '<strong>[ERP · WMS 연동 완료]</strong> 매장간 재고 이동 지시서(한남→성수) 및 협력사 리오더 발주안이 생성되어 담당 MD 결재함으로 전송되었습니다.';
  };

  /* System 03 & Floating Widget: Multilingual ROCKFISH CARE */
  function pushCareBubble(containerId, text, isUser) {
    const box = document.getElementById(containerId);
    if (!box) return;
    const div = document.createElement('div');
    div.className = isUser ? 'msg-bubble user' : 'msg-bubble';
    div.textContent = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  window.toggleCareWidget = function (force) {
    const dr = document.getElementById('rfCareDrawer');
    const next = typeof force === 'boolean' ? force : !dr.classList.contains('open');
    dr.classList.toggle('open', next);
  };

  window.setCareLang = function (lang, btnEl) {
    state.careLang = lang;
    if (btnEl) {
      btnEl.parentElement.querySelectorAll('.rfc-lang-btn').forEach(b => b.classList.remove('active'));
      btnEl.classList.add('active');
    }
    const pack = CARE_I18N[lang];
    const msgBox = document.getElementById('rfcMessages');
    if (msgBox) msgBox.innerHTML = `<div class="msg-bubble">${pack.greeting}</div>`;
    const qpBox = document.getElementById('rfcQuickPrompts');
    if (qpBox) {
      qpBox.innerHTML = pack.prompts.map((p, idx) =>
        `<button class="qp-chip" onclick="triggerDrawerPrompt(${idx})">${p}</button>`
      ).join('');
    }
  };

  window.triggerDrawerPrompt = function (idx) {
    const pack = CARE_I18N[state.careLang];
    pushCareBubble('rfcMessages', pack.prompts[idx], true);
    setTimeout(() => pushCareBubble('rfcMessages', pack.replies[idx], false), 220);
  };

  window.sendCareMessage = function (e) {
    e.preventDefault();
    const inp = document.getElementById('rfcInput');
    const q = inp.value.trim();
    if (!q) return;
    inp.value = '';
    pushCareBubble('rfcMessages', q, true);

    setTimeout(() => {
      let ans = CARE_I18N[state.careLang].replies[0];
      const low = q.toLowerCase();
      if (low.includes('성수') || low.includes('재고') || low.includes('호텔') || low.includes('hotel') || low.includes('stock') || low.includes('聖水') || low.includes('圣水')) {
        ans = CARE_I18N[state.careLang].replies[1];
      } else if (low.includes('비') || low.includes('할인') || low.includes('번들') || low.includes('rain') || low.includes('雨')) {
        ans = CARE_I18N[state.careLang].replies[2];
      }
      pushCareBubble('rfcMessages', ans, false);
    }, 240);
  };

  window.setEmbeddedCareLang = function (lang, btnEl) {
    state.embeddedCareLang = lang;
    if (btnEl) {
      btnEl.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btnEl.classList.add('active');
    }
    const pack = CARE_I18N[lang];
    const log = document.getElementById('embeddedCareLog');
    const prm = document.getElementById('embeddedCarePrompts');
    if (log) log.innerHTML = `<div class="msg-bubble">${pack.greeting}</div>`;
    if (prm) {
      prm.innerHTML = pack.prompts.map((p, idx) =>
        `<button class="btn-line" style="padding:6px 11px; font-size:12px;" onclick="triggerEmbeddedPrompt(${idx})">${p}</button>`
      ).join('');
    }
  };

  window.triggerEmbeddedPrompt = function (idx) {
    const pack = CARE_I18N[state.embeddedCareLang];
    pushCareBubble('embeddedCareLog', pack.prompts[idx], true);
    setTimeout(() => pushCareBubble('embeddedCareLog', pack.replies[idx], false), 220);
  };

  /* System 04: C++20 WASM Seongsu Flagship Crowd Physics (Labels Drawn ON TOP of Agents!) */
  window.setCrowdSimMode = function (mode) {
    state.crowdMode = mode;
    document.getElementById('btnSimAsis').classList.toggle('active', mode === 0);
    document.getElementById('btnSimTobe').classList.toggle('active', mode === 1);
    if (cppExports) {
      cppExports.sim_set_mode(mode);
      cppExports.sim_reset_metrics();
    }
    document.getElementById('simModeDesc').innerHTML = mode === 0
      ? '<strong>[현재 AS-IS 모드]</strong> 비 오는 주말 성수동 골목 대기열에서 이탈(적색 점)이 속출하며, 1층 피팅 후 인기 사이즈(UK 4.0~4.5) 결품 시 외국인 관광객이 구매 없이 이탈합니다.'
      : '<strong>[현재 TO-BE · QR 패스 & 호텔 당일배송 가동]</strong> QR 대기 등록으로 골목 이탈이 사라지고, 2층 콘월 티하우스 체류 및 <strong>결품 사이즈 명동·홍대 투숙 호텔 당일 직배송(즉시 Tax-Free)</strong>으로 전환율이 급상승합니다.';
  };

  window.resetCrowdMetrics = function () {
    if (cppExports) cppExports.sim_reset_metrics();
  };

  function drawZonePillLabel(ctx, text, x, y, highlight) {
    ctx.font = '700 11.5px Pretendard, sans-serif';
    const w = ctx.measureText(text).width + 16;
    ctx.fillStyle = highlight ? 'rgba(20, 48, 34, 0.92)' : 'rgba(20, 20, 19, 0.88)';
    ctx.fillRect(x - 8, y - 14, w, 21);
    ctx.strokeStyle = highlight ? 'rgba(134, 239, 172, 0.7)' : 'rgba(255, 255, 255, 0.24)';
    ctx.strokeRect(x - 8, y - 14, w, 21);
    ctx.fillStyle = highlight ? '#bbf7d0' : '#e7e5de';
    ctx.fillText(text, x, y);
  }

  function startCrowdSimulator() {
    const canvas = document.getElementById('crowdSimCanvas');
    if (!canvas || !cppExports) return;
    const ctx = canvas.getContext('2d');

    function tickCrowd() {
      const wm = WEATHER_MODES[state.weatherMode];
      const wInt = Math.min(1.0, (wm.rain / 16.0) + (wm.snow / 8.0) + 0.35);
      cppExports.sim_step(0.035, wInt);

      const ptr = cppExports.get_agents_ptr();
      const count = cppExports.get_agent_count();
      const f32 = new Float32Array(cppMemory.buffer, ptr, count * 10);
      const u32 = new Uint32Array(cppMemory.buffer, ptr, count * 10);

      const W = canvas.width;
      const H = canvas.height;
      ctx.fillStyle = '#141413';
      ctx.fillRect(0, 0, W, H);

      // 1) Zone Outlines First
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(255,255,255,0.18)';
      ctx.fillStyle = 'rgba(255,255,255,0.03)';
      ctx.fillRect(0, 0, W, H * 0.22);
      ctx.beginPath();
      ctx.moveTo(0, H * 0.22); ctx.lineTo(W * 0.42, H * 0.22);
      ctx.moveTo(W * 0.58, H * 0.22); ctx.lineTo(W, H * 0.22);
      ctx.stroke();

      ctx.strokeRect(W * 0.12, H * 0.29, W * 0.33, H * 0.26);
      ctx.strokeRect(W * 0.55, H * 0.29, W * 0.33, H * 0.26);

      ctx.strokeStyle = state.crowdMode === 1 ? 'rgba(134, 239, 172, 0.55)' : 'rgba(255,255,255,0.22)';
      ctx.strokeRect(W * 0.25, H * 0.61, W * 0.50, H * 0.16);

      ctx.strokeStyle = 'rgba(255,255,255,0.18)';
      ctx.strokeRect(W * 0.14, H * 0.82, W * 0.72, H * 0.14);

      // 2) Draw 160 Agents Second
      for (let i = 0; i < count; i++) {
        const b = i * 10;
        const ax = (f32[b] / 100.0) * W;
        const ay = (f32[b + 1] / 100.0) * H;
        const st = u32[b + 6];
        const isTourist = u32[b + 7];

        ctx.beginPath();
        ctx.arc(ax, ay, st === 4 || st === 5 ? 4.2 : 3.3, 0, Math.PI * 2);
        if (st === 5) ctx.fillStyle = '#ef4444';
        else if (st === 4 || st === 3) ctx.fillStyle = '#34d399';
        else if (isTourist) ctx.fillStyle = '#e8dbb3';
        else ctx.fillStyle = '#ffffff';
        ctx.fill();
      }

      // 3) Draw High-Contrast Pill Labels LAST so text is NEVER occluded by dots!
      drawZonePillLabel(ctx, '연무장길 40 외부 대기 동선 (Entrance)', 18, 22, false);
      drawZonePillLabel(ctx, '1F 레인부츠·메리제인 존', W * 0.15, H * 0.43, false);
      drawZonePillLabel(ctx, '1F Node · Montgomery 존', W * 0.58, H * 0.43, false);
      drawZonePillLabel(
        ctx,
        state.crowdMode === 1 ? 'Smart QR 피팅 & 호텔 당일배송 허브' : '1F 일반 피팅·창고 재고 대기 (결품 병목)',
        W * 0.30,
        H * 0.70,
        state.crowdMode === 1
      );
      drawZonePillLabel(ctx, '2F 콘월 티하우스 · 커스텀 참 바 · 즉시 Tax-Free 결제', W * 0.22, H * 0.90, false);

      document.getElementById('simConvertedVal').textContent = `${cppExports.get_converted_count().toLocaleString()}명`;
      document.getElementById('simWalkawayVal').textContent = `${cppExports.get_walkaway_count().toLocaleString()}명`;
      document.getElementById('simRevenueVal').textContent = `₩${Math.round(cppExports.get_revenue_krw()).toLocaleString()}`;

      requestAnimationFrame(tickCrowd);
    }
    requestAnimationFrame(tickCrowd);
  }

  /* System 05: Global Margin ERP & Annual P&L Simulator */
  window.updatePnlSimulation = function () {
    const visitors = parseFloat(document.getElementById('rngVisitors').value);
    const aov = parseFloat(document.getElementById('rngBaseAov').value);
    const mW = document.getElementById('chkModWeather').checked ? 1 : 0;
    const mC = document.getElementById('chkModCs').checked ? 1 : 0;
    const mV = document.getElementById('chkModVisual').checked ? 1 : 0;
    const mO = document.getElementById('chkModOmni').checked ? 1 : 0;

    document.getElementById('lblVisitors').textContent = `${visitors.toLocaleString()} 명`;
    document.getElementById('lblBaseAov').textContent = `₩${aov.toLocaleString()}`;

    if (!rustExports) return;
    const baseM = rustExports.simulate_quantum_profit_krw_m(visitors, 2.1, aov, 0, 0, 0, 0);
    const wOnly = rustExports.simulate_quantum_profit_krw_m(visitors, 2.1, aov, mW, 0, 0, 0) - baseM;
    const cOnly = rustExports.simulate_quantum_profit_krw_m(visitors, 2.1, aov, mW, mC, 0, 0) - baseM - wOnly;
    const vOnly = rustExports.simulate_quantum_profit_krw_m(visitors, 2.1, aov, mW, mC, mV, 0) - baseM - wOnly - cOnly;
    const totalM = rustExports.simulate_quantum_profit_krw_m(visitors, 2.1, aov, mW, mC, mV, mO);
    const oOnly = totalM - baseM - wOnly - cOnly - vOnly;

    const baseB = (baseM * 12) / 100.0;
    const tobeB = (totalM * 12) / 100.0;
    const gainB = tobeB - baseB;

    document.getElementById('pnlBaseAnnual').textContent = `₩${baseB.toFixed(1)}억`;
    document.getElementById('pnlTobeAnnual').textContent = `₩${tobeB.toFixed(1)}억`;
    document.getElementById('pnlNetGain').textContent = `+₩${gainB.toFixed(1)}억`;
    const topGain = document.getElementById('opsTopGainVal');
    if (topGain) topGain.textContent = `+₩${gainB.toFixed(1)}억 / 년`;

    const breakdown = [
      { name: '기상 골든존 & 광고 루프', valB: (wOnly * 12) / 100.0 },
      { name: '자체 상담톡 & 반품률 절감', valB: (cOnly * 12) / 100.0 },
      { name: 'AI 비주얼 스튜디오 절감', valB: (vOnly * 12) / 100.0 },
      { name: '성수 QR 패스 & 호텔배송', valB: (oOnly * 12) / 100.0 }
    ];
    const maxVal = Math.max(1.0, ...breakdown.map(b => b.valB));
    document.getElementById('pnlWaterfallContainer').innerHTML = breakdown.map(b => {
      const pct = Math.min(100, Math.round((b.valB / maxVal) * 100));
      return `
        <div class="waterfall-row">
          <span>${b.name}</span>
          <div class="wf-bar-track"><div class="wf-bar-fill" style="width:${pct}%;"></div></div>
          <strong style="text-align:right;">+₩${b.valB.toFixed(1)}억</strong>
        </div>
      `;
    }).join('');
  };

  /* ------------------------------------------------------------------------
     7. UK SIZE & FIT ENGINE + MODALS
     ------------------------------------------------------------------------ */
  const UK_SIZES = [
    { uk: 'UK 3.0', kr: 225 },
    { uk: 'UK 3.5', kr: 230 },
    { uk: 'UK 4.0', kr: 235 },
    { uk: 'UK 4.5', kr: 240 },
    { uk: 'UK 5.0', kr: 245 },
    { uk: 'UK 5.5', kr: 250 },
    { uk: 'UK 6.0', kr: 255 }
  ];

  window.openFitFinderModal = function () {
    updateFitPrediction();
    document.getElementById('fitFinderModal').classList.add('open');
  };

  window.selectFitSeg = function (groupId, btnEl) {
    const grp = document.getElementById(groupId);
    Array.from(grp.children).forEach(b => b.classList.remove('active'));
    btnEl.classList.add('active');
    const v = parseInt(btnEl.dataset.val, 10);
    if (groupId === 'segWidth') state.fitWidth = v;
    if (groupId === 'segSock') state.fitSock = v;
    updateFitPrediction();
  };

  window.updateFitPrediction = function () {
    const footEl = document.getElementById('rngFootMm');
    if (!footEl) return;
    const footMm = parseFloat(footEl.value);
    const cat = parseInt(document.getElementById('fitCategory').value, 10);
    document.getElementById('lblFootMm').textContent = `${footMm} mm`;

    const scored = UK_SIZES.map(c => {
      const sc = (rustExports && rustExports.predict_uk_fit_score)
        ? rustExports.predict_uk_fit_score(footMm, state.fitWidth, state.fitSock, cat, c.kr)
        : 80.0;
      return { ...c, score: sc };
    });

    const best = [...scored].sort((a, b) => b.score - a.score)[0];
    const headline = `${best.uk} (KR ${best.kr}) — 적합도 ${Math.round(best.score)}%`;
    document.getElementById('fitBestHeadline').textContent = headline;
    const pdpFit = document.getElementById('pdpFitRecText');
    if (pdpFit) pdpFit.textContent = '추천 사이즈: ' + headline;

    const notes = [
      '무신축 천연고무 레인부츠 특성상 공기 순환과 양말 두께 여유분이 반영된 최적 사이즈입니다.',
      '벨라 퀼티드 메리제인은 발등 리본 스트랩이 잡아주므로 뒤꿈치 헐떡임이 없는 정밀 핏입니다.',
      '블리스·Node 스니커즈는 투웨이 슈레이스로 발등 높이에 맞춘 미세 조절이 가능합니다.',
      '클라우디 시어링 부츠는 초기 5mm 퍼 안감 두께를 감안해 발끝 압박이 없는 사이즈를 추천합니다.'
    ];
    document.getElementById('fitAdviceNote').textContent = notes[cat] || notes[0];

    const near = scored.filter(s => Math.abs(s.kr - best.kr) <= 10).slice(0, 4);
    document.getElementById('fitBarsContainer').innerHTML = near.map(r => `
      <div style="display:grid; grid-template-columns:105px 1fr 44px; gap:10px; align-items:center; font-size:12px;">
        <strong>${r.uk} (${r.kr})</strong>
        <div style="height:8px; background:var(--bg-stone);"><div style="height:100%; width:${Math.round(r.score)}%; background:var(--ink); opacity:${r.uk === best.uk ? 1 : 0.32};"></div></div>
        <span style="text-align:right; font-weight:700;">${Math.round(r.score)}%</span>
      </div>
    `).join('');
  };

  window.openPassportModal = function () {
    const wm = WEATHER_MODES[state.weatherMode];
    const serial = 'RFW-2027-' + Math.floor(100000 + Math.random() * 900000);
    document.getElementById('passportDetails').innerHTML = `
      <div><strong>PASS SERIAL:</strong> ${serial}</div>
      <div><strong>ACTIVE WEATHER:</strong> ${wm.labelKr}</div>
      <div><strong>STORE BENEFIT:</strong> 성수·한남 2층 콘월 티하우스 우선 입장</div>
      <div><strong>TOURIST SERVICE:</strong> 현장 결품 시 명동·홍대 호텔 당일 무료 직배송 &amp; 즉시 Tax-Free</div>
    `;
    document.getElementById('passportModal').classList.add('open');
  };

  window.openImageLightbox = function (src, caption) {
    document.getElementById('lightboxImg').src = src;
    document.getElementById('lightboxCaption').textContent = caption || '';
    document.getElementById('imageLightbox').classList.add('open');
  };

  window.closeModal = function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
  };

  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      ['pdpModal', 'fitFinderModal', 'passportModal', 'imageLightbox'].forEach(closeModal);
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootWasmEngines);
  } else {
    bootWasmEngines();
  }
})();
