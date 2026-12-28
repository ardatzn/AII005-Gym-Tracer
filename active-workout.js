(() => {
  // التحكم بفتح وإغلاق الدرج الجانبي وإغلاقه عند النقر على الخلفية أو زر Escape
  const menuBtn = document.getElementById("menu-btn");
  const drawer = document.getElementById("drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const setDrawer = (open) => {
    drawer.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  };
  menuBtn.addEventListener("click", () => setDrawer(true));
  document.getElementById("drawer-close").addEventListener("click", () => setDrawer(false));
  backdrop.addEventListener("click", () => setDrawer(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setDrawer(false); });

  const defaults = [
    { id: 1, name: "Push", level: "Beginner", exercises: [
      { id: "bench-press", name: "Bench Press", muscle: "Chest" },
      { id: "overhead-press", name: "Overhead Press", muscle: "Shoulders" },
      { id: "dips", name: "Dips", muscle: "Triceps" }
    ]},
    { id: 2, name: "Pull", level: "Beginner", exercises: [
      { id: "pull-up", name: "Pull-Up", muscle: "Back" },
      { id: "barbell-row", name: "Barbell Row", muscle: "Back" },
      { id: "barbell-curl", name: "Barbell Curl", muscle: "Biceps" }
    ]},
    { id: 3, name: "Legs", level: "Beginner", exercises: [
      { id: "squat", name: "Back Squat", muscle: "Legs" },
      { id: "leg-press", name: "Leg Press", muscle: "Legs" },
      { id: "lunges", name: "Walking Lunges", muscle: "Legs" }
    ]}
  ];

  // دوال مساعدة: تنظيف النصوص، قراءة localStorage بأمان، وتحويل الثواني إلى صيغة 00:00
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const loadArr = (k) => { try { const d = JSON.parse(localStorage.getItem(k) || "[]"); return Array.isArray(d) ? d : []; } catch { return []; } };
  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const app = document.getElementById("app");
  const catalog = typeof EXERCISES !== "undefined" && Array.isArray(EXERCISES) ? EXERCISES : [];
  const allPrograms = [...defaults, ...loadArr("gymTracerSavedPrograms")];

  let program = null;
  let exercises = [];
  let elapsed = 0;
  let paused = false;
  let rest = 90;
  let elapsedTimer = null;
  let restTimer = null;

  function setMsg(text) {
    const el = document.getElementById("msg");
    if (el) el.textContent = text;
  }

  function renderExercises() {
    const box = document.getElementById("exercises-box");
    if (!box) return;

    box.innerHTML = exercises.map((ex, ei) => {
      const nameHtml = ex.id
        ? `<a class="ex-link" href="exercise.html?id=${encodeURIComponent(ex.id)}">${esc(ex.name)}</a>`
        : esc(ex.name);
      const muscleHtml = ex.muscle
        ? `<a class="muscle-link" href="exercises.html?muscle=${encodeURIComponent(ex.muscle)}">${esc(ex.muscle)}</a>`
        : "";

      // نضع رقم التمرين (data-ex) ورقم الجولة (data-set) لنعرف أي صف تم تعديله عند الكتابة أو النقر
      const rows = ex.sets.map((s, si) => `
        <div class="row ${s.done ? "done" : ""}" data-ex="${ei}" data-set="${si}">
          <span class="set-num">${si + 1}</span>
          <input type="number" min="0" step="0.5" placeholder="kg" class="num-input" data-field="weight" value="${esc(s.weight)}" />
          <input type="number" min="0" step="1" placeholder="reps" class="num-input" data-field="reps" value="${esc(s.reps)}" />
          <input type="checkbox" class="check" ${s.done ? "checked" : ""} aria-label="Mark set ${si + 1} complete" />
          <button type="button" class="btn-sm" data-del-set="1" aria-label="Remove set">&times;</button>
        </div>
      `).join("");

      return `
        <div class="card">
          <div class="ex-head">
            <h3>${nameHtml}</h3>
            ${muscleHtml}
          </div>
          <div class="row head"><span>Set</span><span>Weight (kg)</span><span>Reps</span><span>Done</span><span></span></div>
          ${rows}
          <button type="button" class="btn-out" style="margin-top: 14px; padding: 7px 14px; font-size: 0.85rem;" data-add-set="${ei}">+ Add Set</button>
        </div>
      `;
    }).join("");
  }

  function startRest(sec) {
    // نوقف أي مؤقت راحة قديم قبل تشغيل الجديد حتى لا ينقص العداد بسرعة مضاعفة
    clearInterval(restTimer);
    rest = sec;
    const el = document.getElementById("rest-val");
    if (el) el.textContent = fmt(rest);

    restTimer = setInterval(() => {
      if (rest > 0) {
        rest--;
        if (el) el.textContent = fmt(rest);
      } else {
        clearInterval(restTimer);
        setMsg("Rest finished — ready for your next set.");
      }
    }, 1000);
  }

  function startProgram(selected) {
    program = selected;
    elapsed = 0;
    paused = false;
    rest = 90;
    clearInterval(elapsedTimer);
    clearInterval(restTimer);

    exercises = (program.exercises || []).map((ex) => {
      const rawName = typeof ex === "string" ? ex : (ex.name || "");
      const match = catalog.find((i) => (ex.id && i.id === ex.id) || i.name.toLowerCase() === rawName.toLowerCase());
      const count = Math.max(1, Number(ex.sets) || 3);
      const reps = String(ex.reps || "10");

      return {
        id: (typeof ex === "object" && ex.id) || (match ? match.id : ""),
        name: (match ? match.name : rawName) || "Exercise",
        muscle: (typeof ex === "object" && (ex.muscle || ex.muscleGroup)) || (match ? match.muscleGroup : ""),
        // Array.from تنشئ مصفوفة جديدة بعدد الجولات بحيث تكون كل جولة كائناً مستقلاً
        sets: Array.from({ length: count }, () => ({ weight: "", reps, done: false }))
      };
    });

    app.innerHTML = `
      <div class="card top-bar">
        <div>
          <h2>${esc(program.name)}</h2>
          <p class="muted">Level: ${esc(program.level || "Custom")}</p>
        </div>
        <div class="timers">
          <div class="timer-box">
            <div class="muted">ELAPSED</div>
            <div id="elapsed-val" class="timer-val">00:00</div>
            <button type="button" id="pause-btn" class="btn-sm">Pause</button>
          </div>
          <div class="timer-box">
            <div class="muted">REST TIMER</div>
            <div id="rest-val" class="timer-val">01:30</div>
            <div style="display: flex; gap: 5px; justify-content: center;">
              <button type="button" class="btn-sm" data-rest="60">60s</button>
              <button type="button" class="btn-sm" data-rest="90">90s</button>
              <button type="button" class="btn-sm" data-rest="120">2m</button>
              <button type="button" id="rest-reset" class="btn-sm">Reset</button>
            </div>
          </div>
        </div>
      </div>

      <div id="exercises-box" class="wrap" style="margin: 0; width: 100%;"></div>

      <div class="actions">
        <p id="msg" class="msg"></p>
        <div class="btn-row">
          <a class="btn-out btn-link" href="my-programs.html">Cancel</a>
          <button type="button" id="finish-btn" class="btn-red">Finish Workout</button>
        </div>
      </div>
    `;

    renderExercises();
    elapsedTimer = setInterval(() => {
      if (!paused) {
        elapsed++;
        const el = document.getElementById("elapsed-val");
        if (el) el.textContent = fmt(elapsed);
      }
    }, 1000);
  }

  function renderPicker() {
    const cards = allPrograms.map((p) => `
      <div class="picker-item">
        <div>
          <h3 style="color: #e50914; margin-bottom: 4px;">${esc(p.name)}</h3>
          <p class="muted">Level: ${esc(p.level || "Custom")} &bull; ${(p.exercises || []).length} exercises</p>
        </div>
        <button type="button" class="btn-red" data-pick-id="${esc(p.id)}">Start Workout</button>
      </div>
    `).join("");

    app.innerHTML = `
      <div class="card">
        <h2>Choose a Program</h2>
        <p class="muted">Select a split below to begin your session.</p>
        <div class="picker-grid">${cards}</div>
      </div>
    `;
  }

  // Event Delegation: نراقب الأحداث على العنصر الأب (#app) بدلاً من ربط مستمع لكل زر أو حقل على حدة
  app.addEventListener("input", (e) => {
    if (!e.target.classList.contains("num-input")) return;
    const row = e.target.closest(".row");
    exercises[Number(row.dataset.ex)].sets[Number(row.dataset.set)][e.target.dataset.field] = e.target.value;
  });

  app.addEventListener("change", (e) => {
    if (!e.target.classList.contains("check")) return;
    const row = e.target.closest(".row");
    const isDone = e.target.checked;
    exercises[Number(row.dataset.ex)].sets[Number(row.dataset.set)].done = isDone;
    row.classList.toggle("done", isDone);
    if (isDone) {
      setMsg("");
      startRest(90);
    }
  });

  app.addEventListener("click", (e) => {
    const pick = e.target.closest("[data-pick-id]");
    if (pick) {
      const found = allPrograms.find((p) => String(p.id) === String(pick.dataset.pickId));
      if (found) startProgram(found);
      return;
    }

    if (e.target.id === "pause-btn") {
      paused = !paused;
      e.target.textContent = paused ? "Resume" : "Pause";
      return;
    }

    if (e.target.dataset.rest) {
      startRest(Number(e.target.dataset.rest));
      return;
    }

    if (e.target.id === "rest-reset") {
      clearInterval(restTimer);
      rest = 90;
      const el = document.getElementById("rest-val");
      if (el) el.textContent = fmt(rest);
      return;
    }

    if (e.target.dataset.addSet !== undefined) {
      const sets = exercises[Number(e.target.dataset.addSet)].sets;
      const prev = sets[sets.length - 1];
      sets.push({ weight: prev ? prev.weight : "", reps: prev ? prev.reps : "10", done: false });
      renderExercises();
      return;
    }

    if (e.target.dataset.delSet) {
      const row = e.target.closest(".row");
      const sets = exercises[Number(row.dataset.ex)].sets;
      if (sets.length > 1) {
        sets.splice(Number(row.dataset.set), 1);
        renderExercises();
      }
      return;
    }

    if (e.target.id === "finish-btn") {
      // حساب إجمالي الجولات المكتملة والحجم الكلي (الوزن × التكرارات) قبل الحفظ
      let totalSets = 0;
      let totalVolume = 0;
      exercises.forEach((ex) => ex.sets.forEach((s) => {
        if (s.done) {
          totalSets++;
          totalVolume += (parseFloat(s.weight) || 0) * (parseFloat(s.reps) || 0);
        }
      }));

      if (totalSets === 0) {
        setMsg("Complete at least 1 set before finishing your workout.");
        return;
      }

      // unshift تضيف الجلسة الجديدة في أول القائمة لتظهر كأحدث تمرين في History
      const history = loadArr("gymTracerWorkoutHistory");
      history.unshift({
        id: Date.now(),
        programId: program.id,
        programName: program.name,
        level: program.level || "Custom",
        date: new Date().toISOString(),
        durationSeconds: elapsed,
        totalSets,
        totalVolume: Math.round(totalVolume),
        exercises
      });

      localStorage.setItem("gymTracerWorkoutHistory", JSON.stringify(history));
      clearInterval(elapsedTimer);
      clearInterval(restTimer);
      window.location.href = "History.html";
    }
  });

  // قراءة قيمة ?id= من رابط الصفحة لبدء البرنامج مباشرة، وإلا عرض شاشة اختيار البرنامج
  const id = new URLSearchParams(window.location.search).get("id");
  const matched = allPrograms.find((p) => String(p.id) === String(id));
  if (matched) startProgram(matched);
  else renderPicker();
})();