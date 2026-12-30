(() => {
  const defaults = [
    { id: 1, name: "Push", level: "Beginner", exercises: [{ id: "bench-press", name: "Bench Press", muscle: "Chest" }, { id: "overhead-press", name: "Overhead Press", muscle: "Shoulders" }, { id: "dips", name: "Dips", muscle: "Triceps" }] },
    { id: 2, name: "Pull", level: "Beginner", exercises: [{ id: "pull-up", name: "Pull-Up", muscle: "Back" }, { id: "barbell-row", name: "Barbell Row", muscle: "Back" }, { id: "barbell-curl", name: "Barbell Curl", muscle: "Biceps" }] },
    { id: 3, name: "Legs", level: "Beginner", exercises: [{ id: "squat", name: "Back Squat", muscle: "Legs" }, { id: "leg-press", name: "Leg Press", muscle: "Legs" }, { id: "lunges", name: "Walking Lunges", muscle: "Legs" }] }
  ];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const load = (k) => { try { const d = JSON.parse(localStorage.getItem(k) || "[]"); return Array.isArray(d) ? d : []; } catch { return []; } };
  const cat = typeof EXERCISES !== "undefined" && Array.isArray(EXERCISES) ? EXERCISES : [];
  const programs = [...defaults, ...load("gymTracerSavedPrograms")];
  const grid = document.getElementById("programs-grid");
  const bar = document.getElementById("level-filters");
  let level = "All";
  [...new Set(programs.map(p => p.level || "Custom"))].forEach(value => {
    if ([...bar.querySelectorAll("[data-level]")].some(b=>b.dataset.level===value)) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-outline-danger btn-sm rounded-pill px-3";
    button.dataset.level = value;
    button.textContent = value;
    bar.appendChild(button);
  });


  const render = () => {
    const list = level === "All" ? programs : programs.filter((p) => (p.level || "Custom").toLowerCase() === level.toLowerCase());
    grid.innerHTML = list.length ? list.map((p) => {
      const items = (p.exercises || []).map((ex) => {
        const o = typeof ex === "string" ? { name: ex } : ex || {};
        const m = cat.find((i) => (o.id && i.id === o.id) || i.name.toLowerCase() === (o.name || "").toLowerCase());
        const id = o.id || m?.id || "", name = m?.name || o.name || "Exercise", muscle = o.muscle || o.muscleGroup || m?.muscleGroup || "";
        const target = o.sets && o.reps ? ` <span class="badge gt-surface border text-light ms-1">${esc(o.sets)} &times; ${esc(o.reps)}</span>` : "";
        return `<li class="list-group-item bg-transparent text-light border-secondary px-0 py-2">${id ? `<a class="link-light text-decoration-none fw-bold" href="exercise.html?id=${encodeURIComponent(id)}">${esc(name)}</a>` : `<span class="fw-bold">${esc(name)}</span>`}${muscle ? ` <a class="text-muted small text-decoration-none" href="exercises.html?muscle=${encodeURIComponent(muscle)}">(${esc(muscle)})</a>` : ""}${target}</li>`;
      }).join("");
      return `<div class="col-12 col-md-6 col-lg-4"><div class="card gt-card text-light h-100 shadow-sm"><div class="card-body d-flex flex-column p-4"><div class="d-flex justify-content-between align-items-start gap-2 mb-3"><h2 class="h4 fw-bold text-danger mb-0">${esc(p.name)}</h2><span class="badge bg-danger">${esc(p.level || "Custom")}</span></div><ul class="list-group list-group-flush flex-grow-1 mb-4">${items}</ul><a class="btn btn-danger fw-bold w-100" href="active-workout.html?id=${encodeURIComponent(p.id)}">Start Workout</a></div></div></div>`;
    }).join("") : `<div class="col-12"><div class="alert alert-dark border-danger text-center mb-0">No programs found for "${esc(level)}".</div></div>`;
  };

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-level]");
    if (!btn) return;
    level = btn.dataset.level;
    bar.querySelectorAll("[data-level]").forEach((b) => { b.classList.toggle("btn-danger", b === btn); b.classList.toggle("btn-outline-danger", b !== btn); });
    render();
  });

  render();
})();