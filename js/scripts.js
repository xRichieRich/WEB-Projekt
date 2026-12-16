/*!
* Start Bootstrap - Personal v1.0.1 (https://startbootstrap.com/template-overviews/personal)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-personal/blob/master/LICENSE)
*/
// This file is intentionally blank
// Use this file to add JavaScript to your project

// ---------------------------------------------------------------
// Kontaktní formulář (contact.html) – funguje bez účtu a bez API.
// Po odeslání otevře výchozího e-mailového klienta s vyplněnou zprávou.
// Uprav si níže cílovou e-mailovou adresu.
// ---------------------------------------------------------------
const CONTACT_EMAIL = "tvuj.email@example.com";

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const successMsg = document.getElementById("submitSuccessMessage");
    const errorMsg = document.getElementById("submitErrorMessage");

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        event.stopPropagation();

        successMsg.classList.add("d-none");
        errorMsg.classList.add("d-none");

        if (!form.checkValidity()) {
            form.classList.add("was-validated");
            errorMsg.classList.remove("d-none");
            return;
        }

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const message = document.getElementById("message").value.trim();

        const subject = "Zpráva z webu od " + name;
        const body =
            "Jméno: " + name + "\n" +
            "E-mail: " + email + "\n" +
            "Telefon: " + phone + "\n\n" +
            message;

        const mailtoLink =
            "mailto:" + CONTACT_EMAIL +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(body);

        window.location.href = mailtoLink;

        successMsg.classList.remove("d-none");
        form.reset();
        form.classList.remove("was-validated");
    });
});

// ---------------------------------------------------------------
// Zimní a vánoční režim – prémiová edice (sněžení + vánoční prvky)
// Aktivní pouze od 1. prosince do 2. ledna – po Novém roce se vypne,
// i když zima dál pokračuje.
// ---------------------------------------------------------------
function isHolidaySeason(date = new Date()) {
    const month = date.getMonth() + 1; // 1 = leden, 12 = prosinec
    const day = date.getDate();
    return month === 12 || (month === 1 && day <= 2);
}

