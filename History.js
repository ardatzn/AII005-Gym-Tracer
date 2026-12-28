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

  const KEY = "gymTracerWorkoutHistory";
  // دوال مساعدة: تنظيف النص، قراءة السجل بأمان، وتنسيق المدة والتاريخ
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const loadArr = () => { try { const d = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(d) ? d : []; } catch { return []; } };
  const fmt = (s) => { const n = Math.max(0, Math.floor(Number(s) || 0)); return `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`; };
  const fmtDate = (iso) => { const d = new Date(iso); return isNaN(d) ? "Unknown date" : d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }); };

  const app = document.getElementById("app");
  const catalog = typeof EXERCISES !== "undefined" && Array.isArray(EXERCISES) ? EXERCISES : [];

  let history = loadArr();
  let selected = "All";
  let confirmId = null;
  let confirmClear = false;

  function save() {
    localStorage.setItem(KEY, JSON.stringify(history));
  }

  function render() {
    // reduce تجمع كل الجولات والحجم المرفوع من جميع الجلسات في رقم واحد
    const totalSets = history.reduce((sum, h) => sum + (Number(h.totalSets) || 0), 0);
    const totalVolume = Math.round(history.reduce((sum, h) => sum + (Number(h.totalVolume) || 0), 0));

    const statsHtml = `
      <div class="stats">
        <div class="card stat"><strong>${history.length}</strong><span>WORKOUTS</span></div>
        <div class="card stat"><strong>${totalSets}</strong><span>SETS DONE</span></div>
        <div class="card stat"><strong>${totalVolume.toLocaleString()} kg</strong><span>TOTAL VOLUME</span></div>
      </div>
    `;

    if (history.length === 0) {
      app.innerHTML = `${statsHtml}
        <div class="card" style="text-align: center; padding: 40px 24px;">
          <h2 style="color: #e50914; margin-bottom: 10px;">No Workouts Logged Yet</h2>
          <p class="muted" style="margin-bottom: 22px;">Finish a workout session and your sets, volume, and duration will appear here.</p>
          <a class="btn-red" href="my-programs.html">Go to My Programs</a>
        </div>
      `;
      return;
    }

    // new Set تزيل أسماء البرامج المكررة لوضعها في قائمة التصفية
    const names = ["All", ...new Set(history.map((h) => h.programName || "Workout"))];
    if (!names.includes(selected)) selected = "All";

    const options = names.map((n) => `<option value="${esc(n)}" ${n === selected ? "selected" : ""}>${n === "All" ? "All Programs" : esc(n)}</option>`).join("");
    const filtered = selected === "All" ? history : history.filter((h) => (h.programName || "Workout") === selected);

    const cardsHtml = filtered.map((item) => {
      const exHtml = (item.exercises || []).map((ex) => {
        // إظهار الجولات التي تم إنجازها فقط وتجاهل الجولات غير المكتملة
        const doneSets = (ex.sets || []).filter((s) => s.done !== false);
        if (doneSets.length === 0) return "";
        const match = catalog.find((i) => (ex.id && i.id === ex.id) || (ex.name && i.name.toLowerCase() === ex.name.toLowerCase()));
        const id = ex.id || (match ? match.id : "");
        const name = ex.name || (match ? match.name : "Exercise");
        const muscle = ex.muscle || ex.muscleGroup || (match ? match.muscleGroup : "");

        const namePart = id ? `<a class="ex-link" href="exercise.html?id=${encodeURIComponent(id)}">${esc(name)}</a>` : `<strong>${esc(name)}</strong>`;
        const musclePart = muscle ? `<a class="muscle-link" href="exercises.html?muscle=${encodeURIComponent(muscle)}">${esc(muscle)}</a>` : "";
        const chips = doneSets.map((s, si) => `<span class="tag">Set ${si + 1}: ${s.weight ? `${esc(s.weight)} kg` : "BW"} &times; ${esc(s.reps || "—")} reps</span>`).join("");

        return `<li><div class="ex-row">${namePart}${musclePart}</div><div class="tags" style="margin-bottom: 0;">${chips}</div></li>`;
      }).join("");

      const isConfirm = String(confirmId) === String(item.id);
      const repeatBtn = item.programId !== undefined && item.programId !== ""
        ? `<a class="btn-red" href="active-workout.html?id=${encodeURIComponent(item.programId)}">Repeat Workout</a>`
        : "";

      return `
        <div class="card">
          <div class="top">
            <div>
              <h2>${esc(item.programName || "Workout")}</h2>
              <span class="muted">${esc(fmtDate(item.date || item.completedAt))}</span>
            </div>
            <span class="tag">Level: ${esc(item.level || "Custom")}</span>
          </div>
          <div class="tags">
            <span class="tag">Duration: ${fmt(item.durationSeconds)}</span>
            <span class="tag">Sets: ${Number(item.totalSets) || 0}</span>
            <span class="tag">Volume: ${Math.round(Number(item.totalVolume) || 0).toLocaleString()} kg</span>
          </div>
          <ul class="ex-list">${exHtml}</ul>
          <div class="card-btns">
            <button type="button" class="btn-out ${isConfirm ? "confirm" : ""}" data-del-id="${esc(item.id)}">${isConfirm ? "Confirm Delete?" : "Delete"}</button>
            ${repeatBtn}
          </div>
        </div>
      `;
    }).join("");

    app.innerHTML = `${statsHtml}
      <div class="bar">
        <select id="filter-select" aria-label="Filter by program">${options}</select>
        <button type="button" id="clear-btn" class="btn-out ${confirmClear ? "confirm" : ""}">${confirmClear ? "Confirm Clear All?" : "Clear History"}</button>
      </div>
      ${cardsHtml}
    `;
  }

  app.addEventListener("change", (e) => {
    if (e.target.id === "filter-select") {
      selected = e.target.value;
      render();
    }
  });

  // الحذف على ضغطتين: الأولى تطلب التأكيد لمدة 3 ثوانٍ، والثانية تنفّذ الحذف فعلياً
  app.addEventListener("click", (e) => {
    if (e.target.id === "clear-btn") {
      if (!confirmClear) {
        confirmClear = true;
        render();
        setTimeout(() => { if (confirmClear) { confirmClear = false; render(); } }, 3000);
        return;
      }
      confirmClear = false;
      history = [];
      selected = "All";
      save();
      render();
      return;
    }

    const delBtn = e.target.closest("[data-del-id]");
    if (delBtn) {
      const targetId = delBtn.dataset.delId;
      if (String(confirmId) !== String(targetId)) {
        confirmId = targetId;
        render();
        setTimeout(() => { if (String(confirmId) === String(targetId)) { confirmId = null; render(); } }, 3000);
        return;
      }
      history = history.filter((h) => String(h.id) !== String(targetId));
      confirmId = null;
      save();
      render();
    }
  });

  render();
})();