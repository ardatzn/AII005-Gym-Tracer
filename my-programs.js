// دالة فورية لعزل المتغيرات حتى لا تتعارض مع أسماء المتغيرات في ملفات الفريق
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

  // تنظيف النصوص من رموز HTML الخاصة لحماية الصفحة من كسر التصميم
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // قراءة المصفوفة من localStorage بأمان (يرجع مصفوفة فارغة إذا حدث خطأ أو كانت البيانات تالفة)
  const loadArr = (k) => { try { const d = JSON.parse(localStorage.getItem(k) || "[]"); return Array.isArray(d) ? d : []; } catch { return []; } };

  const catalog = typeof EXERCISES !== "undefined" && Array.isArray(EXERCISES) ? EXERCISES : [];
  const programs = [...defaults, ...loadArr("gymTracerSavedPrograms")];

  document.getElementById("programs-grid").innerHTML = programs.map((p) => {
    const items = (p.exercises || []).map((ex) => {
      const rawName = typeof ex === "string" ? ex : (ex.name || "");
      // البحث عن التمرين داخل exercises.js (بالـ id أو بالاسم) لإكمال أي بيانات ناقصة
      const match = catalog.find((i) => (ex.id && i.id === ex.id) || i.name.toLowerCase() === rawName.toLowerCase());
      const id = (typeof ex === "object" && ex.id) || (match ? match.id : "");
      const name = (match ? match.name : rawName) || "Exercise";
      const muscle = (typeof ex === "object" && (ex.muscle || ex.muscleGroup)) || (match ? match.muscleGroup : "");
      const target = typeof ex === "object" && ex.sets && ex.reps ? ` - ${esc(ex.sets)} &times; ${esc(ex.reps)}` : "";

      // encodeURIComponent تضمن أن المسافات أو الرموز في الاسم لا تفسد الرابط
      const nameHtml = id ? `<a class="ex-link" href="exercise.html?id=${encodeURIComponent(id)}">${esc(name)}</a>` : esc(name);
      const muscleHtml = muscle ? ` (<a class="muscle-link" href="exercises.html?muscle=${encodeURIComponent(muscle)}">${esc(muscle)}</a>)` : "";
      return `<li>${nameHtml}${muscleHtml}${target}</li>`;
    }).join("");

    return `
      <div class="card">
        <h2>${esc(p.name)}</h2>
        <p class="level">Level: ${esc(p.level || "Custom")}</p>
        <ul>${items}</ul>
        <a class="btn" href="active-workout.html?id=${encodeURIComponent(p.id)}">Start Workout</a>
      </div>
    `;
  }).join("");
})();