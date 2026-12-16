/* ==========================================================================
   BACK TO THE FUTURE 3D – PBR IBL Reflections, GLSL HDR Bloom, Skybox & PBR Maps
   ========================================================================== */
(function () {
    "use strict";

    function makeTex(w, h, fn, repeatX = 1, repeatY = 1) {
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        const ctx = c.getContext("2d");
        fn(ctx, w, h);
        const t = new THREE.CanvasTexture(c);
        if (repeatX > 1 || repeatY > 1) {
            t.wrapS = THREE.RepeatWrapping;
            t.wrapT = THREE.RepeatWrapping;
            t.repeat.set(repeatX, repeatY);
        }
        t.needsUpdate = true;
        return t;
    }

    // =========================================================================
    // 1. REAL-TIME PMREM ENVIRONMENT CUBEMAP (PBR Metallic & Wet Reflections!)
    // =========================================================================
    const envCache = {};

    function getEraEnvironment(renderer, eraKey = "night") {
        if (envCache[eraKey]) return envCache[eraKey];
        try {
            const pmrem = new THREE.PMREMGenerator(renderer);
            pmrem.compileEquirectangularShader();

            const envScene = new THREE.Scene();
            const presets = {
                night:   { sky: 0x0b1730, horiz: 0x38bdf8, warm: 0xf59e0b, strip1: 0xe0f2fe, strip2: 0xfbbf24 },
                storm:   { sky: 0x0d1b2e, horiz: 0x60a5fa, warm: 0x93c5fd, strip1: 0xdbeafe, strip2: 0x38bdf8 },
                neon:    { sky: 0x160936, horiz: 0xf472b6, warm: 0x38bdf8, strip1: 0xf472b6, strip2: 0x22d3ee },
                dystopia:{ sky: 0x200813, horiz: 0xfb7185, warm: 0xf59e0b, strip1: 0xf43f5e, strip2: 0xfbbf24 },
                west:    { sky: 0x7c2d12, horiz: 0xfdba74, warm: 0xfef08a, strip1: 0xfed7aa, strip2: 0xf97316 }
            };
            const p = presets[eraKey] || presets.night;

            // Sky dome inside reflection probe
            const dome = new THREE.Mesh(
                new THREE.SphereGeometry(40, 24, 16),
                new THREE.MeshBasicMaterial({ color: p.sky, side: THREE.BackSide })
            );
            envScene.add(dome);

            // Bright horizon band (creates crisp beltline reflection along DeLorean brushed steel!)
            const horizonRing = new THREE.Mesh(
                new THREE.CylinderGeometry(36, 36, 5.5, 32, 1, true),
                new THREE.MeshBasicMaterial({ color: p.horiz, side: THREE.BackSide })
            );
            horizonRing.position.y = 2.0;
            envScene.add(horizonRing);

            // Overhead studio softbox strips & streetlamp reflection cards
            const stripGeo = new THREE.PlaneGeometry(26, 4.5);
            const s1 = new THREE.Mesh(stripGeo, new THREE.MeshBasicMaterial({ color: p.strip1, side: THREE.DoubleSide }));
            s1.position.set(0, 22, 0);
            s1.rotation.x = Math.PI / 2;
            envScene.add(s1);

            [-16, 16].forEach((x, idx) => {
                const card = new THREE.Mesh(
                    new THREE.PlaneGeometry(32, 3.2),
                    new THREE.MeshBasicMaterial({ color: idx === 0 ? p.strip2 : p.warm, side: THREE.DoubleSide })
                );
                card.position.set(x, 10, 0);
                card.lookAt(0, 0, 0);
                envScene.add(card);
            });

            const rt = pmrem.fromScene(envScene, 0.035);
            pmrem.dispose();
            envCache[eraKey] = rt.texture;
            return rt.texture;
        } catch (_) {
            return null;
        }
    }

    // =========================================================================
    // 2. PROCEDURAL GLSL ATMOSPHERIC SKYBOX DOME (Stars, Clouds, Moon/Sun, Halo)
    // =========================================================================
    function createSkyDome() {
        const mat = new THREE.ShaderMaterial({
            side: THREE.BackSide,
            depthWrite: false,
            uniforms: {
                uTopColor: { value: new THREE.Color(0x030712) },
                uHorizonColor: { value: new THREE.Color(0x16284c) },
                uBottomColor: { value: new THREE.Color(0x050811) },
                uSunColor: { value: new THREE.Color(0xe0f2fe) },
                uSunDir: { value: new THREE.Vector3(0.25, 0.22, -0.94).normalize() },
                uStarIntensity: { value: 1.0 },
                uTime: { value: 0 }
            },
            vertexShader: `
                varying vec3 vWorldDir;
                void main() {
                    vWorldDir = normalize(position);
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,
            fragmentShader: `
                uniform vec3 uTopColor;
                uniform vec3 uHorizonColor;
                uniform vec3 uBottomColor;
                uniform vec3 uSunColor;
                uniform vec3 uSunDir;
                uniform float uStarIntensity;
                uniform float uTime;
                varying vec3 vWorldDir;

                float hash(vec2 p) {
                    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
                }

                float noise(vec2 p) {
                    vec2 i = floor(p);
                    vec2 f = fract(p);
                    f = f * f * (3.0 - 2.0 * f);
                    return mix(
                        mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
                        f.y
                    );
                }

                void main() {
                    vec3 d = normalize(vWorldDir);
                    float h = d.y;

                    // Multi-stop atmospheric gradient
                    vec3 col = h >= 0.0
                        ? mix(uHorizonColor, uTopColor, pow(clamp(h, 0.0, 1.0), 0.52))
                        : mix(uHorizonColor, uBottomColor, pow(clamp(-h * 3.0, 0.0, 1.0), 0.7));

                    // Subtle horizon mist & moving night cloud wisps
                    if (h > -0.05) {
                        vec2 uv = d.xz / (abs(h) + 0.18);
                        float c1 = noise(uv * 1.4 + vec2(uTime * 0.02, -uTime * 0.015));
                        float c2 = noise(uv * 3.1 - vec2(uTime * 0.03, 0.0));
                        float clouds = smoothstep(0.42, 0.88, c1 * 0.65 + c2 * 0.35);
                        float fade = smoothstep(-0.02, 0.25, h) * (1.0 - smoothstep(0.35, 0.9, h));
                        col += uHorizonColor * clouds * fade * 0.55;
                    }

                    // Crisp procedural stars
                    if (h > 0.04 && uStarIntensity > 0.01) {
                        vec2 suv = vec2(atan(d.z, d.x), asin(d.y)) * 58.0;
                        vec2 grid = floor(suv);
                        vec2 f = fract(suv) - 0.5;
                        float rnd = hash(grid);
                        if (rnd > 0.968) {
                            float dist = length(f);
                            float twinkle = 0.65 + 0.35 * sin(uTime * 3.2 + rnd * 90.0);
                            float star = smoothstep(0.18, 0.0, dist) * twinkle * smoothstep(0.04, 0.28, h);
                            col += vec3(0.88, 0.94, 1.0) * star * uStarIntensity * 1.4;
                        }
                    }

                    // Moon / Western Sun disc + atmospheric Mie halo
                    float sunDot = max(dot(d, normalize(uSunDir)), 0.0);
                    float disc = smoothstep(0.9975, 0.9992, sunDot);
                    float halo = pow(sunDot, 22.0) * 0.45 + pow(sunDot, 5.0) * 0.14;
                    col += uSunColor * (disc * 2.2 + halo);

                    gl_FragColor = vec4(col, 1.0);
                }
            `
        });

        const mesh = new THREE.Mesh(new THREE.SphereGeometry(250, 32, 20), mat);
        mesh.frustumCulled = false;
        return {
            mesh,
            setTheme(cfg) {
                mat.uniforms.uTopColor.value.setHex(cfg.top);
                mat.uniforms.uHorizonColor.value.setHex(cfg.horizon);
                mat.uniforms.uBottomColor.value.setHex(cfg.bottom);
                mat.uniforms.uSunColor.value.setHex(cfg.sun);
                mat.uniforms.uStarIntensity.value = cfg.stars;
            },
            update(time, camPos) {
                mat.uniforms.uTime.value = time;
                if (camPos) mesh.position.copy(camPos);
            }
        };
    }

    // =========================================================================
    // 3. MULTI-PASS HDR BLOOM + 88 MPH CHROMATIC WARP + ACES POST-PROCESSOR
    // =========================================================================
    function createPostProcessor(renderer, width, height) {
        let supported = true;
        let sceneRT, brightRT, blurRT1, blurRT2;
        let fsScene, fsCam, fsQuad;
        let extractMat, blurMat, compositeMat;

        try {
            const w = Math.max(2, Math.floor(width));
            const h = Math.max(2, Math.floor(height));
            const bw = Math.max(2, Math.floor(w / 2));
            const bh = Math.max(2, Math.floor(h / 2));

            const isWebGL2 = renderer.capabilities && renderer.capabilities.isWebGL2;
            const rtOpts = {
                type: THREE.HalfFloatType,
                minFilter: THREE.LinearFilter,
                magFilter: THREE.LinearFilter,
                format: THREE.RGBAFormat
            };

            sceneRT = new THREE.WebGLRenderTarget(w, h, Object.assign({ samples: isWebGL2 ? 4 : 0, depthBuffer: true }, rtOpts));
            brightRT = new THREE.WebGLRenderTarget(bw, bh, Object.assign({ depthBuffer: false }, rtOpts));
            blurRT1 = new THREE.WebGLRenderTarget(bw, bh, Object.assign({ depthBuffer: false }, rtOpts));
            blurRT2 = new THREE.WebGLRenderTarget(bw, bh, Object.assign({ depthBuffer: false }, rtOpts));

            fsScene = new THREE.Scene();
            fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

            const quadVert = `
                varying vec2 vUv;
                void main() {
                    vUv = uv;
                    gl_Position = vec4(position.xy, 0.0, 1.0);
                }
            `;

            extractMat = new THREE.ShaderMaterial({
                uniforms: {
                    tDiffuse: { value: null },
                    uThreshold: { value: 0.78 }
                },
                vertexShader: quadVert,
                fragmentShader: `
                    uniform sampler2D tDiffuse;
                    uniform float uThreshold;
                    varying vec2 vUv;
                    void main() {
                        vec3 c = texture2D(tDiffuse, vUv).rgb;
                        float lum = max(c.r, max(c.g, c.b));
                        float knee = smoothstep(uThreshold - 0.22, uThreshold + 0.35, lum);
                        gl_FragColor = vec4(c * knee, 1.0);
                    }
                `
            });

            blurMat = new THREE.ShaderMaterial({
                uniforms: {
                    tDiffuse: { value: null },
                    uDirection: { value: new THREE.Vector2(1, 0) },
                    uTexel: { value: new THREE.Vector2(1 / bw, 1 / bh) }
                },
                vertexShader: quadVert,
                fragmentShader: `
                    uniform sampler2D tDiffuse;
                    uniform vec2 uDirection;
                    uniform vec2 uTexel;
                    varying vec2 vUv;
                    void main() {
                        vec2 off1 = uDirection * uTexel * 1.38461538;
                        vec2 off2 = uDirection * uTexel * 3.23076923;
                        vec3 sum = texture2D(tDiffuse, vUv).rgb * 0.22702703;
                        sum += texture2D(tDiffuse, vUv + off1).rgb * 0.31621622;
                        sum += texture2D(tDiffuse, vUv - off1).rgb * 0.31621622;
                        sum += texture2D(tDiffuse, vUv + off2).rgb * 0.07027027;
                        sum += texture2D(tDiffuse, vUv - off2).rgb * 0.07027027;
                        gl_FragColor = vec4(sum, 1.0);
                    }
                `
            });

            compositeMat = new THREE.ShaderMaterial({
                uniforms: {
                    tScene: { value: null },
                    tBloom: { value: null },
                    uBloomStrength: { value: 0.85 },
                    uChromatic: { value: 0.0 },
                    uFlash: { value: 0.0 },
                    uTime: { value: 0.0 }
                },
                vertexShader: quadVert,
                fragmentShader: `
                    uniform sampler2D tScene;
                    uniform sampler2D tBloom;
                    uniform float uBloomStrength;
                    uniform float uChromatic;
                    uniform float uFlash;
                    uniform float uTime;
                    varying vec2 vUv;

                    vec3 acesFilm(vec3 x) {
                        const float a = 2.51;
                        const float b = 0.03;
                        const float c = 2.43;
                        const float d = 0.59;
                        const float e = 0.14;
                        return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
                    }

                    void main() {
                        vec2 centered = vUv - 0.5;
                        float rDist = length(centered);

                        // Radial chromatic aberration when approaching 88 MPH!
                        vec2 caOffset = centered * rDist * uChromatic * 0.045;
                        vec3 baseCol;
                        baseCol.r = texture2D(tScene, vUv + caOffset).r;
                        baseCol.g = texture2D(tScene, vUv).g;
                        baseCol.b = texture2D(tScene, vUv - caOffset).b;

                        vec3 bloomCol = texture2D(tBloom, vUv).rgb;
                        vec3 hdr = baseCol + bloomCol * uBloomStrength;

                        // Time-jump cyan/white plasma flash
                        hdr += vec3(0.45, 0.85, 1.0) * uFlash * 2.6;

                        // Exposure & ACES Filmic Tone Mapping
                        vec3 mapped = acesFilm(hdr * 1.12);

                        // Subtle cinema lens vignette
                        float vig = smoothstep(0.95, 0.28, rDist);
                        mapped *= mix(0.68, 1.0, vig);

                        // Linear to sRGB + micro dither to prevent night sky banding
                        mapped = pow(max(mapped, vec3(0.0)), vec3(1.0 / 2.2));
                        float grain = (fract(sin(dot(vUv * (uTime + 1.0), vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.012;
                        gl_FragColor = vec4(clamp(mapped + grain, 0.0, 1.0), 1.0);
                    }
                `
            });

            fsQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), extractMat);
            fsQuad.frustumCulled = false;
            fsScene.add(fsQuad);
        } catch (_) {
            supported = false;
        }

        return {
            setSize(w, h) {
                if (!supported) return;
                const sw = Math.max(2, Math.floor(w));
                const sh = Math.max(2, Math.floor(h));
                const bw = Math.max(2, Math.floor(sw / 2));
                const bh = Math.max(2, Math.floor(sh / 2));
                sceneRT.setSize(sw, sh);
                brightRT.setSize(bw, bh);
                blurRT1.setSize(bw, bh);
                blurRT2.setSize(bw, bh);
                blurMat.uniforms.uTexel.value.set(1 / bw, 1 / bh);
            },
            render(scene, camera, fx = {}) {
                if (!supported) {
                    renderer.render(scene, camera);
                    return;
                }
                const prevTone = renderer.toneMapping;
                renderer.toneMapping = THREE.NoToneMapping;

                // 1) Render 3D MSAA HDR scene
                renderer.setRenderTarget(sceneRT);
                renderer.render(scene, camera);

                // 2) Extract bright HDR highlights
                fsQuad.material = extractMat;
                extractMat.uniforms.tDiffuse.value = sceneRT.texture;
                renderer.setRenderTarget(brightRT);
                renderer.render(fsScene, fsCam);

                // 3) 2-iteration separable Gaussian blur (wide lush bloom)
                fsQuad.material = blurMat;
                for (let i = 0; i < 2; i++) {
                    blurMat.uniforms.tDiffuse.value = i === 0 ? brightRT.texture : blurRT2.texture;
                    blurMat.uniforms.uDirection.value.set(1.0 + i * 0.6, 0);
                    renderer.setRenderTarget(blurRT1);
                    renderer.render(fsScene, fsCam);

                    blurMat.uniforms.tDiffuse.value = blurRT1.texture;
                    blurMat.uniforms.uDirection.value.set(0, 1.0 + i * 0.6);
                    renderer.setRenderTarget(blurRT2);
                    renderer.render(fsScene, fsCam);
                }

                // 4) Final composite to screen
                fsQuad.material = compositeMat;
                compositeMat.uniforms.tScene.value = sceneRT.texture;
                compositeMat.uniforms.tBloom.value = blurRT2.texture;
                compositeMat.uniforms.uBloomStrength.value = fx.bloom !== undefined ? fx.bloom : 0.88;
                compositeMat.uniforms.uChromatic.value = fx.chromatic || 0.0;
                compositeMat.uniforms.uFlash.value = fx.flash || 0.0;
                compositeMat.uniforms.uTime.value = fx.time || 0.0;

                renderer.setRenderTarget(null);
                renderer.render(fsScene, fsCam);
                renderer.toneMapping = prevTone;
            }
        };
    }

    // =========================================================================
    // 4. HIGH-CRAFT PROCEDURAL PBR TEXTURES (Asphalt, Wet Puddles, Buildings)
    // =========================================================================
    let cachedAsphalt = null;
    function getAsphaltMaps() {
        if (cachedAsphalt) return cachedAsphalt;
        const colorMap = makeTex(512, 512, (ctx, w, h) => {
            ctx.fillStyle = "#1c2029";
            ctx.fillRect(0, 0, w, h);
            // Asphalt aggregate grain
            for (let i = 0; i < 6500; i++) {
                const v = 20 + Math.floor(Math.random() * 28);
                ctx.fillStyle = `rgb(${v},${v + 2},${v + 6})`;
                ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
            }
            // Subtle darker tire-wear tracks in the 3 lanes
            [115, 256, 397].forEach((lx) => {
                const g = ctx.createLinearGradient(lx - 45, 0, lx + 45, 0);
                g.addColorStop(0, "rgba(10,12,18,0)");
                g.addColorStop(0.3, "rgba(10,12,18,0.32)");
                g.addColorStop(0.5, "rgba(10,12,18,0.08)");
                g.addColorStop(0.7, "rgba(10,12,18,0.32)");
                g.addColorStop(1, "rgba(10,12,18,0)");
                ctx.fillStyle = g;
                ctx.fillRect(lx - 45, 0, 90, h);
            });
            // Road shoulder solid white lines
            ctx.fillStyle = "rgba(226,232,240,0.65)";
            ctx.fillRect(14, 0, 8, h);
            ctx.fillRect(w - 22, 0, 8, h);
        }, 1, 1);

        const wetRoughMap = makeTex(256, 256, (ctx, w, h) => {
            ctx.fillStyle = "#969696"; // medium roughness asphalt
            ctx.fillRect(0, 0, w, h);
            // Mirror-like dark puddles (low roughness = sharp puddle reflections!)
            for (let i = 0; i < 14; i++) {
                const px = 30 + Math.random() * (w - 60);
                const py = Math.random() * h;
                const r = 18 + Math.random() * 34;
                const g = ctx.createRadialGradient(px, py, 2, px, py, r);
                g.addColorStop(0, "#121212");
                g.addColorStop(0.75, "#282828");
                g.addColorStop(1, "rgba(150,150,150,0)");
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(px, py, r, 0, Math.PI * 2);
                ctx.fill();
            }
        }, 1, 1);

        cachedAsphalt = { colorMap, wetRoughMap };
        return cachedAsphalt;
    }

    const facadeCache = {};
    function getBuildingFacadeMap(style = "city") {
        if (facadeCache[style]) return facadeCache[style];
        facadeCache[style] = makeTex(256, 512, (ctx, w, h) => {
            const bg = style === "west" ? "#5c341d" : style === "dystopia" ? "#1c1018" : "#151d2b";
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, w, h);

            if (style === "west") {
                // Horizontal timber clapboard planks & Western windows
                for (let y = 0; y < h; y += 16) {
                    ctx.fillStyle = y % 32 === 0 ? "rgba(0,0,0,0.18)" : "rgba(255,200,150,0.06)";
                    ctx.fillRect(0, y, w, 2);
                }
                for (let r = 0; r < 3; r++) {
                    for (let c = 0; c < 3; c++) {
                        const lit = Math.random() > 0.35;
                        ctx.fillStyle = lit ? "#fbbf24" : "#29170c";
                        ctx.fillRect(28 + c * 74, 80 + r * 130, 44, 72);
                        ctx.strokeStyle = "#9a5b32";
                        ctx.lineWidth = 4;
                        ctx.strokeRect(28 + c * 74, 80 + r * 130, 44, 72);
                    }
                }
                return;
            }

            // Modern / 1955 / 2015 multi-story lit architectural facade
            const cols = 4;
            const rows = 8;
            const padX = 16;
            const padY = 20;
            const cellW = (w - padX * 2) / cols;
            const cellH = (h - padY * 2) / rows;

            for (let r = 0; r < rows; r++) {
                // Concrete floor spandrel
                ctx.fillStyle = "rgba(255,255,255,0.05)";
                ctx.fillRect(0, padY + r * cellH - 4, w, 3);
                for (let c = 0; c < cols; c++) {
                    const rnd = Math.random();
                    if (rnd > 0.38) {
                        if (style === "neon") {
                            ctx.fillStyle = rnd > 0.72 ? "#38bdf8" : rnd > 0.55 ? "#f472b6" : "#a78bfa";
                        } else if (style === "dystopia") {
                            ctx.fillStyle = rnd > 0.7 ? "#fb7185" : "#f59e0b";
                        } else {
                            ctx.fillStyle = rnd > 0.65 ? "#fef08a" : "#fed7aa";
                        }
                    } else {
                        ctx.fillStyle = "#090d16";
                    }
                    ctx.fillRect(padX + c * cellW + 6, padY + r * cellH + 6, cellW - 12, cellH - 14);
                }
            }
        });
        return facadeCache[style];
    }

    let desertRockMap = null;
    function getDesertRockTexture() {
        if (desertRockMap) return desertRockMap;
        desertRockMap = makeTex(256, 256, (ctx, w, h) => {
            const bands = ["#7c2d12", "#9a3412", "#b45309", "#78350f", "#a13d18", "#6b2710"];
            for (let y = 0; y < h; y++) {
                const idx = Math.floor((y / h) * bands.length * 3 + Math.sin(y * 0.08) * 1.5) % bands.length;
                ctx.fillStyle = bands[Math.abs(idx)];
                ctx.fillRect(0, y, w, 1);
            }
        });
        return desertRockMap;
    }

    window.BttfGfx = {
        getEraEnvironment,
        createSkyDome,
        createPostProcessor,
        getAsphaltMaps,
        getBuildingFacadeMap,
        getDesertRockTexture
    };
})();
