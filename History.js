(() => {
  const KEY = "gymTracerWorkoutHistory";
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const load = () => { try { const d = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(d) ? d : []; } catch { return []; } };
  const fmt = (s) => { const n = Math.max(0, Math.floor(+s || 0)); return `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`; };
  const fmtDate = (iso) => { const d = new Date(iso); return isNaN(d) ? "Unknown date" : d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }); };

  const app = $("app");
  const modal = window.bootstrap?.Modal ? new bootstrap.Modal($("confirmModal")) : null;
  const cat = typeof EXERCISES !== "undefined" && Array.isArray(EXERCISES) ? EXERCISES : [];
  let history = load(), selected = "All", pending = null;

  const run = () => {
    if (!pending) return;
    if (pending.type === "clear") { history = []; selected = "All"; }
    else history = history.filter((h) => String(h.id) !== String(pending.id));
    pending = null;
    localStorage.setItem(KEY, JSON.stringify(history));
    render();
  };

  const ask = (msg, act) => {
    pending = act;
    if ($("confirm-modal-body")) $("confirm-modal-body").textContent = msg;
    modal ? modal.show() : (confirm(msg) && run());
  };

  const render = () => {
    const sets = history.reduce((a, h) => a + (+h.totalSets || 0), 0);
    const vol = Math.round(history.reduce((a, h) => a + (+h.totalVolume || 0), 0));
    const stats = `<div class="row g-3">${[[history.length, "Workouts"], [sets, "Sets Done"], [`${vol.toLocaleString()} kg`, "Total Volume"]].map(([v, l]) => `<div class="col-12 col-sm-4"><div class="card gt-card text-light text-center p-3 h-100"><span class="fs-3 fw-bold text-danger">${v}</span><span class="text-muted small text-uppercase">${l}</span></div></div>`).join("")}</div>`;

    if (!history.length) {
      app.innerHTML = `${stats}<div class="card gt-card text-light text-center p-5"><h2 class="h4 fw-bold text-danger mb-2">No Workouts Logged Yet</h2><p class="text-muted mb-4">Finish a workout session and your sets, volume, and duration will appear here.</p><div><a class="btn btn-danger px-4 py-2 fw-bold" href="my-programs.html">Go to My Programs</a></div></div>`;
      return;
    }

    const names = ["All", ...new Set(history.map((h) => h.programName || "Workout"))];
    if (!names.includes(selected)) selected = "All";
    const opts = names.map((n) => `<option value="${esc(n)}" ${n === selected ? "selected" : ""}>${n === "All" ? "All Programs" : esc(n)}</option>`).join("");
    const cards = (selected === "All" ? history : history.filter((h) => (h.programName || "Workout") === selected)).map((item, idx) => {
      const cid = `sessionCollapse-${idx}`;
      const exs = (item.exercises || []).map((ex) => {
        const done = (ex.sets || []).filter((s) => s.done !== false);
        if (!done.length) return "";
        const m = cat.find((i) => (ex.id && i.id === ex.id) || (ex.name && i.name.toLowerCase() === ex.name.toLowerCase()));
        const id = ex.id || m?.id || "", name = ex.name || m?.name || "Exercise", muscle = ex.muscle || ex.muscleGroup || m?.muscleGroup || "";
        const chips = done.map((s, si) => `<span class="badge gt-surface border text-light py-2 px-2">Set ${si + 1}: ${s.weight ? `${esc(s.weight)} kg` : "BW"} &times; ${esc(s.reps || "—")} reps</span>`).join("");
        return `<li class="list-group-item bg-transparent text-light border-secondary px-0 py-3"><div class="d-flex justify-content-between align-items-baseline flex-wrap gap-2 mb-2">${id ? `<a class="link-light fw-bold text-decoration-none" href="exercise.html?id=${encodeURIComponent(id)}">${esc(name)}</a>` : `<strong>${esc(name)}</strong>`}${muscle ? `<a class="text-muted small text-decoration-none" href="exercises.html?muscle=${encodeURIComponent(muscle)}">${esc(muscle)}</a>` : ""}</div><div class="d-flex flex-wrap gap-2">${chips}</div></li>`;
      }).join("");
      const repeat = item.programId != null && item.programId !== "" ? `<a class="btn btn-danger fw-bold" href="active-workout.html?id=${encodeURIComponent(item.programId)}">Repeat Workout</a>` : "";
      return `<div class="card gt-card text-light shadow-sm"><div class="card-body p-4"><div class="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3"><div><h2 class="h4 fw-bold text-danger mb-1">${esc(item.programName || "Workout")}</h2><span class="text-muted small">${esc(fmtDate(item.date || item.completedAt))}</span></div><span class="badge gt-surface border text-light py-2 px-3">Level: ${esc(item.level || "Custom")}</span></div><div class="d-flex flex-wrap gap-2 mb-3"><span class="badge gt-surface border text-light py-2 px-3">Duration: ${fmt(item.durationSeconds)}</span><span class="badge gt-surface border text-light py-2 px-3">Sets: ${+item.totalSets || 0}</span><span class="badge gt-surface border text-light py-2 px-3">Volume: ${Math.round(+item.totalVolume || 0).toLocaleString()} kg</span></div><button class="btn btn-outline-secondary btn-sm mb-3" type="button" data-bs-toggle="collapse" data-bs-target="#${cid}" aria-expanded="true" aria-controls="${cid}">Toggle Exercises</button><div class="collapse show" id="${cid}"><ul class="list-group list-group-flush mb-3">${exs}</ul></div><div class="d-flex justify-content-end flex-wrap gap-2 pt-3 border-top border-secondary"><button type="button" class="btn btn-outline-danger" data-del-id="${esc(item.id)}">Delete</button>${repeat}</div></div></div>`;
    }).join("");

    app.innerHTML = `${stats}<div class="d-flex flex-wrap justify-content-between align-items-center gap-2"><select id="filter-select" class="form-select w-auto gt-surface gt-select text-light" aria-label="Filter by program">${opts}</select><button type="button" id="clear-btn" class="btn btn-outline-danger">Clear History</button></div>${cards}`;
  };

  $("confirm-modal-btn")?.addEventListener("click", () => { modal?.hide(); run(); });
  app.addEventListener("change", (e) => { if (e.target.id === "filter-select") { selected = e.target.value; render(); } });
  app.addEventListener("click", (e) => {
    if (e.target.id === "clear-btn") return ask("Delete all logged workouts from history?", { type: "clear" });
    const del = e.target.closest("[data-del-id]");
    if (del) ask("Delete this workout session from history?", { type: "delete", id: del.dataset.delId });
  });

  render();
})();