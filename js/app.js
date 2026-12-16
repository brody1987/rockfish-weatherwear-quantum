/* ==========================================================================
   ROCKFISH WEATHERWEAR — 3-PART INTEGRATED APPLICATION CONTROLLER (Gate 04 R2)
   - Single deterministic hash router (R02 & R03)
   - Pure BigInt / integer-string P&L & ERP rendering (zero Number() loss — R04)
   - Pre-ABI bounds & decimal guard + stale-table clearing on error (R07)
   - On-demand lazy hydration for Hero/Studio videos, WASM, and 3D (R11 & R16)
   - Focus-trapped modal with inert background + prefers-reduced-motion (R16)
   - 90-second 9-step deterministic executive walkthrough (R17)
   ========================================================================== */
(function () {
  "use strict";

  var DATA = window.ROCKFISH_DATA;
  var ENGINES = window.RockfishEngines;

  var BACKGROUND_IDS = [
    "top-part-switcher",
    "walkthrough-bar",
    "view-store",
    "view-studio",
    "view-ops",
    "global-exec-footer"
  ];

  var appState = {
    part: "store",
    storeCategory: "home",
    storeWeatherNavActive: false,
    storeSearch: "",
    weatherMode: "Cold",
    activePdpSku: null,
    lastStoreListHash: "#/store",
    pdpOriginListHash: "#/store",
    selectedSizeBySku: {},
    onsiteCrmShownSession: false,
    onsiteCrmDismissed: false,
    pdpTimerId: null,

    bag: [],

    studioTab: "film",
    showingCleanVideo: false,
    selectedBannerId: "B1",
    cmpMode: "split",
    cmpUncropped: false,
    cmpSplitPct: 50,
    p2eSku: "C",
    socialLang: "kr",
    active3dModel: "rf_bella_combi_pink_l0",
    turntable3d: true,
    wireframe3d: false,

    opsTab: "audit",
    adMachineState: "DRAFT",
    adOpSeq: 1,
    adOpId: "OP-20261215-RF240-001",
    adExecutedIds: {},
    adValidatedSnapshot: null,
    adApprovedSnapshot: null,
    adStep5Status: "체크포인트 대기 — 3단계 드라이런 실행(VERIFIED) 완료 후 익일 목표 대비 성과 대조가 활성화됩니다.",
    adHistory: [
      "[09:00:00] DRAFT 생성 (ID: OP-20261215-RF240-001) · 대상: CURLY FUR BOOTS MIDDLE / 240 · 사유: 성수·온라인 주력 240 판매가능재고(ATP) 0족 소진 감지",
      "[안전장치] 외부 광고 매체 및 카페24 실서버 API 미연결 샌드박스 — 1.교차검증 → 2.담당자승인 → 3.드라이런실행 순서를 강제합니다."
    ],

    mdForecastMode: "fixed",

    careLang: "ja",
    careTopic: "tokyo",
    crmAdminTab: "Inbox",

    storeSimStaff: 2,
    extraStaffMonthlyCost: 0,
    storeSimPlaying: false,
    storeSimClock: 360,
    storeSimMaxClock: 3991,
    storeSimTimer: null,

    activePnlPreset: "base",
    erpEntityFilter: "ALL",

    hotelDrawerLang: "ko",
    hotelPresetId: "normal",
    hotelForm: {
      presetId: "normal",
      skuKey: "C|240",
      dist: "7500",
      finSec: "50400",
      winId: "open"
    },
    drawerContextSku: "C",
    lastFocusedBeforeDrawer: null,
    suppressNextHashChange: false,
    pendingCrmPreviewSku: null,

    walkthroughOpen: false,
    walkthroughStep: 0
  };

  var AD_LOG_MAX_LINES = 500;

  try {
    var savedCrmRaw = window.sessionStorage.getItem("rockfish_onsite_crm_v4");
    if (savedCrmRaw) {
      var crmObj = JSON.parse(savedCrmRaw);
      if (crmObj && typeof crmObj === "object") {
        if (crmObj.shown === true) appState.onsiteCrmShownSession = true;
        if (crmObj.dismissed === true) appState.onsiteCrmDismissed = true;
      }
    }
  } catch (_) {}

  function persistOnsiteCrmSession() {
    try {
      window.sessionStorage.setItem("rockfish_onsite_crm_v4", JSON.stringify({
        shown: !!appState.onsiteCrmShownSession,
        dismissed: !!appState.onsiteCrmDismissed
      }));
    } catch (_) {}
  }

  try {
    var savedSessionRaw = window.sessionStorage.getItem("rockfish_ad_session_v4");
    if (savedSessionRaw) {
      var sObj = JSON.parse(savedSessionRaw);
      if (sObj && typeof sObj === "object") {
        if (Number(sObj.adOpSeq) >= 1 && Number(sObj.adOpSeq) < 100000) {
          appState.adOpSeq = Number(sObj.adOpSeq);
        }
        if (typeof sObj.adOpId === "string" && sObj.adOpId) {
          appState.adOpId = sObj.adOpId;
        }
        if (sObj.adExecutedIds && typeof sObj.adExecutedIds === "object") {
          appState.adExecutedIds = sObj.adExecutedIds;
        }
        if (sObj.adValidatedSnapshot && typeof sObj.adValidatedSnapshot === "object") {
          appState.adValidatedSnapshot = sObj.adValidatedSnapshot;
        }
        if (sObj.adApprovedSnapshot && typeof sObj.adApprovedSnapshot === "object") {
          appState.adApprovedSnapshot = sObj.adApprovedSnapshot;
        }
        var validStates = { DRAFT: 1, VALIDATED: 1, HUMAN_APPROVED: 1, EXECUTING: 1, VERIFIED: 1, CLOSED: 1, HALTED: 1 };
        if (sObj.adMachineState && validStates[sObj.adMachineState]) {
          appState.adMachineState = sObj.adMachineState;
        }
        if (typeof sObj.adStep5Status === "string" && sObj.adStep5Status) {
          appState.adStep5Status = sObj.adStep5Status;
        }
        if (Array.isArray(sObj.adHistory) && sObj.adHistory.length > 0) {
          appState.adHistory = sObj.adHistory.slice(0, AD_LOG_MAX_LINES);
        }
      }
    }
  } catch (_) {}

  function persistAdSessionState() {
    try {
      window.sessionStorage.setItem("rockfish_ad_session_v4", JSON.stringify({
        adOpSeq: appState.adOpSeq,
        adOpId: appState.adOpId,
        adMachineState: appState.adMachineState,
        adStep5Status: appState.adStep5Status,
        adExecutedIds: appState.adExecutedIds,
        adValidatedSnapshot: appState.adValidatedSnapshot,
        adApprovedSnapshot: appState.adApprovedSnapshot,
        adHistory: appState.adHistory.slice(0, AD_LOG_MAX_LINES)
      }));
    } catch (_) {}
  }

  /* ========================================================================
     0. EXACT BIGINT / INTEGER-STRING FORMATTERS (ZERO Number() PRECISION LOSS)
     ======================================================================== */
  function groupDigits(absDigits) {
    return String(absDigits).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function fmtSignedKrwBig(decStr) {
    var bi = BigInt(String(decStr).trim());
    if (bi === 0n) return "0원";
    var isNeg = bi < 0n;
    var absStr = (isNeg ? -bi : bi).toString();
    return (isNeg ? "−" : "+") + groupDigits(absStr) + "원";
  }

  function fmtPlainWonBig(decStr) {
    var bi = BigInt(String(decStr).trim());
    var isNeg = bi < 0n;
    var absStr = (isNeg ? -bi : bi).toString();
    return (isNeg ? "−₩" : "₩") + groupDigits(absStr);
  }

  function fmtPlainKrw(val) {
    return fmtPlainWonBig(String(Math.round(Number(val) || 0)));
  }

  function isNegBig(decStr) {
    return BigInt(String(decStr).trim()) < 0n;
  }

  function secToHhMm(secFromMidnight) {
    var s = Math.max(0, Math.round(Number(secFromMidnight) || 0));
    var hh = Math.floor(s / 3600);
    var mm = Math.floor((s % 3600) / 60);
    return String(hh).padStart(2, "0") + ":" + String(mm).padStart(2, "0");
  }

  var FALLBACK_SAFE_SKU = {
    id: "C",
    productNo: 4406,
    nameEn: "CURLY FUR BOOTS MIDDLE",
    nameKo: "컬리 퍼 부츠 미들",
    category: "Boots",
    colour: "Beige",
    isFootwear: true,
    listPrice: 132000,
    salePrice: 92400,
    discountPct: 30,
    sizes: ["230", "240", "250"],
    availSizeRatio: 0.67,
    edPriority: 1.0,
    officialImg: "assets/official/sku_curly_fur_boot.jpg",
    editorialImg: "assets/studio/editorial/C.webp",
    compImg: "assets/studio/comparison/C_orig_vs_editorial.webp",
    unwornDetailImg: "assets/studio/editorial/QD.webp",
    officialSha: "03e9ffa6be36c9ca3c881cbefcd71f24b4d4eed38adb4a5d7cdbddb4d21f115c",
    editorialSha: "0f1bc9bd6a3f3de9b5df0baecb293e306395e7dbb3982721c0fcae17588feb1a",
    unwornDetailSha: "03e9ffa6be36c9ca3c881cbefcd71f24b4d4eed38adb4a5d7cdbddb4d21f115c",
    gate3aScore: 97,
    shortDescKo: "",
    officialFitTip: "",
    careNoteKo: "",
    rainBasisKo: "",
    fabricSpec: "",
    officialUrl: "https://rockfish-weatherwear.co.kr/",
    protectedRegions: "",
    locationTitle: "",
    locationSpec: "",
    storeAtpSim: {}
  };

  function getValidSkus() {
    if (!DATA || !Array.isArray(DATA.skus)) return [];
    var out = [];
    for (var i = 0; i < DATA.skus.length; i++) {
      if (!(i in DATA.skus)) continue;
      var s = DATA.skus[i];
      if (s && typeof s === "object" && !Array.isArray(s) && typeof s.id === "string" && s.id.trim()) {
        out.push(s);
      }
    }
    return out;
  }

  function getSkuSafeSizes(skuObj) {
    if (!skuObj || !Array.isArray(skuObj.sizes)) return [];
    var out = [];
    for (var i = 0; i < skuObj.sizes.length; i++) {
      if ((i in skuObj.sizes) && typeof skuObj.sizes[i] === "string") {
        out.push(skuObj.sizes[i]);
      }
    }
    return out;
  }

  function getSku(id) {
    var list = getValidSkus();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0] || FALLBACK_SAFE_SKU;
  }

  function getStoreAtp(skuObj, sizeStr, storeKey) {
    if (!skuObj || typeof sizeStr !== "string" || !skuObj.storeAtpSim || typeof skuObj.storeAtpSim !== "object") return 0;
    if (!Object.prototype.hasOwnProperty.call(skuObj.storeAtpSim, sizeStr)) return 0;
    var szObj = skuObj.storeAtpSim[sizeStr];
    if (!szObj || typeof szObj !== "object" || !Object.prototype.hasOwnProperty.call(szObj, storeKey)) return 0;
    var st = szObj[storeKey];
    if (!st || typeof st !== "object") return 0;
    return Math.max(0, Number(st.onHand || 0) - Number(st.reserved || 0) - Number(st.safety || 0));
  }

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  /* ========================================================================
     1. LAZY MEDIA & ON-DEMAND WASM HYDRATION (R01, R07, R11, R16)
     ======================================================================== */
  var heroErrorBound = {};
  var heroMediaFailed = { video: {}, poster: {} };

  function showHeroPosterOrDoubleFallback(posterUrl) {
    var fbImg = document.getElementById("hero-fallback-img");
    var dblFb = document.getElementById("hero-double-fallback");
    if (!fbImg || !dblFb) return;
    if (!posterUrl || heroMediaFailed.poster[posterUrl] === true) {
      fbImg.style.display = "none";
      dblFb.classList.add("is-visible");
      return;
    }
    if (heroMediaFailed.poster[posterUrl] === false && fbImg.getAttribute("src") === posterUrl) {
      fbImg.style.display = "block";
      dblFb.classList.remove("is-visible");
      return;
    }
    fbImg.onload = function () {
      heroMediaFailed.poster[posterUrl] = false;
      fbImg.style.display = "block";
      dblFb.classList.remove("is-visible");
    };
    fbImg.onerror = function () {
      heroMediaFailed.poster[posterUrl] = true;
      fbImg.style.display = "none";
      dblFb.classList.add("is-visible");
    };
    fbImg.src = posterUrl;
  }

  function bindHeroVideoResilience(vidEl) {
    if (!vidEl || heroErrorBound[vidEl.id]) return;
    heroErrorBound[vidEl.id] = true;
    vidEl.addEventListener("error", function () {
      heroMediaFailed.video[vidEl.id] = true;
      vidEl.style.display = "none";
      var pUrl = vidEl.getAttribute("data-poster") || "assets/video/the-last-loop-poster.webp";
      showHeroPosterOrDoubleFallback(pUrl);
    });
  }

  function hydrateHeroMedia() {
    var deskVid = document.getElementById("hero-video-desktop");
    var mobVid = document.getElementById("hero-video-mobile");
    var fbImg = document.getElementById("hero-fallback-img");
    var dblFb = document.getElementById("hero-double-fallback");
    if (!deskVid || !mobVid) return;

    bindHeroVideoResilience(deskVid);
    bindHeroVideoResilience(mobVid);

    if (appState.part !== "store" || appState.activePdpSku) {
      deskVid.pause();
      mobVid.pause();
      return;
    }

    var isMobile = window.innerWidth <= 1024;
    var activeVid = isMobile ? mobVid : deskVid;
    var inactiveVid = isMobile ? deskVid : mobVid;

    inactiveVid.pause();
    inactiveVid.style.display = "none";

    var posterUrl = activeVid.getAttribute("data-poster");
    var videoUrl = activeVid.getAttribute("data-src");

    if (prefersReducedMotion()) {
      deskVid.pause();
      mobVid.pause();
      activeVid.style.display = "none";
      showHeroPosterOrDoubleFallback(posterUrl);
      return;
    }

    if (heroMediaFailed.video[activeVid.id] || activeVid.error || activeVid.networkState === 3) {
      activeVid.style.display = "none";
      showHeroPosterOrDoubleFallback(posterUrl);
      return;
    }

    if (fbImg) fbImg.style.display = "none";
    if (dblFb) dblFb.classList.remove("is-visible");
    activeVid.style.display = "";

    if (!activeVid.getAttribute("poster") && posterUrl) {
      activeVid.setAttribute("poster", posterUrl);
    }
    if (!activeVid.getAttribute("src") && videoUrl) {
      activeVid.preload = "metadata";
      activeVid.setAttribute("src", videoUrl);
      activeVid.load();
    }
    activeVid.play().catch(function () {
      if (activeVid.error || activeVid.networkState === 3) {
        heroMediaFailed.video[activeVid.id] = true;
        activeVid.style.display = "none";
        showHeroPosterOrDoubleFallback(posterUrl);
      }
    });
  }

  function hydrateStudioVideo(vidId) {
    var v = document.getElementById(vidId);
    if (!v) return null;
    var pUrl = v.getAttribute("data-poster");
    var sUrl = v.getAttribute("data-src");
    if (!v.getAttribute("poster") && pUrl) {
      v.setAttribute("poster", pUrl);
    }
    if (!v.getAttribute("src") && sUrl) {
      v.preload = "metadata";
      v.setAttribute("src", sUrl);
      v.load();
    }
    return v;
  }

  function pauseHiddenMedia() {
    var deskVid = document.getElementById("hero-video-desktop");
    var mobVid = document.getElementById("hero-video-mobile");
    var masterVid = document.getElementById("studio-master-video");
    var socialVid = document.getElementById("studio-social-video");

    if (appState.part !== "store" || appState.activePdpSku) {
      if (deskVid) deskVid.pause();
      if (mobVid) mobVid.pause();
    }
    if (!(appState.part === "studio" && appState.studioTab === "film")) {
      if (masterVid) {
        masterVid.pause();
        masterVid.muted = true;
      }
    }
    if (!(appState.part === "studio" && appState.studioTab === "global")) {
      if (socialVid) {
        socialVid.pause();
        socialVid.muted = true;
      }
    }
  }

  function setWasmBadge(text, isHold) {
    var badge = document.getElementById("wasm-engine-badge");
    if (!badge) return;
    badge.textContent = text;
    badge.className = "ev-badge " + (isHold ? "ev-badge--simulation" : "ev-badge--observed");
  }

  async function ensureEnginesReady(forceRetry) {
    try {
      await ENGINES.init(!!forceRetry);
      setWasmBadge("RUST + C++20 WASM READY", false);
      renderAllOpsViews();
      return true;
    } catch (err) {
      setWasmBadge("WASM UNAVAILABLE — 계산 보류", true);
      renderAllOpsViews();
      return false;
    }
  }

  function renderAllOpsViews() {
    renderAdAuditTable();
    renderMdPlanning();
    renderStoreSimAndFloor();
    renderBenchmarkTable();
    renderPnlAll();
    renderErpLedger();
  }

  /* ========================================================================
     2. SINGLE DETERMINISTIC HASH ROUTER (R02 & R03)
     ======================================================================== */
  var VALID_WEATHER_MODES = { Cold: "Cold", Rain: "Rain", Cool: "Cool", Mild: "Mild", All: "All" };

  function normalizeWeatherMode(rawMode) {
    var m = String(rawMode || "").trim();
    if (!m) return "Cold";
    if (VALID_WEATHER_MODES[m]) return VALID_WEATHER_MODES[m];
    var keys = Object.keys(VALID_WEATHER_MODES);
    for (var i = 0; i < keys.length; i++) {
      if (keys[i].toLowerCase() === m.toLowerCase()) return keys[i];
    }
    return null;
  }

  function syncWeatherButtonsUi(modeStr) {
    var norm = normalizeWeatherMode(modeStr) || "Cold";
    appState.weatherMode = norm;
    document.querySelectorAll("[data-weather]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-weather") === norm ? "true" : "false");
    });
  }

  function buildStoreListHash(cat, queryStr, weatherNavFlag, weatherModeStr) {
    var cleanCat = cat || "home";
    var cleanQ = String(queryStr || "").trim();
    var wMode = normalizeWeatherMode(weatherModeStr || "Cold") || "Cold";
    var wSuffix = wMode !== "Cold" ? ("?weather=" + encodeURIComponent(wMode)) : "";
    if (cleanQ) {
      if (cleanCat && cleanCat !== "home") {
        return "#/store/cat/" + encodeURIComponent(cleanCat) + "/search/" + encodeURIComponent(cleanQ) + wSuffix;
      }
      return "#/store/search/" + encodeURIComponent(cleanQ) + wSuffix;
    }
    if (cleanCat && cleanCat !== "home") {
      return "#/store/cat/" + encodeURIComponent(cleanCat) + wSuffix;
    }
    if (weatherNavFlag) {
      return "#/store/weather/" + encodeURIComponent(wMode);
    }
    return "#/store" + wSuffix;
  }

  function parseStoreListHash(listHash) {
    var h = String(listHash || "").trim();
    if (!h || h === "#" || h === "#/") {
      return { valid: true, hash: "#/store", cat: "home", query: "", weatherNav: false, weatherMode: "Cold" };
    }
    var qMark = h.indexOf("?");
    var pathPart = qMark >= 0 ? h.slice(0, qMark) : h;
    var queryPart = qMark >= 0 ? h.slice(qMark + 1) : "";
    var wParam = "Cold";
    var wValid = true;
    if (queryPart) {
      queryPart.split("&").forEach(function (kv) {
        if (!kv) return;
        var eq = kv.indexOf("=");
        var k = eq >= 0 ? kv.slice(0, eq) : kv;
        var v = eq >= 0 ? kv.slice(eq + 1) : "";
        if (k === "weather") {
          try {
            var nm = normalizeWeatherMode(decodeURIComponent(v));
            if (!nm) wValid = false;
            else wParam = nm;
          } catch (_) { wValid = false; }
        }
      });
    }
    if (!wValid) return { valid: false };

    if (pathPart === "#/store") {
      return {
        valid: true,
        hash: buildStoreListHash("home", "", false, wParam),
        cat: "home",
        query: "",
        weatherNav: false,
        weatherMode: wParam
      };
    }
    if (pathPart === "#/store/weather" || pathPart.indexOf("#/store/weather/") === 0) {
      var rawWm = pathPart === "#/store/weather" ? wParam : pathPart.slice("#/store/weather/".length).split("/")[0];
      var decWm = "Cold";
      try {
        decWm = normalizeWeatherMode(decodeURIComponent(rawWm));
      } catch (_) {
        return { valid: false };
      }
      if (!decWm) return { valid: false };
      return {
        valid: true,
        hash: "#/store/weather/" + encodeURIComponent(decWm),
        cat: "home",
        query: "",
        weatherNav: true,
        weatherMode: decWm
      };
    }
    if (pathPart.indexOf("#/store/search/") === 0) {
      var qOnly = "";
      try { qOnly = decodeURIComponent(pathPart.slice("#/store/search/".length) || "").trim(); } catch (_) { return { valid: false }; }
      return {
        valid: true,
        hash: buildStoreListHash("home", qOnly, false, wParam),
        cat: "home",
        query: qOnly,
        weatherNav: false,
        weatherMode: wParam
      };
    }
    if (pathPart.indexOf("#/store/cat/") === 0) {
      var rest = pathPart.slice("#/store/cat/".length);
      var smIdx = rest.indexOf("/search/");
      var cat = "All";
      var qCat = "";
      try {
        if (smIdx >= 0) {
          cat = decodeURIComponent(rest.slice(0, smIdx) || "All");
          qCat = decodeURIComponent(rest.slice(smIdx + "/search/".length) || "").trim();
        } else {
          cat = decodeURIComponent(rest.split("/")[0] || "All");
        }
      } catch (_) {
        return { valid: false };
      }
      return {
        valid: true,
        hash: buildStoreListHash(cat, qCat, false, wParam),
        cat: cat,
        query: qCat,
        weatherNav: false,
        weatherMode: wParam
      };
    }
    return { valid: false };
  }

  function originListContainsSku(listHash, skuId) {
    var parsed = parseStoreListHash(listHash);
    if (!parsed || !parsed.valid) return false;
    var s = getValidSkus().filter(function (x) { return x.id === skuId; })[0];
    if (!s) return false;
    if (parsed.cat === "Shoes" && !s.isFootwear) return false;
    if (parsed.cat !== "home" && parsed.cat !== "All" && parsed.cat !== "Shoes" && s.category !== parsed.cat) {
      return false;
    }
    if (parsed.query) {
      var ql = parsed.query.toLowerCase();
      var hit = String(s.nameEn || "").toLowerCase().indexOf(ql) >= 0 ||
        String(s.nameKo || "").toLowerCase().indexOf(ql) >= 0 ||
        String(s.category || "").toLowerCase().indexOf(ql) >= 0 ||
        String(s.colour || "").toLowerCase().indexOf(ql) >= 0;
      if (!hit) return false;
    } else if (parsed.cat === "home" && parsed.weatherMode === "Rain" && s.excludeInRain) {
      return false;
    }
    return true;
  }

  function buildPdpRouteHash(skuId, explicitOriginHash, extraQuery) {
    var baseOrigin = explicitOriginHash !== undefined
      ? explicitOriginHash
      : (appState.part === "store" ? (appState.activePdpSku ? appState.pdpOriginListHash : appState.lastStoreListHash) : "#/store");
    var qParts = [];
    if (baseOrigin && baseOrigin !== "#/store" && originListContainsSku(baseOrigin, skuId)) {
      var normOrig = parseStoreListHash(baseOrigin).hash;
      qParts.push("from=" + encodeURIComponent(normOrig));
    }
    if (extraQuery) {
      qParts.push(extraQuery);
    }
    return "#/store/pdp/" + encodeURIComponent(skuId) + (qParts.length ? ("?" + qParts.join("&")) : "");
  }

  function navigateSync(targetHash, skipScrollTop) {
    var norm = targetHash || "#/store";
    if (window.location.hash !== norm) {
      appState.suppressNextHashChange = true;
      window.location.hash = norm;
    }
    applyHashRoute(!!skipScrollTop);
  }

  function navigateTo(targetHash) {
    navigateSync(targetHash, false);
  }

  function setActivePart(partName) {
    appState.part = partName;
    var map = { store: "view-store", studio: "view-studio", ops: "view-ops" };
    Object.keys(map).forEach(function (k) {
      var el = document.getElementById(map[k]);
      if (el) el.classList.toggle("is-active", k === partName);
    });
    var tabMap = { store: "ptab-store", studio: "ptab-studio", ops: "ptab-ops" };
    Object.keys(tabMap).forEach(function (k) {
      var btn = document.getElementById(tabMap[k]);
      if (btn) btn.setAttribute("aria-selected", k === partName ? "true" : "false");
    });
    pauseHiddenMedia();
  }

  function switchStudioTab(tabId) {
    var validTabs = { film: true, editorial: true, "pdp-lab": true, global: true, sampling: true };
    if (!validTabs[tabId]) tabId = "film";
    appState.studioTab = tabId;
    document.querySelectorAll("[data-studio-tab]").forEach(function (b) {
      b.setAttribute("aria-selected", b.getAttribute("data-studio-tab") === tabId ? "true" : "false");
    });
    document.querySelectorAll(".studio-panel").forEach(function (p) {
      p.classList.toggle("is-active", p.id === "studio-panel-" + tabId);
    });
    pauseHiddenMedia();
    if (tabId === "film") {
      hydrateStudioVideo("studio-master-video");
    } else if (tabId === "global") {
      hydrateStudioVideo("studio-social-video");
    } else if (tabId === "sampling") {
      trigger3dMount(appState.active3dModel);
    }
  }

  function switchOpsTab(tabId) {
    var validOps = { audit: true, demand: true, crm: true, store: true, "erp-pnl": true };
    if (!validOps[tabId]) tabId = "audit";
    appState.opsTab = tabId;
    document.querySelectorAll("[data-ops-tab]").forEach(function (b) {
      b.setAttribute("aria-selected", b.getAttribute("data-ops-tab") === tabId ? "true" : "false");
    });
    document.querySelectorAll(".ops-panel").forEach(function (p) {
      p.classList.toggle("is-active", p.id === "ops-panel-" + tabId);
    });
    syncOpsTodayPriorityBar();
    ensureEnginesReady(false).then(function () {
      if (tabId === "store") {
        renderStoreSimAndFloor();
      } else if (tabId === "erp-pnl") {
        renderPnlAll();
        renderErpLedger();
      }
    });
  }

  function applyHashRoute(skipScrollTop) {
    var hash = window.location.hash || "#/store";
    clearPdpTimer();

    if (hash.indexOf("#/studio") === 0) {
      setActivePart("studio");
      var sub = hash.split("/")[2] || "film";
      switchStudioTab(sub);
      if (!skipScrollTop) window.scrollTo(0, 0);
      return;
    }

    if (hash.indexOf("#/ops") === 0) {
      setActivePart("ops");
      var osub = hash.split("/")[2] || "audit";
      switchOpsTab(osub);
      if (!skipScrollTop) window.scrollTo(0, 0);
      return;
    }

    setActivePart("store");
    if (hash.indexOf("#/store/pdp/") === 0) {
      var rawPdpSeg = hash.slice("#/store/pdp/".length);
      var qPos = rawPdpSeg.indexOf("?");
      var skuId = decodeURIComponent(qPos >= 0 ? rawPdpSeg.slice(0, qPos) : rawPdpSeg) || "C";
      var qRaw = qPos >= 0 ? rawPdpSeg.slice(qPos + 1) : "";
      var fromCandidate = "";
      var hasCrmParam = false;
      if (qRaw) {
        qRaw.split("&").forEach(function (kv) {
          var eq = kv.indexOf("=");
          var k = eq >= 0 ? kv.slice(0, eq) : kv;
          var v = eq >= 0 ? kv.slice(eq + 1) : "";
          if (k === "crm_preview" && v === "1") hasCrmParam = true;
          if (k === "from" && v) {
            try { fromCandidate = decodeURIComponent(v); } catch (_) {}
          }
        });
      }
      var validOrigin = (fromCandidate && originListContainsSku(fromCandidate, skuId))
        ? parseStoreListHash(fromCandidate).hash
        : "#/store";
      appState.pdpOriginListHash = validOrigin;
      appState.lastStoreListHash = validOrigin;
      var origInfo = parseStoreListHash(validOrigin);
      appState.storeCategory = origInfo.cat;
      appState.storeSearch = origInfo.query;
      appState.storeWeatherNavActive = origInfo.weatherNav;
      syncWeatherButtonsUi(origInfo.weatherMode || "Cold");
      var pdpSInput = document.getElementById("store-search-input");
      var pdpSDrawer = document.getElementById("store-search-drawer");
      var pdpSBtn = document.getElementById("btn-toggle-search");
      if (pdpSInput) pdpSInput.value = origInfo.query;
      if (pdpSDrawer) pdpSDrawer.classList.toggle("is-open", !!origInfo.query);
      if (pdpSBtn) pdpSBtn.setAttribute("aria-expanded", origInfo.query ? "true" : "false");

      var forceCrm = hasCrmParam || (appState.pendingCrmPreviewSku === skuId);
      appState.pendingCrmPreviewSku = null;
      openPdpView(skuId, forceCrm, !!skipScrollTop);
      return;
    }

    var sInput = document.getElementById("store-search-input");
    var sDrawer = document.getElementById("store-search-drawer");
    var sBtn = document.getElementById("btn-toggle-search");

    var parsedList = parseStoreListHash(hash);
    if (parsedList && parsedList.valid) {
      appState.storeSearch = parsedList.query;
      if (sInput) sInput.value = parsedList.query;
      if (sDrawer) sDrawer.classList.toggle("is-open", !!parsedList.query);
      if (sBtn) sBtn.setAttribute("aria-expanded", parsedList.query ? "true" : "false");
      appState.lastStoreListHash = parsedList.hash;
      appState.storeWeatherNavActive = !!parsedList.weatherNav;
      syncWeatherButtonsUi(parsedList.weatherMode || "Cold");
      closePdpView();
      setStoreCategory(parsedList.cat || "home");
      if (parsedList.weatherNav) {
        var wSec = document.getElementById("weather-edit-sec");
        if (wSec && !skipScrollTop) wSec.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      } else if (!skipScrollTop) {
        window.scrollTo(0, 0);
      }
      return;
    }

    appState.storeSearch = "";
    if (sInput) sInput.value = "";
    if (sDrawer) sDrawer.classList.remove("is-open");
    if (sBtn) sBtn.setAttribute("aria-expanded", "false");
    appState.lastStoreListHash = "#/store";
    appState.storeWeatherNavActive = false;
    syncWeatherButtonsUi("Cold");
    closePdpView();
    setStoreCategory("home");
    if (!skipScrollTop) window.scrollTo(0, 0);
  }

  /* ========================================================================
     3. PART 01 — STORE, SEARCH RESET & WEATHER EDIT (R02, R03, R09)
     ======================================================================== */
  function updateStoreNavHighlight() {
    document.querySelectorAll("#store-cat-pills .cat-pill").forEach(function (b) {
      var isPressed = !appState.activePdpSku && !appState.storeSearch && b.getAttribute("data-cat") === appState.storeCategory;
      b.setAttribute("aria-pressed", isPressed ? "true" : "false");
    });

    document.querySelectorAll("[data-store-nav]").forEach(function (b) {
      var target = b.getAttribute("data-store-nav");
      var active = false;
      if (appState.activePdpSku) {
        var pSku = getSku(appState.activePdpSku);
        active = (target === "Shoes" && pSku.isFootwear) || (target === "Accessories" && !pSku.isFootwear);
      } else if (!appState.storeWeatherNavActive) {
        active = target === appState.storeCategory;
      }
      b.classList.toggle("is-current", active);
    });

    var wNav = document.querySelector("[data-store-weather-nav]");
    if (wNav) {
      wNav.classList.toggle("is-current", !appState.activePdpSku && appState.storeWeatherNavActive);
    }
  }

  function setStoreCategory(cat) {
    appState.storeCategory = cat;
    updateStoreNavHighlight();

    var heroSec = document.getElementById("store-hero-sec");
    var spreadSec = document.getElementById("store-editorial-spread");
    var filterBanner = document.getElementById("store-filter-banner");
    var filterText = document.getElementById("store-filter-text");

    if (cat === "home" && !appState.storeSearch) {
      if (heroSec) heroSec.style.display = "";
      if (spreadSec) spreadSec.style.display = "";
      if (filterBanner) filterBanner.style.display = "none";
      if (filterText) filterText.textContent = "";
      hydrateHeroMedia();
    } else {
      if (heroSec) heroSec.style.display = "none";
      if (spreadSec) spreadSec.style.display = "none";
      if (filterBanner) filterBanner.style.display = "flex";
      if (filterText) {
        var catLabel = cat === "Shoes" ? "Shoes (신발 전체 7종)" : (cat === "Accessories" ? "Accessories (액세서리 2종)" : cat);
        filterText.textContent = appState.storeSearch
          ? ("검색 결과: \"" + appState.storeSearch + "\"" + (cat !== "home" ? " · 분류: " + catLabel : ""))
          : ("카테고리 보기: " + catLabel);
      }
      pauseHiddenMedia();
    }
    renderStoreProducts();
  }

  function resetStoreFiltersAndGoHome() {
    appState.storeSearch = "";
    appState.weatherMode = "Cold";
    appState.storeWeatherNavActive = false;
    var sInput = document.getElementById("store-search-input");
    if (sInput) sInput.value = "";
    var sDrawer = document.getElementById("store-search-drawer");
    var sBtn = document.getElementById("btn-toggle-search");
    if (sDrawer) sDrawer.classList.remove("is-open");
    if (sBtn) sBtn.setAttribute("aria-expanded", "false");
    document.querySelectorAll("[data-weather]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-weather") === "Cold" ? "true" : "false");
    });
    navigateTo("#/store");
  }

  function renderStoreProducts() {
    var grid = document.getElementById("store-product-grid");
    if (!grid) return;

    var wMode = DATA.weatherModes[appState.weatherMode] || DATA.weatherModes.Cold;
    document.getElementById("weather-cond-readout").textContent = wMode.simCond;
    document.getElementById("weather-quote-en").textContent = wMode.quoteEn;
    document.getElementById("weather-quote-ko").textContent = wMode.quoteKo;

    var items = getValidSkus();

    if (appState.storeCategory === "Shoes") {
      items = items.filter(function (s) { return s.isFootwear === true; });
    } else if (appState.storeCategory !== "home" && appState.storeCategory !== "All") {
      items = items.filter(function (s) { return s.category === appState.storeCategory; });
    }

    if (appState.storeSearch) {
      var q = appState.storeSearch.toLowerCase();
      items = items.filter(function (s) {
        return String(s.nameEn || "").toLowerCase().indexOf(q) >= 0 ||
          String(s.nameKo || "").toLowerCase().indexOf(q) >= 0 ||
          String(s.category || "").toLowerCase().indexOf(q) >= 0 ||
          String(s.colour || "").toLowerCase().indexOf(q) >= 0;
      });
    }

    if (appState.storeCategory === "home" && !appState.storeSearch && appState.weatherMode === "Rain") {
      items = items.filter(function (s) { return !s.excludeInRain; });
    }

    var scored = items.map(function (s) {
      var wm = (s.weatherMatch && s.weatherMatch[appState.weatherMode] !== undefined)
        ? s.weatherMatch[appState.weatherMode]
        : 0.7;
      var score = ENGINES.computeWeatherScore(wm, s.availSizeRatio, s.edPriority, 0.5);
      return { sku: s, score: score };
    });

    scored.sort(function (a, b) { return b.score - a.score; });

    if (scored.length === 0) {
      grid.innerHTML =
        "<div style='grid-column:1/-1;padding:32px;border:1px solid var(--line);background:var(--studio-white);display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;'>" +
          "<span>조건에 해당하는 상품이 없습니다. 검색어나 카테고리 필터를 초기화해 주세요.</span>" +
          "<button type='button' class='btn btn--ghost btn--sm' data-reset-store-all='true'>검색·필터 초기화 (홈 9종 복귀)</button>" +
        "</div>";
      return;
    }

    grid.innerHTML = scored.map(function (entry) {
      var s = entry.sku;
      var priceHtml = s.discountPct > 0
        ? "<span class='price-list num'>" + fmtPlainKrw(s.listPrice) + "</span>" +
          "<span class='price-sale num'>" + fmtPlainKrw(s.salePrice) + "</span>" +
          "<span class='price-disc num'>" + s.discountPct + "%</span>"
        : "<span class='price-sale num'>" + fmtPlainKrw(s.salePrice) + "</span>";

      return (
        "<article class='product-card' data-card-sku='" + s.id + "'>" +
          "<div class='product-card__stage' tabindex='0' role='button' aria-label='" + s.nameEn + " 상세 보기' data-open-pdp='" + s.id + "'>" +
            "<img src='" + s.officialImg + "' alt='" + s.nameEn + " 정품 스튜디오 원본' class='product-card__img product-card__img--studio' loading='lazy'>" +
            "<img src='" + s.editorialImg + "' alt='" + s.nameEn + " 착용 화보 (AI 연출 이미지)' class='product-card__img product-card__img--editorial' loading='lazy'>" +
            "<span class='product-card__ai-tag'>AI 연출 이미지</span>" +
          "</div>" +
          "<div class='product-card__actions-row'>" +
            "<button type='button' class='look-toggle-btn' aria-pressed='false' data-toggle-look='" + s.id + "'>착용 보기</button>" +
            "<button type='button' class='look-toggle-btn' data-open-pdp='" + s.id + "'>상세 보기 →</button>" +
          "</div>" +
          "<div class='product-card__meta'>" +
            "<button type='button' class='product-card__title-btn' data-open-pdp='" + s.id + "'>" +
              "<span class='product-card__name'>" + s.nameEn + "</span>" +
              "<span class='product-card__colour'>" + s.colour + " · " + s.nameKo + "</span>" +
            "</button>" +
            "<div class='product-card__prices'>" + priceHtml + "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    grid.querySelectorAll(".product-card").forEach(function (card) {
      var sx = null;
      card.addEventListener("touchstart", function (e) {
        if (e.touches && e.touches[0]) sx = e.touches[0].clientX;
      }, { passive: true });
      card.addEventListener("touchend", function (e) {
        if (sx === null || !e.changedTouches || !e.changedTouches[0]) return;
        var dx = e.changedTouches[0].clientX - sx;
        sx = null;
        if (Math.abs(dx) > 32) {
          var showEd = !card.classList.contains("is-editorial-shown");
          card.classList.toggle("is-editorial-shown", showEd);
          var btn = card.querySelector("[data-toggle-look]");
          if (btn) {
            btn.setAttribute("aria-pressed", showEd ? "true" : "false");
            btn.textContent = showEd ? "정품 보기" : "착용 보기";
          }
        }
      }, { passive: true });
    });
  }

  /* ========================================================================
     4. PRODUCT DETAIL PAGE (PDP 7:5 Layout, Explicit Size Selection — R09)
     ======================================================================== */
  function clearPdpTimer() {
    if (appState.pdpTimerId) {
      clearTimeout(appState.pdpTimerId);
      appState.pdpTimerId = null;
    }
  }

  function closePdpView() {
    appState.activePdpSku = null;
    clearPdpTimer();
    document.getElementById("store-home-subview").style.display = "";
    document.getElementById("store-pdp-subview").style.display = "none";
    updateStoreNavHighlight();
  }

  function openPdpView(skuId, forceShowCrmPreview, skipScrollTop) {
    var s = getSku(skuId);
    appState.activePdpSku = s.id;
    appState.drawerContextSku = s.id;
    setActivePart("store");
    document.getElementById("store-home-subview").style.display = "none";
    document.getElementById("store-pdp-subview").style.display = "block";
    updateStoreNavHighlight();

    document.querySelectorAll(".pdp-sku-switcher [data-open-pdp]").forEach(function (b) {
      b.classList.toggle("btn--ghost", b.getAttribute("data-open-pdp") !== s.id);
    });

    var galleryItems = s.pdpGallery || [
      { img: s.officialImg, label: "01 실제 정품 스튜디오 원본", badge: "정품 원본 · OBSERVED", pos: "center center" },
      { img: s.editorialImg, label: "02 시즌 로케이션 착화 화보", badge: "AI 연출 이미지", pos: "center center" },
      { img: s.compImg, label: "03 정품 원본 대비 1:1 디테일 대조", badge: "1:1 원본 대조", pos: "center center", wide: true }
    ];

    var galHtml = galleryItems.map(function (g) {
      var styleStr = "object-position:" + (g.pos || "center center") + ";" + (g.scale ? "transform:scale(" + g.scale + ");" : "");
      return (
        "<figure class='pdp-gallery__item" + (g.wide ? " pdp-gallery__item--wide" : "") + "' style='margin:0;'>" +
          "<div class='pdp-gallery__img-wrap'>" +
            "<img src='" + g.img + "' alt='" + s.nameEn + " - " + g.label + "' style='" + styleStr + "'>" +
          "</div>" +
          "<figcaption class='pdp-gallery__cap'>" +
            "<span>" + g.label + "</span>" +
            "<strong>" + g.badge + "</strong>" +
          "</figcaption>" +
        "</figure>"
      );
    }).join("");

    var selSize = appState.selectedSizeBySku[s.id] || "";
    var safePdpSizes = getSkuSafeSizes(s);
    var sizeBtnsHtml = safePdpSizes.map(function (sz) {
      var sAtp = getStoreAtp(s, sz, "seongsu");
      var hAtp = getStoreAtp(s, sz, "hannam");
      var seongsuZero = sAtp === 0;
      return (
        "<button type='button' role='radio' class='size-btn num" + (seongsuZero ? " is-low" : "") + "' " +
          "aria-checked='" + (selSize === sz ? "true" : "false") + "' data-select-size='" + sz + "'>" +
          "<span>" + sz + (seongsuZero ? " · 성수품절" : "") + "</span>" +
          "<span class='size-sim-sub'>성수 " + sAtp + " · 한남 " + hAtp + " (SIMULATION)</span>" +
        "</button>"
      );
    }).join("");

    var hasValidPdpPrice = typeof s.salePrice === "number" && Number.isSafeInteger(s.salePrice) && s.salePrice > 0;
    var hasValidListPrice = typeof s.listPrice === "number" && Number.isSafeInteger(s.listPrice) && s.listPrice > 0;
    var priceBlock = !hasValidPdpPrice
      ? "<div style='display:flex;align-items:baseline;gap:10px;margin:6px 0 14px;flex-wrap:wrap;'>" +
          "<strong class='val-neg' style='font-size:18px;'>판매가 근거 점검 필요 (가격 결손)</strong>" +
        "</div>"
      : (s.discountPct > 0 && hasValidListPrice
          ? "<div class='num' style='font-size:14px;color:var(--pewter);text-decoration:line-through;'>" + fmtPlainKrw(s.listPrice) + "</div>" +
            "<div style='display:flex;align-items:baseline;gap:10px;margin:4px 0 14px;flex-wrap:wrap;'>" +
              "<strong class='num' style='font-size:24px;'>" + fmtPlainKrw(s.salePrice) + "</strong>" +
              "<span class='num' style='font-size:16px;font-weight:600;color:var(--accent);'>" + s.discountPct + "%</span>" +
              "<span class='ev-badge ev-badge--observed'>공식몰 실측가 · OBSERVED</span>" +
            "</div>"
          : "<div style='display:flex;align-items:baseline;gap:10px;margin:6px 0 14px;flex-wrap:wrap;'>" +
              "<strong class='num' style='font-size:24px;'>" + fmtPlainKrw(s.salePrice) + "</strong>" +
              "<span class='ev-badge ev-badge--observed'>공식몰 실측가 · OBSERVED</span>" +
            "</div>");

    var mount = document.getElementById("pdp-content-mount");
    mount.innerHTML =
      "<div class='pdp-gallery'>" + galHtml + "</div>" +
      "<aside class='pdp-buy-panel' aria-label='상품 옵션 및 구매 영역'>" +
        "<span class='eyebrow'>" + s.category + " · PRODUCT #" + s.productNo + "</span>" +
        "<h1 style='margin:0 0 4px;font-size:24px;font-weight:500;'>" + s.nameEn + "</h1>" +
        "<div style='font-size:14px;color:var(--muted);margin-bottom:14px;'>" + s.colour + " · " + s.nameKo + "</div>" +
        priceBlock +
        "<p style='font-size:14px;margin:0 0 18px;'>" + s.shortDescKo + "</p>" +
        "<div style='font-size:13px;font-weight:500;'>Colour: <span style='color:var(--muted);'>" + s.colour + "</span></div>" +
        "<div style='margin-top:12px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;'>" +
          "<span style='font-size:13px;font-weight:500;'>Size 선택 (모의 매장재고 · SIMULATION)</span>" +
          "<span id='pdp-size-status' style='font-size:12px;color:var(--muted);'>" + (selSize ? ("선택됨: " + selSize) : "옵션을 먼저 선택해 주세요") + "</span>" +
        "</div>" +
        "<div class='size-grid' role='radiogroup' aria-label='사이즈 선택'>" + sizeBtnsHtml + "</div>" +

        "<div id='pdp-onsite-crm-banner' class='onsite-crm-inline" + (forceShowCrmPreview ? " is-visible" : "") + "'>" +
          "<div style='display:flex;justify-content:space-between;align-items:flex-start;gap:8px;'>" +
            "<div>" +
              "<strong>사이즈 선택이 고민되시나요? (인라인 도움말)</strong><br>" +
              "<span style='color:var(--muted);'>" + s.officialFitTip + "</span>" +
            "</div>" +
            "<button type='button' class='btn btn--ghost btn--sm' id='btn-dismiss-crm'>닫기</button>" +
          "</div>" +
          "<div style='margin-top:8px;'>" +
            "<button type='button' class='btn btn--ghost btn--sm' data-open-drawer='fit'>공식 사이즈 안내 열기</button>" +
          "</div>" +
        "</div>" +

        "<div class='pdp-util-btns'>" +
          "<button type='button' class='btn btn--ghost' data-open-drawer='fit'>사이즈 안내</button>" +
          "<button type='button' class='btn btn--ghost' data-open-drawer='stores'>매장 모의 재고</button>" +
        "</div>" +
        "<div class='pdp-primary-btns'>" +
          "<button type='button' class='btn btn--ghost' id='btn-add-bag'>장바구니 담기</button>" +
          "<button type='button' class='btn' id='btn-exp-checkout'>구매하기 (체험)</button>" +
        "</div>" +
        "<div id='pdp-action-feedback' role='status' aria-live='polite' style='display:none;margin-bottom:14px;padding:10px 12px;background:var(--porcelain);border:1px solid var(--navy);font-size:13px;'></div>" +

        "<div class='pdp-care-note'>" +
          "<strong>착화 및 우천 안내:</strong> " + s.careNoteKo +
          "<div style='margin-top:6px;font-size:12px;color:var(--muted);'>기상 큐레이션 근거: " + s.rainBasisKo + "</div>" +
        "</div>" +

        "<div class='accordion-list'>" +
          "<div class='accordion-item is-open'>" +
            "<button type='button' class='accordion-trigger' data-acc-toggle><span>Details &amp; Official Source</span><span>−</span></button>" +
            "<div class='accordion-panel'>" + s.fabricSpec + "<br>공식몰 원본 상품 주소: <a href='" + s.officialUrl + "' target='_blank' rel='noopener'>" + s.officialUrl + "</a></div>" +
          "</div>" +
          "<div class='accordion-item'>" +
            "<button type='button' class='accordion-trigger' data-acc-toggle><span>Fabric &amp; Weather Care</span><span>+</span></button>" +
            "<div class='accordion-panel'>" + s.careNoteKo + "<br>" + s.rainBasisKo + "</div>" +
          "</div>" +
          "<div class='accordion-item'>" +
            "<button type='button' class='accordion-trigger' data-acc-toggle><span>Delivery &amp; Portfolio Notice</span><span>+</span></button>" +
            "<div class='accordion-panel'>본 스토어는 포트폴리오 UX 실증 환경입니다. 옵션별 점포 ATP 수량은 시뮬레이션(SIMULATION)이며 실제 결제는 발생하지 않습니다.</div>" +
          "</div>" +
        "</div>" +
      "</aside>";

    bindPdpEvents(s, !!forceShowCrmPreview);

    clearPdpTimer();
    if (!forceShowCrmPreview && !selSize && !appState.onsiteCrmShownSession && !appState.onsiteCrmDismissed) {
      appState.pdpTimerId = setTimeout(function () {
        if (!appState.selectedSizeBySku[s.id] && !appState.onsiteCrmShownSession && !appState.onsiteCrmDismissed) {
          var b = document.getElementById("pdp-onsite-crm-banner");
          if (b) {
            b.classList.add("is-visible");
            appState.onsiteCrmShownSession = true;
            persistOnsiteCrmSession();
          }
        }
      }, 45000);
    }
    if (!skipScrollTop) window.scrollTo(0, 0);
  }

  function bindPdpEvents(sku, isExplicitPreview) {
    var mount = document.getElementById("pdp-content-mount");
    mount.querySelectorAll("[data-select-size]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var sz = btn.getAttribute("data-select-size");
        appState.selectedSizeBySku[sku.id] = sz;
        mount.querySelectorAll("[data-select-size]").forEach(function (b) {
          b.setAttribute("aria-checked", b === btn ? "true" : "false");
        });
        var st = document.getElementById("pdp-size-status");
        if (st) st.textContent = "선택됨: " + sz;
        var fb = document.getElementById("pdp-action-feedback");
        if (fb) fb.style.display = "none";
      });
    });

    var disBtn = document.getElementById("btn-dismiss-crm");
    if (disBtn) {
      disBtn.addEventListener("click", function () {
        if (!isExplicitPreview) {
          appState.onsiteCrmDismissed = true;
          appState.onsiteCrmShownSession = true;
          persistOnsiteCrmSession();
        }
        var b = document.getElementById("pdp-onsite-crm-banner");
        if (b) b.classList.remove("is-visible");
      });
    }

    function requireExplicitSizeSelection() {
      var sz = appState.selectedSizeBySku[sku.id];
      if (!sz) {
        var fb = document.getElementById("pdp-action-feedback");
        if (fb) {
          fb.style.display = "block";
          fb.style.borderColor = "var(--accent)";
          fb.style.background = "#fdf6f6";
          fb.textContent = "먼저 사이즈(옵션)를 선택해 주세요. 옵션을 명시적으로 선택하기 전에는 장바구니 담기 및 주문이 보류됩니다.";
        }
        var firstSzBtn = mount.querySelector("[data-select-size]");
        if (firstSzBtn) firstSzBtn.focus();
        return null;
      }
      return sz;
    }

    var addBtn = document.getElementById("btn-add-bag");
    if (addBtn) {
      addBtn.addEventListener("click", function () {
        var sz = requireExplicitSizeSelection();
        if (!sz) return;
        addToBag(sku, sz);
        var fb = document.getElementById("pdp-action-feedback");
        if (fb) {
          fb.style.display = "block";
          fb.style.borderColor = "var(--navy)";
          fb.style.background = "var(--porcelain)";
          fb.textContent = sku.nameEn + " (" + sz + ") 상품이 장바구니에 담겼습니다.";
        }
      });
    }

    var buyBtn = document.getElementById("btn-exp-checkout");
    if (buyBtn) {
      buyBtn.addEventListener("click", function () {
        var sz = requireExplicitSizeSelection();
        if (!sz) return;
        addToBag(sku, sz);
        openDrawer("bag", true);
      });
    }

    mount.querySelectorAll("[data-acc-toggle]").forEach(function (t) {
      t.addEventListener("click", function () {
        var item = t.closest(".accordion-item");
        var open = !item.classList.contains("is-open");
        item.classList.toggle("is-open", open);
        t.querySelector("span:last-child").textContent = open ? "−" : "+";
      });
    });
  }

  function addToBag(sku, size) {
    var existing = null;
    for (var i = 0; i < appState.bag.length; i++) {
      if (appState.bag[i].skuId === sku.id && appState.bag[i].size === size) {
        existing = appState.bag[i];
        break;
      }
    }
    if (existing) {
      existing.qty += 1;
    } else {
      appState.bag.push({ skuId: sku.id, nameEn: sku.nameEn, colour: sku.colour, size: size, price: sku.salePrice, img: sku.officialImg, qty: 1 });
    }
    updateBagBadge();
  }

  function updateBagBadge() {
    var total = appState.bag.reduce(function (acc, it) { return acc + it.qty; }, 0);
    var btn = document.getElementById("gnb-bag-btn");
    if (btn) btn.textContent = "BAG (" + total + ")";
  }

  /* ========================================================================
     5. FOCUS-TRAPPED DRAWERS: FIT GUIDE, STORE ATP, 4-LANG HOTEL, BAG (R09, R10, R16)
     ======================================================================== */
  function setBackgroundInert(flag) {
    BACKGROUND_IDS.forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      if (flag) {
        el.setAttribute("aria-hidden", "true");
        try { el.inert = true; } catch (_) {}
      } else {
        el.removeAttribute("aria-hidden");
        try { el.inert = false; } catch (_) {}
      }
    });
  }

  function getDrawerFocusables() {
    var panel = document.getElementById("global-drawer-panel");
    if (!panel) return [];
    var nodes = panel.querySelectorAll(
      "button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])"
    );
    return Array.prototype.filter.call(nodes, function (el) {
      return el.offsetParent !== null || el === document.activeElement;
    });
  }

  function openDrawer(kind, showCheckoutConfirm) {
    var backdrop = document.getElementById("global-drawer-backdrop");
    var titleEl = document.getElementById("drawer-title");
    var bodyEl = document.getElementById("drawer-body-mount");
    if (!backdrop.classList.contains("is-open")) {
      appState.lastFocusedBeforeDrawer = document.activeElement;
    }
    setBackgroundInert(true);
    backdrop.classList.add("is-open");

    if (kind === "fit") {
      titleEl.textContent = "공식 사이즈 안내 (Fit Guide)";
      renderFitDrawer(bodyEl);
    } else if (kind === "stores") {
      titleEl.textContent = "플래그십 매장 모의 재고 조회 (SIMULATION)";
      renderStoreStockDrawer(bodyEl);
    } else if (kind === "hotel") {
      var ht = DATA.hotelDeliveryI18n[appState.hotelDrawerLang || "ko"];
      titleEl.textContent = ht.title;
      ensureEnginesReady(false).then(function () {
        if (backdrop.classList.contains("is-open") && bodyEl.getAttribute("data-drawer-kind") === "hotel") {
          renderHotelDrawer(bodyEl, null);
        }
      });
      bodyEl.setAttribute("data-drawer-kind", "hotel");
      renderHotelDrawer(bodyEl, null);
    } else if (kind === "bag") {
      titleEl.textContent = "Shopping Bag & 구매 과정 체험";
      renderBagDrawer(bodyEl, !!showCheckoutConfirm);
    }

    if (kind !== "hotel") {
      bodyEl.setAttribute("data-drawer-kind", kind);
    }
    var closeBtn = document.getElementById("btn-close-drawer");
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    var backdrop = document.getElementById("global-drawer-backdrop");
    if (!backdrop.classList.contains("is-open")) return;
    backdrop.classList.remove("is-open");
    setBackgroundInert(false);
    if (appState.lastFocusedBeforeDrawer && typeof appState.lastFocusedBeforeDrawer.focus === "function") {
      try { appState.lastFocusedBeforeDrawer.focus(); } catch (_) {}
    }
  }

  function renderFitDrawer(bodyEl) {
    var sku = getSku(appState.drawerContextSku || "C");
    var validSkuList = getValidSkus();
    var skuOpts = (validSkuList.length ? validSkuList : [sku]).map(function (s) {
      return "<option value='" + s.id + "'" + (s.id === sku.id ? " selected" : "") + ">" + s.nameEn + " (" + s.colour + ")</option>";
    }).join("");

    bodyEl.innerHTML =
      "<div style='margin-bottom:14px;'>" +
        "<label for='fit-sku-sel' style='font-size:12px;color:var(--muted);display:block;margin-bottom:4px;'>대상 상품 선택</label>" +
        "<select id='fit-sku-sel' class='input-field'>" + skuOpts + "</select>" +
      "</div>" +
      "<div style='display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;'>" +
        "<div><label for='fit-usual-mm' style='font-size:12px;display:block;'>평소 착용 사이즈 (참고)</label>" +
          "<select id='fit-usual-mm' class='input-field num'>" +
            "<option value='230'>230 mm</option><option value='235'>235 mm</option><option value='240' selected>240 mm</option><option value='245'>245 mm</option><option value='250'>250 mm</option>" +
          "</select></div>" +
        "<div><label for='fit-sock' style='font-size:12px;display:block;'>함께 착용할 양말</label>" +
          "<select id='fit-sock' class='input-field'><option value='thin'>일반 양말 / 타이츠</option><option value='thick' selected>두꺼운 겨울 울 양말</option></select></div>" +
      "</div>" +
      "<div id='fit-result-box' style='padding:16px;background:var(--studio-white);border:1px solid var(--line);font-size:13px;'></div>";

    function updateFit() {
      var s = getSku(document.getElementById("fit-sku-sel").value);
      appState.drawerContextSku = s.id;
      var out = document.getElementById("fit-result-box");
      out.innerHTML =
        "<span class='ev-badge ev-badge--observed' style='margin-bottom:8px;'>공식몰 안내 기준 · 가상 인솔표 배제 (§7.6)</span>" +
        "<p style='margin:6px 0 10px;font-weight:500;'>" + s.nameEn + " (" + s.colour + " · #" + s.productNo + ")</p>" +
        "<p style='margin:0 0 10px;color:var(--ink);'><strong>공식 핏 가이드:</strong> " + s.officialFitTip + "</p>" +
        "<div style='padding:10px 12px;background:var(--porcelain);border:1px solid var(--line);font-size:12px;margin-bottom:10px;'>" +
          "<strong>공식 출시 선택지:</strong> <span class='num'>" + getSkuSafeSizes(s).join(" / ") + "</span>" +
        "</div>" +
        "<div style='font-size:12px;color:var(--muted);'>" +
          "실측 내부 인솔 길이(mm) 및 UK 공식 환산표가 검증되기 전까지 임의의 가상 수치로 권장 사이즈를 단정 계산하지 않으며, 재고 유무에 따라 안내를 바꾸지 않습니다.<br>" +
          "출처: <a href='" + s.officialUrl + "' target='_blank' rel='noopener'>" + s.officialUrl + "</a>" +
        "</div>";
    }

    bodyEl.querySelectorAll("select").forEach(function (el) {
      el.addEventListener("change", updateFit);
    });
    updateFit();
  }

  function renderStoreStockDrawer(bodyEl) {
    var sku = getSku(appState.drawerContextSku || "C");
    var initSizes = getSkuSafeSizes(sku);
    var sz = appState.selectedSizeBySku[sku.id] || initSizes[0] || "";
    var validSkuList = getValidSkus();
    var skuOpts = (validSkuList.length ? validSkuList : [sku]).map(function (s) {
      return "<option value='" + s.id + "'" + (s.id === sku.id ? " selected" : "") + ">" + s.nameEn + " (#" + s.productNo + ")</option>";
    }).join("");

    bodyEl.innerHTML =
      "<div style='margin-bottom:12px;display:flex;gap:6px;flex-wrap:wrap;'>" +
        "<span class='ev-badge ev-badge--observed'>매장 주소·영업시간 · OBSERVED</span>" +
        "<span class='ev-badge ev-badge--simulation'>점포별 수량(ATP) · SIMULATION</span>" +
      "</div>" +
      "<div style='display:grid;grid-template-columns:2fr 1fr;gap:10px;margin-bottom:16px;'>" +
        "<div><label for='st-sku' style='font-size:12px;display:block;'>상품</label><select id='st-sku' class='input-field'>" + skuOpts + "</select></div>" +
        "<div><label for='st-size' style='font-size:12px;display:block;'>옵션 (SIMULATION)</label><select id='st-size' class='input-field'></select></div>" +
      "</div>" +
      "<div id='st-atp-cards'></div>";

    var skuSel = document.getElementById("st-sku");
    var szSel = document.getElementById("st-size");

    function populateSizes() {
      var cur = getSku(skuSel.value);
      appState.drawerContextSku = cur.id;
      szSel.innerHTML = getSkuSafeSizes(cur).map(function (z) {
        return "<option value='" + z + "'" + (z === sz ? " selected" : "") + ">" + z + " (SIMULATION)</option>";
      }).join("");
      renderAtp();
    }

    function renderAtp() {
      var cur = getSku(skuSel.value);
      var z = szSel.value;
      var sAtp = getStoreAtp(cur, z, "seongsu");
      var hAtp = getStoreAtp(cur, z, "hannam");

      document.getElementById("st-atp-cards").innerHTML =
        "<div style='padding:16px;background:var(--studio-white);border:1px solid var(--line);margin-bottom:12px;'>" +
          "<strong>" + cur.nameEn + " · " + z + "</strong>" +
          "<p style='font-size:12px;color:var(--muted);margin:4px 0 12px;'>모의 ATP 산식: <code>ATP = max(0, on_hand - reserved - safety_stock)</code> (실시간 POS 연동 전 예시)</p>" +
          "<div style='display:flex;justify-content:space-between;padding:10px 0;border-top:1px solid var(--line);gap:8px;flex-wrap:wrap;'>" +
            "<span>성수 플래그십 (연무장길 40 · 10:30–22:00 · OBSERVED)</span>" +
            "<strong class='num " + (sAtp === 0 ? "val-neg" : "val-pos") + "'>모의 ATP " + sAtp + "족 (SIMULATION)</strong>" +
          "</div>" +
          "<div style='display:flex;justify-content:space-between;padding:10px 0;border-top:1px solid var(--line);gap:8px;flex-wrap:wrap;'>" +
            "<span>한남 플래그십 (이태원로54길 58-26 · 11:30–20:00 · OBSERVED)</span>" +
            "<strong class='num " + (hAtp === 0 ? "val-neg" : "val-pos") + "'>모의 ATP " + hAtp + "족 (SIMULATION)</strong>" +
          "</div>" +
        "</div>" +
        "<div style='display:grid;grid-template-columns:1fr 1fr;gap:10px;'>" +
          "<button type='button' class='btn btn--ghost btn--sm' id='btn-hold-hannam'>한남점 홀딩 시연</button>" +
          "<button type='button' class='btn btn--sm' id='btn-jump-hotel'>4개국어 호텔 당일배송 검증</button>" +
        "</div>" +
        "<div id='st-hold-msg' style='display:none;margin-top:12px;padding:12px;background:var(--porcelain);font-size:13px;'></div>";

      document.getElementById("btn-hold-hannam").addEventListener("click", function () {
        var m = document.getElementById("st-hold-msg");
        m.style.display = "block";
        m.textContent = hAtp > 0
          ? "[모의 홀딩 시연 · SIMULATION] 한남 플래그십 가상 여유 재고(" + hAtp + "족) 기준 당일 방문 홀딩 절차만 시연하며 외부 매장 예약은 전송하지 않습니다."
          : "[모의 홀딩 불가 · SIMULATION] 선택한 옵션은 한남점 가상 여유 재고(ATP)가 0족이므로 홀딩이 보류됩니다.";
      });
      document.getElementById("btn-jump-hotel").addEventListener("click", function () {
        appState.hotelForm.skuKey = cur.id + "|" + z;
        appState.hotelForm.presetId = (cur.id === "Q" && z === "250" && appState.hotelForm.dist === "7500" && appState.hotelForm.finSec === "50400" && appState.hotelForm.winId === "open")
          ? "oos"
          : "custom";
        appState.hotelPresetId = appState.hotelForm.presetId;
        openDrawer("hotel");
      });
    }

    skuSel.addEventListener("change", populateSizes);
    szSel.addEventListener("change", renderAtp);
    populateSizes();
  }

  function renderHotelDrawer(bodyEl, focusLangAfterRender) {
    var lang = appState.hotelDrawerLang || "ko";
    var t = DATA.hotelDeliveryI18n[lang] || DATA.hotelDeliveryI18n.ko;
    var langAttr = lang === "zh" ? "zh-CN" : lang;
    var titleEl = document.getElementById("drawer-title");
    if (titleEl) titleEl.textContent = t.title;

    var customPresetLabels = {
      ko: "직접 선택 · 매장 재고 연동 상태 유지",
      en: "Custom Input · Linked Store Stock Preserved",
      ja: "個別選択・店舗在庫連携状態を維持",
      zh: "自定义选择 · 保持门店库存与当前参数"
    };

    var skuOptionChoices = [];
    getValidSkus().forEach(function (s) {
      getSkuSafeSizes(s).forEach(function (sz) {
        var hAtp = getStoreAtp(s, sz, "hannam");
        skuOptionChoices.push({
          key: s.id + "|" + sz,
          skuId: s.id,
          size: sz,
          atp: hAtp,
          label: s.nameEn + " · " + sz + " (Hannam ATP: " + hAtp + (hAtp === 0 ? " · OOS" : " · SIMULATION") + ")"
        });
      });
    });

    var hf = appState.hotelForm;
    var hasSkuKey = skuOptionChoices.some(function (c) { return c.key === hf.skuKey; });
    if (!hasSkuKey) hf.skuKey = "C|240";

    var allPresets = t.presets.concat([{ id: "custom", label: customPresetLabels[lang] || customPresetLabels.ko }]);

    bodyEl.innerHTML =
      "<div lang='" + langAttr + "'>" +
        "<div style='display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;' role='group' aria-label='Language'>" +
          ["ko", "en", "ja", "zh"].map(function (l) {
            var labels = { ko: "한국어", en: "English", ja: "日本語", zh: "简体中文" };
            return "<button type='button' class='btn " + (l === lang ? "" : "btn--ghost ") + "btn--sm' data-hdl-lang='" + l + "'>" + labels[l] + "</button>";
          }).join("") +
        "</div>" +
        "<span class='ev-badge ev-badge--simulation' style='margin-bottom:10px;'>" + t.badge + "</span>" +
        "<h3 style='margin:6px 0 12px;font-size:17px;font-weight:500;'>" + t.title + "</h3>" +
        "<ol style='padding-left:18px;font-size:12px;color:var(--muted);margin-bottom:14px;'>" +
          t.stepLabels.map(function (s) { return "<li style='margin-bottom:3px;'>" + s + "</li>"; }).join("") +
        "</ol>" +
        "<div style='display:grid;gap:10px;margin-bottom:14px;'>" +
          "<div><label for='hdl-preset' style='font-size:12px;display:block;font-weight:500;'>" + t.presetLabel + "</label>" +
            "<select id='hdl-preset' class='input-field'>" +
              allPresets.map(function (pr) {
                return "<option value='" + pr.id + "'" + (pr.id === hf.presetId ? " selected" : "") + ">" + pr.label + "</option>";
              }).join("") +
            "</select></div>" +
          "<div><label for='hdl-sku-opt' style='font-size:12px;display:block;'>" + t.skuLabel + "</label>" +
            "<select id='hdl-sku-opt' class='input-field num'>" +
              skuOptionChoices.map(function (c) {
                return "<option value='" + c.key + "' data-atp='" + c.atp + "'" + (c.key === hf.skuKey ? " selected" : "") + ">" + c.label + "</option>";
              }).join("") +
            "</select></div>" +
          "<div><label for='hdl-zone' style='font-size:12px;display:block;'>" + t.zoneLabel + "</label>" +
            "<select id='hdl-zone' class='input-field'>" +
              t.zones.map(function (z) {
                return "<option value='" + z.dist + "'" + (String(z.dist) === String(hf.dist) ? " selected" : "") + ">" + z.label + "</option>";
              }).join("") +
            "</select></div>" +
          "<div><label for='hdl-slot' style='font-size:12px;display:block;'>" + t.slotLabel + "</label>" +
            "<select id='hdl-slot' class='input-field num'>" +
              t.slots.map(function (sl) {
                return "<option value='" + sl.sec + "'" + (String(sl.sec) === String(hf.finSec) ? " selected" : "") + ">" + sl.label + "</option>";
              }).join("") +
            "</select></div>" +
          "<div><label for='hdl-window' style='font-size:12px;display:block;'>" + t.winLabel + "</label>" +
            "<select id='hdl-window' class='input-field'>" +
              t.windows.map(function (w) {
                return "<option value='" + w.id + "' data-cap='" + w.capRem + "'" + (w.id === hf.winId ? " selected" : "") + ">" + w.label + "</option>";
              }).join("") +
            "</select></div>" +
        "</div>" +
        "<div style='padding:10px 12px;background:var(--porcelain);border:1px solid var(--line);font-size:12px;margin-bottom:12px;'>" +
          t.privacyNote +
        "</div>" +
        "<button type='button' class='btn' id='btn-run-hdl-sim' style='width:100%;'>" + t.cta + "</button>" +
        "<div id='hdl-sim-result' role='status' aria-live='polite' style='margin-top:14px;padding:14px;background:var(--studio-white);border:1px solid var(--navy);font-size:13px;'></div>" +
      "</div>";

    var presetSel = document.getElementById("hdl-preset");
    var skuSel = document.getElementById("hdl-sku-opt");
    var zoneSel = document.getElementById("hdl-zone");
    var slotSel = document.getElementById("hdl-slot");
    var winSel = document.getElementById("hdl-window");

    function syncFormToState(markCustom) {
      if (markCustom) {
        appState.hotelForm.presetId = "custom";
        appState.hotelPresetId = "custom";
        presetSel.value = "custom";
      }
      appState.hotelForm.skuKey = skuSel.value;
      appState.hotelForm.dist = String(zoneSel.value);
      appState.hotelForm.finSec = String(slotSel.value);
      appState.hotelForm.winId = winSel.value;
    }

    function applyPresetValues(pid) {
      appState.hotelPresetId = pid;
      appState.hotelForm.presetId = pid;
      if (pid === "normal") {
        skuSel.value = "C|240"; zoneSel.value = "7500"; slotSel.value = "50400"; winSel.value = "open";
      } else if (pid === "oos") {
        skuSel.value = "Q|250"; zoneSel.value = "7500"; slotSel.value = "50400"; winSel.value = "open";
      } else if (pid === "dist") {
        skuSel.value = "C|240"; zoneSel.value = "52000"; slotSel.value = "50400"; winSel.value = "open";
      } else if (pid === "cutoff") {
        skuSel.value = "C|240"; zoneSel.value = "7500"; slotSel.value = "55200"; winSel.value = "open";
      } else if (pid === "window") {
        skuSel.value = "C|240"; zoneSel.value = "7500"; slotSel.value = "50400"; winSel.value = "tight";
      }
      syncFormToState(false);
      evaluateHotelFeasibility();
    }

    function evaluateHotelFeasibility() {
      var resBox = document.getElementById("hdl-sim-result");
      var selOpt = skuSel.options[skuSel.selectedIndex];
      var hAtp = Number(selOpt ? selOpt.getAttribute("data-atp") : 0);
      var dist = Number(zoneSel.value) || 7500;
      var finSec = Number(slotSel.value) || 50400;
      var winOpt = winSel.options[winSel.selectedIndex];
      var winId = winSel.value;
      var capRem = Number(winOpt ? winOpt.getAttribute("data-cap") : 2);

      function showRejected(msg) {
        resBox.style.borderColor = "var(--accent)";
        resBox.style.background = "#fdf6f6";
        resBox.innerHTML = "<strong class='val-neg'>" + msg + "</strong>";
      }

      if (hAtp <= 0) {
        showRejected(t.outcomes.rejOos);
        return;
      }
      if (dist > 12000) {
        showRejected(t.outcomes.rejZone);
        return;
      }
      if (finSec > 54000) {
        showRejected(t.outcomes.rejCutoff);
        return;
      }
      if (capRem <= 0) {
        showRejected(t.outcomes.rejCap);
        return;
      }

      if (!ENGINES.getState().ready) {
        showRejected(t.outcomes.wasmHold);
        return;
      }

      try {
        var calcEta = ENGINES.computeHotelEta({
          service_finish_sec: finSec,
          picking_sec: 900,
          courier_available_sec: finSec,
          route_distance_m: dist,
          effective_speed_mps: 5,
          handover_sec: 600
        });
        if (winId === "tight" && calcEta > 52200) {
          showRejected(t.outcomes.rejWindow);
          return;
        }
        resBox.style.borderColor = "var(--navy)";
        resBox.style.background = "var(--studio-white)";
        resBox.innerHTML =
          "<strong class='val-pos'>" + t.outcomes.okTitle + "</strong><br>" +
          "<span>" + t.outcomes.etaPrefix + "<strong class='num'>" + secToHhMm(calcEta) + " (" + groupDigits(String(calcEta)) + "s)</strong></span><br>" +
          "<span style='font-size:12px;color:var(--muted);'>" + t.outcomes.disclaimer + "</span>";
      } catch (_) {
        showRejected(t.outcomes.wasmHold);
      }
    }

    bodyEl.querySelectorAll("[data-hdl-lang]").forEach(function (b) {
      b.addEventListener("click", function () {
        syncFormToState(false);
        var nextLang = b.getAttribute("data-hdl-lang");
        appState.hotelDrawerLang = nextLang;
        renderHotelDrawer(bodyEl, nextLang);
      });
    });

    presetSel.addEventListener("change", function () {
      if (presetSel.value !== "custom") {
        applyPresetValues(presetSel.value);
      }
    });
    [skuSel, zoneSel, slotSel, winSel].forEach(function (el) {
      el.addEventListener("change", function () {
        syncFormToState(true);
        evaluateHotelFeasibility();
      });
    });
    document.getElementById("btn-run-hdl-sim").addEventListener("click", evaluateHotelFeasibility);

    evaluateHotelFeasibility();

    if (focusLangAfterRender) {
      var targetBtn = bodyEl.querySelector("[data-hdl-lang='" + focusLangAfterRender + "']");
      if (targetBtn) targetBtn.focus();
    }
  }

  function renderBagDrawer(bodyEl, showCheckoutConfirm) {
    if (appState.bag.length === 0) {
      bodyEl.innerHTML = "<p style='color:var(--muted);'>장바구니가 비어 있습니다. 상품 상세페이지에서 사이즈(옵션)를 선택한 뒤 담아 주세요.</p>";
      return;
    }
    var sum = appState.bag.reduce(function (acc, it) { return acc + it.price * it.qty; }, 0);
    var itemsHtml = appState.bag.map(function (it, idx) {
      return (
        "<div style='display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--line);align-items:center;'>" +
          "<img src='" + it.img + "' alt='" + it.nameEn + "' style='width:60px;height:72px;object-fit:cover;border:1px solid var(--line);'>" +
          "<div style='flex:1;'>" +
            "<strong style='font-size:13px;display:block;'>" + it.nameEn + "</strong>" +
            "<span style='font-size:12px;color:var(--muted);'>선택 옵션: " + it.size + " · 수량: " + it.qty + "</span>" +
            "<div class='num' style='font-size:13px;font-weight:600;margin-top:4px;'>" + fmtPlainKrw(it.price * it.qty) + "</div>" +
          "</div>" +
          "<button type='button' class='btn btn--ghost btn--sm' data-rm-bag='" + idx + "'>삭제</button>" +
        "</div>"
      );
    }).join("");

    bodyEl.innerHTML =
      itemsHtml +
      "<div style='display:flex;justify-content:space-between;padding:16px 0;font-size:16px;font-weight:600;'>" +
        "<span>합계 (공식몰 실측 판매가 기준)</span><span class='num'>" + fmtPlainKrw(sum) + "</span>" +
      "</div>" +
      "<button type='button' class='btn' id='btn-bag-exp-finish' style='width:100%;'>구매 과정 체험 완료하기 (실결제 미발생)</button>" +
      "<div id='bag-exp-banner' style='display:" + (showCheckoutConfirm ? "block" : "none") + ";margin-top:14px;padding:14px;background:var(--porcelain);border:1px solid var(--navy);font-size:13px;'>" +
        "<strong>[구매 과정 체험 안내]</strong><br>포트폴리오 스토어의 탐색 → 명시적 사이즈 선택 → 장바구니 → 주문서 진입 흐름이 정상 검증되었습니다. 실제 결제 및 개인정보 입력은 발생하지 않습니다." +
      "</div>";

    bodyEl.querySelectorAll("[data-rm-bag]").forEach(function (b) {
      b.addEventListener("click", function () {
        var idx = Number(b.getAttribute("data-rm-bag"));
        appState.bag.splice(idx, 1);
        updateBagBadge();
        renderBagDrawer(bodyEl, false);
        var closeBtn = document.getElementById("btn-close-drawer");
        if (closeBtn) closeBtn.focus();
      });
    });
    document.getElementById("btn-bag-exp-finish").addEventListener("click", function () {
      document.getElementById("bag-exp-banner").style.display = "block";
    });
  }

  /* ========================================================================
     6. PART 02 — STUDIO RENDERERS (R08, R11, R15)
     ======================================================================== */
  function syncStudioVideoUi() {
    var modeBadge = document.getElementById("studio-video-mode-label");
    var switchBtn = document.getElementById("btn-switch-clean-video");
    if (modeBadge) {
      modeBadge.textContent = appState.showingCleanVideo
        ? "Clean 24s (타이포 미포함) · -16.0 LUFS"
        : "Master 24s (타이포·콜라주) · -16.0 LUFS";
    }
    if (switchBtn) {
      switchBtn.textContent = appState.showingCleanVideo
        ? "타이포 콜라주 마스터 복귀"
        : "타이포 없는 Clean 24s 전환";
    }
  }

  function initStudioSection() {
    var kfStrip = document.getElementById("studio-kf-strip");
    kfStrip.innerHTML = DATA.keyframes.map(function (kf) {
      return (
        "<button type='button' class='kf-card' data-seek-sec='" + kf.seekSec + "'>" +
          "<img src='" + kf.img + "' alt='" + kf.id + " " + kf.title + "' loading='lazy'>" +
          "<div class='kf-card__body'>" +
            "<strong class='num'>" + kf.id + " · " + kf.frames + "</strong>" +
            "<div style='color:var(--muted);margin-top:3px;'>" + kf.title + "</div>" +
            "<div class='num' style='color:var(--navy);margin-top:4px;font-weight:600;'>Gate 03a: " + kf.score + "/100 · <code>" + kf.sha256.slice(0, 8) + "…</code></div>" +
          "</div>" +
        "</button>"
      );
    }).join("");

    kfStrip.querySelectorAll("[data-seek-sec]").forEach(function (btn, kfIdx) {
      btn.addEventListener("click", function () {
        var targetSec = Number(btn.getAttribute("data-seek-sec")) || 0;
        var kfObj = DATA.keyframes[kfIdx] || DATA.keyframes[0];
        var v = hydrateStudioVideo("studio-master-video");
        var seekNotice = document.getElementById("studio-film-seek-notice");
        if (!v) return;

        function applySeek() {
          try {
            v.currentTime = targetSec;
          } catch (_) {}
          v.play().catch(function () {});
          setTimeout(function () {
            if (!seekNotice) return;
            seekNotice.style.display = "block";
            if (targetSec > 0.5 && Math.abs((v.currentTime || 0) - targetSec) > 1.2) {
              seekNotice.textContent = "현재 로컬 정적 서버가 HTTP 206 Byte-Range 탐색을 지원하지 않아 처음부터 재생됩니다 (GitHub Pages CDN 및 file:///에서는 " + kfObj.id + " " + targetSec.toFixed(2) + "초로 즉시 이동).";
            } else {
              seekNotice.textContent = "마스터 필름 구간 이동: " + kfObj.id + " (" + kfObj.frames + " · " + targetSec.toFixed(2) + "s) — " + kfObj.descKo;
            }
          }, 120);
        }

        if (v.readyState >= 1) {
          applySeek();
        } else {
          v.addEventListener("loadedmetadata", applySeek, { once: true });
        }
      });
    });

    var bSel = document.getElementById("official-banner-selector");
    bSel.innerHTML = DATA.officialBanners.map(function (b) {
      return "<button type='button' class='btn " + (b.id === appState.selectedBannerId ? "" : "btn--ghost ") + "btn--sm' data-sel-banner='" + b.id + "'>" + b.label + "</button>";
    }).join("");

    function updateBannerCmp() {
      var stage = document.getElementById("banner-compare-stage");
      var clip = document.getElementById("cmp-prop-clip");
      var div = document.getElementById("cmp-divider");
      var lbl = document.getElementById("cmp-pct-label");
      var metaEl = document.getElementById("cmp-banner-meta");
      var uncropBtn = document.getElementById("btn-cmp-uncropped");
      var found = DATA.officialBanners.filter(function (x) { return x.id === appState.selectedBannerId; })[0] || DATA.officialBanners[0];

      document.getElementById("cmp-orig-img").src = found.img;

      var effectiveUncropped = !!appState.cmpUncropped;
      stage.classList.toggle("is-uncropped", effectiveUncropped);
      stage.style.aspectRatio = (effectiveUncropped && appState.cmpMode === "original") ? found.ratio : "1920 / 945";

      bSel.querySelectorAll("[data-sel-banner]").forEach(function (el) {
        var activeB = el.getAttribute("data-sel-banner") === found.id;
        el.classList.toggle("btn--ghost", !activeB);
        el.setAttribute("aria-pressed", activeB ? "true" : "false");
      });
      document.querySelectorAll("[data-cmp-mode]").forEach(function (b) {
        var activeM = b.getAttribute("data-cmp-mode") === appState.cmpMode;
        b.classList.toggle("btn--ghost", !activeM);
        b.setAttribute("aria-pressed", activeM ? "true" : "false");
      });

      if (uncropBtn) {
        uncropBtn.setAttribute("aria-pressed", effectiveUncropped ? "true" : "false");
        uncropBtn.classList.toggle("btn--ghost", !effectiveUncropped);
        uncropBtn.textContent = effectiveUncropped ? "원본 전폭 보기 (무크롭 ON)" : "원본 전폭 보기 (무크롭 OFF)";
      }

      var pct = appState.cmpSplitPct;
      if (appState.cmpMode === "original") {
        clip.style.clipPath = "inset(0 0 0 100%)";
        div.style.display = "none";
        lbl.textContent = "Original 100% (" + found.dims + ")";
      } else if (appState.cmpMode === "proposal") {
        clip.style.clipPath = "inset(0 0 0 0%)";
        div.style.display = "none";
        lbl.textContent = "Proposal 100% (1920×945)";
      } else {
        clip.style.clipPath = "inset(0 0 0 " + pct + "%)";
        div.style.display = "block";
        div.style.left = pct + "%";
        lbl.textContent = pct + " : " + (100 - pct);
      }

      if (metaEl) {
        metaEl.innerHTML =
          "<strong>선택 원본:</strong> " + found.label + " · 원본 해상도 <code>" + found.dims + "</code> · SHA-256 <code>" + found.sha256 + "</code>" +
          (effectiveUncropped ? " · <strong>좌우 잘림 없는 전폭(object-fit: contain) 표시 중</strong>" : "");
      }
    }

    bSel.querySelectorAll("[data-sel-banner]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        appState.selectedBannerId = btn.getAttribute("data-sel-banner");
        if (appState.selectedBannerId === "B4") {
          appState.cmpUncropped = true;
        }
        bSel.querySelectorAll("[data-sel-banner]").forEach(function (el) {
          el.classList.toggle("btn--ghost", el !== btn);
        });
        updateBannerCmp();
      });
    });

    document.querySelectorAll("[data-cmp-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        appState.cmpMode = btn.getAttribute("data-cmp-mode");
        document.querySelectorAll("[data-cmp-mode]").forEach(function (b) {
          b.classList.toggle("btn--ghost", b !== btn);
        });
        updateBannerCmp();
      });
    });

    document.getElementById("btn-cmp-uncropped").addEventListener("click", function () {
      appState.cmpUncropped = !appState.cmpUncropped;
      updateBannerCmp();
    });

    var cmpRange = document.getElementById("cmp-range");
    cmpRange.addEventListener("input", function () {
      appState.cmpMode = "split";
      appState.cmpSplitPct = Number(cmpRange.value);
      document.querySelectorAll("[data-cmp-mode]").forEach(function (b) {
        b.classList.toggle("btn--ghost", b.getAttribute("data-cmp-mode") !== "split");
      });
      updateBannerCmp();
    });
    window.__updateRockfishBannerCmp = updateBannerCmp;
    updateBannerCmp();

    // Studio 02: Product-to-Editorial (9 SKUs + QD dedicated button!)
    var p2eBtns = document.getElementById("p2e-sku-buttons");
    var p2eItems = getValidSkus().map(function (s) {
      return { key: s.id, label: s.id + " · " + String(s.nameEn || s.id) };
    });
    p2eItems.splice(Math.min(2, p2eItems.length), 0, { key: "QD", label: "QD · BELLA INSOLE DETAIL (미착용 인솔)" });

    p2eBtns.innerHTML = p2eItems.map(function (it) {
      return "<button type='button' class='btn " + (it.key === appState.p2eSku ? "" : "btn--ghost ") + "btn--sm' data-p2e-sku='" + it.key + "'>" + it.label + "</button>";
    }).join("");

    p2eBtns.querySelectorAll("[data-p2e-sku]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        appState.p2eSku = btn.getAttribute("data-p2e-sku");
        p2eBtns.querySelectorAll("[data-p2e-sku]").forEach(function (b) {
          b.classList.toggle("btn--ghost", b !== btn);
        });
        renderP2ePanel();
      });
    });
    renderP2ePanel();

    // Studio 03: Conversion PDP Fit Mini-Widget
    function updateConvFit() {
      var u = Number(document.getElementById("conv-usual-size").value) || 240;
      var sk = document.getElementById("conv-sock-type").value;
      var rec = (u === 235 ? "240" : (u === 245 ? "250" : String(u)));
      var note = sk === "thick"
        ? "[공식 10mm 출시 옵션 기준] 두꺼운 겨울 울 양말 착용 시 발등·발가락 여유를 위해 " + rec + " 옵션을 우선 검토해 주세요 (230 / 240 / 250 운영)."
        : "[공식 10mm 출시 옵션 기준] 일반 얇은 양말 착용 시 평소 사이즈 기준 " + rec + " 옵션 착화를 안내합니다.";
      document.getElementById("conv-fit-output").textContent = note;
    }
    document.getElementById("conv-usual-size").addEventListener("change", updateConvFit);
    document.getElementById("conv-sock-type").addEventListener("change", updateConvFit);
    updateConvFit();

    // Studio 04: Global Adaptation
    document.querySelectorAll("[data-social-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        appState.socialLang = btn.getAttribute("data-social-lang");
        document.querySelectorAll("[data-social-lang]").forEach(function (b) {
          b.classList.toggle("btn--ghost", b !== btn);
        });
        renderSocialPack();
      });
    });
    renderSocialPack();

    // Studio 05: 3D Model Buttons & Reduced-Motion Sync
    var mBtns = document.getElementById("webgl-model-btns");
    mBtns.innerHTML = DATA.models3d.map(function (m) {
      return "<button type='button' class='btn " + (m.id === appState.active3dModel ? "" : "btn--ghost ") + "btn--sm' data-3d-id='" + m.id + "'>" + m.title + "</button>";
    }).join("");
    mBtns.querySelectorAll("[data-3d-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mid = btn.getAttribute("data-3d-id");
        appState.active3dModel = mid;
        mBtns.querySelectorAll("[data-3d-id]").forEach(function (b) {
          b.classList.toggle("btn--ghost", b !== btn);
        });
        trigger3dMount(mid);
      });
    });

    if (prefersReducedMotion()) {
      appState.turntable3d = false;
      var ttBtn = document.getElementById("btn-3d-turntable");
      if (ttBtn) {
        ttBtn.setAttribute("aria-pressed", "false");
        ttBtn.textContent = "자동 회전 OFF (모션 감소)";
      }
    }
    syncStudioVideoUi();
  }

  function renderP2ePanel() {
    var isQdFocus = appState.p2eSku === "QD";
    var s = getSku(isQdFocus ? "Q" : appState.p2eSku);
    var prov = s.provenance || {
      timestampUtc: "2026-12-14T19:34:17+00:00",
      lineage: "Gate 03a Round 7 Freeze",
      refs: [s.officialImg],
      zoomPos: "50% 60%"
    };

    var editImg = String((isQdFocus ? s.unwornDetailImg : s.editorialImg) || s.officialImg || "");
    var editSha = String((isQdFocus ? s.unwornDetailSha : s.editorialSha) || "");
    var safeOrigImg = String(s.officialImg || "");
    var safeOrigSha = String(s.officialSha || "");
    var compSheet = isQdFocus ? "assets/studio/comparison/QD_orig_vs_detail_comparison.webp" : s.compImg;
    var scoreVal = isQdFocus ? 96 : s.gate3aScore;
    var titleSuffix = isQdFocus ? " — 미착용 다이아몬드 퀼팅 인솔 & 힐 라벨 (QD)" : "";

    var actualStepTxt = isQdFocus
      ? (prov.qdActualGenStep || "Round 6 #25 (nb3_mask_edit)")
      : (prov.actualGenStep || prov.lineage);
    var actualTsTxt = isQdFocus
      ? (prov.qdActualGenTimestampUtc || "2026-12-14T18:36:18.764306+00:00")
      : (prov.actualGenTimestampUtc || prov.timestampUtc);
    var actualRefsArr = isQdFocus
      ? (prov.qdActualRefs || [s.officialImg])
      : (prov.actualRefs || prov.refs || [s.officialImg]);
    var freezeTxt = isQdFocus
      ? (prov.qdFreezeStep || "Round 7 #13 (2026-12-14T19:34:17.535883+00:00)")
      : ((prov.freezeStep || "Round 7 Freeze") + " (" + (prov.freezeTimestampUtc || prov.timestampUtc) + ")");
    var anchorLineHtml = isQdFocus
      ? "<div style='margin-top:4px;'><strong>인물 레퍼런스 구분:</strong> 미착용 정물 인솔 전용 컷으로 <code>K01.png</code> 인물 참조를 사용하지 않음</div>"
      : "<div style='margin-top:4px;'><strong>캠페인 세계관 기준점:</strong> " + (prov.campaignAnchorNote || "Round 7 K01 (39c2f019…)") + "</div>";

    var initCliHtml = (!isQdFocus && prov.initialCliStatus)
      ? "<div style='margin-top:4px;'><strong>최초 CLI 입력 기록 상태:</strong> " + prov.initialCliStatus + "</div>"
      : "";
    var carryoverHtml = (!isQdFocus && prov.carryoverStep)
      ? "<div style='margin-top:4px;'><strong>중간 승계·선언 기록:</strong> <code>" + prov.carryoverStep + "</code></div>"
      : "";

    var extraDetailZoom =
      "<div class='panel-card' style='margin-top:18px;display:grid;grid-template-columns:1fr 1fr 1.2fr;gap:16px;align-items:center;'>" +
        "<figure style='margin:0;border:1px solid var(--line);background:var(--studio-white);overflow:hidden;'>" +
          "<div style='aspect-ratio:16/10;overflow:hidden;'><img src='" + safeOrigImg + "' alt='" + s.nameEn + " 정품 보호영역 확대' style='width:100%;height:100%;object-fit:cover;object-position:" + prov.zoomPos + ";transform:scale(1.65);'></div>" +
          "<figcaption style='padding:8px 10px;font-size:11px;color:var(--muted);'>원본 보호영역 확대 (<code>" + safeOrigImg.split("/").pop() + "</code>)</figcaption>" +
        "</figure>" +
        "<figure style='margin:0;border:1px solid var(--line);background:var(--studio-white);overflow:hidden;'>" +
          "<div style='aspect-ratio:16/10;overflow:hidden;'><img src='" + editImg + "' alt='" + s.nameEn + " 생성 화보 보호영역 확대' style='width:100%;height:100%;object-fit:cover;object-position:" + prov.zoomPos + ";transform:scale(1.45);'></div>" +
          "<figcaption style='padding:8px 10px;font-size:11px;color:var(--muted);'>최종 화보 동일 부위 확대 (AI 연출 이미지)</figcaption>" +
        "</figure>" +
        "<div style='font-size:12px;line-height:1.65;'>" +
          "<span class='eyebrow' style='margin-bottom:4px;'>SKU-SPECIFIC PROVENANCE &amp; PROTECTED REGIONS</span>" +
          "<div><strong>제품별 고유 보호 영역:</strong> " + s.protectedRegions + "</div>" +
          initCliHtml +
          "<div style='margin-top:4px;'><strong>최종 산출물 생성·편집 시각 (UTC):</strong> " + actualStepTxt + " · <code>" + actualTsTxt + "</code></div>" +
          "<div style='margin-top:4px;'><strong>확인된 참조 근거(<code>--ref</code> / 합성 원본):</strong> <code>" + actualRefsArr.join("</code> + <code>") + "</code></div>" +
          carryoverHtml +
          "<div style='margin-top:4px;'><strong>Gate 03a 최종 동결 기록:</strong> <code>" + freezeTxt + "</code></div>" +
          anchorLineHtml +
          "<div style='margin-top:4px;'><strong>Gate 03a 승인 해시:</strong> <code>" + DATA.meta.gate3aPassHash.slice(0, 24) + "…</code></div>" +
        "</div>" +
      "</div>";

    document.getElementById("p2e-mount").innerHTML =
      "<div class='triptych-lock'>" +
        "<div class='triptych-col'>" +
          "<div class='triptych-col__head'>01 ORIGINAL · 정품 스튜디오 전폭 원본</div>" +
          "<div class='triptych-col__media'><img src='" + safeOrigImg + "' alt='" + s.nameEn + " 정품 원본 전체'></div>" +
          "<div class='triptych-col__foot'>" +
            "<div><strong>파일 / 품번:</strong> <code>" + safeOrigImg.split("/").pop() + "</code> · #" + s.productNo + " (OBSERVED)</div>" +
            "<div><strong>분류 / 소재:</strong> " + s.category + " · " + s.fabricSpec + "</div>" +
            "<div><strong>원본 SHA-256:</strong> <code>" + safeOrigSha.slice(0, 24) + "…</code></div>" +
          "</div>" +
        "</div>" +
        "<div class='triptych-col'>" +
          "<div class='triptych-col__head'>02 DETAIL LOCK · 1:1 대조 시트" + titleSuffix + "</div>" +
          "<div class='triptych-col__media'><img src='" + compSheet + "' alt='" + s.nameEn + " 원본 대비 화보 1:1 대조'></div>" +
          "<div class='triptych-col__foot'>" +
            "<div><strong>보호 대상:</strong> " + s.protectedRegions + "</div>" +
            "<div><strong>생성 당시 실제 참조:</strong> " + actualRefsArr.join(" + ") + "</div>" +
            "<div><strong>승인 점수:</strong> Gate 03a Round 7 · <strong>" + scoreVal + "/100점</strong></div>" +
          "</div>" +
        "</div>" +
        "<div class='triptych-col'>" +
          "<div class='triptych-col__head'>03 EDITORIAL · 최종 승인 화보 (AI 연출)</div>" +
          "<div class='triptych-col__media'><img src='" + editImg + "' alt='" + s.nameEn + " " + s.locationTitle + "'></div>" +
          "<div class='triptych-col__foot'>" +
            "<div><strong>콘셉트:</strong> " + s.locationTitle + "</div>" +
            "<div><strong>연출 조건:</strong> " + s.locationSpec + "</div>" +
            "<div><strong>화보 SHA-256:</strong> <code>" + editSha.slice(0, 24) + "…</code></div>" +
          "</div>" +
        "</div>" +
      "</div>" + extraDetailZoom;
  }

  function renderSocialPack() {
    var pack = DATA.socialLocalization[appState.socialLang];
    var mount = document.getElementById("social-localization-mount");
    mount.innerHTML =
      "<div class='panel-card' lang='" + pack.langAttr + "' style='margin-bottom:18px;'>" +
        "<span class='eyebrow'>" + pack.marketName + "</span>" +
        "<h3 style='margin:0 0 6px;font-size:22px;font-weight:500;'>" + pack.mainCopy + "</h3>" +
        "<p style='margin:0;font-size:15px;color:var(--muted);'>" + pack.subCopy + "</p>" +
      "</div>" +
      "<div class='social-pack-grid'>" +
        pack.assets.map(function (a) {
          var ar = a.ratio || "4 / 5";
          if (!a.ratio) {
            if (a.img.indexOf("1080x1080") >= 0 || a.img.indexOf("1x1") >= 0) ar = "1 / 1";
            else if (a.img.indexOf("1080x1920") >= 0 || a.img.indexOf("9x16") >= 0) ar = "9 / 16";
            else if (a.img.indexOf("1920x1080") >= 0 || a.img.indexOf("16x9") >= 0) ar = "16 / 9";
          }
          return (
            "<figure class='social-asset-card' style='margin:0;'>" +
              "<img src='" + a.img + "' alt='" + pack.marketName + " " + a.label + "' loading='lazy' style='width:100%;aspect-ratio:" + ar + ";object-fit:contain;background:var(--paper);border:1px solid var(--line);margin-bottom:8px;'>" +
              "<figcaption lang='" + pack.langAttr + "' style='font-size:12px;color:var(--muted);font-weight:500;'>" + a.label + "</figcaption>" +
            "</figure>"
          );
        }).join("") +
      "</div>";
  }

  function sync3dControlsUi() {
    var ttBtn = document.getElementById("btn-3d-turntable");
    var wfBtn = document.getElementById("btn-3d-wireframe");
    var webGlOn = !!(window.Rockfish3DViewer && window.Rockfish3DViewer.isWebGlActive && window.Rockfish3DViewer.isWebGlActive());
    if (ttBtn) {
      if (!webGlOn) {
        ttBtn.disabled = true;
        ttBtn.setAttribute("aria-disabled", "true");
        ttBtn.setAttribute("aria-pressed", "false");
        ttBtn.textContent = "자동 회전 비활성 (정적 폴백)";
      } else {
        ttBtn.disabled = false;
        ttBtn.removeAttribute("aria-disabled");
        var activeTt = !!appState.turntable3d;
        ttBtn.setAttribute("aria-pressed", activeTt ? "true" : "false");
        ttBtn.textContent = activeTt
          ? (prefersReducedMotion() ? "자동 회전 ON (수동 실행)" : "자동 회전 ON")
          : (prefersReducedMotion() ? "자동 회전 OFF (모션 감소)" : "자동 회전 OFF");
      }
    }
    if (wfBtn) {
      wfBtn.disabled = false;
      wfBtn.removeAttribute("aria-disabled");
      wfBtn.setAttribute("aria-pressed", appState.wireframe3d ? "true" : "false");
      wfBtn.textContent = appState.wireframe3d
        ? (webGlOn ? "솔리드 재질 보기" : "솔리드 정적 렌더 보기")
        : (webGlOn ? "와이어프레임 보기" : "와이어프레임 정적 렌더 보기");
    }
  }

  function trigger3dMount(modelId) {
    var cleanId = String(modelId || "rf_bella_combi_pink_l0").replace(/\.glb$/i, "");
    var m = DATA.models3d.filter(function (x) { return x.id === cleanId; })[0] || DATA.models3d[0];
    appState.active3dModel = m.id;
    document.getElementById("webgl-model-title").textContent = m.title;
    document.getElementById("webgl-model-note").textContent = m.note + " (" + m.lodsText + " · 구성: " + m.parts + ")";
    var cmpBox = document.getElementById("webgl-compare-render-box");
    if (cmpBox) {
      cmpBox.innerHTML =
        "<span class='eyebrow'>BLENDER 5.2 &amp; UNREAL ENGINE 5.9 VERIFICATION RENDER</span>" +
        "<img src='" + m.compareImg + "' alt='" + m.compareCaption + "' style='width:100%;aspect-ratio:16/9;max-height:320px;object-fit:contain;border:1px solid var(--line);background:#fff;margin-bottom:8px;'>" +
        "<div style='font-size:12px;color:var(--muted);'>" + m.compareCaption + " · <strong>" + m.lodsText + "</strong></div>";
    }
    window.Rockfish3DViewer.mountAndLoad(
      document.getElementById("webgl-canvas-mount"),
      document.getElementById("webgl-status-text"),
      document.getElementById("webgl-live-metrics"),
      m.id
    ).then(function () {
      if (window.Rockfish3DViewer && window.Rockfish3DViewer.isWebGlActive && window.Rockfish3DViewer.isWebGlActive()) {
        window.Rockfish3DViewer.setTurntable(!!appState.turntable3d);
        window.Rockfish3DViewer.setWireframe(!!appState.wireframe3d);
      }
      sync3dControlsUi();
    }).catch(function () {
      sync3dControlsUi();
    });
  }

  /* ========================================================================
     7. PART 03 — OPERATIONS MODULES (WASM-BACKED — R04, R05, R06, R07, R12, R13, R14)
     ======================================================================== */
  function inspectStrictStoreAtpRecord(skuObj, sizeStr, storeKey) {
    if (!skuObj || typeof skuObj !== "object" || Array.isArray(skuObj)) return null;
    if (!skuObj.storeAtpSim || typeof skuObj.storeAtpSim !== "object" || Array.isArray(skuObj.storeAtpSim)) return null;
    if (!Object.prototype.hasOwnProperty.call(skuObj.storeAtpSim, sizeStr)) return null;
    var szMap = skuObj.storeAtpSim[sizeStr];
    if (!szMap || typeof szMap !== "object" || Array.isArray(szMap)) return null;
    if (!Object.prototype.hasOwnProperty.call(szMap, storeKey)) return null;
    var st = szMap[storeKey];
    if (!st || typeof st !== "object" || Array.isArray(st)) return null;
    var reqKeys = ["onHand", "reserved", "safety"];
    for (var i = 0; i < reqKeys.length; i++) {
      var rk = reqKeys[i];
      if (!Object.prototype.hasOwnProperty.call(st, rk) || typeof st[rk] !== "number" || !Number.isSafeInteger(st[rk]) || st[rk] < 0) {
        return null;
      }
    }
    var computedAtp = Math.max(0, st.onHand - st.reserved - st.safety);
    if (Object.prototype.hasOwnProperty.call(st, "atp") && st.atp !== undefined) {
      if (typeof st.atp !== "number" || !Number.isSafeInteger(st.atp) || st.atp !== computedAtp) {
        return null;
      }
    }
    return computedAtp;
  }

  function inspectAdProposalContext() {
    if (!DATA || !Array.isArray(DATA.adAuditRows) || DATA.adAuditRows.length === 0) {
      return { valid: false, reason: "광고 감사 대상 목록(adAuditRows)이 비어 있거나 배열 형식이 아닙니다." };
    }
    if (!Array.isArray(DATA.skus) || DATA.skus.length === 0) {
      return { valid: false, reason: "상품 마스터 목록(skus)을 확인할 수 없습니다." };
    }
    var skuById = {};
    var seenProductNos = {};
    for (var si = 0; si < DATA.skus.length; si++) {
      if (!(si in DATA.skus)) {
        return { valid: false, reason: "상품 마스터(skus) 인덱스 #" + si + " 항목이 누락되었습니다." };
      }
      var sItem = DATA.skus[si];
      if (!sItem || typeof sItem !== "object" || Array.isArray(sItem) || typeof sItem.id !== "string" || !sItem.id.trim()) {
        return { valid: false, reason: "상품 마스터(skus) 인덱스 #" + si + " 항목의 ID가 유효하지 않습니다." };
      }
      var cleanSid = sItem.id.trim();
      if (Object.prototype.hasOwnProperty.call(skuById, cleanSid)) {
        return { valid: false, reason: "상품 마스터(skus)에 중복 상품 ID(\"" + cleanSid + "\")가 존재합니다." };
      }
      if (typeof sItem.productNo !== "number" || !Number.isSafeInteger(sItem.productNo) || sItem.productNo <= 0) {
        return { valid: false, reason: "상품 마스터(" + cleanSid + ")의 품번(productNo)이 유효한 양의 정수가 아닙니다." };
      }
      if (Object.prototype.hasOwnProperty.call(seenProductNos, String(sItem.productNo))) {
        return { valid: false, reason: "상품 마스터(skus)에 중복 품번(#" + sItem.productNo + ")이 존재합니다." };
      }
      seenProductNos[String(sItem.productNo)] = cleanSid;
      skuById[cleanSid] = sItem;
    }
    var skuC = skuById["C"];
    if (!skuC) {
      return { valid: false, reason: "기준 상품(C · #4406) 마스터 데이터를 찾을 수 없습니다." };
    }
    if (skuC.id !== "C" || skuC.productNo !== 4406 || typeof skuC.nameEn !== "string" || skuC.nameEn.trim() !== "CURLY FUR BOOTS MIDDLE") {
      return {
        valid: false,
        reason: "상품 마스터(C)의 품번(#" + String(skuC.productNo) + ") 또는 영문명(\"" + String(skuC.nameEn || "") + "\")이 기준 상품(#4406 · CURLY FUR BOOTS MIDDLE)과 일치하지 않습니다."
      };
    }
    if (!Array.isArray(skuC.sizes) || skuC.sizes.length === 0) {
      return { valid: false, reason: "상품 마스터(C · #4406)의 판매 옵션 목록(sizes)이 비어 있거나 배열이 아닙니다." };
    }
    var seenCSizes = {};
    var cleanCSizes = [];
    for (var zi = 0; zi < skuC.sizes.length; zi++) {
      if (!(zi in skuC.sizes) || typeof skuC.sizes[zi] !== "string" || !skuC.sizes[zi]) {
        return { valid: false, reason: "상품 마스터(C · #4406)의 판매 옵션 목록(sizes)에 누락·비문자열 항목이 있습니다." };
      }
      var rawZVal = skuC.sizes[zi];
      if (rawZVal !== rawZVal.trim() || /\s/.test(rawZVal)) {
        return {
          valid: false,
          reason: "상품 마스터(C · #4406)의 판매 옵션 키(\"" + rawZVal + "\")에 공백 문자가 포함되어 상품 상세 옵션 키와 일치하지 않습니다."
        };
      }
      if (seenCSizes[rawZVal]) {
        return { valid: false, reason: "상품 마스터(C · #4406)의 판매 옵션 목록(sizes)에 중복 사이즈(\"" + rawZVal + "\")가 존재합니다." };
      }
      seenCSizes[rawZVal] = true;
      cleanCSizes.push(rawZVal);
    }
    if (!seenCSizes["240"]) {
      return {
        valid: false,
        reason: "상품 마스터(C · #4406)의 판매 옵션 목록([" + cleanCSizes.join(", ") + "])에 제어 대상 옵션 \"240\"이 존재하지 않습니다."
      };
    }

    var allSizeStockParts = [];
    var availAltSizes = [];
    var seongsu240Atp = null;
    var hannam240Atp = null;
    for (var szi = 0; szi < cleanCSizes.length; szi++) {
      var szKey = cleanCSizes[szi];
      var sAtpCheck = inspectStrictStoreAtpRecord(skuC, szKey, "seongsu");
      var hAtpCheck = inspectStrictStoreAtpRecord(skuC, szKey, "hannam");
      if (sAtpCheck === null || hAtpCheck === null) {
        return {
          valid: false,
          reason: "상품 마스터(C · #4406)의 옵션 \"" + szKey + "\" 점포 재고 근거(storeAtpSim[\"" + szKey + "\"].seongsu/hannam)가 누락되었거나 산식과 불일치하여 품절 확인을 보류합니다."
        };
      }
      allSizeStockParts.push(szKey + ":" + sAtpCheck + "/" + hAtpCheck);
      if (szKey === "240") {
        seongsu240Atp = sAtpCheck;
        hannam240Atp = hAtpCheck;
      } else if (sAtpCheck > 0) {
        availAltSizes.push(szKey);
      }
    }

    var cMatches = [];
    var seenRowKeys = {};
    for (var i = 0; i < DATA.adAuditRows.length; i++) {
      if (!(i in DATA.adAuditRows)) {
        return { valid: false, reason: "광고 감사 목록 인덱스 #" + i + " 행이 누락(sparse)되었습니다." };
      }
      var r = DATA.adAuditRows[i];
      if (!r || typeof r !== "object" || Array.isArray(r)) {
        return { valid: false, reason: "광고 감사 목록 인덱스 #" + i + " 행이 null 또는 비객체입니다." };
      }
      if (!Object.prototype.hasOwnProperty.call(r, "code") || typeof r.code !== "string" || !r.code.trim()) {
        return { valid: false, reason: "광고 감사 목록 인덱스 #" + i + " 행의 상품코드(code)가 누락되었거나 문자열이 아닙니다." };
      }
      if (!Object.prototype.hasOwnProperty.call(r, "skuOption") || typeof r.skuOption !== "string" || !r.skuOption.trim()) {
        return { valid: false, reason: "광고 감사 목록 인덱스 #" + i + " 행의 옵션명(skuOption)이 누락되었거나 문자열이 아닙니다." };
      }
      var rCode = r.code.trim();
      var rOpt = r.skuOption.trim();
      var rowSku = skuById[rCode];
      if (!rowSku) {
        return { valid: false, reason: "광고 감사 목록 인덱스 #" + i + " 행의 상품코드(\"" + rCode + "\")가 상품 마스터에 존재하지 않습니다." };
      }
      var looksLikeC = /#4406|CURLY\s+FUR/i.test(rOpt);
      var looksLikeR = /#2115|TRAIL\s+RAINBOOTS/i.test(rOpt);
      var looksLikeQ = /#4025|BELLA\s+QUILTED/i.test(rOpt);
      if ((looksLikeC && rCode !== "C") || (rCode === "C" && !looksLikeC) ||
          (looksLikeR && rCode !== "R") || (rCode === "R" && !looksLikeR) ||
          (looksLikeQ && rCode !== "Q") || (rCode === "Q" && !looksLikeQ)) {
        return {
          valid: false,
          reason: "광고 감사 목록 인덱스 #" + i + " 행의 상품코드(\"" + rCode + "\")와 옵션 표기명(\"" + rOpt + "\")이 서로 충돌합니다."
        };
      }
      var rowKey = rCode + "::" + rOpt;
      if (seenRowKeys[rowKey]) {
        return { valid: false, reason: "동일 상품·옵션 행(" + rCode + " · " + rOpt + ")이 중복 등록되었습니다." };
      }
      seenRowKeys[rowKey] = true;
      if (rCode === "C") {
        cMatches.push(r);
      }
    }
    if (cMatches.length !== 1) {
      return { valid: false, reason: "제어 대상 상품(C · #4406) 행은 정확히 1건이어야 하나 현재 " + cMatches.length + "건이 감지되었습니다." };
    }
    var targetRow = cMatches[0];
    if (targetRow.code !== "C") {
      return { valid: false, reason: "제어 대상 행의 상품코드(code=\"" + String(targetRow.code) + "\")가 정규 코드 \"C\"와 일치하지 않습니다." };
    }
    var cleanOpt = targetRow.skuOption.trim();
    if (cleanOpt !== "CURLY FUR BOOTS MIDDLE · 240") {
      return { valid: false, reason: "품절 제어 시연 대상 옵션(CURLY FUR BOOTS MIDDLE · 240)과 일치하지 않습니다(현재: \"" + cleanOpt + "\")." };
    }
    if (!Object.prototype.hasOwnProperty.call(skuC, "salePrice") || typeof skuC.salePrice !== "number" || !Number.isSafeInteger(skuC.salePrice) || skuC.salePrice <= 0) {
      return { valid: false, reason: "상품 마스터(C · #4406)의 판매가(salePrice=" + String(skuC.salePrice) + ") 근거가 누락되었거나 유효한 양의 정수가 아닙니다." };
    }
    var masterPrice = skuC.salePrice;
    if (Object.prototype.hasOwnProperty.call(skuC, "listPrice") && skuC.listPrice !== undefined && skuC.listPrice !== null) {
      if (typeof skuC.listPrice !== "number" || !Number.isSafeInteger(skuC.listPrice) || skuC.listPrice <= 0) {
        return { valid: false, reason: "상품 마스터(C · #4406)의 정상가(listPrice=" + String(skuC.listPrice) + ")가 유효한 양의 정수가 아닙니다." };
      }
    }
    if (Object.prototype.hasOwnProperty.call(skuC, "discountPct") && skuC.discountPct !== undefined && skuC.discountPct !== null) {
      if (typeof skuC.discountPct !== "number" || !Number.isSafeInteger(skuC.discountPct) || skuC.discountPct < 0 || skuC.discountPct >= 100) {
        return { valid: false, reason: "상품 마스터(C · #4406)의 할인율(discountPct=" + String(skuC.discountPct) + ")이 유효한 정수가 아닙니다." };
      }
    }
    var hasRowPrice = Object.prototype.hasOwnProperty.call(targetRow, "salePrice") && targetRow.salePrice !== undefined;
    if (hasRowPrice) {
      if (typeof targetRow.salePrice !== "number" || !Number.isSafeInteger(targetRow.salePrice) || targetRow.salePrice <= 0) {
        return { valid: false, reason: "광고 행 판매가(" + String(targetRow.salePrice) + ")가 유효한 양의 정수가 아닙니다." };
      }
      if (targetRow.salePrice !== masterPrice) {
        return {
          valid: false,
          reason: "광고 행 판매가(" + groupDigits(String(targetRow.salePrice)) + "원)와 상품 마스터 상세 판매가(" + groupDigits(String(masterPrice)) + "원)가 서로 충돌하여 보류합니다."
        };
      }
    }
    var curPrice = masterPrice;
    if (!Object.prototype.hasOwnProperty.call(targetRow, "dailyBudget") || targetRow.dailyBudget === undefined || targetRow.dailyBudget === null) {
      return { valid: false, reason: "대상 행의 현재 일일 광고 예산(dailyBudget) 필드가 누락되었습니다." };
    }
    var curBudget = targetRow.dailyBudget;
    if (typeof curBudget !== "number" || !Number.isSafeInteger(curBudget) || curBudget < 10000) {
      return { valid: false, reason: "일일 광고 예산(" + String(curBudget) + "원)이 최소 허용 기준(10,000원 이상 정수)에 미달합니다." };
    }
    var hasTargetBudget = Object.prototype.hasOwnProperty.call(targetRow, "targetDailyBudget") && targetRow.targetDailyBudget !== undefined;
    var afterBudget = hasTargetBudget
      ? targetRow.targetDailyBudget
      : Math.round(curBudget * 0.70);
    if (typeof afterBudget !== "number" || !Number.isSafeInteger(afterBudget) || afterBudget <= 0 || afterBudget >= curBudget) {
      return {
        valid: false,
        reason: "품절 감액 목표 예산(" + String(afterBudget) + "원)은 현재 일예산(" + String(curBudget) + "원)보다 작은 양의 정수여야 합니다(역증액·누락 차단)."
      };
    }
    var deltaPctNum = ((afterBudget - curBudget) / curBudget) * 100;
    var absPctStr = Math.abs(deltaPctNum).toFixed(1);
    var masterListPriceVal = (typeof skuC.listPrice === "number" && skuC.listPrice > 0) ? skuC.listPrice : 0;
    var masterDiscPctVal = (typeof skuC.discountPct === "number" && skuC.discountPct >= 0) ? skuC.discountPct : 0;
    var listPrice = masterListPriceVal > 0 ? masterListPriceVal : 132000;
    var discNote = (curPrice === 92400 && listPrice === 132000 && masterDiscPctVal === 30)
      ? "할인율 30% 유지 · 임의 변경 금지"
      : "승인 판매가 유지 · 임의 변경 금지";
    if (!Object.prototype.hasOwnProperty.call(targetRow, "atp") || typeof targetRow.atp !== "number" || !Number.isSafeInteger(targetRow.atp) || targetRow.atp < 0) {
      return {
        valid: false,
        reason: "대상 옵션(" + cleanOpt + ")의 가용 재고(ATP=" + String(targetRow.atp) + ")가 유효한 음이 아닌 정수가 아닙니다."
      };
    }
    if (targetRow.atp > 0 || seongsu240Atp > 0) {
      return {
        valid: false,
        reason: "대상 옵션(" + cleanOpt + ")에 가용 재고(ATP=" + Math.max(targetRow.atp, seongsu240Atp) + "족 > 0)가 존재하므로 ATP=0 품절 전제 예산 감액·후순위 정렬을 보류합니다."
      };
    }
    if (availAltSizes.length === 0 && hannam240Atp === 0) {
      return {
        valid: false,
        reason: "상품(C · #4406)의 온라인 대체 가용 옵션과 한남점 240 여유 재고(ATP)가 모두 0족(전면 소진)이어서 부분 감액 집행을 보류합니다."
      };
    }
    if (!Object.prototype.hasOwnProperty.call(targetRow, "scopeMatched") || targetRow.scopeMatched !== true) {
      return {
        valid: false,
        reason: "대상 옵션(" + cleanOpt + ")의 집계 범위(scopeMatched)가 일치하지 않아 변경안 산출을 보류합니다."
      };
    }
    var availAltJoin = availAltSizes.join("·");
    var displayAfterText = availAltSizes.length > 0
      ? ("품절 240 옵션 하단 정렬 + 가용 옵션(" + availAltJoin + ") 우선 표기")
      : "품절 240 옵션 후순위 정렬 (온라인 대체 가용 옵션 없음)";
    var landingSizePart = availAltSizes.length > 0
      ? ("가용 사이즈(" + availAltJoin + ") 선택 유도")
      : "온라인 전 옵션 품절 고지";
    var landingHannamPart = hannam240Atp > 0
      ? (" + 한남점 여유 ATP(" + hannam240Atp + "족) 안내")
      : " · 한남점 240 여유 ATP 없음(0족 · 타점 픽업 미안내)";
    var landingAfterText = landingSizePart + landingHannamPart;

    return {
      valid: true,
      code: "C",
      productNo: skuC.productNo,
      masterSizesSig: cleanCSizes.join("|"),
      allSizesStockSig: allSizeStockParts.join("|"),
      availAltSig: availAltSizes.join("|"),
      seongsu240Atp: seongsu240Atp,
      hannam240Atp: hannam240Atp,
      displayAfterText: displayAfterText,
      landingAfterText: landingAfterText,
      targetRow: targetRow,
      skuC: skuC,
      skuOption: cleanOpt,
      salePrice: curPrice,
      masterSalePrice: masterPrice,
      masterListPrice: masterListPriceVal,
      masterDiscountPct: masterDiscPctVal,
      rowHasExplicitPrice: hasRowPrice ? "1" : "0",
      discNote: discNote,
      dailyBudget: curBudget,
      targetDailyBudget: afterBudget,
      budgetDeltaPct: "−" + absPctStr + "%"
    };
  }

  function syncOpsTodayPriorityBar() {
    var box01 = document.getElementById("ops-today-item-01");
    if (!box01) return;
    if (!DATA || !Array.isArray(DATA.skus) || DATA.skus.length === 0) {
      box01.innerHTML = "<strong>01</strong> 240 옵션 판매가능재고 점검 보류 (상품 마스터 목록 결손)";
      return;
    }
    var foundC = [];
    for (var i = 0; i < DATA.skus.length; i++) {
      if (!(i in DATA.skus)) {
        box01.innerHTML = "<strong>01</strong> 240 옵션 판매가능재고 점검 보류 (상품 마스터 누락 행 감지)";
        return;
      }
      var it = DATA.skus[i];
      if (!it || typeof it !== "object" || Array.isArray(it) || typeof it.id !== "string" || !it.id.trim()) {
        box01.innerHTML = "<strong>01</strong> 240 옵션 판매가능재고 점검 보류 (상품 마스터 항목 손상)";
        return;
      }
      if (it.id.trim() === "C") foundC.push(it);
    }
    if (foundC.length !== 1) {
      box01.innerHTML = "<strong>01</strong> 240 옵션 판매가능재고 점검 보류 (기준 상품 C 미존재 또는 중복)";
      return;
    }
    var skuC = foundC[0];
    if (skuC.id !== "C" || skuC.productNo !== 4406 || !Array.isArray(skuC.sizes) || skuC.sizes.length === 0) {
      box01.innerHTML = "<strong>01</strong> 240 옵션 판매가능재고 점검 보류 (기준 상품 #4406·옵션 근거 불일치)";
      return;
    }
    var seenSz = {};
    var validSizes = [];
    for (var zi = 0; zi < skuC.sizes.length; zi++) {
      if (!(zi in skuC.sizes) || typeof skuC.sizes[zi] !== "string" || !skuC.sizes[zi] || skuC.sizes[zi] !== skuC.sizes[zi].trim() || /\s/.test(skuC.sizes[zi]) || seenSz[skuC.sizes[zi]]) {
        box01.innerHTML = "<strong>01</strong> 240 옵션 판매가능재고 점검 보류 (옵션 키 공백·중복·형식 오류)";
        return;
      }
      seenSz[skuC.sizes[zi]] = true;
      validSizes.push(skuC.sizes[zi]);
    }
    if (!seenSz["240"]) {
      box01.innerHTML = "<strong>01</strong> 240 옵션 판매가능재고 점검 보류 (판매 옵션 240 미운영)";
      return;
    }
    var s240 = null;
    var h240 = null;
    var altAvail = [];
    for (var k = 0; k < validSizes.length; k++) {
      var sz = validSizes[k];
      var sAtp = inspectStrictStoreAtpRecord(skuC, sz, "seongsu");
      var hAtp = inspectStrictStoreAtpRecord(skuC, sz, "hannam");
      if (sAtp === null || hAtp === null) {
        box01.innerHTML = "<strong>01</strong> 240 옵션 판매가능재고 점검 보류 (점포 재고 원장 누락·산식 불일치)";
        return;
      }
      if (sz === "240") {
        s240 = sAtp;
        h240 = hAtp;
      } else if (sAtp > 0) {
        altAvail.push(sz);
      }
    }
    if (s240 > 0) {
      box01.innerHTML = "<strong>01</strong> 성수점 240 옵션 판매가능재고 확인 (성수 ATP " + s240 + "족 · 한남 여유 ATP " + h240 + "족 — 품절 아님)";
      return;
    }
    var altLabel = altAvail.length > 0 ? ("온라인 가용 " + altAvail.join("·")) : "온라인 대체 가용 옵션 없음";
    if (h240 > 0) {
      box01.innerHTML = "<strong>01</strong> 성수점 240 옵션 판매가능재고 소진 (한남점 여유 ATP " + h240 + "족 검토 · " + altLabel + ")";
    } else if (altAvail.length > 0) {
      box01.innerHTML = "<strong>01</strong> 성수점 240 옵션 판매가능재고 소진 (한남점 240 여유 ATP 0족 · 타점 픽업 미안내 · " + altLabel + ")";
    } else {
      box01.innerHTML = "<strong>01</strong> 성수점 240 옵션 판매가능재고 소진 (한남점 240 여유 ATP 0족 · 전 옵션 소진 집행 보류)";
    }
  }

  function checkAdStaticSnapDrift(savedSnap, ctx) {
    if (!savedSnap || !ctx || !ctx.valid) return "저장된 스냅샷 또는 현재 대상 행이 유효하지 않습니다.";
    var r = ctx.targetRow;
    var pairs = [
      ["code", savedSnap.code, ctx.code],
      ["productNo", savedSnap.productNo, ctx.productNo],
      ["masterSizesSig", savedSnap.masterSizesSig, ctx.masterSizesSig],
      ["allSizesStockSig", savedSnap.allSizesStockSig, ctx.allSizesStockSig],
      ["availAltSig", savedSnap.availAltSig, ctx.availAltSig],
      ["seongsu240Atp", savedSnap.seongsu240Atp, ctx.seongsu240Atp],
      ["hannam240Atp", savedSnap.hannam240Atp, ctx.hannam240Atp],
      ["displayAfterText", savedSnap.displayAfterText, ctx.displayAfterText],
      ["landingAfterText", savedSnap.landingAfterText, ctx.landingAfterText],
      ["skuOption", savedSnap.skuOption, ctx.skuOption],
      ["atp", savedSnap.atp, r.atp],
      ["salePrice", savedSnap.salePrice, ctx.salePrice],
      ["masterSalePrice", savedSnap.masterSalePrice !== undefined ? savedSnap.masterSalePrice : savedSnap.salePrice, ctx.masterSalePrice],
      ["masterListPrice", savedSnap.masterListPrice !== undefined ? savedSnap.masterListPrice : ctx.masterListPrice, ctx.masterListPrice],
      ["masterDiscountPct", savedSnap.masterDiscountPct !== undefined ? savedSnap.masterDiscountPct : ctx.masterDiscountPct, ctx.masterDiscountPct],
      ["dailyBudget", savedSnap.dailyBudget, ctx.dailyBudget],
      ["targetDailyBudget", savedSnap.targetDailyBudget, ctx.targetDailyBudget],
      ["paidSales", savedSnap.paidSales, r.paidSales],
      ["refunds", savedSnap.refunds, r.refunds],
      ["adSpend", savedSnap.adSpend, r.adSpend],
      ["cogs", savedSnap.cogs, r.cogs],
      ["pgCost", savedSnap.pgCost, r.pgCost],
      ["outboundCost", savedSnap.outboundCost, r.outboundCost],
      ["returnCost", savedSnap.returnCost, r.returnCost]
    ];
    for (var i = 0; i < pairs.length; i++) {
      if (String(pairs[i][1]) !== String(pairs[i][2])) {
        return "저장된 승인값과 현재값 불일치(" + pairs[i][0] + ": 저장 " + String(pairs[i][1]) + " ≠ 현재 " + String(pairs[i][2]) + ")";
      }
    }
    return null;
  }

  function renderAdDiffTableFromCtx(ctxOrSnap, invalidReason) {
    var diffWrap = document.getElementById("ad-diff-table-wrap");
    if (!diffWrap) return;
    if (!ctxOrSnap || typeof ctxOrSnap.displayAfterText !== "string" || typeof ctxOrSnap.landingAfterText !== "string") {
      diffWrap.innerHTML =
        "<table class='data-table'>" +
          "<thead><tr><th>변경 제어 항목</th><th>변경 전 (Before)</th><th>변경 후 (After · 드라이런 목표)</th></tr></thead>" +
          "<tbody><tr><td colspan='3' class='val-neg'>[비교표 산출 보류 — 직전 승인 근거 무효화] " + (invalidReason || "대상 행·예산·가격·재고 조건 오류로 비교표를 숨겼습니다.") + "</td></tr></tbody>" +
        "</table>";
      return;
    }
    var priceFmt = fmtPlainKrw(ctxOrSnap.salePrice);
    var bfrBudgetFmt = groupDigits(String(ctxOrSnap.dailyBudget)) + "원";
    var aftBudgetFmt = groupDigits(String(ctxOrSnap.targetDailyBudget)) + "원";
    var pctTxt = ctxOrSnap.budgetDeltaPct || "−30.0%";
    var discTxt = ctxOrSnap.discNote || "가격 무결성 유지";
    var rows = [
      { item: "판매가 (공식몰 기준)", before: priceFmt + " (" + discTxt + ")", after: priceFmt + " (변동 없음 · 승인 가격 무결성 유지)" },
      { item: "카테고리 진열 노출 (" + ctxOrSnap.skuOption + ")", before: "1위 고정 노출 (주력 240 옵션 품절 미반영)", after: ctxOrSnap.displayAfterText },
      { item: "일일 유료 광고 예산", before: "일 " + bfrBudgetFmt + " (품절 240 유입 누수 발생)", after: "일 " + aftBudgetFmt + " (" + pctTxt + " 감액 · 재입고 시 복원 체크포인트)" },
      { item: "광고 랜딩 연결 상태", before: "240 기본 선택 랜딩 (즉시 품절 이탈)", after: ctxOrSnap.landingAfterText },
      { item: "전환 이벤트 집계", before: "GA4 2개 스트림 · AW 태그 2회 로드 관찰", after: "단일 구매완료 이벤트 중복 제거 검증 체크리스트 등록" }
    ];
    diffWrap.innerHTML =
      "<table class='data-table'>" +
        "<thead><tr><th>변경 제어 항목</th><th>변경 전 (Before)</th><th>변경 후 (After · 드라이런 목표)</th></tr></thead>" +
        "<tbody>" +
          rows.map(function (d) {
            return "<tr><td><strong>" + d.item + "</strong></td><td>" + d.before + "</td><td>" + d.after + "</td></tr>";
          }).join("") +
        "</tbody>" +
      "</table>";
  }

  var adSessionReconciledOnce = false;
  function reconcileRestoredAdSessionOnLoad() {
    syncOpsTodayPriorityBar();
    if (adSessionReconciledOnce) return;
    adSessionReconciledOnce = true;
    var isExecutedOp = !!appState.adExecutedIds[appState.adOpId];
    appState.adReloadDriftReason = "";
    if (!isExecutedOp && (appState.adMachineState === "VALIDATED" || appState.adMachineState === "HUMAN_APPROVED")) {
      var ctxCheck = inspectAdProposalContext();
      var savedSnap = appState.adMachineState === "HUMAN_APPROVED" ? appState.adApprovedSnapshot : appState.adValidatedSnapshot;
      var staticDrift = ctxCheck.valid ? checkAdStaticSnapDrift(savedSnap, ctxCheck) : ctxCheck.reason;
      if (staticDrift) {
        appState.adReloadDriftReason = staticDrift;
        appState.adMachineState = "DRAFT";
        appState.adValidatedSnapshot = null;
        appState.adApprovedSnapshot = null;
        appState.adStep5Status = "[복원 대조 차단 · 보류 — DRAFT 복귀] " + staticDrift + " — 미실행 승인 근거를 해제하고 재검증 대기 상태로 전환했습니다.";
        persistAdSessionState();
      }
    } else if (isExecutedOp && appState.adMachineState === "VERIFIED") {
      var ctxVer = inspectAdProposalContext();
      var verDrift = ctxVer.valid ? checkAdStaticSnapDrift(appState.adApprovedSnapshot, ctxVer) : ctxVer.reason;
      if (verDrift) {
        appState.adReloadDriftReason = verDrift;
        appState.adStep5Status = "[복원 후 대조 불일치 감지 — 마감 보류] " + verDrift + " — 기존 실행 잠금은 보존하되 일치 마감(CLOSED)을 보류합니다.";
        persistAdSessionState();
      }
    }
  }

  function renderAdAuditTable() {
    syncOpsTodayPriorityBar();
    var auditTbl = document.getElementById("audit-cross-table");
    if (!auditTbl) return;

    var ctxCheck = inspectAdProposalContext();
    var isExecutedOp = !!appState.adExecutedIds[appState.adOpId];

    var activeDiffSnap = ctxCheck.valid ? ctxCheck : null;
    if (appState.adMachineState === "VERIFIED" && isExecutedOp && appState.adApprovedSnapshot) {
      var liveVerDrift = ctxCheck.valid ? checkAdStaticSnapDrift(appState.adApprovedSnapshot, ctxCheck) : ctxCheck.reason;
      activeDiffSnap = liveVerDrift ? null : appState.adApprovedSnapshot;
      if (liveVerDrift && !appState.adReloadDriftReason) {
        appState.adReloadDriftReason = liveVerDrift;
      }
    } else if ((appState.adMachineState === "CLOSED" || appState.adMachineState === "HALTED") && isExecutedOp && appState.adApprovedSnapshot) {
      activeDiffSnap = appState.adApprovedSnapshot;
    } else if (appState.adReloadDriftReason) {
      activeDiffSnap = null;
    }
    renderAdDiffTableFromCtx(activeDiffSnap, appState.adReloadDriftReason || (ctxCheck.valid ? "" : ctxCheck.reason));

    if (!DATA || !Array.isArray(DATA.adAuditRows) || DATA.adAuditRows.length === 0) {
      auditTbl.innerHTML =
        "<thead><tr><th>상품 · 옵션 / 집계 진단</th><th class='num'>순매출 (Rust)</th><th class='num'>광고후 공헌이익 (Rust)</th><th class='num'>손익분기 ROAS</th><th class='num'>가용 ATP</th></tr></thead>" +
        "<tbody><tr><td colspan='5' class='val-neg'>[입력·엔진 오류 보류] 광고 감사 목록(adAuditRows)이 비어 있거나 유효하지 않습니다 — 직전 결과를 숨기고 승인을 차단합니다.</td></tr></tbody>";
      return;
    }

    if (!ctxCheck.valid) {
      auditTbl.innerHTML =
        "<thead><tr><th>상품 · 옵션 / 집계 진단</th><th class='num'>순매출 (Rust)</th><th class='num'>광고후 공헌이익 (Rust)</th><th class='num'>손익분기 ROAS</th><th class='num'>가용 ATP</th></tr></thead>" +
        "<tbody><tr><td colspan='5' class='val-neg'>[입력·엔진 오류 보류] " + ctxCheck.reason + " — 직전 결과를 숨기고 승인을 차단합니다.</td></tr></tbody>";
      return;
    }

    if (!ENGINES.getState().ready) {
      var errAudit = ENGINES.getState().error;
      if (errAudit && !isExecutedOp) {
        renderAdDiffTableFromCtx(null, errAudit);
      }
      var waitRows = [];
      for (var wi = 0; wi < DATA.adAuditRows.length; wi++) {
        var wr = DATA.adAuditRows[wi];
        waitRows.push(
          "<tr><td><strong>" + String(wr.code || "") + " · " + String(wr.skuOption || "") + "</strong><br><span style='font-size:11px;color:var(--muted);'>" + String(wr.landingStatus || "") + " · " + String(wr.eventStatus || "") + "</span></td>" +
          "<td colspan='3' class='" + (errAudit ? "val-neg" : "") + "' style='font-size:12px;color:var(--muted);'>" +
          (errAudit ? "Rust WASM 오류 — 직전 결과를 숨기고 승인을 차단합니다." : "Rust WASM 초기화 대기 중 (임의 계산 미수행)") +
          "</td><td class='num'>" + (typeof wr.atp === "number" && Number.isSafeInteger(wr.atp) && wr.atp >= 0 ? (wr.atp + "족") : "점검필요") + "</td></tr>"
        );
      }
      auditTbl.innerHTML =
        "<thead><tr><th>상품 · 옵션 / 집계 진단</th><th class='num'>순매출 (Rust)</th><th class='num'>광고후 공헌이익 (Rust)</th><th class='num'>손익분기 ROAS</th><th class='num'>가용 ATP</th></tr></thead>" +
        "<tbody>" + waitRows.join("") + "</tbody>";
      return;
    }

    var rowErrors = [];
    var rowCalcs = [];
    for (var ri = 0; ri < DATA.adAuditRows.length; ri++) {
      var rr = DATA.adAuditRows[ri];
      try {
        rowCalcs.push(ENGINES.computeAdContribution(rr));
      } catch (err) {
        var msg = String(err && err.message ? err.message : err);
        rowErrors.push({ index: ri, msg: msg });
        rowCalcs.push(null);
      }
    }

    if (rowErrors.length > 0) {
      if (!isExecutedOp) {
        renderAdDiffTableFromCtx(null, rowErrors[0].msg);
      }
      auditTbl.innerHTML =
        "<thead><tr><th>상품 · 옵션 / 집계 진단</th><th class='num'>순매출 (Rust)</th><th class='num'>광고후 공헌이익 (Rust)</th><th class='num'>손익분기 ROAS</th><th class='num'>가용 ATP</th></tr></thead>" +
        "<tbody><tr><td colspan='5' class='val-neg'>[입력·엔진 오류 보류] 행 #" + rowErrors[0].index + " (" + rowErrors[0].msg + ") — 직전 결과를 숨기고 승인을 차단합니다.</td></tr></tbody>";
      return;
    }

    var outRows = [];
    for (var oi = 0; oi < DATA.adAuditRows.length; oi++) {
      var r = DATA.adAuditRows[oi];
      var calc = rowCalcs[oi];
      var optTitle = String(r.skuOption).trim();
      var atpDisp = r.atp + "족";
      var roasCell = calc.status === 0 && calc.breakEvenRoasPct
        ? "<span class='num'>" + calc.breakEvenRoasPct + "</span>"
        : "<span class='val-neg' style='font-size:12px;'>" + (calc.holdReason || "산출 보류") + "</span>";
      outRows.push(
        "<tr>" +
          "<td><strong>" + optTitle + "</strong><br><span style='font-size:11px;color:var(--muted);'>" + String(r.landingStatus || "") + " · " + String(r.eventStatus || "") + "</span></td>" +
          "<td class='num'>" + fmtPlainWonBig(calc.netSalesStr) + "</td>" +
          "<td class='num " + (isNegBig(calc.cmAfterAdsStr) ? "val-neg" : "val-pos") + "'>" + fmtSignedKrwBig(calc.cmAfterAdsStr) + "</td>" +
          "<td class='num'>" + roasCell + "</td>" +
          "<td class='num'>" + atpDisp + "</td>" +
        "</tr>"
      );
    }

    auditTbl.innerHTML =
      "<thead><tr><th>상품 · 옵션 / 집계 진단</th><th class='num'>순매출 (Rust)</th><th class='num'>광고후 공헌이익 (Rust)</th><th class='num'>손익분기 ROAS</th><th class='num'>가용 ATP</th></tr></thead>" +
      "<tbody>" + outRows.join("") + "</tbody>";
  }

  function renderAdStateMachine() {
    var states = ["DRAFT", "VALIDATED", "HUMAN_APPROVED", "EXECUTING", "VERIFIED", "CLOSED", "HALTED"];
    var wrap = document.getElementById("ad-state-stepper");
    var opBadge = document.getElementById("ad-current-opid");
    var step5El = document.getElementById("ad-step5-review");
    var logMetaEl = document.getElementById("ad-oplog-meta");
    var logBox = document.getElementById("ad-oplog-box");
    if (!wrap) return;

    var cur = appState.adMachineState;
    wrap.innerHTML = states.map(function (st) {
      var cls = "state-pill";
      if (st === cur) {
        cls += (st === "HALTED" ? " is-halted" : " is-current");
      }
      return "<span class='" + cls + "'>" + st + "</span>";
    }).join("");

    if (opBadge) {
      opBadge.textContent = "ID: " + appState.adOpId + (appState.adExecutedIds[appState.adOpId] ? " (실행기록 잠금)" : " (미실행)");
    }
    if (step5El) {
      step5El.innerHTML = "<strong>STEP 5 · 익일 체크포인트 성적표 대조:</strong> " + appState.adStep5Status;
    }
    if (logMetaEl) {
      var lockedCnt = Object.keys(appState.adExecutedIds || {}).length;
      logMetaEl.textContent =
        "세션 저장 범위: 실행 잠금 작업 ID 전량 보존(" + lockedCnt + "건) · 운영 이력 로그 최근 " + AD_LOG_MAX_LINES + "줄 세션 보존(현재 " + appState.adHistory.length + "줄)";
    }
    if (logBox) {
      logBox.textContent = appState.adHistory.join("\n");
    }
  }

  function appendAdLog(line) {
    var ts = new Date().toISOString().slice(11, 19);
    appState.adHistory.unshift("[" + ts + "] " + line);
    if (appState.adHistory.length > AD_LOG_MAX_LINES) {
      appState.adHistory = appState.adHistory.slice(0, AD_LOG_MAX_LINES);
    }
    persistAdSessionState();
    renderAdStateMachine();
  }

  function renderMdPlanning() {
    var rDaysEl = document.getElementById("md-rain-days");
    var rProbEl = document.getElementById("md-rain-prob");
    var histPanel = document.getElementById("md-history-panel");
    var readout = document.getElementById("md-wasm-readout");
    var chart = document.getElementById("md-chart-bars");
    if (!rDaysEl || !readout) return;

    var rDays = Number(rDaysEl.value) || 0;
    var rProbPct = Number(rProbEl.value) || 0;
    document.getElementById("lbl-md-rain-days").textContent = rDays;
    document.getElementById("lbl-md-rain-prob").textContent = rProbPct;

    var btnModeFixed = document.getElementById("btn-md-mode-fixed");
    var btnModeHist = document.getElementById("btn-md-mode-history");
    var isHistMode = appState.mdForecastMode === "history";
    if (btnModeFixed) {
      btnModeFixed.setAttribute("aria-pressed", !isHistMode ? "true" : "false");
      btnModeFixed.classList.toggle("btn--ghost", isHistMode);
    }
    if (btnModeHist) {
      btnModeHist.setAttribute("aria-pressed", isHistMode ? "true" : "false");
      btnModeHist.classList.toggle("btn--ghost", !isHistMode);
    }

    var validNum = 0;
    var validDen = 0;
    var naiveDen = 0;
    DATA.mdHistorySample.forEach(function (w, idx) {
      var rawW = 4 - idx;
      naiveDen += rawW;
      if (!w.stockout) {
        validNum += w.sold * w.weight;
        validDen += w.weight;
      }
    });
    var histBaseDemand = validDen > 0 ? (validNum / validDen) : 2.0;
    var naiveDemand = validNum / naiveDen;

    if (histPanel) {
      histPanel.style.display = appState.mdForecastMode === "history" ? "block" : "none";
      histPanel.innerHTML =
        "<span class='eyebrow'>4-WEEK SAME-WEEKDAY SAMPLE HISTORY · STOCKOUT IMPUTATION GUARD (SIMULATION)</span>" +
        "<div class='table-wrap' style='margin-bottom:10px;'>" +
          "<table class='data-table'>" +
            "<thead><tr><th>관찰 주차</th><th class='num'>판매량</th><th>품절/프로모션/입고 상태</th><th class='num'>적용 가중치</th><th>결측·보정 처리 사유</th></tr></thead>" +
            "<tbody>" +
              DATA.mdHistorySample.map(function (h) {
                return "<tr><td>" + h.week + "</td><td class='num'>" + h.sold + "족</td><td>" +
                  (h.stockout ? "<span class='val-neg'>일시 품절(Stockout)</span>" : (h.promo ? "기획전 노출" : "정상 판매")) +
                  " · 입고: " + h.inbound + "</td><td class='num'>" + h.weight + "</td><td>" + h.note + "</td></tr>";
              }).join("") +
            "</tbody>" +
          "</table>" +
        "</div>" +
        "<div style='font-size:12px;color:var(--ink);'>" +
          "<strong>품절 결측 보정 산식:</strong> <code>(3×4 + 2×2 + 1×1) / (4 + 2 + 1) = 17 / 7 = " + histBaseDemand.toFixed(2) + "족/일</code> " +
          "(품절일을 0족 판매로 잘못 포함할 경우 <code>17 / 10 = " + naiveDemand.toFixed(2) + "족/일</code>로 과소 예측되는 왜곡 차단 · 실제 판매 DB 미연동 예시 이력)" +
        "</div>";
    }

    var wtStep7El = document.getElementById("wt-step7-exec-summary");
    if (!ENGINES.getState().ready) {
      var errMd = ENGINES.getState().error;
      var mdWaitTxt = errMd ? "<span class='val-neg'>보류 (WASM 오류)</span>" : "<span style='color:var(--muted);'>WASM 초기화 중…</span>";
      readout.innerHTML =
        "<table class='data-table'><tbody>" +
          "<tr><th>적용 기준 일수요 (Mode)</th><td class='num'>" + mdWaitTxt + "</td></tr>" +
          "<tr><th>보호 기간 / 재고 포지션</th><td class='num'>" + mdWaitTxt + "</td></tr>" +
          "<tr><th>강수 미반영 예상 수요</th><td class='num'>" + mdWaitTxt + "</td></tr>" +
          "<tr><th>강수 반영 예상 수요 (×100 정밀)</th><td class='num'>" + mdWaitTxt + "</td></tr>" +
          "<tr><th>안전 재고 / 순소요량 (ceil)</th><td class='num'>" + mdWaitTxt + "</td></tr>" +
          "<tr><th>기본 발주 권고</th><td class='num'>" + mdWaitTxt + "</td></tr>" +
          "<tr><th>강수 반영 발주 권고 (MOQ 8·Pack 4)</th><td class='num'>" + mdWaitTxt + "</td></tr>" +
        "</tbody></table>";
      if (wtStep7El) wtStep7El.innerHTML = "<div class='" + (errMd ? "val-neg" : "") + "' style='font-size:13px;'>" + (errMd ? "Rust WASM 엔진 미준비 상태 — 수치 보류" : "Rust WASM 엔진 초기화 대기 중…") + "</div>";
      return;
    }

    var activeBase = appState.mdForecastMode === "history" ? histBaseDemand : 2.0;
    var baseVec = ENGINES.computeMdOrder({
      base_demand: activeBase, lead_time_days: 7, review_days: 7,
      rain_days: 0, rain_prob: 0.0, rain_beta: 0.25,
      feels_like_c: 8.0, cold_beta: 0.0, daily_sigma: 0.8, z_value: 1.28,
      on_hand: 19, reserved: 3, confirmed_inbound: 4, moq: 8, pack: 4, promo_factor: 1.0
    }, true);
    var wetVec = ENGINES.computeMdOrder({
      base_demand: activeBase, lead_time_days: 7, review_days: 7,
      rain_days: rDays, rain_prob: rProbPct / 100.0, rain_beta: 0.25,
      feels_like_c: 8.0, cold_beta: 0.0, daily_sigma: 0.8, z_value: 1.28,
      on_hand: 19, reserved: 3, confirmed_inbound: 4, moq: 8, pack: 4, promo_factor: 1.0
    }, false);

    var diff = wetVec.orderQty - baseVec.orderQty;
    if (wtStep7El) {
      wtStep7El.innerHTML =
        "<div style='display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;'>" +
          "<strong style='font-size:13px;color:var(--navy);'>07 · 우천 수요 연동 MD 발주 권고 &amp; 4개국어(KO·EN·JA·ZH) Rockfish Care 동시 검증</strong>" +
          "<span class='ev-badge ev-badge--simulation'>RUST WASM · 4-LANG CARE</span>" +
        "</div>" +
        "<div class='ops-two-col' style='gap:10px;'>" +
          "<div style='padding:10px 12px;background:var(--studio-white);border:1px solid var(--line);font-size:12px;'>" +
            "<strong style='display:block;margin-bottom:4px;'>[1] Rust WASM 발주 산출 (#2115 TRAIL ECRU · 240–245)</strong>" +
            "<div class='num'>기준 <strong>" + activeBase.toFixed(2) + "족/일</strong> · 강수 " + rDays + "일(" + rProbPct + "%) → 예상수요 <strong>" + wetVec.expectedDemand + "족</strong> · 포지션 " + wetVec.inventoryPosition + "족 / 안전재고 " + wetVec.safetyStock + "족</div>" +
            "<div class='num val-pos' style='font-size:14px;font-weight:600;margin-top:3px;'>기본 권고 " + baseVec.orderQty + "족 → 강수 반영 " + wetVec.orderQty + "족 (" + (diff >= 0 ? "+" : "") + diff + "족 · MOQ 8 / Pack 4)</div>" +
          "</div>" +
          "<div style='padding:10px 12px;background:var(--studio-white);border:1px solid var(--line);font-size:11.5px;line-height:1.45;'>" +
            "<strong style='display:block;margin-bottom:4px;'>[2] Rockfish Care 4개국어 공식 근거 상담 연동</strong>" +
            "<div><strong>KO:</strong> 컬리 퍼(#4406) 우천 주의 안내 · 방수 트레일 레인부츠(#2115) 교차 추천</div>" +
            "<div lang='en'><strong>EN:</strong> Rain care guide for #4406, waterproof #2115 recommendation &amp; Hannam ATP hotel concierge</div>" +
            "<div lang='ja'><strong>JA:</strong> 雨天時の着用注意・防水レインブーツ(#2115)案内・漢南店余剰ATPホテル当日配送検証</div>" +
            "<div lang='zh-CN'><strong>ZH:</strong> 雨天护理提示、防水雨靴(#2115)推荐及退款争议人工即时转接 (#ESC-104)</div>" +
          "</div>" +
        "</div>";
    }
    readout.innerHTML =
      "<table class='data-table'>" +
        "<tbody>" +
          "<tr><th>적용 기준 일수요 (Mode)</th><td class='num'>" + activeBase.toFixed(2) + "족/일 (" + (appState.mdForecastMode === "history" ? "4주 이력" : "고정 기준") + ")</td></tr>" +
          "<tr><th>보호 기간 / 재고 포지션</th><td class='num'>14일 / " + wetVec.inventoryPosition + "족</td></tr>" +
          "<tr><th>강수 미반영 예상 수요</th><td class='num'>" + baseVec.expectedDemand + "족</td></tr>" +
          "<tr><th>강수 반영 예상 수요 (×100 정밀)</th><td class='num'><strong>" + wetVec.expectedDemand + "족</strong></td></tr>" +
          "<tr><th>안전 재고 / 순소요량 (ceil)</th><td class='num'>" + wetVec.safetyStock + "족 / " + wetVec.rawNeed + "족</td></tr>" +
          "<tr><th>기본 발주 권고</th><td class='num'>" + baseVec.orderQty + "족</td></tr>" +
          "<tr><th>강수 반영 발주 권고 (MOQ 8·Pack 4)</th><td class='num val-pos'><strong>" + wetVec.orderQty + "족 (" + (diff >= 0 ? "+" : "") + diff + "족)</strong></td></tr>" +
        "</tbody>" +
      "</table>";

    document.getElementById("md-po-preview").innerHTML =
      "<strong>[발주서 초안 · SIMULATION]</strong><br>" +
      "품번: #2115 TRAIL RAINBOOTS ECRU (240–245) · 예상수요: <span class='num'>" + wetVec.expectedDemand + "족</span> · 권고 발주: <strong>" + wetVec.orderQty + "족</strong> (4족들이 " + (wetVec.orderQty / 4) + "박스) · 상태: MD 책임자 승인 대기";

    var wMult = Math.min(1.35, Math.max(0.70, 1.0 + 0.25 * (rProbPct / 100.0)));
    var dailyWet = activeBase * wMult;
    var barsHtml = "";
    for (var d = 1; d <= 14; d++) {
      var isWet = d <= rDays;
      var val = isWet ? dailyWet : activeBase;
      var hPct = Math.min(100, Math.round((val / 3.6) * 100));
      barsHtml +=
        "<div style='display:flex;flex-direction:column;align-items:center;height:100%;justify-content:flex-end;'>" +
          "<span class='num' style='font-size:9px;color:var(--muted);margin-bottom:3px;'>" + val.toFixed(2) + "</span>" +
          "<div style='width:100%;height:" + hPct + "%;background:" + (isWet ? "var(--rain-blue)" : "var(--oat)") + ";'></div>" +
          "<span class='num' style='font-size:10px;margin-top:4px;'>D" + d + "</span>" +
        "</div>";
    }
    chart.innerHTML = barsHtml;
  }

  function renderCareConversation() {
    var lang = appState.careLang || "ja";
    var pack = DATA.careI18n[lang] || DATA.careI18n.ko;
    var logEl = document.getElementById("care-chat-log");
    var subEl = document.getElementById("care-subtitle");
    if (!logEl) return;

    if (subEl) {
      subEl.setAttribute("lang", pack.langAttr);
      subEl.textContent = pack.subtitle;
    }

    document.querySelectorAll("[data-care-lang]").forEach(function (x) {
      var active = x.getAttribute("data-care-lang") === lang;
      x.style.background = active ? "var(--paper)" : "";
      x.style.color = active ? "var(--ink)" : "";
    });

    document.querySelectorAll("[data-care-topic]").forEach(function (btn) {
      var tp = btn.getAttribute("data-care-topic");
      btn.setAttribute("lang", pack.langAttr);
      if (pack.topicButtons && pack.topicButtons[tp]) {
        btn.textContent = pack.topicButtons[tp];
      }
      btn.classList.toggle("btn--ghost", tp !== appState.careTopic);
    });

    var pair = (pack.topics && pack.topics[appState.careTopic]) || pack.topics.tokyo;
    var koRef = (DATA.careI18n.ko.topics && DATA.careI18n.ko.topics[appState.careTopic]) || DATA.careI18n.ko.topics.tokyo;
    var dualNote = lang !== "ko"
      ? "<div style='margin-top:8px;padding-top:6px;border-top:1px dashed var(--line);font-size:11px;color:var(--muted);' lang='ko'>[상담원 한국어 병기] " + koRef[1] + "</div>"
      : "";

    logEl.innerHTML =
      "<div class='chat-msg chat-msg--user' lang='" + pack.langAttr + "'>" + pair[0] + "</div>" +
      "<div class='chat-msg' lang='" + pack.langAttr + "'>" + pair[1] + dualNote + "</div>";
  }

  function initCareAndCrm() {
    document.querySelectorAll("[data-care-lang]").forEach(function (b) {
      b.addEventListener("click", function () {
        appState.careLang = b.getAttribute("data-care-lang");
        renderCareConversation();
      });
    });

    document.querySelectorAll("[data-care-topic]").forEach(function (b) {
      b.addEventListener("click", function () {
        appState.careTopic = b.getAttribute("data-care-topic");
        renderCareConversation();
      });
    });

    function renderCrmAdmin(tab) {
      var m = document.getElementById("crm-admin-mount");
      if (!m) return;
      if (tab === "Inbox") {
        m.innerHTML =
          "<table class='data-table'><thead><tr><th>채널·언어</th><th>고객 원문 및 상담원 병기 번역</th><th>처리 상태</th><th class='num'>대기</th></tr></thead><tbody>" +
          "<tr><td>Web · JP</td><td><span lang='ja'>東京から来ました。明洞のホテルで今日受け取れますか？</span><br><span style='color:var(--muted);font-size:11px;'>도쿄에서 왔습니다. 명동 호텔에서 오늘 수령 가능한가요?</span></td><td>근거 연결 응답</td><td class='num'>0초</td></tr>" +
          "<tr><td>Web · EN</td><td>I need a refund check and want to speak to a human specialist.<br><span style='color:var(--muted);font-size:11px;'>환불 확인 및 전담 상담원 연결 요청</span></td><td class='val-neg'>#ESC-104 즉시이관</td><td class='num'>18초</td></tr>" +
          "</tbody></table>";
      } else if (tab === "Knowledge") {
        m.innerHTML =
          "<table class='data-table'><thead><tr><th>상품·정책</th><th>공식 근거 요약 및 원문 출처</th><th>확인일</th></tr></thead><tbody>" +
          "<tr><td>#4406 컬리 퍼 부츠</td><td>우천 착용 지양 및 퍼 결 관리 · <a href='https://rockfish-weatherwear.co.kr/product/curly-fur-boots-middle-beige/4406/category/230/display/1/' target='_blank' rel='noopener'>공식 상품 페이지</a></td><td class='num'>2026-12-14</td></tr>" +
          "<tr><td>#4025 벨라 퀼티드</td><td>슬림핏 발볼 한 사이즈 업 권장 · <a href='https://rockfish-weatherwear.co.kr/product/bella-quilted-maryjanes-combi-pink/4025/' target='_blank' rel='noopener'>공식 상품 페이지</a></td><td class='num'>2026-12-14</td></tr>" +
          "<tr><td>성수·한남 플래그십</td><td>연무장길 40 / 이태원로54길 58-26 · <a href='https://rockfish-weatherwear.co.kr/stockist/list1.html' target='_blank' rel='noopener'>공식 매장 안내</a></td><td class='num'>2026-12-14</td></tr>" +
          "</tbody></table>";
      } else if (tab === "Escalation") {
        m.innerHTML = "<div style='font-size:13px;padding:12px;background:var(--paper);border:1px solid var(--line);'><strong>상담 이관 원칙:</strong> 환불·불량 판정·실시간 재고 확정 약속·공식 근거 미확인 질문은 AI 자동 답변을 즉시 중단하고 원문+번역 로그와 함께 전담 상담원 큐(<code>#ESC-104</code>)로 이관합니다.</div>";
      } else if (tab === "OnsiteCRM") {
        m.innerHTML =
          "<div style='padding:12px;background:var(--paper);border:1px solid var(--line);font-size:13px;margin-bottom:12px;'>" +
            "<strong>온사이트 CRM 발화 조건 (§10.4):</strong><br>" +
            "<code>PDP 체류 ≥ 45초 AND 사이즈 미선택 AND 세션 내 미노출 AND 닫기 이력 없음 → 비차폐 인라인 사이즈 가이드 노출</code><br>" +
            "<span style='font-size:12px;color:var(--muted);'>화면 차폐 팝업, 쿠폰 남발, 허위 재고 희소성 문구는 엄격히 금지합니다.</span>" +
          "</div>" +
          "<button type='button' class='btn btn--sm' id='btn-preview-45s-crm'>벨라 퀼티드 PDP에서 인라인 안내 미리보기</button>";
        document.getElementById("btn-preview-45s-crm").addEventListener("click", function () {
          appState.onsiteCrmDismissed = false;
          delete appState.selectedSizeBySku["Q"];
          appState.pendingCrmPreviewSku = "Q";
          navigateSync("#/store/pdp/Q?crm_preview=1");
        });
      } else {
        m.innerHTML =
          "<div style='font-size:13px;padding:12px;background:var(--paper);border:1px solid var(--line);'>" +
            "<strong>성과 측정 스키마 (SIMULATION · 미도입 대기):</strong> 1차 해결률 · 동일 고객 재문의율 · 상담원 이관율 · 건당 응대 비용.<br>" +
            "<span style='color:var(--muted);font-size:12px;'>락피쉬 실서비스 도입 전이므로 근거 없는 예상 해결률(%)을 게시하지 않습니다.</span>" +
          "</div>";
      }
    }

    document.querySelectorAll("[data-crm-tab]").forEach(function (b) {
      b.addEventListener("click", function () {
        var t = b.getAttribute("data-crm-tab");
        appState.crmAdminTab = t;
        document.querySelectorAll("[data-crm-tab]").forEach(function (x) {
          x.classList.toggle("btn--ghost", x !== b);
        });
        renderCrmAdmin(t);
      });
    });

    renderCareConversation();
    renderCrmAdmin("Inbox");
  }

  function parseStrictInputInt(inputEl, minVal, maxVal) {
    if (!inputEl) return { ok: false, reason: "입력 요소를 찾을 수 없습니다." };
    if (inputEl.validity && inputEl.validity.badInput) {
      return { ok: false, reason: "유효한 정수가 아닌 형식 입력이 감지되어 계산을 보류했습니다." };
    }
    var raw = String(inputEl.value === undefined || inputEl.value === null ? "" : inputEl.value).trim();
    if (!raw) {
      return { ok: false, reason: "입력란이 비어 있습니다 (" + minVal + "~" + maxVal + " 정수를 입력해 주세요)." };
    }
    if (!/^[+-]?\d+$/.test(raw)) {
      return { ok: false, reason: "소수점 또는 비정수 입력(\"" + raw + "\")은 임의 반올림하지 않고 보류합니다.", raw: raw, kind: "NON_INT" };
    }
    var n = Number(raw);
    if (!Number.isSafeInteger(n) || n < minVal || n > maxVal) {
      return { ok: false, reason: "입력값(" + raw + ")이 허용 범위(" + minVal + "~" + maxVal + ")를 벗어나 임의 보정 없이 계산을 보류했습니다.", val: n, raw: raw, kind: "RANGE" };
    }
    return { ok: true, val: n, raw: raw };
  }

  function renderStoreSimAndFloor() {
    var cmpTbl = document.getElementById("store-sim-compare-table");
    if (!cmpTbl) return;

    if (!ENGINES.getState().ready) {
      var errSim = ENGINES.getState().error;
      var simWaitCell = errSim ? "<span class='val-neg'>보류</span>" : "<span style='color:var(--muted);'>대기…</span>";
      cmpTbl.innerHTML =
        "<thead><tr><th>검증 지표 (균등 도착 · SIMULATION)</th><th class='num'>직원 2명</th><th class='num'>직원 3명 (+월 45만)</th></tr></thead>" +
        "<tbody>" +
          ["시간당 방문객", "접수 가능 인원", "대기시간 초과 이탈 (>300초)", "대기공간 초과 이탈 (>6명)", "대기시간 중앙값 / P95", "1시간(3,600초) 내 응대 완료", "마지막 응대 종료 시각", "마지막 고객 퇴장 완료 시각"].map(function (lb) {
            return "<tr><td>" + lb + "</td><td class='num'>" + simWaitCell + "</td><td class='num'>" + simWaitCell + "</td></tr>";
          }).join("") +
        "</tbody>";
      renderHotelEtaBox();
      drawFloorCanvas();
      return;
    }

    var visCheck = parseStrictInputInt(document.getElementById("sim-visitors-input"), 10, 120);
    var srvCheck = parseStrictInputInt(document.getElementById("sim-service-input"), 60, 600);
    if (!visCheck.ok || !srvCheck.ok) {
      var reasons = [];
      if (!visCheck.ok) reasons.push("시간당 방문객: " + visCheck.reason);
      if (!srvCheck.ok) reasons.push("평균 응대 시간: " + srvCheck.reason);
      cmpTbl.innerHTML =
        "<thead><tr><th>검증 지표 (균등 도착 · SIMULATION)</th><th class='num'>직원 2명</th><th class='num'>직원 3명 (+월 45만)</th></tr></thead>" +
        "<tbody><tr><td colspan='3' class='val-neg'><strong>[운영 입력 보류 — 묵시적 보정 금지]</strong><br>" + reasons.join("<br>") +
        "<br><span style='font-size:11px;color:var(--muted);'>방문객 10~120명 정수, 응대 60~600초 정수를 입력하거나 ‘초기화’(45명·180초)를 눌러 주세요.</span></td></tr></tbody>";
      renderHotelEtaBox();
      drawFloorCanvas();
      return;
    }

    var vis = visCheck.val;
    var srv = srvCheck.val;

    var s2 = ENGINES.runDiscreteStoreSim({ visitors_per_hour: vis, staff_count: 2, service_seconds: srv, patience_seconds: 300, max_queue: 6, walk_seconds: 12 }, true);
    var s3 = ENGINES.runDiscreteStoreSim({ visitors_per_hour: vis, staff_count: 3, service_seconds: srv, patience_seconds: 300, max_queue: 6, walk_seconds: 12 }, true);
    var activeSim = ENGINES.runDiscreteStoreSim({ visitors_per_hour: vis, staff_count: appState.storeSimStaff, service_seconds: srv, patience_seconds: 300, max_queue: 6, walk_seconds: 12 }, false);

    appState.storeSimMaxClock = Math.max(3600, s2.lastExitSec, s3.lastExitSec);
    var slider = document.getElementById("sim-clock-slider");
    if (slider) {
      slider.max = String(appState.storeSimMaxClock);
      if (appState.storeSimClock > appState.storeSimMaxClock) {
        appState.storeSimClock = appState.storeSimMaxClock;
        slider.value = String(appState.storeSimClock);
      }
    }

    cmpTbl.innerHTML =
      "<thead><tr><th>검증 지표 (균등 도착 · SIMULATION)</th><th class='num'>직원 2명</th><th class='num'>직원 3명 (+월 45만)</th></tr></thead>" +
      "<tbody>" +
        "<tr><td>시간당 방문객</td><td class='num'>" + s2.totalVisitors + "명</td><td class='num'>" + s3.totalVisitors + "명</td></tr>" +
        "<tr><td>접수 가능 인원</td><td class='num'>" + s2.admitted + "명</td><td class='num val-pos'>" + s3.admitted + "명</td></tr>" +
        "<tr><td>대기시간 초과 이탈 (>300초)</td><td class='num " + (s2.rejectedWait > 0 ? "val-neg" : "") + "'>" + s2.rejectedWait + "명</td><td class='num val-pos'>" + s3.rejectedWait + "명</td></tr>" +
        "<tr><td>대기공간 초과 이탈 (>6명)</td><td class='num " + (s2.rejectedCapacity > 0 ? "val-neg" : "") + "'>" + s2.rejectedCapacity + "명</td><td class='num'>" + s3.rejectedCapacity + "명</td></tr>" +
        "<tr><td>대기시간 중앙값 / P95</td><td class='num'>" + s2.medianWaitSec + "초 / " + s2.p95WaitSec + "초</td><td class='num'>" + s3.medianWaitSec + "초 / " + s3.p95WaitSec + "초</td></tr>" +
        "<tr><td>1시간(3,600초) 내 응대 완료</td><td class='num'>" + s2.completedWithin1h + "명</td><td class='num val-pos'>" + s3.completedWithin1h + "명</td></tr>" +
        "<tr><td>마지막 응대 종료 시각</td><td class='num'>" + groupDigits(String(s2.lastFinishSec)) + "초</td><td class='num'>" + groupDigits(String(s3.lastFinishSec)) + "초</td></tr>" +
        "<tr><td>마지막 고객 퇴장 완료 시각</td><td class='num'>" + groupDigits(String(s2.lastExitSec)) + "초</td><td class='num'>" + groupDigits(String(s3.lastExitSec)) + "초</td></tr>" +
      "</tbody>";

    renderHotelEtaBox();
    drawFloorCanvas();
  }

  function renderHotelEtaBox() {
    var out = document.getElementById("hotel-eta-readout");
    if (!out) return;
    var distEl = document.getElementById("hotel-dist-m");
    if (distEl && distEl.validity && distEl.validity.badInput) {
      out.innerHTML = "<span class='val-neg'>[입력 형식 오류 · 보류] 유효한 미터(m) 정수가 아니어서 예상 인계 시각을 표시하지 않습니다.</span>";
      return;
    }
    var rawDist = String(distEl ? distEl.value : "").trim();
    if (!rawDist) {
      out.innerHTML = "<span class='val-neg'>[입력 보류] 배송 거리를 미터(m) 단위 정수로 입력해 주세요 (예: 7500, 최대 12000).</span>";
      return;
    }
    if (!/^[+-]?\d+$/.test(rawDist)) {
      out.innerHTML = "<span class='val-neg'>[입력 형식 오류 · 반올림 금지] 소수점 또는 비정수 거리(\"" + rawDist + "m\")는 임의 반올림하지 않고 보류합니다. 1~12,000 사이의 정수(m)만 입력해 주세요.</span>";
      return;
    }
    var dist = Number(rawDist);
    var fin = Math.round(Number(document.getElementById("hotel-finish-min").value) || 50400);

    if (!Number.isSafeInteger(dist) || dist <= 0) {
      out.innerHTML = "<span class='val-neg'>[입력 오류 · 보류] 배송 거리는 1m 이상의 양의 정수여야 합니다.</span>";
      return;
    }
    if (dist > 12000) {
      out.innerHTML = "<span class='val-neg'>[권역 초과 거절] 입력 거리(" + groupDigits(String(dist)) + "m / " + (dist / 1000).toFixed(2) + "km)가 도심 당일배송 반경(12,000m = 12.0km)을 초과하여 인계 시각을 산출하지 않습니다.</span>";
      return;
    }
    if (fin > 54000) {
      out.innerHTML = "<span class='val-neg'>[마감 초과 거절] 15:00(54,000s) 이후 접수 건은 당일 호텔 인계가 불가합니다.</span>";
      return;
    }
    if (!ENGINES.getState().ready) {
      out.innerHTML = "<span class='val-neg'>[계산 보류] C++20 WASM 엔진이 초기화되지 않아 예상 도착 시각을 표시하지 않습니다.</span>";
      return;
    }

    try {
      var eta = ENGINES.computeHotelEta({
        service_finish_sec: fin,
        picking_sec: 900,
        courier_available_sec: fin,
        route_distance_m: dist,
        effective_speed_mps: 5,
        handover_sec: 600
      });
      out.innerHTML =
        "접수 " + secToHhMm(fin) + " + 피킹 15분 + 이동(" + (dist / 1000).toFixed(1) + "km @ 5m/s) + 인계 10분 → 단일 예상 시각: <strong>" +
        secToHhMm(eta) + " (" + groupDigits(String(eta)) + "초)</strong>";
    } catch (err) {
      out.innerHTML = "<span class='val-neg'>[계산 보류] " + (err && err.message ? err.message : err) + "</span>";
    }
  }

  function drawFloorCanvas() {
    var canvas = document.getElementById("store-floor-canvas");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var lay = DATA.seongsu2fLayout;
    var W = canvas.width;
    var H = canvas.height;
    var sx = W / lay.roomW;
    var sy = H / lay.roomH;

    var clk = appState.storeSimClock;
    var mm = Math.floor(clk / 60);
    var ss = Math.floor(clk % 60);
    var lbl = document.getElementById("sim-clock-label");
    if (lbl) {
      lbl.textContent = "시계: " + String(mm).padStart(2, "0") + ":" + String(ss).padStart(2, "0") +
        " (" + clk + "s / 최대 " + appState.storeSimMaxClock + "s · " + appState.storeSimStaff + "인 응대)";
    }

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#f6f3ed";
    ctx.fillRect(0, 0, W, H);

    // Subtle 1m metric grid
    ctx.strokeStyle = "#eae5dc";
    ctx.lineWidth = 1;
    for (var gx = 1; gx < lay.roomW; gx++) {
      ctx.beginPath(); ctx.moveTo(gx * sx, 0); ctx.lineTo(gx * sx, H); ctx.stroke();
    }
    for (var gy = 1; gy < lay.roomH; gy++) {
      ctx.beginPath(); ctx.moveTo(0, gy * sy); ctx.lineTo(W, gy * sy); ctx.stroke();
    }

    // Outer 0.15m walls matching GLB & UE 5.9
    var wtPx = lay.wallT * sx;
    ctx.strokeStyle = "#222322";
    ctx.lineWidth = wtPx;
    ctx.strokeRect(wtPx / 2, wtPx / 2, W - wtPx, H - wtPx);

    // Queue Zone [3.90, 3.25, 8.70, 4.15] & 0.80m slot markers
    var qz = lay.queueZone.bbox;
    ctx.fillStyle = "#efeae0";
    ctx.fillRect(qz[0] * sx, qz[1] * sy, (qz[2] - qz[0]) * sx, (qz[3] - qz[1]) * sy);
    ctx.strokeStyle = "#8c8478";
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);
    ctx.strokeRect(qz[0] * sx, qz[1] * sy, (qz[2] - qz[0]) * sx, (qz[3] - qz[1]) * sy);
    ctx.setLineDash([]);
    if (lay.queueZone.slotsX && lay.queueZone.slotY) {
      lay.queueZone.slotsX.forEach(function (qx, si) {
        ctx.beginPath();
        ctx.arc(qx * sx, lay.queueZone.slotY * sy, 3.5, 0, Math.PI * 2);
        ctx.strokeStyle = "#8c8478";
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    }
    ctx.fillStyle = "#595853";
    ctx.font = "10px Pretendard, sans-serif";
    ctx.fillText(lay.queueZone.label, qz[0] * sx + 4, qz[1] * sy - 4);

    // Draw all shared fixtures from DATA.seongsu2fLayout.fixtures
    lay.fixtures.forEach(function (fx) {
      var b = fx.bbox;
      var x = b[0] * sx;
      var y = b[1] * sy;
      var w = (b[2] - b[0]) * sx;
      var h = (b[3] - b[1]) * sy;
      var isBench = typeof fx.benchIdx === "number";
      var activeBench = isBench ? (fx.benchIdx < appState.storeSimStaff) : true;

      ctx.fillStyle = isBench ? (activeBench ? "#d0bea6" : "#e5e1d8") : (fx.color || "#dad5cb");
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = isBench && activeBench ? "#1b2535" : "#595853";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x, y, w, h);

      ctx.fillStyle = "#1b2535";
      ctx.font = "10px Pretendard, sans-serif";
      var labelTxt = isBench ? (fx.label + (activeBench ? "" : "(비활성)")) : fx.label;
      ctx.fillText(labelTxt, x + 3, y + Math.min(h - 4, 14));
    });

    // Entry & 4 disjoint exit corridor labels
    ctx.fillStyle = "#1b2535";
    ctx.font = "11px Pretendard, sans-serif";
    ctx.fillText("계단 입구 (0.8, 1.4m · 전석 12.00m) →", 0.35 * sx, 1.25 * sy);
    ctx.fillText("← 4개 비간섭 퇴장로 (1.00 m/s 상한 · 충돌 0건)", 0.35 * sx, 7.45 * sy);

    if (!ENGINES.getState().ready) return;

    var visChkCanvas = parseStrictInputInt(document.getElementById("sim-visitors-input"), 10, 120);
    var srvChkCanvas = parseStrictInputInt(document.getElementById("sim-service-input"), 60, 600);
    if (!visChkCanvas.ok || !srvChkCanvas.ok) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
      ctx.fillRect(W * 0.14, H * 0.40, W * 0.72, 54);
      ctx.strokeStyle = "#6e323b";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(W * 0.14, H * 0.40, W * 0.72, 54);
      ctx.fillStyle = "#6e323b";
      ctx.font = "600 12px Pretendard, sans-serif";
      ctx.fillText("[운영 입력 보류] 허용 범위(10~120명, 60~600초 정수) 입력 시 동선이 표시됩니다.", W * 0.17, H * 0.40 + 31);
      return;
    }

    var snaps = ENGINES.sampleSpatialSnapshots(clk);
    var rPx = lay.humanRadius * sx;
    snaps.forEach(function (ag) {
      if (ag.phase === 0 || ag.phase === 6 || ag.x_m < 0) return;
      var px = ag.x_m * sx;
      var py = ag.y_m * sy;

      // True-to-scale 0.28m physical radius clearance ring
      ctx.beginPath();
      ctx.arc(px, py, rPx, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(27, 37, 53, 0.12)";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(px, py, 8, 0, Math.PI * 2);
      if (ag.phase === 3) {
        ctx.fillStyle = "#1b2535";
      } else if (ag.phase === 2) {
        ctx.fillStyle = "#26384d";
      } else if (ag.phase === 5) {
        ctx.fillStyle = "#6e323b";
      } else {
        ctx.fillStyle = "#595853";
      }
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.font = "9px Pretendard, sans-serif";
      var idTxt = String(ag.id + 1);
      ctx.fillText(idTxt, px - (idTxt.length > 1 ? 5 : 3), py + 3);
    });
  }

  function renderBenchmarkTable() {
    var tbl = document.getElementById("benchmark-measured-table");
    var cap = document.getElementById("benchmark-env-caption");
    if (!tbl || !DATA.benchmarksMeasured) return;
    var bm = DATA.benchmarksMeasured;

    if (cap) {
      cap.textContent = "계측 장비: " + bm.cpu + " · " + bm.os + " · 동일 함수: " + bm.queueInputSpec + " (" + bm.measuredAt + ")";
    }

    tbl.innerHTML =
      "<thead><tr>" +
        "<th>측정 대상 (전체 알고리즘)</th>" +
        "<th>실행기 / 컴파일러 · 빌드 옵션</th>" +
        "<th>동일 입력 · 결과 체크섬</th>" +
        "<th class='num'>워밍업/반복</th>" +
        "<th class='num'>Native 중앙값 / P95</th>" +
        "<th class='num'>Node WASM 중앙값 / P95</th>" +
      "</tr></thead>" +
      "<tbody>" +
        bm.rows.map(function (r) {
          var natCol = r.wasmMedianMs !== undefined
            ? (r.medianMs.toFixed(4) + " / " + r.p95Ms.toFixed(4) + " ms")
            : "— (Rust WASM 전용)";
          var wasmCol = r.wasmMedianMs !== undefined
            ? (r.wasmMedianMs.toFixed(4) + " / " + r.wasmP95Ms.toFixed(4) + " ms")
            : (r.medianMs.toFixed(4) + " / " + r.p95Ms.toFixed(4) + " ms");
          return (
            "<tr>" +
              "<td><strong>" + r.label + "</strong></td>" +
              "<td style='font-size:12px;'>" + r.env + "<br><span style='color:var(--muted);'>" + r.compiler + "</span></td>" +
              "<td style='font-size:12px;'>" + r.inputId + "<br><code>" + r.checksum + "</code></td>" +
              "<td class='num'>" + r.warmups + "회 / " + r.reps + "회</td>" +
              "<td class='num'>" + natCol + "</td>" +
              "<td class='num'>" + wasmCol + "</td>" +
            "</tr>"
          );
        }).join("") +
      "</tbody>";
  }

  function syncStaffLinkNote() {
    var note = document.getElementById("pnl-staff-link-note");
    if (!note) return;
    if (appState.storeSimStaff === 3) {
      note.style.display = "block";
      note.innerHTML =
        "<strong>[매장 인력 연동 유지 중 · §10.5 &amp; R14]</strong> 성수점 3인 응대 설정(+월 450,000원 피크 파트타임 인건비 가정)이 시나리오 전환 후에도 월 추가 운영비(기본 650,000원)에 일관되게 반영되고 있습니다.";
    } else {
      note.style.display = "none";
      note.textContent = "";
    }
  }

  function renderPnlHoldState(reasonMsg) {
    var holdPanel = document.getElementById("pnl-error-hold");
    var reasonEl = document.getElementById("pnl-error-reason");
    var liveTbl = document.getElementById("pnl-live-result-table");
    var banner = document.getElementById("pnl-honesty-banner");
    if (holdPanel && reasonEl) {
      holdPanel.style.display = "block";
      reasonEl.textContent = reasonMsg;
    }
    if (liveTbl) {
      liveTbl.innerHTML =
        "<thead><tr><th>통합 손익 항목 (Rust i128 WASM)</th><th class='num'>연간 금액 (KRW)</th></tr></thead>" +
        "<tbody><tr><td colspan='2' class='val-neg'>계산 보류 — 위 사유로 인해 직전 손익 결과를 즉시 무효화하고 숨겼습니다. 유효한 정수를 입력하거나 기본값을 복원해 주세요.</td></tr></tbody>";
    }
    if (banner) {
      banner.style.borderColor = "var(--accent)";
      banner.style.background = "#fdf6f6";
      banner.textContent = "입력 범위·정수 규칙 위반 또는 WASM 미준비로 인해 손익 산출이 일시 보류되었습니다.";
    }
    setWasmBadge("CALCULATION HOLD (검증 보류)", true);
  }

  function renderPnlAll() {
    var liveTbl = document.getElementById("pnl-live-result-table");
    var all6Tbl = document.getElementById("pnl-all6-table");
    if (!liveTbl || !all6Tbl) return;

    syncStaffLinkNote();

    if (!ENGINES.getState().ready) {
      var errPnl = ENGINES.getState().error;
      if (errPnl) {
        renderPnlHoldState(errPnl);
        all6Tbl.innerHTML =
          "<thead><tr><th>시나리오</th><th class='num'>첫해 증분손익</th></tr></thead>" +
          "<tbody><tr><td colspan='2' class='val-neg'>WASM 엔진 미준비로 6개 기준 시나리오 표를 보류했습니다.</td></tr></tbody>";
        return;
      }
      liveTbl.innerHTML =
        "<thead><tr><th>통합 손익 항목 (Rust i128 WASM 단일 반환 문자열)</th><th class='num'>연간 금액 (KRW)</th></tr></thead>" +
        "<tbody>" +
          ["온라인 증분 공헌이익 (CVR·반품 동시 반영, 중복 합산 없음)", "매장 결품 회수 증분 공헌이익 (타점 ATP·배송용량 상한 반영)", "SaaS 반복 절감 반영액 (기본 모델 0원)", "증분 공헌이익 합계", "연간 추가 운영비 (Rust 반환 annualRunCost)", "반복 운영 증분손익 (Recurring Result)", "파일럿 초기 구축비 (Rust 반환 upfrontTotal)", "첫해 증분손익 (First-Year Result)", "단순 투자 회수기간 / 반품차감 증분매출"].map(function (lb) {
            return "<tr><td>" + lb + "</td><td class='num' style='color:var(--muted);'>WASM 초기화 중…</td></tr>";
          }).join("") +
        "</tbody>";
      all6Tbl.innerHTML =
        "<thead><tr><th>시나리오</th><th class='num'>CVR</th><th class='num'>반품률</th><th class='num'>회수율</th><th class='num'>첫해 증분손익</th></tr></thead>" +
        "<tbody>" +
          DATA.pnlPresets.map(function (pr) {
            return "<tr><td>" + pr.label + "</td><td class='num'>" + (pr.delta_cvr_bps > 0 ? "+" : "") + pr.delta_cvr_bps + "bp</td><td class='num'>" + pr.delta_return_bps + "bp</td><td class='num'>" + (pr.recovery_bps / 100).toFixed(0) + "%</td><td class='num' style='color:var(--muted);'>초기화 중…</td></tr>";
          }).join("") +
        "</tbody>";
      return;
    }

    var rawParams = Object.assign({}, DATA.pnlDefaultParams, {
      sessions: document.getElementById("pnl-sessions").value,
      delta_cvr_bps: document.getElementById("pnl-delta-cvr").value,
      delta_return_bps: document.getElementById("pnl-delta-ret").value,
      recovery_bps: document.getElementById("pnl-recovery-bp").value,
      monthly_run_cost: document.getElementById("pnl-run-cost").value,
      initial_build_cost: document.getElementById("pnl-build-cost").value,
      saas_enabled: document.getElementById("pnl-saas-toggle").checked
    });

    var res;
    try {
      res = ENGINES.computePilotPnl(rawParams, false);
    } catch (err) {
      renderPnlHoldState(String(err && err.message ? err.message : err));
      return;
    }

    var holdPanel = document.getElementById("pnl-error-hold");
    if (holdPanel) holdPanel.style.display = "none";
    setWasmBadge("RUST + C++20 WASM READY", false);

    var y1Big = BigInt(res.firstYearResult);
    var recBig = BigInt(res.annualRecurringResult);
    var banner = document.getElementById("pnl-honesty-banner");

    if (y1Big < 0n) {
      banner.style.borderColor = "var(--accent)";
      banner.style.background = "#f9f3f2";
      banner.textContent = "현재 가정에서는 첫해 구축비 회수가 어렵습니다 (" + fmtSignedKrwBig(res.firstYearResult) + "). 전환율 개선폭, 결품 회수 실적, 실제 솔루션 계약 비용을 확인한 후 확대 여부를 판단합니다.";
    } else if (y1Big === 0n) {
      banner.style.borderColor = "var(--navy)";
      banner.style.background = "var(--porcelain)";
      banner.textContent = "현재 입력 시나리오에서는 첫해 증분손익이 정확히 0원(손익분기 일치)입니다. 표본 검정력과 확정 반품률을 확인한 뒤 확대 여부를 판단합니다.";
    } else {
      banner.style.borderColor = "var(--navy)";
      banner.style.background = "var(--porcelain)";
      banner.textContent = "현재 입력 시나리오에서는 첫해 구축비 차감 후 양(+)의 증분손익(" + fmtSignedKrwBig(res.firstYearResult) + ")이 산출됩니다. 단, 실제 도입 확대 전 표본 검정력과 14일 확정 반품률을 먼저 확인해야 합니다.";
    }

    liveTbl.innerHTML =
      "<thead><tr><th>통합 손익 항목 (Rust i128 WASM 단일 반환 문자열)</th><th class='num'>연간 금액 (KRW)</th></tr></thead>" +
      "<tbody>" +
        "<tr><td>온라인 증분 공헌이익 (CVR·반품 동시 반영, 중복 합산 없음)</td><td class='num " + (isNegBig(res.onlineAnnualCm) ? "val-neg" : "val-pos") + "'>" + fmtSignedKrwBig(res.onlineAnnualCm) + "</td></tr>" +
        "<tr><td>매장 결품 회수 증분 공헌이익 (타점 ATP·배송용량 상한 반영)</td><td class='num " + (isNegBig(res.storeAnnualCm) ? "val-neg" : "") + "'>" + fmtSignedKrwBig(res.storeAnnualCm) + "</td></tr>" +
        "<tr><td>SaaS 반복 절감 반영액 (기본 모델 0원)</td><td class='num'>" + fmtSignedKrwBig(res.saasRecurring) + "</td></tr>" +
        "<tr><td>증분 공헌이익 합계</td><td class='num " + (isNegBig(res.annualCmTotal) ? "val-neg" : "val-pos") + "'>" + fmtSignedKrwBig(res.annualCmTotal) + "</td></tr>" +
        "<tr><td>연간 추가 운영비 (Rust 반환 <code>annualRunCost</code>)</td><td class='num " + (isNegBig(res.annualRunCost) ? "val-neg" : "") + "'>" + fmtSignedKrwBig(res.annualRunCost) + "</td></tr>" +
        "<tr style='background:var(--paper);font-weight:600;'><td>반복 운영 증분손익 (Recurring Result)</td><td class='num " + (recBig < 0n ? "val-neg" : (recBig > 0n ? "val-pos" : "")) + "'>" + fmtSignedKrwBig(res.annualRecurringResult) + "</td></tr>" +
        "<tr><td>파일럿 초기 구축비" + (rawParams.saas_enabled ? " + 전환비" : "") + " (Rust 반환 <code>upfrontTotal</code>)</td><td class='num " + (isNegBig(res.upfrontTotal) ? "val-neg" : "") + "'>" + fmtSignedKrwBig(res.upfrontTotal) + "</td></tr>" +
        "<tr style='background:var(--porcelain);font-weight:600;'><td>첫해 증분손익 (First-Year Result)</td><td class='num " + (y1Big < 0n ? "val-neg" : (y1Big > 0n ? "val-pos" : "")) + "'>" + fmtSignedKrwBig(res.firstYearResult) + "</td></tr>" +
        "<tr><td>단순 투자 회수기간 / 반품차감 증분매출</td><td class='num'>" +
          (res.paybackMonths === null
            ? ("회수 불가 (null" + (res.paybackNullReasonKo ? " · " + res.paybackNullReasonKo : "") + ")")
            : ("약 " + String(res.paybackMonths) + "개월")) +
          " / " + fmtSignedKrwBig(res.incNetRevenue) + "</td></tr>" +
      "</tbody>";

    var linkedRunCost = DATA.pnlDefaultParams.monthly_run_cost + appState.extraStaffMonthlyCost;
    var rows6 = DATA.pnlPresets.map(function (pr) {
      var p = Object.assign({}, DATA.pnlDefaultParams, {
        monthly_run_cost: linkedRunCost,
        delta_cvr_bps: pr.delta_cvr_bps,
        delta_return_bps: pr.delta_return_bps,
        recovery_bps: pr.recovery_bps,
        saas_enabled: pr.saas_enabled
      });
      var r = ENGINES.computePilotPnl(p, true);
      var vb = BigInt(r.firstYearResult);
      return (
        "<tr>" +
          "<td>" + pr.label + (appState.storeSimStaff === 3 ? " <span style='font-size:11px;color:var(--muted);'>(3인·월65만)</span>" : "") + "</td>" +
          "<td class='num'>" + (pr.delta_cvr_bps > 0 ? "+" : "") + pr.delta_cvr_bps + "bp</td>" +
          "<td class='num'>" + (pr.delta_return_bps > 0 ? "+" : "") + pr.delta_return_bps + "bp</td>" +
          "<td class='num'>" + (pr.recovery_bps / 100).toFixed(0) + "%</td>" +
          "<td class='num " + (vb < 0n ? "val-neg" : (vb > 0n ? "val-pos" : "")) + "'>" + fmtSignedKrwBig(r.firstYearResult) + "</td>" +
        "</tr>"
      );
    }).join("");

    all6Tbl.innerHTML =
      "<thead><tr><th>시나리오</th><th class='num'>CVR</th><th class='num'>반품률</th><th class='num'>회수율</th><th class='num'>첫해 증분손익</th></tr></thead>" +
      "<tbody>" + rows6 + "</tbody>";
  }

  function renderErpLedger() {
    var tbl = document.getElementById("erp-ledger-table");
    var sumBox = document.getElementById("erp-balance-summary");
    if (!tbl || !sumBox) return;

    if (!ENGINES.getState().ready) {
      var errErp = ENGINES.getState().error;
      var safeWaitEntries = (DATA && Array.isArray(DATA.erpSampleEntries)) ? DATA.erpSampleEntries : [];
      tbl.innerHTML =
        "<thead><tr><th>전표번호 · 법인</th><th>원문 계정 / 병기 번역</th><th class='num'>현지통화 (차/대)</th><th class='num'>적용 환율 · 출처</th><th class='num'>원화 차변</th><th class='num'>원화 대변</th><th>검증 상태</th></tr></thead>" +
        "<tbody>" +
          safeWaitEntries.map(function (e, idx) {
            if (!e || typeof e !== "object") {
              return "<tr><td colspan='7' class='val-neg'>[전표 손상 보류] #" + idx + " 행 데이터가 유효하지 않습니다.</td></tr>";
            }
            return "<tr><td><code>" + String(e.transactionId || "") + "</code> · " + String(e.entityId || "") + "</td><td>" + String(e.accountKo || e.accountDebit || "") + "</td><td colspan='5' class='" + (errErp ? "val-neg" : "") + "' style='color:var(--muted);'>" + (errErp ? "Rust WASM 오류로 환산 보류" : "Rust WASM 초기화 대기 중…") + "</td></tr>";
          }).join("") +
        "</tbody>";
      sumBox.innerHTML = errErp ? "<span class='val-neg'>[계산 보류] WASM 엔진 미준비</span>" : "<span style='color:var(--muted);'>WASM 엔진 초기화 대기 중…</span>";
      return;
    }

    var elimIc = document.getElementById("erp-elim-ic").checked;
    var missingIcPairEl = document.getElementById("erp-missing-ic-pair");
    var missingIcPairTest = missingIcPairEl ? missingIcPairEl.checked : false;
    var missingFxTest = document.getElementById("erp-missing-fx").checked;
    var imbalanceTest = document.getElementById("erp-imbalance-test").checked;

    var ERP_CURRENCY_SPECS = {
      KRW: { decimals: 0, per100: false, unitKo: "원", allowedSubUnits: ["KRW", "원"] },
      JPY: { decimals: 0, per100: true, unitKo: "엔", allowedSubUnits: ["JPY", "엔"] },
      CNY: { decimals: 2, per100: false, unitKo: "위안", allowedSubUnits: ["CNY", "위안"] },
      IDR: { decimals: 0, per100: true, unitKo: "루피아", allowedSubUnits: ["IDR", "루피아"] }
    };
    var ERP_I64_MAX = BigInt("9223372036854775807");

    function isValidIsoCalendarDate(dateVal) {
      if (typeof dateVal !== "string") return false;
      var s = dateVal.trim();
      var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
      if (!m) return false;
      var yr = parseInt(m[1], 10);
      var mo = parseInt(m[2], 10);
      var dy = parseInt(m[3], 10);
      if (yr < 1970 || yr > 2100 || mo < 1 || mo > 12 || dy < 1 || dy > 31) return false;
      var dt = new Date(Date.UTC(yr, mo - 1, dy));
      return dt.getUTCFullYear() === yr && (dt.getUTCMonth() + 1) === mo && dt.getUTCDate() === dy;
    }

    function parseCanonicalDecimalToken(rawTok) {
      if (typeof rawTok !== "string") return null;
      var tok = rawTok.trim();
      if (!tok) return null;
      var noCommas = tok;
      if (tok.indexOf(",") >= 0) {
        if (!/^[1-9]\d{0,2}(?:,\d{3})+(?:\.\d+)?$/.test(tok)) return null;
        noCommas = tok.replace(/,/g, "");
      }
      var m = /^(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(noCommas);
      if (!m) return null;
      var intDigits = m[1];
      var fracDigits = m[2] || "";
      var expVal = m[3] ? parseInt(m[3], 10) : 0;
      if (!Number.isSafeInteger(expVal) || expVal < -30 || expVal > 30) return null;
      var allDigits = intDigits + fracDigits;
      var rawNegExp = fracDigits.length - expVal;
      var wholePart = "";
      var fracPart = "";
      if (rawNegExp <= 0) {
        if (-rawNegExp > 24) return null;
        wholePart = (allDigits + "0".repeat(-rawNegExp)).replace(/^0+(?=\d)/, "");
        fracPart = "";
      } else {
        var padNeeded = rawNegExp - allDigits.length;
        var padded = padNeeded >= 0 ? ("0".repeat(padNeeded + 1) + allDigits) : allDigits;
        var cutIdx = padded.length - rawNegExp;
        wholePart = padded.slice(0, cutIdx).replace(/^0+(?=\d)/, "");
        fracPart = padded.slice(cutIdx).replace(/0+$/, "");
      }
      if (!wholePart) wholePart = "0";
      var canonicalStr = wholePart + (fracPart ? ("." + fracPart) : "");
      var decPlaces = fracPart.length;
      var unscaledDigits = (wholePart + fracPart).replace(/^0+(?=\d)/, "") || "0";
      var numBi = BigInt(unscaledDigits);
      return {
        canonicalStr: canonicalStr,
        wholePart: wholePart,
        fracPart: fracPart,
        decPlaces: decPlaces,
        numBi: numBi
      };
    }

    function divideParsedDecimalBy100(parsed) {
      var digits = parsed.wholePart + parsed.fracPart;
      var newNegExp = parsed.fracPart.length + 2;
      var padNeeded = newNegExp - digits.length;
      var padded = padNeeded >= 0 ? ("0".repeat(padNeeded + 1) + digits) : digits;
      var cutIdx = padded.length - newNegExp;
      var w = padded.slice(0, cutIdx).replace(/^0+(?=\d)/, "") || "0";
      var f = padded.slice(cutIdx).replace(/0+$/, "");
      return w + (f ? ("." + f) : "");
    }

    function formatDisplayDecimalMin2(parsed) {
      if (parsed.decPlaces === 0) return parsed.wholePart + ".00";
      if (parsed.decPlaces === 1) return parsed.wholePart + "." + parsed.fracPart + "0";
      return parsed.canonicalStr;
    }

    function parseStrictErpMinor(val) {
      if (typeof val !== "string") return null;
      var s = val.trim();
      if (!s || !/^[1-9]\d*$/.test(s)) return null;
      var bi = BigInt(s);
      if (bi <= 0n || bi > ERP_I64_MAX) return null;
      return bi;
    }

    if (!DATA || !Array.isArray(DATA.erpSampleEntries) || DATA.erpSampleEntries.length === 0) {
      tbl.innerHTML = "<tbody><tr><td class='val-neg'>[원전표 목록 누락 보류] 회계 전표 목록이 비어 있거나 유효하지 않습니다.</td></tr></tbody>";
      sumBox.innerHTML = "<span class='val-neg'>[연결 마감 차단] 원전표 데이터 누락</span>";
      return;
    }

    var rawEntries = [];
    var hasNullEntry = false;
    for (var ei = 0; ei < DATA.erpSampleEntries.length; ei++) {
      if (!(ei in DATA.erpSampleEntries) || !DATA.erpSampleEntries[ei] || typeof DATA.erpSampleEntries[ei] !== "object") {
        hasNullEntry = true;
      } else {
        rawEntries.push(DATA.erpSampleEntries[ei]);
      }
    }

    var baseEntries = rawEntries.filter(function (e) {
      if (missingIcPairTest && String(e.transactionId || "").trim() === "JE-202612-005") return false;
      return true;
    });

    var list = baseEntries.filter(function (e) {
      return appState.erpEntityFilter === "ALL" || String(e.entityId || "").trim() === appState.erpEntityFilter;
    });

    // Pre-validate source currency, minorDecimals, i64 positive minor amounts & source debit===credit BEFORE KRW conversion!
    var converted = list.map(function (e) {
      var cleanTxId = String(e.transactionId === undefined || e.transactionId === null ? "" : e.transactionId).trim();
      var cleanEntId = String(e.entityId === undefined || e.entityId === null ? "" : e.entityId).trim();
      var rawCcy = (typeof e.localCurrency === "string") ? e.localCurrency.trim() : "";
      var cleanCcy = rawCcy || "통화누락";
      var cleanPairId = (typeof e.icPairId === "string") ? e.icPairId.trim() : "";
      var cleanRole = (typeof e.icRole === "string") ? e.icRole.trim() : "";
      var cleanCpId = (typeof e.counterpartyEntityId === "string") ? e.counterpartyEntityId.trim() : "";

      var ccySpec = rawCcy ? ERP_CURRENCY_SPECS[rawCcy] : null;
      var sourceErr = null;
      var debitMinorBi = parseStrictErpMinor(e.debitMinor);
      var creditMinorBi = parseStrictErpMinor(e.creditMinor);

      var validPer100 = ccySpec
        ? (ccySpec.per100 ? (e.isPer100Unit === true) : (e.isPer100Unit === false || e.isPer100Unit === undefined))
        : false;

      if (!ccySpec) {
        sourceErr = "허용되지 않는 통화코드 또는 통화 누락(" + cleanCcy + ")";
      } else if (typeof e.minorDecimals !== "number" || !Number.isSafeInteger(e.minorDecimals) || e.minorDecimals !== ccySpec.decimals) {
        sourceErr = cleanCcy + " 최소단위 소수 자릿수(minorDecimals) 누락·불일치(기대 " + ccySpec.decimals + ", 입력 " + String(e.minorDecimals) + ")";
      } else if (!validPer100) {
        sourceErr = cleanCcy + " 100단위 고시 기준(isPer100Unit) 불리언 불일치";
      } else if (typeof e.isIntercompany !== "boolean") {
        sourceErr = cleanCcy + " 내부거래 여부(isIntercompany) 불리언 형식 오류";
      } else if (debitMinorBi === null || creditMinorBi === null) {
        sourceErr = cleanCcy + " 원통화 차변·대변 금액 문자열 누락·0·비문자열·비정수 또는 i64 상한 초과";
      } else if (!isValidIsoCalendarDate(e.bookedAt)) {
        sourceErr = cleanCcy + " 전표 전기일(bookedAt) 누락 또는 달력 형식 오류";
      } else if (!isValidIsoCalendarDate(e.fxDate)) {
        sourceErr = cleanCcy + " 환율 적용일(fxDate) 누락 또는 달력 형식 오류";
      } else if (typeof e.fxSource !== "string" || !e.fxSource.trim()) {
        sourceErr = cleanCcy + " 환율 고시 출처(fxSource) 누락 또는 공백";
      } else if (typeof e.fxDisplayUnit !== "string" || !e.fxDisplayUnit.trim()) {
        sourceErr = cleanCcy + " 환율 고시 단위·원문(fxDisplayUnit) 누락 또는 공백";
      } else if (cleanCcy === "KRW" && (typeof e.fxRateInput !== "number" || !Number.isFinite(e.fxRateInput) || e.fxRateInput !== 1)) {
        sourceErr = "KRW 모통화 환율(1.0) 누락 또는 변조";
      }

      var sourceMinorDiff = (debitMinorBi !== null && creditMinorBi !== null) ? (debitMinorBi - creditMinorBi) : 0n;

      var rawRateVal = (missingFxTest && cleanCcy === "JPY") ? null : e.fxRateInput;
      var rateMissing = (rawRateVal === null || rawRateVal === undefined);
      var canonicalRateStr = null;
      var canonicalFxDisplay = (typeof e.fxDisplayUnit === "string" && e.fxDisplayUnit.trim())
        ? e.fxDisplayUnit.trim()
        : (cleanCcy + " 고시원문 누락");

      if (!sourceErr) {
        var dispMatch = /^([^()]+?)(?:\s*\(([^()]*)\))?$/.exec(e.fxDisplayUnit.trim());
        if (!dispMatch) {
          sourceErr = cleanCcy + " 환율 표기(fxDisplayUnit) 괄호·형식 오류";
        } else {
          var headClause = dispMatch[1].trim();
          var parenClause = dispMatch[2] !== undefined ? dispMatch[2].trim() : null;
          if (cleanCcy === "KRW") {
            if (!/^1\s+KRW(?:\s*=\s*1(?:\.0+)?\s+KRW)?$/.test(headClause) || parenClause !== null) {
              sourceErr = "KRW 모통화 기준 표기(1 KRW) 불일치";
            } else if (!rateMissing) {
              canonicalRateStr = "1";
              canonicalFxDisplay = "1 KRW";
            }
          } else {
            var hm = /^(\d+)\s+([A-Z]{3})\s*=\s*(\S+)\s+KRW$/.exec(headClause);
            if (!hm) {
              sourceErr = cleanCcy + " 고시 환율 표기 형식 오류(" + headClause + ")";
            } else {
              var dispUnitNum = Number(hm[1]);
              var dispCcyCode = hm[2];
              var quoteTok = hm[3];
              var expectedUnit = ccySpec.per100 ? 100 : 1;
              if (dispUnitNum !== expectedUnit) {
                sourceErr = cleanCcy + " 고시 단위 충돌(기대 " + expectedUnit + " " + cleanCcy + ", 입력 " + dispUnitNum + " " + dispCcyCode + ")";
              } else if (dispCcyCode !== cleanCcy) {
                sourceErr = cleanCcy + " 전표 통화와 고시 통화(" + dispCcyCode + ") 불일치";
              } else {
                var quoteParsed = parseCanonicalDecimalToken(quoteTok);
                if (!quoteParsed) {
                  sourceErr = cleanCcy + " 지원하지 않는 환율 숫자 표기(" + quoteTok + ")";
                } else {
                  var perOneCanonical = ccySpec.per100
                    ? divideParsedDecimalBy100(quoteParsed)
                    : quoteParsed.canonicalStr;
                  if (parenClause !== null) {
                    if (parenClause.indexOf("=") >= 0 || !parenClause) {
                      var pm = /^1\s*([^\s=0-9]+)\s*=\s*(\S+?)\s*(원|KRW)(?:\s*환산)?$/.exec(parenClause);
                      if (!pm) {
                        sourceErr = cleanCcy + " 1단위 환산 병기 형식 오류(" + parenClause + ")";
                      } else if (ccySpec.allowedSubUnits.indexOf(pm[1]) < 0) {
                        sourceErr = cleanCcy + " 1단위 병기 통화 충돌(전표 " + cleanCcy + ", 병기 1" + pm[1] + " — 기대: " + ccySpec.allowedSubUnits.join("/") + ")";
                      } else {
                        var subParsed = parseCanonicalDecimalToken(pm[2]);
                        if (!subParsed || subParsed.canonicalStr !== perOneCanonical) {
                          sourceErr = cleanCcy + " 1단위 환산 병기값 불일치(기대 " + perOneCanonical + ", 입력 " + pm[2] + ")";
                        }
                      }
                    } else if (!(cleanCcy === "CNY" && e.minorDecimals === 2 && parenClause === "分 단위 minor 저장")) {
                      sourceErr = cleanCcy + " 허용되지 않는 부가 고시 문구(" + parenClause + ")";
                    }
                  }
                  if (!sourceErr && !rateMissing) {
                    if (typeof rawRateVal !== "number" || !Number.isFinite(rawRateVal) || rawRateVal <= 0) {
                      sourceErr = cleanCcy + " 적용 환율(fxRateInput) 형식·부호 오류";
                    } else {
                      var rvParsed = parseCanonicalDecimalToken(String(rawRateVal));
                      var quoteAsNumber = Number(quoteParsed.canonicalStr);
                      if (!rvParsed) {
                        rateMissing = true;
                      } else if (quoteAsNumber !== rawRateVal) {
                        sourceErr = cleanCcy + " 고시 원문 환율(" + quoteParsed.canonicalStr + ")과 계산 입력(" + rvParsed.canonicalStr + ") 불일치";
                      } else if (quoteParsed.decPlaces > 8 || quoteParsed.numBi <= 0n || quoteParsed.numBi > ERP_I64_MAX || quoteParsed.canonicalStr !== rvParsed.canonicalStr) {
                        rateMissing = true;
                      } else {
                        canonicalRateStr = quoteParsed.canonicalStr;
                        var dispRateFmt = formatDisplayDecimalMin2(quoteParsed);
                        canonicalFxDisplay = ccySpec.per100
                          ? ("100 " + cleanCcy + " = " + dispRateFmt + " KRW (1" + ccySpec.unitKo + "=" + perOneCanonical + "원 환산)")
                          : ("1 " + cleanCcy + " = " + dispRateFmt + " KRW" + (cleanCcy === "CNY" && e.minorDecimals === 2 ? " (分 단위 minor 저장)" : ""));
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }

      var debitKrwStr = null;
      var creditKrwStr = null;
      if (!sourceErr && sourceMinorDiff === 0n && !rateMissing && canonicalRateStr !== null) {
        try {
          debitKrwStr = ENGINES.convertFxToKrw(debitMinorBi.toString(), e.minorDecimals, canonicalRateStr, ccySpec.per100);
          creditKrwStr = ENGINES.convertFxToKrw(creditMinorBi.toString(), e.minorDecimals, canonicalRateStr, ccySpec.per100);
        } catch (_) {
          debitKrwStr = null;
          creditKrwStr = null;
        }
      }
      if (imbalanceTest && cleanTxId === "JE-202612-001" && creditKrwStr !== null) {
        creditKrwStr = (BigInt(creditKrwStr) - 1n).toString();
      }
      return {
        entry: e,
        cleanTxId: cleanTxId,
        cleanEntId: cleanEntId,
        cleanCcy: cleanCcy,
        cleanPairId: cleanPairId,
        cleanRole: cleanRole,
        cleanCpId: cleanCpId,
        sourceErr: sourceErr,
        debitMinorBi: debitMinorBi,
        creditMinorBi: creditMinorBi,
        sourceMinorDiff: sourceMinorDiff,
        perMajorRate: rateMissing ? null : rawRateVal,
        canonicalFxDisplay: canonicalFxDisplay,
        safeBookedAt: isValidIsoCalendarDate(e.bookedAt) ? e.bookedAt.trim() : "전기일오류",
        safeFxDate: isValidIsoCalendarDate(e.fxDate) ? e.fxDate.trim() : "적용일오류",
        safeFxSource: (typeof e.fxSource === "string" && e.fxSource.trim()) ? e.fxSource.trim() : "출처누락",
        debitKrwStr: debitKrwStr,
        creditKrwStr: creditKrwStr
      };
    });

    var verifiedIcRowIndices = {};
    var icPairIncomplete = false;
    var icHoldReasons = [];
    var seenTxIds = {};
    var hasDuplicateTxId = hasNullEntry;
    converted.forEach(function (c, idx) {
      c.rowIndex = idx;
      var tid = c.cleanTxId;
      if (!tid || !c.cleanEntId || seenTxIds[tid]) {
        hasDuplicateTxId = true;
      } else {
        seenTxIds[tid] = true;
      }
    });
    if (hasDuplicateTxId) {
      icPairIncomplete = true;
      icHoldReasons.push("전표 고유번호(transactionId)·법인 식별자(entityId) 중복·공백 또는 손상 행 감지");
    }

    if (appState.erpEntityFilter === "ALL" && !hasDuplicateTxId) {
      var icGroups = {};
      converted.forEach(function (c) {
        if (c.entry.isIntercompany) {
          var pid = c.cleanPairId || "__MISSING_PAIR_ID__";
          if (!icGroups[pid]) icGroups[pid] = [];
          icGroups[pid].push(c);
        }
      });
      Object.keys(icGroups).forEach(function (pid) {
        var grp = icGroups[pid];
        if (pid === "__MISSING_PAIR_ID__") {
          icPairIncomplete = true;
          icHoldReasons.push("내부거래 쌍 식별자(icPairId) 공백 또는 누락 감지");
          return;
        }
        if (grp.length !== 2) {
          icPairIncomplete = true;
          icHoldReasons.push("내부거래 쌍(" + pid + ") 건수 불일치(" + grp.length + "건 — 정확히 1:1 2건이어야 함)");
          return;
        }
        var recvs = grp.filter(function (x) { return x.cleanRole === "RECEIVABLE_REVENUE"; });
        var pays = grp.filter(function (x) { return x.cleanRole === "PAYABLE_EXPENSE"; });
        if (recvs.length !== 1 || pays.length !== 1) {
          icPairIncomplete = true;
          icHoldReasons.push("내부채권·수익(1건) 및 내부채무·비용(1건) 역할 대응 불일치");
          return;
        }
        var recv = recvs[0];
        var pay = pays[0];
        if (!recv.cleanEntId || !pay.cleanEntId || recv.cleanEntId === pay.cleanEntId) {
          icPairIncomplete = true;
          icHoldReasons.push("동일 법인(" + (recv.cleanEntId || "공백") + ")이 내부거래 양쪽 역할을 동시에 수행할 수 없음");
          return;
        }
        if (!recv.cleanCpId || !pay.cleanCpId || recv.cleanCpId !== pay.cleanEntId || pay.cleanCpId !== recv.cleanEntId) {
          icPairIncomplete = true;
          icHoldReasons.push("명시적 상대 법인 코드(counterpartyEntityId) 누락 또는 역방향 불일치(" + recv.cleanEntId + "↔" + pay.cleanEntId + ")");
          return;
        }
        if (recv.sourceErr || pay.sourceErr || recv.sourceMinorDiff !== 0n || pay.sourceMinorDiff !== 0n) {
          icPairIncomplete = true;
          icHoldReasons.push("내부거래 원전표 통화·자릿수·원통화 차대 불일치 오류");
          return;
        }
        if (
          recv.debitKrwStr === null || recv.creditKrwStr === null ||
          pay.debitKrwStr === null || pay.creditKrwStr === null ||
          BigInt(recv.debitKrwStr) !== BigInt(recv.creditKrwStr) ||
          BigInt(pay.debitKrwStr) !== BigInt(pay.creditKrwStr) ||
          BigInt(recv.debitKrwStr) !== BigInt(pay.creditKrwStr) ||
          BigInt(recv.creditKrwStr) !== BigInt(pay.debitKrwStr)
        ) {
          icPairIncomplete = true;
          icHoldReasons.push("통화 환산 원화 금액 1원 단위 불일치 또는 환율 누락");
          return;
        }
        verifiedIcRowIndices[recv.rowIndex] = true;
        verifiedIcRowIndices[pay.rowIndex] = true;
      });
    }

    var sumDebit = 0n;
    var sumCredit = 0n;
    var grossUneliminatedDebit = 0n;
    var eliminatedDebitTotal = 0n;
    var holdConsolidation = hasNullEntry;
    var missingFxCurrencies = [];
    var sourceErrorNotes = [];
    var imbalancedRows = [];

    var anyLedgerInvalid = hasNullEntry || hasDuplicateTxId || converted.some(function (c) {
      if (c.sourceErr || c.sourceMinorDiff !== 0n) return true;
      if (c.debitKrwStr === null || c.creditKrwStr === null) return true;
      return BigInt(c.debitKrwStr) !== BigInt(c.creditKrwStr);
    });

    var htmlRows = converted.map(function (c) {
      var e = c.entry;
      var perMajorRate = c.perMajorRate;
      var debitKrwStr = c.debitKrwStr;
      var creditKrwStr = c.creditKrwStr;
      var canElimThisRow = !anyLedgerInvalid && !icPairIncomplete && !!verifiedIcRowIndices[c.rowIndex];
      var excluded = elimIc && appState.erpEntityFilter === "ALL" && canElimThisRow;

      var rowDiff = (debitKrwStr !== null && creditKrwStr !== null)
        ? (BigInt(debitKrwStr) - BigInt(creditKrwStr))
        : 0n;

      if (c.sourceErr) {
        holdConsolidation = true;
        sourceErrorNotes.push((c.cleanTxId || "(번호누락)") + ": " + c.sourceErr);
      } else if (c.sourceMinorDiff !== 0n) {
        imbalancedRows.push({
          txId: c.cleanTxId || "(번호누락)",
          entId: c.cleanEntId || "(법인누락)",
          diffStr: "원통화 차액 " + (c.sourceMinorDiff > 0n ? "+" : "−") + groupDigits((c.sourceMinorDiff < 0n ? -c.sourceMinorDiff : c.sourceMinorDiff).toString()) + " " + c.cleanCcy + " minor"
        });
      } else if (debitKrwStr === null || creditKrwStr === null) {
        holdConsolidation = true;
        if (missingFxCurrencies.indexOf(c.cleanCcy) < 0) {
          missingFxCurrencies.push(c.cleanCcy);
        }
      } else {
        if (rowDiff !== 0n) {
          imbalancedRows.push({
            txId: c.cleanTxId || "(번호누락)",
            entId: c.cleanEntId || "(법인누락)",
            diffStr: fmtSignedKrwBig(rowDiff.toString())
          });
        }
        grossUneliminatedDebit += BigInt(debitKrwStr);
        if (excluded) {
          eliminatedDebitTotal += BigInt(debitKrwStr);
        } else {
          sumDebit += BigInt(debitKrwStr);
          sumCredit += BigInt(creditKrwStr);
        }
      }

      function fmtMinorWithDec(bi, decs) {
        if (bi === null || typeof decs !== "number" || !Number.isSafeInteger(decs) || decs < 0 || decs > 6) return null;
        if (decs === 0) return groupDigits(bi.toString());
        var scale = 10n ** BigInt(decs);
        var whole = (bi / scale).toString();
        var frac = (bi % scale).toString().padStart(decs, "0");
        return groupDigits(whole) + "." + frac;
      }
      var debMajor = fmtMinorWithDec(c.debitMinorBi, e.minorDecimals);
      var credMajor = fmtMinorWithDec(c.creditMinorBi, e.minorDecimals);
      var majorDisp = (debMajor !== null && credMajor !== null)
        ? (c.sourceMinorDiff === 0n ? debMajor : (debMajor + " / " + credMajor))
        : "<span class='val-neg'>원천금액오류</span>";

      var icHoldBadge = (elimIc && appState.erpEntityFilter === "ALL" && e.isIntercompany && !canElimThisRow)
        ? "<br><span class='val-neg' style='font-size:10px;'>(상계 보류 — 1:1 쌍·법인·원전표 검증 미충족)</span>"
        : "";
      var rowBad = !!c.sourceErr || c.sourceMinorDiff !== 0n || rowDiff !== 0n;

      var debCellHtml = c.sourceErr
        ? ("<span class='val-neg'>" + c.sourceErr + "</span>")
        : (c.sourceMinorDiff !== 0n
            ? "<span class='val-neg'>원통화 차대 불일치 · 환산 차단</span>"
            : (debitKrwStr === null ? ("<span class='val-neg'>" + c.cleanCcy + " 환율·환산 보류</span>") : fmtPlainWonBig(debitKrwStr)));
      var credCellHtml = c.sourceErr
        ? "<span class='val-neg'>환산 차단</span>"
        : (c.sourceMinorDiff !== 0n
            ? "<span class='val-neg'>환산 차단</span>"
            : (creditKrwStr === null ? ("<span class='val-neg'>" + c.cleanCcy + " 환율·환산 보류</span>") : fmtPlainWonBig(creditKrwStr)));

      return (
        "<tr style='" + (excluded ? "opacity:0.58;" : "") + "'>" +
          "<td><strong>" + (c.cleanEntId || "(법인누락)") + "</strong><br><span class='num' style='font-size:11px;color:var(--muted);'>" + (c.cleanTxId || "(전표번호누락)") + " · " + c.safeBookedAt + "</span>" +
            (e.icCounterparty ? "<br><span style='font-size:10px;color:var(--accent);'>상계 상대: " + e.icCounterparty + "</span>" : "") + "</td>" +
          "<td class='num'>" + majorDisp + " " + c.cleanCcy +
            "<br><span style='font-size:11px;color:var(--muted);'>" + c.canonicalFxDisplay + " (" + (c.sourceErr || c.sourceMinorDiff !== 0n ? "원전표 오류" : (perMajorRate === null || debitKrwStr === null ? "환율·환산 보류" : c.safeFxDate)) + ")</span>" +
            "<br><span style='font-size:10px;color:var(--pewter);'>" + c.safeFxSource + "</span></td>" +
          "<td><div style='font-size:11px;color:var(--navy);'>차: " + String(e.accountDebit || "") + " / 대: " + String(e.accountCredit || "") + "</div>" +
            "<div>" + String(e.descriptionOriginal || "") + "</div>" +
            "<div style='font-size:11px;color:var(--muted);margin-top:2px;'>[번역 분리] " + String(e.descriptionTranslated || "") + "</div></td>" +
          "<td class='num'>" + debCellHtml +
            (excluded ? "<br><span style='font-size:10px;'>(차변 연결 상계 제거)</span>" : "") + icHoldBadge + "</td>" +
          "<td class='num " + (rowBad ? "val-neg" : "") + "'>" + credCellHtml +
            (excluded ? "<br><span style='font-size:10px;'>(대변 연결 상계 제거)</span>" : "") + icHoldBadge +
            (c.sourceMinorDiff !== 0n ? "<br><span style='font-size:10px;'>(원통화 차대 불일치!)</span>" : (rowDiff !== 0n ? "<br><span style='font-size:10px;'>(원화 차대 불일치 " + fmtSignedKrwBig(rowDiff.toString()) + "!)</span>" : "")) + "</td>" +
        "</tr>"
      );
    }).join("");

    tbl.innerHTML =
      "<thead><tr><th>법인·전표번호</th><th class='num'>현지통화 · 환율출처·적용일</th><th>계정과목 · 원문 / 번역 적요</th><th class='num'>독립 차변 (Debit KRW)</th><th class='num'>독립 대변 (Credit KRW)</th></tr></thead>" +
      "<tbody>" + htmlRows + "</tbody>";

    if (sourceErrorNotes.length > 0 || hasNullEntry) {
      sumBox.innerHTML =
        "<span class='val-neg'>[원전표 입력 검증 차단 — 환산·상계 보류] " +
        (hasNullEntry ? "손상·누락 전표 행 감지 / " : "") + sourceErrorNotes.join(" / ") +
        " — 원천 통화·소수 자릿수·최소단위 정수 요건 미충족으로 합계 확정을 차단했습니다 (§11.1).</span>";
      return;
    }

    if (holdConsolidation) {
      var ccyLabel = missingFxCurrencies.length > 0 ? missingFxCurrencies.join(", ") : "외화";
      sumBox.innerHTML = "<span class='val-neg'>[연결 합계 산출 보류] 전표 통화(<strong>" + ccyLabel + "</strong>)의 적용 환율 누락 또는 원화 환산 오류로 부정확한 부분 합산 대신 연결 합계를 안전하게 보류했습니다 (§11.1).</span>";
      return;
    }

    var totalDiff = sumDebit - sumCredit;
    if (imbalancedRows.length > 0) {
      var rowDesc = imbalancedRows.map(function (r) { return r.txId + "(" + r.diffStr + ")"; }).join(", ");
      sumBox.innerHTML =
        "<span class='val-neg'>[전표별 대차 불일치 적발 — 연결 마감 차단] 개별 전표 " + imbalancedRows.length + "건[" + rowDesc +
        "]에서 차·대변 불일치가 발생하여 전체 합계 차액(" + fmtSignedKrwBig(totalDiff.toString()) +
        ") 상쇄 여부와 무관하게 승인을 보류했습니다 (§11.1).</span>";
    } else if (totalDiff !== 0n) {
      sumBox.innerHTML =
        "<span class='val-neg'>[대차 불일치 탐지 — 연결 마감 차단] <code>sum(debit_krw) = " + fmtPlainWonBig(sumDebit.toString()) +
        "</code> !== <code>sum(credit_krw) = " + fmtPlainWonBig(sumCredit.toString()) +
        "</code> (차액 " + fmtSignedKrwBig(totalDiff.toString()) + " 적발)</span>";
    } else if (hasDuplicateTxId) {
      sumBox.innerHTML =
        "<span class='val-neg'>[연결 마감 차단 — 식별자 중복·공백] 전표 고유번호(<code>transactionId</code>) 또는 법인코드 중복·누락이 감지되어 연결 합계 승인을 보류했습니다.</span>";
    } else if (appState.erpEntityFilter !== "ALL") {
      sumBox.innerHTML =
        "개별 법인 원장 대차 일치 통과 (" + appState.erpEntityFilter + "): <code>sum(debit_krw) = " + fmtPlainWonBig(sumDebit.toString()) +
        "</code> === <code>sum(credit_krw) = " + fmtPlainWonBig(sumCredit.toString()) +
        "</code> (차액 0원 · 개별 법인 조회 시에는 연결 상계를 수행하지 않고 원장 그대로 표시합니다)";
    } else if (elimIc && icPairIncomplete) {
      sumBox.innerHTML =
        "<span class='val-neg'>[내부거래 상계 보류 — 1:1 쌍·법인 검증 실패] 사유: " + icHoldReasons.join(" / ") +
        " — 부적격 상계를 차단하고 상계 전 대차 합계(<code>" + fmtPlainWonBig(sumDebit.toString()) + "</code>)로 보류했습니다 (§11.2).</span>";
    } else if (!elimIc) {
      sumBox.innerHTML =
        "상계 전 단순 합산 대차 일치 통과: <code>sum(debit_krw) = " + fmtPlainWonBig(sumDebit.toString()) +
        "</code> === <code>sum(credit_krw) = " + fmtPlainWonBig(sumCredit.toString()) +
        "</code> (차액 0원 · ID-JKT ↔ KR-HQ 내부거래 양측 합계 포함 상태)";
    } else {
      sumBox.innerHTML =
        "연결 내부거래 양측 상계 및 대차 일치 통과: 상계 전 <code>" + fmtPlainWonBig(grossUneliminatedDebit.toString()) +
        "</code> − 양측 대응 상계(ID-JKT 미지급/비용 + KR-HQ 미수/수익 = <code>" + fmtPlainWonBig(eliminatedDebitTotal.toString()) +
        "</code>) = 외부 연결 합계 <code>sum(debit_krw) = " + fmtPlainWonBig(sumDebit.toString()) +
        "</code> === <code>sum(credit_krw) = " + fmtPlainWonBig(sumCredit.toString()) + "</code> (차액 0원)";
    }
  }

  function applyPnlPresetKey(presetKey) {
    var pr = DATA.pnlPresets.filter(function (x) { return x.key === presetKey; })[0] || DATA.pnlPresets[2];
    appState.activePnlPreset = pr.key;
    var linkedRunCost = DATA.pnlDefaultParams.monthly_run_cost + appState.extraStaffMonthlyCost;
    document.getElementById("pnl-sessions").value = String(DATA.pnlDefaultParams.sessions);
    document.getElementById("pnl-delta-cvr").value = String(pr.delta_cvr_bps);
    document.getElementById("pnl-delta-ret").value = String(pr.delta_return_bps);
    document.getElementById("pnl-recovery-bp").value = String(pr.recovery_bps);
    document.getElementById("pnl-run-cost").value = String(linkedRunCost);
    document.getElementById("pnl-build-cost").value = String(DATA.pnlDefaultParams.initial_build_cost);
    document.getElementById("pnl-saas-toggle").checked = !!pr.saas_enabled;
    document.querySelectorAll("[data-pnl-preset]").forEach(function (b) {
      b.classList.toggle("btn--ghost", b.getAttribute("data-pnl-preset") !== pr.key);
    });
    renderPnlAll();
  }

  function setStoreStaffCount(staffNum) {
    appState.storeSimStaff = staffNum === 3 ? 3 : 2;
    appState.extraStaffMonthlyCost = appState.storeSimStaff === 3 ? 450000 : 0;
    document.getElementById("btn-sim-staff2").classList.toggle("btn--ghost", appState.storeSimStaff !== 2);
    document.getElementById("btn-sim-staff3").classList.toggle("btn--ghost", appState.storeSimStaff !== 3);
    document.getElementById("pnl-run-cost").value = String(DATA.pnlDefaultParams.monthly_run_cost + appState.extraStaffMonthlyCost);
    syncStaffLinkNote();
    if (ENGINES.getState().ready) {
      renderStoreSimAndFloor();
      renderPnlAll();
    }
  }

  function initOpsSection() {
    reconcileRestoredAdSessionOnLoad();
    renderAdAuditTable();
    renderAdStateMachine();

    function buildAdTargetSnapshot(ctx, calc) {
      var targetRow = ctx.targetRow;
      return {
        code: ctx.code,
        productNo: ctx.productNo,
        masterSizesSig: ctx.masterSizesSig,
        allSizesStockSig: ctx.allSizesStockSig,
        availAltSig: ctx.availAltSig,
        seongsu240Atp: ctx.seongsu240Atp,
        hannam240Atp: ctx.hannam240Atp,
        displayAfterText: ctx.displayAfterText,
        landingAfterText: ctx.landingAfterText,
        skuOption: ctx.skuOption,
        atp: targetRow.atp,
        salePrice: ctx.salePrice,
        masterSalePrice: ctx.masterSalePrice,
        masterListPrice: ctx.masterListPrice,
        masterDiscountPct: ctx.masterDiscountPct,
        discNote: ctx.discNote,
        dailyBudget: ctx.dailyBudget,
        targetDailyBudget: ctx.targetDailyBudget,
        budgetDeltaPct: ctx.budgetDeltaPct,
        paidSales: String(targetRow.paidSales),
        refunds: String(targetRow.refunds),
        adSpend: String(targetRow.adSpend),
        cogs: String(targetRow.cogs),
        pgCost: String(targetRow.pgCost),
        outboundCost: String(targetRow.outboundCost),
        returnCost: String(targetRow.returnCost),
        netSalesStr: String(calc.netSalesStr),
        cmAfterAdsStr: String(calc.cmAfterAdsStr)
      };
    }

    function diffAdSnapshot(prevSnap, nextSnap) {
      if (!prevSnap || !nextSnap) return "사전 검증·승인 스냅샷이 존재하지 않습니다.";
      var fields = [
        "code", "productNo", "masterSizesSig", "allSizesStockSig", "availAltSig",
        "seongsu240Atp", "hannam240Atp", "displayAfterText", "landingAfterText",
        "skuOption", "atp", "salePrice", "masterSalePrice", "masterListPrice", "masterDiscountPct",
        "dailyBudget", "targetDailyBudget",
        "paidSales", "refunds", "adSpend", "cogs", "pgCost", "outboundCost", "returnCost", "cmAfterAdsStr"
      ];
      for (var i = 0; i < fields.length; i++) {
        var k = fields[i];
        if (String(prevSnap[k]) !== String(nextSnap[k])) {
          return "승인 근거 변동 감지(" + k + ": " + String(prevSnap[k]) + " → " + String(nextSnap[k]) + ")";
        }
      }
      return null;
    }

    function checkAdTargetRowReady(expectedSnapshot) {
      if (!ENGINES.getState().ready || window.__ROCKFISH_FORCE_WASM_ERROR) {
        return {
          ok: false,
          label: "엔진 비동기·초기화 보류",
          reason: ENGINES.getState().error || "Rust WASM 공헌이익 엔진이 비활성 또는 오류 상태입니다."
        };
      }
      var ctxCheck = inspectAdProposalContext();
      if (!ctxCheck.valid) {
        return {
          ok: false,
          label: "대상 행·유일성·허용조건 보류(D07 보호)",
          reason: ctxCheck.reason
        };
      }
      var targetRow = ctxCheck.targetRow;
      try {
        for (var bi = 0; bi < DATA.adAuditRows.length; bi++) {
          ENGINES.computeAdContribution(DATA.adAuditRows[bi]);
        }
      } catch (batchErr) {
        return {
          ok: false,
          label: "엔진 계산 거부(D07 보호)",
          reason: String(batchErr && batchErr.message ? batchErr.message : batchErr)
        };
      }
      var calc;
      try {
        calc = ENGINES.computeAdContribution(targetRow);
      } catch (err) {
        return {
          ok: false,
          label: "엔진 계산 거부(D07 보호)",
          reason: String(err && err.message ? err.message : err)
        };
      }
      if (!targetRow.scopeMatched || calc.status !== 0) {
        return {
          ok: false,
          label: "집계 범위·공헌이익 보류",
          reason: "대상 행(" + ctxCheck.skuOption + ")의 집계 범위 불일치 또는 Rust 산출 보류(status=" + calc.status + " · " + (calc.holdReason || "집계 범위 점검 필요") + ")가 감지되었습니다."
        };
      }
      if (typeof targetRow.atp !== "number" || !Number.isSafeInteger(targetRow.atp) || targetRow.atp < 0) {
        return {
          ok: false,
          label: "재고 입력 오류 보류",
          reason: "대상 옵션(" + ctxCheck.skuOption + ")의 가용 재고(ATP=" + String(targetRow.atp) + ")가 유효한 음이 아닌 정수가 아닙니다."
        };
      }
      var seongsu240Atp = getStoreAtp(ctxCheck.skuC, "240", "seongsu");
      if (targetRow.atp > 0 || seongsu240Atp > 0) {
        return {
          ok: false,
          label: "가용 재고 확인 · 품절 변경안 보류",
          reason: "대상 옵션(" + ctxCheck.skuOption + ")에 가용 재고(ATP=" + Math.max(targetRow.atp, seongsu240Atp) + "족 > 0)가 존재하므로 ATP=0 품절 전제 예산 감액·후순위 정렬을 진행하지 않습니다."
        };
      }
      var snap = buildAdTargetSnapshot(ctxCheck, calc);
      if (expectedSnapshot) {
        var driftMsg = diffAdSnapshot(expectedSnapshot, snap);
        if (driftMsg) {
          return {
            ok: false,
            label: "사전 승인 스냅샷 불일치",
            reason: driftMsg
          };
        }
      }
      return { ok: true, calc: calc, snapshot: snap };
    }

    function handleUnexpectedAdException(stageLabel, err) {
      var msg = String(err && err.message ? err.message : err);
      if (!appState.adExecutedIds[appState.adOpId]) {
        appState.adMachineState = "DRAFT";
        appState.adValidatedSnapshot = null;
        appState.adApprovedSnapshot = null;
      }
      try { renderAdDiffTableFromCtx(null, msg); } catch (_) {}
      appState.adStep5Status = "[" + stageLabel + " 오류 보류] " + msg;
      appendAdLog("[" + stageLabel + " 예외 차단] " + msg);
    }

    document.getElementById("btn-ad-validate").addEventListener("click", function () {
      try {
        appState.adReloadDriftReason = "";
        renderAdAuditTable();
        if (!ENGINES.getState().ready || window.__ROCKFISH_FORCE_WASM_ERROR) {
          appState.adStep5Status = "[사전 검증 보류 — 엔진 미준비] Rust WASM 공헌이익 엔진이 준비되지 않아 교차 검증을 보류했습니다.";
          appendAdLog("[엔진 미준비 차단] Rust WASM 공헌이익 엔진이 준비되지 않아 교차 검증(VALIDATED) 전이가 차단되었습니다 (상태 유지: " + appState.adMachineState + ").");
          return;
        }
        if (appState.adExecutedIds[appState.adOpId]) {
          appendAdLog("[이중 실행 잠금] 이미 실행·종료된 작업 ID(" + appState.adOpId + ")입니다. 새 작업 초안을 발급해 주세요.");
          return;
        }
        var preValCheck = checkAdTargetRowReady(appState.adMachineState === "HUMAN_APPROVED" ? appState.adApprovedSnapshot : (appState.adMachineState === "VALIDATED" ? appState.adValidatedSnapshot : null));
        if (!preValCheck.ok) {
          appState.adMachineState = "DRAFT";
          appState.adValidatedSnapshot = null;
          appState.adApprovedSnapshot = null;
          renderAdDiffTableFromCtx(null, preValCheck.reason);
          appState.adStep5Status = "[사전 검증 보류 — " + preValCheck.label + "] " + preValCheck.reason;
          appendAdLog("[사전 검증 보류 · 승인 초기화] " + preValCheck.label + ": " + preValCheck.reason + " → DRAFT 유지.");
          return;
        }
        if (appState.adMachineState !== "DRAFT") {
          appendAdLog("[순서 차단] 1단계 교차 검증은 DRAFT 상태에서만 실행할 수 있습니다 (현재: " + appState.adMachineState + ").");
          return;
        }
        var targetGate = preValCheck;
        appState.adValidatedSnapshot = targetGate.snapshot;
        appState.adApprovedSnapshot = null;
        appState.adMachineState = "VALIDATED";
        renderAdDiffTableFromCtx(targetGate.snapshot, "");
        appState.adStep5Status = "1단계 교차 검증 완료 (" + appState.adOpId + " · " + targetGate.snapshot.skuOption + " · 가격 " + fmtPlainKrw(targetGate.snapshot.salePrice) + " · 일예산 " + groupDigits(String(targetGate.snapshot.dailyBudget)) + "원 → " + groupDigits(String(targetGate.snapshot.targetDailyBudget)) + "원 [" + targetGate.snapshot.budgetDeltaPct + "] · " + targetGate.snapshot.displayAfterText + " · " + targetGate.snapshot.landingAfterText + ") — 담당자 사전 승인(HUMAN_APPROVED) 대기 중.";
        appendAdLog("VALIDATED 통과 (ID: " + appState.adOpId + ") · 옵션 " + targetGate.snapshot.skuOption + " · 가격 " + fmtPlainKrw(targetGate.snapshot.salePrice) + " · 일예산 " + groupDigits(String(targetGate.snapshot.dailyBudget)) + "원 → " + groupDigits(String(targetGate.snapshot.targetDailyBudget)) + "원 [" + targetGate.snapshot.budgetDeltaPct + "] · " + targetGate.snapshot.landingAfterText + " 검증 완료.");
      } catch (err) {
        handleUnexpectedAdException("교차 검증", err);
      }
    });

    document.getElementById("btn-ad-approve").addEventListener("click", function () {
      try {
        appState.adReloadDriftReason = "";
        renderAdAuditTable();
        if (!ENGINES.getState().ready || window.__ROCKFISH_FORCE_WASM_ERROR) {
          appState.adStep5Status = "[담당자 승인 보류 — 엔진 미준비] Rust WASM 엔진 비활성 상태로 승인을 보류했습니다.";
          appendAdLog("[엔진 미준비 차단] Rust WASM 엔진이 비활성 상태이므로 담당자 승인(HUMAN_APPROVED) 전이가 차단되었습니다.");
          return;
        }
        if (!appState.adExecutedIds[appState.adOpId]) {
          var preAppCheck = checkAdTargetRowReady(appState.adMachineState === "HUMAN_APPROVED" ? appState.adApprovedSnapshot : appState.adValidatedSnapshot);
          if (!preAppCheck.ok && (appState.adMachineState === "VALIDATED" || appState.adMachineState === "HUMAN_APPROVED" || !inspectAdProposalContext().valid)) {
            appState.adMachineState = "DRAFT";
            appState.adValidatedSnapshot = null;
            appState.adApprovedSnapshot = null;
            renderAdDiffTableFromCtx(null, preAppCheck.reason);
            appState.adStep5Status = "[담당자 승인 차단 — " + preAppCheck.label + "] " + preAppCheck.reason + " (재검증을 위해 DRAFT로 복귀했습니다.)";
            appendAdLog("[승인 보류 · DRAFT 복귀] " + preAppCheck.label + ": " + preAppCheck.reason);
            return;
          }
        }
        if (appState.adMachineState !== "VALIDATED") {
          appendAdLog("[순서/중복 차단] 담당자 승인은 사전 교차 검증(VALIDATED) 완료 상태에서만 1회 허용됩니다 (현재: " + appState.adMachineState + ").");
          return;
        }
        var targetGate = checkAdTargetRowReady(appState.adValidatedSnapshot);
        if (!targetGate.ok) {
          appState.adMachineState = "DRAFT";
          appState.adValidatedSnapshot = null;
          appState.adApprovedSnapshot = null;
          renderAdDiffTableFromCtx(null, targetGate.reason);
          appState.adStep5Status = "[담당자 승인 차단 — " + targetGate.label + "] " + targetGate.reason + " (재검증을 위해 DRAFT로 복귀했습니다.)";
          appendAdLog("[승인 보류 · DRAFT 복귀] " + targetGate.label + ": " + targetGate.reason);
          return;
        }
        appState.adApprovedSnapshot = targetGate.snapshot;
        appState.adMachineState = "HUMAN_APPROVED";
        renderAdDiffTableFromCtx(targetGate.snapshot, "");
        appState.adStep5Status = "2단계 담당자 승인 완료 (" + appState.adOpId + " · 가격 " + fmtPlainKrw(targetGate.snapshot.salePrice) + " · 일예산 " + groupDigits(String(targetGate.snapshot.dailyBudget)) + "원 → " + groupDigits(String(targetGate.snapshot.targetDailyBudget)) + "원 [" + targetGate.snapshot.budgetDeltaPct + "] · " + targetGate.snapshot.displayAfterText + " · " + targetGate.snapshot.landingAfterText + ") — 드라이런 실행(VERIFIED) 대기 중.";
        appendAdLog("HUMAN_APPROVED 기록 완료 (ID: " + appState.adOpId + ") · 승인 스냅샷(" + targetGate.snapshot.skuOption + " / 가격 " + fmtPlainKrw(targetGate.snapshot.salePrice) + " / 성수240 ATP " + targetGate.snapshot.seongsu240Atp + "족 · 한남240 ATP " + targetGate.snapshot.hannam240Atp + "족 / " + targetGate.snapshot.displayAfterText + " / 일예산 " + groupDigits(String(targetGate.snapshot.dailyBudget)) + "원 → " + groupDigits(String(targetGate.snapshot.targetDailyBudget)) + "원 [" + targetGate.snapshot.budgetDeltaPct + "]) 잠금 완료.");
      } catch (err) {
        handleUnexpectedAdException("담당자 승인", err);
      }
    });

    document.getElementById("btn-ad-execute").addEventListener("click", function () {
      try {
        appState.adReloadDriftReason = "";
        renderAdAuditTable();
        if (!ENGINES.getState().ready || window.__ROCKFISH_FORCE_WASM_ERROR) {
          appState.adStep5Status = "[실행 차단 — 엔진 미준비] Rust WASM 엔진 비활성 상태로 드라이런 실행이 차단되었습니다.";
          appendAdLog("[엔진 미준비 차단] Rust WASM 엔진 미준비 상태에서는 드라이런 실행이 차단됩니다.");
          return;
        }
        if (appState.adExecutedIds[appState.adOpId]) {
          appendAdLog("[이중 실행 차단] 고유 작업 ID(" + appState.adOpId + ")는 이미 실행 이력이 존재하여 중복 반영이 거절되었습니다 (중복 적용 0건).");
          return;
        }
        if (appState.adMachineState !== "HUMAN_APPROVED") {
          var liveExeCheck = checkAdTargetRowReady(appState.adValidatedSnapshot);
          if (!liveExeCheck.ok && (appState.adMachineState === "VALIDATED" || !inspectAdProposalContext().valid)) {
            appState.adMachineState = "DRAFT";
            appState.adValidatedSnapshot = null;
            appState.adApprovedSnapshot = null;
            renderAdDiffTableFromCtx(null, liveExeCheck.reason);
            appState.adStep5Status = "[실행 차단 — " + liveExeCheck.label + "] " + liveExeCheck.reason + " (DRAFT 유지)";
            appendAdLog("[실행 차단 · 승인 초기화] " + liveExeCheck.label + ": " + liveExeCheck.reason);
            return;
          }
          appendAdLog("[순서 차단] 드라이런 실행은 담당자 승인(HUMAN_APPROVED) 이후에만 가능합니다 (현재: " + appState.adMachineState + ").");
          return;
        }
        var targetGate = checkAdTargetRowReady(appState.adApprovedSnapshot);
        if (!targetGate.ok) {
          appState.adMachineState = "DRAFT";
          appState.adValidatedSnapshot = null;
          appState.adApprovedSnapshot = null;
          renderAdDiffTableFromCtx(null, targetGate.reason);
          appState.adStep5Status = "[실행 직전 차단 — " + targetGate.label + "] " + targetGate.reason + " (실행을 취소하고 DRAFT 재검증 단계로 되돌렸습니다.)";
          appendAdLog("[실행 보류 · DRAFT 복귀] " + targetGate.label + ": " + targetGate.reason);
          return;
        }
        var s = targetGate.snapshot;
        var bfrFmt = groupDigits(String(s.dailyBudget));
        var aftFmt = groupDigits(String(s.targetDailyBudget));
        appState.adExecutedIds[appState.adOpId] = true;
        appState.adMachineState = "EXECUTING";
        renderAdStateMachine();
        appState.adMachineState = "VERIFIED";
        renderAdDiffTableFromCtx(s, "");
        appState.adStep5Status = "드라이런 스냅샷 검증 완료 (" + appState.adOpId + ") — 승인 설정값(" + s.skuOption + ", 가격 " + fmtPlainKrw(s.salePrice) + ", 일예산 " + bfrFmt + "원 → " + aftFmt + "원 [" + s.budgetDeltaPct + "], " + s.displayAfterText + ", " + s.landingAfterText + ") 반영 확인. 익일(D+1) 대조 마감(CLOSED) 전까지 VERIFIED 상태로 유지됩니다.";
        appendAdLog("EXECUTING → VERIFIED 완료 (ID: " + appState.adOpId + ") · [드라이런] " + s.skuOption + " / 가격 " + fmtPlainKrw(s.salePrice) + " / 일예산 " + bfrFmt + "원 → " + aftFmt + "원 [" + s.budgetDeltaPct + "] / " + s.displayAfterText + " / " + s.landingAfterText + " 반영 완료 (외부 API 호출 0건).");
      } catch (err) {
        handleUnexpectedAdException("드라이런 실행", err);
      }
    });

    document.getElementById("btn-ad-close-wave").addEventListener("click", function () {
      try {
        renderAdAuditTable();
        if (appState.adMachineState !== "VERIFIED") {
          appendAdLog("[순서 차단] 익일 성과 대조 마감은 VERIFIED 상태에서만 가능합니다 (현재: " + appState.adMachineState + ").");
          return;
        }
        if (!appState.adApprovedSnapshot) {
          renderAdDiffTableFromCtx(null, "승인 스냅샷 근거가 존재하지 않아 일치 마감을 차단합니다.");
          appState.adStep5Status = "[마감 차단 — 승인 근거 부재] 승인 스냅샷이 없어 일치 마감(CLOSED)을 보류했습니다.";
          appendAdLog("[마감 차단 · 근거 부재] 승인 스냅샷이 존재하지 않아 CLOSED 전이를 차단했습니다.");
          return;
        }
        var closeGate = checkAdTargetRowReady(appState.adApprovedSnapshot);
        if (!closeGate.ok) {
          renderAdDiffTableFromCtx(null, closeGate.reason);
          appState.adStep5Status = "[익일 대조 불일치 차단 — 마감 보류] " + closeGate.reason + " — 현재 재고·마스터·원장 상태가 승인 스냅샷과 충돌하여 일치 마감(CLOSED)을 차단했습니다.";
          appendAdLog("[마감 차단 · 스냅샷 충돌] " + closeGate.label + ": " + closeGate.reason);
          return;
        }
        var s = closeGate.snapshot;
        var bfrFmt = groupDigits(String(s.dailyBudget));
        var aftFmt = groupDigits(String(s.targetDailyBudget));
        appState.adMachineState = "CLOSED";
        renderAdDiffTableFromCtx(s, "");
        appState.adStep5Status = "[드라이런 체크포인트 마감 · SIMULATION] 로컬 승인 스냅샷 대조 일치 (" + s.skuOption + ", 가격 " + fmtPlainKrw(s.salePrice) + " 유지, 예산 설정 " + bfrFmt + "원 → " + aftFmt + "원 [" + s.budgetDeltaPct + "], " + s.displayAfterText + ", " + s.landingAfterText + "). 외부 광고·몰 실서버 미연결 상태이므로 실제 유료클릭 증감 및 D+14 확정 반품 손익은 실연동 후 채점 대기 상태로 보존했습니다.";
        appendAdLog("CLOSED 마감 완료 (ID: " + appState.adOpId + ") · 승인 스냅샷(" + s.skuOption + " / 가격 " + fmtPlainKrw(s.salePrice) + " / 예산 " + bfrFmt + "원 → " + aftFmt + "원 [" + s.budgetDeltaPct + "] / " + s.displayAfterText + " / " + s.landingAfterText + ") 대조 기록 잠금 완료.");
      } catch (err) {
        handleUnexpectedAdException("대조 마감", err);
      }
    });

    document.getElementById("btn-ad-partial-rollback").addEventListener("click", function () {
      try {
        appState.adReloadDriftReason = "";
        renderAdAuditTable();
        if (!ENGINES.getState().ready || window.__ROCKFISH_FORCE_WASM_ERROR) {
          appendAdLog("[엔진 미준비 차단] Rust WASM 엔진 미준비 상태에서는 롤백 시뮬레이션을 실행할 수 없습니다.");
          return;
        }
        if (appState.adExecutedIds[appState.adOpId] || appState.adMachineState !== "HUMAN_APPROVED") {
          if (!appState.adExecutedIds[appState.adOpId]) {
            var liveRbCheck = checkAdTargetRowReady(appState.adValidatedSnapshot);
            if (!liveRbCheck.ok && (appState.adMachineState === "VALIDATED" || !inspectAdProposalContext().valid)) {
              appState.adMachineState = "DRAFT";
              appState.adValidatedSnapshot = null;
              appState.adApprovedSnapshot = null;
              renderAdDiffTableFromCtx(null, liveRbCheck.reason);
              appState.adStep5Status = "[롤백 시험 전 보류 — " + liveRbCheck.label + "] " + liveRbCheck.reason;
              appendAdLog("[롤백 시험 전 보류 · 승인 초기화] " + liveRbCheck.label + ": " + liveRbCheck.reason);
              return;
            }
          }
          appendAdLog("[순서/종료 잠금] 부분 실패 보상 롤백 시험은 미실행 작업의 담당자 승인(HUMAN_APPROVED) 완료 단계에서만 허용됩니다 (현재: " + appState.adMachineState + "). 새 작업 초안을 발급해 1·2단계 승인 후 시험해 주세요.");
          return;
        }
        var rbGate = checkAdTargetRowReady(appState.adApprovedSnapshot);
        if (!rbGate.ok) {
          appState.adMachineState = "DRAFT";
          appState.adValidatedSnapshot = null;
          appState.adApprovedSnapshot = null;
          renderAdDiffTableFromCtx(null, rbGate.reason);
          appState.adStep5Status = "[실행 직전 차단 — " + rbGate.label + "] " + rbGate.reason + " (DRAFT 재검증 단계로 복귀)";
          appendAdLog("[롤백 시험 전 보류 · DRAFT 복귀] " + rbGate.label + ": " + rbGate.reason);
          return;
        }
        var s = rbGate.snapshot;
        var bfrFmt = groupDigits(String(s.dailyBudget));
        appState.adExecutedIds[appState.adOpId] = true;
        appState.adMachineState = "CLOSED";
        renderAdDiffTableFromCtx(s, "");
        appState.adStep5Status = "[부분 실패 자동 보상 롤백 완료 · SIMULATION] Step A(몰 진열 변경) 반영 후 Step B(광고 API 타임아웃 가정) 감지 → Step A를 승인 전 스냅샷(" + s.skuOption + ", 가격 " + fmtPlainKrw(s.salePrice) + ", #1 진열, 일예산 " + bfrFmt + "원)으로 즉시 보상 복원하여 상태 불일치 0건으로 종료했습니다.";
        appendAdLog("PARTIAL_FAILURE → COMPENSATING_ROLLBACK → CLOSED (ID: " + appState.adOpId + ") · 변경 전 스냅샷(가격 " + fmtPlainKrw(s.salePrice) + " / 일예산 " + bfrFmt + "원)으로 보상 복원 완료.");
      } catch (err) {
        handleUnexpectedAdException("보상 롤백 시험", err);
      }
    });

    document.getElementById("btn-ad-halt-test").addEventListener("click", function () {
      try {
        appState.adReloadDriftReason = "";
        renderAdAuditTable();
        if (!ENGINES.getState().ready || window.__ROCKFISH_FORCE_WASM_ERROR) {
          appendAdLog("[엔진 미준비 차단] Rust WASM 엔진 미준비 상태에서는 중단(HALTED) 시뮬레이션을 실행할 수 없습니다.");
          return;
        }
        if (appState.adExecutedIds[appState.adOpId] || appState.adMachineState !== "HUMAN_APPROVED") {
          if (!appState.adExecutedIds[appState.adOpId]) {
            var liveHaltCheck = checkAdTargetRowReady(appState.adValidatedSnapshot);
            if (!liveHaltCheck.ok && (appState.adMachineState === "VALIDATED" || !inspectAdProposalContext().valid)) {
              appState.adMachineState = "DRAFT";
              appState.adValidatedSnapshot = null;
              appState.adApprovedSnapshot = null;
              renderAdDiffTableFromCtx(null, liveHaltCheck.reason);
              appState.adStep5Status = "[중단 시험 전 보류 — " + liveHaltCheck.label + "] " + liveHaltCheck.reason;
              appendAdLog("[중단 시험 전 보류 · 승인 초기화] " + liveHaltCheck.label + ": " + liveHaltCheck.reason);
              return;
            }
          }
          appendAdLog("[순서/종료 잠금] 롤백 실패 중단(HALTED) 시험은 미실행 작업의 담당자 승인(HUMAN_APPROVED) 완료 단계에서만 허용됩니다 (현재: " + appState.adMachineState + "). 새 작업 초안을 발급해 1·2단계 승인 후 시험해 주세요.");
          return;
        }
        var haltGate = checkAdTargetRowReady(appState.adApprovedSnapshot);
        if (!haltGate.ok) {
          appState.adMachineState = "DRAFT";
          appState.adValidatedSnapshot = null;
          appState.adApprovedSnapshot = null;
          renderAdDiffTableFromCtx(null, haltGate.reason);
          appState.adStep5Status = "[실행 직전 차단 — " + haltGate.label + "] " + haltGate.reason + " (DRAFT 재검증 단계로 복귀)";
          appendAdLog("[중단 시험 전 보류 · DRAFT 복귀] " + haltGate.label + ": " + haltGate.reason);
          return;
        }
        appState.adExecutedIds[appState.adOpId] = true;
        appState.adMachineState = "HALTED";
        renderAdDiffTableFromCtx(haltGate.snapshot, "");
        appState.adStep5Status = "[치명 경보 · HALTED] 보상 롤백 중 스냅샷 충돌(ERR_ROLLBACK_CONFLICT 가정)이 감지되어 모든 자동 후속 작업을 즉시 중단하고 담당자 수동 점검 알림을 발령했습니다.";
        appendAdLog("ROLLBACK_FAILED → HALTED 즉시 중단 (ID: " + appState.adOpId + ") · 추가 자동 실행 잠금 및 담당자 긴급 알림 발송.");
      } catch (err) {
        handleUnexpectedAdException("중단(HALTED) 시험", err);
      }
    });

    document.getElementById("btn-ad-new-draft").addEventListener("click", function () {
      try {
        appState.adReloadDriftReason = "";
        do {
          appState.adOpSeq += 1;
          appState.adOpId = "OP-20261215-RF240-" + String(appState.adOpSeq).padStart(3, "0");
        } while (appState.adExecutedIds[appState.adOpId]);
        appState.adValidatedSnapshot = null;
        appState.adApprovedSnapshot = null;
        appState.adMachineState = "DRAFT";
        renderAdAuditTable();
        appState.adStep5Status = "신규 초안 발급 완료 (" + appState.adOpId + ") — 1.교차검증부터 순서대로 진행해 주세요.";
        appendAdLog("신규 고유 작업 ID 발급: " + appState.adOpId + " (상태: DRAFT 초기화).");
      } catch (err) {
        handleUnexpectedAdException("신규 초안 발급", err);
      }
    });

    // 02 Demand Planning
    document.getElementById("btn-md-mode-fixed").addEventListener("click", function () {
      appState.mdForecastMode = "fixed";
      document.getElementById("btn-md-mode-fixed").setAttribute("aria-pressed", "true");
      document.getElementById("btn-md-mode-fixed").classList.remove("btn--ghost");
      document.getElementById("btn-md-mode-history").setAttribute("aria-pressed", "false");
      document.getElementById("btn-md-mode-history").classList.add("btn--ghost");
      renderMdPlanning();
    });
    document.getElementById("btn-md-mode-history").addEventListener("click", function () {
      appState.mdForecastMode = "history";
      document.getElementById("btn-md-mode-history").setAttribute("aria-pressed", "true");
      document.getElementById("btn-md-mode-history").classList.remove("btn--ghost");
      document.getElementById("btn-md-mode-fixed").setAttribute("aria-pressed", "false");
      document.getElementById("btn-md-mode-fixed").classList.add("btn--ghost");
      renderMdPlanning();
    });

    var mdRainDays = document.getElementById("md-rain-days");
    var mdRainProb = document.getElementById("md-rain-prob");
    mdRainDays.addEventListener("input", renderMdPlanning);
    mdRainProb.addEventListener("input", renderMdPlanning);
    document.getElementById("btn-md-reset").addEventListener("click", function () {
      appState.mdForecastMode = "fixed";
      document.getElementById("btn-md-mode-fixed").setAttribute("aria-pressed", "true");
      document.getElementById("btn-md-mode-fixed").classList.remove("btn--ghost");
      document.getElementById("btn-md-mode-history").setAttribute("aria-pressed", "false");
      document.getElementById("btn-md-mode-history").classList.add("btn--ghost");
      mdRainDays.value = "7";
      mdRainProb.value = "80";
      renderMdPlanning();
    });
    document.getElementById("btn-md-po").addEventListener("click", function () {
      var po = document.getElementById("md-po-preview");
      po.style.display = po.style.display === "none" ? "block" : "none";
    });

    // 03 Rockfish Care & Admin
    initCareAndCrm();

    // 04 Store Sim, Hotel ETA & Live Browser WASM Benchmark
    document.getElementById("btn-sim-staff2").addEventListener("click", function () {
      setStoreStaffCount(2);
    });
    document.getElementById("btn-sim-staff3").addEventListener("click", function () {
      setStoreStaffCount(3);
    });
    document.getElementById("btn-sim-play").addEventListener("click", function () {
      appState.storeSimPlaying = !appState.storeSimPlaying;
      if (appState.storeSimPlaying) {
        appState.storeSimTimer = setInterval(function () {
          appState.storeSimClock = (appState.storeSimClock + 20) % (appState.storeSimMaxClock + 1);
          document.getElementById("sim-clock-slider").value = String(appState.storeSimClock);
          drawFloorCanvas();
        }, 120);
      } else if (appState.storeSimTimer) {
        clearInterval(appState.storeSimTimer);
        appState.storeSimTimer = null;
      }
    });
    document.getElementById("btn-sim-reset").addEventListener("click", function () {
      appState.storeSimPlaying = false;
      if (appState.storeSimTimer) clearInterval(appState.storeSimTimer);
      appState.storeSimClock = 360;
      document.getElementById("sim-visitors-input").value = "45";
      document.getElementById("sim-service-input").value = "180";
      document.getElementById("sim-clock-slider").value = "360";
      setStoreStaffCount(2);
    });
    document.getElementById("sim-clock-slider").addEventListener("input", function (e) {
      appState.storeSimClock = Number(e.target.value) || 0;
      drawFloorCanvas();
    });
    document.getElementById("sim-visitors-input").addEventListener("input", renderStoreSimAndFloor);
    document.getElementById("sim-visitors-input").addEventListener("change", renderStoreSimAndFloor);
    document.getElementById("sim-service-input").addEventListener("input", renderStoreSimAndFloor);
    document.getElementById("sim-service-input").addEventListener("change", renderStoreSimAndFloor);
    document.getElementById("hotel-dist-m").addEventListener("input", renderHotelEtaBox);
    document.getElementById("hotel-dist-m").addEventListener("change", renderHotelEtaBox);
    document.getElementById("hotel-finish-min").addEventListener("change", renderHotelEtaBox);

    renderBenchmarkTable();
    document.getElementById("btn-run-live-wasm-bench").addEventListener("click", function () {
      var box = document.getElementById("live-wasm-bench-readout");
      box.style.display = "block";
      if (!ENGINES.getState().ready) {
        box.innerHTML = "<span class='val-neg'>WASM 엔진이 초기화되지 않아 브라우저 실시간 벤치마크를 보류했습니다.</span>";
        return;
      }
      var row10k = DATA.benchmarksMeasured.rows.filter(function (r) { return r.nEvents === 10000; })[0] || {};
      var row100k = DATA.benchmarksMeasured.rows.filter(function (r) { return r.nEvents === 100000; })[0] || {};
      var exp10k = (window.__ROCKFISH_OVERRIDE_EXPECTED_10K !== undefined)
        ? (Number(window.__ROCKFISH_OVERRIDE_EXPECTED_10K) >>> 0)
        : (Number(row10k.expectedChecksumU32) >>> 0);
      var exp100k = (window.__ROCKFISH_OVERRIDE_EXPECTED_100K !== undefined)
        ? (Number(window.__ROCKFISH_OVERRIDE_EXPECTED_100K) >>> 0)
        : (Number(row100k.expectedChecksumU32) >>> 0);

      var b10k = ENGINES.runQueueBenchmarkLive(10000, 5, 11);
      var b100k = ENGINES.runQueueBenchmarkLive(100000, 5, 11);
      var ok10k = (b10k.checksumU32 >>> 0) === exp10k;
      var ok100k = (b100k.checksumU32 >>> 0) === exp100k;
      var status10k = ok10k
        ? "<strong class='val-pos'>Native 기준 <code>" + exp10k + "</code> 일치</strong>"
        : "<strong class='val-neg'>체크섬 불일치 검증 실패! (실측 <code>" + b10k.checksumU32 + "</code> !== 기대값 <code>" + exp10k + "</code>)</strong>";
      var status100k = ok100k
        ? "<strong class='val-pos'>Native 기준 <code>" + exp100k + "</code> 일치</strong>"
        : "<strong class='val-neg'>체크섬 불일치 검증 실패! (실측 <code>" + b100k.checksumU32 + "</code> !== 기대값 <code>" + exp100k + "</code>)</strong>";

      box.style.borderColor = (ok10k && ok100k) ? "var(--line)" : "var(--accent)";
      box.innerHTML =
        "<strong>[" + ((ok10k && ok100k) ? "현재 브라우저 실시간 WASM 재측정 완료" : "체크섬 불일치 경고") + "]</strong> 실행기: <code>" + navigator.userAgent.slice(0, 84) + "…</code><br>" +
        "· 10,000 Queue Events (워밍업 5 / 반복 11): 중앙값 <strong>" + b10k.medianMs.toFixed(4) + " ms</strong>, P95 <strong>" + b10k.p95Ms.toFixed(4) + " ms</strong>, 체크섬 <code>" + b10k.checksumU32 + "</code> (" + status10k + ")<br>" +
        "· 100,000 Queue Events (워밍업 5 / 반복 11): 중앙값 <strong>" + b100k.medianMs.toFixed(4) + " ms</strong>, P95 <strong>" + b100k.p95Ms.toFixed(4) + " ms</strong>, 체크섬 <code>" + b100k.checksumU32 + "</code> (" + status100k + ")";
    });

    // 05 Global ERP & P&L
    var presetWrap = document.getElementById("pnl-preset-btns");
    presetWrap.innerHTML = DATA.pnlPresets.map(function (pr) {
      return "<button type='button' class='btn " + (pr.key === "base" ? "" : "btn--ghost ") + "btn--sm' data-pnl-preset='" + pr.key + "'>" + pr.label + "</button>";
    }).join("");
    presetWrap.querySelectorAll("[data-pnl-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyPnlPresetKey(btn.getAttribute("data-pnl-preset"));
      });
    });

    document.getElementById("btn-pnl-restore-defaults").addEventListener("click", function () {
      applyPnlPresetKey("base");
    });
    document.getElementById("btn-pnl-full-reset").addEventListener("click", function () {
      setStoreStaffCount(2);
      applyPnlPresetKey("base");
    });
    document.getElementById("btn-pnl-retry-wasm").addEventListener("click", function () {
      ensureEnginesReady(true);
    });

    ["pnl-sessions", "pnl-delta-cvr", "pnl-delta-ret", "pnl-recovery-bp", "pnl-run-cost", "pnl-build-cost", "pnl-saas-toggle"].forEach(function (id) {
      var el = document.getElementById(id);
      el.addEventListener("input", renderPnlAll);
      el.addEventListener("change", renderPnlAll);
    });

    document.querySelectorAll("[data-erp-entity]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        appState.erpEntityFilter = btn.getAttribute("data-erp-entity");
        document.querySelectorAll("[data-erp-entity]").forEach(function (b) {
          b.classList.toggle("btn--ghost", b !== btn);
        });
        renderErpLedger();
      });
    });
    document.getElementById("erp-elim-ic").addEventListener("change", renderErpLedger);
    var missingIcEl = document.getElementById("erp-missing-ic-pair");
    if (missingIcEl) missingIcEl.addEventListener("change", renderErpLedger);
    document.getElementById("erp-missing-fx").addEventListener("change", renderErpLedger);
    document.getElementById("erp-imbalance-test").addEventListener("change", renderErpLedger);
  }

  /* ========================================================================
     8. DETERMINISTIC 90-SECOND 9-STEP EXECUTIVE WALKTHROUGH (§17 & R17)
     ======================================================================== */
  function setWalkthroughOpen(openFlag) {
    appState.walkthroughOpen = !!openFlag;
    document.body.classList.toggle("walkthrough-active", appState.walkthroughOpen);
    var bar = document.getElementById("walkthrough-bar");
    var btn = document.getElementById("btn-toggle-walkthrough");
    if (bar) bar.classList.toggle("is-open", appState.walkthroughOpen);
    if (btn) btn.setAttribute("aria-expanded", appState.walkthroughOpen ? "true" : "false");
  }

  async function scrollTargetBelowStickyHeader(targetEl) {
    await new Promise(function (resolve) {
      requestAnimationFrame(function () {
        requestAnimationFrame(resolve);
      });
    });
    if (!targetEl) return;
    var topSw = document.getElementById("top-part-switcher");
    var wtBar = document.getElementById("walkthrough-bar");
    var stickyBottom = topSw ? topSw.getBoundingClientRect().bottom : 44;
    if (wtBar && wtBar.classList.contains("is-open")) {
      stickyBottom = Math.max(stickyBottom, wtBar.getBoundingClientRect().bottom);
    }
    var rect = targetEl.getBoundingClientRect();
    var targetY = Math.max(0, Math.round(window.scrollY + rect.top - stickyBottom - 6));
    window.scrollTo(0, targetY);
  }

  function stopStoreSimPlayback() {
    appState.storeSimPlaying = false;
    if (appState.storeSimTimer) {
      clearInterval(appState.storeSimTimer);
      appState.storeSimTimer = null;
    }
  }

  async function runWalkthroughStep(stepNum) {
    var idx = Math.min(9, Math.max(1, Number(stepNum) || 1));
    appState.walkthroughStep = idx;
    var meta = DATA.walkthrough90s[idx - 1];

    stopStoreSimPlayback();

    document.querySelectorAll("[data-wt-step]").forEach(function (b) {
      b.classList.toggle("is-active", Number(b.getAttribute("data-wt-step")) === idx);
    });
    var cap = document.getElementById("walkthrough-active-caption");
    if (cap && meta) {
      cap.innerHTML = "<strong>[" + meta.step + "/9 · " + meta.time + "] " + meta.title + ":</strong> " + meta.msg;
    }

    closeDrawer();

    if (idx === 1) {
      resetStoreFiltersAndGoHome();
      await scrollTargetBelowStickyHeader(document.getElementById("store-hero-sec"));
    } else if (idx === 2) {
      resetStoreFiltersAndGoHome();
      var cCard = document.querySelector("[data-card-sku='C']");
      if (cCard) {
        cCard.classList.add("is-editorial-shown");
        var tBtn = cCard.querySelector("[data-toggle-look]");
        if (tBtn) {
          tBtn.setAttribute("aria-pressed", "true");
          tBtn.textContent = "정품 보기";
        }
        await scrollTargetBelowStickyHeader(cCard);
      }
    } else if (idx === 3) {
      syncWeatherButtonsUi("Rain");
      renderStoreProducts();
      delete appState.selectedSizeBySku["R"];
      navigateSync(buildPdpRouteHash("R", "#/store?weather=Rain"), true);
      await scrollTargetBelowStickyHeader(document.getElementById("pdp-content-mount"));
    } else if (idx === 4) {
      appState.selectedBannerId = "B1";
      appState.cmpMode = "split";
      appState.cmpUncropped = false;
      appState.cmpSplitPct = 50;
      document.getElementById("cmp-range").value = "50";
      document.querySelectorAll("#official-banner-selector [data-sel-banner]").forEach(function (b) {
        var isB1 = b.getAttribute("data-sel-banner") === "B1";
        b.classList.toggle("btn--ghost", !isB1);
        b.setAttribute("aria-pressed", isB1 ? "true" : "false");
      });
      document.querySelectorAll("[data-cmp-mode]").forEach(function (b) {
        var isSplit = b.getAttribute("data-cmp-mode") === "split";
        b.classList.toggle("btn--ghost", !isSplit);
        b.setAttribute("aria-pressed", isSplit ? "true" : "false");
      });
      if (typeof window.__updateRockfishBannerCmp === "function") window.__updateRockfishBannerCmp();
      navigateSync("#/studio/film", true);
      await scrollTargetBelowStickyHeader(document.getElementById("studio-banner-cmp-sec"));
    } else if (idx === 5) {
      appState.active3dModel = "rf_bella_combi_pink_l0";
      appState.wireframe3d = false;
      appState.turntable3d = !prefersReducedMotion();
      document.querySelectorAll("[data-3d-id]").forEach(function (b) {
        b.classList.toggle("btn--ghost", b.getAttribute("data-3d-id") !== "rf_bella_combi_pink_l0");
      });
      navigateSync("#/studio/sampling", true);
      await scrollTargetBelowStickyHeader(document.getElementById("webgl-canvas-mount"));
    } else if (idx === 6) {
      await ensureEnginesReady(false);
      renderAdAuditTable();
      renderAdStateMachine();
      navigateSync("#/ops/audit", true);
      await scrollTargetBelowStickyHeader(document.getElementById("ops-audit-console-row"));
    } else if (idx === 7) {
      await ensureEnginesReady(false);
      appState.mdForecastMode = "fixed";
      var btnFixed = document.getElementById("btn-md-mode-fixed");
      var btnHist = document.getElementById("btn-md-mode-history");
      if (btnFixed) {
        btnFixed.setAttribute("aria-pressed", "true");
        btnFixed.classList.remove("btn--ghost");
      }
      if (btnHist) {
        btnHist.setAttribute("aria-pressed", "false");
        btnHist.classList.add("btn--ghost");
      }
      var poPreview = document.getElementById("md-po-preview");
      if (poPreview) poPreview.style.display = "none";
      document.getElementById("md-rain-days").value = "7";
      document.getElementById("md-rain-prob").value = "80";
      renderMdPlanning();
      navigateSync("#/ops/demand", true);
      await scrollTargetBelowStickyHeader(document.getElementById("wt-step7-exec-summary"));
    } else if (idx === 8) {
      await ensureEnginesReady(false);
      stopStoreSimPlayback();
      appState.storeSimClock = 360;
      document.getElementById("sim-visitors-input").value = "45";
      document.getElementById("sim-service-input").value = "180";
      document.getElementById("sim-clock-slider").value = "360";
      setStoreStaffCount(2);
      renderStoreSimAndFloor();
      navigateSync("#/ops/store", true);
      await scrollTargetBelowStickyHeader(document.getElementById("ops-store-sim-row"));
    } else if (idx === 9) {
      await ensureEnginesReady(false);
      setStoreStaffCount(2);
      applyPnlPresetKey("base");
      navigateSync("#/ops/erp-pnl", true);
      await scrollTargetBelowStickyHeader(document.getElementById("exec-decision-summary"));
    }
  }

  function initWalkthrough() {
    var mount = document.getElementById("walkthrough-steps-mount");
    if (!mount) return;
    mount.innerHTML = DATA.walkthrough90s.map(function (w) {
      return (
        "<button type='button' class='wt-step-btn' data-wt-step='" + w.step + "'>" +
          "<strong class='num' style='display:block;'>0" + w.step + " · " + w.time + "</strong>" +
          "<span>" + w.title + "</span>" +
        "</button>"
      );
    }).join("");

    mount.querySelectorAll("[data-wt-step]").forEach(function (b) {
      b.addEventListener("click", function () {
        runWalkthroughStep(Number(b.getAttribute("data-wt-step")));
      });
    });

    document.getElementById("btn-toggle-walkthrough").addEventListener("click", function () {
      setWalkthroughOpen(!appState.walkthroughOpen);
      if (appState.walkthroughOpen && appState.walkthroughStep === 0) {
        runWalkthroughStep(1);
      }
    });
    document.getElementById("btn-footer-open-wt").addEventListener("click", function () {
      setWalkthroughOpen(true);
      runWalkthroughStep(1);
    });
    document.getElementById("btn-wt-prev").addEventListener("click", function () {
      runWalkthroughStep(appState.walkthroughStep > 1 ? appState.walkthroughStep - 1 : 1);
    });
    document.getElementById("btn-wt-next").addEventListener("click", function () {
      runWalkthroughStep(appState.walkthroughStep < 9 ? appState.walkthroughStep + 1 : 9);
    });
    document.getElementById("btn-wt-reset").addEventListener("click", function () {
      runWalkthroughStep(1);
    });
  }

  /* ========================================================================
     9. GLOBAL EVENT BINDING, FOCUS TRAP & BOOTSTRAP
     ======================================================================== */
  function bindGlobalInteractions() {
    document.body.addEventListener("click", function (e) {
      var resetAllBtn = e.target.closest("[data-reset-store-all]");
      if (resetAllBtn) {
        resetStoreFiltersAndGoHome();
        return;
      }

      var gotoBtn = e.target.closest("[data-goto]");
      if (gotoBtn) {
        var target = gotoBtn.getAttribute("data-goto");
        if (target === "#/store/weather") {
          appState.storeSearch = "";
          var sInp = document.getElementById("store-search-input");
          if (sInp) sInp.value = "";
          var enterWMode = (!appState.activePdpSku && appState.part === "store" && appState.storeCategory === "home")
            ? (appState.weatherMode || "Cold")
            : "Cold";
          navigateTo("#/store/weather/" + encodeURIComponent(enterWMode));
          return;
        }
        navigateTo(target);
        return;
      }

      var lookBtn = e.target.closest("[data-toggle-look]");
      if (lookBtn) {
        e.stopPropagation();
        var card = lookBtn.closest(".product-card");
        var next = !card.classList.contains("is-editorial-shown");
        card.classList.toggle("is-editorial-shown", next);
        lookBtn.setAttribute("aria-pressed", next ? "true" : "false");
        lookBtn.textContent = next ? "정품 보기" : "착용 보기";
        return;
      }

      var pdpTrigger = e.target.closest("[data-open-pdp]");
      if (pdpTrigger) {
        var wasInDrawer = !!pdpTrigger.closest("#global-drawer-backdrop");
        closeDrawer();
        var sid = pdpTrigger.getAttribute("data-open-pdp");
        var origForPdp = (appState.part === "store" && !wasInDrawer)
          ? (appState.activePdpSku ? appState.pdpOriginListHash : appState.lastStoreListHash)
          : "#/store";
        navigateTo(buildPdpRouteHash(sid, origForPdp));
        return;
      }

      var drwBtn = e.target.closest("[data-open-drawer]");
      if (drwBtn) {
        openDrawer(drwBtn.getAttribute("data-open-drawer"));
        return;
      }

      var stNav = e.target.closest("[data-store-nav]");
      if (stNav) {
        var cat = stNav.getAttribute("data-store-nav");
        appState.storeSearch = "";
        var sInput = document.getElementById("store-search-input");
        if (sInput) sInput.value = "";
        navigateTo(cat === "home" ? "#/store" : ("#/store/cat/" + encodeURIComponent(cat)));
        return;
      }

      var catPill = e.target.closest("[data-cat]");
      if (catPill) {
        var c = catPill.getAttribute("data-cat");
        appState.storeSearch = "";
        var sInput2 = document.getElementById("store-search-input");
        if (sInput2) sInput2.value = "";
        navigateTo(c === "home" ? "#/store" : ("#/store/cat/" + encodeURIComponent(c)));
        return;
      }

      var sTab = e.target.closest("[data-studio-tab]");
      if (sTab) {
        navigateTo("#/studio/" + sTab.getAttribute("data-studio-tab"));
        return;
      }

      var oTab = e.target.closest("[data-ops-tab]");
      if (oTab) {
        navigateTo("#/ops/" + oTab.getAttribute("data-ops-tab"));
        return;
      }

      var wBtn = e.target.closest("[data-weather]");
      if (wBtn) {
        var pickedW = normalizeWeatherMode(wBtn.getAttribute("data-weather")) || "Cold";
        syncWeatherButtonsUi(pickedW);
        if (appState.part === "store" && !appState.activePdpSku) {
          var nextWListHash = buildStoreListHash(appState.storeCategory, appState.storeSearch, appState.storeWeatherNavActive, pickedW);
          appState.lastStoreListHash = nextWListHash;
          if (window.location.hash !== nextWListHash) {
            appState.suppressNextHashChange = true;
            var baseHref = window.location.href.split("#")[0];
            window.location.replace(baseHref + nextWListHash);
          }
        }
        renderStoreProducts();
      }
    });

    // Strict modal Tab focus trap + Escape + Keyboard Enter/Space on product cards
    document.addEventListener("keydown", function (e) {
      var backdrop = document.getElementById("global-drawer-backdrop");
      var drawerOpen = backdrop && backdrop.classList.contains("is-open");

      if (drawerOpen) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeDrawer();
          return;
        }
        if (e.key === "Tab") {
          var focusables = getDrawerFocusables();
          if (focusables.length === 0) {
            e.preventDefault();
            return;
          }
          var first = focusables[0];
          var last = focusables[focusables.length - 1];
          var panel = document.getElementById("global-drawer-panel");
          var inside = panel && panel.contains(document.activeElement);

          if (e.shiftKey) {
            if (!inside || document.activeElement === first) {
              e.preventDefault();
              last.focus();
            }
          } else {
            if (!inside || document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
          return;
        }
      }

      if ((e.key === "Enter" || e.key === " ") && e.target && e.target.matches && e.target.matches(".product-card__stage")) {
        e.preventDefault();
        var enterSid = e.target.getAttribute("data-open-pdp");
        navigateTo(buildPdpRouteHash(enterSid, appState.lastStoreListHash));
      }
    });

    document.getElementById("btn-pdp-back").addEventListener("click", function () {
      navigateTo(appState.pdpOriginListHash || "#/store");
    });

    document.getElementById("btn-reset-cat").addEventListener("click", function () {
      resetStoreFiltersAndGoHome();
    });

    var searchBtn = document.getElementById("btn-toggle-search");
    var searchDrawer = document.getElementById("store-search-drawer");
    var searchInput = document.getElementById("store-search-input");
    searchBtn.addEventListener("click", function () {
      var open = !searchDrawer.classList.contains("is-open");
      searchDrawer.classList.toggle("is-open", open);
      searchBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) searchInput.focus();
    });
    searchInput.addEventListener("input", function () {
      var nextQ = searchInput.value.trim();
      var prevHash = window.location.hash || "#/store";
      var targetHash = buildStoreListHash(appState.storeCategory, nextQ, false, appState.weatherMode);
      appState.storeSearch = nextQ;
      appState.storeWeatherNavActive = false;
      appState.lastStoreListHash = targetHash;

      if (prevHash !== targetHash) {
        appState.suppressNextHashChange = true;
        var prevPath = prevHash.split("?")[0];
        var nextPath = targetHash.split("?")[0];
        var prevIsSearch = prevPath.indexOf("/search/") >= 0;
        var nextIsSearch = nextPath.indexOf("/search/") >= 0;
        if (prevIsSearch && nextIsSearch) {
          var baseUrl = window.location.href.split("#")[0];
          window.location.replace(baseUrl + targetHash);
        } else {
          window.location.hash = targetHash;
        }
      }
      closePdpView();
      setStoreCategory(appState.storeCategory);
    });
    document.getElementById("btn-clear-search").addEventListener("click", function () {
      resetStoreFiltersAndGoHome();
    });

    document.getElementById("btn-hero-director").addEventListener("click", function () {
      navigateTo("#/studio/film");
      setTimeout(function () {
        var mv = hydrateStudioVideo("studio-master-video");
        if (mv) {
          appState.showingCleanVideo = false;
          mv.src = "assets/video/the-last-loop-master.mp4";
          syncStudioVideoUi();
          mv.muted = false;
          mv.currentTime = 0;
          mv.play().catch(function () {});
        }
      }, 80);
    });

    document.getElementById("btn-play-master-sound").addEventListener("click", function () {
      var mv = hydrateStudioVideo("studio-master-video");
      if (mv) {
        var expectedSrc = appState.showingCleanVideo ? "assets/video/the-last-loop-clean.mp4" : "assets/video/the-last-loop-master.mp4";
        if (mv.getAttribute("src") !== expectedSrc) {
          mv.setAttribute("src", expectedSrc);
        }
        syncStudioVideoUi();
        mv.muted = false;
        mv.play().catch(function () {});
      }
    });

    document.getElementById("btn-switch-clean-video").addEventListener("click", function () {
      appState.showingCleanVideo = !appState.showingCleanVideo;
      var mv = hydrateStudioVideo("studio-master-video");
      if (mv) {
        var wasMuted = mv.muted;
        var nextSrc = appState.showingCleanVideo ? "assets/video/the-last-loop-clean.mp4" : "assets/video/the-last-loop-master.mp4";
        mv.setAttribute("src", nextSrc);
        mv.muted = wasMuted;
        mv.play().catch(function () {});
      }
      syncStudioVideoUi();
    });

    document.getElementById("btn-3d-turntable").addEventListener("click", function (e) {
      if (e.currentTarget.disabled || !window.Rockfish3DViewer.isWebGlActive()) {
        sync3dControlsUi();
        return;
      }
      appState.turntable3d = !appState.turntable3d;
      window.Rockfish3DViewer.setTurntable(appState.turntable3d);
      sync3dControlsUi();
    });
    document.getElementById("btn-3d-wireframe").addEventListener("click", function () {
      appState.wireframe3d = !appState.wireframe3d;
      window.Rockfish3DViewer.setWireframe(appState.wireframe3d);
      sync3dControlsUi();
    });

    document.getElementById("btn-close-drawer").addEventListener("click", closeDrawer);
    document.getElementById("global-drawer-backdrop").addEventListener("click", function (e) {
      if (e.target.id === "global-drawer-backdrop") closeDrawer();
    });

    var lastWasMobile = window.innerWidth <= 1024;
    window.addEventListener("resize", function () {
      var nowMobile = window.innerWidth <= 1024;
      if (nowMobile !== lastWasMobile) {
        lastWasMobile = nowMobile;
        hydrateHeroMedia();
      }
    });

    window.addEventListener("hashchange", function () {
      if (appState.suppressNextHashChange) {
        appState.suppressNextHashChange = false;
        return;
      }
      applyHashRoute(false);
    });
  }

  window.onRockfishWasmLog = function () {
    var logPre = document.getElementById("wasm-live-log");
    if (!logPre) return;
    var lines = ENGINES.getState().executionLog.slice(0, 14).map(function (it) {
      return "[" + it.ts.slice(11, 23) + "] " + it.engine + " :: " + it.fn + "(" + JSON.stringify(it.input) + ") => " + JSON.stringify(it.output);
    });
    logPre.textContent = lines.join("\n");
  };

  function bootstrap() {
    try { reconcileRestoredAdSessionOnLoad(); } catch (_) {}
    bindGlobalInteractions();
    initWalkthrough();
    initStudioSection();
    initOpsSection();
    renderStoreProducts();
    applyHashRoute();
    document.documentElement.classList.add("app-hydrated");
  }

  if (document.getElementById("global-drawer-backdrop")) {
    bootstrap();
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();
