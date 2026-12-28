(() => {
  const defaults = [
    { id: 1, name: "Push", level: "Beginner", exercises: [{ id: "bench-press", name: "Bench Press", muscle: "Chest" }, { id: "overhead-press", name: "Overhead Press", muscle: "Shoulders" }, { id: "dips", name: "Dips", muscle: "Triceps" }] },
    { id: 2, name: "Pull", level: "Beginner", exercises: [{ id: "pull-up", name: "Pull-Up", muscle: "Back" }, { id: "barbell-row", name: "Barbell Row", muscle: "Back" }, { id: "barbell-curl", name: "Barbell Curl", muscle: "Biceps" }] },
    { id: 3, name: "Legs", level: "Beginner", exercises: [{ id: "squat", name: "Back Squat", muscle: "Legs" }, { id: "leg-press", name: "Leg Press", muscle: "Legs" }, { id: "lunges", name: "Walking Lunges", muscle: "Legs" }] }
  ];
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const load = (k) => { try { const d = JSON.parse(localStorage.getItem(k) || "[]"); return Array.isArray(d) ? d : []; } catch { return []; } };
  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const app = $("app");
  const toast = window.bootstrap?.Toast ? new bootstrap.Toast($("restToast"), { delay: 3500 }) : null;
  const cat = typeof EXERCISES !== "undefined" && Array.isArray(EXERCISES) ? EXERCISES : [];
  const all = [...defaults, ...load("gymTracerSavedPrograms")];
  let prog = null, exs = [], elapsed = 0, paused = false, rest = 90, t1 = null, t2 = null;

  const notify = (t) => { if ($("rest-toast-body")) $("rest-toast-body").textContent = t; toast?.show(); };
  const setAlert = (t) => { if ($("msg")) $("msg").innerHTML = t ? `<div class="alert alert-danger py-2 mb-0 text-center">${esc(t)}</div>` : ""; };

  const syncBar = () => {
    const bar = $("progress-bar"), lbl = $("progress-label");
    if (!bar || !lbl) return;
    let total = 0, done = 0;
    exs.forEach((e) => e.sets.forEach((s) => { total++; if (s.done) done++; }));
    const pct = total ? Math.round((done / total) * 100) : 0;
    bar.style.width = `${pct}%`;
    bar.setAttribute("aria-valuenow", pct);
    lbl.textContent = `${done} / ${total} sets (${pct}%)`;
  };

  const renderExs = () => {
    const box = $("exercises-box");
    if (!box) return;
    box.innerHTML = exs.map((ex, ei) => {
      const rows = ex.sets.map((s, si) => `<div class="row g-2 align-items-center py-2 border-bottom border-secondary set-row ${s.done ? "gt-done" : ""}" data-ex="${ei}" data-set="${si}"><div class="col-2 col-sm-1 text-center fw-bold text-danger">${si + 1}</div><div class="col-4"><input type="number" min="0" step="0.5" placeholder="kg" class="form-control form-control-sm gt-surface text-light text-center num-input" data-field="weight" value="${esc(s.weight)}" /></div><div class="col-3 col-sm-4"><input type="number" min="0" step="1" placeholder="reps" class="form-control form-control-sm gt-surface text-light text-center num-input" data-field="reps" value="${esc(s.reps)}" /></div><div class="col-2 text-center"><input type="checkbox" class="form-check-input check m-0" style="width:1.25rem;height:1.25rem;cursor:pointer" ${s.done ? "checked" : ""} aria-label="Mark set ${si + 1} complete" /></div><div class="col-1 text-end"><button type="button" class="btn btn-outline-secondary btn-sm px-2 py-0" data-del-set="1" aria-label="Remove set">&times;</button></div></div>`).join("");
      return `<div class="card gt-card text-light shadow-sm"><div class="card-body p-4"><div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3"><h3 class="h5 fw-bold mb-0">${ex.id ? `<a class="link-light text-decoration-none" href="exercise.html?id=${encodeURIComponent(ex.id)}">${esc(ex.name)}</a>` : esc(ex.name)}</h3>${ex.muscle ? `<a class="badge gt-surface border text-light text-decoration-none" href="exercises.html?muscle=${encodeURIComponent(ex.muscle)}">${esc(ex.muscle)}</a>` : ""}</div><div class="row g-2 text-muted text-uppercase small text-center pb-2 border-bottom border-secondary"><div class="col-2 col-sm-1">Set</div><div class="col-4">Weight (kg)</div><div class="col-3 col-sm-4">Reps</div><div class="col-2">Done</div><div class="col-1"></div></div>${rows}<button type="button" class="btn btn-outline-danger btn-sm mt-3" data-add-set="${ei}">+ Add Set</button></div></div>`;
    }).join("");
    syncBar();
  };

  const startRest = (sec) => {
    clearInterval(t2);
    rest = sec;
    if ($("rest-val")) $("rest-val").textContent = fmt(rest);
    t2 = setInterval(() => {
      if (rest > 0) { rest--; if ($("rest-val")) $("rest-val").textContent = fmt(rest); }
      else { clearInterval(t2); notify("Rest finished — ready for your next set."); }
    }, 1000);
  };

  const start = (p) => {
    prog = p; elapsed = 0; paused = false; rest = 90;
    clearInterval(t1); clearInterval(t2);
    exs = (p.exercises || []).map((ex) => {
      const o = typeof ex === "string" ? { name: ex } : ex || {};
      const m = cat.find((i) => (o.id && i.id === o.id) || i.name.toLowerCase() === (o.name || "").toLowerCase());
      return {
        id: o.id || m?.id || "",
        name: m?.name || o.name || "Exercise",
        muscle: o.muscle || o.muscleGroup || m?.muscleGroup || "",
        sets: Array.from({ length: Math.max(1, Number(o.sets) || 3) }, () => ({ weight: "", reps: String(o.reps || "10"), done: false }))
      };
    });
    app.innerHTML = `<div class="card gt-card text-light shadow-sm"><div class="card-body p-4"><div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3"><div><h2 class="h4 fw-bold text-danger mb-1">${esc(p.name)}</h2><span class="badge bg-secondary">Level: ${esc(p.level || "Custom")}</span></div><div class="d-flex flex-wrap gap-3"><div class="p-3 rounded gt-surface border text-center" style="min-width:145px"><div class="text-muted small text-uppercase">Elapsed</div><div id="elapsed-val" class="fs-4 fw-bold my-1">00:00</div><button type="button" id="pause-btn" class="btn btn-outline-secondary btn-sm px-3">Pause</button></div><div class="p-3 rounded gt-surface border text-center" style="min-width:165px"><div class="text-muted small text-uppercase">Rest Timer</div><div id="rest-val" class="fs-4 fw-bold my-1">01:30</div><div class="btn-group btn-group-sm"><button type="button" class="btn btn-outline-secondary" data-rest="60">60s</button><button type="button" class="btn btn-outline-secondary" data-rest="90">90s</button><button type="button" class="btn btn-outline-secondary" data-rest="120">2m</button><button type="button" id="rest-reset" class="btn btn-outline-danger">Reset</button></div></div></div></div><div class="d-flex justify-content-between small text-muted mb-1"><span>Workout Progress</span><span id="progress-label">0 / 0 sets (0%)</span></div><div class="progress gt-surface" style="height:10px"><div id="progress-bar" class="progress-bar bg-danger" role="progressbar" style="width:0%" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div></div></div></div><div id="exercises-box" class="d-flex flex-column gap-4"></div><div class="d-flex flex-column align-items-center gap-3 mt-1"><div id="msg" class="w-100" style="max-width:520px"></div><div class="d-flex justify-content-center flex-wrap gap-3"><a class="btn btn-outline-danger px-4 py-2 fw-bold" href="my-programs.html">Cancel</a><button type="button" id="finish-btn" class="btn btn-danger px-5 py-2 fw-bold">Finish Workout</button></div></div>`;
    renderExs();
    t1 = setInterval(() => { if (!paused && $("elapsed-val")) $("elapsed-val").textContent = fmt(++elapsed); }, 1000);
  };

  app.addEventListener("input", (e) => {
    if (!e.target.classList.contains("num-input")) return;
    const r = e.target.closest(".set-row");
    exs[+r.dataset.ex].sets[+r.dataset.set][e.target.dataset.field] = e.target.value;
  });

  app.addEventListener("change", (e) => {
    if (!e.target.classList.contains("check")) return;
    const r = e.target.closest(".set-row"), done = e.target.checked;
    exs[+r.dataset.ex].sets[+r.dataset.set].done = done;
    r.classList.toggle("gt-done", done);
    syncBar();
    if (done) { setAlert(""); startRest(90); notify("Rest timer started: 01:30"); }
  });

  app.addEventListener("click", (e) => {
    const t = e.target, pick = t.closest("[data-pick-id]");
    if (pick) { const f = all.find((p) => String(p.id) === String(pick.dataset.pickId)); if (f) start(f); return; }
    if (t.id === "pause-btn") { paused = !paused; t.textContent = paused ? "Resume" : "Pause"; return; }
    if (t.dataset.rest) return startRest(+t.dataset.rest);
    if (t.id === "rest-reset") { clearInterval(t2); rest = 90; if ($("rest-val")) $("rest-val").textContent = fmt(rest); return; }
    if (t.dataset.addSet !== undefined) {
      const s = exs[+t.dataset.addSet].sets, prev = s[s.length - 1];
      s.push({ weight: prev?.weight || "", reps: prev?.reps || "10", done: false });
      return renderExs();
    }
    if (t.dataset.delSet) {
      const r = t.closest(".set-row"), s = exs[+r.dataset.ex].sets;
      if (s.length > 1) { s.splice(+r.dataset.set, 1); renderExs(); }
      return;
    }
    if (t.id === "finish-btn") {
      let totalSets = 0, totalVolume = 0;
      exs.forEach((ex) => ex.sets.forEach((s) => { if (s.done) { totalSets++; totalVolume += (parseFloat(s.weight) || 0) * (parseFloat(s.reps) || 0); } }));
      if (!totalSets) return setAlert("Complete at least 1 set before finishing your workout.");
      const h = load("gymTracerWorkoutHistory");
      h.unshift({ id: Date.now(), programId: prog.id, programName: prog.name, level: prog.level || "Custom", date: new Date().toISOString(), durationSeconds: elapsed, totalSets, totalVolume: Math.round(totalVolume), exercises: exs });
      localStorage.setItem("gymTracerWorkoutHistory", JSON.stringify(h));
      clearInterval(t1); clearInterval(t2);
      location.href = "History.html";
    }
  });

  const id = new URLSearchParams(location.search).get("id");
  const matched = all.find((p) => String(p.id) === String(id));
  if (matched) start(matched);
  else app.innerHTML = `<div class="card gt-card text-light"><div class="card-body p-4"><h2 class="h4 fw-bold text-danger mb-1">Choose a Program</h2><p class="text-muted small mb-4">Select a split below to begin your session.</p><div class="row g-3">${all.map((p) => `<div class="col-12 col-sm-6 col-md-4"><div class="p-3 rounded gt-surface border h-100 d-flex flex-column justify-content-between gap-3"><div><h3 class="h5 fw-bold text-danger mb-1">${esc(p.name)}</h3><p class="text-muted small mb-0">Level: ${esc(p.level || "Custom")} &bull; ${(p.exercises || []).length} exercises</p></div><button type="button" class="btn btn-danger w-100 fw-bold" data-pick-id="${esc(p.id)}">Start Workout</button></div></div>`).join("")}</div></div></div>`;
})();