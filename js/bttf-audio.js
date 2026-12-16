/* ==========================================================================
   BACK TO THE FUTURE 3D – Dynamic Engine, Flux Capacitor & Adventure Audio
   ========================================================================== */
(function () {
    "use strict";

    let ctx = null;
    let masterGain = null;
    let engineOsc1 = null;
    let engineOsc2 = null;
    let engineFilter = null;
    let engineGain = null;
    let fluxOsc = null;
    let fluxGain = null;
    let muted = false;
    let musicTimer = null;
    let musicPlaying = false;
    let musicStep = 0;

    function init() {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        if (!ctx) {
            ctx = new AC();
            masterGain = ctx.createGain();
            masterGain.gain.setValueAtTime(muted ? 0 : 0.75, ctx.currentTime);
            masterGain.connect(ctx.destination);

            // Continuous V6 / Hover Engine synth
            engineOsc1 = ctx.createOscillator();
            engineOsc2 = ctx.createOscillator();
            engineFilter = ctx.createBiquadFilter();
            engineGain = ctx.createGain();

            engineOsc1.type = "sawtooth";
            engineOsc2.type = "triangle";
            engineOsc1.frequency.value = 55;
            engineOsc2.frequency.value = 110;

            engineFilter.type = "lowpass";
            engineFilter.frequency.value = 280;
            engineFilter.Q.value = 2.5;

            engineGain.gain.value = 0.0001;

            engineOsc1.connect(engineFilter);
            engineOsc2.connect(engineFilter);
            engineFilter.connect(engineGain);
            engineGain.connect(masterGain);

            engineOsc1.start();
            engineOsc2.start();

            // Flux Capacitor rising harmonic whine (75 -> 88 MPH)
            fluxOsc = ctx.createOscillator();
            fluxGain = ctx.createGain();
            fluxOsc.type = "sine";
            fluxOsc.frequency.value = 440;
            fluxGain.gain.value = 0.0001;
            fluxOsc.connect(fluxGain);
            fluxGain.connect(masterGain);
            fluxOsc.start();
        }
        if (ctx.state === "suspended") ctx.resume();
        return true;
    }

    function updateEngine(active, mph, mode) {
        if (!ctx || !engineGain) return;
        const now = ctx.currentTime;
        if (!active || muted) {
            engineGain.gain.setTargetAtTime(0.0001, now, 0.08);
            fluxGain.gain.setTargetAtTime(0.0001, now, 0.08);
            return;
        }

        if (mode === "hover" || mode === "hoverboard") {
            const freq = mode === "hoverboard" ? 130 + mph * 1.4 : 95 + mph * 1.9;
            engineOsc1.type = "sine";
            engineOsc2.type = "triangle";
            engineOsc1.frequency.setTargetAtTime(freq, now, 0.05);
            engineOsc2.frequency.setTargetAtTime(freq * 1.5, now, 0.05);
            engineFilter.frequency.setTargetAtTime(750 + mph * 8, now, 0.06);
            engineGain.gain.setTargetAtTime(mode === "hoverboard" ? 0.045 : 0.075, now, 0.06);
        } else {
            // 4-gear simulated PRV V6 RPM curve
            engineOsc1.type = "sawtooth";
            engineOsc2.type = "triangle";
            let gearRpm = 0;
            if (mph < 26) gearRpm = mph / 26;
            else if (mph < 50) gearRpm = 0.32 + ((mph - 26) / 24) * 0.68;
            else if (mph < 72) gearRpm = 0.38 + ((mph - 50) / 22) * 0.62;
            else gearRpm = 0.45 + ((mph - 72) / 20) * 0.65;

            const baseHz = 42 + gearRpm * 92;
            engineOsc1.frequency.setTargetAtTime(baseHz, now, 0.04);
            engineOsc2.frequency.setTargetAtTime(baseHz * 1.98, now, 0.04);
            engineFilter.frequency.setTargetAtTime(210 + gearRpm * 520, now, 0.05);
            engineGain.gain.setTargetAtTime(0.085, now, 0.06);
        }

        // Flux Capacitor whine above 74 MPH
        if (mph > 74) {
            const ratio = Math.min(1, (mph - 74) / 14);
            fluxOsc.frequency.setTargetAtTime(520 + ratio * 1180, now, 0.04);
            fluxGain.gain.setTargetAtTime(0.02 + ratio * 0.09, now, 0.05);
        } else {
            fluxGain.gain.setTargetAtTime(0.0001, now, 0.06);
        }
    }

    function playNoiseBurst(duration, filterFreq, peakGain) {
        if (!init() || muted) return;
        const now = ctx.currentTime;
        const len = Math.floor(ctx.sampleRate * duration);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.8);
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const filt = ctx.createBiquadFilter();
        filt.type = "bandpass";
        filt.frequency.setValueAtTime(filterFreq, now);
        const g = ctx.createGain();
        g.gain.setValueAtTime(peakGain, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + duration);
        src.connect(filt);
        filt.connect(g);
        g.connect(masterGain);
        src.start(now);
    }

    function playSfx(kind) {
        if (!init() || muted) return;
        const now = ctx.currentTime;

        if (kind === "pickup") {
            [523.25, 659.25, 1046.5].forEach((freq, idx) => {
                const o = ctx.createOscillator();
                const g = ctx.createGain();
                o.type = "triangle";
                o.frequency.setValueAtTime(freq, now + idx * 0.045);
                g.gain.setValueAtTime(0.11, now + idx * 0.045);
                g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.18);
                o.connect(g);
                g.connect(masterGain);
                o.start(now + idx * 0.045);
                o.stop(now + idx * 0.045 + 0.2);
            });
        } else if (kind === "hit") {
            playNoiseBurst(0.28, 180, 0.35);
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.type = "sawtooth";
            o.frequency.setValueAtTime(125, now);
            o.frequency.exponentialRampToValueAtTime(36, now + 0.25);
            g.gain.setValueAtTime(0.22, now);
            g.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
            o.connect(g);
            g.connect(masterGain);
            o.start(now);
            o.stop(now + 0.28);
        } else if (kind === "timejump") {
            // Double sonic boom + high flux discharge!
            playNoiseBurst(0.75, 240, 0.48);
            setTimeout(() => playNoiseBurst(0.55, 420, 0.35), 140);
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.type = "sawtooth";
            o.frequency.setValueAtTime(1600, now);
            o.frequency.exponentialRampToValueAtTime(55, now + 0.85);
            g.gain.setValueAtTime(0.24, now);
            g.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
            o.connect(g);
            g.connect(masterGain);
            o.start(now);
            o.stop(now + 0.92);
        } else if (kind === "thunder") {
            playNoiseBurst(0.9, 130, 0.36);
        } else if (kind === "whistle") {
            // 1885 Steam Locomotive brassy chord whistle
            [440, 554.37, 659.25].forEach((f) => {
                const o = ctx.createOscillator();
                const g = ctx.createGain();
                o.type = "sawtooth";
                o.frequency.setValueAtTime(f, now);
                const flt = ctx.createBiquadFilter();
                flt.type = "lowpass";
                flt.frequency.value = 1200;
                g.gain.setValueAtTime(0.001, now);
                g.gain.linearRampToValueAtTime(0.07, now + 0.08);
                g.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
                o.connect(flt);
                flt.connect(g);
                g.connect(masterGain);
                o.start(now);
                o.stop(now + 0.88);
            });
        }
    }

    // Subtle 80s Sci-Fi Synthwave Driving Bass & Fanfare Arpeggio
    const BASS_SEQ = [130.81, 130.81, 196.00, 174.61, 146.83, 146.83, 196.00, 220.00];
    const LEAD_SEQ = [523.25, 0, 783.99, 739.99, 783.99, 0, 659.25, 587.33];

    function startMusic() {
        if (musicPlaying) return;
        init();
        musicPlaying = true;
        musicStep = 0;

        function tick() {
            if (!musicPlaying) return;
            if (ctx && !muted) {
                const now = ctx.currentTime;
                const bFreq = BASS_SEQ[musicStep % BASS_SEQ.length];
                const bo = ctx.createOscillator();
                const bg = ctx.createGain();
                const bf = ctx.createBiquadFilter();
                bo.type = "sawtooth";
                bo.frequency.setValueAtTime(bFreq, now);
                bf.type = "lowpass";
                bf.frequency.setValueAtTime(420, now);
                bg.gain.setValueAtTime(0.06, now);
                bg.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
                bo.connect(bf);
                bf.connect(bg);
                bg.connect(masterGain);
                bo.start(now);
                bo.stop(now + 0.21);

                const lFreq = LEAD_SEQ[musicStep % LEAD_SEQ.length];
                if (lFreq > 0 && musicStep % 2 === 0) {
                    const lo = ctx.createOscillator();
                    const lg = ctx.createGain();
                    lo.type = "triangle";
                    lo.frequency.setValueAtTime(lFreq, now);
                    lg.gain.setValueAtTime(0.035, now);
                    lg.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
                    lo.connect(lg);
                    lg.connect(masterGain);
                    lo.start(now);
                    lo.stop(now + 0.38);
                }
            }
            musicStep++;
            musicTimer = setTimeout(tick, 220);
        }
        tick();
    }

    function stopMusic() {
        musicPlaying = false;
        if (musicTimer) {
            clearTimeout(musicTimer);
            musicTimer = null;
        }
        updateEngine(false, 0, "road");
    }

    function toggleMute() {
        muted = !muted;
        if (ctx && masterGain) {
            masterGain.gain.setTargetAtTime(muted ? 0 : 0.75, ctx.currentTime, 0.04);
        }
        return muted;
    }

    window.BttfAudio = {
        init,
        updateEngine,
        playSfx,
        startMusic,
        stopMusic,
        toggleMute,
        isMuted: () => muted
    };
})();
