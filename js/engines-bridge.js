/* ==========================================================================
   ROCKFISH WASM C-ABI BRIDGE (Zero JS Math Duplication — §§12.8, 13.1–13.5)
   - Lazy-loads embedded Base64 WASM bundle on demand (file:/// & https:// parity)
   - Strict pre-ABI integer & signed i64 range validation (R04 & R07)
   - Reads exact UTF-8 i128 decimal strings from Rust JSON buffer (zero Number() loss)
   ========================================================================== */
(function () {
  "use strict";

  var I64_MIN = BigInt("-9223372036854775808");
  var I64_MAX = BigInt("9223372036854775807");

  var NON_NEGATIVE_PNL_KEYS = {
    sessions: "월 전체 세션 수",
    aov: "평균 주문금액(AOV)",
    outbound_cost: "출고 물류비",
    reverse_cost: "반품 회수 물류비",
    return_loss: "반품 손실비",
    lost_store_orders: "매장 결품 이탈 건수",
    remote_atp: "타점 여유 ATP",
    delivery_capacity: "일 배송 처리 상한",
    hotel_extra_cost: "호텔배송 추가 비용",
    monthly_run_cost: "월 추가 운영비",
    initial_build_cost: "파일럿 초기 구축비",
    old_saas_annual: "기존 SaaS 연간 비용",
    new_saas_tech_annual: "신규 기술 연간 비용",
    new_saas_labor_annual: "신규 운영 인력 연간 비용",
    saas_migration_cost: "SaaS 전환 일회성 비용"
  };

  var RATE_BP_KEYS = {
    eligible_bps: "대상 세션 비율(bp)",
    base_cvr_bps: "기준 전환율(bp)",
    cogs_bps: "매출원가율(bp)",
    pg_bps: "결제수수료율(bp)",
    return_bps: "기준 반품률(bp)",
    recovery_bps: "결품 회수율(bp)"
  };

  function decodeBase64ToBytes(b64) {
    var bin = atob(b64);
    var len = bin.length;
    var out = new Uint8Array(len);
    for (var i = 0; i < len; i++) {
      out[i] = bin.charCodeAt(i);
    }
    return out;
  }

  var bundlePromise = null;
  function ensureWasmBundleScript() {
    if (window.ROCKFISH_WASM_B64 && window.ROCKFISH_WASM_B64.finance && window.ROCKFISH_WASM_B64.store) {
      return Promise.resolve();
    }
    if (window.__ROCKFISH_BLOCK_WASM_BUNDLE) {
      return Promise.reject(new Error("WASM 번들 로드가 차단되었습니다 (번들 누락 시험 모드)."));
    }
    if (bundlePromise) return bundlePromise;
    bundlePromise = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "js/wasm-bundle.js";
      s.onload = function () {
        bundlePromise = null;
        if (window.ROCKFISH_WASM_B64 && window.ROCKFISH_WASM_B64.finance && window.ROCKFISH_WASM_B64.store) {
          resolve();
        } else {
          reject(new Error("js/wasm-bundle.js 로드 후 ROCKFISH_WASM_B64 데이터가 확인되지 않습니다."));
        }
      };
      s.onerror = function () {
        bundlePromise = null;
        reject(new Error("js/wasm-bundle.js 스크립트를 불러오지 못했습니다."));
      };
      document.head.appendChild(s);
    });
    return bundlePromise;
  }

  var state = {
    ready: false,
    initializing: null,
    error: null,
    financeExports: null,
    storeExports: null,
    executionLog: []
  };

  function logCall(engine, fnName, inputSummary, outputSummary) {
    var entry = {
      ts: new Date().toISOString(),
      engine: engine,
      fn: fnName,
      input: inputSummary,
      output: outputSummary
    };
    state.executionLog.unshift(entry);
    if (state.executionLog.length > 40) {
      state.executionLog.pop();
    }
    if (typeof window.onRockfishWasmLog === "function") {
      window.onRockfishWasmLog(entry);
    }
  }

  async function initEngines(forceRetry) {
    if (forceRetry) {
      state.ready = false;
      state.error = null;
      state.initializing = null;
    }
    if (state.ready && !window.__ROCKFISH_FORCE_WASM_ERROR) return state;
    if (state.initializing) return state.initializing;

    state.initializing = (async function () {
      try {
        if (window.__ROCKFISH_FORCE_WASM_ERROR) {
          throw new Error("강제 WASM 초기화 거부 상태 (__ROCKFISH_FORCE_WASM_ERROR)");
        }
        await ensureWasmBundleScript();
        var finBytes = decodeBase64ToBytes(window.ROCKFISH_WASM_B64.finance);
        var simBytes = decodeBase64ToBytes(window.ROCKFISH_WASM_B64.store);
        var finInst = await WebAssembly.instantiate(finBytes, {});
        var simInst = await WebAssembly.instantiate(simBytes, {});
        state.financeExports = finInst.instance.exports;
        state.storeExports = simInst.instance.exports;
        state.ready = true;
        state.error = null;
        state.initializing = null;
        return state;
      } catch (err) {
        state.ready = false;
        state.financeExports = null;
        state.storeExports = null;
        state.initializing = null;
        state.error = String(err && err.message ? err.message : err);
        throw err;
      }
    })();

    return state.initializing;
  }

  function parseStrictI64(rawVal, fieldKey, labelKo) {
    if (rawVal === null || rawVal === undefined) {
      throw new Error(labelKo + "(" + fieldKey + ") 값이 비어 있습니다.");
    }
    var str = typeof rawVal === "bigint" ? rawVal.toString() : String(rawVal).trim();
    if (str === "") {
      throw new Error(labelKo + "(" + fieldKey + ") 입력값이 비어 있거나 유효한 정수가 아닙니다.");
    }
    if (!/^-?\d+$/.test(str)) {
      throw new Error(labelKo + "(" + fieldKey + ") 입력값(\"" + str + "\")은 소수점·지수 표기가 없는 1단위 정수만 허용됩니다.");
    }
    var bi = BigInt(str);
    if (bi < I64_MIN || bi > I64_MAX) {
      throw new Error(
        labelKo + "(" + fieldKey + ") 입력값(" + str + ")이 WASM 64비트 부호 있는 정수 허용 범위(−9,223,372,036,854,775,808 ~ 9,223,372,036,854,775,807)를 초과하여 계산을 보류했습니다."
      );
    }
    if (Object.prototype.hasOwnProperty.call(NON_NEGATIVE_PNL_KEYS, fieldKey) && bi < 0n) {
      throw new Error(labelKo + "(" + fieldKey + ")에는 음수(" + str + ")를 입력할 수 없습니다.");
    }
    if (Object.prototype.hasOwnProperty.call(RATE_BP_KEYS, fieldKey) && (bi < 0n || bi > 10000n)) {
      throw new Error(labelKo + "(" + fieldKey + ") 비율은 0bp ~ 10,000bp(0% ~ 100%) 범위여야 합니다.");
    }
    return bi;
  }

  function validateAndParsePnlInput(params) {
    var labels = Object.assign({}, NON_NEGATIVE_PNL_KEYS, RATE_BP_KEYS, {
      delta_cvr_bps: "CVR 변화(bp)",
      delta_return_bps: "반품률 변화(bp)"
    });
    var orderedKeys = [
      "sessions", "eligible_bps", "base_cvr_bps", "delta_cvr_bps",
      "aov", "cogs_bps", "pg_bps", "return_bps", "delta_return_bps",
      "outbound_cost", "reverse_cost", "return_loss",
      "lost_store_orders", "recovery_bps", "remote_atp", "delivery_capacity", "hotel_extra_cost",
      "monthly_run_cost", "initial_build_cost",
      "old_saas_annual", "new_saas_tech_annual", "new_saas_labor_annual", "saas_migration_cost"
    ];
    var out = {};
    for (var i = 0; i < orderedKeys.length; i++) {
      var k = orderedKeys[i];
      out[k] = parseStrictI64(params[k], k, labels[k] || k);
    }
    var finalCvr = out.base_cvr_bps + out.delta_cvr_bps;
    if (finalCvr < 0n || finalCvr > 10000n) {
      throw new Error("적용 후 전환율(base_cvr_bps + delta_cvr_bps = " + finalCvr.toString() + "bp)이 0~10,000bp 범위를 벗어났습니다.");
    }
    var finalRet = out.return_bps + out.delta_return_bps;
    if (finalRet < 0n || finalRet > 10000n) {
      throw new Error("적용 후 반품률(return_bps + delta_return_bps = " + finalRet.toString() + "bp)이 0~10,000bp 범위를 벗어났습니다.");
    }
    out.saas_enabled = params.saas_enabled ? 1 : 0;
    return out;
  }

  var utf8Decoder = typeof TextDecoder !== "undefined" ? new TextDecoder("utf-8") : null;

  function formatScaledX100Exact(decStr) {
    var bi = BigInt(decStr);
    var neg = bi < 0n;
    var abs = neg ? -bi : bi;
    var whole = (abs / 100n).toString();
    var frac = (abs % 100n).toString().padStart(2, "0");
    return (neg ? "-" : "") + whole + "." + frac;
  }

  function computePilotPnl(params, silentLog) {
    if (!state.ready || window.__ROCKFISH_FORCE_WASM_ERROR) {
      throw new Error(state.error || "Rust WASM 엔진이 초기화되지 않아 손익 계산을 보류했습니다.");
    }
    var v = validateAndParsePnlInput(params);
    var ex = state.financeExports;
    var rc = ex.compute_pilot_pnl(
      v.sessions, v.eligible_bps, v.base_cvr_bps, v.delta_cvr_bps,
      v.aov, v.cogs_bps, v.pg_bps, v.return_bps, v.delta_return_bps,
      v.outbound_cost, v.reverse_cost, v.return_loss,
      v.lost_store_orders, v.recovery_bps, v.remote_atp, v.delivery_capacity, v.hotel_extra_cost,
      v.monthly_run_cost, v.initial_build_cost,
      v.old_saas_annual, v.new_saas_tech_annual, v.new_saas_labor_annual, v.saas_migration_cost,
      v.saas_enabled
    );
    if (rc !== 0) {
      var reason = rc === -1 ? "음수 입력 거절(rc=-1)" : (rc === -2 ? "비율 범위 위반(rc=-2)" : "128비트 연산 오버플로(rc=-3)");
      throw new Error("Rust WASM 엔진이 입력값을 거절했습니다: " + reason);
    }

    var jPtr = ex.get_pnl_json_ptr();
    var jLen = ex.get_pnl_json_len();
    var rawBytes = new Uint8Array(ex.memory.buffer, jPtr, jLen);
    var jsonText = utf8Decoder ? utf8Decoder.decode(rawBytes) : String.fromCharCode.apply(null, rawBytes);
    var parsed = JSON.parse(jsonText);

    var nullReason = parsed.paybackNullReason || null;
    var nullReasonKo = nullReason === "ZERO_RECURRING_DENOMINATOR"
      ? "연간 경상 손익 분모 0원"
      : (nullReason === "NEGATIVE_RECURRING_RESULT" ? "연간 경상 손익 적자" : null);

    var res = {
      engine: "finance-rust",
      version: "1.2.0",
      evidenceType: "SIMULATION",
      onlineAnnualCm: parsed.onlineAnnualCm,
      storeAnnualCm: parsed.storeAnnualCm,
      saasRecurring: parsed.saasRecurring,
      annualCmTotal: parsed.annualCmTotal,
      annualRunCost: parsed.annualRunCost,
      annualRecurringResult: parsed.annualRecurringResult,
      upfrontTotal: parsed.upfrontTotal,
      firstYearResult: parsed.firstYearResult,
      paybackMonths: parsed.paybackMonths,
      paybackNullReason: nullReason,
      paybackNullReasonKo: nullReasonKo,
      unitCmBase: formatScaledX100Exact(parsed.unitCmBaseX100),
      unitCmNew: formatScaledX100Exact(parsed.unitCmNewX100),
      incNetRevenue: parsed.incNetRevenue,
      warnings: v.saas_enabled
        ? ["ASSUMPTION_BASED", "SAAS_SCENARIO_ENABLED", "NOT_COMPANY_ACTUALS"]
        : ["ASSUMPTION_BASED", "SAAS_EXCLUDED", "NOT_COMPANY_ACTUALS"]
    };

    if (!silentLog) {
      logCall("finance-rust (i128 WASM)", "compute_pilot_pnl", {
        sessions: v.sessions.toString(),
        delta_cvr_bps: v.delta_cvr_bps.toString(),
        delta_return_bps: v.delta_return_bps.toString(),
        recovery_bps: v.recovery_bps.toString(),
        saas_enabled: !!v.saas_enabled
      }, {
        firstYearResult: res.firstYearResult,
        annualRecurringResult: res.annualRecurringResult,
        paybackMonths: res.paybackMonths
      });
    }
    return res;
  }

  function parseAdFieldI64(obj, key) {
    if (!obj || typeof obj !== "object" || !(key in obj)) {
      throw new Error("compute_ad_contribution 누락값 오류: " + key + " 필드가 없습니다.");
    }
    var v = obj[key];
    if (v === null || v === undefined || typeof v === "boolean") {
      throw new Error("compute_ad_contribution 누락값 오류: " + key + " 값이 비어 있습니다.");
    }
    var bi;
    if (typeof v === "bigint") {
      bi = v;
    } else if (typeof v === "number") {
      if (!Number.isFinite(v) || Math.floor(v) !== v || !Number.isSafeInteger(v)) {
        throw new Error("compute_ad_contribution 비정수/범위 오류: " + key + "=" + String(v));
      }
      bi = BigInt(v);
    } else if (typeof v === "string") {
      var s = v.trim();
      if (!s || !/^[+-]?\d+$/.test(s)) {
        throw new Error("compute_ad_contribution 형식 오류: " + key + "=\"" + s + "\"");
      }
      bi = BigInt(s);
    } else {
      throw new Error("compute_ad_contribution 형식 오류: " + key);
    }
    if (bi < I64_MIN || bi > I64_MAX) {
      throw new Error("compute_ad_contribution i64 범위 초과: " + key);
    }
    return bi;
  }

  function computeAdContribution(p) {
    if (!state.ready || window.__ROCKFISH_FORCE_WASM_ERROR) {
      throw new Error(state.error || "Rust WASM 엔진이 초기화되지 않아 광고 공헌이익 계산을 보류했습니다.");
    }
    if (!p || typeof p.scopeMatched !== "boolean") {
      throw new Error("compute_ad_contribution 집계범위(scopeMatched) 누락 오류");
    }
    var paidBi = parseAdFieldI64(p, "paidSales");
    var refBi = parseAdFieldI64(p, "refunds");
    var adBi = parseAdFieldI64(p, "adSpend");
    var cogsBi = parseAdFieldI64(p, "cogs");
    var pgBi = parseAdFieldI64(p, "pgCost");
    var outBi = parseAdFieldI64(p, "outboundCost");
    var retBi = parseAdFieldI64(p, "returnCost");
    var ex = state.financeExports;
    var rc = ex.compute_ad_contribution(
      paidBi,
      refBi,
      adBi,
      cogsBi,
      pgBi,
      outBi,
      retBi,
      p.scopeMatched ? 1 : 0
    );
    if (rc !== 0) {
      throw new Error("compute_ad_contribution 입력 오류 (rc=" + rc + ")");
    }
    var buf = new BigInt64Array(ex.memory.buffer, ex.get_ad_out_ptr(), 5);
    var status = Number(buf[4]);
    var roasX100 = Number(buf[3]);
    return {
      netSalesStr: buf[0].toString(),
      cmBeforeAdsStr: buf[1].toString(),
      cmAfterAdsStr: buf[2].toString(),
      breakEvenRoasPct: (status === 0 && roasX100 >= 0) ? (roasX100 / 100).toFixed(1) + "%" : null,
      holdReason: status === 1 ? "산출 보류 (집계 범위 불일치)" : (status === 2 ? "산출 불가 (공헌이익 ≤ 0)" : null),
      status: status
    };
  }

  function computeMdOrder(p, silentLog) {
    if (!state.ready || window.__ROCKFISH_FORCE_WASM_ERROR) {
      throw new Error(state.error || "Rust WASM 엔진이 초기화되지 않아 발주량 계산을 보류했습니다.");
    }
    var ex = state.financeExports;
    var rc = ex.compute_md_order(
      Number(p.base_demand),
      Number(p.lead_time_days) | 0,
      Number(p.review_days) | 0,
      Number(p.rain_days) | 0,
      Number(p.rain_prob),
      Number(p.rain_beta),
      Number(p.feels_like_c),
      Number(p.cold_beta),
      Number(p.daily_sigma),
      Number(p.z_value),
      BigInt(Math.round(p.on_hand)),
      BigInt(Math.round(p.reserved)),
      BigInt(Math.round(p.confirmed_inbound)),
      BigInt(Math.round(p.moq)),
      BigInt(Math.round(p.pack)),
      Number(p.promo_factor)
    );
    if (Number(rc) < 0) {
      throw new Error("compute_md_order 음수/범위 오류");
    }
    var ptr = ex.get_md_out_ptr();
    var buf = new BigInt64Array(ex.memory.buffer, ptr, 6);
    var res = {
      expectedDemand: formatScaledX100Exact(buf[5].toString()),
      expectedDemandX100: Number(buf[5]),
      safetyStock: Number(buf[1]),
      inventoryPosition: Number(buf[2]),
      rawNeed: Number(buf[3]),
      orderQty: Number(buf[4])
    };
    if (!silentLog) {
      logCall("finance-rust (WASM)", "compute_md_order", {
        base_demand: Number(p.base_demand).toFixed(2),
        rain_days: p.rain_days,
        rain_prob: p.rain_prob
      }, {
        expectedDemand: res.expectedDemand,
        orderQty: res.orderQty
      });
    }
    return res;
  }

  function computeWeatherScore(weatherMatch, availSizeRatio, edPriority, userAffinity) {
    if (!state.ready || window.__ROCKFISH_FORCE_WASM_ERROR) {
      return 0.45 * Number(weatherMatch) + 0.25 * Number(availSizeRatio) + 0.20 * Number(edPriority) + 0.10 * Number(userAffinity);
    }
    return state.financeExports.compute_weather_edit_score(
      Number(weatherMatch),
      Number(availSizeRatio),
      Number(edPriority),
      Number(userAffinity)
    );
  }

  function parseExactFxRate(fxRateRaw, isPer100Unit) {
    var rawStr = "";
    if (typeof fxRateRaw === "number") {
      if (!Number.isFinite(fxRateRaw) || fxRateRaw <= 0) return null;
      rawStr = String(fxRateRaw);
    } else if (typeof fxRateRaw === "string") {
      rawStr = fxRateRaw.trim();
      if (!rawStr) return null;
    } else {
      return null;
    }
    var m = /^(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(rawStr);
    if (!m) return null;
    var digits = m[1] + (m[2] || "");
    var exp = m[3] ? parseInt(m[3], 10) : 0;
    if (!Number.isSafeInteger(exp) || exp < -30 || exp > 30) return null;
    var negExp = (m[2] || "").length - exp;
    var numStr;
    var decPlaces;
    if (negExp <= 0) {
      if (-negExp > 20) return null;
      numStr = (digits + "0".repeat(-negExp)).replace(/^0+(?=\d)/, "");
      decPlaces = 0;
    } else {
      var padLen = negExp - digits.length;
      var padded = padLen >= 0 ? ("0".repeat(padLen + 1) + digits) : digits;
      var cutIdx = padded.length - negExp;
      var wPart = padded.slice(0, cutIdx).replace(/^0+(?=\d)/, "") || "0";
      var fPart = padded.slice(cutIdx).replace(/0+$/, "");
      numStr = (wPart + fPart).replace(/^0+(?=\d)/, "") || "0";
      decPlaces = fPart.length;
    }
    if (decPlaces > 8) return null;
    var rateNumBi = BigInt(numStr);
    if (rateNumBi <= 0n || rateNumBi > I64_MAX) {
      return null;
    }
    return {
      rateNumBi: rateNumBi,
      rateScaleDecimals: decPlaces + (isPer100Unit ? 2 : 0)
    };
  }

  function convertFxToKrw(localMinorStr, minorDecimals, fxRateRaw, isPer100Unit) {
    if (!state.ready || window.__ROCKFISH_FORCE_WASM_ERROR) {
      throw new Error(state.error || "Rust WASM 엔진 미초기화");
    }
    if (typeof minorDecimals !== "number" || !Number.isSafeInteger(minorDecimals) || minorDecimals < 0 || minorDecimals > 6) {
      return null;
    }
    if (isPer100Unit !== undefined && typeof isPer100Unit !== "boolean") {
      return null;
    }
    if (localMinorStr === null || localMinorStr === undefined || typeof localMinorStr === "boolean" || typeof localMinorStr === "object") {
      return null;
    }
    if (typeof localMinorStr === "number" && (!Number.isSafeInteger(localMinorStr) || localMinorStr <= 0)) {
      return null;
    }
    var minorRaw = typeof localMinorStr === "bigint" ? localMinorStr.toString() : String(localMinorStr).trim();
    if (!minorRaw || !/^[1-9]\d*$/.test(minorRaw)) {
      return null;
    }
    var minorBi = BigInt(minorRaw);
    if (minorBi <= 0n || minorBi > I64_MAX) {
      return null;
    }
    var parsedRate = parseExactFxRate(fxRateRaw, isPer100Unit === true);
    if (!parsedRate) {
      return null;
    }
    var totalScale = minorDecimals + parsedRate.rateScaleDecimals;
    if (totalScale < 0 || totalScale > 18) {
      return null;
    }
    var out = state.financeExports.convert_fx_scaled_to_krw(
      minorBi,
      totalScale,
      parsedRate.rateNumBi
    );
    if (out < 0n) return null;
    return out.toString();
  }

  function runDiscreteStoreSim(p, silentLog) {
    if (!state.ready || window.__ROCKFISH_FORCE_WASM_ERROR) {
      throw new Error(state.error || "C++20 WASM 엔진이 초기화되지 않아 매장 대기열 시뮬레이션을 보류했습니다.");
    }
    var ex = state.storeExports;
    var rc = ex.run_discrete_store_sim(
      Number(p.visitors_per_hour) | 0,
      Number(p.staff_count) | 0,
      Number(p.service_seconds) | 0,
      Number(p.patience_seconds) | 0,
      Number(p.max_queue) | 0,
      Number(p.walk_seconds) | 0
    );
    if (rc < 0) {
      throw new Error("C++20 run_discrete_store_sim 입력 범위 오류");
    }
    var ptr = ex.get_store_summary_ptr();
    var s = new Int32Array(ex.memory.buffer, ptr, 12);
    var res = {
      totalVisitors: s[0],
      admitted: s[1],
      rejectedCapacity: s[2],
      rejectedWait: s[3],
      medianWaitSec: s[4],
      p95WaitSec: s[5],
      completedWithin1h: s[6],
      lastFinishSec: s[7],
      staffCount: s[9],
      checksumU32: s[10] >>> 0,
      lastExitSec: s[11]
    };
    if (!silentLog) {
      logCall("store-cpp20 (WASM)", "run_discrete_store_sim", {
        visitors: p.visitors_per_hour,
        staff: p.staff_count,
        service_s: p.service_seconds
      }, {
        admitted: res.admitted,
        rejectedWait: res.rejectedWait,
        lastFinishSec: res.lastFinishSec,
        lastExitSec: res.lastExitSec
      });
    }
    return res;
  }

  function runQueueBenchmarkLive(nEvents, warmups, reps) {
    if (!state.ready || window.__ROCKFISH_FORCE_WASM_ERROR) {
      throw new Error(state.error || "C++20 WASM 엔진이 초기화되지 않았습니다.");
    }
    var ex = state.storeExports;
    for (var w = 0; w < warmups; w++) {
      ex.run_discrete_queue_benchmark(nEvents | 0, 65, 2, 180, 300, 6, 12);
    }
    var samples = [];
    for (var r = 0; r < reps; r++) {
      var t0 = performance.now();
      ex.run_discrete_queue_benchmark(nEvents | 0, 65, 2, 180, 300, 6, 12);
      samples.push(Number((performance.now() - t0).toFixed(4)));
    }
    var s = new Int32Array(ex.memory.buffer, ex.get_store_summary_ptr(), 12);
    var sorted = samples.slice().sort(function (a, b) { return a - b; });
    var p95Idx = Math.floor((reps * 95 + 99) / 100) - 1;
    return {
      nEvents: nEvents,
      warmups: warmups,
      reps: reps,
      admitted: s[1],
      rejectedWait: s[3],
      medianWaitSec: s[4],
      p95WaitSec: s[5],
      checksumU32: s[10] >>> 0,
      medianMs: sorted[Math.floor(reps / 2)],
      p95Ms: sorted[p95Idx],
      samplesMs: samples
    };
  }

  function computeHotelEta(p) {
    if (!state.ready || window.__ROCKFISH_FORCE_WASM_ERROR) {
      throw new Error(state.error || "C++20 WASM 엔진이 초기화되지 않아 예상 도착 시각 계산을 보류했습니다.");
    }
    var etaSec = state.storeExports.compute_hotel_delivery_eta(
      Number(p.service_finish_sec) | 0,
      Number(p.picking_sec) | 0,
      Number(p.courier_available_sec) | 0,
      Number(p.route_distance_m) | 0,
      Number(p.effective_speed_mps) | 0,
      Number(p.handover_sec) | 0
    );
    if (etaSec < 0) {
      throw new Error("유효하지 않은 거리/시각 입력으로 ETA 계산이 거절되었습니다.");
    }
    logCall("store-cpp20 (WASM)", "compute_hotel_delivery_eta", {
      finish_sec: p.service_finish_sec,
      dist_m: p.route_distance_m
    }, { etaSec: etaSec });
    return etaSec;
  }

  function sampleSpatialSnapshots(clockSec) {
    if (!state.ready || window.__ROCKFISH_FORCE_WASM_ERROR) return [];
    var ex = state.storeExports;
    ex.update_spatial_snapshots(Number(clockSec));
    var count = ex.get_simulated_visitor_count();
    var ptr = ex.get_live_snapshots_ptr();
    var view = new DataView(ex.memory.buffer, ptr, count * 16);
    var agents = [];
    for (var i = 0; i < count; i++) {
      var off = i * 16;
      agents.push({
        id: i,
        x_m: view.getFloat32(off, true),
        y_m: view.getFloat32(off + 4, true),
        phase: view.getInt32(off + 8, true),
        wait_sec: view.getInt32(off + 12, true)
      });
    }
    return agents;
  }

  window.RockfishEngines = {
    init: initEngines,
    getState: function () {
      return {
        ready: state.ready && !window.__ROCKFISH_FORCE_WASM_ERROR,
        error: window.__ROCKFISH_FORCE_WASM_ERROR ? "강제 WASM 초기화 거부 상태" : state.error,
        executionLog: state.executionLog
      };
    },
    parseStrictI64: parseStrictI64,
    computePilotPnl: computePilotPnl,
    computeAdContribution: computeAdContribution,
    computeMdOrder: computeMdOrder,
    computeWeatherScore: computeWeatherScore,
    convertFxToKrw: convertFxToKrw,
    runDiscreteStoreSim: runDiscreteStoreSim,
    runQueueBenchmarkLive: runQueueBenchmarkLive,
    computeHotelEta: computeHotelEta,
    sampleSpatialSnapshots: sampleSpatialSnapshots
  };
})();
