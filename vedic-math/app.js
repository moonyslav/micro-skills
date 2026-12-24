(() => {
  const STORAGE_KEY = "vedic_math_stats_v1";
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const randItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // 8 Vedic / Mental Math Tricks
  const TRICKS = [
    {
      id: "x11",
      name: "Násobenie × 11",
      rule: "Rozdeľ dve číslice od seba a do stredu vlož ich súčet (ak je ≥ 10, pripočítaj 1 k prvej číslici).",
      gen() {
        const n = randInt(12, 98);
        const a = Math.floor(n / 10), b = n % 10;
        const s = a + b;
        const ans = n * 11;
        const steps = s < 10
          ? [`Roztiahni číslice: ${a} _ ${b}`, `Do stredu daj súčet: ${a} + ${b} = ${s}`, `Výsledok: ${ans}`]
          : [`Roztiahni číslice: ${a} _ ${b}`, `Súčet v strede: ${a} + ${b} = ${s} (zapíš ${s % 10}, prenes 1)`, `K prvej číslici pripočítaj 1: ${a} + 1 = ${a + 1} → ${ans}`];
        return { text: `${n} × 11`, answer: ans, steps };
      }
    },
    {
      id: "sq5",
      name: "Mocniny končiace na 5",
      rule: "Prvú číslicu (desiatky) vynásob o 1 vyšším číslom a na koniec vždy pripíš 25.",
      gen() {
        const d = randInt(1, 11);
        const n = d * 10 + 5;
        const left = d * (d + 1);
        const ans = n * n;
        return {
          text: `${n}²`,
          answer: ans,
          steps: [
            `Číslo pred päťkou je ${d}.`,
            `Vynásob ho nasledujúcim číslom: ${d} × ${d + 1} = ${left}.`,
            `Na koniec pripíš 25 → ${ans}.`
          ]
        };
      }
    },
    {
      id: "near100",
      name: "Čísla blízko 100",
      rule: "Zisti odchýlku oboch čísel od 100. Krížom pripočítaj/odpočítaj odchýlku (ľavá časť) a odchýlky medzi sebou vynásob (pravé 2 číslice).",
      gen() {
        const above = Math.random() < 0.45;
        const a = above ? randInt(102, 112) : randInt(89, 98);
        const b = above ? randInt(102, 112) : randInt(89, 98);
        const da = a - 100, db = b - 100;
        const left = a + db;
        const right = da * db;
        const ans = a * b;
        const sgn = (x) => (x >= 0 ? `+${x}` : `${x}`);
        return {
          text: `${a} × ${b}`,
          answer: ans,
          steps: [
            `Odchýlky od 100: ${a} (${sgn(da)}) a ${b} (${sgn(db)}).`,
            `Ľavá časť (krížom): ${a} ${sgn(db)} = ${left}.`,
            `Pravé 2 číslice: (${sgn(da)}) × (${sgn(db)}) = ${String(right).padStart(2, "0")}.`,
            `Spoj dokopy → ${ans}.`
          ]
        };
      }
    },
    {
      id: "same10",
      name: "Rovnaké desiatky, súčet jednotiek = 10",
      rule: "Desiatku vynásob (desiatka + 1) pre ľavú časť. Jednotky vynásob medzi sebou pre pravé 2 číslice (napr. 1×9 = 09).",
      gen() {
        const d = randInt(2, 9);
        const u1 = randInt(1, 9);
        const u2 = 10 - u1;
        const a = d * 10 + u1, b = d * 10 + u2;
        const left = d * (d + 1);
        const right = u1 * u2;
        const ans = a * b;
        return {
          text: `${a} × ${b}`,
          answer: ans,
          steps: [
            `Obe čísla začínajú na ${d} a jednotky dávajú ${u1} + ${u2} = 10.`,
            `Ľavá časť: ${d} × ${d + 1} = ${left}.`,
            `Pravé 2 číslice: ${u1} × ${u2} = ${String(right).padStart(2, "0")}.`,
            `Výsledok: ${ans}.`
          ]
        };
      }
    },
    {
      id: "x5_25",
      name: "Bleskové × 5, × 25, × 50",
      rule: "× 5 znamená ÷ 2 a × 10. × 25 znamená ÷ 4 a × 100. × 50 znamená ÷ 2 a × 100.",
      gen() {
        const type = randItem([5, 25, 50]);
        if (type === 5) {
          const n = randInt(12, 98) * 2;
          return {
            text: `${n} × 5`,
            answer: n * 5,
            steps: [`Vydel 2: ${n} ÷ 2 = ${n / 2}`, `Pripíš nulu (× 10) → ${n * 5}`]
          };
        }
        if (type === 25) {
          const n = randInt(4, 36) * 4;
          return {
            text: `${n} × 25`,
            answer: n * 25,
            steps: [`Vydel 4 (2× napoly): ${n} ÷ 4 = ${n / 4}`, `Pripíš dve nuly (× 100) → ${n * 25}`]
          };
        }
        const n = randInt(7, 49) * 2;
        return {
          text: `${n} × 50`,
          answer: n * 50,
          steps: [`Vydel 2: ${n} ÷ 2 = ${n / 2}`, `Pripíš dve nuly (× 100) → ${n * 50}`]
        };
      }
    },
    {
      id: "x99",
      name: "Násobenie × 99",
      rule: "Od čísla odčítaj 1 (ľavá časť) a potom dopočítaj pôvodné číslo do 100 (pravé 2 číslice).",
      gen() {
        const n = randInt(12, 96);
        const left = n - 1;
        const right = 100 - n;
        const ans = n * 99;
        return {
          text: `${n} × 99`,
          answer: ans,
          steps: [
            `Odčítaj 1: ${n} − 1 = ${left} (ľavá časť).`,
            `Doplnok do 100: 100 − ${n} = ${String(right).padStart(2, "0")} (pravá časť).`,
            `Spoj dokopy → ${ans}.`
          ]
        };
      }
    },
    {
      id: "cross2",
      name: "Krížové násobenie 2×2",
      rule: "3 kroky zľava/sprava: (1) jednotky × jednotky, (2) krížový súčet vonkajších + vnútorných, (3) desiatky × desiatky.",
      gen() {
        const a = randInt(12, 48);
        const b = randInt(12, 48);
        const a1 = Math.floor(a / 10), a0 = a % 10;
        const b1 = Math.floor(b / 10), b0 = b % 10;
        const u = a0 * b0;
        const m = a1 * b0 + a0 * b1;
        const t = a1 * b1;
        const ans = a * b;
        return {
          text: `${a} × ${b}`,
          answer: ans,
          steps: [
            `Jednotky: ${a0} × ${b0} = ${u}`,
            `Krížom: (${a1}×${b0}) + (${a0}×${b1}) = ${a1 * b0} + ${a0 * b1} = ${m} (× 10 = ${m * 10})`,
            `Desiatky: ${a1} × ${b1} = ${t} (× 100 = ${t * 100})`,
            `Spolu: ${t * 100} + ${m * 10} + ${u} = ${ans}`
          ]
        };
      }
    },
    {
      id: "pct",
      name: "Bleskové percentá z hlavy",
      rule: "Rozkladaj na 10 % a 5 %, alebo použi otočenie: X % z Y je vždy rovnaké ako Y % z X!",
      gen() {
        const reverse = Math.random() < 0.45;
        if (reverse) {
          const base = randItem([25, 50, 20]);
          const pct = base === 25 ? randInt(3, 24) * 4 : base === 50 ? randInt(4, 48) * 2 : randInt(2, 18) * 5;
          const ans = (pct * base) / 100;
          return {
            text: `${pct}% z ${base}`,
            answer: ans,
            steps: [
              `Otoč poradie: ${pct}% z ${base} = ${base}% z ${pct}.`,
              base === 50 ? `50% je polovica: ${pct} ÷ 2 = ${ans}.`
                : base === 25 ? `25% je štvrtina: ${pct} ÷ 4 = ${ans}.`
                : `20% je pätina: ${pct} ÷ 5 = ${ans}.`
            ]
          };
        }
        const pct = randItem([15, 25, 30, 35]);
        const num = randInt(4, 30) * 20;
        const p10 = num / 10;
        const p5 = p10 / 2;
        const ans = (pct * num) / 100;
        const steps = pct === 15
          ? [`10% z ${num} = ${p10}`, `5% je polovica z 10% = ${p5}`, `15% = ${p10} + ${p5} = ${ans}`]
          : pct === 25
          ? [`25% je presne štvrtina (÷ 4): ${num} ÷ 4 = ${ans}`]
          : pct === 30
          ? [`10% z ${num} = ${p10}`, `30% = 3 × ${p10} = ${ans}`]
          : [`10% = ${p10} → 30% = ${p10 * 3}`, `5% = ${p5}`, `35% = ${p10 * 3} + ${p5} = ${ans}`];
        return { text: `${pct}% z ${num}`, answer: ans, steps };
      }
    }
  ];

  function loadStats() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (raw && typeof raw.solved === "number") return raw;
    } catch {}
    return { solved: 0, streak: 0, bestStreak: 0, best60: 0, perTrick: {} };
  }

  const state = {
    stats: loadStats(),
    activeTab: "tricks",
    selectedTrick: "all",
    pracCurrent: null,
    pracInput: "",
    pracLocked: false,
    arenaRunning: false,
    arenaTimerId: null,
    arenaTimeLeft: 60,
    arenaScore: 0,
    arenaStreak: 0,
    arenaAnswered: 0,
    arenaCurrent: null,
    arenaInput: ""
  };

  function saveStats() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.stats));
    renderHeaderStats();
  }

  function renderHeaderStats() {
    document.getElementById("stat-streak").textContent = state.stats.streak;
    document.getElementById("stat-best60").textContent = state.stats.best60;
    document.getElementById("stat-solved").textContent = state.stats.solved;
    document.getElementById("arena-rec-score").textContent = state.stats.best60;
    document.getElementById("arena-rec-streak").textContent = state.stats.bestStreak;
    document.getElementById("arena-rec-total").textContent = state.stats.solved;
  }

  function recordSolved(trickId, ok) {
    if (ok) {
      state.stats.solved += 1;
      state.stats.streak += 1;
      if (state.stats.streak > state.stats.bestStreak) state.stats.bestStreak = state.stats.streak;
      state.stats.perTrick[trickId] = (state.stats.perTrick[trickId] || 0) + 1;
    } else {
      state.stats.streak = 0;
    }
    saveStats();
  }

  // ===== TABS =====
  function switchTab(tabName) {
    state.activeTab = tabName;
    if (tabName !== "arena" && state.arenaRunning) stopArena(false);
    document.querySelectorAll(".tab").forEach((t) => {
      const on = t.dataset.tab === tabName;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
    document.querySelectorAll(".panel").forEach((p) => {
      p.classList.toggle("active", p.id === `tab-${tabName}`);
    });
    if (tabName === "tricks") renderTricksList();
  }

  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // ===== TAB 1: TRICKS LIST =====
  function renderTricksList() {
    const container = document.getElementById("tricks-list");
    container.innerHTML = "";
    TRICKS.forEach((trick, i) => {
      const count = state.stats.perTrick[trick.id] || 0;
      const done = count >= 10;
      const ex = trick.gen();

      const card = document.createElement("article");
      card.className = "trick-card";
      card.innerHTML = `
        <div class="trick-head">
          <div>
            <div class="trick-title">${i + 1}. ${trick.name}</div>
            <div class="trick-sub">${trick.rule}</div>
          </div>
          <span class="mastery-pill ${done ? "done" : ""}">${done ? "✓ " : ""}${count}/10</span>
        </div>
        <div class="example-box">
          <div class="example-eq">${ex.text} = ${ex.answer}</div>
          <ol class="steps-list">${ex.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
        </div>
        <div class="trick-actions">
          <button class="btn secondary btn-new-ex">Iný príklad ↻</button>
          <button class="btn primary btn-train">Trénovať tento trik →</button>
        </div>
      `;

      card.querySelector(".btn-new-ex").addEventListener("click", () => {
        const nextEx = trick.gen();
        card.querySelector(".example-eq").textContent = `${nextEx.text} = ${nextEx.answer}`;
        card.querySelector(".steps-list").innerHTML = nextEx.steps.map((s) => `<li>${s}</li>`).join("");
      });

      card.querySelector(".btn-train").addEventListener("click", () => {
        state.selectedTrick = trick.id;
        document.getElementById("trick-select").value = trick.id;
        nextPractice();
        switchTab("practice");
      });

      container.appendChild(card);
    });
  }

  // ===== TAB 2: PRACTICE =====
  const trickSelect = document.getElementById("trick-select");
  const allOpt = document.createElement("option");
  allOpt.value = "all";
  allOpt.textContent = "Všetky triky (Mix)";
  trickSelect.appendChild(allOpt);
  TRICKS.forEach((t) => {
    const o = document.createElement("option");
    o.value = t.id;
    o.textContent = t.name;
    trickSelect.appendChild(o);
  });

  trickSelect.addEventListener("change", () => {
    state.selectedTrick = trickSelect.value;
    nextPractice();
  });

  const pracTag = document.getElementById("prac-tag");
  const pracEq = document.getElementById("prac-eq");
  const pracInputEl = document.getElementById("prac-input");
  const pracHintBox = document.getElementById("prac-hint-box");
  const pracFeedback = document.getElementById("prac-feedback");

  function renderInput(el, val) {
    el.innerHTML = val ? val : `<span class="placeholder">?</span>`;
  }

  function nextPractice() {
    const trick = state.selectedTrick === "all"
      ? randItem(TRICKS)
      : TRICKS.find((t) => t.id === state.selectedTrick);
    const problem = trick.gen();
    state.pracCurrent = { trick, ...problem };
    state.pracInput = "";
    state.pracLocked = false;

    pracTag.textContent = trick.name;
    pracEq.textContent = problem.text;
    pracInputEl.className = "answer-display";
    renderInput(pracInputEl, "");
    pracHintBox.classList.add("hidden");
    pracHintBox.innerHTML = "";
    pracFeedback.className = "feedback";
    pracFeedback.textContent = "";
  }

  function showPracticeSteps() {
    if (!state.pracCurrent) return;
    pracHintBox.innerHTML = `<strong>Postup (${state.pracCurrent.trick.name}):</strong><ol class="steps-list" style="margin-top:6px">${state.pracCurrent.steps.map((s) => `<li>${s}</li>`).join("")}</ol>`;
    pracHintBox.classList.remove("hidden");
  }

  document.getElementById("btn-hint").addEventListener("click", showPracticeSteps);

  function handlePracticeKey(k) {
    if (state.pracLocked) {
      if (k === "enter") nextPractice();
      return;
    }
    if (k === "clear") {
      state.pracInput = "";
      renderInput(pracInputEl, "");
      return;
    }
    if (k === "back") {
      state.pracInput = state.pracInput.slice(0, -1);
      renderInput(pracInputEl, state.pracInput);
      return;
    }
    if (k === "enter") {
      if (!state.pracInput) return;
      const val = Number(state.pracInput);
      const ok = val === state.pracCurrent.answer;
      recordSolved(state.pracCurrent.trick.id, ok);
      state.pracLocked = true;

      if (ok) {
        pracInputEl.classList.add("good");
        pracFeedback.className = "feedback good";
        pracFeedback.textContent = "✓ Správne!";
        setTimeout(nextPractice, 550);
      } else {
        pracInputEl.classList.add("bad");
        pracFeedback.className = "feedback bad";
        pracFeedback.textContent = `✗ Správna odpoveď je ${state.pracCurrent.answer}. Stlač Potvrdiť pre ďalší.`;
        showPracticeSteps();
      }
      return;
    }
    if (/^\d$/.test(k) && state.pracInput.length < 7) {
      state.pracInput += k;
      renderInput(pracInputEl, state.pracInput);
    }
  }

  document.getElementById("prac-keypad").addEventListener("click", (e) => {
    const btn = e.target.closest(".key");
    if (btn) handlePracticeKey(btn.dataset.k);
  });

  // ===== TAB 3: 60s ARENA =====
  const arenaIdle = document.getElementById("arena-idle");
  const arenaRunningEl = document.getElementById("arena-running");
  const arenaSummary = document.getElementById("arena-summary");
  const arenaScoreEl = document.getElementById("arena-score");
  const arenaTimerEl = document.getElementById("arena-timer");
  const arenaStreakEl = document.getElementById("arena-streak");
  const arenaBarEl = document.getElementById("arena-bar");
  const arenaTagEl = document.getElementById("arena-tag");
  const arenaEqEl = document.getElementById("arena-eq");
  const arenaInputEl = document.getElementById("arena-input");
  const arenaFeedback = document.getElementById("arena-feedback");

  function nextArenaProblem() {
    const trick = randItem(TRICKS);
    const problem = trick.gen();
    state.arenaCurrent = { trick, ...problem };
    state.arenaInput = "";
    arenaTagEl.textContent = trick.name;
    arenaEqEl.textContent = problem.text;
    arenaInputEl.className = "answer-display";
    renderInput(arenaInputEl, "");
  }

  function startArena() {
    state.arenaRunning = true;
    state.arenaTimeLeft = 60;
    state.arenaScore = 0;
    state.arenaStreak = 0;
    state.arenaAnswered = 0;

    arenaIdle.classList.add("hidden");
    arenaSummary.classList.add("hidden");
    arenaRunningEl.classList.remove("hidden");

    arenaScoreEl.textContent = "0";
    arenaStreakEl.textContent = "0";
    arenaTimerEl.textContent = "60s";
    arenaTimerEl.classList.remove("urgent");
    arenaBarEl.style.width = "100%";
    arenaFeedback.textContent = "";

    nextArenaProblem();

    clearInterval(state.arenaTimerId);
    state.arenaTimerId = setInterval(() => {
      state.arenaTimeLeft -= 1;
      arenaTimerEl.textContent = `${state.arenaTimeLeft}s`;
      arenaBarEl.style.width = `${(state.arenaTimeLeft / 60) * 100}%`;
      if (state.arenaTimeLeft <= 10) arenaTimerEl.classList.add("urgent");
      if (state.arenaTimeLeft <= 0) stopArena(true);
    }, 1000);
  }

  function stopArena(showSummary) {
    clearInterval(state.arenaTimerId);
    state.arenaRunning = false;
    arenaRunningEl.classList.add("hidden");
    if (!showSummary) {
      arenaIdle.classList.remove("hidden");
      return;
    }
    let isRecord = false;
    if (state.arenaScore > state.stats.best60) {
      state.stats.best60 = state.arenaScore;
      isRecord = true;
      saveStats();
    }
    const avg = state.arenaScore > 0 ? (60 / state.arenaScore).toFixed(1) : "—";
    document.getElementById("summary-score").textContent = state.arenaScore;
    document.getElementById("summary-detail").textContent =
      `${isRecord ? "🏆 Nový osobný rekord! " : ""}Priemerný čas na príklad: ${avg} s.`;
    arenaSummary.classList.remove("hidden");
  }

  function handleArenaKey(k) {
    if (!state.arenaRunning) return;
    if (k === "skip") {
      state.arenaStreak = 0;
      arenaStreakEl.textContent = "0";
      arenaFeedback.className = "feedback compact bad";
      arenaFeedback.textContent = `Preskočené (${state.arenaCurrent.text} = ${state.arenaCurrent.answer})`;
      nextArenaProblem();
      return;
    }
    if (k === "back") {
      state.arenaInput = state.arenaInput.slice(0, -1);
      renderInput(arenaInputEl, state.arenaInput);
      return;
    }
    if (k === "enter") {
      if (!state.arenaInput) return;
      const val = Number(state.arenaInput);
      const ok = val === state.arenaCurrent.answer;
      recordSolved(state.arenaCurrent.trick.id, ok);

      if (ok) {
        state.arenaScore += 1;
        state.arenaStreak += 1;
        arenaScoreEl.textContent = state.arenaScore;
        arenaStreakEl.textContent = state.arenaStreak;
        arenaFeedback.className = "feedback compact good";
        arenaFeedback.textContent = `✓ ${state.arenaCurrent.text} = ${state.arenaCurrent.answer}`;
        nextArenaProblem();
      } else {
        state.arenaStreak = 0;
        arenaStreakEl.textContent = "0";
        arenaInputEl.classList.add("bad");
        arenaFeedback.className = "feedback compact bad";
        arenaFeedback.textContent = `✗ Skús znova alebo preskoč`;
        state.arenaInput = "";
        setTimeout(() => {
          arenaInputEl.className = "answer-display";
          renderInput(arenaInputEl, "");
        }, 250);
      }
      return;
    }
    if (/^\d$/.test(k) && state.arenaInput.length < 7) {
      state.arenaInput += k;
      renderInput(arenaInputEl, state.arenaInput);
    }
  }

  document.getElementById("arena-start").addEventListener("click", startArena);
  document.getElementById("arena-again").addEventListener("click", startArena);
  document.getElementById("arena-keypad").addEventListener("click", (e) => {
    const btn = e.target.closest(".key");
    if (btn) handleArenaKey(btn.dataset.k);
  });

  // Physical Keyboard support for PC
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "SELECT") return;
    let key = null;
    if (/^\d$/.test(e.key)) key = e.key;
    else if (e.key === "Backspace") key = "back";
    else if (e.key === "Enter") key = "enter";
    else if (e.key === "Escape") key = state.activeTab === "arena" ? "skip" : "clear";
    if (!key) return;

    if (state.activeTab === "practice") {
      e.preventDefault();
      handlePracticeKey(key);
    } else if (state.activeTab === "arena" && state.arenaRunning) {
      e.preventDefault();
      handleArenaKey(key);
    }
  });

  document.getElementById("reset-stats").addEventListener("click", () => {
    if (confirm("Vynulovať všetok pokrok a rekordy?")) {
      state.stats = { solved: 0, streak: 0, bestStreak: 0, best60: 0, perTrick: {} };
      saveStats();
      renderTricksList();
    }
  });

  // Init
  renderHeaderStats();
  renderTricksList();
  nextPractice();

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})();
