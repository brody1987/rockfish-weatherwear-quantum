/* ==========================================================================
   ROCKFISH WEATHERWEAR — SINGLE SOURCE OF TRUTH DATA REGISTRY (Gate 04 R2)
   Strictly enforces OBSERVED / PROVEN / SIMULATION provenance (§12.1)
   ========================================================================== */
window.ROCKFISH_DATA = {
  meta: {
    brand: "ROCKFISH WEATHERWEAR",
    collection: "26FW Campaign & Commercial Operations Proposal",
    campaignTitle: "The Last Loop",
    campaignSubtitleEn: "All dressed to go. One more minute.",
    campaignSubtitleKo: "끈은 다 맸는데, 고양이가 잠들었다.",
    author: "허곤 · Brand, Commerce & AI Operations",
    closingStatement: "브랜드의 감도를 지키고, 운영의 결과를 숫자로 검증합니다.",
    observedDate: "2026-12-14",
    gate3aPassHash: "bb4ff345694f6aa57e437e7c2b9c0c132a075d8025be73286037ce442b66224d"
  },

  walkthrough90s: [
    { step: 1, time: "0–15초", title: "메인 필름과 브랜드 홈", msg: "락피쉬의 감성을 이해한다.", action: "home_film" },
    { step: 2, time: "15–25초", title: "정품 컷과 착용 화보 전환", msg: "상품의 실제 디테일을 지킨다.", action: "card_look_toggle" },
    { step: 3, time: "25–35초", title: "날씨 변경과 PDP", msg: "고객의 구매 상황을 고려한다.", action: "weather_and_pdp" },
    { step: 4, time: "35–45초", title: "기존 공식 배너와 비교", msg: "제작 근거와 개선 방향을 투명하게 보여준다.", action: "studio_banner_cmp" },
    { step: 5, time: "45–55초", title: "두 신발의 디지털 샘플", msg: "상품 기획과 콘텐츠를 연결한다.", action: "studio_3d_samples" },
    { step: 6, time: "55–65초", title: "광고×몰 동시 제어", msg: "광고 이후의 판매 환경까지 책임진다.", action: "ops_ad_control" },
    { step: 7, time: "65–75초", title: "MD 발주와 다국어 상담", msg: "운영 효율을 실무 단위로 개선한다.", action: "ops_md_and_care" },
    { step: 8, time: "75–83초", title: "성수점 대기열·호텔배송", msg: "매장의 판매 기회를 검토한다.", action: "ops_store_hotel" },
    { step: 9, time: "83–90초", title: "첫해 손익과 손익분기 조건", msg: "과장 없이 투자 판단을 지원한다.", action: "ops_final_pnl" }
  ],

  weatherModes: {
    Cold: {
      id: "Cold",
      labelEn: "Cold Day",
      labelKo: "한파 · 건기 (≤ 5℃)",
      simCond: "서울 체감 −2.0℃ · 강수확률 10% (SIMULATION)",
      quoteEn: "A little warmth for the way out.",
      quoteKo: "따뜻한 발끝으로 시작하는 겨울의 외출."
    },
    Rain: {
      id: "Rain",
      labelEn: "Rain",
      labelKo: "우천 · 젖은 노면 (강수 ≥ 60%)",
      simCond: "서울 6시간 강수확률 80% · 체감 7.0℃ (SIMULATION)",
      quoteEn: "For the streets after rain.",
      quoteKo: "우천 검증된 방수 러버 부츠(TRAIL RAINBOOTS)만 우선 제안하며, 수분에 취약한 퍼·벨벳·니트 및 오픈힐 슬립온은 제외합니다."
    },
    Cool: {
      id: "Cool",
      labelEn: "Cool",
      labelKo: "선선한 날 (5–15℃)",
      simCond: "서울 체감 10.5℃ · 강수확률 10% (SIMULATION)",
      quoteEn: "Soft textures along quiet stone steps.",
      quoteKo: "벨벳과 시어링 결이 가장 편안하게 머무는 계절."
    },
    Mild: {
      id: "Mild",
      labelEn: "Mild",
      labelKo: "온화한 실내외 (> 15℃)",
      simCond: "서울 체감 16.5℃ · 강수확률 5% (SIMULATION)",
      quoteEn: "Light steps from morning studio to gallery.",
      quoteKo: "가벼운 발걸음으로 이어지는 스튜디오와 산책."
    },
    All: {
      id: "All",
      labelEn: "All",
      labelKo: "전체 컬렉션 (9종)",
      simCond: "기상 필터 해제 · 전체 정품 9종 표시",
      quoteEn: "British Weatherwear, Authentic Archive.",
      quoteKo: "락피쉬웨더웨어 공식몰 실측 9종 컬렉션 전체 보기."
    }
  },

  skus: [
    {
      id: "C",
      productNo: 4406,
      nameEn: "CURLY FUR BOOTS MIDDLE",
      nameKo: "컬리 퍼 부츠 미들",
      colour: "Beige",
      category: "Winter Boots",
      isFootwear: true,
      listPrice: 132000,
      salePrice: 92400,
      discountPct: 30,
      officialUrl: "https://rockfish-weatherwear.co.kr/product/curly-fur-boots-middle-beige/4406/category/230/display/1/",
      officialImg: "assets/official/sku_curly_fur_boot.jpg",
      officialSha: "03e9ffa6be36c9ca3c881cbefcd71f24b4d4eed38adb4a5d7cdbddb4d21f115c",
      editorialImg: "assets/studio/editorial/C.webp",
      editorialSha: "0f1bc9bd6a3f3de9b5df0baecb293e306395e7dbb3982721c0fcae17588feb1a",
      compImg: "assets/studio/comparison/C_orig_vs_editorial.webp",
      gate3aScore: 97,
      locationTitle: "Edinburgh, Winter Reading Room (AI 연출)",
      locationSpec: "마른 원목 바닥 · 차콜 울 팬츠 · 확산 자연광 · 70mm",
      protectedRegions: "베이지 컬리 퍼 볼륨 · 아이보리 사틴 리본 교차 경로 및 메탈 팁 · 베이지 EVA 플랫폼 비례",
      provenance: {
        eventNo: 10,
        timestampUtc: "2026-12-14T19:34:17.516155+00:00",
        actualGenStep: "Round 3 #22 (nb3_mask_edit)",
        actualGenTimestampUtc: "2026-12-14T13:09:54.770748+00:00",
        actualRefs: ["official-refs/sku_curly_fur_boot.jpg (03e9ffa6…)", "Round 3 K01.png (fd0117a8…)"],
        freezeStep: "Round 7 #10 (carryover_approved_freeze)",
        freezeTimestampUtc: "2026-12-14T19:34:17.516155+00:00",
        campaignAnchorNote: "최종 캠페인 세계관 기준점 Round 7 K01 (39c2f019…)",
        lineage: "R3#22 생성 (2026-12-14T13:09:54Z) → R7#10 동결 승계 (19:34:17Z)",
        refs: ["official-refs/sku_curly_fur_boot.jpg (03e9ffa6…)", "Round 3 K01.png (fd0117a8…)"],
        zoomPos: "52% 62%"
      },
      shortDescKo: "포근한 컬리 퍼와 사틴 끈으로 완성한 미들 부츠.",
      careNoteKo: "사틴 끈과 메탈 팁 디테일 보존을 위해 건조한 날 착화를 권장합니다. 수분에 노출되면 퍼의 결이 변할 수 있으므로 우천 시 착용을 피해 주세요.",
      rainBasisKo: "페이크 퍼(Polyester) 어퍼 및 사틴 리본 특성상 빗물 흡수 시 파일 뭉침 우려로 Rain 큐레이션에서 자동 제외됩니다.",
      fabricSpec: "Upper: Curly Faux Fur (Polyester 100%) / Lace: Ivory Satin Ribbon + Metallic Aglet / Outsole: EVA + Rubber Platform",
      sizes: ["230", "240", "250"],
      availSizeRatio: 1.0,
      edPriority: 1.0,
      excludeInRain: true,
      weatherMatch: { Cold: 1.0, Rain: 0.0, Cool: 0.55, Mild: 0.2, All: 1.0 },
      verifiedInternalMm: null,
      officialFitTip: "정사이즈 권장 (10mm 단위 출시: 230 / 240 / 250). 두꺼운 겨울 울 양말과 여유 있게 신으시려면 반~한 사이즈 업을 검토해 주세요.",
      storeAtpSim: {
        "230": { seongsu: { onHand: 4, reserved: 1, safety: 1, atp: 2 }, hannam: { onHand: 3, reserved: 0, safety: 1, atp: 2 } },
        "240": { seongsu: { onHand: 2, reserved: 1, safety: 1, atp: 0 }, hannam: { onHand: 5, reserved: 1, safety: 1, atp: 3 } },
        "250": { seongsu: { onHand: 3, reserved: 0, safety: 1, atp: 2 }, hannam: { onHand: 2, reserved: 0, safety: 1, atp: 1 } }
      },
      pdpGallery: [
        { img: "assets/official/sku_curly_fur_boot.jpg", label: "01 실제 정품 측면 원본", badge: "정품 원본 · OBSERVED", pos: "center center" },
        { img: "assets/studio/editorial/C.webp", label: "02 겨울 실내 로케이션 착화 컷", badge: "AI 연출 이미지", pos: "center center" },
        { img: "assets/official/sku_curly_fur_boot.jpg", label: "03 컬리 퍼 파일 밀도 확대", badge: "정품 디테일 크롭", pos: "45% 28%", scale: 1.85 },
        { img: "assets/studio/keyframes/K03.webp", label: "04 사틴 리본 매듭과 메탈 팁", badge: "AI 연출 이미지", pos: "58% 48%", scale: 1.35 },
        { img: "assets/official/sku_curly_fur_boot.jpg", label: "05 베이지 플랫폼 아웃솔 측면", badge: "정품 아웃솔 크롭", pos: "52% 84%", scale: 1.75 },
        { img: "assets/studio/keyframes/K01.webp", label: "06 겨울 코트·니트 스타일링 밸런스", badge: "AI 연출 이미지", pos: "center center", wide: true },
        { img: "assets/studio/comparison/C_orig_vs_editorial.webp", label: "07 정품 원본 대비 디테일 보존 대조", badge: "1:1 원본 대조", pos: "center center", wide: true }
      ]
    },
    {
      id: "Q",
      productNo: 4025,
      nameEn: "BELLA QUILTED MARYJANES",
      nameKo: "벨라 퀼티드 메리제인",
      colour: "Combi Pink",
      category: "Mary Janes",
      isFootwear: true,
      listPrice: 84000,
      salePrice: 58800,
      discountPct: 30,
      officialUrl: "https://rockfish-weatherwear.co.kr/product/bella-quilted-maryjanes-combi-pink/4025/",
      officialImg: "assets/official/sku_bella_quilted.jpg",
      officialSha: "98b8b67afde281f4759f11ea75817f6892e41cd2f88bbe22ccd668906373b225",
      editorialImg: "assets/studio/editorial/Q.webp",
      editorialSha: "85eecef1dbad3f0aa41186a156165b15afe23e615e1278751b66dbb438de0ac8",
      compImg: "assets/studio/comparison/Q_orig_vs_editorial.webp",
      unwornDetailImg: "assets/studio/editorial/QD.webp",
      unwornDetailSha: "a056d7036b82bc08a6258a01af3c237e8dff608b983bf182ddf4eedf1da80020",
      gate3aScore: 99,
      locationTitle: "Paris, Apartment Staircase (AI 연출)",
      locationSpec: "실내 라임스톤 계단 · 불투명 차콜 타이츠 · 더스티 핑크 벨벳",
      protectedRegions: "더스티 핑크 벨벳 어퍼 · 투톤 배색 스트랩 및 실버 버클 · 측면 크림 우븐 탭 · 다이아몬드 퀼팅 인솔(QD)",
      provenance: {
        eventNo: 12,
        timestampUtc: "2026-12-14T19:34:17.530358+00:00",
        initialCliStatus: "초기 CLI 호출 미기록 (unrecorded_pre_logger — 로그 도입 전 생성, 정품 원본 대조 및 우븐 탭 합성으로 입증)",
        actualGenStep: "Round 2 #32 (정품 우븐 탭 합성 · 산출 해시 확정)",
        actualGenTimestampUtc: "2026-12-14T11:11:49.546295+00:00",
        carryoverStep: "Round 3 #12 승계 (2026-12-14T13:06:19.128688+00:00)",
        actualRefs: [
          "최초 CLI --ref: 로그 도입 전 미기록 (unrecorded_pre_logger)",
          "R2 #32 정품 합성 원본: official-refs/sku_bella_quilted.jpg (98b8b67a…)"
        ],
        freezeStep: "Round 7 #12 (carryover_approved_freeze)",
        freezeTimestampUtc: "2026-12-14T19:34:17.530358+00:00",
        campaignAnchorNote: "최종 캠페인 세계관 기준점 Round 7 K01 (39c2f019…)",
        qdActualGenStep: "Round 6 #25 (nb3_mask_edit · 미착용 정물 인솔 전용)",
        qdActualGenTimestampUtc: "2026-12-14T18:36:18.764306+00:00",
        qdActualRefs: [
          "official-refs/sku_bella_quilted.jpg (98b8b67a…)",
          "media-masters/editorial/approved/Q_paris.png (85eecef1…) — K01 인물 참조 미사용"
        ],
        qdFreezeStep: "Round 7 #13 (carryover_approved_freeze · 2026-12-14T19:34:17.535883+00:00)",
        lineage: "Q: 초기호출 미기록 → R2#32 편집(11:11:49.546295Z) → R3#12 승계(13:06:19.128688Z) → R7#12 동결 / QD: R6#25 생성 → R7#13 동결",
        refs: [
          "official-refs/sku_bella_quilted.jpg (98b8b67a…)",
          "media-masters/editorial/approved/Q_paris.png (85eecef1…) [QD]"
        ],
        zoomPos: "54% 72%"
      },
      shortDescKo: "은은한 더스티 핑크 벨벳 어퍼와 다이아몬드 퀼팅 새틴 인솔의 메리제인 플랫.",
      careNoteKo: "벨벳의 은은한 광택과 퀼팅 인솔 보존을 위해 우천 시 수분 및 마찰을 피해 주세요.",
      rainBasisKo: "벨벳 텍스타일 어퍼 특성상 수분 얼룩 방지를 위해 Rain 큐레이션에서 자동 제외됩니다.",
      fabricSpec: "Upper: Velvet Textile / Insole: Diamond-Quilted Satin + Original Heel Label / Strap: Two-Tone Buckle + Hidden Elastic",
      sizes: ["230", "235", "240", "245", "250"],
      availSizeRatio: 1.0,
      edPriority: 0.92,
      excludeInRain: true,
      weatherMatch: { Cold: 0.35, Rain: 0.0, Cool: 0.95, Mild: 0.92, All: 0.90 },
      verifiedInternalMm: null,
      officialFitTip: "슬림한 핏으로 발볼이 넓거나 발등이 높은 경우 한 사이즈 크게 착용하시길 권장합니다 (공식몰 안내 기준).",
      storeAtpSim: {
        "230": { seongsu: { onHand: 3, reserved: 0, safety: 1, atp: 2 }, hannam: { onHand: 2, reserved: 0, safety: 1, atp: 1 } },
        "235": { seongsu: { onHand: 4, reserved: 1, safety: 1, atp: 2 }, hannam: { onHand: 3, reserved: 0, safety: 1, atp: 2 } },
        "240": { seongsu: { onHand: 2, reserved: 1, safety: 1, atp: 0 }, hannam: { onHand: 4, reserved: 0, safety: 1, atp: 3 } },
        "245": { seongsu: { onHand: 3, reserved: 0, safety: 1, atp: 2 }, hannam: { onHand: 2, reserved: 0, safety: 1, atp: 1 } },
        "250": { seongsu: { onHand: 2, reserved: 1, safety: 1, atp: 0 }, hannam: { onHand: 1, reserved: 0, safety: 1, atp: 0 } }
      },
      pdpGallery: [
        { img: "assets/official/sku_bella_quilted.jpg", label: "01 실제 정품 원본 (벨벳·인솔·우븐 라벨)", badge: "정품 원본 · OBSERVED", pos: "center center" },
        { img: "assets/studio/editorial/Q.webp", label: "02 실내 계단 착화 화보", badge: "AI 연출 이미지", pos: "center center" },
        { img: "assets/studio/editorial/QD.webp", label: "03 미착용 다이아몬드 퀼팅 인솔 디테일", badge: "AI 연출 이미지", pos: "center center" },
        { img: "assets/official/sku_bella_quilted.jpg", label: "04 투톤 스트랩·실버 버클·측면 탭 확대", badge: "정품 디테일 크롭", pos: "32% 52%", scale: 1.8 },
        { img: "assets/official/sku_bella_quilted.jpg", label: "05 슬림 블랙 아웃솔 비례", badge: "정품 아웃솔 크롭", pos: "50% 82%", scale: 1.65 },
        { img: "assets/studio/comparison/Q_orig_vs_editorial.webp", label: "06 정품 원본 대조 (착화 화보)", badge: "1:1 원본 대조", pos: "center center", wide: true },
        { img: "assets/studio/comparison/QD_orig_vs_detail_comparison.webp", label: "07 정품 인솔·버클 1:1 대조", badge: "1:1 인솔 대조", pos: "center center", wide: true }
      ]
    },
    {
      id: "R",
      productNo: 2115,
      nameEn: "[X GOYOWEAR] TRAIL RAINBOOTS",
      nameKo: "[X 고요웨어] 트레일 레인부츠",
      colour: "Ecru",
      category: "Rain Boots",
      isFootwear: true,
      listPrice: 165000,
      salePrice: 165000,
      discountPct: 0,
      officialUrl: "https://rockfish-weatherwear.co.kr/product/x-goyowear-trail-rainboots-ecru/2115/",
      officialImg: "assets/official/sku_original_rainboot.jpg",
      officialSha: "bbd77b54f66ce6d055cafe06a09f309b7e3f9190f3695d2e38e69bdfe8b30132",
      editorialImg: "assets/studio/editorial/R.webp",
      editorialSha: "83c88a86216ba82214a8698e8523f8010f132dc69350affefa28ecb0080604f7",
      compImg: "assets/studio/comparison/R_orig_vs_editorial.webp",
      gate3aScore: 97,
      locationTitle: "London, After the Rain (AI 연출)",
      locationSpec: "비 그친 런던 보도블록 · 에크루 러버 바디 · 딥 블랙 러그 솔",
      protectedRegions: "에크루 방수 러버 샤프트 · 측면 블랙 고어밴드 · 후면 웨빙 풀탭 · 텍스처드 머드가드 및 러그 솔",
      provenance: {
        eventNo: 15,
        timestampUtc: "2026-12-14T19:34:17.550612+00:00",
        actualGenStep: "Round 3 #19 (nb3_mask_edit)",
        actualGenTimestampUtc: "2026-12-14T13:15:25.323468+00:00",
        actualRefs: ["official-refs/sku_original_rainboot.jpg (bbd77b54…)", "Round 3 K01.png (fd0117a8…)"],
        freezeStep: "Round 7 #15 (carryover_approved_freeze)",
        freezeTimestampUtc: "2026-12-14T19:34:17.550612+00:00",
        campaignAnchorNote: "최종 캠페인 세계관 기준점 Round 7 K01 (39c2f019…)",
        lineage: "R3#19 생성 (2026-12-14T13:15:25Z) → R7#15 동결 승계 (19:34:17Z)",
        refs: ["official-refs/sku_original_rainboot.jpg (bbd77b54…)", "Round 3 K01.png (fd0117a8…)"],
        zoomPos: "52% 76%"
      },
      shortDescKo: "견고한 에크루 방수 러버 어퍼와 텍스처드 블랙 머드가드, 깊은 러그 아웃솔의 첼시 레인부츠.",
      careNoteKo: "방수 러버 바디와 측면 고어밴드 구조입니다. 우천 착용 후 마른 천으로 수분을 닦아 직사광선을 피해 그늘에서 보관해 주세요.",
      rainBasisKo: "방수 러버 어퍼·머드가드·러그 아웃솔이 확인된 정식 레인부츠(#2115)로 Rain 큐레이션의 유일한 검증 추천 모델입니다.",
      fabricSpec: "Upper: Waterproof Rubber + Side Elastic Gore / Guard: Textured Black Mudguard + Reinforced Toe Cap / Outsole: Deep Sculpted Lug",
      sizes: ["230–235", "240–245", "250–255"],
      availSizeRatio: 1.0,
      edPriority: 0.95,
      excludeInRain: false,
      weatherMatch: { Cold: 0.45, Rain: 1.0, Cool: 0.65, Mild: 0.50, All: 0.92 },
      verifiedInternalMm: null,
      officialFitTip: "하프 사이즈 통합 옵션(230–235 / 240–245 / 250–255)으로 운영됩니다. 첼시 고어밴드 구조로 양말 두께에 유연하게 대응합니다.",
      storeAtpSim: {
        "230–235": { seongsu: { onHand: 5, reserved: 1, safety: 1, atp: 3 }, hannam: { onHand: 4, reserved: 0, safety: 1, atp: 3 } },
        "240–245": { seongsu: { onHand: 6, reserved: 1, safety: 1, atp: 4 }, hannam: { onHand: 5, reserved: 1, safety: 1, atp: 3 } },
        "250–255": { seongsu: { onHand: 4, reserved: 0, safety: 1, atp: 3 }, hannam: { onHand: 3, reserved: 0, safety: 1, atp: 2 } }
      },
      pdpGallery: [
        { img: "assets/official/sku_original_rainboot.jpg", label: "01 실제 정품 측면·정면 원본", badge: "정품 원본 · OBSERVED", pos: "center center" },
        { img: "assets/studio/editorial/R.webp", label: "02 우천 직후 거리 착화 화보", badge: "AI 연출 이미지", pos: "center center" },
        { img: "assets/official/sku_original_rainboot.jpg", label: "03 에크루 러버 샤프트 & 고어밴드 확대", badge: "정품 디테일 크롭", pos: "26% 48%", scale: 1.8 },
        { img: "assets/official/sku_original_rainboot.jpg", label: "04 강화 토캡 & 텍스처드 머드가드", badge: "정품 머드가드 크롭", pos: "58% 66%", scale: 1.85 },
        { img: "assets/official/sku_original_rainboot.jpg", label: "05 딥 블랙 러그 아웃솔 치형", badge: "정품 러그솔 크롭", pos: "42% 74%", scale: 1.9 },
        { img: "assets/studio/editorial/R.webp", label: "06 젖은 노면 접지 반사광 디테일", badge: "AI 연출 이미지", pos: "50% 82%", scale: 1.4, wide: true },
        { img: "assets/studio/comparison/R_orig_vs_editorial.webp", label: "07 정품 원본 대비 1:1 실루엣 대조", badge: "1:1 원본 대조", pos: "center center", wide: true }
      ]
    },
    {
      id: "W",
      productNo: 4387,
      nameEn: "[X POLYTERU] WINTER CLOUDY BOOTS",
      nameKo: "[X 폴리테루] 윈터 클라우디 부츠",
      colour: "Black",
      category: "Winter Boots",
      isFootwear: true,
      listPrice: 187000,
      salePrice: 177600,
      discountPct: 5,
      officialUrl: "https://rockfish-weatherwear.co.kr/product/detail.html?product_no=4387",
      officialImg: "assets/official/sku_winter_cloudy_boot.jpg",
      officialSha: "3e49baf083f37ee323c5ac720d5b3a70f34800906e3ee2bc57fe3177cf25502f",
      editorialImg: "assets/studio/editorial/W.webp",
      editorialSha: "4506c55193982974ccf50c4a186ac8a0d2ef93d76b66017bbd239f6d9184ea95",
      compImg: "assets/studio/comparison/W_orig_vs_editorial.webp",
      gate3aScore: 96,
      locationTitle: "London, Old Record Shop (AI 연출)",
      locationSpec: "런던 독립 레코드숍 · 블랙 스웨이드 프린지 · 네이비&골드 협업 패치",
      protectedRegions: "블랙 스웨이드 어퍼 및 프린지 결 · 측면 폴리테루 협업 골드 패치 · 후면 루프 · 두툼한 플랫폼 솔",
      provenance: {
        eventNo: 11,
        timestampUtc: "2026-12-14T19:34:17.522848+00:00",
        actualGenStep: "Round 4 #23 (nb3_mask_edit)",
        actualGenTimestampUtc: "2026-12-14T15:43:44.705668+00:00",
        actualRefs: ["official-refs/sku_winter_cloudy_boot.jpg (3e49baf0…)", "Round 4 K01.png (e42b0938…)"],
        freezeStep: "Round 7 #11 (carryover_approved_freeze)",
        freezeTimestampUtc: "2026-12-14T19:34:17.522848+00:00",
        campaignAnchorNote: "최종 캠페인 세계관 기준점 Round 7 K01 (39c2f019…)",
        lineage: "R4#23 생성 (2026-12-14T15:43:44Z) → R7#11 동결 승계 (19:34:17Z)",
        refs: ["official-refs/sku_winter_cloudy_boot.jpg (3e49baf0…)", "Round 4 K01.png (e42b0938…)"],
        zoomPos: "50% 72%"
      },
      shortDescKo: "폴리테루 협업 패치와 방향성 있는 스웨이드 프린지, 두툼한 블랙 플랫폼의 윈터 부츠.",
      careNoteKo: "천연 스웨이드 및 프린지 소재 보호를 위해 폭우·적설 시 착용을 피하고 전용 브러시로 결을 정돈해 주세요.",
      rainBasisKo: "스웨이드 가죽 및 프린지 특성상 수분 이염·경화 방지를 위해 Rain 큐레이션에서 자동 제외됩니다.",
      fabricSpec: "Upper: Cow Suede + Collaboration Woven Patch / Detail: Fringe Skirt + Rear Loop / Outsole: Thick Black EVA Platform",
      sizes: ["230", "240", "250"],
      availSizeRatio: 1.0,
      edPriority: 0.96,
      excludeInRain: true,
      weatherMatch: { Cold: 0.96, Rain: 0.0, Cool: 0.60, Mild: 0.15, All: 0.88 },
      verifiedInternalMm: null,
      officialFitTip: "정사이즈 기준 여유 있는 윈터 부츠 라스트입니다 (10mm 단위: 230 / 240 / 250).",
      storeAtpSim: {
        "230": { seongsu: { onHand: 2, reserved: 0, safety: 1, atp: 1 }, hannam: { onHand: 3, reserved: 0, safety: 1, atp: 2 } },
        "240": { seongsu: { onHand: 3, reserved: 1, safety: 1, atp: 1 }, hannam: { onHand: 3, reserved: 1, safety: 1, atp: 1 } },
        "250": { seongsu: { onHand: 2, reserved: 1, safety: 1, atp: 0 }, hannam: { onHand: 2, reserved: 0, safety: 1, atp: 1 } }
      }
    },
    {
      id: "F",
      productNo: 4110,
      nameEn: "BELLA FUR MARYJANES",
      nameKo: "벨라 퍼 메리제인",
      colour: "Black",
      category: "Mary Janes",
      isFootwear: true,
      listPrice: 94000,
      salePrice: 65800,
      discountPct: 30,
      officialUrl: "https://rockfish-weatherwear.co.kr/product/detail.html?product_no=4110",
      officialImg: "assets/official/sku_bella_maryjane.jpg",
      officialSha: "b77e9aaeaba079a349c6254220e0cb7bb8b01f9c8a9c7f08ecca1cac074594a7",
      editorialImg: "assets/studio/editorial/F.webp",
      editorialSha: "74362e2bce41d8d33f759c8bf180e473105d18320b29ffe9b406d03b659558fc",
      compImg: "assets/studio/comparison/F_orig_vs_editorial.webp",
      gate3aScore: 96,
      locationTitle: "Kyoto, Winter Bookshop (AI 연출)",
      locationSpec: "교토의 조용한 겨울 서점 · 짧은 블랙 퍼 어퍼 · 실버 버클 & 토 리본",
      protectedRegions: "단모 블랙 퍼 외곽 · 단일 인스텝 스트랩 및 실버 버클 · 앞코 미니 리본 · 측면 우븐 탭",
      provenance: {
        eventNo: 14,
        timestampUtc: "2026-12-14T19:34:17.543927+00:00",
        actualGenStep: "Round 5 #26 (nb3_mask_edit)",
        actualGenTimestampUtc: "2026-12-14T17:06:50.519411+00:00",
        actualRefs: [
          "official-refs/sku_bella_maryjane.jpg (b77e9aae…)",
          "official-refs/sku_cat_beanie.jpg (767a0785…)",
          "official-refs/sku_brushed_gloves.jpg (ffd8fad4…)",
          "Round 5 K01.png (52e61e35…)"
        ],
        freezeStep: "Round 7 #14 (carryover_approved_freeze)",
        freezeTimestampUtc: "2026-12-14T19:34:17.543927+00:00",
        campaignAnchorNote: "최종 캠페인 세계관 기준점 Round 7 K01 (39c2f019…)",
        lineage: "R5#26 생성 (2026-12-14T17:06:50Z) → R7#14 동결 승계 (19:34:17Z)",
        refs: [
          "official-refs/sku_bella_maryjane.jpg (b77e9aae…)",
          "official-refs/sku_cat_beanie.jpg (767a0785…)",
          "official-refs/sku_brushed_gloves.jpg (ffd8fad4…)",
          "Round 5 K01.png (52e61e35…)"
        ],
        zoomPos: "52% 76%"
      },
      shortDescKo: "부드러운 단모 블랙 퍼와 슬림 스트랩, 앞코 미니 리본이 어우러진 겨울 메리제인.",
      careNoteKo: "퍼 소재 특성상 우천 시 착용을 피해 주시고 오염 시 부드러운 브러시로 결 방향을 따라 정돈해 주세요.",
      rainBasisKo: "단모 퍼 외피 보호를 위해 Rain 큐레이션에서 자동 제외됩니다.",
      fabricSpec: "Upper: Short Pile Faux Fur / Detail: Slim Instep Strap + Silver Buckle + Toe Bow + Woven Tag / Outsole: Rubber",
      sizes: ["230", "235", "240", "245", "250"],
      availSizeRatio: 1.0,
      edPriority: 0.95,
      excludeInRain: true,
      weatherMatch: { Cold: 0.65, Rain: 0.0, Cool: 1.0, Mild: 0.45, All: 0.86 },
      verifiedInternalMm: null,
      officialFitTip: "내부 퍼 안감 두께를 고려하여 두꺼운 양말 착용 시 반 사이즈 업을 권장합니다.",
      storeAtpSim: {
        "230": { seongsu: { onHand: 3, reserved: 0, safety: 1, atp: 2 }, hannam: { onHand: 3, reserved: 0, safety: 1, atp: 2 } },
        "235": { seongsu: { onHand: 3, reserved: 1, safety: 1, atp: 1 }, hannam: { onHand: 2, reserved: 0, safety: 1, atp: 1 } },
        "240": { seongsu: { onHand: 4, reserved: 1, safety: 1, atp: 2 }, hannam: { onHand: 4, reserved: 1, safety: 1, atp: 2 } },
        "245": { seongsu: { onHand: 2, reserved: 0, safety: 1, atp: 1 }, hannam: { onHand: 2, reserved: 0, safety: 1, atp: 1 } },
        "250": { seongsu: { onHand: 2, reserved: 1, safety: 1, atp: 0 }, hannam: { onHand: 2, reserved: 0, safety: 1, atp: 1 } }
      }
    },
    {
      id: "H",
      productNo: 4011,
      nameEn: "HAYDEN CLOG",
      nameKo: "헤이든 클로그",
      colour: "Cream",
      category: "Sneakers & Clogs",
      isFootwear: true,
      listPrice: 58000,
      salePrice: 58000,
      discountPct: 0,
      officialUrl: "https://rockfish-weatherwear.co.kr/product/hayden-clog-cream/4011/category/596/display/1/",
      officialImg: "assets/official/sku_classic_rainboot.jpg",
      officialSha: "7b8cdca9bd00b25ccb6e8f232b7bdfafd3ce6fe9764149522c8ee7f943dc95ff",
      editorialImg: "assets/studio/editorial/H.webp",
      editorialSha: "b4bef6442e1113587fcccac6795c602dda6b5c66ec6e4490087e0374a2754958",
      compImg: "assets/studio/comparison/H_orig_vs_editorial.webp",
      gate3aScore: 97,
      locationTitle: "Copenhagen, Studio Morning (AI 연출)",
      locationSpec: "코펜하겐 세라믹 스튜디오 · 매트 크림 일체형 클로그 · 오블리크 토",
      protectedRegions: "매트 크림 무공 일체형 갑피 · 오블리크 라운드 토 비례 · 오픈 힐 슬립온 라인 · 곡면 아웃솔",
      provenance: {
        eventNo: 16,
        timestampUtc: "2026-12-14T19:34:17.558026+00:00",
        actualGenStep: "Round 2 #44 → #56 → #61 (울 니트 텍스처 복원)",
        actualGenTimestampUtc: "2026-12-14T11:31:36.845071+00:00",
        actualRefs: ["official-refs/sku_classic_rainboot.jpg [Hayden Clog #4011] (7b8cdca9…)", "Round 2 K01.png (92638e52…)"],
        freezeStep: "Round 7 #16 (carryover_approved_freeze)",
        freezeTimestampUtc: "2026-12-14T19:34:17.558026+00:00",
        campaignAnchorNote: "최종 캠페인 세계관 기준점 Round 7 K01 (39c2f019…)",
        lineage: "R2#44→#61 생성 (2026-12-14T11:31:36Z) → R7#16 동결 승계 (19:34:17Z)",
        refs: ["official-refs/sku_classic_rainboot.jpg [Hayden Clog #4011] (7b8cdca9…)", "Round 2 K01.png (92638e52…)"],
        zoomPos: "50% 78%"
      },
      shortDescKo: "절제된 오블리크 라운드 토와 매트 크림 일체형 몰드로 완성한 경량 슬립온 클로그.",
      careNoteKo: "발뒤꿈치가 열린 오픈 힐 슬립온 구조이므로 빗길 보행 시 뒤축 유입 및 미끄러짐 방지를 위해 건조한 실내외 착화를 권장하며, 직사광선 고온 방치를 피해 주세요.",
      rainBasisKo: "일체형 몰드이나 뒤축이 개방된 오픈 힐 구조로 우천 거리 보행용 정식 레인슈즈가 아니므로 Rain 큐레이션에서 제외됩니다.",
      fabricSpec: "Body: One-Piece Molded Matte Cream EVA-Blend / Toe: Oblique Round Silhouette / Heel: Open Slip-on",
      sizes: ["230", "240", "250"],
      availSizeRatio: 1.0,
      edPriority: 0.80,
      excludeInRain: true,
      weatherMatch: { Cold: 0.15, Rain: 0.0, Cool: 0.62, Mild: 0.88, All: 0.82 },
      verifiedInternalMm: null,
      officialFitTip: "오픈 힐 슬립온 구조로 발등이 높으신 경우 한 사이즈 여유 있게 선택하시면 편안합니다 (10mm 단위: 230 / 240 / 250).",
      storeAtpSim: {
        "230": { seongsu: { onHand: 5, reserved: 0, safety: 1, atp: 4 }, hannam: { onHand: 4, reserved: 0, safety: 1, atp: 3 } },
        "240": { seongsu: { onHand: 6, reserved: 1, safety: 1, atp: 4 }, hannam: { onHand: 5, reserved: 0, safety: 1, atp: 4 } },
        "250": { seongsu: { onHand: 4, reserved: 0, safety: 1, atp: 3 }, hannam: { onHand: 3, reserved: 0, safety: 1, atp: 2 } }
      }
    },
    {
      id: "S",
      productNo: 3793,
      nameEn: "BLISS HEEL STRING SNEAKERS",
      nameKo: "블리스 힐 스트링 스니커즈",
      colour: "Beige",
      category: "Sneakers & Clogs",
      isFootwear: true,
      listPrice: 119000,
      salePrice: 113000,
      discountPct: 5,
      officialUrl: "https://rockfish-weatherwear.co.kr/product/detail.html?product_no=3793",
      officialImg: "assets/official/sku_bliss_sneaker.jpg",
      officialSha: "5bf4e1ef73ab9710602bb10a7c517281db25cc09a96af0c019b069e8f463d926",
      editorialImg: "assets/studio/editorial/S.webp",
      editorialSha: "acc0026c11a3e4b8f1a2b3245507359371bdc93f06ff87dc9581d5a07423b646",
      compImg: "assets/studio/comparison/S_orig_vs_editorial.webp",
      gate3aScore: 96,
      locationTitle: "Tokyo, Concrete Gallery (AI 연출)",
      locationSpec: "도쿄 미니멀 콘크리트 갤러리 · 샴페인 베이지 레이어드 패널 · 오픈 아치 솔",
      protectedRegions: "베이지 레이어드 어퍼 패널 · 오픈 아치형 그레이 솔 · 후면 단일 드로우코드 및 스토퍼 1개",
      provenance: {
        eventNo: 17,
        timestampUtc: "2026-12-14T19:34:17.565054+00:00",
        actualGenStep: "Round 5 #28 (nb3_mask_edit)",
        actualGenTimestampUtc: "2026-12-14T17:07:18.427926+00:00",
        actualRefs: ["official-refs/sku_bliss_sneaker.jpg (5bf4e1ef…)", "Round 5 K01.png (52e61e35…)"],
        freezeStep: "Round 7 #17 (carryover_approved_freeze)",
        freezeTimestampUtc: "2026-12-14T19:34:17.565054+00:00",
        campaignAnchorNote: "최종 캠페인 세계관 기준점 Round 7 K01 (39c2f019…)",
        lineage: "R5#28 생성 (2026-12-14T17:07:18Z) → R7#17 동결 승계 (19:34:17Z)",
        refs: ["official-refs/sku_bliss_sneaker.jpg (5bf4e1ef…)", "Round 5 K01.png (52e61e35…)"],
        zoomPos: "50% 76%"
      },
      shortDescKo: "조형적인 오픈 아치형 아웃솔과 후면 스트링 스토퍼 디테일의 발레코어 테크 스니커즈.",
      careNoteKo: "메쉬·패브릭 배색 스니커즈 특성상 우천 시 오염 방지를 위해 건조한 노면 착용을 권장합니다.",
      rainBasisKo: "패브릭·메쉬 배색 갑피 오염 방지를 위해 Rain 큐레이션에서 자동 제외됩니다.",
      fabricSpec: "Upper: Layered Technical Mesh & Synthetic Leather / Heel: Drawcord + Stopper / Outsole: Sculpted Open-Arch Sole",
      sizes: ["230", "235", "240", "245", "250"],
      availSizeRatio: 1.0,
      edPriority: 0.93,
      excludeInRain: true,
      weatherMatch: { Cold: 0.30, Rain: 0.0, Cool: 0.88, Mild: 1.0, All: 0.85 },
      verifiedInternalMm: null,
      officialFitTip: "정사이즈 착용 권장. 힐 스트링 스토퍼로 발목 뒤축 피팅감을 미세 조절할 수 있습니다.",
      storeAtpSim: {
        "230": { seongsu: { onHand: 3, reserved: 0, safety: 1, atp: 2 }, hannam: { onHand: 3, reserved: 0, safety: 1, atp: 2 } },
        "235": { seongsu: { onHand: 4, reserved: 0, safety: 1, atp: 3 }, hannam: { onHand: 3, reserved: 0, safety: 1, atp: 2 } },
        "240": { seongsu: { onHand: 4, reserved: 1, safety: 1, atp: 2 }, hannam: { onHand: 4, reserved: 0, safety: 1, atp: 3 } },
        "245": { seongsu: { onHand: 3, reserved: 0, safety: 1, atp: 2 }, hannam: { onHand: 2, reserved: 0, safety: 1, atp: 1 } },
        "250": { seongsu: { onHand: 2, reserved: 0, safety: 1, atp: 1 }, hannam: { onHand: 2, reserved: 0, safety: 1, atp: 1 } }
      }
    },
    {
      id: "G",
      productNo: 4537,
      nameEn: "STRIPE BRUSHED SCARF & GLOVES SET",
      nameKo: "스트라이프 브러시드 머플러 & 글러브 세트",
      colour: "Navy",
      category: "Accessories",
      isFootwear: false,
      listPrice: 101000,
      salePrice: 70700,
      discountPct: 30,
      officialUrl: "https://rockfish-weatherwear.co.kr/product/detail.html?product_no=4537",
      officialImg: "assets/official/sku_brushed_gloves.jpg",
      officialSha: "ffd8fad482cdf5ad7e8a70a690fa165dbe0cee6ba16ff2f3e32ac530e968fe5a",
      editorialImg: "assets/studio/editorial/G.webp",
      editorialSha: "9c7a6cea8f28a5f981a8826f641cbaa68665a739545762d54fd206ee22f31933",
      compImg: "assets/studio/comparison/G_orig_vs_editorial.webp",
      gate3aScore: 99,
      locationTitle: "Seoul, Winter Café (AI 연출)",
      locationSpec: "서울 겨울 창가 카페 · 네이비·브라운·페일블루 스트라이프 · 정품 우븐 라벨 보존",
      protectedRegions: "네이비·브라운·페일블루·크림 스트라이프 배색 순서 · 머플러 및 벙어리 미튼 각각의 사각 우븐 라벨 패치 · 헤어리 브러시드 기모 결",
      provenance: {
        eventNo: 18,
        timestampUtc: "2026-12-14T19:34:17.571695+00:00",
        initialCliStatus: "초기 CLI 호출 미기록 (unrecorded_pre_logger — 로그 도입 전 생성, R2 #36 우븐 패치 정품 합성으로 입증)",
        actualGenStep: "Round 2 #36 (정품 우븐 패치 보존 합성 · 산출 해시 확정)",
        actualGenTimestampUtc: "2026-12-14T11:13:09.240749+00:00",
        carryoverStep: "Round 2 #37 참조 선언 (2026-12-14T11:13:09.252286+00:00)",
        actualRefs: [
          "최초 CLI --ref: 로그 도입 전 미기록 (unrecorded_pre_logger)",
          "R2 #36 정품 합성 원본: official-refs/sku_brushed_gloves.jpg (ffd8fad4…)",
          "R2 #37 선언 참조(11:13:09.252286Z): official-refs/sku_cat_beanie.jpg (767a0785…) + Round 2 K01.png (92638e52…)"
        ],
        freezeStep: "Round 7 #18 (carryover_approved_freeze)",
        freezeTimestampUtc: "2026-12-14T19:34:17.571695+00:00",
        campaignAnchorNote: "최종 캠페인 세계관 기준점 Round 7 K01 (39c2f019…)",
        lineage: "초기호출 미기록 → R2#36 패치합성(11:13:09.240749Z) → R2#37 선언(11:13:09.252286Z) → R7#18 동결(19:34:17.571695Z)",
        refs: [
          "official-refs/sku_brushed_gloves.jpg (ffd8fad4…)",
          "official-refs/sku_cat_beanie.jpg (767a0785…)"
        ],
        zoomPos: "48% 58%"
      },
      shortDescKo: "공식몰 단독 구성. 헤어리한 브러시드 텍스처의 스트라이프 머플러와 벙어리 미튼 장갑 세트.",
      careNoteKo: "브러시드 니트 기모 보존을 위해 드라이클리닝을 권장하며 우천 시 물기 노출을 피해 주세요.",
      rainBasisKo: "브러시드 니트 기모 수분 손상 방지를 위해 Rain 큐레이션에서 자동 제외됩니다.",
      fabricSpec: "Set: Brushed Stripe Scarf + Matching Buttoned Mittens / Label: Authentic Rectangular Dark Woven Label on Both Pieces",
      sizes: ["FREE"],
      availSizeRatio: 1.0,
      edPriority: 0.91,
      excludeInRain: true,
      weatherMatch: { Cold: 0.88, Rain: 0.0, Cool: 0.50, Mild: 0.10, All: 0.87 },
      verifiedInternalMm: null,
      officialFitTip: "FREE 단일 사이즈 상품입니다 (머플러 + 벙어리 미튼 2종 세트 구성).",
      storeAtpSim: {
        "FREE": { seongsu: { onHand: 7, reserved: 1, safety: 1, atp: 5 }, hannam: { onHand: 6, reserved: 1, safety: 1, atp: 4 } }
      }
    },
    {
      id: "B",
      productNo: 4371,
      nameEn: "STRIPE BRUSHED CAT BEANIE",
      nameKo: "스트라이프 브러시드 캣 비니",
      colour: "Charcoal",
      category: "Accessories",
      isFootwear: false,
      listPrice: 62000,
      salePrice: 55800,
      discountPct: 10,
      officialUrl: "https://rockfish-weatherwear.co.kr/product/stripe-brushed-cat-beanie-charcoal/4371/category/230/display/1/",
      officialImg: "assets/official/sku_cat_beanie.jpg",
      officialSha: "767a07851764c0fcd41f2447e51634fbb93ce66439f917accb233accc98bc631",
      editorialImg: "assets/studio/editorial/B.webp",
      editorialSha: "2c3281da8698f23dba5e2f2cc6b1d9952ead476dcb468eede6ea17e68820a89d",
      compImg: "assets/studio/comparison/B_orig_vs_editorial.webp",
      gate3aScore: 98,
      locationTitle: "Edinburgh, Window Portrait (AI 연출)",
      locationSpec: "에든버러 새시 윈도우 · 차콜 스트라이프 브러시드 니트 · 캣 이어 & 이어플랩 끈",
      protectedRegions: "고양이 두 귀 코너 니트 실루엣 · 차콜 접단 리브 및 스트라이프 편직 · 양측 이어플랩과 브레이드 스트링 · 측면 소형 우븐 탭 (전면 임의 라벨 생성 금지)",
      provenance: {
        eventNo: 19,
        timestampUtc: "2026-12-14T19:34:17.578715+00:00",
        actualGenStep: "Round 2 #38 nb3_mask_edit(전면 정리 · 11:13:40.263980Z → d05354a1…) → Round 2 #39 perspective_composite(정품 측면 탭 합성 · 산출 해시 확정)",
        actualGenTimestampUtc: "2026-12-14T11:13:41.582826+00:00",
        carryoverStep: "Round 3 #15 승계 (2026-12-14T13:06:19.177412+00:00)",
        actualRefs: [
          "R2 #38 nb3_mask_edit(11:13:40.263980+00:00): official-refs/sku_cat_beanie.jpg (767a0785…) + Round 2 K01.png (92638e52…) → d05354a1…",
          "R2 #39 perspective_composite(11:13:41.582826+00:00): 직전 d05354a1… + official-refs/sku_cat_beanie.jpg (767a0785…) 측면 탭 합성 → 2c3281da…"
        ],
        freezeStep: "Round 7 #19 (round6_freeze_carryover)",
        freezeTimestampUtc: "2026-12-14T19:34:17.578715+00:00",
        campaignAnchorNote: "최종 캠페인 세계관 기준점 Round 7 K01 (39c2f019…)",
        lineage: "R2#38 nb3_mask_edit(11:13:40.263980Z, d05354a1…) → R2#39 perspective_composite(11:13:41.582826Z, 2c3281da…) → R3#15 승계(13:06:19.177412Z) → R7#19 동결(19:34:17.578715Z)",
        refs: [
          "official-refs/sku_cat_beanie.jpg (767a0785…)",
          "Round 2 K01.png (92638e52…) [R2 #38 참조]"
        ],
        zoomPos: "50% 34%"
      },
      shortDescKo: "자연스럽게 잡히는 두 귀 실루엣과 보온 이어플랩 스트링을 갖춘 브러시드 니트 비니.",
      careNoteKo: "니트 조직 늘어남 및 기모 손상 방지를 위해 드라이클리닝을 권장하며 비·눈 노출 시 마른 수건으로 가볍게 눌러 건조해 주세요.",
      rainBasisKo: "브러시드 니트 모자 수분 변형 방지를 위해 Rain 큐레이션에서 자동 제외됩니다.",
      fabricSpec: "Crown & Cuff: Charcoal Stripe Brushed Knit / Detail: Cat-Ear Crown Corners + Ear Flaps + Braided Ties + Side Woven Tab",
      sizes: ["FREE"],
      availSizeRatio: 1.0,
      edPriority: 0.90,
      excludeInRain: true,
      weatherMatch: { Cold: 0.91, Rain: 0.0, Cool: 0.52, Mild: 0.10, All: 0.86 },
      verifiedInternalMm: null,
      officialFitTip: "FREE 단일 사이즈 니트 비니입니다.",
      storeAtpSim: {
        "FREE": { seongsu: { onHand: 6, reserved: 1, safety: 1, atp: 4 }, hannam: { onHand: 5, reserved: 0, safety: 1, atp: 4 } }
      }
    }
  ],

  keyframes: [
    {
      id: "K01",
      frames: "0–71 (3.0s)",
      seekSec: 0.0,
      title: "Wide — Ready to Leave",
      descKo: "외출 채비를 마친 뮤즈가 일어설 듯 몸을 살짝 기울였다가, 눈을 부드럽게 뜬 채 귀를 기울이는 흰 고양이를 바라보며 멈추는 오프닝 (Take 2 고정).",
      img: "assets/studio/keyframes/K01.webp",
      sha256: "39c2f019b7256b159f5a9dedd5d014a2b17e34ce06e1f947a80c0dd3ce8150aa",
      score: 97,
      klingGenId: "AU3IM4txJoxDKcHQ3T9MmRjw0e2hO8jkfJ6DEWPOvCQqsvO7LqPEzVQ_zmGTVrM0XRiipHX2",
      klingUrl: "https://v15-kling.klingai.com/klingai-stream-sgp/kling/agent/d324b285520c35c143cdaa59abccdf54_c2pa_b1523d31d00060e0aed8c866.mp4?x-kcdn-pid=112372"
    },
    {
      id: "K02",
      frames: "72–155 (3.5s)",
      seekSec: 3.05,
      title: "Overhead — Paw & Burgundy Loop",
      descKo: "RANSAC 배경 고정(카메라 변위 0.01px) 아래 흰 고양이의 앞발이 버건디 실 고리를 살며시 누른 뒤 이완하며, G 머플러·미튼 우븐 라벨이 선명히 유지되는 컷.",
      img: "assets/studio/keyframes/K02.webp",
      sha256: "1bd4a102d1e00bab0089d9789e2000e8c97991338c46b31b6fdfe9b5b673f893",
      score: 98,
      klingGenId: "AdHAXyB6GxXFzGJDx1PeGluOhW4l8dePHnb4bgctAzMYo1dQwinEGm7HGhgHNOKbx8c_gF16",
      klingUrl: "https://v15-kling.klingai.com/klingai-stream-sgp/kling/agent/0b7dde046fdb7d846f066798ee61d947_c2pa_b6a1f50f3e9a7d19cc4b9e1c.mp4?x-kcdn-pid=112372"
    },
    {
      id: "K03",
      frames: "156–251 (4.0s)",
      seekSec: 6.55,
      title: "Match Cut — Curly Fur Boot & Satin Ribbon",
      descKo: "무팬(Zero-pan) 실 고리 중심에서 오크 바닥에 100% 평탄 접지된 C 부츠 사틴 리본 매듭(중심 거리 15.02px ≤ 16px)으로 직결되는 그래픽 매치컷.",
      img: "assets/studio/keyframes/K03.webp",
      sha256: "dabdf9dc40db93309d2fb8880f51593d797855b4f8aca9d378156f0f11c26dd9",
      score: 97,
      klingGenId: "AasGvAycnN11R6_91wVokJ86tP7um8xL-09ky1rOGz1z95v61OyJzLzChopHfTSzEIgf_Zf2",
      klingUrl: "https://v15-kling.klingai.com/klingai-stream-sgp/kling/agent/42f70660b45a7e1a7f063a7e2a806193_c2pa_fda606ebbbcc188610122ed2.mp4?x-kcdn-pid=112372"
    },
    {
      id: "K04",
      frames: "252–359 (4.5s)",
      seekSec: 10.55,
      title: "Portrait — Quiet Smile in Cat Beanie",
      descKo: "카메라를 의식하지 않은 3/4 시선 그대로 자연스러운 눈 깜빡임과 옅은 미소가 번지는 클로즈업.",
      img: "assets/studio/keyframes/K04.webp",
      sha256: "ff1cf4e4bb2273c2808e0680ebaf866b2853f2dc09bd229da41e4949cccde117",
      score: 98,
      klingGenId: "Afcc2PZP-EreYNW6hl_7sVBcROV2WPn_CwH4ltaaMmxGS-OxSNjeokDUt2vLSr1Sx-SXPobl",
      klingUrl: "https://v15-kling.klingai.com/klingai-stream-sgp/kling/agent/e32f419d60f2ca1c68033aa8a4215938_c2pa_d3fd542f003f250b866d3b5e.mp4?x-kcdn-pid=112372"
    },
    {
      id: "K05",
      frames: "360–455 (4.0s)",
      seekSec: 15.05,
      title: "Close-Up — Eyes Closing into Sleep",
      descKo: "RANSAC 배경 고정(scale 0.99995 · 실뭉치 변위 1.83px) 상태에서 고양이의 두 눈꺼풀이 완전히 감기며 평온한 수면으로 이어지는 클로즈업.",
      img: "assets/studio/keyframes/K05.webp",
      sha256: "3fd627b4a52ab97c981b32f59e944471595cd2700635fba544b3590c17aaddef",
      score: 98,
      klingGenId: "AXzQRrzU1AAGaKHLf5KW17FYtJhjinzSmBZh9DpITwkFOpKr9btGlijE2OY1PWgv5MQVM_vO",
      klingUrl: "https://v15-kling.klingai.com/klingai-stream-sgp/kling/agent/67f39a0380a325486623554f2f2c5ec8_c2pa_4dc69b2f8f5ba684e25485ca.mp4?x-kcdn-pid=112372"
    },
    {
      id: "K06",
      frames: "456–575 (5.0s)",
      seekSec: 19.05,
      title: "End Diptych — One More Minute",
      descKo: "좌측 1120px 라이브 필름과 우측 800px 오프화이트 페이퍼 콜라주·정품 C 누끼가 겹침 0px로 결합되는 엔드프레임.",
      img: "assets/studio/keyframes/K06.webp",
      sha256: "e3df586d60a269c4f60de6563640e72d3eaf979d66df0cf4672ff54419008c2f",
      score: 97,
      klingGenId: "Af1fbI3NhDcD8XCptdZ2di7h8IB4YuDbToUe9bIFxP0A38k9cCcKQO2MgNdaaAPw05OEmuQO",
      klingUrl: "https://v15-kling.klingai.com/klingai-stream-sgp/kling/agent/8d32277cc3bf867a81c12f0550f17037_c2pa_cd1b2118962b7e886ca0621a.mp4?x-kcdn-pid=112372"
    }
  ],

  officialBanners: [
    { id: "B1", label: "현행 공식 배너 01 (1920×945)", dims: "1920×945", ratio: "1920 / 945", img: "assets/official/official_banner_1.jpg", sha256: "cbc8c326cbf54b0d018c11e2a6552463121a835a839f5259b9377a8869aaed40" },
    { id: "B2", label: "현행 공식 배너 02 (1920×945)", dims: "1920×945", ratio: "1920 / 945", img: "assets/official/official_banner_2.jpg", sha256: "6cdfa788c8cdb68d9abd8d1c7450ce2f965880689194a553eccb1cf18bd5d5bd" },
    { id: "B3", label: "현행 공식 배너 03 (1920×945)", dims: "1920×945", ratio: "1920 / 945", img: "assets/official/official_banner_3.jpg", sha256: "5cf5837a89750387aba86d5fb6296793449c87b4c273e417ae3ec42599402dbb" },
    { id: "B4", label: "현행 서브 디프틱 (1920×851 · 전폭 보기 지원)", dims: "1920×851", ratio: "1920 / 851", img: "assets/official/official_sub_diptych.jpg", sha256: "2dbbb93dfea2c0b601cde0785fbe03193d4b8e7d2fc71d563a2c3333749c8914" }
  ],

  socialLocalization: {
    kr: {
      langAttr: "ko",
      marketName: "Korea (KR · Pretendard)",
      mainCopy: "끈은 다 맸는데, 고양이가 잠들었다.",
      subCopy: "포근한 컬리 퍼와 사틴 리본으로 완성하는 겨울.",
      assets: [
        { label: "피드 (1080×1350)", ratio: "4 / 5", img: "assets/studio/social/kr/feed_1080x1350.webp" },
        { label: "숏폼 (1080×1920)", ratio: "9 / 16", img: "assets/studio/social/kr/shortform_1080x1920.webp" },
        { label: "정사각 상품 (1080×1080)", ratio: "1 / 1", img: "assets/studio/social/kr/square_1080x1080.webp" },
        { label: "브랜드 와이드 (1920×1080)", ratio: "16 / 9", img: "assets/studio/social/kr/wide_1920x1080.webp" }
      ]
    },
    jp: {
      langAttr: "ja",
      marketName: "Japan (JP · Noto Sans JP)",
      mainCopy: "靴ひもを結んだら、猫が眠ってしまった。",
      subCopy: "ふんわりとしたファーとサテンリボンで、冬の足もとにぬくもりを。",
      assets: [
        { label: "フィード (1080×1350)", ratio: "4 / 5", img: "assets/studio/social/jp/feed_1080x1350.webp" },
        { label: "ショート (1080×1920)", ratio: "9 / 16", img: "assets/studio/social/jp/shortform_1080x1920.webp" },
        { label: "スクエア (1080×1080)", ratio: "1 / 1", img: "assets/studio/social/jp/square_1080x1080.webp" },
        { label: "ワイド (1920×1080)", ratio: "16 / 9", img: "assets/studio/social/jp/wide_1920x1080.webp" }
      ]
    },
    cn: {
      langAttr: "zh-CN",
      marketName: "China (CN · Noto Sans SC)",
      mainCopy: "鞋带系好了，猫却睡着了。",
      subCopy: "柔软的卷绒与缎带细节，为冬日脚步添一份暖意。",
      assets: [
        { label: "信息流 (1080×1350)", ratio: "4 / 5", img: "assets/studio/social/cn/feed_1080x1350.webp" },
        { label: "竖版短视频 (1080×1920)", ratio: "9 / 16", img: "assets/studio/social/cn/shortform_1080x1920.webp" },
        { label: "方形商品卡 (1080×1080)", ratio: "1 / 1", img: "assets/studio/social/cn/square_1080x1080.webp" },
        { label: "宽幅横版 (1920×1080)", ratio: "16 / 9", img: "assets/studio/social/cn/wide_1920x1080.webp" }
      ]
    }
  },

  models3d: [
    {
      id: "rf_bella_combi_pink_l0",
      title: "BELLA QUILTED MARYJANES — COMBI PINK (L0)",
      accuracy: "L0 · 단일 정품 사진 기반 외관 비례 연구 (내부 실측 및 제품 공차 보증 아님)",
      bytes: 1677720,
      lodsText: "LOD0: 14,000 tris · LOD1: 7,114 tris · LOD2: 3,666 tris · 2K(2048px) 압축 UV 텍스처 3종 내장",
      parts: "정품 동일 우하향(뒤꿈치 좌상→앞코 우하) 쌍 배치, 중공 메리제인 벨벳 쉘, 실측비례 보정 2K 퀼팅+유니언잭 인솔(UV), 투톤 돌출 스트랩(+2.0mm 양각), 실버 버클·핀, 2K 크림 우븐 탭(UV), 내측 케어택",
      note: "정품 원본(#4025)과 동일한 우하향 3/4 투영 축으로 정렬해 측면 크림 우븐 라벨·실버 버클·왜곡 없는 유니언잭 힐 패치와 3D 다이아몬드 퀼팅 인솔을 1:1 대조할 수 있는 L0 샘플입니다 (쌍 배치 외곽 27.4×27.9×5.7 cm · 편족 실측 보증 아님).",
      compareImg: "assets/studio/3d-renders/Q_official_vs_blender_l0.webp",
      compareCaption: "정품 원본(#4025) vs Blender 5.2 LTS 동일 우하향 3/4 투영 L0 렌더 (2K 압축 텍스처 · 우븐 탭 · 버클 · 퀼팅 인솔 대조)"
    },
    {
      id: "rf_trail_ecru_l0",
      title: "TRAIL RAINBOOTS — ECRU (L0)",
      accuracy: "L0 · 단일 정품 사진 기반 외관 비례 연구 (내부 실측 및 제품 공차 보증 아님)",
      bytes: 1104736,
      lodsText: "LOD0: 15,624 tris · LOD1: 7,821 tris · LOD2: 3,918 tris · 2K(2048px) 압축 UV 텍스처 4종 내장",
      parts: "우측향 3/4 에크루 러버 샤프트(2K UV), 에크루 U-웰트 마감 블랙 리브 고어밴드(2K UV), 패턴 내피(2K UV), 돌출 턱 없는 밀착 라운드 토캡·머드가드(2K UV), 아치 브리지 일체형 코만도 러그 아웃솔",
      note: "정품 원본(#2115)과 동일한 우측향 3/4 구도에서 갑피 곡면에 밀착된 라운드 토캡과 일체형 코만도 러그 아웃솔, U-웰트 리브 고어밴드를 구현한 L0 샘플입니다 (쌍 배치 외곽 36.3×22.4×20.9 cm · 편족 실측 보증 아님).",
      compareImg: "assets/studio/3d-renders/R_official_vs_blender_l0.webp",
      compareCaption: "정품 원본(#2115) vs Blender 5.2 LTS 동일 우측향 3/4 투영 L0 렌더 (2K 압축 텍스처 · 밀착 토캡 · 일체형 코만도 러그솔 대조)"
    },
    {
      id: "seongsu_2f_concept_l0",
      title: "SEONGSU FLAGSHIP 2F — 공통 평면 L0 공간 모델",
      accuracy: "SIMULATION · C++20 동선 엔진 및 UE 5.9 D3D12 동일 카메라 전/후 검증 완료 (현장 실측 도면 아님)",
      bytes: 186592,
      lodsText: "LOD0: 212 tris · 2K 오크 바닥 UV · UE 5.9 임포트 1400.0×800.0×310.0 cm / 진열대 180.0×90.0×76.0 cm",
      parts: "14.0m×8.0m 오크 바닥(2K UV), 월넛 아카이브장, 비간섭 재배치 중앙 진열대[1.1..2.9, 2.45..3.35m], 0.80m 간격 6인 대기슬롯, 착화 벤치 3석(입구→전석 12.00m), 카운터",
      note: "docs/seongsu_2f_shared_layout.json(v3) 단일 좌표를 Blender 5.2, Unreal Engine 5.9(동일 카메라 재배치 전/후 + t=540s 동선 렌더 & 165cm 눈높이 테스트), C++20 WASM(120,102 전 조합 무충돌)이 공통 참조합니다.",
      compareImg: "assets/studio/3d-renders/Seongsu2F_ue59_before_after_same_cam.webp",
      compareCaption: "Unreal Engine 5.9.0 D3D12 동일 카메라((1350, -1480, 980)cm → (680, -380, 70)cm, FOV 55.8°) 집기 재배치 전/후 및 12.0m 동선·방문객(t=540s) 검증"
    },
    {
      id: "unit_cube_1m",
      title: "1.000m = 100.0cm 단위 계약 검증 큐브",
      accuracy: "ACTUAL UE 5.9 STATICMESH IMPORT VERIFIED (AssetTools.import_asset_tasks)",
      bytes: 1976,
      lodsText: "Blender 1.000×1.000×1.000 m (12 tris) → Unreal 5.9.0 StaticMesh.get_bounds() 실측 100.0×100.0×100.0 cm",
      parts: "UnitCube_1m · 1 Mesh · 12 Triangles · Identity Transform · Z ∈ [0.0, 1.0]",
      note: "단순 JSON 헤더 환산이 아닌 UnrealEditor-Cmd.exe(UE 5.9.0) 실제 헤드리스 StaticMesh 임포트로 검증된 1m 기준 큐브이며, 전용 솔리드·12삼각형 와이어프레임 도해를 제공합니다.",
      compareImg: "assets/studio/3d-renders/UnitCube_1m_wireframe_l0.webp",
      compareCaption: "1.000m = 100.0cm 단위 기준 큐브 전용 12-Triangle 토폴로지 검증 렌더 (Blender 5.2 ↔ GLB ↔ UE 5.9 오차 0.000cm)"
    }
  ],

  seongsu2fLayout: {
    roomW: 14.0,
    roomH: 8.0,
    wallT: 0.15,
    humanRadius: 0.28,
    entrance: [0.80, 1.40],
    fixtures: [
      { id: "Walnut_Archive_Cabinet", label: "월넛 아카이브장", bbox: [4.00, 0.15, 10.20, 0.70], color: "#d7cfc2" },
      { id: "Center_Display_Plinth", label: "중앙 진열대", bbox: [2.20, 2.20, 4.00, 3.10], color: "#d0bea6" },
      { id: "Fitting_Bench_1", label: "착화 벤치 #1 (12.0m)", bbox: [9.35, 1.75, 9.95, 2.75], seat: [9.05, 2.25], benchIdx: 0 },
      { id: "Fitting_Bench_2", label: "착화 벤치 #2 (12.0m)", bbox: [10.80, 3.20, 11.40, 4.20], seat: [10.50, 3.70], benchIdx: 1 },
      { id: "Fitting_Bench_3", label: "착화 벤치 #3 (12.0m)", bbox: [9.35, 4.65, 9.95, 5.65], seat: [9.05, 5.15], benchIdx: 2 },
      { id: "Service_Counter", label: "카운터·컨시어지", bbox: [12.35, 2.20, 13.15, 5.40], color: "#cad4df" }
    ],
    queueZone: {
      label: "대기 구역 (정원 6명 · 슬롯 간격 0.80m · 벤치까지 12.00m)",
      bbox: [3.90, 3.25, 8.70, 4.15],
      slotsX: [8.30, 7.50, 6.70, 5.90, 5.10, 4.30],
      slotY: 3.70
    }
  },

  benchmarksMeasured: {
    cpu: "13th Gen Intel(R) Core(TM) i9-13900K",
    os: "Windows-11-10.0.22631-SP0",
    measuredAt: "2026-12-16T02:40:39+09:00",
    queueInputSpec: "run_discrete_queue_benchmark(N, interval=65s, staff=2, service=180s, patience=300s, max_queue=6, walk=12s)",
    rows: [
      {
        label: "10,000 Financial Scenarios (i128 P&L)",
        env: "Node v24.11.1 WebAssembly",
        compiler: "rustc 1.100.0 (-C opt-level=3 -C lto=fat -C panic=abort)",
        inputId: "seed=261204 (10,000 고유 벡터 전체)",
        warmups: 20,
        reps: 15,
        checksum: "SHA256:70c323714425…",
        medianMs: 13.3795,
        p95Ms: 16.4374
      },
      {
        label: "10,000 Queue Events (전체 대기열·분위수)",
        env: "Native x86_64 vs Node v24.11.1 WASM",
        compiler: "clang++ 19.1.4 (-O3 -std=c++20 -static) / Emscripten clang++ 17.0.0 (--target=wasm32 -O3)",
        inputId: "N=10,000 (adm=7,226)",
        nEvents: 10000,
        expectedChecksumU32: 1813574154,
        warmups: 20,
        reps: 21,
        checksum: "1813574154 (Native≡WASM)",
        medianMs: 0.0440,
        p95Ms: 0.0444,
        wasmMedianMs: 0.0375,
        wasmP95Ms: 0.0391
      },
      {
        label: "100,000 Queue Events (전체 대기열·분위수)",
        env: "Native x86_64 vs Node v24.11.1 WASM",
        compiler: "clang++ 19.1.4 (-O3 -std=c++20 -static) / Emscripten clang++ 17.0.0 (--target=wasm32 -O3)",
        inputId: "N=100,000 (adm=72,226)",
        nEvents: 100000,
        expectedChecksumU32: 2180238050,
        warmups: 20,
        reps: 21,
        checksum: "2180238050 (Native≡WASM)",
        medianMs: 0.4407,
        p95Ms: 0.4834,
        wasmMedianMs: 0.3713,
        wasmP95Ms: 0.4234
      },
      {
        label: "1,000,000 Queue Events (전체 대기열·분위수)",
        env: "Native x86_64 vs Node v24.11.1 WASM",
        compiler: "clang++ 19.1.4 (-O3 -std=c++20 -static) / Emscripten clang++ 17.0.0 (--target=wasm32 -O3)",
        inputId: "N=1,000,000 (adm=722,226)",
        nEvents: 1000000,
        expectedChecksumU32: 3023561266,
        warmups: 10,
        reps: 15,
        checksum: "3023561266 (Native≡WASM)",
        medianMs: 4.5370,
        p95Ms: 4.6890,
        wasmMedianMs: 3.7621,
        wasmP95Ms: 4.2072
      }
    ]
  },

  flagships: [
    {
      id: "SEONGSU",
      nameKo: "성수 플래그십 스토어",
      addressKo: "서울 성동구 연무장길 40",
      hours: "10:30–22:00",
      sourceUrl: "https://rockfish-weatherwear.co.kr/stockist/list1.html"
    },
    {
      id: "HANNAM",
      nameKo: "한남 플래그십 스토어",
      addressKo: "서울 용산구 이태원로54길 58-26",
      hours: "11:30–20:00",
      sourceUrl: "https://rockfish-weatherwear.co.kr/stockist/list1.html"
    }
  ],

  hotelDeliveryI18n: {
    ko: {
      badge: "신규 서비스 제안 시뮬레이션 (현재 공식 운영 서비스 아님 · 외부 예약 미발생)",
      title: "플래그십 타점 여유재고 기반 호텔 당일배송 가능성 검증",
      stepLabels: ["1. 가명 시나리오·상품 선택", "2. 호텔 권역 및 거리 확인", "3. 접수 시각(15:00 마감) 및 수령창", "4. ATP·용량·마감 통합 판정"],
      presetLabel: "가명 테스트 시나리오 (개인정보 미수집)",
      presets: [
        { id: "normal", label: "가명 예시 A — 명동 호텔 투숙객 (정상 접수 · C 240 · 14:00)" },
        { id: "oos", label: "가명 예시 B — 한남 ATP 0족 품절 거절 시험 (Q 250)" },
        { id: "dist", label: "가명 예시 C — 당일 권역 거리 초과 거절 시험 (인천 영종도 52km)" },
        { id: "cutoff", label: "가명 예시 D — 15:00 당일 마감 초과 거절 시험 (15:20 접수)" },
        { id: "window", label: "가명 예시 E — 체크아웃 임박 수령창 불가 거절 시험" }
      ],
      skuLabel: "대상 상품 및 옵션 (한남점 여유 ATP 연동)",
      zoneLabel: "배송 대상 호텔 권역 (한남점 출발 기준)",
      zones: [
        { dist: 7500, ok: true, label: "명동 · 을지로 권역 제휴 호텔 프런트 (7.5 km)" },
        { dist: 5500, ok: true, label: "한남 · 이태원 · 용산 권역 호텔 프런트 (5.5 km)" },
        { dist: 9500, ok: true, label: "강남 · 삼성 권역 호텔 프런트 (9.5 km)" },
        { dist: 52000, ok: false, label: "인천공항 · 영종도 권역 (52.0 km · 당일 권역 외)" }
      ],
      slotLabel: "접수 완료 시각 (당일 마감 15:00 · 건당 추가비용 8,000원 가정)",
      slots: [
        { sec: 48600, label: "13:30 접수 (마감 전)" },
        { sec: 50400, label: "14:00 정각 접수 (마감 전)" },
        { sec: 52200, label: "14:30 접수 (마감 전)" },
        { sec: 55200, label: "15:20 접수 (15:00 당일 마감 초과)" }
      ],
      winLabel: "프런트 수령 가능 시간창 & 일일 배차 잔여 용량",
      windows: [
        { id: "open", ok: true, capRem: 2, label: "프런트 24시간 대리 수령 가능 · 당일 배차 잔여 2/5건" },
        { id: "tight", ok: false, capRem: 2, label: "14:30 체크아웃 퇴실 예정 (도착 전 퇴실로 수령 불가)" },
        { id: "full", ok: true, capRem: 0, label: "당일 일일 배송 용량 소진 (잔여 0/5건)" }
      ],
      privacyNote: "개인정보 보호 원칙: 본 데모는 가명 프리셋만 사용하며 성함·객실번호·연락처를 입력받거나 서버로 전송하지 않습니다.",
      cta: "배송 가능성 및 단일 예상 시각 검증",
      outcomes: {
        okTitle: "[당일배송 가능 판정 · SIMULATION]",
        etaPrefix: "C++20 WASM 단일 계산 예상 프런트 인계 시각: ",
        disclaimer: "시험 입력 기반 시뮬레이션 수치이며 실제 도로 교통·배송사 SLA에 따른 도착 시각을 보장하지 않습니다 (외부 예약 전송 0건).",
        rejOos: "[접수 보류 — 여유 재고 부족] 선택한 상품·옵션의 한남 플래그십 가상 여유 재고(ATP)가 0족이므로 당일 호텔배송을 접수할 수 없습니다.",
        rejZone: "[접수 거절 — 권역 거리 초과] 선택 권역(52.0km)은 도심 당일배송 허용 반경(12.0km 이내)을 초과합니다. 일반 택배 또는 매장 방문을 안내합니다.",
        rejCutoff: "[접수 거절 — 15:00 마감 경과] 15:00 이후 접수 건은 당일 호텔 인계가 불가하며 익일 발송 또는 매장 픽업만 가능합니다.",
        rejWindow: "[접수 거절 — 수령 시간창 불일치] 예상 도착 시각 이전에 고객 체크아웃이 예정되어 있어 프런트 인계가 불가합니다.",
        rejCap: "[접수 보류 — 일일 배송 용량 초과] 당일 배차 상한(5건/일)이 모두 소진되어 추가 당일배송 접수가 불가합니다.",
        wasmHold: "[계산 보류 — 엔진 미준비] C++20 WASM 엔진이 초기화되지 않아 예상 도착 시각을 산출하지 않습니다."
      }
    },
    en: {
      badge: "PROPOSED SERVICE SIMULATION (Not an active official service · Zero external booking)",
      title: "Same-Day Hotel Concierge Feasibility Check",
      stepLabels: ["1. Pseudonymous Preset & SKU", "2. Hotel Zone & Distance", "3. Cutoff (15:00) & Window", "4. ATP · Capacity · ETA Check"],
      presetLabel: "Pseudonymous Demo Scenario (Zero PII Collected)",
      presets: [
        { id: "normal", label: "Demo Case A — Myeongdong Hotel Guest (Eligible · C 240 · 14:00)" },
        { id: "oos", label: "Demo Case B — Out-of-Stock Rejection Test (Q 250 · ATP 0)" },
        { id: "dist", label: "Demo Case C — Out-of-Zone Distance Rejection (Incheon 52km)" },
        { id: "cutoff", label: "Demo Case D — Past 15:00 Cutoff Rejection (15:20 Order)" },
        { id: "window", label: "Demo Case E — Guest Check-Out Window Conflict" }
      ],
      skuLabel: "Product & Size Option (Simulated Hannam Spare ATP)",
      zoneLabel: "Destination Hotel Zone (Departing Hannam Flagship)",
      zones: [
        { dist: 7500, ok: true, label: "Myeongdong · Euljiro Partner Hotel Front Desk (7.5 km)" },
        { dist: 5500, ok: true, label: "Hannam · Itaewon · Yongsan Hotel Front Desk (5.5 km)" },
        { dist: 9500, ok: true, label: "Gangnam · Samseong Hotel Front Desk (9.5 km)" },
        { dist: 52000, ok: false, label: "Incheon Airport Zone (52.0 km · Outside 12 km Same-Day Zone)" }
      ],
      slotLabel: "Order Confirmation Time (Cutoff 15:00 · +KRW 8,000 surcharge)",
      slots: [
        { sec: 48600, label: "13:30 Confirmed (Before Cutoff)" },
        { sec: 50400, label: "14:00 Confirmed (Before Cutoff)" },
        { sec: 52200, label: "14:30 Confirmed (Before Cutoff)" },
        { sec: 55200, label: "15:20 Confirmed (Past 15:00 Same-Day Cutoff)" }
      ],
      winLabel: "Concierge Receiving Window & Daily Courier Capacity",
      windows: [
        { id: "open", ok: true, capRem: 2, label: "24h Front Desk Concierge Available · 2/5 Daily Slots Remaining" },
        { id: "tight", ok: false, capRem: 2, label: "Guest Checking Out at 14:30 (Before Estimated Arrival)" },
        { id: "full", ok: true, capRem: 0, label: "Daily Courier Capacity Full (0/5 Slots Remaining)" }
      ],
      privacyNote: "Privacy by Design: Only pseudonymous presets are used; no guest name, room number, or phone number is collected.",
      cta: "Verify Feasibility & Single Live ETA",
      outcomes: {
        okTitle: "[ELIGIBLE FOR SAME-DAY DISPATCH · SIMULATION]",
        etaPrefix: "Single C++20 WASM Estimated Front-Desk Handover: ",
        disclaimer: "Simulation estimate based on test parameters; arrival time is not guaranteed without live traffic & courier SLA integration.",
        rejOos: "[REJECTED — OUT OF STOCK] Simulated spare ATP at Hannam Flagship is 0 pairs for this option.",
        rejZone: "[REJECTED — OUT OF ZONE] Destination (52.0 km) exceeds the 12.0 km urban same-day courier radius.",
        rejCutoff: "[REJECTED — PAST 15:00 CUTOFF] Orders placed after 15:00 cannot be dispatched for same-day hotel handover.",
        rejWindow: "[REJECTED — RECEIVING WINDOW CONFLICT] Estimated arrival is later than the guest check-out window.",
        rejCap: "[REJECTED — DAILY CAPACITY FULL] All 5 daily courier slots have been allocated.",
        wasmHold: "[CALCULATION HELD — ENGINE UNAVAILABLE] C++20 WASM engine is not initialized; no fallback ETA is fabricated."
      }
    },
    ja: {
      badge: "新規サービス提案デモ（現在の公式サービスではありません・外部送信なし）",
      title: "フラッグシップ余剰在庫連携・ホテル当日配送の可否判定",
      stepLabels: ["1. 仮名シナリオ・商品選択", "2. ホテル圏域・距離確認", "3. 15:00締切・受取時間枠", "4. 在庫・配送枠・到着時刻判定"],
      presetLabel: "仮名テストシナリオ（個人情報は収集しません）",
      presets: [
        { id: "normal", label: "仮名例 A — 明洞エリア宿泊客（通常受付・C 240・14:00）" },
        { id: "oos", label: "仮名例 B — 漢南店在庫切れ却下テスト（Q 250・ATP 0）" },
        { id: "dist", label: "仮名例 C — 配送圏外距離却下テスト（仁川空港圏 52km）" },
        { id: "cutoff", label: "仮名例 D — 15:00締切超過却下テスト（15:20受付）" },
        { id: "window", label: "仮名例 E — チェックアウト時刻超過による受取不可テスト" }
      ],
      skuLabel: "対象商品・サイズ（漢南フラッグシップ仮想余剰ATP）",
      zoneLabel: "配送先ホテルエリア（漢南店出発基準）",
      zones: [
        { dist: 7500, ok: true, label: "明洞・乙支路エリア提携ホテルフロント（7.5 km）" },
        { dist: 5500, ok: true, label: "漢南・梨泰院・龍山エリアホテルフロント（5.5 km）" },
        { dist: 9500, ok: true, label: "江南・三成エリアホテルフロント（9.5 km）" },
        { dist: 52000, ok: false, label: "仁川空港・永宗島エリア（52.0 km・当日配送圏外）" }
      ],
      slotLabel: "受付完了時刻（当日締切 15:00・1件あたり追加費用 8,000ウォン想定）",
      slots: [
        { sec: 48600, label: "13:30 受付完了（締切前）" },
        { sec: 50400, label: "14:00 受付完了（締切前）" },
        { sec: 52200, label: "14:30 受付完了（締切前）" },
        { sec: 55200, label: "15:20 受付完了（15:00 当日締切超過）" }
      ],
      winLabel: "フロント受取可能枠・当日配送残り枠",
      windows: [
        { id: "open", ok: true, capRem: 2, label: "フロント24時間代理受取可能・当日残り枠 2/5件" },
        { id: "tight", ok: false, capRem: 2, label: "14:30 チェックアウト予定（到着前に退館のため受取不可）" },
        { id: "full", ok: true, capRem: 0, label: "当日配送枠上限到達（残り 0/5件）" }
      ],
      privacyNote: "個人情報保護原則：本デモは仮名プリセットのみを使用し、氏名・客室番号・連絡先は一切入力・送信いたしません。",
      cta: "配送可否および単一予定時刻を検証",
      outcomes: {
        okTitle: "【当日ホテル配送 受付可能・SIMULATION】",
        etaPrefix: "C++20 WASM 単一算出フロント引渡予定時刻：",
        disclaimer: "試験入力に基づくシミュレーション値であり、実際の交通状況や配送業者SLAによる到着時刻を保証するものではありません。",
        rejOos: "【受付不可 — 在庫不足】選択されたサイズ（漢南店 仮想ATP 0足）は余剰在庫がないため当日配送を承れません。",
        rejZone: "【受付不可 — 配送圏外】選択エリア（52.0 km）は都心当日配送半径（12.0 km以内）を超えています。",
        rejCutoff: "【受付不可 — 15:00締切超過】15:00以降の受付分は当日ホテル配送の対象外となります。",
        rejWindow: "【受付不可 — 受取時間枠不一致】到着予定時刻より前にチェックアウト予定のためフロント引渡ができません。",
        rejCap: "【受付不可 — 当日配送枠の上限超過】本日の配送上限（5件）に達しているため受付できません。",
        wasmHold: "【算出保留 — エンジン未初期化】C++20 WASMエンジンが読み込まれていないため到着予定時刻を表示しません。"
      }
    },
    zh: {
      badge: "新服务提案模拟（非当前官方正式服务 · 不产生外部预约）",
      title: "旗舰店余量库存联动 · 酒店当日送达可行性验证",
      stepLabels: ["1. 匿名场景与商品选择", "2. 酒店区域与距离校验", "3. 15:00截单与签收时段", "4. 库存·运力·预计时间判定"],
      presetLabel: "匿名演示场景（不收集任何个人信息）",
      presets: [
        { id: "normal", label: "匿名示例 A — 明洞酒店住客（正常可接单 · C 240 · 14:00）" },
        { id: "oos", label: "匿名示例 B — 汉南店余量库存不足拒单测试（Q 250 · ATP 0）" },
        { id: "dist", label: "匿名示例 C — 超出当日配送半径拒单测试（仁川机场圈 52km）" },
        { id: "cutoff", label: "匿名示例 D — 超过15:00截单时间拒单测试（15:20提交）" },
        { id: "window", label: "匿名示例 E — 退房时间冲突无法签收测试" }
      ],
      skuLabel: "目标商品与尺码（联动汉南旗舰店模拟余量ATP）",
      zoneLabel: "目标酒店区域（自汉南旗舰店出发）",
      zones: [
        { dist: 7500, ok: true, label: "明洞 · 乙支路合作酒店礼宾前台（7.5 km）" },
        { dist: 5500, ok: true, label: "汉南 · 梨泰院 · 龙山酒店礼宾前台（5.5 km）" },
        { dist: 9500, ok: true, label: "江南 · 三成酒店礼宾前台（9.5 km）" },
        { dist: 52000, ok: false, label: "仁川机场 · 永宗岛区域（52.0 km · 超出12km当日圈）" }
      ],
      slotLabel: "受理完成时间（当日截单 15:00 · 假设每单附加费 8,000韩元）",
      slots: [
        { sec: 48600, label: "13:30 受理（截单前）" },
        { sec: 50400, label: "14:00 受理（截单前）" },
        { sec: 52200, label: "14:30 受理（截单前）" },
        { sec: 55200, label: "15:20 受理（超过15:00当日截单）" }
      ],
      winLabel: "前台代收时间窗与当日剩余运力",
      windows: [
        { id: "open", ok: true, capRem: 2, label: "前台24小时可代收 · 当日剩余运力 2/5单" },
        { id: "tight", ok: false, capRem: 2, label: "住客预计14:30退房离开（早于预计送达时间）" },
        { id: "full", ok: true, capRem: 0, label: "当日同城专送运力已满（剩余 0/5单）" }
      ],
      privacyNote: "隐私保护原则：本演示仅使用匿名预设，不收集或上传任何真实姓名、房间号或电话号码。",
      cta: "验证配送可行性与唯一预计送达时刻",
      outcomes: {
        okTitle: "【符合当日酒店配送条件 · SIMULATION】",
        etaPrefix: "C++20 WASM 唯一计算预计前台交接时刻：",
        disclaimer: "基于测试参数的模拟推算值，未连接实时路况与物流SLA前不作送达时间承诺（外部请求为0）。",
        rejOos: "【无法接单 — 余量库存不足】所选尺码在汉南旗舰店的模拟可用库存(ATP)为0双。",
        rejZone: "【无法接单 — 超出配送区域】目标距离（52.0 km）超出市区当日送达半径（12.0 km以内）。",
        rejCutoff: "【无法接单 — 超过15:00截单】15:00之后提交的订单无法安排当日酒店礼宾交接。",
        rejWindow: "【无法接单 — 签收时段冲突】预计送达时刻晚于住客退房时间，前台无法完成交接。",
        rejCap: "【无法接单 — 当日运力已满】当日5单专送额度已全部占用。",
        wasmHold: "【计算暂停 — 引擎未就绪】C++20 WASM引擎未完成初始化，系统拒绝伪造固定送达时间。"
      }
    }
  },

  careI18n: {
    ko: {
      langAttr: "ko",
      subtitle: "4개국어 공식 안내 근거 기반 상담 · 제안 데모",
      topicButtons: {
        tokyo: "호텔 당일배송 문의",
        size: "벨라 퀼티드 사이즈 상담",
        material: "컬리 퍼 우천 관리 문의",
        stock: "성수·한남 매장 재고 조회",
        agent: "교환·환불 상담원 이관"
      },
      topics: {
        tokyo: [
          "명동 호텔에 머무르고 있는데 오늘 당일 수령이 가능한가요?",
          "[제안 서비스 데모 · SIMULATION] 한남점 여유 재고(ATP ≥ 1) 보유 옵션에 한해 15:00 이전 접수 시 도심 12km 내 호텔 프런트 당일 인계를 시뮬레이션할 수 있습니다. (출처: <a href='https://rockfish-weatherwear.co.kr/stockist/list1.html' target='_blank' rel='noopener'>공식 매장 안내</a>)"
        ],
        size: [
          "벨라 퀼티드 메리제인 발볼이 넓은 편인데 어떤 사이즈가 좋을까요?",
          "[공식몰 안내 근거 · #4025] 벨라 퀼티드 메리제인은 슬림한 핏으로 발볼이 넓거나 발등이 높은 경우 한 사이즈 크게 착용하시길 권장합니다. 실측 인솔표 미확보 상태이므로 임의 mm 수치는 안내하지 않습니다. (<a href='https://rockfish-weatherwear.co.kr/product/bella-quilted-maryjanes-combi-pink/4025/' target='_blank' rel='noopener'>공식 상품 페이지</a>)"
        ],
        material: [
          "비 오는 날 컬리 퍼 부츠를 신어도 되나요?",
          "[소재 주의 안내 · #4406] 수분에 노출되면 컬리 퍼의 파일 결이 뭉치거나 변할 수 있으므로 우천 시 착용을 피하도록 안내합니다. 비 오는 날에는 방수 러버 소재의 트레일 레인부츠(#2115)를 추천드립니다."
        ],
        stock: [
          "성수점에 컬리 퍼 부츠 240 재고가 있나요?",
          "[가상 재고 조회 · SIMULATION] 컬리 퍼 부츠 240 옵션 기준 성수점 가상 ATP 0족(품절), 한남점 가상 ATP 3족입니다. 실시간 POS 연동 전 예시 데이터입니다."
        ],
        agent: [
          "주문 취소 및 불량 판정 관련 상담원 연결을 원합니다.",
          "[Escalation 즉시 이관 · #ESC-104] 결제 취소·환불·불량 판정 및 공식 근거 미확인 문의는 AI 자동 응답을 중단하고 원문과 함께 전담 CS 상담원에게 즉시 이관합니다."
        ]
      }
    },
    en: {
      langAttr: "en",
      subtitle: "Multilingual Grounded Concierge · Proposal Demo",
      topicButtons: {
        tokyo: "Hotel Same-Day Delivery",
        size: "Bella Quilted Sizing",
        material: "Curly Fur Rain Care",
        stock: "Flagship Store ATP",
        agent: "Human Agent Escalation"
      },
      topics: {
        tokyo: [
          "I am staying at a hotel in Myeongdong. Can I receive my boots today?",
          "[Proposed Service Demo · SIMULATION] When Hannam Flagship has spare simulated ATP (≥ 1 pair) and the request is confirmed before the 15:00 cutoff within 12 km, same-day hotel front-desk handover can be simulated. (Source: <a href='https://rockfish-weatherwear.co.kr/stockist/list1.html' target='_blank' rel='noopener'>Official Stockist Info</a>)"
        ],
        size: [
          "I have wide feet. Which size should I pick for Bella Quilted Maryjanes?",
          "[Official Fit Guidance · #4025] Bella Quilted Maryjanes feature a slim silhouette; going one size up is recommended for wider feet or higher insteps. Unverified internal insole mm tables are never fabricated. (<a href='https://rockfish-weatherwear.co.kr/product/bella-quilted-maryjanes-combi-pink/4025/' target='_blank' rel='noopener'>Official PDP</a>)"
        ],
        material: [
          "Can I wear Curly Fur Boots Middle on a rainy day?",
          "[Material Care · #4406] Faux-fur pile and satin ribbons can mat when exposed to rain. For wet streets, we recommend the waterproof rubber [X GOYOWEAR] Trail Rainboots (#2115)."
        ],
        stock: [
          "Is size 240 of Curly Fur Boots available at Seongsu Flagship?",
          "[Simulated ATP Lookup · SIMULATION] For Curly Fur Boots 240: Seongsu Flagship simulated ATP is 0 pairs; Hannam Flagship simulated ATP is 3 pairs (non-live demo data)."
        ],
        agent: [
          "I need a refund check and want to speak to a human specialist.",
          "[Escalated to Human Specialist · #ESC-104] Refunds, defect inspections, and unverified policy questions bypass AI replies and transfer immediately with full transcript."
        ]
      }
    },
    ja: {
      langAttr: "ja",
      subtitle: "公式根拠に基づく4言語コンシェルジュ・提案デモ",
      topicButtons: {
        tokyo: "ホテル当日配送の確認",
        size: "ベラ・キルティングのサイズ相談",
        material: "雨天時の着用・お手入れ",
        stock: "聖水・漢南店舗の在庫確認",
        agent: "専任スタッフへ引き継ぎ"
      },
      topics: {
        tokyo: [
          "東京から来ました。明洞のホテルで今日受け取れますか？",
          "【新規提案デモ・SIMULATION】漢南フラッグシップに余剰在庫（仮想ATP ≥ 1足）があり、15:00締切前かつ都心12km圏内の場合、ホテルフロント当日引渡シミュレーションをご利用いただけます。（出典：<a href='https://rockfish-weatherwear.co.kr/stockist/list1.html' target='_blank' rel='noopener'>公式店舗案内</a>）"
        ],
        size: [
          "足幅が広めですが、ベラ・キルティング・メリージェーンはどのサイズが良いですか？",
          "【公式サイズ案内・#4025】スリムな木型のため、足幅が広い方や甲が高い方にはワンサイズ上を推奨しております。実測インソール表が未確定のため仮想数値での断定案内は行いません。（<a href='https://rockfish-weatherwear.co.kr/product/bella-quilted-maryjanes-combi-pink/4025/' target='_blank' rel='noopener'>公式商品ページ</a>）"
        ],
        material: [
          "雨の日にカーリーファーブーツを履いても大丈夫ですか？",
          "【素材ケア案内・#4406】水分に触れるとファーの毛並みが変化する恐れがあるため、雨天時の着用はお控えください。雨の日には防水ラバー仕様のトレイルレインブーツ（#2115）をご案内しております。"
        ],
        stock: [
          "聖水フラッグシップにカーリーファーブーツ240の在庫はありますか？",
          "【仮想在庫照会・SIMULATION】カーリーファーブーツ 240サイズ：聖水店 仮想ATP 0足、漢南店 仮想ATP 3足です（リアルタイムPOS未連携のデモ値です）。"
        ],
        agent: [
          "返品・交換について担当者につないでください。",
          "【有人窓口へ即時エスカレーション・#ESC-104】返品・返金・不良判定に関するお問い合わせはAIが自動判断せず、原文と翻訳を添えて専任スタッフへ即時引き継ぎます。"
        ]
      }
    },
    zh: {
      langAttr: "zh-CN",
      subtitle: "基于官方商品依据的四语种客服演示",
      topicButtons: {
        tokyo: "酒店当日送达咨询",
        size: "Bella菱格玛丽珍尺码建议",
        material: "卷绒靴雨天穿着与护理",
        stock: "圣水·汉南旗舰店库存",
        agent: "转接人工专员"
      },
      topics: {
        tokyo: [
          "我住在明洞的酒店，今天可以当天送到酒店前台吗？",
          "【新服务提案演示 · SIMULATION】当汉南旗舰店有可用余量库存（模拟ATP ≥ 1双）、15:00截单前提交且位于12km市区范围内时，可运行酒店礼宾前台当日交接模拟。（来源：<a href='https://rockfish-weatherwear.co.kr/stockist/list1.html' target='_blank' rel='noopener'>官方门店信息</a>）"
        ],
        size: [
          "我的脚背偏宽，Bella 菱格玛丽珍鞋应该怎么选尺码？",
          "【官方尺码依据 · #4025】Bella 菱格玛丽珍版型偏修长，脚宽或脚背偏高建议选大一码。在未获取实测内长表前不提供虚构毫米数推算。（<a href='https://rockfish-weatherwear.co.kr/product/bella-quilted-maryjanes-combi-pink/4025/' target='_blank' rel='noopener'>官方商品页</a>）"
        ],
        material: [
          "下雨天可以穿 Curly Fur 卷绒中筒靴吗？",
          "【材质护理提示 · #4406】卷绒毛面与缎带遇水容易结绺变形，雨天请避免穿着；降雨天气推荐防水橡胶材质的 Trail Rainboots（#2115）。"
        ],
        stock: [
          "请问圣水旗舰店有卷绒靴 240 码库存吗？",
          "【模拟库存查询 · SIMULATION】卷绒中筒靴 240码：圣水店模拟ATP为 0双，汉南店模拟ATP为 3双（非实时POS演示数据）。"
        ],
        agent: [
          "我想办理退换货，请帮我转接人工客服。",
          "【已即时转接人工专员 · #ESC-104】涉及退款、售后判定及未确认政策的问题，AI立即停止自动回复并附带双语记录移交专职客服。"
        ]
      }
    }
  },

  adAuditRows: [
    {
      code: "C",
      skuOption: "CURLY FUR BOOTS MIDDLE · 240",
      dailyBudget: 100000,
      paidSales: 4850000,
      refunds: 580000,
      adSpend: 1420000,
      cogs: 2348500,
      pgCost: 128100,
      outboundCost: 108000,
      returnCost: 48000,
      scopeMatched: true,
      atp: 0,
      landingStatus: "성수·온라인 주력 240 판매가능재고(ATP) 0족 소진",
      eventStatus: "집계 범위 일치 · GA4/AW 중복 로드 점검 대상",
      statusFlag: "ACTION_REQUIRED"
    },
    {
      code: "R",
      skuOption: "TRAIL RAINBOOTS · 240–245",
      paidSales: 6600000,
      refunds: 330000,
      adSpend: 1650000,
      cogs: 3448500,
      pgCost: 188100,
      outboundCost: 152000,
      returnCost: 27650,
      scopeMatched: false,
      atp: 16,
      landingStatus: "정상 랜딩 · 강수 예보 구간 주력 전환",
      eventStatus: "외부 매체 어트리뷰션 기간 불일치 → 손익분기 ROAS 산출 보류",
      statusFlag: "SCOPE_CHECK_HOLD"
    },
    {
      code: "Q",
      skuOption: "BELLA QUILTED · 240",
      paidSales: 1764000,
      refunds: 352800,
      adSpend: 620000,
      cogs: 776160,
      pgCost: 42336,
      outboundCost: 120000,
      returnCost: 56000,
      scopeMatched: true,
      atp: 4,
      landingStatus: "발볼 사이즈 미선택 이탈 및 광고후 공헌이익 적자(−203,296원)",
      eventStatus: "집계 범위 일치 · 45초 인라인 핏 가이드 연동 대상",
      statusFlag: "NEGATIVE_CM_ALERT"
    }
  ],

  adDryRunDiff: [
    { item: "판매가 (공식몰 기준)", before: "₩92,400 (할인율 30% 유지 · 임의 변경 금지)", after: "₩92,400 (변동 없음 · 가격 무결성 유지)" },
    { item: "카테고리 진열 노출", before: "1위 고정 노출 (주력 240 옵션 품절 미반영)", after: "품절 옵션 하단 정렬 + 가용 옵션(230·250) 우선 표기" },
    { item: "일일 유료 광고 예산", before: "일 100,000원 (품절 옵션 유입 누수 발생)", after: "일 70,000원 (−30% 감액 · 재입고 시 복원 체크포인트)" },
    { item: "광고 랜딩 연결 상태", before: "240 기본 선택 랜딩 (즉시 품절 이탈)", after: "가용 사이즈 선택 유도 + 한남점 여유 ATP(3족) 안내" },
    { item: "전환 이벤트 집계", before: "GA4 2개 스트림 · AW 태그 2회 로드 관찰", after: "단일 구매완료 이벤트 중복 제거 검증 체크리스트 등록" }
  ],

  mdHistorySample: [
    { week: "W−1 (직전 주 목요일)", sold: 3, stockout: false, promo: false, inbound: "-", weight: 4, note: "정상 판매일 반영" },
    { week: "W−2 (2주 전 목요일)", sold: 0, stockout: true, promo: false, inbound: "입고 지연", weight: 0, note: "일시 품절(Stockout) 결측일 → 0수요 왜곡 방지를 위해 가중 평균 분모에서 제외" },
    { week: "W−3 (3주 전 목요일)", sold: 2, stockout: false, promo: true, inbound: "+12족 입고", weight: 2, note: "기획전 노출일 (보수적 기본 가중치 적용)" },
    { week: "W−4 (4주 전 목요일)", sold: 1, stockout: false, promo: false, inbound: "-", weight: 1, note: "정상 판매일 반영" }
  ],

  erpSampleEntries: [
    {
      entityId: "KR-HQ",
      transactionId: "JE-202612-001",
      bookedAt: "2026-12-14",
      localCurrency: "KRW",
      minorDecimals: 0,
      debitMinor: "9240000",
      creditMinor: "9240000",
      fxDisplayUnit: "1 KRW",
      fxRateInput: 1.0,
      fxSource: "KRW 모통화 원장 (환산 불필요)",
      fxDate: "2026-12-14",
      accountDebit: "1100 매출채권(국내 D2C)",
      accountCredit: "4100 상품매출",
      descriptionOriginal: "성수·온라인 컬리 퍼 부츠 미들 100족 출고 정산 (예시 전표)",
      descriptionTranslated: "Domestic D2C & Seongsu shipment settlement — Curly Fur Boots 100 prs",
      isIntercompany: false,
      icCounterparty: null
    },
    {
      entityId: "JP-TYO",
      transactionId: "JE-202612-002",
      bookedAt: "2026-12-14",
      localCurrency: "JPY",
      minorDecimals: 0,
      debitMinor: "1650000",
      creditMinor: "1650000",
      fxDisplayUnit: "100 JPY = 942.50 KRW (1엔=9.425원 환산)",
      fxRateInput: 942.50,
      isPer100Unit: true,
      fxSource: "서울외국환중개 고시 기준환율 예시 (SIMULATION)",
      fxDate: "2026-12-14",
      accountDebit: "1120 외화매출채권(JP)",
      accountCredit: "4120 해외상품매출(JP)",
      descriptionOriginal: "東京ポップアップ・オンライン決済精算（1,650,000円・例示仕訳）",
      descriptionTranslated: "도쿄 팝업·온라인 결제 정산 (1,650,000엔 · 예시 전표)",
      isIntercompany: false,
      icCounterparty: null
    },
    {
      entityId: "CN-SHA",
      transactionId: "JE-202612-003",
      bookedAt: "2026-12-14",
      localCurrency: "CNY",
      minorDecimals: 2,
      debitMinor: "8850000",
      creditMinor: "8850000",
      fxDisplayUnit: "1 CNY = 196.80 KRW (分 단위 minor 저장)",
      fxRateInput: 196.80,
      fxSource: "서울외국환중개 고시 기준환율 예시 (SIMULATION)",
      fxDate: "2026-12-14",
      accountDebit: "1130 외화매출채권(CN)",
      accountCredit: "4130 해외상품매출(CN)",
      descriptionOriginal: "上海跨境旗舰店冬靴结算 88,500.00元（演示凭证）",
      descriptionTranslated: "상하이 크로스보더 스토어 겨울 부츠 정산 88,500.00위안 (예시 전표)",
      isIntercompany: false,
      icCounterparty: null
    },
    {
      entityId: "ID-JKT",
      transactionId: "JE-202612-004",
      bookedAt: "2026-12-14",
      localCurrency: "IDR",
      minorDecimals: 0,
      debitMinor: "45000000",
      creditMinor: "45000000",
      fxDisplayUnit: "100 IDR = 8.95 KRW (1루피아=0.0895원 환산)",
      fxRateInput: 8.95,
      isPer100Unit: true,
      fxSource: "기준환율 예시 (SIMULATION · KR-HQ JE-202612-005와 양방향 대응)",
      fxDate: "2026-12-14",
      accountDebit: "5210 내부용역·샘플물류비(ID→KR)",
      accountCredit: "2110 관계사미지급금(KR-HQ)",
      descriptionOriginal: "Biaya logistik sampel antar-entitas Jakarta Rp45.000.000 (Simulasi)",
      descriptionTranslated: "자카르타 거점 내부거래 샘플 물류비 45,000,000루피아 (KR-HQ 대응 전표와 양측 상계 대상)",
      isIntercompany: true,
      icPairId: "IC-202612-KR-ID-01",
      icRole: "PAYABLE_EXPENSE",
      counterpartyEntityId: "KR-HQ",
      icCounterparty: "KR-HQ (JE-202612-005 관계사미수금·내부수익 대응)"
    },
    {
      entityId: "KR-HQ",
      transactionId: "JE-202612-005",
      bookedAt: "2026-12-14",
      localCurrency: "KRW",
      minorDecimals: 0,
      debitMinor: "4027500",
      creditMinor: "4027500",
      fxDisplayUnit: "1 KRW",
      fxRateInput: 1.0,
      fxSource: "KRW 모통화 원장 (ID-JKT JE-202612-004 1:1 대응 내부채권·수익)",
      fxDate: "2026-12-14",
      accountDebit: "1150 관계사미수금(ID-JKT)",
      accountCredit: "4150 관계사내부용역수익(ID-JKT)",
      descriptionOriginal: "자카르타 법인(ID-JKT) 샘플 물류·용역 청구 정산 (JE-202612-004 1:1 대응 전표)",
      descriptionTranslated: "Intercompany sample logistics billing to ID-JKT (paired with JE-202612-004)",
      isIntercompany: true,
      icPairId: "IC-202612-KR-ID-01",
      icRole: "RECEIVABLE_REVENUE",
      counterpartyEntityId: "ID-JKT",
      icCounterparty: "ID-JKT (JE-202612-004 관계사미지급금·내부비용 대응)"
    }
  ],

  pnlDefaultParams: {
    sessions: 50000,
    eligible_bps: 6000,
    base_cvr_bps: 120,
    delta_cvr_bps: 3,
    aov: 90000,
    cogs_bps: 5500,
    pg_bps: 300,
    return_bps: 1200,
    delta_return_bps: -30,
    outbound_cost: 4000,
    reverse_cost: 6000,
    return_loss: 2000,
    lost_store_orders: 40,
    recovery_bps: 1000,
    remote_atp: 6,
    delivery_capacity: 5,
    hotel_extra_cost: 8000,
    monthly_run_cost: 200000,
    initial_build_cost: 4800000,
    old_saas_annual: 12000000,
    new_saas_tech_annual: 4800000,
    new_saas_labor_annual: 3600000,
    saas_migration_cost: 1200000,
    saas_enabled: false
  },

  pnlPresets: [
    { key: "worse", label: "악화 (−2bp / 반품 +50bp / 회수 0%)", delta_cvr_bps: -2, delta_return_bps: 50, recovery_bps: 0, saas_enabled: false },
    { key: "zero", label: "효과 없음 (0bp / 0bp / 회수 0%)", delta_cvr_bps: 0, delta_return_bps: 0, recovery_bps: 0, saas_enabled: false },
    { key: "base", label: "기본 시나리오 (+3bp / −30bp / 회수 10%)", delta_cvr_bps: 3, delta_return_bps: -30, recovery_bps: 1000, saas_enabled: false },
    { key: "improved", label: "개선 (+5bp / −50bp / 회수 15%)", delta_cvr_bps: 5, delta_return_bps: -50, recovery_bps: 1500, saas_enabled: false },
    { key: "baseSaas", label: "기본 + SaaS 절감 가정 활성화", delta_cvr_bps: 3, delta_return_bps: -30, recovery_bps: 1000, saas_enabled: true },
    { key: "cvr6", label: "첫해 손익분기 달성 조건 (CVR +6bp 단독 상향)", delta_cvr_bps: 6, delta_return_bps: -30, recovery_bps: 1000, saas_enabled: false }
  ]
};
