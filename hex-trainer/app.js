(() => {
  const STORAGE_KEY = "hex_eye_stats_v1";

  const state = {
    stats: loadStats(),
    diffH2C: "easy",
    diffC2H: "easy",
    h2c: null,
    c2h: null,
    mixTarget: null,
    mixSubmitted: false
  };

  function loadStats() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (raw && typeof raw.total === "number") return raw;
    } catch {}
    return { total: 0, correct: 0, streak: 0, best: 0 };
  }

  function saveStats() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.stats));
    renderStats();
  }

  function renderStats() {
    const { total, correct, streak, best } = state.stats;
    const acc = total > 0 ? Math.round((correct / total) * 100) : 0;
    document.getElementById("stat-streak").textContent = streak;
    document.getElementById("stat-acc").textContent = acc + "%";
    document.getElementById("stat-best").textContent = best;
    document.getElementById("stat-total").textContent = total;
  }

  function recordResult(isCorrect) {
    state.stats.total += 1;
    if (isCorrect) {
      state.stats.correct += 1;
      state.stats.streak += 1;
      if (state.stats.streak > state.stats.best) state.stats.best = state.stats.streak;
    } else {
      state.stats.streak = 0;
    }
    saveStats();
  }

  // Helpers
  const toHex2 = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0").toUpperCase();
  const rgbToHex = (r, g, b) => `#${toHex2(r)}${toHex2(g)}${toHex2(b)}`;
  const hexToRgb = (hex) => {
    const h = hex.replace("#", "");
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  };
  const colorDist = (a, b) => {
    const [r1, g1, b1] = hexToRgb(a);
    const [r2, g2, b2] = hexToRgb(b);
    // Redmean weighted Euclidean perceptual distance
    const rm = (r1 + r2) / 2;
    const dr = r1 - r2, dg = g1 - g2, db = b1 - b2;
    return Math.sqrt((2 + rm / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rm) / 256) * db * db);
  };
  const randItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  function generateColor(diff) {
    if (diff === "easy") {
      const steps = [0x00, 0x44, 0x88, 0xcc, 0xff];
      return rgbToHex(randItem(steps), randItem(steps), randItem(steps));
    }
    if (diff === "medium") {
      const steps = [0x00, 0x22, 0x44, 0x66, 0x88, 0xaa, 0xcc, 0xee, 0xff];
      return rgbToHex(randItem(steps), randItem(steps), randItem(steps));
    }
    return rgbToHex(
      Math.floor(Math.random() * 256),
      Math.floor(Math.random() * 256),
      Math.floor(Math.random() * 256)
    );
  }

  function generateOptions(target, diff, count) {
    const opts = [target];
    const [tr, tg, tb] = hexToRgb(target);
    const minDist = diff === "easy" ? 170 : diff === "medium" ? 115 : 55;
    const maxDist = diff === "hard" ? 165 : 999;

    // Occasionally include a clever channel-swap distractor on medium/hard
    if (diff !== "easy") {
      const swaps = [rgbToHex(tg, tr, tb), rgbToHex(tr, tb, tg), rgbToHex(tb, tg, tr)];
      for (const s of shuffle(swaps)) {
        if (opts.length < count && colorDist(s, target) >= minDist && colorDist(s, target) <= maxDist) {
          if (opts.every((o) => colorDist(o, s) >= minDist * 0.7)) {
            opts.push(s);
            break;
          }
        }
      }
    }

    let attempts = 0;
    while (opts.length < count && attempts < 400) {
      attempts++;
      let cand;
      if (diff === "hard") {
        const delta = () => Math.floor(Math.random() * 110) - 55;
        cand = rgbToHex(
          Math.max(0, Math.min(255, tr + delta())),
          Math.max(0, Math.min(255, tg + delta())),
          Math.max(0, Math.min(255, tb + delta()))
        );
      } else {
        cand = generateColor(diff);
      }
      const dTarget = colorDist(cand, target);
      if (dTarget >= minDist && dTarget <= maxDist && opts.every((o) => colorDist(o, cand) >= minDist * 0.65)) {
        opts.push(cand);
      }
    }
    while (opts.length < count) {
      const cand = generateColor(diff);
      if (!opts.includes(cand)) opts.push(cand);
    }
    return shuffle(opts);
  }

  function formatColorizedHex(hex, colorize) {
    const h = hex.replace("#", "");
    if (!colorize) return hex;
    return `<span class="hex-hash">#</span><span class="ch-r">${h.slice(0,2)}</span><span class="ch-g">${h.slice(2,4)}</span><span class="ch-b">${h.slice(4,6)}</span>`;
  }

  function rgbBarsHtml(hex) {
    const [r, g, b] = hexToRgb(hex);
    const pr = Math.round((r / 255) * 100);
    const pg = Math.round((g / 255) * 100);
    const pb = Math.round((b / 255) * 100);
    return `
      <div class="rgb-bars">
        <div><span class="ch-r">R ${toHex2(r)} (${pr}%)</span><div class="bar-track"><div class="bar-fill r" style="width:${pr}%"></div></div></div>
        <div><span class="ch-g">G ${toHex2(g)} (${pg}%)</span><div class="bar-track"><div class="bar-fill g" style="width:${pg}%"></div></div></div>
        <div><span class="ch-b">B ${toHex2(b)} (${pb}%)</span><div class="bar-track"><div class="bar-fill b" style="width:${pb}%"></div></div></div>
      </div>
    `;
  }

  // ===== TABS =====
  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((t) => {
        t.classList.toggle("active", t === btn);
        t.setAttribute("aria-selected", t === btn ? "true" : "false");
      });
      document.querySelectorAll(".panel").forEach((p) => {
        p.classList.toggle("active", p.id === `tab-${btn.dataset.tab}`);
      });
    });
  });

  // ===== TAB 1: LEARN LAB =====
  const sR = document.getElementById("slider-r");
  const sG = document.getElementById("slider-g");
  const sB = document.getElementById("slider-b");

  function updateLab() {
    const r = Number(sR.value), g = Number(sG.value), b = Number(sB.value);
    const hr = toHex2(r), hg = toHex2(g), hb = toHex2(b);
    const pr = Math.round((r / 255) * 100);
    const pg = Math.round((g / 255) * 100);
    const pb = Math.round((b / 255) * 100);

    document.getElementById("lab-preview").style.backgroundColor = `#${hr}${hg}${hb}`;
    document.getElementById("lab-hex-r").textContent = hr;
    document.getElementById("lab-hex-g").textContent = hg;
    document.getElementById("lab-hex-b").textContent = hb;
    document.getElementById("lab-val-r").textContent = hr;
    document.getElementById("lab-val-g").textContent = hg;
    document.getElementById("lab-val-b").textContent = hb;
    document.getElementById("lab-pct-r").textContent = pr + "%";
    document.getElementById("lab-pct-g").textContent = pg + "%";
    document.getElementById("lab-pct-b").textContent = pb + "%";
    document.getElementById("lab-meta").textContent = `R ${pr}% · G ${pg}% · B ${pb}%`;
  }

  [sR, sG, sB].forEach((el) => el.addEventListener("input", updateLab));

  const presets = [
    ["#E63946", "Koralová"],
    ["#2A9D8F", "Tyrkys"],
    ["#F4A261", "Piesková"],
    ["#264653", "Petrolej"],
    ["#FFBE0B", "Zlatá"],
    ["#8338EC", "Fialová"],
    ["#CBD5E1", "Svetlosivá"],
    ["#1E293B", "Bridlica"]
  ];

  const presetsEl = document.getElementById("lab-presets");
  presets.forEach(([hex, name]) => {
    const b = document.createElement("button");
    b.className = "preset-btn";
    b.innerHTML = `<span class="dot" style="background:${hex}"></span>${hex} · ${name}`;
    b.addEventListener("click", () => {
      const [r, g, bl] = hexToRgb(hex);
      sR.value = r; sG.value = g; sB.value = bl;
      updateLab();
    });
    presetsEl.appendChild(b);
  });
  updateLab();

  // ===== DIFFICULTY SWITCHERS =====
  document.querySelectorAll(".segmented").forEach((group) => {
    group.querySelectorAll(".seg").forEach((btn) => {
      btn.addEventListener("click", () => {
        group.querySelectorAll(".seg").forEach((b) => b.classList.toggle("active", b === btn));
        if (group.dataset.diffGroup === "h2c") {
          state.diffH2C = btn.dataset.diff;
          nextH2C();
        } else {
          state.diffC2H = btn.dataset.diff;
          nextC2H();
        }
      });
    });
  });

  // ===== TAB 2: HEX -> COLOR =====
  const h2cPrompt = document.getElementById("h2c-prompt");
  const h2cOptions = document.getElementById("h2c-options");
  const h2cFeedback = document.getElementById("h2c-feedback");
  const h2cNext = document.getElementById("h2c-next");
  const h2cColorize = document.getElementById("h2c-colorize");

  h2cColorize.addEventListener("change", () => {
    if (state.h2c) {
      h2cPrompt.innerHTML = formatColorizedHex(state.h2c.target, h2cColorize.checked);
    }
  });

  function nextH2C() {
    const target = generateColor(state.diffH2C);
    const count = state.diffH2C === "hard" ? 6 : 4;
    const options = generateOptions(target, state.diffH2C, count);
    state.h2c = { target, options, answered: false };

    h2cPrompt.innerHTML = formatColorizedHex(target, h2cColorize.checked);
    h2cFeedback.innerHTML = "";
    h2cNext.classList.add("hidden");
    h2cOptions.innerHTML = "";

    options.forEach((hex) => {
      const btn = document.createElement("button");
      btn.className = "swatch-btn";
      btn.style.backgroundColor = hex;
      btn.setAttribute("aria-label", "Farebná možnosť");
      btn.addEventListener("click", () => answerH2C(hex, btn));
      h2cOptions.appendChild(btn);
    });
  }

  function answerH2C(chosen, btn) {
    if (state.h2c.answered) return;
    state.h2c.answered = true;
    const ok = chosen === state.h2c.target;
    recordResult(ok);

    Array.from(h2cOptions.children).forEach((el, idx) => {
      const hex = state.h2c.options[idx];
      el.disabled = true;
      el.innerHTML = `<span class="swatch-reveal">${hex}</span>`;
      if (hex === state.h2c.target) el.classList.add("correct");
      else if (el === btn) el.classList.add("wrong");
    });

    h2cFeedback.innerHTML = `
      <div class="feedback-box ${ok ? "good" : "bad"}">
        <strong>${ok ? "Presne tak!" : `Tesne vedľa! Vybral si ${chosen}, správna je ${state.h2c.target}.`}</strong>
        ${rgbBarsHtml(state.h2c.target)}
      </div>
    `;
    h2cNext.classList.remove("hidden");
  }

  h2cNext.addEventListener("click", nextH2C);

  // ===== TAB 3: COLOR -> HEX =====
  const c2hSwatch = document.getElementById("c2h-swatch");
  const c2hOptions = document.getElementById("c2h-options");
  const c2hFeedback = document.getElementById("c2h-feedback");
  const c2hNext = document.getElementById("c2h-next");

  function nextC2H() {
    const target = generateColor(state.diffC2H);
    const options = generateOptions(target, state.diffC2H, 4);
    state.c2h = { target, options, answered: false };

    c2hSwatch.style.backgroundColor = target;
    c2hFeedback.innerHTML = "";
    c2hNext.classList.add("hidden");
    c2hOptions.innerHTML = "";

    options.forEach((hex) => {
      const btn = document.createElement("button");
      btn.className = "code-btn";
      btn.innerHTML = formatColorizedHex(hex, true);
      btn.addEventListener("click", () => answerC2H(hex, btn));
      c2hOptions.appendChild(btn);
    });
  }

  function answerC2H(chosen, btn) {
    if (state.c2h.answered) return;
    state.c2h.answered = true;
    const ok = chosen === state.c2h.target;
    recordResult(ok);

    Array.from(c2hOptions.children).forEach((el, idx) => {
      const hex = state.c2h.options[idx];
      el.disabled = true;
      el.innerHTML = `<span class="dot" style="background:${hex}"></span>${hex}`;
      if (hex === state.c2h.target) el.classList.add("correct");
      else if (el === btn) el.classList.add("wrong");
    });

    c2hFeedback.innerHTML = `
      <div class="feedback-box ${ok ? "good" : "bad"}">
        <strong>${ok ? "Skvelé oko!" : `Správny kód bol ${state.c2h.target}.`}</strong>
        ${rgbBarsHtml(state.c2h.target)}
      </div>
    `;
    c2hNext.classList.remove("hidden");
  }

  c2hNext.addEventListener("click", nextC2H);

  // ===== TAB 4: BLIND MIX =====
  const mixTargetEl = document.getElementById("mix-target");
  const mixGuessEl = document.getElementById("mix-guess");
  const mixText = document.getElementById("mix-text");
  const mixR = document.getElementById("mix-r");
  const mixG = document.getElementById("mix-g");
  const mixB = document.getElementById("mix-b");
  const mixSubmit = document.getElementById("mix-submit");
  const mixNext = document.getElementById("mix-next");
  const mixFeedback = document.getElementById("mix-feedback");

  function syncMixFromSliders() {
    const hr = toHex2(mixR.value), hg = toHex2(mixG.value), hb = toHex2(mixB.value);
    document.getElementById("mix-val-r").textContent = hr;
    document.getElementById("mix-val-g").textContent = hg;
    document.getElementById("mix-val-b").textContent = hb;
    mixText.value = `${hr}${hg}${hb}`;
  }

  function syncMixFromText() {
    const clean = mixText.value.replace(/[^0-9a-fA-F]/g, "").toUpperCase().slice(0, 6);
    mixText.value = clean;
    if (clean.length === 6) {
      const [r, g, b] = hexToRgb(clean);
      mixR.value = r; mixG.value = g; mixB.value = b;
      document.getElementById("mix-val-r").textContent = clean.slice(0, 2);
      document.getElementById("mix-val-g").textContent = clean.slice(2, 4);
      document.getElementById("mix-val-b").textContent = clean.slice(4, 6);
    }
  }

  [mixR, mixG, mixB].forEach((s) => s.addEventListener("input", syncMixFromSliders));
  mixText.addEventListener("input", syncMixFromText);
  mixText.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !state.mixSubmitted) submitMix();
  });

  function startMixRound() {
    state.mixTarget = generateColor("hard");
    state.mixSubmitted = false;
    mixTargetEl.style.backgroundColor = state.mixTarget;
    mixTargetEl.innerHTML = `<span class="compare-tag">Cieľová farba</span>`;
    mixGuessEl.classList.add("hidden");
    mixFeedback.innerHTML = "";
    mixSubmit.classList.remove("hidden");
    mixNext.classList.add("hidden");
    mixR.value = 128; mixG.value = 128; mixB.value = 128;
    syncMixFromSliders();
  }

  function submitMix() {
    let raw = mixText.value.replace(/[^0-9a-fA-F]/g, "").toUpperCase();
    if (raw.length === 3) raw = raw.split("").map((c) => c + c).join("");
    if (raw.length !== 6) {
      mixFeedback.innerHTML = `<div class="feedback-box bad">Zadaj platný 6-znakový (alebo 3-znakový) HEX kód.</div>`;
      return;
    }
    state.mixSubmitted = true;
    const guess = `#${raw}`;
    const dist = colorDist(guess, state.mixTarget);
    const maxDist = 765;
    const score = Math.max(0, Math.min(100, Math.round((1 - dist / maxDist) * 100)));
    const ok = score >= 82;
    recordResult(ok);

    mixTargetEl.innerHTML = `<span class="compare-tag">Cieľ ${state.mixTarget}</span>`;
    mixGuessEl.style.backgroundColor = guess;
    mixGuessEl.innerHTML = `<span class="compare-tag">Ty ${guess}</span>`;
    mixGuessEl.classList.remove("hidden");

    const [tr, tg, tb] = hexToRgb(state.mixTarget);
    const [gr, gg, gb] = hexToRgb(guess);
    const diffStr = (g, t) => {
      const d = g - t;
      if (Math.abs(d) <= 12) return "presne!";
      return d > 0 ? `+${d} priveľa` : `${d} primálo`;
    };

    const verdict = score >= 92 ? "Majstrovské oko!" : score >= 82 ? "Výborný odhad!" : score >= 65 ? "Dobré, ešte trochu doladiť." : "Skús si najprv všimnúť dominantný kanál.";
    mixFeedback.innerHTML = `
      <div class="feedback-box ${ok ? "good" : "bad"}">
        <strong>Presnosť: ${score}% — ${verdict}</strong>
        <div class="rgb-bars">
          <div><span class="ch-r">R: ${diffStr(gr, tr)}</span></div>
          <div><span class="ch-g">G: ${diffStr(gg, tg)}</span></div>
          <div><span class="ch-b">B: ${diffStr(gb, tb)}</span></div>
        </div>
      </div>
    `;
    mixSubmit.classList.add("hidden");
    mixNext.classList.remove("hidden");
  }

  mixSubmit.addEventListener("click", submitMix);
  mixNext.addEventListener("click", startMixRound);

  // Reset stats
  document.getElementById("reset-stats").addEventListener("click", () => {
    if (confirm("Naozaj chceš vynulovať všetky štatistiky?")) {
      state.stats = { total: 0, correct: 0, streak: 0, best: 0 };
      saveStats();
    }
  });

  // Init
  renderStats();
  nextH2C();
  nextC2H();
  startMixRound();

  // Register Service Worker for offline PWA
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})();
