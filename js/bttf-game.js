/* ==========================================================================
   BACK TO THE FUTURE 3D – Main Three.js Engine, PBR Worlds, Cutscenes & Showroom
   ========================================================================== */
(function () {
    "use strict";
    if (window.Bttf3DInitialized) return;
    window.Bttf3DInitialized = true;

    const ACTS = [
        {
            id: 1,
            eraCode: "1985",
            envKey: "night",
            film: "Návrat do budoucnosti I",
            title: "1985: Twin Pines Mall",
            destTime: "NOV 05 1955 01:20",
            presTime: "OCT 26 1985 01:35",
            lastTime: "OCT 26 1985 01:20",
            skyTheme: { top: 0x030712, horizon: 0x162647, bottom: 0x050811, sun: 0xdbeafe, stars: 1.0 },
            fogHex: 0x0a1224,
            groundHex: 0x0d1320,
            stripeHex: 0xfacc15,
            mode: "road",
            targetCharge: 100,
            chargePerPickup: 8,
            pickupLabel: "Plutoniové články",
            pickupHex: 0x4ade80,
            baseSpeed: 44,
            landmarkType: "mall",
            docVariant: "doc_1985",
            dialogues: [
                { speaker: "Dr. Emmett Brown", text: "Marty! Pokud moje výpočty nelžou, jakmile tenhle nerezový vůz dosáhne 88 mil za hodinu, uvidíš něco vážného." },
                { speaker: "Marty McFly", text: "Počkej, Docu... ty jsi postavil stroj času... z DeLoreanu?! Pozor, na vjezdu k Twin Pines Mall jsou Libyjci!" },
                { speaker: "Dr. Emmett Brown", text: "Našli mě! Naskoč dovnitř, posbírej zbylé články plutonia na parkovišti, vyhni se jejich dodávce a vytoč to na 88 MPH!" }
            ]
        },
        {
            id: 2,
            eraCode: "1955",
            envKey: "storm",
            film: "Návrat do budoucnosti I",
            title: "1955: Náměstí & Hodinová věž",
            destTime: "OCT 26 1985 01:24",
            presTime: "NOV 12 1955 22:04",
            lastTime: "OCT 26 1985 01:35",
            skyTheme: { top: 0x050b16, horizon: 0x1e3354, bottom: 0x070b12, sun: 0x93c5fd, stars: 0.2 },
            fogHex: 0x101c2e,
            groundHex: 0x0d1517,
            stripeHex: 0xe2e8f0,
            mode: "road",
            weather: "storm",
            targetCharge: 100,
            chargePerPickup: 7,
            pickupLabel: "Měděné cívky (1.21 GW)",
            pickupHex: 0x38bdf8,
            baseSpeed: 46,
            landmarkType: "clocktower",
            docVariant: "doc_1985",
            dialogues: [
                { speaker: "Dr. Emmett Brown (1955)", text: "1.21 gigawattu! Jediný zdroj schopný vygenerovat takový výkon je blesk – a přesně ve 22:04 udeří do Hodinové věže!" },
                { speaker: "Marty McFly", text: "A co Biff? Pořád mě nahání ve svém černém Fordu po celém Hill Valley!" },
                { speaker: "Dr. Emmett Brown (1955)", text: "Namontoval jsem na DeLorean bleskosvodný hák. Posbírej po mokré třídě kondenzátorové cívky, setřes Biffa a pod drátem u věže tref přesně 88 MPH!" }
            ]
        },
        {
            id: 3,
            eraCode: "2015",
            envKey: "neon",
            film: "Návrat do budoucnosti II",
            title: "2015: Nebeská dálnice Hill Valley",
            destTime: "OCT 26 1985 09:00",
            presTime: "OCT 21 2015 16:29",
            lastTime: "NOV 12 1955 22:04",
            skyTheme: { top: 0x09041c, horizon: 0x3b1366, bottom: 0x080314, sun: 0xf472b6, stars: 0.7 },
            fogHex: 0x1b0b38,
            groundHex: 0x070312,
            stripeHex: 0xf472b6,
            mode: "hover",
            targetCharge: 100,
            chargePerPickup: 6.5,
            pickupLabel: "Palivo Mr. Fusion",
            pickupHex: 0xf472b6,
            baseSpeed: 50,
            landmarkType: "skyway",
            docVariant: "doc_2015",
            dialogues: [
                { speaker: "Marty McFly", text: "Silnice? Docu, tady přece není dost místa na rozjezd!" },
                { speaker: "Dr. Emmett Brown (2015)", text: "Silnice? Tam, kam jedeme, žádné silnice nepotřebujeme! Provedl jsem hover-konverzi a plutoniový reaktor nahradil jednotkou Mr. Fusion." },
                { speaker: "Dr. Emmett Brown (2015)", text: "Pomocí W a S teď ovládáš výšku letu v nebeském koridoru! Doplň palivo do Mr. Fusion mezi létajícími taxíky a policejními spinnery a naber 88 MPH." }
            ]
        },
        {
            id: 4,
            eraCode: "1985A",
            envKey: "dystopia",
            film: "Návrat do budoucnosti II",
            title: "1985A: Biff's Pleasure Palace",
            destTime: "NOV 12 1955 06:00",
            presTime: "OCT 26 1985 21:15",
            lastTime: "OCT 21 2015 16:29",
            skyTheme: { top: 0x12040a, horizon: 0x450d22, bottom: 0x0c0307, sun: 0xfb7185, stars: 0.35 },
            fogHex: 0x240813,
            groundHex: 0x12090d,
            stripeHex: 0xfb7185,
            mode: "road",
            targetCharge: 100,
            chargePerPickup: 6.5,
            pickupLabel: "Stabilizace obvodů",
            pickupHex: 0xfbbf24,
            baseSpeed: 52,
            landmarkType: "casino",
            docVariant: "doc_2015",
            dialogues: [
                { speaker: "Marty McFly", text: "Co se to stalo s Hill Valley?! Všude hoří vraky a místo soudu stojí 27patrové kasino Biff's Pleasure Palace!" },
                { speaker: "Dr. Emmett Brown", text: "Starý Biff v roce 2015 ukradl DeLorean a předal svému mladšímu já Sportovní almanach dne 12. listopadu 1955! Vytvořil tuhle alternativní realitu 1985A." },
                { speaker: "Dr. Emmett Brown", text: "Navíc nám zkratují časové obvody a přeskakují na rok 1885. Probojuj se přes zátarasy BiffCo, stabilizuj obvody a skoč zpátky do roku 1955!" }
            ]
        },
        {
            id: 5,
            eraCode: "1955_2",
            envKey: "storm",
            film: "Návrat do budoucnosti II",
            title: "1955: Tunel River Road (Hoverboard)",
            destTime: "SEP 02 1885 08:00",
            presTime: "NOV 12 1955 18:38",
            lastTime: "OCT 26 1985 21:15",
            skyTheme: { top: 0x090e1a, horizon: 0x26211c, bottom: 0x0c0a09, sun: 0xfbbf24, stars: 0.1 },
            fogHex: 0x1f1b16,
            groundHex: 0x181615,
            stripeHex: 0xfacc15,
            mode: "hoverboard",
            weather: "storm",
            targetCharge: 100,
            chargePerPickup: 6,
            pickupLabel: "Dosah na Almanach",
            pickupHex: 0xec4899,
            baseSpeed: 48,
            landmarkType: "tunnel",
            docVariant: "doc_2015",
            dialogues: [
                { speaker: "Marty McFly", text: "Biff vjel se Sportovním almanachem do tunelu River Road! Beru si ten růžový Mattel Hoverboard z roku 2015!" },
                { speaker: "Dr. Emmett Brown", text: "Drž se v aerodynamickém závěsu přímo za Biffovým Fordem a sbírej impulsy zrychlení v tunelu, dokud mu Almanach nevytrhneš z ruky!" },
                { speaker: "Marty McFly", text: "Rozumím! A na konci tunelu mě vyzvedni na laně pod DeLoreanem, než mě Biff přimáčkne!" }
            ]
        },
        {
            id: 6,
            eraCode: "1885",
            envKey: "west",
            film: "Návrat do budoucnosti III",
            title: "1885: Kaňon Shonash & Lokomotiva #131",
            destTime: "OCT 27 1985 11:00",
            presTime: "SEP 07 1885 09:10",
            lastTime: "NOV 12 1955 18:38",
            skyTheme: { top: 0x1e2942, horizon: 0xc2511f, bottom: 0x451a03, sun: 0xfef08a, stars: 0.05 },
            fogHex: 0x7c3416,
            groundHex: 0x853717,
            stripeHex: 0xd97706,
            mode: "rail",
            targetCharge: 100,
            chargePerPickup: 5.5,
            pickupLabel: "Teplota kotle (Polena)",
            pickupHex: 0xf97316,
            baseSpeed: 50,
            landmarkType: "ravine",
            docVariant: "doc_1885",
            dialogues: [
                { speaker: "Dr. Emmett Brown (1885)", text: "Benzínové potrubí je proražené a v roce 1885 benzín nekoupíme! Proto DeLorean postavíme na železniční kola a roztlačíme ho parní lokomotivou #131 k mostu přes Shonash Ravine!" },
                { speaker: "Marty McFly", text: "Ale ten most ještě není dostavěný, Docu! Zřítíme se do propasti!" },
                { speaker: "Dr. Emmett Brown (1885)", text: "Marty, neuvažuješ čtyřrozměrně! Jakmile před mostem dosáhneme 88 MPH, přeneseme se do roku 1985, kde most dávno stojí! Sbírej moje chemická polena (zelené, žluté, červené) pro rozžhavení kotle!" }
            ]
        }
    ];

    let overlay = null;
    let renderer = null;
    let postProcessor = null;
    let skyDome = null;
    let scene = null;
    let camera = null;
    let animFrame = null;

    let delorean = null;
    let hoverMarty = null;
    let biffBossCar = null;
    let steamLoco = null;
    let showroomGroup = null;
    let worldGroup = null;
    let cutsceneGroup = null;

    let roadSegments = [];
    let obstacles = [];
    let pickups = [];
    let fireParticles = [];
    let smokeParticles = [];
    let weatherParticles = null;
    let landmarkMesh = null;

    const game = {
        mode: "menu",
        menuTab: "campaign",
        showroomSubject: "delorean",
        showroomEra: "1985",
        showroomDoors: true,
        showroomFlux88: false,
        orbitAngle: 0.68,
        orbitPitch: 0.22,
        isDragging: false,
        dragLastX: 0,
        dragLastY: 0,

        actIdx: 0,
        unlockedIdx: Math.min(ACTS.length - 1, parseInt(localStorage.getItem("bttf3d_unlocked") || "0", 10) || 0),
        dialogueStep: 0,
        camMode: 0,

        hull: 4,
        maxHull: 4,
        charge: 0,
        mph: 42,
        boost: 100,
        score: 0,
        distance: 0,
        playerX: 0,
        playerY: 0,
        steerVal: 0,
        invuln: 0,
        shake: 0,
        postFlash: 0,
        jumpTimer: 0,
        spawnTimer: 0,
        pickupTimer: 0,
        smokeTimer: 0,
        lightningTimer: 3,
        pineHit: false,
        clockTime: 0,
        keys: {}
    };

    function roadCurveX(z) {
        if (game.mode !== "playing" && game.mode !== "timejump") return 0;
        const act = ACTS[game.actIdx];
        if (act.mode === "rail") {
            return Math.sin((z - game.distance) * 0.008) * 3.2;
        }
        return Math.sin((z - game.distance) * 0.014) * 4.6;
    }

    // =========================================================================
    // BUILD DOM SHELL & DIEGETIC COCKPIT HUD
    // =========================================================================
    function buildDOM() {
        if (overlay) return;
        overlay = document.createElement("div");
        overlay.className = "bttf-overlay";
        overlay.innerHTML =
            '<div class="bttf-shell">' +
                '<div class="bttf-topbar">' +
                    '<div class="bttf-brand-cluster">' +
                        '<div class="bttf-plate"><span class="bttf-plate-state">CALIFORNIA</span><span class="bttf-plate-num">OUTATIME</span></div>' +
                        '<div class="bttf-act-label"><small id="uiFilmName">DMC-12 Time Machine</small><strong id="uiActName">Hlavní menu &amp; 3D Garáž</strong></div>' +
                    "</div>" +
                    '<div class="bttf-circuits">' +
                        '<div class="bttf-tcd-row dest"><span class="bttf-dymo">DESTINATION TIME</span><div class="bttf-tcd-digits" id="tcdDest">NOV 05 1955 01:20</div></div>' +
                        '<div class="bttf-tcd-row pres"><span class="bttf-dymo dymo-dark">PRESENT TIME</span><div class="bttf-tcd-digits" id="tcdPres">OCT 26 1985 01:35</div></div>' +
                        '<div class="bttf-tcd-row last"><span class="bttf-dymo">LAST TIME DEPARTED</span><div class="bttf-tcd-digits" id="tcdLast">OCT 26 1985 01:20</div></div>' +
                    "</div>" +
                    '<div class="bttf-sys-btns">' +
                        '<button type="button" class="bttf-hw-btn" id="btnCamToggle" title="Přepnout 3D kameru (C)">KAMERA [C]</button>' +
                        '<button type="button" class="bttf-hw-btn" id="btnMenuReturn" title="Zpět do menu">MENU</button>' +
                        '<button type="button" class="bttf-hw-btn" id="btnAudioToggle" title="Zvuk a hudba"><i class="bi bi-volume-up"></i></button>' +
                        '<button type="button" class="bttf-hw-btn danger" id="btnCloseGame" title="Zavřít (Esc)">ZAVŘÍT</button>' +
                    "</div>" +
                "</div>" +

                '<div class="bttf-stage" id="bttfStage">' +
                    '<div class="bttf-webgl-mount" id="bttfWebglMount"></div>' +

                    '<div class="bttf-hud d-none" id="bttfHud">' +
                        '<div class="bttf-hud-top">' +
                            '<div class="bttf-mission-panel">' +
                                '<div class="bttf-mission-title" id="hudObjTitle">PRIMÁRNÍ CÍL</div>' +
                                '<div class="bttf-mission-obj" id="hudObjText">Plutoniové články: 0%</div>' +
                                '<div class="bttf-bar-track"><div class="bttf-bar-fill" id="hudChargeFill"></div></div>' +
                                '<div class="bttf-hull-row">' +
                                    '<span>INTEGRITA KAROSERIE</span>' +
                                    '<div class="bttf-hull-pips" id="hudHullPips"></div>' +
                                "</div>" +
                            "</div>" +

                            '<div class="bttf-dash-cluster">' +
                                '<div class="bttf-flux-box" id="hudFluxBox">' +
                                    '<svg width="30" height="36" viewBox="0 0 30 36" fill="none">' +
                                        '<path d="M6 5 L15 18 M24 5 L15 18 M15 18 L15 32" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>' +
                                        '<circle cx="15" cy="18" r="3.5" fill="#fef08a"/>' +
                                    "</svg>" +
                                "</div>" +
                                '<div class="bttf-speedo-box">' +
                                    '<span class="bttf-speedo-label">MILES PER HOUR</span>' +
                                    '<div class="bttf-speedo-val" id="hudMphVal">45.0</div>' +
                                    '<div class="bttf-boost-mini"><div class="bttf-boost-mini-fill" id="hudBoostFill"></div></div>' +
                                "</div>" +
                            "</div>" +
                        "</div>" +

                        '<div class="bttf-dialogue-box d-none" id="bttfDialogueBox">' +
                            '<div class="bttf-dialogue-speaker" id="dlgSpeaker">Dr. Emmett Brown</div>' +
                            '<div class="bttf-dialogue-text" id="dlgText"></div>' +
                            '<div class="bttf-dialogue-actions">' +
                                '<button type="button" class="bttf-hw-btn" id="btnSkipCutscene">Přeskočit úvod</button>' +
                                '<button type="button" class="bttf-hw-btn" style="border-color:#38bdf8;color:#fff;" id="btnNextDialogue">Pokračovat [Mezerník]</button>' +
                            "</div>" +
                        "</div>" +
                    "</div>" +

                    '<div class="bttf-menu-panel" id="bttfMenuPanel">' +
                        '<div class="bttf-menu-card" id="bttfMenuCard"></div>' +
                    "</div>" +

                    '<div class="bttf-modal-center d-none" id="bttfCenterModal">' +
                        '<div class="bttf-modal-box" id="bttfCenterModalContent"></div>' +
                    "</div>" +
                "</div>" +

                '<div class="bttf-controls-bar">' +
                    '<div><span class="bttf-kbd">A</span> <span class="bttf-kbd">D</span> / <span class="bttf-kbd">Šipky</span> Řízení &nbsp;&middot;&nbsp; <span class="bttf-kbd">W</span> <span class="bttf-kbd">S</span> Plyn / Výška v r. 2015 &nbsp;&middot;&nbsp; <span class="bttf-kbd">Mezerník</span> Flux Zážeh (88 MPH) &nbsp;&middot;&nbsp; <span class="bttf-kbd">C</span> Kamera &nbsp;&middot;&nbsp; Tažení myší v menu = 360° prohlídka</div>' +
                    '<div class="bttf-touch-pad">' +
                        '<button type="button" class="bttf-touch-btn" data-k="ArrowLeft">DOLEVA</button>' +
                        '<button type="button" class="bttf-touch-btn" data-k="ArrowUp">PLYN / NAHORU</button>' +
                        '<button type="button" class="bttf-touch-btn" data-k="ArrowDown">BRZDA / DOLŮ</button>' +
                        '<button type="button" class="bttf-touch-btn" data-k="ArrowRight">DOPRAVA</button>' +
                        '<button type="button" class="bttf-touch-btn" data-k="Space">88 MPH</button>' +
                    "</div>" +
                "</div>" +
            "</div>";

        document.body.appendChild(overlay);

        document.getElementById("btnCloseGame").addEventListener("click", closeGame);
        document.getElementById("btnMenuReturn").addEventListener("click", enterMenuMode);
        document.getElementById("btnCamToggle").addEventListener("click", () => {
            game.camMode = (game.camMode + 1) % 3;
        });
        document.getElementById("btnAudioToggle").addEventListener("click", () => {
            const m = window.BttfAudio.toggleMute();
            document.getElementById("btnAudioToggle").innerHTML = m
                ? '<i class="bi bi-volume-mute"></i>'
                : '<i class="bi bi-volume-up"></i>';
        });

        document.getElementById("btnNextDialogue").addEventListener("click", advanceDialogue);
        document.getElementById("btnSkipCutscene").addEventListener("click", beginActGameplay);

        overlay.querySelectorAll(".bttf-touch-btn").forEach((btn) => {
            const code = btn.dataset.k;
            const setK = (v) => (e) => { e.preventDefault(); game.keys[code] = v; };
            btn.addEventListener("pointerdown", setK(true));
            btn.addEventListener("pointerup", setK(false));
            btn.addEventListener("pointerleave", setK(false));
        });

        const mount = document.getElementById("bttfStage");
        mount.addEventListener("pointerdown", (e) => {
            if (e.target.closest("button") || e.target.closest(".bttf-menu-card")) return;
            game.isDragging = true;
            game.dragLastX = e.clientX;
            game.dragLastY = e.clientY;
        });
        window.addEventListener("pointermove", (e) => {
            if (!game.isDragging) return;
            const dx = e.clientX - game.dragLastX;
            const dy = e.clientY - game.dragLastY;
            game.dragLastX = e.clientX;
            game.dragLastY = e.clientY;
            game.orbitAngle -= dx * 0.01;
            game.orbitPitch = Math.max(0.06, Math.min(0.82, game.orbitPitch + dy * 0.006));
        });
        window.addEventListener("pointerup", () => { game.isDragging = false; });

        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("keyup", onKeyUp);
        window.addEventListener("resize", onResize);
    }

    // =========================================================================
    // INITIALIZE THREE.JS, PBR IBL, SKYBOX DOME & HDR BLOOM COMPOSER
    // =========================================================================
    function initThree() {
        if (renderer) return;
        const mount = document.getElementById("bttfWebglMount");
        const rect = mount.getBoundingClientRect();
        const w = rect.width || 960;
        const h = rect.height || 540;

        scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x070d1a, 0.0095);

        camera = new THREE.PerspectiveCamera(52, w / h, 0.1, 360);

        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        renderer.setPixelRatio(dpr);
        renderer.setSize(w, h);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        mount.appendChild(renderer.domElement);

        // Bake real PBR Studio/Night Reflection Cubemap for brushed stainless steel & glass!
        if (window.BttfGfx) {
            scene.environment = window.BttfGfx.getEraEnvironment(renderer, "night");
            skyDome = window.BttfGfx.createSkyDome();
            scene.add(skyDome.mesh);
            postProcessor = window.BttfGfx.createPostProcessor(renderer, w * dpr, h * dpr);
        }

        const hemi = new THREE.HemisphereLight(0x93c5fd, 0x1e293b, 0.85);
        scene.add(hemi);

        const dirLight = new THREE.DirectionalLight(0xf8fafc, 1.75);
        dirLight.position.set(16, 26, 18);
        dirLight.castShadow = true;
        dirLight.shadow.mapSize.width = 2048;
        dirLight.shadow.mapSize.height = 2048;
        dirLight.shadow.bias = -0.0004;
        dirLight.shadow.camera.near = 1;
        dirLight.shadow.camera.far = 95;
        const d = 24;
        dirLight.shadow.camera.left = -d;
        dirLight.shadow.camera.right = d;
        dirLight.shadow.camera.top = d;
        dirLight.shadow.camera.bottom = -d;
        scene.add(dirLight);
        scene._dirLight = dirLight;

        showroomGroup = new THREE.Group();
        worldGroup = new THREE.Group();
        cutsceneGroup = new THREE.Group();
        scene.add(showroomGroup, worldGroup, cutsceneGroup);

        delorean = window.BttfModels.createDeLoreanModel({ era: "1985" });
        scene.add(delorean.group);

        hoverMarty = window.BttfModels.createCharacter("marty_hover");
        hoverMarty.group.visible = false;
        scene.add(hoverMarty.group);
    }

    function onResize() {
        if (!renderer || !overlay || overlay.style.display === "none") return;
        const mount = document.getElementById("bttfWebglMount");
        const rect = mount.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
            camera.aspect = rect.width / rect.height;
            camera.updateProjectionMatrix();
            renderer.setSize(rect.width, rect.height);
            if (postProcessor) {
                const dpr = renderer.getPixelRatio();
                postProcessor.setSize(rect.width * dpr, rect.height * dpr);
            }
        }
    }

    // =========================================================================
    // 3D MENU & DOC'S STUDIO GARAGE SHOWROOM
    // =========================================================================
    let showroomActors = {};

    function buildShowroomStage() {
        showroomGroup.clear();
        worldGroup.visible = false;
        cutsceneGroup.visible = false;
        showroomGroup.visible = true;
        hoverMarty.group.visible = false;

        if (window.BttfGfx) {
            scene.environment = window.BttfGfx.getEraEnvironment(renderer, "night");
        }
        if (skyDome) {
            skyDome.setTheme({ top: 0x030712, horizon: 0x10203d, bottom: 0x04070e, sun: 0xbae6fd, stars: 0.85 });
        }
        scene.fog.color.setHex(0x060b16);
        scene.fog.density = 0.015;

        const asphaltMaps = window.BttfGfx ? window.BttfGfx.getAsphaltMaps() : null;
        const floor = new THREE.Mesh(
            new THREE.PlaneGeometry(100, 100),
            new THREE.MeshStandardMaterial({
                color: 0x0c121e,
                roughnessMap: asphaltMaps ? asphaltMaps.wetRoughMap : null,
                roughness: 0.24,
                metalness: 0.45
            })
        );
        floor.rotation.x = -Math.PI / 2;
        floor.receiveShadow = true;
        showroomGroup.add(floor);

        // Sleek chamfered dark-steel turntable
        const pad = new THREE.Mesh(
            new THREE.CylinderGeometry(4.4, 4.65, 0.14, 64),
            new THREE.MeshStandardMaterial({ color: 0x141c2b, metalness: 0.72, roughness: 0.22 })
        );
        pad.position.y = 0.07;
        pad.receiveShadow = true;
        showroomGroup.add(pad);

        const rim = new THREE.Mesh(
            new THREE.TorusGeometry(4.52, 0.03, 12, 72),
            new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x0ea5e9, emissiveIntensity: 2.6 })
        );
        rim.rotation.x = Math.PI / 2;
        rim.position.y = 0.13;
        showroomGroup.add(rim);

        // Studio overhead softbox light rig
        const rigBeam = new THREE.Mesh(
            new THREE.BoxGeometry(6.2, 0.08, 1.4),
            new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xe0f2fe, emissiveIntensity: 1.8 })
        );
        rigBeam.position.set(1.35, 5.2, 0);
        showroomGroup.add(rigBeam);

        const keySpot = new THREE.PointLight(0xe0f2fe, 4.5, 24);
        keySpot.position.set(3.5, 5.0, 3.5);
        const rimSpot = new THREE.PointLight(0xf59e0b, 2.5, 20);
        rimSpot.position.set(-3.5, 3.2, -3.5);
        showroomGroup.add(keySpot, rimSpot);

        const marty = window.BttfModels.createCharacter("marty");
        const board = window.BttfModels.createHoverboard();
        board.position.set(0.65, 0.28, -0.1);
        board.rotation.z = 0.35;
        const martyStage = new THREE.Group();
        martyStage.add(marty.group, board);

        const doc85 = window.BttfModels.createCharacter("doc_1985");
        const doc15 = window.BttfModels.createCharacter("doc_2015");
        const doc85W = window.BttfModels.createCharacter("doc_1885");
        const einie = window.BttfModels.createCharacter("einstein");
        doc85.group.position.set(-1.15, 0, 0);
        doc15.group.position.set(0, 0, 0.25);
        doc85W.group.position.set(1.15, 0, 0);
        einie.group.position.set(0.55, 0, -0.95);
        const docStage = new THREE.Group();
        docStage.add(doc85.group, doc15.group, doc85W.group, einie.group);

        const biffCar = window.BttfModels.createBiffFord();
        biffCar.position.set(-1.55, 0, 0);
        const biffChar = window.BttfModels.createCharacter("biff");
        biffChar.group.position.set(1.35, 0, -0.5);
        const tannenStage = new THREE.Group();
        tannenStage.add(biffCar, biffChar.group);

        const loco = window.BttfModels.createSteamLocomotive();
        loco.group.scale.setScalar(0.72);

        martyStage.position.y = 0.14;
        docStage.position.y = 0.14;
        tannenStage.position.y = 0.14;
        loco.group.position.y = 0.14;

        showroomGroup.add(martyStage, docStage, tannenStage, loco.group);
        showroomActors = { marty, martyStage, doc85, doc15, doc85W, einie, docStage, biffChar, tannenStage, loco };

        applyShowroomSelection();
    }

    function applyShowroomSelection() {
        const sub = game.showroomSubject;
        delorean.group.visible = sub === "delorean";
        delorean.group.position.set(1.45, 0.14, 0);
        delorean.group.rotation.set(0, 0, 0);
        delorean.setEraConfig(game.showroomEra);
        delorean.setDoorsOpen(game.showroomDoors);

        if (showroomActors.martyStage) {
            showroomActors.martyStage.visible = sub === "marty";
            showroomActors.martyStage.position.set(1.45, 0.14, 0);
            showroomActors.docStage.visible = sub === "doc";
            showroomActors.docStage.position.set(1.45, 0.14, 0);
            showroomActors.tannenStage.visible = sub === "biff";
            showroomActors.tannenStage.position.set(1.45, 0.14, 0);
            showroomActors.loco.group.visible = sub === "loco";
            showroomActors.loco.group.position.set(1.45, 0.14, 0);
        }
    }

    function renderMenuUI() {
        const card = document.getElementById("bttfMenuCard");
        const isCamp = game.menuTab === "campaign";

        let html =
            '<div class="bttf-logo-eyebrow">DMC-12 TIME DISPLACEMENT SIMULATION</div>' +
            '<div class="bttf-logo-title">OUTATIME</div>' +
            '<div class="bttf-logo-sub">Trilogie Návrat do budoucnosti I–III</div>' +
            '<div class="bttf-mode-tabs">' +
                '<button type="button" class="bttf-mode-tab ' + (isCamp ? "active" : "") + '" id="tabCampaign">Kapitoly (1985–1885)</button>' +
                '<button type="button" class="bttf-mode-tab ' + (!isCamp ? "active" : "") + '" id="tabShowroom">3D Garáž &amp; Postavy</button>' +
            "</div>";

        if (isCamp) {
            html += '<div class="bttf-chapter-list">';
            ACTS.forEach((act, idx) => {
                const locked = idx > game.unlockedIdx;
                html +=
                    '<button type="button" class="bttf-ch-item" data-act="' + idx + '" ' + (locked ? "disabled" : "") + ">" +
                        '<span><span class="bttf-ch-era">0' + act.id + "</span>" + act.title + "</span>" +
                        '<span class="bttf-ch-status">' + (locked ? "UZAMČENO" : "HRÁT") + "</span>" +
                    "</button>";
            });
            html +=
                "</div>" +
                '<button type="button" class="bttf-primary-cta" id="btnStartTrilogy">Spustit příběh od Aktu 1</button>';
        } else {
            html +=
                '<p class="bttf-sr-hint">Tažením myší vpravo otáčíš kamerou o 360° kolem modelu:</p>' +
                '<div class="bttf-showroom-grid">' +
                    '<button type="button" class="bttf-sr-btn ' + (game.showroomSubject === "delorean" ? "active" : "") + '" data-sub="delorean">DeLorean DMC-12</button>' +
                    '<button type="button" class="bttf-sr-btn ' + (game.showroomSubject === "marty" ? "active" : "") + '" data-sub="marty">Marty McFly &amp; Hoverboard</button>' +
                    '<button type="button" class="bttf-sr-btn ' + (game.showroomSubject === "doc" ? "active" : "") + '" data-sub="doc">Doc Brown (3 éry) &amp; Einstein</button>' +
                    '<button type="button" class="bttf-sr-btn ' + (game.showroomSubject === "biff" ? "active" : "") + '" data-sub="biff">Biff Tannen &amp; Ford 1946</button>' +
                    '<button type="button" class="bttf-sr-btn ' + (game.showroomSubject === "loco" ? "active" : "") + '" data-sub="loco">Lokomotiva #131 (1885)</button>' +
                "</div>";

            if (game.showroomSubject === "delorean") {
                html +=
                    '<div class="bttf-sr-section">Přestavba vozu podle éry</div>' +
                    '<div class="bttf-showroom-grid">' +
                        '<button type="button" class="bttf-sr-btn ' + (game.showroomEra === "1985" ? "active" : "") + '" data-era="1985">1985: Plutoniový reaktor</button>' +
                        '<button type="button" class="bttf-sr-btn ' + (game.showroomEra === "1955" ? "active" : "") + '" data-era="1955">1955: Bleskosvodný hák</button>' +
                        '<button type="button" class="bttf-sr-btn ' + (game.showroomEra === "2015" ? "active" : "") + '" data-era="2015">2015: Hover + Mr. Fusion</button>' +
                        '<button type="button" class="bttf-sr-btn ' + (game.showroomEra === "1885" ? "active" : "") + '" data-era="1885">1885: Koleje + Elektronky</button>' +
                    "</div>" +
                    '<div class="bttf-showroom-grid">' +
                        '<button type="button" class="bttf-sr-btn ' + (game.showroomDoors ? "active" : "") + '" id="btnToggleDoors">Dveře: ' + (game.showroomDoors ? "OTEVŘENÉ" : "ZAVŘENÉ") + "</button>" +
                        '<button type="button" class="bttf-sr-btn ' + (game.showroomFlux88 ? "active" : "") + '" id="btnToggleFlux">88 MPH Výboje: ' + (game.showroomFlux88 ? "ZAPNUTO" : "VYPNUTO") + "</button>" +
                    "</div>";
            }
        }

        card.innerHTML = html;

        document.getElementById("tabCampaign").addEventListener("click", () => {
            game.menuTab = "campaign";
            game.showroomSubject = "delorean";
            applyShowroomSelection();
            renderMenuUI();
        });
        document.getElementById("tabShowroom").addEventListener("click", () => {
            game.menuTab = "showroom";
            renderMenuUI();
        });

        card.querySelectorAll("[data-act]").forEach((b) => {
            b.addEventListener("click", () => startActCutscene(parseInt(b.dataset.act, 10)));
        });
        const startBtn = document.getElementById("btnStartTrilogy");
        if (startBtn) startBtn.addEventListener("click", () => startActCutscene(0));

        card.querySelectorAll("[data-sub]").forEach((b) => {
            b.addEventListener("click", () => {
                game.showroomSubject = b.dataset.sub;
                applyShowroomSelection();
                renderMenuUI();
            });
        });
        card.querySelectorAll("[data-era]").forEach((b) => {
            b.addEventListener("click", () => {
                game.showroomEra = b.dataset.era;
                applyShowroomSelection();
                renderMenuUI();
            });
        });
        const doorBtn = document.getElementById("btnToggleDoors");
        if (doorBtn) {
            doorBtn.addEventListener("click", () => {
                game.showroomDoors = !game.showroomDoors;
                applyShowroomSelection();
                renderMenuUI();
            });
        }
        const fluxBtn = document.getElementById("btnToggleFlux");
        if (fluxBtn) {
            fluxBtn.addEventListener("click", () => {
                game.showroomFlux88 = !game.showroomFlux88;
                renderMenuUI();
            });
        }
    }

    function enterMenuMode() {
        game.mode = "menu";
        game.postFlash = 0;
        window.BttfAudio.updateEngine(false, 0, "road");
        document.getElementById("bttfMenuPanel").classList.remove("d-none");
        document.getElementById("bttfHud").classList.add("d-none");
        document.getElementById("bttfCenterModal").classList.add("d-none");
        document.getElementById("uiFilmName").textContent = "DMC-12 Time Machine";
        document.getElementById("uiActName").textContent = "Hlavní menu & 3D Garáž";
        buildShowroomStage();
        renderMenuUI();
    }

    // =========================================================================
    // HIGH-CRAFT PBR 3D WORLD & ARCHITECTURE BUILDER
    // =========================================================================
    let cutsceneChars = {};

    function updateTopBarCircuits(act) {
        document.getElementById("uiFilmName").textContent = act.film;
        document.getElementById("uiActName").textContent = act.title;
        document.getElementById("tcdDest").textContent = act.destTime;
        document.getElementById("tcdPres").textContent = act.presTime;
        document.getElementById("tcdLast").textContent = act.lastTime;
    }

    function buildStreetlamp(bulbHex) {
        const g = new THREE.Group();
        const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8, roughness: 0.3 });
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 6.2, 10), poleMat);
        pole.position.y = 3.1;
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.0, 8), poleMat);
        arm.position.set(-0.85, 6.05, 0);
        arm.rotation.z = Math.PI / 2 - 0.15;
        const bulb = new THREE.Mesh(
            new THREE.BoxGeometry(0.45, 0.12, 0.24),
            new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: bulbHex, emissiveIntensity: 3.4 })
        );
        bulb.position.set(-1.72, 6.12, 0);
        g.add(pole, arm, bulb);
        return g;
    }

    function buildEraEnvironment(act) {
        worldGroup.clear();
        roadSegments = [];
        obstacles = [];
        pickups = [];
        fireParticles = [];
        smokeParticles = [];
        biffBossCar = null;
        steamLoco = null;
        landmarkMesh = null;

        if (window.BttfGfx) {
            scene.environment = window.BttfGfx.getEraEnvironment(renderer, act.envKey);
        }
        if (skyDome) {
            skyDome.setTheme(act.skyTheme);
        }
        scene.fog.color.setHex(act.fogHex);
        scene.fog.density = act.mode === "hover" ? 0.0075 : 0.0095;

        const asphalt = window.BttfGfx ? window.BttfGfx.getAsphaltMaps() : null;
        const desertTex = window.BttfGfx ? window.BttfGfx.getDesertRockTexture() : null;

        const groundMat = new THREE.MeshStandardMaterial({
            color: act.groundHex,
            map: act.mode === "rail" ? desertTex : null,
            roughness: act.weather === "storm" ? 0.28 : 0.88,
            metalness: act.weather === "storm" ? 0.3 : 0.05
        });
        const ground = new THREE.Mesh(new THREE.PlaneGeometry(460, 460), groundMat);
        ground.rotation.x = -Math.PI / 2;
        ground.position.y = act.mode === "hover" ? -22 : -0.05;
        ground.receiveShadow = true;
        worldGroup.add(ground);

        const segLen = 8;
        const isWet = act.weather === "storm";
        const roadMat = new THREE.MeshStandardMaterial({
            color: act.mode === "rail" ? 0x5c341d : 0xffffff,
            map: act.mode !== "rail" && asphalt ? asphalt.colorMap : desertTex,
            roughnessMap: isWet && asphalt ? asphalt.wetRoughMap : null,
            roughness: isWet ? 0.22 : 0.68,
            metalness: isWet ? 0.52 : 0.12,
            envMapIntensity: isWet ? 1.8 : 0.9
        });
        const curbMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.75 });
        const stripeMat = new THREE.MeshStandardMaterial({
            color: act.stripeHex,
            emissive: act.stripeHex,
            emissiveIntensity: act.mode === "hover" ? 2.8 : 0.85
        });
        const railSteelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.95, roughness: 0.14 });
        const woodTieMat = new THREE.MeshStandardMaterial({ color: 0x4a2410, roughness: 0.9 });

        const facadeStyle = act.id === 3 ? "neon" : act.id === 4 ? "dystopia" : act.id === 6 ? "west" : "city";
        const facadeTex = window.BttfGfx ? window.BttfGfx.getBuildingFacadeMap(facadeStyle) : null;
        const buildingMat = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            map: facadeTex,
            emissiveMap: facadeTex,
            emissive: act.id === 3 ? 0x38bdf8 : act.id === 4 ? 0xfb7185 : 0xfef08a,
            emissiveIntensity: 0.65,
            roughness: 0.55
        });

        for (let i = 0; i < 32; i++) {
            const seg = new THREE.Group();
            const zPos = 24 - i * segLen;

            if (act.mode === "rail") {
                const ballast = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.14, segLen), roadMat);
                ballast.receiveShadow = true;
                seg.add(ballast);
                for (let t = 0; t < 5; t++) {
                    const tie = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.16, 0.36), woodTieMat);
                    tie.position.set(0, 0.10, -segLen / 2 + t * 1.6 + 0.8);
                    seg.add(tie);
                }
                [-0.95, 0.95].forEach((rx) => {
                    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.22, segLen), railSteelMat);
                    rail.position.set(rx, 0.20, 0);
                    seg.add(rail);
                });
            } else if (act.mode === "hover") {
                // 2015 Skyway Holographic Guide Buoys & Periodic Sky-Gates
                [-6.8, 6.8].forEach((bx) => {
                    const buoy = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), stripeMat);
                    buoy.position.set(bx, 1.8, 0);
                    seg.add(buoy);
                });
                if (i % 6 === 0) {
                    const gate = new THREE.Mesh(
                        new THREE.TorusGeometry(7.2, 0.08, 10, 36, Math.PI),
                        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 2.6 })
                    );
                    gate.position.y = -0.2;
                    seg.add(gate);
                }
            } else {
                const road = new THREE.Mesh(new THREE.BoxGeometry(13.6, 0.1, segLen), roadMat);
                road.receiveShadow = true;
                seg.add(road);

                // Raised concrete sidewalks/curbs
                [-7.3, 7.3].forEach((cx) => {
                    const curb = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.24, segLen), curbMat);
                    curb.position.set(cx, 0.08, 0);
                    seg.add(curb);
                });

                [-2.25, 2.25].forEach((lx) => {
                    const dash = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 3.0), stripeMat);
                    dash.position.set(lx, 0.02, 0);
                    seg.add(dash);
                });
            }

            // Detailed Era Architecture & Props
            if (act.landmarkType === "tunnel") {
                const arch = new THREE.Mesh(
                    new THREE.CylinderGeometry(8.2, 8.2, segLen, 22, 1, true, 0, Math.PI),
                    new THREE.MeshStandardMaterial({ color: 0x383840, roughness: 0.78, side: THREE.DoubleSide })
                );
                arch.rotation.z = Math.PI / 2;
                arch.rotation.y = Math.PI / 2;
                seg.add(arch);

                if (i % 2 === 0) {
                    const sodiumLamp = new THREE.Mesh(
                        new THREE.BoxGeometry(1.1, 0.16, 0.45),
                        new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xf59e0b, emissiveIntensity: 3.4 })
                    );
                    sodiumLamp.position.set(0, 7.85, 0);
                    seg.add(sodiumLamp);
                }
            } else {
                // Streetlamps every 3 segments
                if (i % 3 === 0 && act.mode === "road") {
                    const bulbColor = act.id === 1 ? 0xfbbf24 : act.id === 4 ? 0xfb7185 : 0xe0f2fe;
                    const lampR = buildStreetlamp(bulbColor);
                    lampR.position.set(7.5, 0, 0);
                    const lampL = buildStreetlamp(bulbColor);
                    lampL.rotation.y = Math.PI;
                    lampL.position.set(-7.5, 0, 0);
                    seg.add(lampR, lampL);
                }

                // Wooden telegraph poles along 1885 railroad
                if (i % 3 === 0 && act.mode === "rail") {
                    const tPole = new THREE.Group();
                    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 5.8, 8), woodTieMat);
                    post.position.y = 2.9;
                    const cross = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.12, 0.12), woodTieMat);
                    cross.position.y = 5.3;
                    tPole.add(post, cross);
                    tPole.position.set(6.4, 0, 0);
                    seg.add(tPole);
                }

                // Textured buildings, leafy trees, or stepped Monument Valley sandstone mesas
                if (i % 2 === 0) {
                    [-1, 1].forEach((side) => {
                        if (act.landmarkType === "ravine") {
                            // Stratified stepped red sandstone mesa!
                            const mesa = new THREE.Group();
                            const baseR = 4.5 + Math.random() * 3;
                            const h1 = 4 + Math.random() * 5;
                            const m1 = new THREE.Mesh(
                                new THREE.CylinderGeometry(baseR * 0.72, baseR, h1, 9),
                                new THREE.MeshStandardMaterial({ map: desertTex, roughness: 0.92 })
                            );
                            m1.position.y = h1 / 2;
                            const m2 = new THREE.Mesh(
                                new THREE.CylinderGeometry(baseR * 0.45, baseR * 0.62, h1 * 0.8, 8),
                                new THREE.MeshStandardMaterial({ map: desertTex, roughness: 0.92 })
                            );
                            m2.position.y = h1 + h1 * 0.35;
                            mesa.add(m1, m2);
                            mesa.position.set(side * (18 + Math.random() * 8), 0, 0);
                            seg.add(mesa);
                        } else if (act.landmarkType === "skyway") {
                            const h = 18 + Math.random() * 18;
                            const tower = new THREE.Mesh(new THREE.BoxGeometry(6.5, h, 6.5), buildingMat);
                            tower.position.set(side * 16.5, -22 + h / 2, 0);
                            seg.add(tower);
                        } else if (act.landmarkType === "clocktower" && i % 4 === 0) {
                            // Sculpted leafy 1955 avenue trees
                            const tree = new THREE.Group();
                            const trk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.32, 2.4, 8), woodTieMat);
                            trk.position.y = 1.2;
                            const foliageMat = new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.85 });
                            [[0, 3.2, 1.5], [-0.7, 2.7, 1.1], [0.7, 2.8, 1.1]].forEach(([fx, fy, fr]) => {
                                const crown = new THREE.Mesh(new THREE.SphereGeometry(fr, 12, 10), foliageMat);
                                crown.position.set(fx, fy, 0);
                                tree.add(crown);
                            });
                            tree.add(trk);
                            tree.position.set(side * 10.2, 0, 0);
                            seg.add(tree);
                        } else if (act.landmarkType !== "mall") {
                            const bh = 8 + Math.random() * 11;
                            const bldg = new THREE.Mesh(new THREE.BoxGeometry(6.2, bh, 6.2), buildingMat);
                            bldg.position.set(side * 14.5, bh / 2, 0);
                            seg.add(bldg);
                        }
                    });
                }
            }

            seg.position.z = zPos;
            worldGroup.add(seg);
            roadSegments.push(seg);
        }

        if (act.landmarkType === "mall") {
            landmarkMesh = window.BttfModels.createTwinPinesSign(false);
            landmarkMesh.position.set(10.5, 0, -95);
            worldGroup.add(landmarkMesh);
        } else if (act.landmarkType === "clocktower") {
            landmarkMesh = window.BttfModels.createClockTowerLandmark();
            landmarkMesh.position.set(0, 0, -165);
            worldGroup.add(landmarkMesh);
        } else if (act.landmarkType === "casino") {
            landmarkMesh = window.BttfModels.createBiffCasinoTower();
            landmarkMesh.position.set(16, 0, -150);
            worldGroup.add(landmarkMesh);
        }

        if (act.mode === "hoverboard") {
            biffBossCar = window.BttfModels.createBiffFord();
            biffBossCar.position.set(0, 0, -18);
            worldGroup.add(biffBossCar);
        }

        if (act.mode === "rail") {
            steamLoco = window.BttfModels.createSteamLocomotive();
            steamLoco.group.position.set(0, 0, 7.6);
            worldGroup.add(steamLoco.group);
        }

        const pCount = 340;
        const pGeo = new THREE.BufferGeometry();
        const pos = new Float32Array(pCount * 3);
        for (let i = 0; i < pCount; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 38;
            pos[i * 3 + 1] = Math.random() * 18;
            pos[i * 3 + 2] = -Math.random() * 82 + 10;
        }
        pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        const pColor = act.weather === "storm" ? 0xbae6fd : act.id === 4 ? 0xfb7185 : act.id === 6 ? 0xfdba74 : 0x7dd3fc;
        weatherParticles = new THREE.Points(
            pGeo,
            new THREE.PointsMaterial({ color: pColor, size: act.weather === "storm" ? 0.16 : 0.11, transparent: true, opacity: 0.62 })
        );
        worldGroup.add(weatherParticles);
    }

    function startActCutscene(actIdx) {
        game.actIdx = actIdx;
        const act = ACTS[actIdx];
        game.mode = "cutscene";
        game.dialogueStep = 0;
        game.distance = 0;
        game.postFlash = 0;

        window.BttfAudio.init();
        window.BttfAudio.startMusic();
        window.BttfAudio.updateEngine(false, 0, act.mode);

        updateTopBarCircuits(act);
        document.getElementById("bttfMenuPanel").classList.add("d-none");
        document.getElementById("bttfCenterModal").classList.add("d-none");
        document.getElementById("bttfHud").classList.remove("d-none");
        document.querySelector(".bttf-hud-top").style.opacity = "0.2";

        showroomGroup.visible = false;
        worldGroup.visible = true;
        cutsceneGroup.visible = true;
        cutsceneGroup.clear();

        buildEraEnvironment(act);

        delorean.group.visible = true;
        delorean.setEraConfig(act.eraCode);
        delorean.setDoorsOpen(true);
        delorean.group.position.set(1.25, act.mode === "hover" ? 1.2 : 0, 0);
        delorean.group.rotation.set(0, 0.38, 0);
        hoverMarty.group.visible = false;

        // Warm key light illuminating characters during 3D cutscene
        const cutLight = new THREE.PointLight(0xfef3c7, 3.2, 16);
        cutLight.position.set(-1.5, (act.mode === "hover" ? 1.0 : 0) + 3.2, 3.8);
        cutsceneGroup.add(cutLight);

        const doc = window.BttfModels.createCharacter(act.docVariant);
        doc.group.position.set(-1.35, act.mode === "hover" ? 1.0 : 0, 1.35);
        doc.group.rotation.y = -0.45;

        const marty = window.BttfModels.createCharacter("marty");
        marty.group.position.set(-0.35, act.mode === "hover" ? 1.0 : 0, 2.25);
        marty.group.rotation.y = 2.6;

        const einie = window.BttfModels.createCharacter("einstein");
        einie.group.position.set(-2.1, act.mode === "hover" ? 1.0 : 0, 1.85);
        einie.group.rotation.y = -0.2;

        cutsceneGroup.add(doc.group, marty.group, einie.group);
        cutsceneChars = { doc, marty, einie };

        showCurrentDialogue();
    }

    function showCurrentDialogue() {
        const act = ACTS[game.actIdx];
        const dlg = act.dialogues[game.dialogueStep];
        const box = document.getElementById("bttfDialogueBox");
        box.classList.remove("d-none");
        document.getElementById("dlgSpeaker").textContent = dlg.speaker;
        document.getElementById("dlgText").textContent = dlg.text;
        document.getElementById("btnNextDialogue").textContent =
            game.dialogueStep + 1 < act.dialogues.length ? "Pokračovat [Mezerník]" : "Nasednout & Jet [Mezerník]";
    }

    function advanceDialogue() {
        if (game.mode !== "cutscene") return;
        const act = ACTS[game.actIdx];
        game.dialogueStep++;
        if (game.dialogueStep < act.dialogues.length) {
            showCurrentDialogue();
        } else {
            beginActGameplay();
        }
    }

    // =========================================================================
    // START 3D GAMEPLAY
    // =========================================================================
    function beginActGameplay() {
        const act = ACTS[game.actIdx];
        game.mode = "playing";
        game.hull = game.maxHull;
        game.charge = 0;
        game.mph = 44;
        game.boost = 100;
        game.distance = 0;
        game.playerX = 0;
        game.playerY = act.mode === "hover" ? 1.6 : 0;
        game.steerVal = 0;
        game.invuln = 1.5;
        game.shake = 0;
        game.postFlash = 0;
        game.spawnTimer = 0.8;
        game.pickupTimer = 0.5;
        game.pineHit = false;

        cutsceneGroup.visible = false;
        document.getElementById("bttfDialogueBox").classList.add("d-none");
        document.querySelector(".bttf-hud-top").style.opacity = "1";

        if (act.mode === "hoverboard") {
            delorean.group.visible = false;
            hoverMarty.group.visible = true;
            hoverMarty.group.position.set(0, 0.25, 0);
        } else {
            hoverMarty.group.visible = false;
            delorean.group.visible = true;
            delorean.setDoorsOpen(false);
            delorean.setEraConfig(act.eraCode);
            delorean.group.rotation.set(0, 0, 0);
            delorean.group.position.set(0, game.playerY, 0);
        }

        if (act.mode === "rail") {
            window.BttfAudio.playSfx("whistle");
        }
        updateHudDOM();
    }

    function spawn3DObstacle(act) {
        const z = -155;
        const cx = roadCurveX(z);
        const laneOffset = (Math.random() - 0.5) * (act.mode === "rail" ? 6.8 : 9.8);
        const y = act.mode === "hover" ? 0.6 + Math.floor(Math.random() * 3) * 1.9 : 0;

        let mesh;
        let radius = 1.25;
        let behavior = "traffic";

        if (act.id === 1) {
            if (!game.pineHit && game.charge > 25 && Math.random() < 0.35) {
                mesh = new THREE.Group();
                const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 1.5, 10), new THREE.MeshStandardMaterial({ color: 0x78350f }));
                trunk.position.y = 0.75;
                const crown = new THREE.Mesh(new THREE.ConeGeometry(1.3, 3.8, 12), new THREE.MeshStandardMaterial({ color: 0x15803d }));
                crown.position.y = 2.8;
                mesh.add(trunk, crown);
                behavior = "pine";
                radius = 1.1;
            } else if (Math.random() < 0.58) {
                mesh = window.BttfModels.createLibyanVan();
                behavior = "hunter";
                radius = 1.45;
            } else {
                mesh = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.05, 14), new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.4 }));
                mesh.position.y = 0.52;
                radius = 0.75;
            }
        } else if (act.id === 2) {
            mesh = Math.random() < 0.42 ? window.BttfModels.createManureTruck() : window.BttfModels.createBiffFord();
            behavior = Math.random() < 0.5 ? "hunter" : "traffic";
            radius = 1.45;
        } else if (act.mode === "hover") {
            mesh = window.BttfModels.createSkyCar(Math.random() < 0.45);
            radius = 1.35;
        } else if (act.id === 4) {
            if (Math.random() < 0.55) {
                mesh = window.BttfModels.createSkyCar(true);
                radius = 1.4;
            } else {
                mesh = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.46, 0.46, 1.22, 16),
                    new THREE.MeshStandardMaterial({ color: 0xb91c1c, emissive: 0xf97316, emissiveIntensity: 2.2 })
                );
                mesh.position.y = 0.61;
                radius = 0.85;
            }
        } else if (act.mode === "hoverboard") {
            mesh = window.BttfModels.createBiffFord();
            mesh.rotation.y = Math.PI;
            radius = 1.35;
        } else {
            mesh = new THREE.Mesh(
                new THREE.DodecahedronGeometry(0.95, 1),
                new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.95 })
            );
            mesh.position.y = 0.85;
            radius = 1.05;
        }

        mesh.position.set(cx + laneOffset, y, z);
        worldGroup.add(mesh);
        obstacles.push({ mesh, laneOffset, y, z, radius, behavior, speedFactor: 0.35 + Math.random() * 0.3 });
    }

    function spawn3DPickup(act) {
        const z = -150;
        const cx = roadCurveX(z);
        const laneOffset = (Math.random() - 0.5) * (act.mode === "rail" ? 4.8 : 8.5);
        const y = act.mode === "hover" ? 0.8 + Math.floor(Math.random() * 3) * 1.9 : 0.9;

        let colorHex = act.pickupHex;
        if (act.mode === "rail") {
            colorHex = game.charge < 34 ? 0x22c55e : game.charge < 68 ? 0xfacc15 : 0xef4444;
        }

        const g = new THREE.Group();
        const core = new THREE.Mesh(
            act.mode === "rail" ? new THREE.CapsuleGeometry(0.22, 0.72, 8, 12) : new THREE.OctahedronGeometry(0.50, 0),
            new THREE.MeshStandardMaterial({ color: colorHex, emissive: colorHex, emissiveIntensity: 3.0 })
        );
        if (act.mode === "rail") core.rotation.z = Math.PI / 2;
        const ring = new THREE.Mesh(
            new THREE.TorusGeometry(0.72, 0.045, 10, 24),
            new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: colorHex, emissiveIntensity: 2.2 })
        );
        g.add(core, ring);
        g.position.set(cx + laneOffset, y, z);
        worldGroup.add(g);
        pickups.push({ mesh: g, laneOffset, y, z });
    }

    function spawnFireTrail3D(x, y, z) {
        const isBlue = Math.random() > 0.7;
        const mat = new THREE.MeshStandardMaterial({
            color: isBlue ? 0x7dd3fc : 0xfb923c,
            emissive: isBlue ? 0x38bdf8 : 0xf97316,
            emissiveIntensity: 4.2,
            transparent: true,
            opacity: 0.95
        });
        [-0.92, 0.92].forEach((wx) => {
            const flame = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.95), mat.clone());
            flame.position.set(x + wx, y + 0.17, z + 1.5);
            worldGroup.add(flame);
            fireParticles.push({ mesh: flame, life: 0.7 });
        });
    }

    function spawnLocomotiveSmoke(x, z, heatLevel) {
        const col = heatLevel >= 3 ? 0xfca5a5 : heatLevel === 2 ? 0xfef08a : heatLevel === 1 ? 0x86efac : 0xcbd5e1;
        const puff = new THREE.Mesh(
            new THREE.SphereGeometry(0.45, 10, 8),
            new THREE.MeshStandardMaterial({ color: col, roughness: 1, transparent: true, opacity: 0.65 })
        );
        puff.position.set(x + (Math.random() - 0.5) * 0.3, 4.0, z - 2.25);
        worldGroup.add(puff);
        smokeParticles.push({ mesh: puff, life: 1.3 });
    }

    function updateHudDOM() {
        const act = ACTS[game.actIdx];
        const pct = Math.min(100, Math.round(game.charge));
        const ready = pct >= 100;

        document.getElementById("hudObjTitle").textContent = ready ? "FLUX CAPACITOR NABITÝ" : "PRIMÁRNÍ CÍL";
        document.getElementById("hudObjText").textContent = ready
            ? (act.mode === "hoverboard" ? "Zachyť se DeLoreanu (MEZERNÍK)!" : "Zrychli na 88.0 MPH (MEZERNÍK / W)!")
            : act.pickupLabel + ": " + pct + "%";

        const fill = document.getElementById("hudChargeFill");
        fill.style.width = pct + "%";
        fill.classList.toggle("ready", ready);

        const speedEl = document.getElementById("hudMphVal");
        speedEl.textContent = game.mph.toFixed(1);
        speedEl.classList.toggle("at88", game.mph >= 84);

        document.getElementById("hudBoostFill").style.width = Math.round(game.boost) + "%";
        document.getElementById("hudFluxBox").classList.toggle("fluxing", game.mph >= 78 || ready);

        let pips = "";
        for (let i = 0; i < game.maxHull; i++) {
            pips += '<span class="bttf-hull-pip ' + (i >= game.hull ? "lost" : "") + '"></span>';
        }
        document.getElementById("hudHullPips").innerHTML = pips;

        if (act.id === 4 && Math.random() < 0.04) {
            document.getElementById("tcdDest").textContent = Math.random() < 0.5 ? "JAN 01 1885 12:00" : act.destTime;
        }
    }

    // =========================================================================
    // MAIN 3D FRAME UPDATE LOOP
    // =========================================================================
    function updateFrame(dt) {
        game.clockTime += dt;
        game.postFlash = Math.max(0, game.postFlash - dt * 1.8);

        if (game.mode === "menu") {
            if (!game.isDragging) game.orbitAngle += dt * 0.28;
            const radius = game.showroomSubject === "loco" ? 7.8 : 5.5;
            const targetX = 1.45;
            camera.position.set(
                targetX + Math.sin(game.orbitAngle) * radius,
                1.05 + game.orbitPitch * 4.0,
                Math.cos(game.orbitAngle) * radius
            );
            camera.lookAt(targetX - 0.55, 0.85, 0);

            delorean.update(dt, {
                mph: game.showroomFlux88 ? 88 : 0,
                steer: Math.sin(game.clockTime * 1.2) * 0.32,
                time: game.clockTime
            });
            if (showroomActors.marty) {
                showroomActors.marty.animate(game.clockTime, "idle");
                showroomActors.doc85.animate(game.clockTime, "talk");
                showroomActors.doc15.animate(game.clockTime + 1, "idle");
                showroomActors.doc85W.animate(game.clockTime + 2, "idle");
                showroomActors.einie.animate(game.clockTime);
                showroomActors.biffChar.animate(game.clockTime, "talk");
                showroomActors.loco.update(dt, 25);
            }
            if (skyDome) skyDome.update(game.clockTime, camera.position);
            return;
        }

        if (game.mode === "cutscene") {
            const act = ACTS[game.actIdx];
            const baseY = act.mode === "hover" ? 2.4 : 1.55;
            const ang = Math.sin(game.clockTime * 0.35) * 0.45 - 0.35;
            camera.position.set(Math.sin(ang) * 5.6 - 0.4, baseY, Math.cos(ang) * 5.6 + 1.2);
            camera.lookAt(0, act.mode === "hover" ? 1.8 : 0.95, 0.8);

            delorean.update(dt, { mph: 0, steer: 0, time: game.clockTime });
            if (cutsceneChars.doc) {
                const docTalking = act.dialogues[game.dialogueStep] && act.dialogues[game.dialogueStep].speaker.includes("Emmett");
                cutsceneChars.doc.animate(game.clockTime, docTalking ? "talk" : "idle");
                cutsceneChars.marty.animate(game.clockTime, !docTalking ? "talk" : "idle");
                cutsceneChars.einie.animate(game.clockTime);
            }
            if (skyDome) skyDome.update(game.clockTime, camera.position);
            return;
        }

        if (game.mode === "timejump") {
            game.jumpTimer -= dt;
            const act = ACTS[game.actIdx];
            if (delorean.group.visible) {
                delorean.group.position.z -= 90 * dt;
                spawnFireTrail3D(delorean.group.position.x, delorean.group.position.y, delorean.group.position.z);
            }
            fireParticles.forEach((fp) => {
                fp.life -= dt;
                fp.mesh.material.opacity = Math.max(0, fp.life * 1.4);
            });
            window.BttfAudio.updateEngine(false, 88, act.mode);
            if (skyDome) skyDome.update(game.clockTime, camera.position);

            if (game.jumpTimer <= 0) {
                if (game.actIdx + 1 < ACTS.length) {
                    const nextIdx = game.actIdx + 1;
                    if (nextIdx > game.unlockedIdx) {
                        game.unlockedIdx = nextIdx;
                        localStorage.setItem("bttf3d_unlocked", String(nextIdx));
                    }
                    startActCutscene(nextIdx);
                } else {
                    triggerTrilogyVictory();
                }
            }
            return;
        }

        if (game.mode !== "playing") {
            if (skyDome) skyDome.update(game.clockTime, camera.position);
            return;
        }

        // ACTIVE 3D GAMEPLAY
        const act = ACTS[game.actIdx];
        const ready = game.charge >= 100;

        let steerInput = 0;
        if (game.keys.ArrowLeft || game.keys.KeyA) steerInput -= 1;
        if (game.keys.ArrowRight || game.keys.KeyD) steerInput += 1;
        game.steerVal += (steerInput - game.steerVal) * Math.min(1, dt * 10);

        const lateralSpeed = act.mode === "hoverboard" ? 10.5 : 9.4;
        const maxLane = act.mode === "rail" ? 3.8 : 5.4;
        game.playerX = Math.max(-maxLane, Math.min(maxLane, game.playerX + game.steerVal * lateralSpeed * dt));

        if (act.mode === "hover") {
            if (game.keys.ArrowUp || game.keys.KeyW) game.playerY += 5.2 * dt;
            if (game.keys.ArrowDown || game.keys.KeyS) game.playerY -= 5.2 * dt;
            game.playerY = Math.max(0.5, Math.min(4.8, game.playerY));
        } else {
            game.playerY = 0;
        }

        const throttle = game.keys.Space || (act.mode !== "hover" && (game.keys.ArrowUp || game.keys.KeyW));
        const braking = act.mode !== "hover" && (game.keys.ArrowDown || game.keys.KeyS);

        if (throttle && (game.boost > 2 || ready)) {
            const cap = ready ? 90.5 : 83.5;
            game.mph = Math.min(cap, game.mph + (ready ? 22 : 16) * dt);
            if (!ready) game.boost = Math.max(0, game.boost - 20 * dt);
        } else if (braking) {
            game.mph = Math.max(30, game.mph - 26 * dt);
            game.boost = Math.min(100, game.boost + 20 * dt);
        } else {
            game.mph += (act.baseSpeed - game.mph) * Math.min(1, dt * 1.8);
            game.boost = Math.min(100, game.boost + 16 * dt);
        }

        window.BttfAudio.updateEngine(true, game.mph, act.mode);

        const worldVel = game.mph * 0.78;
        game.distance += worldVel * dt;
        game.score += Math.floor(worldVel * dt * 0.5);
        game.invuln = Math.max(0, game.invuln - dt);
        game.shake = Math.max(0, game.shake - dt * 14);

        const worldPlayerX = roadCurveX(0) + game.playerX;

        if (act.mode === "hoverboard") {
            hoverMarty.group.position.set(worldPlayerX, 0.24, 0);
            hoverMarty.animate(game.clockTime, game.steerVal);
            if (biffBossCar) {
                const biffLane = Math.sin(game.clockTime * 1.15) * 3.6;
                const biffX = roadCurveX(-17) + biffLane;
                biffBossCar.position.set(biffX, 0, -17);
                if (Math.abs(worldPlayerX - biffX) < 1.85) {
                    game.charge = Math.min(100, game.charge + dt * 5.2);
                }
            }
        } else {
            delorean.group.position.set(worldPlayerX, game.playerY, 0);
            delorean.group.rotation.y = -game.steerVal * 0.16;
            delorean.update(dt, { mph: game.mph, steer: game.steerVal, time: game.clockTime, braking });
        }

        // Act VI Steam Locomotive #131 + billowing 3D steam puffs!
        if (steamLoco) {
            const heatLv = game.charge >= 85 ? 3 : game.charge >= 50 ? 2 : game.charge >= 20 ? 1 : 0;
            const locoX = roadCurveX(7.6);
            steamLoco.group.position.x = locoX;
            steamLoco.setLogHeat(heatLv);
            steamLoco.update(dt, worldVel);

            game.smokeTimer -= dt;
            if (game.smokeTimer <= 0) {
                spawnLocomotiveSmoke(locoX, 7.6, heatLv);
                game.smokeTimer = 0.09;
            }
        }

        for (let i = smokeParticles.length - 1; i >= 0; i--) {
            const sp = smokeParticles[i];
            sp.life -= dt;
            sp.mesh.position.y += 2.6 * dt;
            sp.mesh.position.z += worldVel * 0.45 * dt;
            sp.mesh.scale.addScalar(dt * 1.8);
            sp.mesh.material.opacity = Math.max(0, sp.life * 0.5);
            if (sp.life <= 0) {
                worldGroup.remove(sp.mesh);
                smokeParticles.splice(i, 1);
            }
        }

        const segLen = 8;
        const totalLen = roadSegments.length * segLen;
        roadSegments.forEach((seg) => {
            seg.position.z += worldVel * dt;
            if (seg.position.z > 28) seg.position.z -= totalLen;
            seg.position.x = roadCurveX(seg.position.z);
        });

        if (landmarkMesh) {
            const targetZ = -155 + (Math.min(100, game.charge) / 100) * 118;
            landmarkMesh.position.z += (targetZ - landmarkMesh.position.z) * Math.min(1, dt * 2);
            landmarkMesh.position.x = roadCurveX(landmarkMesh.position.z) + (act.landmarkType === "clocktower" ? 0 : 12);
        }

        if (game.mph >= 84 && act.mode !== "hoverboard") {
            spawnFireTrail3D(worldPlayerX, game.playerY, 0);
        }
        for (let i = fireParticles.length - 1; i >= 0; i--) {
            const fp = fireParticles[i];
            fp.mesh.position.z += worldVel * dt;
            fp.life -= dt;
            fp.mesh.material.opacity = Math.max(0, fp.life * 1.4);
            if (fp.life <= 0) {
                worldGroup.remove(fp.mesh);
                fireParticles.splice(i, 1);
            }
        }

        if (ready && (game.mph >= 88 || (act.mode === "hoverboard" && throttle))) {
            window.BttfAudio.playSfx("timejump");
            game.mode = "timejump";
            game.jumpTimer = 1.75;
            game.postFlash = 1.15;
            game.score += 1500;
            return;
        }

        if (act.weather === "storm") {
            game.lightningTimer -= dt;
            if (game.lightningTimer <= 0) {
                game.lightningTimer = 3.5 + Math.random() * 4.5;
                window.BttfAudio.playSfx("thunder");
                game.postFlash = 0.55;
            }
        }

        if (weatherParticles) {
            const arr = weatherParticles.geometry.attributes.position.array;
            for (let i = 0; i < arr.length; i += 3) {
                arr[i + 1] -= (act.weather === "storm" ? 26 : 3) * dt;
                arr[i + 2] += worldVel * 0.8 * dt;
                if (arr[i + 1] < 0) arr[i + 1] = 18;
                if (arr[i + 2] > 14) arr[i + 2] = -70;
            }
            weatherParticles.geometry.attributes.position.needsUpdate = true;
        }

        game.spawnTimer -= dt;
        if (game.spawnTimer <= 0) {
            spawn3DObstacle(act);
            game.spawnTimer = 0.72 + Math.random() * 0.55;
        }

        for (let i = obstacles.length - 1; i >= 0; i--) {
            const o = obstacles[i];
            const relVel = o.behavior === "pine" ? worldVel : worldVel * (1 - o.speedFactor * 0.35);
            o.z += relVel * dt;

            if (o.behavior === "hunter" && o.z > -85 && o.z < -8) {
                const diff = game.playerX - o.laneOffset;
                o.laneOffset += Math.sign(diff) * Math.min(Math.abs(diff), 2.2 * dt);
            }

            const ox = roadCurveX(o.z) + o.laneOffset;
            o.mesh.position.set(ox, o.y, o.z);

            if (o.z > 18) {
                worldGroup.remove(o.mesh);
                obstacles.splice(i, 1);
                continue;
            }

            const dy = Math.abs(game.playerY - o.y);
            if (Math.abs(o.z) < 2.6 && Math.abs(worldPlayerX - ox) < o.radius + 0.65 && dy < 1.35) {
                if (o.behavior === "pine") {
                    game.pineHit = true;
                    window.BttfAudio.playSfx("pickup");
                    if (landmarkMesh) {
                        worldGroup.remove(landmarkMesh);
                        landmarkMesh = window.BttfModels.createTwinPinesSign(true);
                        landmarkMesh.position.set(12, 0, -60);
                        worldGroup.add(landmarkMesh);
                    }
                    worldGroup.remove(o.mesh);
                    obstacles.splice(i, 1);
                    continue;
                }

                if (game.invuln <= 0) {
                    window.BttfAudio.playSfx("hit");
                    game.hull--;
                    game.invuln = 1.5;
                    game.shake = 0.45;
                    game.mph = Math.max(32, game.mph - 18);
                    worldGroup.remove(o.mesh);
                    obstacles.splice(i, 1);

                    if (game.hull <= 0) {
                        triggerGameOver();
                        return;
                    }
                }
            }
        }

        game.pickupTimer -= dt;
        if (game.pickupTimer <= 0) {
            spawn3DPickup(act);
            game.pickupTimer = 0.95 + Math.random() * 0.55;
        }

        for (let i = pickups.length - 1; i >= 0; i--) {
            const p = pickups[i];
            p.z += worldVel * dt;
            const px = roadCurveX(p.z) + p.laneOffset;
            p.mesh.position.set(px, p.y, p.z);
            p.mesh.rotation.y += dt * 3.2;

            if (p.z > 14) {
                worldGroup.remove(p.mesh);
                pickups.splice(i, 1);
                continue;
            }

            if (Math.abs(p.z) < 2.5 && Math.abs(worldPlayerX - px) < 1.75 && Math.abs(game.playerY - (act.mode === "hover" ? p.y : 0)) < 1.5) {
                window.BttfAudio.playSfx("pickup");
                game.charge = Math.min(100, game.charge + act.chargePerPickup);
                game.boost = Math.min(100, game.boost + 24);
                game.score += 200;
                worldGroup.remove(p.mesh);
                pickups.splice(i, 1);
            }
        }

        const sx = (Math.random() - 0.5) * game.shake;
        const sy = (Math.random() - 0.5) * game.shake;
        if (game.camMode === 1) {
            camera.position.set(worldPlayerX + sx, game.playerY + 1.32 + sy, -0.55);
            camera.lookAt(roadCurveX(-28) + game.playerX * 0.5, game.playerY + 1.1, -28);
        } else if (game.camMode === 2) {
            camera.position.set(worldPlayerX + 3.4 + sx, game.playerY + 2.5 + sy, 6.4);
            camera.lookAt(worldPlayerX, game.playerY + 0.9, -12);
        } else {
            const camZ = act.mode === "rail" ? 6.2 : 7.2;
            const camY = act.mode === "rail" ? 3.2 : 2.65;
            camera.position.set(worldPlayerX * 0.82 + sx, game.playerY + camY + sy, camZ);
            camera.lookAt(roadCurveX(-16) + game.playerX * 0.55, game.playerY + 0.95, -16);
        }
        camera.fov = 52 + Math.max(0, (game.mph - 48) * 0.36);
        camera.updateProjectionMatrix();

        if (skyDome) skyDome.update(game.clockTime, camera.position);
        updateHudDOM();
    }

    function triggerGameOver() {
        const act = ACTS[game.actIdx];
        game.mode = "gameover";
        window.BttfAudio.updateEngine(false, 0, act.mode);
        const modal = document.getElementById("bttfCenterModal");
        modal.classList.remove("d-none");
        document.getElementById("bttfCenterModalContent").innerHTML =
            '<div class="small fw-bold text-uppercase mb-1" style="color:#f87171;letter-spacing:0.12em;">Časový paradox</div>' +
            '<h3 class="fw-bolder mb-2">DeLorean byl vážně poškozen</h3>' +
            '<p class="small text-muted mb-3">Uvízl jsi v éře <strong>' + act.title + "</strong>. Časové obvody čekají na restart kapitoly.</p>" +
            '<div class="d-flex gap-2 justify-content-center">' +
                '<button type="button" class="bttf-primary-cta" style="width:auto;" id="btnRetryAct">Opakovat Akt ' + act.id + "</button>" +
                '<button type="button" class="bttf-hw-btn" id="btnFailToMenu">Hlavní menu</button>' +
            "</div>";
        document.getElementById("btnRetryAct").addEventListener("click", () => {
            modal.classList.add("d-none");
            beginActGameplay();
        });
        document.getElementById("btnFailToMenu").addEventListener("click", enterMenuMode);
    }

    function triggerTrilogyVictory() {
        game.mode = "victory";
        window.BttfAudio.updateEngine(false, 0, "road");
        const modal = document.getElementById("bttfCenterModal");
        modal.classList.remove("d-none");
        document.getElementById("bttfCenterModalContent").innerHTML =
            '<div class="small fw-bold text-uppercase mb-1" style="color:#4ade80;letter-spacing:0.12em;">27. října 1985 – Eastwood Ravine</div>' +
            '<h3 class="fw-bolder mb-2">Trilogie dokončena</h3>' +
            '<p class="small text-muted mb-3">Provedl jsi DeLorean DMC-12 všemi třemi filmy od Twin Pines Mall přes budoucnost 2015 až po parní lokomotivu v roce 1885. Celkové skóre: <strong class="text-white">' + game.score.toLocaleString("cs-CZ") + "</strong></p>" +
            '<div class="d-flex gap-2 justify-content-center">' +
                '<button type="button" class="bttf-primary-cta" style="width:auto;" id="btnWinShowroom">Prohlédnout 3D modely v garáži</button>' +
                '<button type="button" class="bttf-hw-btn" id="btnWinClose">Zpět na web</button>' +
            "</div>";
        document.getElementById("btnWinShowroom").addEventListener("click", () => {
            game.menuTab = "showroom";
            enterMenuMode();
        });
        document.getElementById("btnWinClose").addEventListener("click", closeGame);
    }

    function onKeyDown(e) {
        if (!overlay || overlay.style.display === "none") return;
        if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) {
            e.preventDefault();
        }
        game.keys[e.code] = true;

        if (e.code === "KeyC" && game.mode === "playing") {
            game.camMode = (game.camMode + 1) % 3;
        }
        if ((e.code === "Space" || e.code === "Enter") && game.mode === "cutscene") {
            advanceDialogue();
        }
        if (e.key === "Escape") {
            closeGame();
        }
    }

    function onKeyUp(e) {
        game.keys[e.code] = false;
    }

    let lastTime = 0;
    function mainLoop(ts) {
        if (!overlay || overlay.style.display === "none") {
            animFrame = null;
            return;
        }
        const dt = Math.min(0.05, (ts - (lastTime || ts)) / 1000);
        lastTime = ts;
        updateFrame(dt);

        if (renderer && scene && camera) {
            const speedWarp = game.mode === "playing" ? Math.max(0, (game.mph - 72) / 16) : (game.mode === "timejump" ? 1.2 : 0);
            if (postProcessor) {
                postProcessor.render(scene, camera, {
                    bloom: game.mode === "timejump" ? 1.45 : 0.88,
                    chromatic: speedWarp,
                    flash: game.postFlash,
                    time: game.clockTime
                });
            } else {
                renderer.render(scene, camera);
            }
        }
        animFrame = requestAnimationFrame(mainLoop);
    }

    function openGame() {
        const carolToggle = document.getElementById("carolToggleBtn");
        const carolWrap = document.querySelector(".carol-nav-control");
        if (carolToggle && carolWrap && carolWrap.classList.contains("is-playing")) {
            carolToggle.click();
        }

        buildDOM();
        overlay.style.display = "flex";
        initThree();
        onResize();
        enterMenuMode();
        lastTime = 0;
        if (!animFrame) animFrame = requestAnimationFrame(mainLoop);
    }

    function closeGame() {
        if (window.BttfAudio) window.BttfAudio.stopMusic();
        if (overlay) overlay.style.display = "none";
        if (animFrame) {
            cancelAnimationFrame(animFrame);
            animFrame = null;
        }
    }

    window.openBttfGame = openGame;
})();
