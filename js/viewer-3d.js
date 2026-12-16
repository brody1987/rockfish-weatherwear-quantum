/* ==========================================================================
   LAZY-LOADED THREE.JS L0 DIGITAL SAMPLING VIEWER (§09, R15, R16)
   - Loads vendor scripts & embedded GLB bytes ONLY upon entering Studio Tab 05
   - Pre-probes WebGL context BEFORE THREE.WebGLRenderer so WebGL-disabled
     browsers emit 0 console errors and display Blender 5.2 Studio Render fallback!
   - Respects prefers-reduced-motion: reduce (auto-turntable disabled)
   ========================================================================== */
(function () {
  "use strict";

  var loadedScripts = {};
  function loadScriptOnce(src) {
    if (loadedScripts[src]) return loadedScripts[src];
    loadedScripts[src] = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = function () { resolve(); };
      s.onerror = function () {
        loadedScripts[src] = null;
        reject(new Error("Failed to load script: " + src));
      };
      document.head.appendChild(s);
    });
    return loadedScripts[src];
  }

  function b64ToArrayBuffer(b64) {
    var bin = atob(b64);
    var len = bin.length;
    var bytes = new Uint8Array(len);
    for (var i = 0; i < len; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes.buffer;
  }

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function probeWebGlAvailable() {
    if (window.__ROCKFISH_DISABLE_WEBGL) return false;
    try {
      var cv = document.createElement("canvas");
      var gl = cv.getContext("webgl2") || cv.getContext("webgl") || cv.getContext("experimental-webgl");
      return !!gl;
    } catch (_) {
      return false;
    }
  }

  var FALLBACK_SOLID_RENDERS = {
    "rf_trail_ecru_l0": "assets/studio/3d-renders/R_trail_ecru_blender_l0.webp",
    "rf_bella_combi_pink_l0": "assets/studio/3d-renders/Q_bella_combi_pink_blender_l0.webp",
    "seongsu_2f_concept_l0": "assets/studio/3d-renders/Seongsu2F_isometric_blender_l0.webp",
    "unit_cube_1m": "assets/studio/3d-renders/UnitCube_1m_solid_blender_l0.webp"
  };

  var FALLBACK_WIRE_RENDERS = {
    "rf_trail_ecru_l0": "assets/studio/3d-renders/R_trail_ecru_wireframe_l0.webp",
    "rf_bella_combi_pink_l0": "assets/studio/3d-renders/Q_bella_combi_pink_wireframe_l0.webp",
    "seongsu_2f_concept_l0": "assets/studio/3d-renders/Seongsu2F_isometric_wireframe_l0.webp",
    "unit_cube_1m": "assets/studio/3d-renders/UnitCube_1m_wireframe_l0.webp"
  };

  var FALLBACK_METRICS = {
    "rf_trail_ecru_l0": { dimsM: "0.363 × 0.209 × 0.224 m", ueCm: "36.3 × 22.4 × 20.9 cm", info: "20 meshes · 15,624 tris · 4 UV maps (2K)" },
    "rf_bella_combi_pink_l0": { dimsM: "0.274 × 0.057 × 0.279 m", ueCm: "27.4 × 27.9 × 5.7 cm", info: "28 meshes · 14,000 tris · 3 UV maps (2K)" },
    "seongsu_2f_concept_l0": { dimsM: "14.000 × 3.100 × 8.000 m", ueCm: "1400.0 × 800.0 × 310.0 cm", info: "11 meshes · 212 tris · 1 UV maps (2K)" },
    "unit_cube_1m": { dimsM: "1.000 × 1.000 × 1.000 m", ueCm: "100.0 × 100.0 × 100.0 cm", info: "1 meshes · 12 tris · 0 UV maps" }
  };

  var viewer = {
    initialized: false,
    webGlActive: false,
    lastFallbackCtx: null,
    scene: null,
    camera: null,
    renderer: null,
    controls: null,
    grid: null,
    currentRoot: null,
    wireframe: false,
    turntable: !prefersReducedMotion(),
    rafId: null
  };

  function renderStaticFallback(containerEl, statusEl, metricsEl, modelKey, reasonText) {
    viewer.webGlActive = false;
    viewer.lastFallbackCtx = {
      containerEl: containerEl,
      statusEl: statusEl,
      metricsEl: metricsEl,
      modelKey: modelKey,
      reasonText: reasonText
    };
    var existingCanvas = containerEl.querySelector("canvas");
    if (existingCanvas) existingCanvas.remove();
    var fbWrap = containerEl.querySelector(".webgl-static-fallback");
    if (!fbWrap) {
      fbWrap = document.createElement("div");
      fbWrap.className = "webgl-static-fallback";
      fbWrap.style.cssText = "position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;background:#ede9e0;text-align:center;";
      containerEl.appendChild(fbWrap);
    }
    var renderMap = viewer.wireframe ? FALLBACK_WIRE_RENDERS : FALLBACK_SOLID_RENDERS;
    var imgSrc = renderMap[modelKey] || renderMap["rf_bella_combi_pink_l0"];
    var modeLabel = viewer.wireframe ? "와이어프레임 토폴로지 정적 렌더" : "솔리드 스튜디오 정적 렌더";
    var fbImg = fbWrap.querySelector("img");
    var fbCap = fbWrap.querySelector(".webgl-fallback-cap");
    if (!fbImg || !fbCap) {
      fbWrap.innerHTML =
        "<img src='" + imgSrc + "' alt='" + modelKey + " Blender 5.2 " + modeLabel + "' style='max-height:78%;max-width:94%;object-fit:contain;border:1px solid #b9b2a5;background:#fff;'>" +
        "<div class='webgl-fallback-cap' style='margin-top:10px;font-size:12px;color:#222322;'></div>";
      fbImg = fbWrap.querySelector("img");
      fbCap = fbWrap.querySelector(".webgl-fallback-cap");
    } else {
      if (fbImg.getAttribute("src") !== imgSrc) {
        fbImg.setAttribute("src", imgSrc);
      }
      fbImg.setAttribute("alt", modelKey + " Blender 5.2 " + modeLabel);
    }
    fbCap.innerHTML = "<strong>WebGL 비활성 안전 폴백 (" + modeLabel + "):</strong> 실시간 자동 회전은 비활성화되며, 와이어프레임·솔리드 정적 검증 렌더 전환 및 UE 5.9 임포트 치수표를 제공합니다.";

    if (statusEl) {
      statusEl.textContent = (reasonText || "WebGL 비활성 환경 — Blender 5.2 정적 검증 렌더 및 UE 5.9 실측 임포트 치수 표시 중") + " [" + modeLabel + "]";
    }
    var fm = FALLBACK_METRICS[modelKey] || FALLBACK_METRICS["rf_bella_combi_pink_l0"];
    if (metricsEl) {
      metricsEl.innerHTML =
        "<div><strong>GLB 월드 외곽 치수 (폭X × 높이Y × 깊이Z):</strong> <span class='num'>" + fm.dimsM + "</span></div>" +
        "<div><strong>바닥 평면·높이 환산 (폭 × 깊이 × 높이 / UE 5.9 일치):</strong> <span class='num'>" + fm.ueCm + "</span></div>" +
        "<div><strong>메시 / 삼각형 / 텍스처:</strong> <span class='num'>" + fm.info + "</span></div>";
    }
  }

  async function ensureThreeStack() {
    if (window.THREE && window.THREE.GLTFLoader && window.ROCKFISH_GLB_B64) {
      return;
    }
    await loadScriptOnce("js/vendor/three.min.js");
    await loadScriptOnce("js/vendor/GLTFLoader.js");
    await loadScriptOnce("js/vendor/OrbitControls.js");
    await loadScriptOnce("js/glb-bundle.js");
  }

  async function mountAndLoad(containerEl, statusEl, metricsEl, modelId) {
    if (!containerEl) return;
    var modelKey = String(modelId || "rf_bella_combi_pink_l0").replace(/\.glb$/i, "");

    if (!probeWebGlAvailable()) {
      renderStaticFallback(containerEl, statusEl, metricsEl, modelKey, "WebGL 미지원/비활성 브라우저 — 오류 없이 Blender 5.2 스튜디오 렌더로 자동 전환됨");
      return;
    }

    try {
      if (statusEl) statusEl.textContent = "L0 디지털 샘플 번들 지연 로드 중…";
      await ensureThreeStack();

      var fbOld = containerEl.querySelector(".webgl-static-fallback");
      if (fbOld) fbOld.remove();

      if (!viewer.initialized) {
        var THREE = window.THREE;
        var w = containerEl.clientWidth || 640;
        var h = containerEl.clientHeight || 480;

        var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(w, h);
        renderer.outputEncoding = THREE.sRGBEncoding;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 0.92;
        renderer.setClearColor(0xede9e0, 1);

        var existingCanvas = containerEl.querySelector("canvas");
        if (existingCanvas) existingCanvas.remove();
        containerEl.appendChild(renderer.domElement);

        var scene = new THREE.Scene();
        var camera = new THREE.PerspectiveCamera(36, w / h, 0.01, 100);
        camera.position.set(0.42, 0.32, 0.52);

        var hemi = new THREE.HemisphereLight(0xfffaf0, 0xb8afa0, 0.65);
        scene.add(hemi);
        var dir1 = new THREE.DirectionalLight(0xfff5e4, 0.72);
        dir1.position.set(2.5, 4.0, 3.0);
        scene.add(dir1);
        var dir2 = new THREE.DirectionalLight(0xdce3ed, 0.32);
        dir2.position.set(-2.5, 1.8, -2.0);
        scene.add(dir2);

        var grid = new THREE.GridHelper(2.0, 20, 0x9e978b, 0xd4cec2);
        grid.position.y = 0;
        scene.add(grid);

        var controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.07;

        viewer.renderer = renderer;
        viewer.scene = scene;
        viewer.camera = camera;
        viewer.controls = controls;
        viewer.grid = grid;
        viewer.initialized = true;

        window.addEventListener("resize", function () {
          if (!viewer.renderer || !containerEl.clientWidth) return;
          var nw = containerEl.clientWidth;
          var nh = containerEl.clientHeight || 420;
          viewer.camera.aspect = nw / nh;
          viewer.camera.updateProjectionMatrix();
          viewer.renderer.setSize(nw, nh);
        });

        var animate = function () {
          viewer.rafId = requestAnimationFrame(animate);
          if (viewer.currentRoot && viewer.turntable) {
            viewer.currentRoot.rotation.y += 0.0045;
          }
          if (viewer.controls) viewer.controls.update();
          if (viewer.renderer && viewer.scene && viewer.camera) {
            viewer.renderer.render(viewer.scene, viewer.camera);
          }
        };
        animate();
      }

      await loadGlbModel(modelKey, statusEl, metricsEl);
      viewer.webGlActive = true;
      viewer.lastFallbackCtx = null;
    } catch (err) {
      renderStaticFallback(
        containerEl,
        statusEl,
        metricsEl,
        modelKey,
        "3D 뷰어 폴백 전환 완료 — Blender 5.2 검증 렌더 표시 중 (" + (err && err.message ? err.message : err) + ")"
      );
    }
  }

  function loadGlbModel(modelKey, statusEl, metricsEl) {
    return new Promise(function (resolve, reject) {
      var THREE = window.THREE;
      var map = window.ROCKFISH_GLB_B64 || {};
      var b64 = map[modelKey] || map[modelKey + ".glb"];
      if (!b64) {
        reject(new Error("GLB not found: " + modelKey));
        return;
      }
      var ab = b64ToArrayBuffer(b64);
      var loader = new THREE.GLTFLoader();
      loader.parse(
        ab,
        "",
        function (gltf) {
          if (viewer.currentRoot) {
            viewer.scene.remove(viewer.currentRoot);
          }
          var root = gltf.scene;
          var tris = 0;
          var meshes = 0;
          var texSet = {};
          root.traverse(function (node) {
            if (node.isMesh) {
              meshes++;
              if (node.geometry) {
                var idx = node.geometry.index;
                tris += idx ? idx.count / 3 : node.geometry.attributes.position.count / 3;
              }
              if (node.material) {
                node.material.wireframe = viewer.wireframe;
                if (node.material.map && node.material.map.uuid) {
                  texSet[node.material.map.uuid] = true;
                }
              }
            }
          });

          root.position.set(0, 0, 0);
          root.rotation.set(0, 0, 0);
          root.scale.set(1, 1, 1);
          root.updateMatrixWorld(true);

          var box = new THREE.Box3();
          var vTmp = new THREE.Vector3();
          root.traverse(function (node) {
            if (node.isMesh && node.geometry && node.geometry.attributes && node.geometry.attributes.position) {
              var posAttr = node.geometry.attributes.position;
              for (var vi = 0; vi < posAttr.count; vi++) {
                vTmp.fromBufferAttribute(posAttr, vi).applyMatrix4(node.matrixWorld);
                box.expandByPoint(vTmp);
              }
            }
          });
          if (box.isEmpty()) {
            box.setFromObject(root);
          }
          var size = new THREE.Vector3();
          var center = new THREE.Vector3();
          box.getSize(size);
          box.getCenter(center);

          root.position.x -= center.x;
          root.position.z -= center.z;
          root.position.y -= box.min.y;

          viewer.currentRoot = root;
          viewer.scene.add(root);

          var maxDim = Math.max(size.x, size.y, size.z, 0.1);
          viewer.grid.scale.setScalar(maxDim > 2.5 ? 8 : 1);
          viewer.camera.position.set(maxDim * 1.38, maxDim * 0.96, maxDim * 1.55);
          viewer.controls.target.set(0, size.y * 0.38, 0);
          viewer.controls.update();

          if (statusEl) {
            statusEl.textContent = "로드 완료 · " + modelKey + ".glb (L0 비례 연구 모델 · UV 텍스처 " + Object.keys(texSet).length + "종 포함)";
          }
          if (metricsEl) {
            metricsEl.innerHTML =
              "<div><strong>GLB 월드 외곽 치수 (폭X × 높이Y × 깊이Z):</strong> <span class='num'>" +
              size.x.toFixed(3) + " × " + size.y.toFixed(3) + " × " + size.z.toFixed(3) + " m</span></div>" +
              "<div><strong>바닥 평면·높이 환산 (폭 × 깊이 × 높이 / UE 5.9 일치):</strong> <span class='num'>" +
              (size.x * 100).toFixed(1) + " × " + (size.z * 100).toFixed(1) + " × " + (size.y * 100).toFixed(1) + " cm</span></div>" +
              "<div><strong>메시 / 삼각형 / 텍스처:</strong> <span class='num'>" +
              meshes + " meshes · " + Math.round(tris).toLocaleString() + " tris · " + Object.keys(texSet).length + " UV maps</span></div>";
          }
          resolve();
        },
        function (err) {
          reject(err);
        }
      );
    });
  }

  function setWireframe(flag) {
    viewer.wireframe = !!flag;
    if (!viewer.webGlActive && viewer.lastFallbackCtx) {
      var ctx = viewer.lastFallbackCtx;
      renderStaticFallback(ctx.containerEl, ctx.statusEl, ctx.metricsEl, ctx.modelKey, ctx.reasonText);
      return;
    }
    if (!viewer.currentRoot) return;
    viewer.currentRoot.traverse(function (n) {
      if (n.isMesh && n.material) n.material.wireframe = viewer.wireframe;
    });
    if (viewer.renderer && viewer.scene && viewer.camera) {
      viewer.renderer.render(viewer.scene, viewer.camera);
    }
  }

  function setTurntable(flag) {
    if (!viewer.webGlActive) {
      viewer.turntable = false;
      return;
    }
    var nextFlag = !!flag;
    var turnedOn = nextFlag && !viewer.turntable;
    viewer.turntable = nextFlag;
    if (turnedOn && viewer.currentRoot) {
      viewer.currentRoot.rotation.y += 0.14;
    }
    if (viewer.renderer && viewer.scene && viewer.camera) {
      viewer.renderer.render(viewer.scene, viewer.camera);
    }
  }

  function isTurntableActive() {
    return viewer.webGlActive && viewer.turntable;
  }

  function isWebGlActive() {
    return !!viewer.webGlActive;
  }

  window.Rockfish3DViewer = {
    mountAndLoad: mountAndLoad,
    setWireframe: setWireframe,
    setTurntable: setTurntable,
    isTurntableActive: isTurntableActive,
    isWebGlActive: isWebGlActive
  };
})();
