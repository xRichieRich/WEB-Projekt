/* ==========================================================================
   BACK TO THE FUTURE 3D – High-Detail Sculpted PBR Models & Organic Characters
   ========================================================================== */
(function () {
    "use strict";

    function makeCanvasTex(w, h, drawFn) {
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        const ctx = c.getContext("2d");
        drawFn(ctx, w, h);
        const tex = new THREE.CanvasTexture(c);
        tex.needsUpdate = true;
        return tex;
    }

    let cachedSteelTex = null;
    function getBrushedSteelTexture() {
        if (cachedSteelTex) return cachedSteelTex;
        cachedSteelTex = makeCanvasTex(512, 512, (ctx, w, h) => {
            ctx.fillStyle = "#c4ccd6";
            ctx.fillRect(0, 0, w, h);
            for (let y = 0; y < h; y++) {
                const v = 178 + Math.floor(Math.random() * 38);
                ctx.fillStyle = `rgb(${v},${v + 3},${v + 8})`;
                ctx.fillRect(0, y, w, 1);
            }
            for (let i = 0; i < 420; i++) {
                const y = Math.random() * h;
                const x = Math.random() * w;
                const len = 40 + Math.random() * 180;
                ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.18)" : "rgba(30,41,59,0.14)";
                ctx.fillRect(x, y, len, 1);
            }
        });
        cachedSteelTex.wrapS = THREE.RepeatWrapping;
        cachedSteelTex.wrapT = THREE.RepeatWrapping;
        cachedSteelTex.repeat.set(2, 2);
        return cachedSteelTex;
    }

    let cachedShadowTex = null;
    function getContactShadowTexture() {
        if (cachedShadowTex) return cachedShadowTex;
        cachedShadowTex = makeCanvasTex(128, 256, (ctx, w, h) => {
            const g = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.48);
            g.addColorStop(0, "rgba(0,0,0,0.82)");
            g.addColorStop(0.65, "rgba(0,0,0,0.48)");
            g.addColorStop(1, "rgba(0,0,0,0)");
            ctx.save();
            ctx.scale(1, h / w);
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, w, w);
            ctx.restore();
        });
        return cachedShadowTex;
    }

    let cachedBeamTex = null;
    function getVolumetricBeamTexture() {
        if (cachedBeamTex) return cachedBeamTex;
        cachedBeamTex = makeCanvasTex(64, 256, (ctx, w, h) => {
            const g = ctx.createLinearGradient(0, 0, 0, h);
            g.addColorStop(0, "rgba(224, 242, 254, 0.36)");
            g.addColorStop(0.45, "rgba(186, 230, 253, 0.12)");
            g.addColorStop(1, "rgba(186, 230, 253, 0)");
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, w, h);
        });
        return cachedBeamTex;
    }

    function getOutatimePlateTexture() {
        return makeCanvasTex(256, 128, (ctx, w, h) => {
            ctx.fillStyle = "#f8fafc";
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = "#1e3a8a";
            ctx.lineWidth = 8;
            ctx.strokeRect(4, 4, w - 8, h - 8);
            const g = ctx.createLinearGradient(0, 14, 0, 42);
            g.addColorStop(0, "#ef4444");
            g.addColorStop(1, "#f59e0b");
            ctx.fillStyle = g;
            ctx.fillRect(26, 14, w - 52, 24);
            ctx.fillStyle = "#ffffff";
            ctx.font = "italic bold 20px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("CALIFORNIA", w / 2, 33);
            ctx.fillStyle = "#1d4ed8";
            ctx.font = "900 40px monospace";
            ctx.fillText("OUTATIME", w / 2, 96);
        });
    }

    function getTaillightTexture() {
        return makeCanvasTex(256, 64, (ctx, w, h) => {
            ctx.fillStyle = "#0b0d12";
            ctx.fillRect(0, 0, w, h);
            const cols = 12, rows = 3;
            const cw = w / cols, ch = h / rows;
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    if (r === 0) ctx.fillStyle = c < 3 || c > 8 ? "#f59e0b" : "#dc2626";
                    else if (r === 1) ctx.fillStyle = c === 4 || c === 7 ? "#f8fafc" : "#ef4444";
                    else ctx.fillStyle = "#b91c1c";
                    ctx.fillRect(c * cw + 2, r * ch + 2, cw - 4, ch - 4);
                }
            }
        });
    }

    function getHoverboardTexture() {
        return makeCanvasTex(256, 128, (ctx, w, h) => {
            ctx.fillStyle = "#ec4899";
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = "#a3e635";
            ctx.beginPath();
            ctx.moveTo(20, 20);
            ctx.lineTo(w - 30, 32);
            ctx.lineTo(w - 50, h - 24);
            ctx.lineTo(35, h - 20);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = "#7e22ce";
            ctx.beginPath();
            ctx.arc(w / 2, h / 2, 34, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#fde047";
            ctx.font = "900 22px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("MATTEL", w / 2, h / 2 + 8);
        });
    }

    // =========================================================================
    // 1. SCULPTED PBR DELOREAN DMC-12 TIME MACHINE
    // =========================================================================
    function createDeLoreanModel(options = {}) {
        const root = new THREE.Group();

        // Soft grounding AO contact shadow under the vehicle
        const aoShadow = new THREE.Mesh(
            new THREE.PlaneGeometry(2.7, 5.3),
            new THREE.MeshBasicMaterial({
                map: getContactShadowTexture(),
                transparent: true,
                depthWrite: false,
                opacity: 0.85
            })
        );
        aoShadow.rotation.x = -Math.PI / 2;
        aoShadow.position.y = 0.02;
        root.add(aoShadow);

        const chassis = new THREE.Group();
        root.add(chassis);

        const steelTex = getBrushedSteelTexture();
        const steelMat = new THREE.MeshStandardMaterial({
            color: 0xdbe3ec,
            map: steelTex,
            bumpMap: steelTex,
            bumpScale: 0.008,
            roughnessMap: steelTex,
            metalness: 0.92,
            roughness: 0.23,
            envMapIntensity: 1.55
        });
        const darkTrimMat = new THREE.MeshStandardMaterial({
            color: 0x161920,
            metalness: 0.3,
            roughness: 0.62
        });
        const rubberMat = new THREE.MeshStandardMaterial({
            color: 0x0e1014,
            metalness: 0.08,
            roughness: 0.86
        });
        const glassMat = new THREE.MeshPhysicalMaterial({
            color: 0x07101e,
            metalness: 0.15,
            roughness: 0.08,
            envMapIntensity: 1.8,
            transparent: true,
            opacity: 0.78
        });
        const chromeMat = new THREE.MeshStandardMaterial({
            color: 0xf8fafc,
            metalness: 0.98,
            roughness: 0.09,
            envMapIntensity: 1.8
        });
        const fluxMat = new THREE.MeshStandardMaterial({
            color: 0x7dd3fc,
            emissive: 0x0ea5e9,
            emissiveIntensity: 1.8,
            metalness: 0.3,
            roughness: 0.2
        });
        const cableRedMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 });
        const cableYellowMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.45 });

        // --- Giugiaro Wedge Body with True Curved Wheel-Arch Cutouts ---
        const sideShape = new THREE.Shape();
        sideShape.moveTo(-2.34, 0.34);
        sideShape.lineTo(-2.20, 0.57);
        sideShape.lineTo(-1.02, 0.79);
        sideShape.lineTo(-0.24, 1.22);
        sideShape.lineTo(0.60, 1.23);
        sideShape.lineTo(1.94, 0.87);
        sideShape.lineTo(2.26, 0.85);
        sideShape.lineTo(2.25, 0.36);
        sideShape.lineTo(1.78, 0.32);
        // Rear curved wheel arch cutout!
        sideShape.absarc(1.34, 0.36, 0.43, 0, Math.PI, false);
        sideShape.lineTo(-0.93, 0.30);
        // Front curved wheel arch cutout!
        sideShape.absarc(-1.36, 0.35, 0.41, 0, Math.PI, false);
        sideShape.lineTo(-2.24, 0.30);
        sideShape.closePath();

        const rawBodyGeo = new THREE.ExtrudeGeometry(sideShape, {
            steps: 1,
            depth: 1.84,
            bevelEnabled: true,
            bevelThickness: 0.085,
            bevelSize: 0.06,
            bevelSegments: 4
        });
        rawBodyGeo.rotateY(Math.PI / 2);
        rawBodyGeo.translate(-0.92, 0, 0);
        rawBodyGeo.scale(1, 1, -1);
        rawBodyGeo.computeVertexNormals();

        const mainBody = new THREE.Mesh(rawBodyGeo, steelMat);
        mainBody.castShadow = true;
        mainBody.receiveShadow = true;
        chassis.add(mainBody);

        // Dark inner underbody chassis tub (fills behind wheel wells cleanly)
        const innerTub = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.38, 4.1), rubberMat);
        innerTub.position.set(0, 0.44, 0);
        chassis.add(innerTub);

        // Sculpted Rounded Wheel-Arch Lips (Torus arches on all 4 fenders!)
        [
            [-0.96, 0.36, -1.36, 0.41],
            [0.96, 0.36, -1.36, 0.41],
            [-0.98, 0.37, 1.34, 0.43],
            [0.98, 0.37, 1.34, 0.43]
        ].forEach(([ax, ay, az, ar]) => {
            const lip = new THREE.Mesh(new THREE.TorusGeometry(ar, 0.055, 10, 22, Math.PI), steelMat);
            lip.rotation.y = Math.PI / 2;
            lip.position.set(ax, ay, az);
            lip.castShadow = true;
            chassis.add(lip);
        });

        // Hood center crease & A-pillars / B-pillar quarter vents
        const hoodCrease = new THREE.Mesh(new THREE.BoxGeometry(1.40, 0.02, 1.08), steelMat);
        hoodCrease.position.set(0, 0.70, -1.58);
        hoodCrease.rotation.x = 0.19;
        chassis.add(hoodCrease);

        [-0.86, 0.86].forEach((px) => {
            const aPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 0.94, 8), steelMat);
            aPillar.position.set(px, 1.01, -0.62);
            aPillar.rotation.x = 0.98;
            chassis.add(aPillar);

            const quarterVent = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.28, 0.36), darkTrimMat);
            quarterVent.position.set(px * 1.12, 0.98, 0.78);
            quarterVent.rotation.x = -0.35;
            chassis.add(quarterVent);
        });

        // Black side rub-strips & lower sills
        [-1.02, 1.02].forEach((sx) => {
            const strip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.055, 4.38), darkTrimMat);
            strip.position.set(sx, 0.54, -0.02);
            chassis.add(strip);
        });

        // Front Fascia, Chin Spoiler, DMC Slash & HDR Headlights + Volumetric Cones
        const frontFascia = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.28, 0.22), darkTrimMat);
        frontFascia.position.set(0, 0.43, -2.29);
        const chinSpoiler = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.10, 0.28), darkTrimMat);
        chinSpoiler.position.set(0, 0.24, -2.25);
        const dmcSlash = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.035, 0.03), chromeMat);
        dmcSlash.position.set(0, 0.45, -2.41);
        dmcSlash.rotation.z = 0.22;
        chassis.add(frontFascia, chinSpoiler, dmcSlash);

        const headlightMat = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            emissive: 0xe0f2fe,
            emissiveIntensity: 3.4 // HDR bloom trigger!
        });
        const amberMat = new THREE.MeshStandardMaterial({
            color: 0xf59e0b,
            emissive: 0xf59e0b,
            emissiveIntensity: 1.6
        });
        [-0.76, -0.54, 0.54, 0.76].forEach((hx) => {
            const hl = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.09, 0.04), headlightMat);
            hl.position.set(hx, 0.47, -2.40);
            chassis.add(hl);
        });
        [-0.78, 0.78].forEach((ax) => {
            const amb = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.05, 0.04), amberMat);
            amb.position.set(ax, 0.33, -2.40);
            chassis.add(amb);
        });

        // Volumetric soft headlight cones
        const beamMat = new THREE.MeshBasicMaterial({
            map: getVolumetricBeamTexture(),
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide
        });
        [-0.65, 0.65].forEach((bx) => {
            const cone = new THREE.Mesh(new THREE.ConeGeometry(1.45, 9.5, 16, 1, true), beamMat);
            cone.rotation.x = Math.PI / 2 + 0.06;
            cone.position.set(bx, 0.34, -7.1);
            chassis.add(cone);
        });

        // Steeply raked reflective windshield
        const windshield = new THREE.Mesh(new THREE.PlaneGeometry(1.68, 0.92), glassMat);
        windshield.position.set(0, 1.01, -0.61);
        windshield.rotation.x = -Math.PI / 2 + 0.54;
        chassis.add(windshield);

        // Detailed Cabin Interior
        const interior = new THREE.Group();
        chassis.add(interior);
        const seatMat = new THREE.MeshStandardMaterial({ color: 0x2c3545, roughness: 0.75 });
        [-0.42, 0.42].forEach((sx) => {
            const seatBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.52), seatMat);
            seatBase.position.set(sx, 0.44, 0.08);
            const seatBack = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.62, 0.12), seatMat);
            seatBack.position.set(sx, 0.76, 0.32);
            seatBack.rotation.x = -0.18;
            interior.add(seatBase, seatBack);
        });
        const dash = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.28, 0.42), darkTrimMat);
        dash.position.set(0, 0.72, -0.45);
        const tcdBox = new THREE.Mesh(
            new THREE.BoxGeometry(0.32, 0.18, 0.22),
            new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0xef4444, emissiveIntensity: 1.8 })
        );
        tcdBox.position.set(0, 0.86, -0.38);
        const steeringWheel = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.022, 8, 20), darkTrimMat);
        steeringWheel.position.set(-0.42, 0.78, -0.22);
        steeringWheel.rotation.x = -0.35;
        const fluxCase = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.34, 0.1), darkTrimMat);
        fluxCase.position.set(0, 0.94, 0.46);
        const fluxCore = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.08, 0),
            new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0x38bdf8, emissiveIntensity: 3.5 })
        );
        fluxCore.position.set(0, 0.94, 0.40);
        interior.add(dash, tcdBox, steeringWheel, fluxCase, fluxCore);

        // Animated Gullwing Doors
        const leftDoorPivot = new THREE.Group();
        leftDoorPivot.position.set(-0.22, 1.23, 0.14);
        const rightDoorPivot = new THREE.Group();
        rightDoorPivot.position.set(0.22, 1.23, 0.14);
        chassis.add(leftDoorPivot, rightDoorPivot);

        function buildGullwingDoor(side) {
            const dg = new THREE.Group();
            const roofWing = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.05, 0.80), steelMat);
            roofWing.position.set(side * 0.34, 0, 0);
            const windowPane = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.44, 0.78), glassMat);
            windowPane.position.set(side * 0.69, -0.21, 0);
            windowPane.rotation.z = side * 0.22;
            const lowerPanel = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.46, 0.86), steelMat);
            lowerPanel.position.set(side * 0.76, -0.58, 0);
            const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.12), darkTrimMat);
            mirror.position.set(side * 0.86, -0.38, -0.36);
            dg.add(roofWing, windowPane, lowerPanel, mirror);
            return dg;
        }
        leftDoorPivot.add(buildGullwingDoor(-1));
        rightDoorPivot.add(buildGullwingDoor(1));

        // Stepped Rear Sun Louvers
        for (let i = 0; i < 7; i++) {
            const slat = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.035, 0.17), darkTrimMat);
            const t = i / 6;
            slat.position.set(0, 1.18 - t * 0.28, 0.72 + t * 1.05);
            slat.rotation.x = 0.24;
            chassis.add(slat);
        }

        // Rear Fascia, HDR Brake/Taillights & OUTATIME License Plate
        const rearFascia = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.48, 0.14), darkTrimMat);
        rearFascia.position.set(0, 0.58, 2.25);
        chassis.add(rearFascia);

        const tailTex = getTaillightTexture();
        const tailMat = new THREE.MeshStandardMaterial({
            map: tailTex,
            emissiveMap: tailTex,
            emissive: 0xff2d20,
            emissiveIntensity: 2.1
        });
        [-0.58, 0.58].forEach((tx) => {
            const tl = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.16), tailMat);
            tl.position.set(tx, 0.66, 2.33);
            chassis.add(tl);
        });

        const plateMesh = new THREE.Mesh(
            new THREE.PlaneGeometry(0.38, 0.19),
            new THREE.MeshStandardMaterial({ map: getOutatimePlateTexture(), roughness: 0.3 })
        );
        plateMesh.position.set(0, 0.64, 2.335);
        chassis.add(plateMesh);

        // Twin Rear Propulsion Vents + 3D Curved Braided Stainless Hoses
        const ventGlowMat = new THREE.MeshStandardMaterial({
            color: 0x7dd3fc,
            emissive: 0x0ea5e9,
            emissiveIntensity: 2.2
        });
        [-0.56, 0.56].forEach((vx) => {
            const ventHousing = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.35, 0.70), darkTrimMat);
            ventHousing.position.set(vx, 0.98, 1.92);
            ventHousing.rotation.x = -0.15;
            const ventCore = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.22, 0.06), ventGlowMat);
            ventCore.position.set(vx, 0.96, 2.28);
            chassis.add(ventHousing, ventCore);

            // Curved 3D braided hose from central reactor into propulsion vent!
            const hoseCurve = new THREE.CatmullRomCurve3([
                new THREE.Vector3(vx * 0.35, 1.08, 1.38),
                new THREE.Vector3(vx * 1.18, 1.18, 1.56),
                new THREE.Vector3(vx * 0.95, 1.06, 1.88)
            ]);
            const hose = new THREE.Mesh(new THREE.TubeGeometry(hoseCurve, 14, 0.042, 8, false), chromeMat);
            chassis.add(hose);
        });

        // HDR Glowing Exterior Flux Bands & Cables
        const frontFluxBand = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.075, 0.12), fluxMat);
        frontFluxBand.position.set(0, 0.57, -2.31);
        const roofFluxArch = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.085, 0.16), fluxMat);
        roofFluxArch.position.set(0, 1.25, 0.58);
        chassis.add(frontFluxBand, roofFluxArch);

        [-0.99, 0.99].forEach((cx) => {
            const sideFlux = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, 1.48), fluxMat);
            sideFlux.position.set(cx, 0.72, 1.25);
            const redCable = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 3.6, 8), cableRedMat);
            redCable.rotation.x = Math.PI / 2;
            redCable.position.set(cx * 0.98, 0.62, 0.1);
            const yelCable = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 3.2, 8), cableYellowMat);
            yelCable.rotation.x = Math.PI / 2;
            yelCable.position.set(cx * 0.98, 0.58, 0.15);
            chassis.add(sideFlux, redCable, yelCable);
        });

        // Era-Specific Attachments
        const plutoniumGroup = new THREE.Group();
        const reactorBase = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.33, 0.22, 20), chromeMat);
        reactorBase.position.set(0, 1.04, 1.38);
        const reactorCap = new THREE.Mesh(
            new THREE.CylinderGeometry(0.22, 0.22, 0.08, 18),
            new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.5, roughness: 0.3 })
        );
        reactorCap.position.set(0, 1.17, 1.38);
        plutoniumGroup.add(reactorBase, reactorCap);
        chassis.add(plutoniumGroup);

        const hookGroup = new THREE.Group();
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.032, 2.35, 10), chromeMat);
        pole.position.set(0, 2.18, 1.55);
        pole.rotation.x = 0.16;
        const hookTip = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.024, 8, 16, Math.PI * 1.25), chromeMat);
        hookTip.position.set(0, 3.34, 1.74);
        hookGroup.add(pole, hookTip);
        hookGroup.visible = false;
        chassis.add(hookGroup);

        const mrFusionGroup = new THREE.Group();
        const mfBase = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.23, 0.24, 18), darkTrimMat);
        mfBase.position.set(0, 1.12, 1.42);
        const mfBody = new THREE.Mesh(
            new THREE.CylinderGeometry(0.14, 0.17, 0.32, 18),
            new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2 })
        );
        mfBody.position.set(0, 1.36, 1.42);
        const mfCap = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 0.12, 18), cableRedMat);
        mfCap.position.set(0, 1.56, 1.42);
        mrFusionGroup.add(mfBase, mfBody, mfCap);
        mrFusionGroup.visible = false;
        chassis.add(mrFusionGroup);

        const hoodBoxGroup = new THREE.Group();
        const woodTray = new THREE.Mesh(
            new THREE.BoxGeometry(0.62, 0.12, 0.48),
            new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.8 })
        );
        woodTray.position.set(0, 0.74, -1.48);
        woodTray.rotation.x = 0.18;
        hoodBoxGroup.add(woodTray);
        for (let i = -1; i <= 1; i++) {
            const tube = new THREE.Mesh(
                new THREE.CylinderGeometry(0.042, 0.042, 0.18, 12),
                new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf97316, emissiveIntensity: 2.4 })
            );
            tube.position.set(i * 0.16, 0.85, -1.48);
            hoodBoxGroup.add(tube);
        }
        hoodBoxGroup.visible = false;
        chassis.add(hoodBoxGroup);

        // 4 Transforming Wheels
        const wheels = [];
        const rimMat = new THREE.MeshStandardMaterial({ color: 0xd1d9e6, metalness: 0.88, roughness: 0.2 });
        const railRimMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, metalness: 0.65, roughness: 0.3 });
        const hoverGlowMat = new THREE.MeshStandardMaterial({
            color: 0x7dd3fc,
            emissive: 0x38bdf8,
            emissiveIntensity: 3.4
        });

        [
            { x: -0.96, y: 0.35, z: -1.36, front: true, side: -1 },
            { x: 0.96, y: 0.35, z: -1.36, front: true, side: 1 },
            { x: -0.98, y: 0.37, z: 1.34, front: false, side: -1 },
            { x: 0.98, y: 0.37, z: 1.34, front: false, side: 1 }
        ].forEach((wc) => {
            const steerPivot = new THREE.Group();
            steerPivot.position.set(wc.x, wc.y, wc.z);
            chassis.add(steerPivot);

            const foldPivot = new THREE.Group();
            steerPivot.add(foldPivot);

            const spinGroup = new THREE.Group();
            foldPivot.add(spinGroup);

            const r = wc.front ? 0.34 : 0.37;
            const tire = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.25, 28), rubberMat);
            tire.rotation.z = Math.PI / 2;
            tire.castShadow = true;

            const rim = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.66, r * 0.66, 0.26, 20), rimMat);
            rim.rotation.z = Math.PI / 2;

            for (let s = 0; s < 10; s++) {
                const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.024, r * 1.24), chromeMat);
                spoke.rotation.x = (s * Math.PI) / 10;
                spinGroup.add(spoke);
            }

            const hoverRing = new THREE.Mesh(new THREE.TorusGeometry(r * 0.68, 0.045, 10, 24), hoverGlowMat);
            hoverRing.rotation.y = Math.PI / 2;
            hoverRing.position.x = wc.side * 0.13;
            hoverRing.visible = false;

            const flange = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.93, r * 0.93, 0.04, 24), chromeMat);
            flange.rotation.z = Math.PI / 2;
            flange.position.x = -wc.side * 0.11;
            flange.visible = false;

            spinGroup.add(tire, rim, hoverRing, flange);
            wheels.push({ steerPivot, foldPivot, spinGroup, tire, rim, hoverRing, flange, wc });
        });

        if (options.enableSpotlights !== false) {
            [-0.62, 0.62].forEach((sx) => {
                const sp = new THREE.SpotLight(0xe0f2fe, 5.5, 48, Math.PI / 5.5, 0.5, 1.1);
                sp.position.set(sx, 0.52, -2.35);
                sp.target.position.set(sx * 1.1, 0.05, -22);
                chassis.add(sp, sp.target);
            });
        }

        // 3D Jagged Electric Arc Bolts jumping from Front Flux Band to Roof near 88 MPH!
        const arcBoltMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0 });
        const arcBolts = [];
        [-0.75, 0.75].forEach((ax) => {
            const curve = new THREE.CatmullRomCurve3([
                new THREE.Vector3(ax, 0.58, -2.30),
                new THREE.Vector3(ax * 1.15, 0.95, -1.45),
                new THREE.Vector3(ax * 0.9, 1.18, -0.55),
                new THREE.Vector3(ax * 0.85, 1.26, 0.55)
            ]);
            const bolt = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.025, 6, false), arcBoltMat);
            chassis.add(bolt);
            arcBolts.push(bolt);
        });

        // Sculpted driver Marty inside cabin
        const driverHead = new THREE.Mesh(
            new THREE.SphereGeometry(0.115, 16, 14),
            new THREE.MeshStandardMaterial({ color: 0xf1c27d })
        );
        driverHead.position.set(-0.42, 0.98, 0.16);
        const driverHair = new THREE.Mesh(
            new THREE.SphereGeometry(0.122, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58),
            new THREE.MeshStandardMaterial({ color: 0x451a03 })
        );
        driverHair.position.set(-0.42, 1.0, 0.17);
        const driverVest = new THREE.Mesh(
            new THREE.CapsuleGeometry(0.14, 0.16, 8, 12),
            new THREE.MeshStandardMaterial({ color: 0xea580c })
        );
        driverVest.position.set(-0.42, 0.74, 0.18);
        interior.add(driverHead, driverHair, driverVest);

        let currentEra = "1985";
        let targetHoverFold = 0;
        let currentHoverFold = 0;
        let targetDoorAngle = 0;
        let currentDoorAngle = 0;

        function setEraConfig(era) {
            currentEra = era;
            hookGroup.visible = era === "1955";
            mrFusionGroup.visible = era === "2015" || era === "1985A" || era === "1955_2" || era === "1885";
            plutoniumGroup.visible = !mrFusionGroup.visible;
            hoodBoxGroup.visible = era === "1885";
            targetHoverFold = era === "2015" ? Math.PI / 2 : 0;
            aoShadow.visible = era !== "2015";

            wheels.forEach((w) => {
                const isRail = era === "1885";
                w.tire.visible = !isRail;
                w.flange.visible = isRail;
                w.rim.material = isRail ? railRimMat : rimMat;
                w.hoverRing.visible = era === "2015";
            });
        }

        function setDoorsOpen(open) {
            targetDoorAngle = open ? 1.18 : 0;
        }

        function update(dt, stateInfo = {}) {
            const mph = stateInfo.mph || 0;
            const steer = stateInfo.steer || 0;
            const time = stateInfo.time || 0;
            const braking = !!stateInfo.braking;

            currentDoorAngle += (targetDoorAngle - currentDoorAngle) * Math.min(1, dt * 6);
            leftDoorPivot.rotation.z = -currentDoorAngle;
            rightDoorPivot.rotation.z = currentDoorAngle;

            currentHoverFold += (targetHoverFold - currentHoverFold) * Math.min(1, dt * 5);
            wheels.forEach((w) => {
                w.foldPivot.rotation.z = w.wc.side * currentHoverFold;
                w.steerPivot.rotation.y = w.wc.front && currentHoverFold < 0.3 ? -steer * 0.35 : 0;
                if (currentHoverFold < 0.5) {
                    w.spinGroup.rotation.x -= mph * 0.25 * dt;
                }
            });

            if (currentEra === "2015") {
                chassis.position.y = 0.28 + Math.sin(time * 3.5) * 0.07;
                chassis.rotation.z = -steer * 0.22;
            } else {
                chassis.position.y = 0;
                chassis.rotation.z = -steer * 0.05;
            }

            // HDR Taillights intensify on braking!
            tailMat.emissiveIntensity = braking ? 4.4 : 1.9;

            // HDR Flux bands & 80–88 MPH electric arcs
            const fluxRatio = Math.max(0, Math.min(1, (mph - 65) / 23));
            fluxMat.emissiveIntensity = 1.6 + fluxRatio * 5.2 + (fluxRatio > 0.5 ? Math.sin(time * 42) * 1.4 : 0);
            ventGlowMat.emissiveIntensity = 1.8 + (mph / 88) * 3.2;

            if (mph >= 80) {
                const flicker = Math.random() > 0.28 ? ((mph - 80) / 8) * 0.95 : 0.1;
                arcBoltMat.opacity = flicker;
                arcBolts.forEach((b, idx) => {
                    b.scale.x = 0.9 + Math.random() * 0.25;
                    b.rotation.z = (Math.random() - 0.5) * 0.08 * (idx === 0 ? 1 : -1);
                });
            } else {
                arcBoltMat.opacity = 0;
            }
        }

        setEraConfig(options.era || "1985");

        return { group: root, chassis, setEraConfig, setDoorsOpen, update };
    }

    // =========================================================================
    // 2. ORGANIC SCULPTED 3D CHARACTERS (Capsules, Spheres, Lathe Hats – Zero Box Heads!)
    // =========================================================================
    function createHoverboard() {
        const g = new THREE.Group();
        // Rounded stadium deck
        const shape = new THREE.Shape();
        shape.absarc(0, -0.31, 0.16, Math.PI, 0, false);
        shape.absarc(0, 0.31, 0.16, 0, Math.PI, false);
        shape.closePath();
        const geo = new THREE.ExtrudeGeometry(shape, {
            depth: 0.036,
            bevelEnabled: true,
            bevelThickness: 0.012,
            bevelSize: 0.012,
            bevelSegments: 3
        });
        geo.rotateX(Math.PI / 2);
        const deck = new THREE.Mesh(
            geo,
            new THREE.MeshStandardMaterial({ map: getHoverboardTexture(), roughness: 0.3 })
        );
        deck.position.y = 0.03;
        deck.castShadow = true;
        g.add(deck);

        const padMat = new THREE.MeshStandardMaterial({
            color: 0xf43f5e,
            emissive: 0x38bdf8,
            emissiveIntensity: 2.0
        });
        [-0.30, 0.30].forEach((pz) => {
            const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.04, 20), padMat);
            pad.position.set(0, -0.025, pz);
            g.add(pad);
        });
        return g;
    }

    function createEinsteinDog() {
        const g = new THREE.Group();
        const furMat = new THREE.MeshStandardMaterial({ color: 0x94806b, roughness: 0.92 });
        const darkFur = new THREE.MeshStandardMaterial({ color: 0x524538, roughness: 0.92 });

        // Organic shaggy capsule torso + chest tuft
        const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.155, 0.32, 10, 16), furMat);
        body.rotation.x = Math.PI / 2;
        body.position.set(0, 0.34, 0);
        body.castShadow = true;
        g.add(body);

        const headPivot = new THREE.Group();
        headPivot.position.set(0, 0.50, -0.26);
        g.add(headPivot);

        const skull = new THREE.Mesh(new THREE.SphereGeometry(0.145, 16, 14), furMat);
        const snout = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.09, 8, 12), furMat);
        snout.rotation.x = Math.PI / 2;
        snout.position.set(0, -0.03, -0.13);
        const nose = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.3 }));
        nose.position.set(0, 0.0, -0.22);
        const browTuft = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), furMat);
        browTuft.scale.set(1.4, 0.6, 0.9);
        browTuft.position.set(0, 0.07, -0.09);
        headPivot.add(skull, snout, nose, browTuft);

        [-0.13, 0.13].forEach((ex) => {
            const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.038, 0.12, 6, 10), darkFur);
            ear.position.set(ex, -0.04, -0.01);
            ear.rotation.z = ex > 0 ? -0.22 : 0.22;
            headPivot.add(ear);
        });

        // Doc's silver stopwatch collar!
        const collar = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.02, 8, 18), new THREE.MeshStandardMaterial({ color: 0xb91c1c }));
        collar.position.set(0, 0.42, -0.19);
        collar.rotation.x = Math.PI / 3;
        const watch = new THREE.Mesh(
            new THREE.CylinderGeometry(0.055, 0.055, 0.022, 18),
            new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.95, roughness: 0.12 })
        );
        watch.position.set(0, 0.30, -0.26);
        watch.rotation.x = Math.PI / 2;
        g.add(collar, watch);

        [[-0.09, -0.16], [0.09, -0.16], [-0.09, 0.18], [0.09, 0.18]].forEach(([lx, lz]) => {
            const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.16, 6, 10), furMat);
            leg.position.set(lx, 0.13, lz);
            g.add(leg);
        });
        const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.038, 0.15, 6, 10), darkFur);
        tail.rotation.x = 0.85;
        tail.position.set(0, 0.43, 0.31);
        g.add(tail);

        return {
            group: g,
            animate(t) {
                tail.rotation.y = Math.sin(t * 9) * 0.45;
                headPivot.rotation.z = Math.sin(t * 2.2) * 0.09;
            }
        };
    }

    function createHumanoid(cfg) {
        const root = new THREE.Group();
        root.scale.setScalar(cfg.scale || 1);

        const skinMat = new THREE.MeshStandardMaterial({ color: cfg.skin || 0xf2c38b, roughness: 0.58 });
        const torsoMat = new THREE.MeshStandardMaterial({ color: cfg.torsoColor || 0x2563eb, roughness: 0.68 });
        const vestMat = cfg.vestColor ? new THREE.MeshStandardMaterial({ color: cfg.vestColor, roughness: 0.52 }) : null;
        const pantsMat = new THREE.MeshStandardMaterial({ color: cfg.pantsColor || 0x1e3a8a, roughness: 0.78 });
        const shoeMat = new THREE.MeshStandardMaterial({ color: cfg.shoeColor || 0xf8fafc, roughness: 0.45 });
        const hairMat = new THREE.MeshStandardMaterial({ color: cfg.hairColor || 0x451a03, roughness: 0.82 });

        // Soft grounding shadow disc
        const charShadow = new THREE.Mesh(
            new THREE.CircleGeometry(0.36, 18),
            new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.42, depthWrite: false })
        );
        charShadow.rotation.x = -Math.PI / 2;
        charShadow.position.y = 0.015;
        root.add(charShadow);

        // Pelvis
        const hips = new THREE.Group();
        hips.position.y = 0.90;
        root.add(hips);

        const pelvis = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.14, 8, 14), pantsMat);
        pelvis.rotation.z = Math.PI / 2;
        hips.add(pelvis);

        // Sculpted Capsule Legs + Rounded Sneakers/Boots
        function makeLeg(side) {
            const pivot = new THREE.Group();
            pivot.position.set(side * 0.115, -0.05, 0);

            const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.078, 0.26, 8, 12), pantsMat);
            thigh.position.y = -0.19;
            thigh.castShadow = true;

            const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.28, 8, 12), pantsMat);
            shin.position.y = -0.52;
            shin.castShadow = true;

            const shoeGroup = new THREE.Group();
            shoeGroup.position.set(0, -0.76, -0.045);
            const shoeUpper = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.13, 8, 12), shoeMat);
            shoeUpper.rotation.x = Math.PI / 2;
            shoeUpper.scale.set(1.0, 1.0, 0.72);
            const sole = new THREE.Mesh(
                new THREE.BoxGeometry(0.15, 0.032, 0.27),
                new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.6 })
            );
            sole.position.y = -0.042;
            shoeGroup.add(shoeUpper, sole);

            if (cfg.nikeStripe) {
                const swoosh = new THREE.Mesh(
                    new THREE.BoxGeometry(0.156, 0.025, 0.13),
                    new THREE.MeshStandardMaterial({ color: 0xdc2626 })
                );
                swoosh.position.y = 0.0;
                shoeGroup.add(swoosh);
            }
            pivot.add(thigh, shin, shoeGroup);
            return pivot;
        }
        const leftLeg = makeLeg(-1);
        const rightLeg = makeLeg(1);
        hips.add(leftLeg, rightLeg);

        // Sculpted Capsule Torso + Quilted Puffer Vest / Trenchcoat
        const torsoPivot = new THREE.Group();
        torsoPivot.position.y = 0.08;
        hips.add(torsoPivot);

        const chest = new THREE.Mesh(new THREE.CapsuleGeometry(0.185, 0.28, 10, 18), torsoMat);
        chest.scale.set(1.12, 1.0, 0.78);
        chest.position.y = 0.29;
        chest.castShadow = true;
        torsoPivot.add(chest);

        // Neck
        const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.068, 0.12, 12), skinMat);
        neck.position.y = 0.58;
        torsoPivot.add(neck);

        if (cfg.quiltedVest && vestMat) {
            // Marty's iconic quilted red-orange puffer vest ribs!
            for (let q = 0; q < 4; q++) {
                const rib = new THREE.Mesh(new THREE.CapsuleGeometry(0.115, 0.21, 8, 14), vestMat);
                rib.rotation.z = Math.PI / 2;
                rib.scale.set(0.85, 1.0, 0.92);
                rib.position.set(0, 0.12 + q * 0.115, 0);
                torsoPivot.add(rib);
            }
            const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.038, 8, 16), vestMat);
            collarRing.rotation.x = Math.PI / 2;
            collarRing.position.y = 0.54;
            torsoPivot.add(collarRing);
        } else if (vestMat) {
            const outerCoat = new THREE.Mesh(new THREE.CapsuleGeometry(0.198, 0.28, 10, 18), vestMat);
            outerCoat.scale.set(1.14, 1.0, 0.82);
            outerCoat.position.y = 0.29;
            torsoPivot.add(outerCoat);
        }

        if (cfg.dusterCoat) {
            const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.27, 0.48, 18, 1, true), vestMat || torsoMat);
            skirt.scale.set(1.08, 1.0, 0.78);
            skirt.position.y = -0.12;
            torsoPivot.add(skirt);
        }

        // Organic Sculpted Head (Sphere + Jaw + Nose + Ears + Eyes/Catchlights)
        const headPivot = new THREE.Group();
        headPivot.position.y = 0.62;
        torsoPivot.add(headPivot);

        const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.148, 22, 18), skinMat);
        cranium.scale.set(0.94, 1.08, 0.96);
        cranium.position.y = 0.16;
        cranium.castShadow = true;

        const noseMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.03, 6, 8), skinMat);
        noseMesh.position.set(0, 0.145, -0.145);
        noseMesh.rotation.x = -0.25;
        headPivot.add(cranium, noseMesh);

        [-0.14, 0.14].forEach((ex) => {
            const ear = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), skinMat);
            ear.scale.set(0.55, 1.1, 0.8);
            ear.position.set(ex, 0.155, -0.01);
            headPivot.add(ear);
        });

        const eyeMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15 });
        const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        [-0.052, 0.052].forEach((ex) => {
            const eye = new THREE.Mesh(new THREE.SphereGeometry(0.02, 10, 10), eyeMat);
            eye.position.set(ex, 0.175, -0.132);
            const catchlight = new THREE.Mesh(new THREE.SphereGeometry(0.006, 6, 6), sparkMat);
            catchlight.position.set(ex + 0.006, 0.181, -0.149);
            const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.008, 0.032, 4, 8), hairMat);
            brow.rotation.z = Math.PI / 2;
            brow.position.set(ex, 0.208, -0.132);
            headPivot.add(eye, catchlight, brow);
        });

        // 2015 Curved Wrap-Around Chrome Visor Shades
        if (cfg.visor) {
            const visor = new THREE.Mesh(
                new THREE.CylinderGeometry(0.152, 0.152, 0.062, 20, 1, true, Math.PI * 0.62, Math.PI * 0.76),
                new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.98, roughness: 0.08, side: THREE.DoubleSide })
            );
            visor.position.set(0, 0.18, 0);
            headPivot.add(visor);
        }

        // Organic Hair / Sculpted Lathe Cowboy Hat
        if (cfg.hairStyle === "einstein") {
            const backHair = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 12), hairMat);
            backHair.position.set(0, 0.19, 0.04);
            headPivot.add(backHair);
            // Sweeping organic white hair locks
            [-1, 1].forEach((s) => {
                [
                    [0.14, 0.25, -0.02, 0.55],
                    [0.17, 0.19, 0.02, 0.85],
                    [0.16, 0.13, 0.05, 1.15],
                    [0.12, 0.28, 0.06, 0.35]
                ].forEach(([hx, hy, hz, rot]) => {
                    const lock = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.10, 6, 10), hairMat);
                    lock.position.set(s * hx, hy, hz);
                    lock.rotation.z = -s * rot;
                    lock.rotation.x = -0.25;
                    headPivot.add(lock);
                });
            });
        } else if (cfg.hairStyle === "hat") {
            const hatPts = [
                new THREE.Vector2(0.001, 0.44),
                new THREE.Vector2(0.11, 0.42),
                new THREE.Vector2(0.145, 0.30),
                new THREE.Vector2(0.28, 0.285),
                new THREE.Vector2(0.30, 0.305)
            ];
            const hatGeo = new THREE.LatheGeometry(hatPts, 24);
            const hat = new THREE.Mesh(hatGeo, hairMat);
            headPivot.add(hat);
        } else {
            // Sculpted layered feathered hair cap
            const hairCap = new THREE.Mesh(
                new THREE.SphereGeometry(0.158, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.62),
                hairMat
            );
            hairCap.scale.set(0.97, 1.05, 1.02);
            hairCap.position.set(0, 0.175, 0.01);
            hairCap.rotation.x = -0.18;
            const bangs = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.15, 8, 12), hairMat);
            bangs.rotation.z = Math.PI / 2 - 0.15;
            bangs.position.set(0.01, 0.275, -0.095);
            headPivot.add(hairCap, bangs);
        }

        // Articulated Capsule Arms & Sculpted Hands
        function makeArm(side) {
            const pivot = new THREE.Group();
            pivot.position.set(side * 0.255, 0.49, 0);
            const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.056, 0.20, 8, 12), torsoMat);
            upper.position.y = -0.12;
            upper.castShadow = true;
            const fore = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.20, 8, 12), torsoMat);
            fore.position.y = -0.34;
            fore.castShadow = true;
            const hand = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 10), skinMat);
            hand.scale.set(0.85, 1.15, 0.75);
            hand.position.y = -0.50;
            pivot.add(upper, fore, hand);
            return pivot;
        }
        const leftArm = makeArm(-1);
        const rightArm = makeArm(1);
        torsoPivot.add(leftArm, rightArm);

        if (cfg.rcController) {
            const rc = new THREE.Mesh(
                new THREE.BoxGeometry(0.18, 0.13, 0.08),
                new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.3 })
            );
            rc.position.set(0, -0.52, -0.09);
            const ant = new THREE.Mesh(
                new THREE.CylinderGeometry(0.006, 0.009, 0.48, 8),
                new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.95 })
            );
            ant.position.set(0, -0.30, -0.13);
            ant.rotation.x = -0.35;
            rightArm.add(rc, ant);
        }

        return {
            group: root,
            hips,
            torsoPivot,
            headPivot,
            leftArm,
            rightArm,
            leftLeg,
            rightLeg,
            animate(t, mode = "idle", lean = 0) {
                if (mode === "talk") {
                    headPivot.rotation.y = Math.sin(t * 2.4) * 0.22;
                    headPivot.rotation.x = Math.sin(t * 4.2) * 0.08;
                    rightArm.rotation.x = -0.75 + Math.sin(t * 5.0) * 0.32;
                    leftArm.rotation.x = -0.35 + Math.cos(t * 3.8) * 0.22;
                    leftLeg.rotation.x = 0;
                    rightLeg.rotation.x = 0;
                } else if (mode === "hoverboard") {
                    hips.rotation.y = 0.55;
                    torsoPivot.rotation.y = -0.35;
                    torsoPivot.rotation.z = -lean * 0.32;
                    leftLeg.rotation.x = -0.18;
                    rightLeg.rotation.x = 0.18;
                    leftArm.rotation.z = -0.65 - lean * 0.25;
                    rightArm.rotation.z = 0.65 - lean * 0.25;
                    leftArm.rotation.x = -0.3 + Math.sin(t * 4) * 0.08;
                    rightArm.rotation.x = -0.2 + Math.cos(t * 4) * 0.08;
                } else {
                    torsoPivot.position.y = 0.08 + Math.sin(t * 2) * 0.015;
                    headPivot.rotation.y = Math.sin(t * 1.1) * 0.15;
                    leftArm.rotation.x = Math.sin(t * 1.5) * 0.06;
                    rightArm.rotation.x = cfg.rcController ? -0.65 : -Math.sin(t * 1.5) * 0.06;
                }
            }
        };
    }

    function createCharacter(kind) {
        if (kind === "einstein") return createEinsteinDog();
        if (kind === "marty") {
            return createHumanoid({
                scale: 0.96,
                torsoColor: 0x3b82f6,
                vestColor: 0xea580c,
                quiltedVest: true,
                pantsColor: 0x1d4ed8,
                shoeColor: 0xf8fafc,
                nikeStripe: true,
                hairColor: 0x451a03
            });
        }
        if (kind === "marty_hover") {
            const m = createCharacter("marty");
            const board = createHoverboard();
            board.position.y = 0.04;
            m.hips.position.y = 0.95;
            const wrapper = new THREE.Group();
            wrapper.add(board, m.group);
            return {
                group: wrapper,
                board,
                marty: m,
                animate(t, lean = 0) {
                    wrapper.position.y = 0.24 + Math.sin(t * 5) * 0.05;
                    board.rotation.z = -lean * 0.28;
                    m.animate(t, "hoverboard", lean);
                }
            };
        }
        if (kind === "doc_1985") {
            return createHumanoid({
                scale: 1.05,
                torsoColor: 0xf1f5f9,
                vestColor: 0xf8fafc,
                pantsColor: 0xe2e8f0,
                shoeColor: 0xc2410c,
                hairColor: 0xf8fafc,
                hairStyle: "einstein",
                rcController: true
            });
        }
        if (kind === "doc_2015") {
            return createHumanoid({
                scale: 1.05,
                torsoColor: 0xdc2626,
                vestColor: 0xeab308,
                dusterCoat: true,
                pantsColor: 0xb45309,
                shoeColor: 0x78350f,
                hairColor: 0xf8fafc,
                hairStyle: "einstein",
                visor: true
            });
        }
        if (kind === "doc_1885") {
            return createHumanoid({
                scale: 1.05,
                torsoColor: 0x78350f,
                vestColor: 0x451a03,
                dusterCoat: true,
                pantsColor: 0x292524,
                shoeColor: 0x1c1917,
                hairColor: 0x573b26,
                hairStyle: "hat"
            });
        }
        return createHumanoid({
            scale: 1.12,
            torsoColor: kind === "maddog" ? 0x292524 : 0x7f1d1d,
            vestColor: kind === "griff" ? 0x64748b : 0x450a0a,
            pantsColor: 0x1e293b,
            shoeColor: 0x0f172a,
            hairColor: kind === "maddog" ? 0x1c1917 : 0xb45309,
            hairStyle: kind === "maddog" ? "hat" : "pompadour"
        });
    }

    // =========================================================================
    // 3. SCULPTED RIVAL VEHICLES & 1885 STEAM LOCOMOTIVE #131
    // =========================================================================
    function createLibyanVan() {
        // Sculpted Rounded 1978 VW Type 2 Microbus
        const g = new THREE.Group();
        const shape = new THREE.Shape();
        shape.moveTo(-2.0, 0.35);
        shape.lineTo(-2.05, 1.02);
        shape.quadraticCurveTo(-1.95, 1.72, -1.55, 1.76);
        shape.lineTo(1.68, 1.76);
        shape.quadraticCurveTo(1.98, 1.72, 2.02, 1.15);
        shape.lineTo(2.0, 0.35);
        shape.closePath();

        const vanGeo = new THREE.ExtrudeGeometry(shape, {
            depth: 1.66,
            bevelEnabled: true,
            bevelThickness: 0.1,
            bevelSize: 0.08,
            bevelSegments: 3
        });
        vanGeo.rotateY(Math.PI / 2);
        vanGeo.translate(-0.83, 0, 0);
        vanGeo.scale(1, 1, -1);

        const body = new THREE.Mesh(
            vanGeo,
            new THREE.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.35, roughness: 0.35 })
        );
        body.castShadow = true;
        g.add(body);

        // White upper cabin band + dark wrap-around windows
        const whiteTop = new THREE.Mesh(
            new THREE.BoxGeometry(1.84, 0.66, 3.85),
            new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 })
        );
        whiteTop.position.y = 1.40;
        const windows = new THREE.Mesh(
            new THREE.BoxGeometry(1.88, 0.44, 3.45),
            new THREE.MeshStandardMaterial({ color: 0x09101d, metalness: 0.2, roughness: 0.1 })
        );
        windows.position.y = 1.41;
        g.add(whiteTop, windows);

        // Classic front round VW emblem + HDR headlights
        const badge = new THREE.Mesh(
            new THREE.CylinderGeometry(0.22, 0.22, 0.05, 20),
            new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.9, roughness: 0.15 })
        );
        badge.rotation.x = Math.PI / 2;
        badge.position.set(0, 0.95, -2.06);
        g.add(badge);

        const hlMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 3.0 });
        [-0.64, 0.64].forEach((hx) => {
            const hl = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.06, 18), hlMat);
            hl.rotation.x = Math.PI / 2;
            hl.position.set(hx, 0.72, -2.06);
            g.add(hl);
        });

        [[-0.88, -1.25], [0.88, -1.25], [-0.88, 1.25], [0.88, 1.25]].forEach(([wx, wz]) => {
            const w = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.22, 20), new THREE.MeshStandardMaterial({ color: 0x111317 }));
            w.rotation.z = Math.PI / 2;
            w.position.set(wx, 0.34, wz);
            g.add(w);
        });
        return g;
    }

    function createBiffFord() {
        // Curvy 1946 Black Ford Super De Luxe Convertible with Teardrop Pontoon Fenders!
        const g = new THREE.Group();
        const blackLacquer = new THREE.MeshStandardMaterial({
            color: 0x0d1017,
            metalness: 0.78,
            roughness: 0.18,
            envMapIntensity: 1.6
        });
        const chrome = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.96, roughness: 0.1 });

        // Main rounded tub + curved torpedo hood
        const mainTub = new THREE.Mesh(new THREE.CapsuleGeometry(0.62, 2.7, 10, 20), blackLacquer);
        mainTub.rotation.x = Math.PI / 2;
        mainTub.scale.set(1.22, 1.0, 0.68);
        mainTub.position.y = 0.68;
        mainTub.castShadow = true;

        const torpedoHood = new THREE.Mesh(new THREE.CapsuleGeometry(0.50, 1.35, 10, 18), blackLacquer);
        torpedoHood.rotation.x = Math.PI / 2;
        torpedoHood.position.set(0, 0.86, -1.15);
        g.add(mainTub, torpedoHood);

        // 4 Bulbous 1940s Pontoon Fenders
        [-0.82, 0.82].forEach((fx) => {
            const frontFender = new THREE.Mesh(new THREE.CapsuleGeometry(0.30, 1.15, 8, 14), blackLacquer);
            frontFender.rotation.x = Math.PI / 2;
            frontFender.position.set(fx, 0.56, -1.25);
            const rearFender = new THREE.Mesh(new THREE.CapsuleGeometry(0.31, 1.15, 8, 14), blackLacquer);
            rearFender.rotation.x = Math.PI / 2;
            rearFender.position.set(fx, 0.56, 1.25);
            g.add(frontFender, rearFender);
        });

        // Horizontal 1946 Chrome Grille Bars + Round Headlamps
        for (let b = 0; b < 4; b++) {
            const bar = new THREE.Mesh(new THREE.BoxGeometry(1.15 - b * 0.08, 0.045, 0.12), chrome);
            bar.position.set(0, 0.46 + b * 0.09, -2.18);
            g.add(bar);
        }
        const hlMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0xfacc15, emissiveIntensity: 2.8 });
        [-0.78, 0.78].forEach((hx) => {
            const hl = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), hlMat);
            hl.position.set(hx, 0.72, -2.08);
            g.add(hl);
        });

        // Split Chrome-Framed V-Windshield & Tan Folded Convertible Boot
        const windshield = new THREE.Mesh(
            new THREE.BoxGeometry(1.42, 0.36, 0.05),
            new THREE.MeshPhysicalMaterial({ color: 0xbfdbfe, transparent: true, opacity: 0.55, roughness: 0.08 })
        );
        windshield.position.set(0, 1.14, -0.34);
        windshield.rotation.x = -0.28;
        const tanBoot = new THREE.Mesh(
            new THREE.CapsuleGeometry(0.24, 1.1, 8, 12),
            new THREE.MeshStandardMaterial({ color: 0xa88b67, roughness: 0.8 })
        );
        tanBoot.rotation.z = Math.PI / 2;
        tanBoot.position.set(0, 0.98, 1.05);
        g.add(windshield, tanBoot);

        // Sculpted Biff at the wheel
        const biffHead = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), new THREE.MeshStandardMaterial({ color: 0xf1c27d }));
        biffHead.position.set(-0.38, 1.26, 0.22);
        const biffHair = new THREE.Mesh(new THREE.SphereGeometry(0.145, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), new THREE.MeshStandardMaterial({ color: 0xb45309 }));
        biffHair.position.set(-0.38, 1.29, 0.22);
        const biffTorso = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.22, 8, 12), new THREE.MeshStandardMaterial({ color: 0x7f1d1d }));
        biffTorso.position.set(-0.38, 0.98, 0.25);
        g.add(biffHead, biffHair, biffTorso);

        // Whitewall tires + chrome hubcaps
        [[-0.92, -1.32], [0.92, -1.32], [-0.92, 1.32], [0.92, 1.32]].forEach(([wx, wz]) => {
            const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.22, 20), new THREE.MeshStandardMaterial({ color: 0x111317 }));
            tire.rotation.z = Math.PI / 2;
            tire.position.set(wx, 0.36, wz);
            const wall = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.23, 18), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
            wall.rotation.z = Math.PI / 2;
            wall.position.set(wx, 0.36, wz);
            const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.24, 16), chrome);
            cap.rotation.z = Math.PI / 2;
            cap.position.set(wx, 0.36, wz);
            g.add(tire, wall, cap);
        });
        return g;
    }

    function createManureTruck() {
        const g = new THREE.Group();
        const cabMat = new THREE.MeshStandardMaterial({ color: 0x365314, roughness: 0.6 });
        const woodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.88 });

        const cab = new THREE.Mesh(new THREE.CapsuleGeometry(0.75, 0.65, 8, 16), cabMat);
        cab.position.set(0, 1.15, -1.35);
        const hood = new THREE.Mesh(new THREE.CapsuleGeometry(0.52, 0.8, 8, 14), cabMat);
        hood.rotation.x = Math.PI / 2;
        hood.position.set(0, 0.86, -2.15);
        const bed = new THREE.Mesh(new THREE.BoxGeometry(2.18, 1.08, 3.1), woodMat);
        bed.position.set(0, 0.95, 0.95);
        bed.castShadow = true;

        const manureMat = new THREE.MeshStandardMaterial({ color: 0x422006, roughness: 1.0 });
        [[-0.35, 0.4], [0.35, 0.9], [0, 1.45]].forEach(([mx, mz]) => {
            const mound = new THREE.Mesh(new THREE.DodecahedronGeometry(0.78, 1), manureMat);
            mound.scale.set(1.2, 0.75, 1.2);
            mound.position.set(mx, 1.52, mz);
            g.add(mound);
        });
        g.add(cab, hood, bed);

        [[-0.98, -1.75], [0.98, -1.75], [-0.98, 1.5], [0.98, 1.5]].forEach(([wx, wz]) => {
            const w = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.26, 18), new THREE.MeshStandardMaterial({ color: 0x171717 }));
            w.rotation.z = Math.PI / 2;
            w.position.set(wx, 0.42, wz);
            g.add(w);
        });
        return g;
    }

    function createSkyCar(isPolice = false) {
        // Sleek Aerodynamic 2015 Spinner / Skyway Cab
        const g = new THREE.Group();
        const bodyMat = new THREE.MeshStandardMaterial({
            color: isPolice ? 0x0f172a : 0xfacc15,
            metalness: 0.75,
            roughness: 0.22,
            envMapIntensity: 1.5
        });

        const shape = new THREE.Shape();
        shape.moveTo(-2.1, 0.0);
        shape.quadraticCurveTo(-1.1, 0.42, 0.2, 0.46);
        shape.lineTo(1.85, 0.36);
        shape.lineTo(1.95, -0.16);
        shape.lineTo(-1.85, -0.18);
        shape.closePath();

        const hullGeo = new THREE.ExtrudeGeometry(shape, {
            depth: 1.65,
            bevelEnabled: true,
            bevelThickness: 0.1,
            bevelSize: 0.08,
            bevelSegments: 3
        });
        hullGeo.rotateY(Math.PI / 2);
        hullGeo.translate(-0.825, 0, 0);
        hullGeo.scale(1, 1, -1);

        const hull = new THREE.Mesh(hullGeo, bodyMat);
        hull.castShadow = true;
        const canopy = new THREE.Mesh(
            new THREE.SphereGeometry(0.76, 18, 14),
            new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, metalness: 0.2, roughness: 0.08, transparent: true, opacity: 0.8 })
        );
        canopy.scale.set(0.92, 0.52, 1.6);
        canopy.position.set(0, 0.38, 0.1);
        g.add(hull, canopy);

        const thrusterMat = new THREE.MeshStandardMaterial({
            color: isPolice ? 0xfb7185 : 0x7dd3fc,
            emissive: isPolice ? 0xe11d48 : 0x0ea5e9,
            emissiveIntensity: 3.2
        });
        [[-0.88, -1.2], [0.88, -1.2], [-0.88, 1.2], [0.88, 1.2]].forEach(([tx, tz]) => {
            const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.20, 0.16, 16), thrusterMat);
            pod.position.set(tx, -0.18, tz);
            g.add(pod);
        });
        if (isPolice) {
            const beacon = new THREE.Mesh(
                new THREE.BoxGeometry(0.65, 0.10, 0.18),
                new THREE.MeshStandardMaterial({ color: 0xff2d55, emissive: 0xef4444, emissiveIntensity: 3.8 })
            );
            beacon.position.y = 0.78;
            g.add(beacon);
        }
        return g;
    }

    function createSteamLocomotive() {
        const g = new THREE.Group();
        const ironMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, metalness: 0.78, roughness: 0.32 });
        const brassMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.94, roughness: 0.15 });
        const redTrim = new THREE.MeshStandardMaterial({ color: 0x991b1b, metalness: 0.45, roughness: 0.38 });

        const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.88, 5.2, 24), ironMat);
        boiler.rotation.x = Math.PI / 2;
        boiler.position.set(0, 1.62, -0.4);
        boiler.castShadow = true;

        // Brass steam dome & sand dome
        [-0.9, 0.5].forEach((dz, idx) => {
            const dome = new THREE.Mesh(new THREE.CapsuleGeometry(0.34, 0.28, 10, 16), idx === 0 ? brassMat : ironMat);
            dome.position.set(0, 2.55, dz);
            g.add(dome);
        });

        // Flared 1885 Diamond Funnel Smokestack
        const stackBase = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.22, 1.05, 16), ironMat);
        stackBase.position.set(0, 2.85, -2.25);
        const stackTop = new THREE.Mesh(new THREE.LatheGeometry([
            new THREE.Vector2(0.25, 0),
            new THREE.Vector2(0.54, 0.38),
            new THREE.Vector2(0.38, 0.58)
        ], 20), ironMat);
        stackTop.position.set(0, 3.30, -2.25);

        // Big Brass Headlamp + Slatted Iron Cowcatcher
        const lampBox = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.52, 0.38), brassMat);
        lampBox.position.set(0, 2.55, -3.05);
        const lampLens = new THREE.Mesh(
            new THREE.CylinderGeometry(0.18, 0.18, 0.06, 18),
            new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfef08a, emissiveIntensity: 3.6 })
        );
        lampLens.rotation.x = Math.PI / 2;
        lampLens.position.set(0, 2.55, -3.26);

        // Slatted V-Cowcatcher bars
        const catcherGroup = new THREE.Group();
        catcherGroup.position.set(0, 0.42, -3.05);
        for (let b = -5; b <= 5; b++) {
            const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.05, 6), redTrim);
            const spread = Math.abs(b) * 0.18;
            bar.position.set(b * 0.18, 0, -0.55 + spread * 0.55);
            bar.rotation.x = 0.55;
            catcherGroup.add(bar);
        }

        const cab = new THREE.Mesh(new THREE.BoxGeometry(2.25, 2.05, 2.1), redTrim);
        cab.position.set(0, 2.05, 2.85);
        const cabRoof = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.14, 2.38), ironMat);
        cabRoof.position.set(0, 3.12, 2.85);

        const fireboxMat = new THREE.MeshStandardMaterial({
            color: 0xf97316,
            emissive: 0xea580c,
            emissiveIntensity: 2.8
        });
        const firebox = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 14), fireboxMat);
        firebox.position.set(0, 1.35, 1.9);

        g.add(boiler, stackBase, stackTop, lampBox, lampLens, catcherGroup, cab, cabRoof, firebox);

        const driveWheels = [];
        [-1.02, 1.02].forEach((wx) => {
            [0.2, 1.55, 2.9].forEach((wz) => {
                const dw = new THREE.Group();
                dw.position.set(wx, 0.62, wz);
                const rim = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.06, 10, 24), brassMat);
                rim.rotation.y = Math.PI / 2;
                const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.12, 20), redTrim);
                hub.rotation.z = Math.PI / 2;
                dw.add(rim, hub);
                g.add(dw);
                driveWheels.push(dw);
            });
            const rod = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.10, 2.9), brassMat);
            rod.position.set(wx * 1.08, 0.62, 1.55);
            g.add(rod);
        });

        return {
            group: g,
            fireboxMat,
            setLogHeat(level) {
                if (level >= 3) {
                    fireboxMat.color.setHex(0xff2d55);
                    fireboxMat.emissive.setHex(0xef4444);
                    fireboxMat.emissiveIntensity = 5.2;
                } else if (level === 2) {
                    fireboxMat.color.setHex(0xfef08a);
                    fireboxMat.emissive.setHex(0xfacc15);
                    fireboxMat.emissiveIntensity = 3.8;
                } else if (level === 1) {
                    fireboxMat.color.setHex(0x4ade80);
                    fireboxMat.emissive.setHex(0x22c55e);
                    fireboxMat.emissiveIntensity = 3.2;
                }
            },
            update(dt, speed) {
                driveWheels.forEach((w) => {
                    w.rotation.x -= speed * 0.08 * dt;
                });
            }
        };
    }

    // =========================================================================
    // 4. ICONIC ERA LANDMARKS
    // =========================================================================
    function createClockTowerLandmark() {
        const g = new THREE.Group();
        const brickMat = new THREE.MeshStandardMaterial({ color: 0x7c5a46, roughness: 0.82 });
        const stoneMat = new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.65 });

        const mainHall = new THREE.Mesh(new THREE.BoxGeometry(19, 8.8, 9), brickMat);
        mainHall.position.y = 4.4;
        g.add(mainHall);

        for (let i = 0; i < 6; i++) {
            const col = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 7.8, 18), stoneMat);
            col.position.set(-6.25 + i * 2.5, 3.9, -5.0);
            g.add(col);
        }

        const entablature = new THREE.Mesh(new THREE.BoxGeometry(16.5, 0.9, 1.8), stoneMat);
        entablature.position.set(0, 8.1, -4.8);
        g.add(entablature);

        // Sculpted Triangular Pediment
        const pedShape = new THREE.Shape();
        pedShape.moveTo(-8.4, 0);
        pedShape.lineTo(0, 3.8);
        pedShape.lineTo(8.4, 0);
        pedShape.closePath();
        const pedGeo = new THREE.ExtrudeGeometry(pedShape, { depth: 1.4, bevelEnabled: false });
        const pediment = new THREE.Mesh(pedGeo, stoneMat);
        pediment.position.set(0, 8.5, -5.5);
        g.add(pediment);

        const clockTex = makeCanvasTex(256, 256, (ctx, w, h) => {
            ctx.fillStyle = "#fef9c3";
            ctx.beginPath();
            ctx.arc(w / 2, h / 2, 118, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = "#1e293b";
            ctx.lineWidth = 10;
            ctx.stroke();
            for (let m = 0; m < 12; m++) {
                const a = (m * Math.PI) / 6;
                ctx.beginPath();
                ctx.moveTo(128 + Math.cos(a) * 94, 128 + Math.sin(a) * 94);
                ctx.lineTo(128 + Math.cos(a) * 110, 128 + Math.sin(a) * 110);
                ctx.stroke();
            }
            ctx.lineWidth = 9;
            ctx.beginPath();
            ctx.moveTo(128, 128);
            ctx.lineTo(68, 92); // 10
            ctx.moveTo(128, 128);
            ctx.lineTo(160, 40); // :04
            ctx.stroke();
        });
        const clockDial = new THREE.Mesh(
            new THREE.CircleGeometry(1.32, 28),
            new THREE.MeshStandardMaterial({ map: clockTex, emissiveMap: clockTex, emissive: 0xfef08a, emissiveIntensity: 1.8 })
        );
        clockDial.position.set(0, 10.1, -5.55);
        g.add(clockDial);

        const belfry = new THREE.Mesh(new THREE.BoxGeometry(4.4, 4.0, 4.4), stoneMat);
        belfry.position.set(0, 13.4, -3.5);
        g.add(belfry);

        // Overhead Lightning Wire stretched between streetlamp poles across the road!
        const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8 });
        [-7.5, 7.5].forEach((px) => {
            const lp = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 4.6, 10), poleMat);
            lp.position.set(px, 2.3, -12.0);
            g.add(lp);
        });
        const wire = new THREE.Mesh(
            new THREE.CylinderGeometry(0.03, 0.03, 15.0, 8),
            new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x38bdf8, emissiveIntensity: 2.2 })
        );
        wire.rotation.z = Math.PI / 2;
        wire.position.set(0, 3.65, -12.0);
        g.add(wire);

        return g;
    }

    function createTwinPinesSign(isLonePine = false) {
        const g = new THREE.Group();
        const postMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.75 });
        [-2.2, 2.2].forEach((px) => {
            const p = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 7.5, 12), postMat);
            p.position.set(px, 3.75, 0);
            g.add(p);
        });
        const signTex = makeCanvasTex(512, 192, (ctx, w, h) => {
            ctx.fillStyle = "#fef08a";
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = "#15803d";
            ctx.lineWidth = 12;
            ctx.strokeRect(6, 6, w - 12, h - 12);
            ctx.fillStyle = "#15803d";
            ctx.font = "900 44px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(isLonePine ? "LONE PINE MALL" : "TWIN PINES MALL", w / 2, 112);
        });
        const board = new THREE.Mesh(
            new THREE.BoxGeometry(6.8, 2.5, 0.45),
            new THREE.MeshStandardMaterial({ map: signTex, emissiveMap: signTex, emissive: 0xfde047, emissiveIntensity: 1.7 })
        );
        board.position.set(0, 7.4, 0);
        g.add(board);
        return g;
    }

    function createBiffCasinoTower() {
        const g = new THREE.Group();
        const facadeTex = window.BttfGfx ? window.BttfGfx.getBuildingFacadeMap("dystopia") : null;
        const tower = new THREE.Mesh(
            new THREE.BoxGeometry(14, 36, 12),
            new THREE.MeshStandardMaterial({
                color: 0xffffff,
                map: facadeTex,
                emissiveMap: facadeTex,
                emissive: 0xf59e0b,
                emissiveIntensity: 0.75,
                roughness: 0.35
            })
        );
        tower.position.y = 18;
        g.add(tower);

        const neonTex = makeCanvasTex(512, 256, (ctx, w, h) => {
            ctx.fillStyle = "#2e0819";
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = "#f43f5e";
            ctx.lineWidth = 10;
            ctx.strokeRect(8, 8, w - 16, h - 16);
            ctx.fillStyle = "#fde047";
            ctx.font = "900 58px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("BIFF'S", w / 2, 108);
            ctx.fillStyle = "#fb7185";
            ctx.font = "800 38px sans-serif";
            ctx.fillText("PLEASURE PALACE", w / 2, 178);
        });
        const sign = new THREE.Mesh(
            new THREE.PlaneGeometry(12.5, 6.2),
            new THREE.MeshStandardMaterial({ map: neonTex, emissiveMap: neonTex, emissive: 0xff2d55, emissiveIntensity: 2.2 })
        );
        sign.position.set(0, 23, -6.1);
        g.add(sign);
        return g;
    }

    window.BttfModels = {
        makeCanvasTex,
        createDeLoreanModel,
        createCharacter,
        createHoverboard,
        createLibyanVan,
        createBiffFord,
        createManureTruck,
        createSkyCar,
        createSteamLocomotive,
        createClockTowerLandmark,
        createTwinPinesSign,
        createBiffCasinoTower
    };
})();