function initHolidayEffects() {
    const now = new Date();
    if (!isHolidaySeason(now)) return;

    document.body.classList.add("holiday-season");

    // 1) Polyfonní vánoční koledy integrované přímo do navigace
    initHolidayCarols();

    // 2) Jemné vícevrstvé sněžení (respektuje prefers-reduced-motion)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = document.createElement("canvas");
    canvas.id = "snow-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const flakeCount = Math.min(95, Math.max(45, Math.floor(width / 18)));
    const flakes = Array.from({ length: flakeCount }, (_, i) => {
        const layer = i % 3; // 0 = vzdálený, 1 = střední, 2 = blízký
        return {
            x: Math.random() * width,
            y: Math.random() * height,
            r: (layer + 1) * 0.9 + Math.random() * 0.85,
            speedY: (layer + 1) * 0.34 + Math.random() * 0.4,
            speedX: (Math.random() * 0.35 - 0.175) * (layer + 1) * 0.5,
            opacity: 0.22 + layer * 0.2 + Math.random() * 0.14,
            phase: Math.random() * Math.PI * 2,
        };
    });

    let tick = 0;
    function drawSnow() {
        tick += 0.014;
        ctx.clearRect(0, 0, width, height);
        for (const f of flakes) {
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(226, 232, 240, ${f.opacity})`;
            ctx.fill();

            f.y += f.speedY;
            f.x += f.speedX + Math.sin(tick + f.phase) * 0.28;

            if (f.y > height + f.r) {
                f.y = -f.r;
                f.x = Math.random() * width;
            }
            if (f.x > width + f.r) f.x = -f.r;
            if (f.x < -f.r) f.x = width + f.r;
        }
        requestAnimationFrame(drawSnow);
    }

    drawSnow();
}

// ---------------------------------------------------------------
// Polyfonní vánoční koledy (Web Audio API – melodie + doprovod + reverb)
// ---------------------------------------------------------------
function initHolidayCarols() {
    if (document.querySelector(".carol-nav-control")) return;

    const NOTE_FREQS = {
        C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, B3: 246.94,
        C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, "F#4": 369.99, G4: 392.00, A4: 440.00, Bb4: 466.16, B4: 493.88,
        C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, R: 0
    };

    // Každý krok: [melodie, doprovod (akord/bas), délka v dobách]
    const CAROLS = [
        {
            title: "Tichá noc",
            tempo: 0.44,
            steps: [
                ["G4", ["C3", "E4", "G4"], 1.5], ["A4", null, 0.5], ["G4", null, 1],
                ["E4", ["C3", "G3", "C4"], 3],
                ["G4", ["C3", "E4", "G4"], 1.5], ["A4", null, 0.5], ["G4", null, 1],
                ["E4", ["C3", "G3", "C4"], 3],
                ["D5", ["G3", "B3", "F4"], 2], ["D5", null, 1],
                ["B4", ["G3", "D4", "G4"], 3],
                ["C5", ["C3", "E4", "G4"], 2], ["C5", null, 1],
                ["G4", ["C3", "E4", "G4"], 3],
                ["A4", ["F3", "C4", "F4"], 2], ["A4", null, 1],
                ["C5", ["F3", "A3", "C4"], 1.5], ["B4", null, 0.5], ["A4", null, 1],
                ["G4", ["C3", "E4", "G4"], 1.5], ["A4", null, 0.5], ["G4", null, 1],
                ["E4", ["C3", "G3", "C4"], 3],
                ["A4", ["F3", "C4", "F4"], 2], ["A4", null, 1],
                ["C5", ["F3", "A3", "C4"], 1.5], ["B4", null, 0.5], ["A4", null, 1],
                ["G4", ["C3", "E4", "G4"], 1.5], ["A4", null, 0.5], ["G4", null, 1],
                ["E4", ["C3", "G3", "C4"], 3],
                ["D5", ["G3", "B3", "F4"], 2], ["D5", null, 1],
                ["F5", ["G3", "D4", "B4"], 1.5], ["D5", null, 0.5], ["B4", null, 1],
                ["C5", ["C3", "E4", "G4"], 3],
                ["E5", ["C3", "G4", "C5"], 3],
                ["C5", ["C3", "E4", "G4"], 1.5], ["G4", null, 0.5], ["E4", null, 1],
                ["G4", ["G3", "B3", "F4"], 1.5], ["F4", null, 0.5], ["D4", null, 1],
                ["C4", ["C3", "E3", "G3", "C4"], 4]
            ]
        },
        {
            title: "Rolničky",
            tempo: 0.27,
            steps: [
                ["E4", ["C3", "G3", "C4"], 1], ["E4", null, 1], ["E4", ["G3", "C4"], 2],
                ["E4", ["C3", "G3", "C4"], 1], ["E4", null, 1], ["E4", ["G3", "C4"], 2],
                ["E4", ["C3", "E4"], 1], ["G4", null, 1], ["C4", ["G3", "C4"], 1.5], ["D4", null, 0.5], ["E4", ["C3", "G3", "C4"], 4],
                ["F4", ["F3", "A3", "C4"], 1], ["F4", null, 1], ["F4", ["F3", "A3"], 1.5], ["F4", null, 0.5],
                ["F4", ["C3", "E4"], 1], ["E4", null, 1], ["E4", ["C3", "G3"], 1], ["E4", null, 0.5], ["E4", null, 0.5],
                ["E4", ["D3", "A3", "D4"], 1], ["D4", null, 1], ["D4", ["G3", "B3"], 1], ["E4", null, 1], ["D4", ["G3", "B3", "D4"], 2], ["G4", ["G3", "B3", "F4"], 2],
                ["E4", ["C3", "G3", "C4"], 1], ["E4", null, 1], ["E4", ["G3", "C4"], 2],
                ["E4", ["C3", "G3", "C4"], 1], ["E4", null, 1], ["E4", ["G3", "C4"], 2],
                ["E4", ["C3", "E4"], 1], ["G4", null, 1], ["C4", ["G3", "C4"], 1.5], ["D4", null, 0.5], ["E4", ["C3", "G3", "C4"], 4],
                ["F4", ["F3", "A3", "C4"], 1], ["F4", null, 1], ["F4", ["F3", "A3"], 1.5], ["F4", null, 0.5],
                ["F4", ["C3", "E4"], 1], ["E4", null, 1], ["E4", ["C3", "G3"], 1], ["E4", null, 0.5], ["E4", null, 0.5],
                ["G4", ["G3", "B3", "D4"], 1], ["G4", null, 1], ["F4", ["G3", "B3", "F4"], 1], ["D4", null, 1], ["C4", ["C3", "E3", "G3", "C4"], 4]
            ]
        },
        {
            title: "Půjdem spolu do Betléma",
            tempo: 0.31,
            steps: [
                ["G4", ["C3", "E4", "G4"], 1], ["C5", null, 1], ["B4", ["G3", "D4"], 1], ["C5", null, 1],
                ["D5", ["G3", "B3", "F4"], 2], ["B4", null, 1], ["G4", ["G3", "B3"], 1],
                ["G4", ["C3", "E4", "G4"], 1], ["C5", null, 1], ["B4", ["G3", "D4"], 1], ["C5", null, 1],
                ["D5", ["G3", "B3", "F4"], 2], ["B4", null, 1], ["G4", ["G3", "B3"], 1],
                ["E5", ["C3", "G4", "C5"], 1], ["D5", ["G3", "B3"], 1], ["C5", ["A3", "E4"], 1], ["B4", ["E3", "G3"], 1],
                ["A4", ["F3", "C4", "F4"], 2], ["G4", ["C3", "E4"], 2],
                ["A4", ["F3", "C4"], 1], ["B4", ["G3", "D4"], 1], ["C5", ["A3", "E4"], 1], ["D5", ["G3", "B3", "F4"], 1],
                ["C5", ["C3", "E4", "G4"], 3], ["R", null, 1]
            ]
        },
        {
            title: "Narodil se Kristus Pán",
            tempo: 0.36,
            steps: [
                ["C4", ["C3", "E3", "G3"], 1], ["E4", null, 1], ["G4", ["C3", "G3", "C4"], 2],
                ["A4", ["F3", "C4", "F4"], 1], ["G4", ["C3", "E4"], 1], ["F4", ["G3", "B3", "D4"], 1], ["E4", null, 1],
                ["D4", ["G3", "B3", "F4"], 2], ["C4", ["C3", "E3", "G3"], 2],
                ["E4", ["C3", "G3", "C4"], 1], ["G4", null, 1], ["C5", ["C3", "E4", "G4"], 2],
                ["B4", ["G3", "D4", "G4"], 1], ["A4", ["F3", "C4"], 1], ["G4", ["C3", "E4"], 2],
                ["A4", ["F3", "C4", "F4"], 1], ["G4", ["C3", "E4"], 1], ["F4", ["G3", "B3", "D4"], 1], ["E4", null, 1],
                ["D4", ["G3", "B3", "F4"], 2], ["C4", ["C3", "E3", "G3", "C4"], 4]
            ]
        }
    ];

    const navList = document.querySelector("nav.navbar .navbar-nav");
    if (!navList) return;

    const navItem = document.createElement("li");
    navItem.className = "nav-item ms-lg-3 mt-2 mt-lg-0 d-flex align-items-center";

    const player = document.createElement("div");
    player.className = "carol-nav-control";
    player.innerHTML =
        '<i class="bi bi-music-note-beamed text-primary" aria-hidden="true"></i>' +
        '<span class="carol-nav-title" id="carolTitle">' + CAROLS[0].title + "</span>" +
        '<button type="button" class="carol-nav-btn" id="carolToggleBtn" aria-label="Přehrát nebo pozastavit koledy" title="Přehrát / Pozastavit"><i class="bi bi-play-fill"></i></button>' +
        '<button type="button" class="carol-nav-btn" id="carolNextBtn" aria-label="Další koleda" title="Další koleda"><i class="bi bi-skip-forward-fill"></i></button>' +
        '<button type="button" class="carol-nav-btn" id="carolMuteBtn" aria-label="Ztlumit zvuk" title="Ztlumit / Zapnout zvuk"><i class="bi bi-volume-up"></i></button>';

    navItem.appendChild(player);
    navList.appendChild(navItem);

    const toggleBtn = document.getElementById("carolToggleBtn");
    const nextBtn = document.getElementById("carolNextBtn");
    const muteBtn = document.getElementById("carolMuteBtn");
    const titleEl = document.getElementById("carolTitle");

    let audioCtx = null;
    let masterGain = null;
    let reverbNode = null;
    let isPlaying = false;
    let isMuted = false;
    let userPaused = false;
    let carolIndex = 0;
    let stepIndex = 0;
    let timerId = null;

    function createReverbImpulse(ctx, seconds = 2.2, decay = 2.4) {
        const rate = ctx.sampleRate;
        const length = Math.floor(rate * seconds);
        const impulse = ctx.createBuffer(2, length, rate);
        for (let ch = 0; ch < 2; ch++) {
            const data = impulse.getChannelData(ch);
            for (let i = 0; i < length; i++) {
                data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
            }
        }
        return impulse;
    }

    function ensureAudioGraph() {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return false;
        if (!audioCtx) {
            audioCtx = new AudioContext();

            const compressor = audioCtx.createDynamicsCompressor();
            compressor.threshold.setValueAtTime(-16, audioCtx.currentTime);
            compressor.ratio.setValueAtTime(4, audioCtx.currentTime);

            const warmthFilter = audioCtx.createBiquadFilter();
            warmthFilter.type = "lowpass";
            warmthFilter.frequency.setValueAtTime(3600, audioCtx.currentTime);

            masterGain = audioCtx.createGain();
            masterGain.gain.setValueAtTime(isMuted ? 0 : 0.72, audioCtx.currentTime);

            const dryGain = audioCtx.createGain();
            dryGain.gain.setValueAtTime(0.68, audioCtx.currentTime);

            const wetGain = audioCtx.createGain();
            wetGain.gain.setValueAtTime(0.36, audioCtx.currentTime);

            reverbNode = audioCtx.createConvolver();
            reverbNode.buffer = createReverbImpulse(audioCtx);

            warmthFilter.connect(dryGain);
            warmthFilter.connect(reverbNode);
            reverbNode.connect(wetGain);
            dryGain.connect(compressor);
            wetGain.connect(compressor);
            compressor.connect(masterGain);
            masterGain.connect(audioCtx.destination);

            audioCtx._busInput = warmthFilter;
        }
        if (audioCtx.state === "suspended") audioCtx.resume();
        return true;
    }

    function updateUI() {
        toggleBtn.innerHTML = isPlaying
            ? '<i class="bi bi-pause-fill"></i>'
            : '<i class="bi bi-play-fill"></i>';
        muteBtn.innerHTML = isMuted
            ? '<i class="bi bi-volume-mute"></i>'
            : '<i class="bi bi-volume-up"></i>';
        titleEl.textContent = CAROLS[carolIndex].title;
        player.classList.toggle("is-playing", isPlaying && !isMuted);
    }

    // Bohatý celesta/klavír tón pro melodii
    function playMelodyVoice(freq, durationSec) {
        if (!audioCtx || !audioCtx._busInput || freq <= 0) return;
        const now = audioCtx.currentTime;
        const release = Math.max(0.35, durationSec * 1.15);

        const osc1 = audioCtx.createOscillator();
        const osc2 = audioCtx.createOscillator();
        const osc3 = audioCtx.createOscillator();
        const env = audioCtx.createGain();
        const over2Gain = audioCtx.createGain();
        const over3Gain = audioCtx.createGain();

        osc1.type = "sine";
        osc1.frequency.setValueAtTime(freq, now);

        osc2.type = "triangle";
        osc2.frequency.setValueAtTime(freq * 2, now);
        over2Gain.gain.setValueAtTime(0.22, now);

        osc3.type = "sine";
        osc3.frequency.setValueAtTime(freq * 3, now);
        over3Gain.gain.setValueAtTime(0.08, now);

        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(0.24, now + 0.015);
        env.gain.exponentialRampToValueAtTime(0.07, now + Math.min(0.22, release * 0.4));
        env.gain.exponentialRampToValueAtTime(0.0001, now + release);

        osc1.connect(env);
        osc2.connect(over2Gain);
        over2Gain.connect(env);
        osc3.connect(over3Gain);
        over3Gain.connect(env);
        env.connect(audioCtx._busInput);

        osc1.start(now);
        osc2.start(now);
        osc3.start(now);
        osc1.stop(now + release + 0.02);
        osc2.stop(now + release + 0.02);
        osc3.stop(now + release + 0.02);
    }

    // Teplý polyfonní doprovod (akordy + bas)
    function playHarmonyChord(chordNotes, durationSec) {
        if (!audioCtx || !audioCtx._busInput || !chordNotes || !chordNotes.length) return;
        const now = audioCtx.currentTime;
        const release = Math.max(0.7, durationSec * 1.35);

        chordNotes.forEach((name, idx) => {
            const freq = NOTE_FREQS[name];
            if (!freq) return;

            const osc = audioCtx.createOscillator();
            const env = audioCtx.createGain();
            osc.type = idx === 0 ? "triangle" : "sine";
            osc.frequency.setValueAtTime(freq, now);

            const peak = idx === 0 ? 0.13 : 0.075;
            env.gain.setValueAtTime(0.0001, now);
            env.gain.linearRampToValueAtTime(peak, now + 0.05);
            env.gain.exponentialRampToValueAtTime(0.0001, now + release);

            osc.connect(env);
            env.connect(audioCtx._busInput);

            osc.start(now);
            osc.stop(now + release + 0.02);
        });
    }

    function scheduleNextStep() {
        if (!isPlaying) return;
        const carol = CAROLS[carolIndex];
        if (stepIndex >= carol.steps.length) {
            stepIndex = 0;
            carolIndex = (carolIndex + 1) % CAROLS.length;
            updateUI();
        }
        const [melodyNote, chordNotes, beats] = CAROLS[carolIndex].steps[stepIndex];
        const durationSec = beats * CAROLS[carolIndex].tempo;

        if (chordNotes) {
            playHarmonyChord(chordNotes, durationSec);
        }
        if (melodyNote && melodyNote !== "R") {
            playMelodyVoice(NOTE_FREQS[melodyNote] || 0, durationSec);
        }

        stepIndex++;
        timerId = setTimeout(scheduleNextStep, durationSec * 1000);
    }

    function startCarols() {
        if (!ensureAudioGraph()) return;
        if (isPlaying) return;
        isPlaying = true;
        updateUI();
        scheduleNextStep();
    }

    function stopCarols() {
        isPlaying = false;
        if (timerId) {
            clearTimeout(timerId);
            timerId = null;
        }
        updateUI();
    }

    toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (isPlaying) {
            userPaused = true;
            stopCarols();
        } else {
            userPaused = false;
            startCarols();
        }
    });

    nextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        carolIndex = (carolIndex + 1) % CAROLS.length;
        stepIndex = 0;
        updateUI();
        if (isPlaying) {
            clearTimeout(timerId);
            scheduleNextStep();
        } else {
            userPaused = false;
            startCarols();
        }
    });

    muteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        isMuted = !isMuted;
        if (masterGain && audioCtx) {
            masterGain.gain.setTargetAtTime(isMuted ? 0 : 0.72, audioCtx.currentTime, 0.04);
        }
        updateUI();
    });

    // Prohlížeče blokují autoplay bez interakce – spustí se automaticky při prvním kliknutí
    const unlockAudio = () => {
        if (!userPaused && !isPlaying) startCarols();
        document.removeEventListener("pointerdown", unlockAudio);
        document.removeEventListener("keydown", unlockAudio);
    };
    document.addEventListener("pointerdown", unlockAudio, { once: true });
    document.addEventListener("keydown", unlockAudio, { once: true });

    updateUI();
}

document.addEventListener("DOMContentLoaded", initHolidayEffects);


// ---------------------------------------------------------------
// Lehké scroll-reveal animace (karty a nadpisy)
// ---------------------------------------------------------------
function initRevealAnimations() {
    const targets = document.querySelectorAll(".card, section .text-center, header .text-center");
    if (!targets.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach((el, idx) => {
        el.classList.add("reveal-item");
        el.style.transitionDelay = Math.min(idx % 4, 3) * 60 + "ms";
        observer.observe(el);
    });
}

// ---------------------------------------------------------------
// Lowkey skryté kasino (nenápadný ♠ v patičce nebo zkratka Shift+7)
// ---------------------------------------------------------------
function initHiddenLounge() {
    const footerRow = document.querySelector("footer .row");
    if (!footerRow || document.querySelector(".lounge-trigger")) return;

    const triggerWrap = document.createElement("div");
    triggerWrap.className = "col-auto";
    triggerWrap.innerHTML =
        '<button type="button" class="lounge-trigger" id="loungeOpenBtn" aria-label="Otevřít skrytý salonek" title="♠">♠</button>';
    footerRow.appendChild(triggerWrap);

    let backdrop = null;
    let chips = parseInt(localStorage.getItem("lounge_chips") || "1000", 10);
    if (Number.isNaN(chips) || chips < 0) chips = 1000;
    let bet = 50;
    let busy = false;

    const saveChips = (val) => {
        chips = Math.max(0, val);
        localStorage.setItem("lounge_chips", String(chips));
        const balEl = document.getElementById("loungeBalance");
        if (balEl) balEl.textContent = chips.toLocaleString("cs-CZ");
    };

    function buildModal() {
        if (backdrop) return;
        backdrop = document.createElement("div");
        backdrop.className = "lounge-backdrop";
        backdrop.innerHTML =
            '<div class="lounge-modal" role="dialog" aria-modal="true" aria-label="Skrytý salonek">' +
                '<div class="lounge-header">' +
                    '<div class="d-flex align-items-center gap-2">' +
                        '<i class="bi bi-suit-spade-fill text-primary"></i>' +
                        '<span class="fw-bolder small">Noční salonek</span>' +
                    "</div>" +
                    '<button type="button" class="btn-close btn-close-white btn-sm" id="loungeCloseBtn" aria-label="Zavřít"></button>' +
                "</div>" +
                '<div class="lounge-body">' +
                    '<div class="lounge-balance-bar">' +
                        '<span class="text-muted">Žetony: <strong class="text-white" id="loungeBalance">' + chips.toLocaleString("cs-CZ") + "</strong></span>" +
                        '<button type="button" class="btn btn-outline-light btn-sm py-0 px-2" id="loungeTopupBtn" style="font-size:0.75rem;">+500</button>' +
                    "</div>" +
                    '<div class="lounge-tabs">' +
                        '<button type="button" class="lounge-tab is-active" data-tab="slots">Automat</button>' +
                        '<button type="button" class="lounge-tab" data-tab="roulette">Ruleta</button>' +
                    "</div>" +
                    '<div class="lounge-bets" id="loungeBets">' +
                        '<button type="button" class="lounge-bet-chip" data-bet="10">10</button>' +
                        '<button type="button" class="lounge-bet-chip is-active" data-bet="50">50</button>' +
                        '<button type="button" class="lounge-bet-chip" data-bet="100">100</button>' +
                        '<button type="button" class="lounge-bet-chip" data-bet="250">250</button>' +
                    "</div>" +
                    '<div id="panelSlots">' +
                        '<div class="slot-machine">' +
                            '<div class="slot-reel" id="reel0">7</div>' +
                            '<div class="slot-reel" id="reel1">♠</div>' +
                            '<div class="slot-reel" id="reel2">7</div>' +
                        "</div>" +
                        '<button type="button" class="btn btn-primary w-100 fw-bolder" id="spinSlotsBtn">Roztočit</button>' +
                    "</div>" +
                    '<div id="panelRoulette" class="d-none">' +
                        '<div class="roulette-wheel" id="rouletteDisplay">' +
                            '<span class="roulette-dot black"></span>' +
                            '<span id="rouletteNum">00</span>' +
                        "</div>" +
                        '<div class="d-grid gap-2" style="grid-template-columns: 1fr 1fr 0.7fr; display: grid;">' +
                            '<button type="button" class="btn btn-danger fw-bold" data-pick="red">Červená (2×)</button>' +
                            '<button type="button" class="btn btn-dark border border-secondary fw-bold" data-pick="black">Černá (2×)</button>' +
                            '<button type="button" class="btn btn-success fw-bold" data-pick="green">0 (14×)</button>' +
                        "</div>" +
                    "</div>" +
                    '<div class="lounge-status" id="loungeStatus">Vyber sázku a zkus štěstí.</div>' +
                "</div>" +
            "</div>";

        document.body.appendChild(backdrop);

        const statusEl = document.getElementById("loungeStatus");
        const setStatus = (msg, type = "") => {
            statusEl.textContent = msg;
            statusEl.className = "lounge-status" + (type ? " " + type : "");
        };

        document.getElementById("loungeCloseBtn").addEventListener("click", closeLounge);
        backdrop.addEventListener("click", (e) => {
            if (e.target === backdrop) closeLounge();
        });

        document.getElementById("loungeTopupBtn").addEventListener("click", () => {
            if (busy) return;
            saveChips(chips + 500);
            setStatus("Připsáno +500 žetonů.", "is-win");
        });

        backdrop.querySelectorAll(".lounge-tab").forEach((tab) => {
            tab.addEventListener("click", () => {
                if (busy) return;
                backdrop.querySelectorAll(".lounge-tab").forEach((t) => t.classList.remove("is-active"));
                tab.classList.add("is-active");
                const isSlots = tab.dataset.tab === "slots";
                document.getElementById("panelSlots").classList.toggle("d-none", !isSlots);
                document.getElementById("panelRoulette").classList.toggle("d-none", isSlots);
                setStatus(isSlots ? "3 stejné = 5×, trojice 7 = 10×, dvojice = 2×." : "Tipni barvu (2×) nebo nulu (14×).");
            });
        });

        backdrop.querySelectorAll(".lounge-bet-chip").forEach((chipBtn) => {
            chipBtn.addEventListener("click", () => {
                if (busy) return;
                backdrop.querySelectorAll(".lounge-bet-chip").forEach((b) => b.classList.remove("is-active"));
                chipBtn.classList.add("is-active");
                bet = parseInt(chipBtn.dataset.bet, 10);
            });
        });

        // Automat
        const SYMBOLS = ["7", "♠", "♥", "♦", "♣", "★"];
        document.getElementById("spinSlotsBtn").addEventListener("click", () => {
            if (busy) return;
            if (chips < bet) {
                setStatus("Málo žetonů – klikni na +500.", "is-lose");
                return;
            }
            busy = true;
            saveChips(chips - bet);
            setStatus("Točí se...");

            const reels = [0, 1, 2].map((i) => document.getElementById("reel" + i));
            reels.forEach((r) => {
                r.classList.remove("is-win");
                r.classList.add("is-spinning");
            });

            const results = [
                SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
                SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
                SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
            ];

            const spinIv = setInterval(() => {
                reels.forEach((r) => {
                    if (r.classList.contains("is-spinning")) {
                        r.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
                    }
                });
            }, 70);

            [450, 780, 1120].forEach((delay, idx) => {
                setTimeout(() => {
                    reels[idx].classList.remove("is-spinning");
                    reels[idx].textContent = results[idx];
                    if (idx === 2) {
                        clearInterval(spinIv);
                        let win = 0;
                        if (results[0] === "7" && results[1] === "7" && results[2] === "7") {
                            win = bet * 10;
                        } else if (results[0] === results[1] && results[1] === results[2]) {
                            win = bet * 5;
                        } else if (results[0] === results[1] || results[1] === results[2] || results[0] === results[2]) {
                            win = bet * 2;
                        }

                        if (win > 0) {
                            saveChips(chips + win);
                            reels.forEach((r) => r.classList.add("is-win"));
                            setStatus("Výhra +" + win + " žetonů!", "is-win");
                        } else {
                            setStatus("Tentokrát nic, zkus to znovu.", "is-lose");
                        }
                        busy = false;
                    }
                }, delay);
            });
        });

        // Ruleta
        const RED_NUMS = new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
        document.querySelectorAll("#panelRoulette [data-pick]").forEach((btn) => {
            btn.addEventListener("click", () => {
                if (busy) return;
                if (chips < bet) {
                    setStatus("Málo žetonů – klikni na +500.", "is-lose");
                    return;
                }
                const pick = btn.dataset.pick;
                busy = true;
                saveChips(chips - bet);
                setStatus("Kulička se točí...");

                const display = document.getElementById("rouletteDisplay");
                const dot = display.querySelector(".roulette-dot");
                const numEl = document.getElementById("rouletteNum");

                let ticks = 0;
                const iv = setInterval(() => {
                    const n = Math.floor(Math.random() * 37);
                    const c = n === 0 ? "green" : RED_NUMS.has(n) ? "red" : "black";
                    dot.className = "roulette-dot " + c;
                    numEl.textContent = n < 10 ? "0" + n : String(n);
                    ticks++;
                    if (ticks >= 14) {
                        clearInterval(iv);
                        const finalNum = Math.floor(Math.random() * 37);
                        const finalColor = finalNum === 0 ? "green" : RED_NUMS.has(finalNum) ? "red" : "black";
                        dot.className = "roulette-dot " + finalColor;
                        numEl.textContent = finalNum < 10 ? "0" + finalNum : String(finalNum);

                        if (pick === finalColor) {
                            const mult = finalColor === "green" ? 14 : 2;
                            const win = bet * mult;
                            saveChips(chips + win);
                            setStatus("Padla " + finalNum + " – výhra +" + win + " žetonů!", "is-win");
                        } else {
                            setStatus("Padla " + finalNum + " (" + (finalColor === "red" ? "červená" : finalColor === "black" ? "černá" : "zelená") + ").", "is-lose");
                        }
                        busy = false;
                    }
                }, 75);
            });
        });
    }

    function openLounge() {
        buildModal();
        backdrop.classList.add("is-open");
    }

    function closeLounge() {
        if (backdrop) backdrop.classList.remove("is-open");
    }

    document.getElementById("loungeOpenBtn").addEventListener("click", openLounge);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeLounge();
        if (e.shiftKey && e.key === "&" || (e.shiftKey && e.code === "Digit7")) {
            const tag = document.activeElement ? document.activeElement.tagName : "";
            if (tag !== "INPUT" && tag !== "TEXTAREA") openLounge();
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initRevealAnimations();
    initHiddenLounge();
    initBttfEasterEgg();
});

// ---------------------------------------------------------------
// Back to the Future 3D Easter Egg (tlačítko 88 v patičce nebo napsání "88mph")
// ---------------------------------------------------------------
function initBttfEasterEgg() {
    let loading = false;

    function loadScriptSequential(srcs, onDone) {
        let idx = 0;
        function next() {
            if (idx >= srcs.length) {
                onDone();
                return;
            }
            const src = srcs[idx++];
            if (document.querySelector('script[src="' + src + '"]')) {
                next();
                return;
            }
            const s = document.createElement("script");
            s.src = src;
            s.onload = next;
            s.onerror = next;
            document.body.appendChild(s);
        }
        next();
    }

    function launchBttf() {
        if (typeof window.openBttfGame === "function") {
            window.openBttfGame();
            return;
        }
        if (loading) return;
        loading = true;

        if (!document.querySelector('link[href="css/bttf-game.css"]')) {
            const link = document.createElement("link");
            link.rel = "stylesheet";
            link.href = "css/bttf-game.css";
            document.head.appendChild(link);
        }

        const chain = [];
        if (!window.THREE) chain.push("js/vendor/three.min.js");
        chain.push("js/bttf-gfx.js", "js/bttf-models.js", "js/bttf-audio.js", "js/bttf-game.js");

        loadScriptSequential(chain, () => {
            loading = false;
            if (typeof window.openBttfGame === "function") {
                window.openBttfGame();
            }
        });
    }

    const footerRow = document.querySelector("footer .row");
    if (footerRow && !document.getElementById("bttfOpenBtn")) {
        const wrap = document.createElement("div");
        wrap.className = "col-auto";
        wrap.innerHTML =
            '<button type="button" class="bttf-trigger" id="bttfOpenBtn" aria-label="OUTATIME 88 MPH" title="88 MPH"><i class="bi bi-lightning-charge"></i>88</button>';
        footerRow.appendChild(wrap);
        document.getElementById("bttfOpenBtn").addEventListener("click", launchBttf);
    }

    let typed = "";
    document.addEventListener("keydown", (e) => {
        const tag = document.activeElement ? document.activeElement.tagName : "";
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        if (e.key && e.key.length === 1) {
            typed = (typed + e.key.toLowerCase()).slice(-5);
            if (typed === "88mph") {
                typed = "";
                launchBttf();
            }
        }
    });
}
