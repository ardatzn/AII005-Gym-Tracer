// Matches my-programs.js defaultPrograms & storage conventions
const defaultPrograms = [
  {
    id: 1,
    name: "Push",
    level: "Beginner",
    exercises: [
      { id: "bench-press", name: "Bench Press", muscle: "Chest" },
      { id: "overhead-press", name: "Overhead Press", muscle: "Shoulders" },
      { id: "dips", name: "Dips", muscle: "Triceps" }
    ]
  },
  {
    id: 2,
    name: "Pull",
    level: "Beginner",
    exercises: [
      { id: "pull-up", name: "Pull-Up", muscle: "Back" },
      { id: "barbell-row", name: "Barbell Row", muscle: "Back" },
      { id: "barbell-curl", name: "Barbell Curl", muscle: "Biceps" }
    ]
  },
  {
    id: 3,
    name: "Legs",
    level: "Beginner",
    exercises: [
      { id: "squat", name: "Back Squat", muscle: "Legs" },
      { id: "leg-press", name: "Leg Press", muscle: "Legs" },
      { id: "lunges", name: "Walking Lunges", muscle: "Legs" }
    ]
  }
];

const STORAGE_KEYS = {
  SAVED_PROGRAMS: "gymTracerSavedPrograms",
  ACTIVE_SESSION: "gymTracerActiveWorkout",
  HISTORY: "gymTracerWorkoutHistory"
};

const RING_CIRCUMFERENCE = 2 * Math.PI * 78; // 490.09

// DOM Elements
const navLiveBadge = document.getElementById("nav-live-badge");
const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");

const launcherView = document.getElementById("launcher-view");
const launcherGrid = document.getElementById("launcher-grid");
const startEmptyBtn = document.getElementById("start-empty-btn");

const sessionView = document.getElementById("session-view");
const sessionProgramName = document.getElementById("session-program-name");
const sessionLevelBadge = document.getElementById("session-level-badge");
const elapsedClockEl = document.getElementById("elapsed-clock");
const timerToggleBtn = document.getElementById("timer-toggle-btn");
const discardBtn = document.getElementById("discard-btn");
const finishBtn = document.getElementById("finish-btn");

const kpiSets = document.getElementById("kpi-sets");
const kpiVolume = document.getElementById("kpi-volume");
const kpiExercises = document.getElementById("kpi-exercises");
const exercisesContainer = document.getElementById("exercises-container");
const openAddExerciseBtn = document.getElementById("open-add-exercise-btn");

// Rest Timer Elements
const restRingProgress = document.getElementById("rest-ring-progress");
const restDisplay = document.getElementById("rest-display");
const restStatusText = document.getElementById("rest-status-text");
const restPresets = document.getElementById("rest-presets");
const restMinusBtn = document.getElementById("rest-minus-btn");
const restPlayBtn = document.getElementById("rest-play-btn");
const restPlusBtn = document.getElementById("rest-plus-btn");
const restResetBtn = document.getElementById("rest-reset-btn");
const autoRestToggle = document.getElementById("auto-rest-toggle");
const soundToggle = document.getElementById("sound-toggle");

// Modals & Toast
const addExerciseModal = document.getElementById("add-exercise-modal");
const addExerciseForm = document.getElementById("add-exercise-form");
const newExNameInput = document.getElementById("new-ex-name");
const newExMuscleSelect = document.getElementById("new-ex-muscle");
const exercisesDatalist = document.getElementById("exercises-datalist");
const closeAddModalBtn = document.getElementById("close-add-modal");
const cancelAddModalBtn = document.getElementById("cancel-add-modal");

const discardModal = document.getElementById("discard-modal");
const cancelDiscardBtn = document.getElementById("cancel-discard-btn");
const confirmDiscardBtn = document.getElementById("confirm-discard-btn");

const summaryModal = document.getElementById("summary-modal");
const summaryProgramName = document.getElementById("summary-program-name");
const summaryDuration = document.getElementById("summary-duration");
const summaryVolume = document.getElementById("summary-volume");
const summarySets = document.getElementById("summary-sets");
const summaryExercises = document.getElementById("summary-exercises");
const summaryNotes = document.getElementById("summary-notes");
const summaryProgramsLink = document.getElementById("summary-programs-link");
const summaryHistoryLink = document.getElementById("summary-history-link");
const toastEl = document.getElementById("toast");

// State
let activeSession = null;
let lastSavedHistoryId = null;
let elapsedInterval = null;
let toastTimeout = null;

const restState = {
  defaultSeconds: 90,
  totalSeconds: 90,
  remainingMs: 90 * 1000,
  endTime: null,
  running: false,
  intervalId: null
};

/* ==========================================
   HELPERS & SHARED DATA LOOKUP (matches my-programs.js)
   ========================================== */
function safeParse(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function escapeHtml(value) {
  if (value === null || value === undefined) return "";
  return String(value).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[m]));
}

function getAllPrograms() {
  const savedPrograms = safeParse(STORAGE_KEYS.SAVED_PROGRAMS, []);
  return [...defaultPrograms, ...(Array.isArray(savedPrograms) ? savedPrograms : [])];
}

// Identical lookup pattern to my-programs.js
function findExerciseData(ex) {
  const list = typeof EXERCISES !== "undefined" ? EXERCISES : [];
  if (typeof ex === "string") {
    return list.find(
      (item) =>
        item.name.toLowerCase() === ex.toLowerCase() ||
        item.id === ex.toLowerCase()
    );
  }
  return list.find(
    (item) =>
      (ex.id && item.id === ex.id) ||
      (ex.name && item.name.toLowerCase() === ex.name.toLowerCase())
  );
}

function populateExercisesDatalist() {
  if (!exercisesDatalist || typeof EXERCISES === "undefined" || !Array.isArray(EXERCISES)) {
    return;
  }
  exercisesDatalist.innerHTML = EXERCISES.map(
    (item) => `<option value="${escapeHtml(item.name)}"></option>`
  ).join("");
}

function getPreviousSetsMap() {
  const history = safeParse(STORAGE_KEYS.HISTORY, []);
  const map = {};
  if (!Array.isArray(history)) return map;

  const ordered = [...history].sort((a, b) => (b.completedAt || 0) - (a.completedAt || 0));
  for (const record of ordered) {
    for (const ex of record.exercises || []) {
      const key = (ex.name || "").trim().toLowerCase();
      if (!key || map[key]) continue;
      const doneSets = (ex.sets || []).filter((s) => s.done);
      if (doneSets.length > 0) {
        map[key] = doneSets;
      }
    }
  }
  return map;
}

function formatDuration(totalSeconds) {
  const sec = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
}

function formatMinSec(totalSeconds) {
  const sec = Math.max(0, Math.ceil(totalSeconds));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

function playRestChime() {
  if (!soundToggle.checked) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    [880, 1174.66].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + i * 0.16 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.16);
      osc.stop(ctx.currentTime + i * 0.16 + 0.26);
    });
  } catch {
    // Audio playback blocked by browser
  }
}

/* ==========================================
   SESSION LIFECYCLE
   ========================================== */
function persistSession() {
  if (activeSession) {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_SESSION, JSON.stringify(activeSession));
  } else {
    localStorage.removeItem(STORAGE_KEYS.ACTIVE_SESSION);
  }
}

function buildSessionFromProgram(program) {
  const prevMap = getPreviousSetsMap();
  const exercises = (program.exercises || []).map((ex) => {
    const matched = findExerciseData(ex);
    const name = typeof ex === "string" ? (matched ? matched.name : ex) : ex.name;
    const id = (typeof ex === "object" && ex.id) || (matched ? matched.id : "");
    const muscle =
      (typeof ex === "object" && (ex.muscle || ex.muscleGroup)) ||
      (matched ? matched.muscleGroup : "");

    const rawSets = typeof ex === "object" ? ex.sets : null;
    const targetSets = Array.isArray(rawSets)
      ? rawSets.length
      : Math.max(1, Number(rawSets) || 3);
    const targetReps =
      typeof ex === "object" && ex.reps ? String(ex.reps) : "10";
    const prevSets = prevMap[(name || "").trim().toLowerCase()] || [];

    const sets = Array.from({ length: targetSets }, (_, idx) => {
      const prev = prevSets[idx];
      return {
        weight: prev && prev.weight !== "" ? String(prev.weight) : "",
        reps: prev && prev.reps !== "" ? String(prev.reps) : targetReps,
        prevText: prev ? `${prev.weight || 0}kg × ${prev.reps || 0}` : "—",
        done: false
      };
    });

    return {
      uid: `ex-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      id,
      name: name || "Exercise",
      muscle: muscle || "",
      sets
    };
  });

  return {
    programId: program.id ?? "empty",
    programName: program.name || "Freestyle Workout",
    level: program.level || "Custom",
    startedAt: Date.now(),
    elapsedBeforePause: 0,
    paused: false,
    exercises
  };
}

function getCurrentElapsedSeconds() {
  if (!activeSession) return 0;
  if (activeSession.paused) return activeSession.elapsedBeforePause;
  return activeSession.elapsedBeforePause + (Date.now() - activeSession.startedAt) / 1000;
}

function startElapsedClock() {
  clearInterval(elapsedInterval);
  const tick = () => {
    elapsedClockEl.textContent = formatDuration(getCurrentElapsedSeconds());
  };
  tick();
  elapsedInterval = setInterval(tick, 500);
}

function startProgramSession(program) {
  activeSession = buildSessionFromProgram(program);
  persistSession();
  renderWorkspace();
  showToast(`Started: ${activeSession.programName}`);
}

/* ==========================================
   RENDERING
   ========================================== */
function renderLauncher() {
  launcherView.hidden = false;
  sessionView.hidden = true;
  navLiveBadge.hidden = true;
  clearInterval(elapsedInterval);

  const allPrograms = getAllPrograms();
  launcherGrid.innerHTML = allPrograms
    .map((p) => {
      const exNames = (p.exercises || [])
        .slice(0, 3)
        .map((ex) => {
          const matched = findExerciseData(ex);
          return typeof ex === "string" ? (matched ? matched.name : ex) : ex.name;
        })
        .join(" • ");

      return `
        <article class="launcher-card">
          <div>
            <span class="level-badge">${escapeHtml(p.level || "Custom")}</span>
            <h3>${escapeHtml(p.name)}</h3>
            <p>${escapeHtml(exNames || "Custom routine")}</p>
          </div>
          <button type="button" class="btn btn-primary" data-launch-id="${escapeHtml(p.id)}">
            Start Workout
          </button>
        </article>
      `;
    })
    .join("");
}

function updateKPIs() {
  if (!activeSession) return;
  let totalSets = 0;
  let doneSets = 0;
  let totalVolume = 0;

  activeSession.exercises.forEach((ex) => {
    ex.sets.forEach((s) => {
      totalSets++;
      if (s.done) {
        doneSets++;
        const w = parseFloat(s.weight) || 0;
        const r = parseFloat(s.reps) || 0;
        totalVolume += w * r;
      }
    });
  });

  kpiSets.textContent = `${doneSets} / ${totalSets}`;
  kpiVolume.textContent = `${Math.round(totalVolume).toLocaleString()} kg`;
  kpiExercises.textContent = String(activeSession.exercises.length);
}

function renderExercises() {
  if (!activeSession) return;

  if (activeSession.exercises.length === 0) {
    exercisesContainer.innerHTML = `
      <div class="exercise-card" style="padding: 36px; text-align: center;">
        <h3 style="margin-bottom: 8px;">No Exercises Yet</h3>
        <p style="color: var(--text-muted); font-size: 14px;">Click "+ Add Exercise to Session" below to build your workout on the fly.</p>
      </div>
    `;
    updateKPIs();
    return;
  }

  exercisesContainer.innerHTML = activeSession.exercises
    .map((ex, exIdx) => {
      const allDone = ex.sets.length > 0 && ex.sets.every((s) => s.done);
      const safeName = escapeHtml(ex.name);
      const nameHtml = ex.id
        ? `<a class="exercise-link" href="exercise.html?id=${encodeURIComponent(ex.id)}">${safeName}</a>`
        : safeName;

      const muscleHtml = ex.muscle
        ? `<a class="muscle-link" href="exercises.html?muscle=${encodeURIComponent(ex.muscle)}">${escapeHtml(ex.muscle)}</a>`
        : "";

      const setsHtml = ex.sets
        .map(
          (set, setIdx) => `
          <div class="set-row ${set.done ? "done" : ""}" data-ex="${exIdx}" data-set="${setIdx}">
            <span class="set-num">${setIdx + 1}</span>
            <span class="set-prev">${escapeHtml(set.prevText || "—")}</span>
            <input
              type="number"
              class="set-input"
              data-field="weight"
              inputmode="decimal"
              min="0"
              step="0.5"
              placeholder="0"
              aria-label="Weight in kg for set ${setIdx + 1}"
              value="${escapeHtml(set.weight)}"
            />
            <input
              type="number"
              class="set-input"
              data-field="reps"
              inputmode="numeric"
              min="0"
              step="1"
              placeholder="0"
              aria-label="Reps for set ${setIdx + 1}"
              value="${escapeHtml(set.reps)}"
            />
            <button
              type="button"
              class="check-btn"
              data-action="toggle-set"
              aria-label="Mark set ${setIdx + 1} complete"
              aria-pressed="${set.done}"
            >✓</button>
            <button
              type="button"
              class="icon-btn"
              data-action="remove-set"
              aria-label="Remove set ${setIdx + 1}"
            >&times;</button>
          </div>
        `
        )
        .join("");

      return `
        <article class="exercise-card ${allDone ? "all-done" : ""}" data-ex-index="${exIdx}">
          <div class="exercise-head">
            <div class="exercise-title-group">
              <span class="exercise-index">${exIdx + 1}</span>
              <h3>${nameHtml}</h3>
              ${muscleHtml}
            </div>
            <button
              type="button"
              class="icon-btn"
              data-action="remove-exercise"
              data-ex="${exIdx}"
              title="Remove exercise"
              aria-label="Remove ${safeName}"
            >&times;</button>
          </div>

          <div class="sets-table">
            <div class="sets-header">
              <span style="text-align:center;">Set</span>
              <span>Prev</span>
              <span style="text-align:center;">Weight (kg)</span>
              <span style="text-align:center;">Reps</span>
              <span style="text-align:center;">Done</span>
              <span></span>
            </div>
            ${setsHtml}
          </div>

          <div class="exercise-foot">
            <button type="button" class="btn-add-set" data-action="add-set" data-ex="${exIdx}">
              + Add Set
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  updateKPIs();
}

function renderWorkspace() {
  launcherView.hidden = true;
  sessionView.hidden = false;
  navLiveBadge.hidden = false;

  sessionProgramName.textContent = activeSession.programName;
  sessionLevelBadge.textContent = activeSession.level || "Custom";
  timerToggleBtn.textContent = activeSession.paused ? "Resume" : "Pause";

  renderExercises();
  startElapsedClock();
  updateRestUI();
}

/* ==========================================
   REST TIMER ENGINE
   ========================================== */
function updateRestUI() {
  const remainingSec = restState.remainingMs / 1000;
  restDisplay.textContent = formatMinSec(remainingSec);

  const ratio = restState.totalSeconds > 0
    ? Math.max(0, Math.min(1, remainingSec / restState.totalSeconds))
    : 0;
  restRingProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio));

  restPlayBtn.textContent = restState.running ? "Pause" : "Start";
  restStatusText.textContent = restState.running ? "Resting" : remainingSec === 0 ? "Complete" : "Ready";
  restStatusText.classList.toggle("running", restState.running);
}

function stopRestInterval() {
  clearInterval(restState.intervalId);
  restState.intervalId = null;
  restState.running = false;
}

function startRestTimer(seconds = null) {
  stopRestInterval();
  if (seconds !== null) {
    restState.totalSeconds = seconds;
    restState.remainingMs = seconds * 1000;
  } else if (restState.remainingMs <= 0) {
    restState.totalSeconds = restState.defaultSeconds;
    restState.remainingMs = restState.defaultSeconds * 1000;
  }

  restState.running = true;
  restState.endTime = Date.now() + restState.remainingMs;
  updateRestUI();

  restState.intervalId = setInterval(() => {
    const diff = restState.endTime - Date.now();
    if (diff <= 0) {
      restState.remainingMs = 0;
      stopRestInterval();
      updateRestUI();
      playRestChime();
      showToast("Rest complete — hit your next set!");
    } else {
      restState.remainingMs = diff;
      updateRestUI();
    }
  }, 150);
}

function pauseRestTimer() {
  if (!restState.running) return;
  restState.remainingMs = Math.max(0, restState.endTime - Date.now());
  stopRestInterval();
  updateRestUI();
}

function adjustRestTimer(deltaSeconds) {
  const nextMs = Math.max(5000, restState.remainingMs + deltaSeconds * 1000);
  restState.remainingMs = nextMs;
  if (nextMs / 1000 > restState.totalSeconds) {
    restState.totalSeconds = Math.ceil(nextMs / 1000);
  }
  if (restState.running) {
    restState.endTime = Date.now() + restState.remainingMs;
  }
  updateRestUI();
}

function resetRestTimer() {
  stopRestInterval();
  restState.totalSeconds = restState.defaultSeconds;
  restState.remainingMs = restState.defaultSeconds * 1000;
  updateRestUI();
}

/* ==========================================
   MODAL HELPERS & NOTES SAVER
   ========================================== */
function openModal(el) {
  el.classList.add("open");
  el.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(el) {
  el.classList.remove("open");
  el.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function saveSessionNotes() {
  if (!lastSavedHistoryId) return;
  const notes = summaryNotes.value.trim();
  const historyList = safeParse(STORAGE_KEYS.HISTORY, []);
  const target = historyList.find((item) => item.id === lastSavedHistoryId);
  if (target) {
    target.notes = notes;
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(historyList));
  }
}

/* ==========================================
   EVENT LISTENERS
   ========================================== */
launcherGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-launch-id]");
  if (!btn) return;
  const program = getAllPrograms().find((p) => String(p.id) === String(btn.dataset.launchId));
  if (program) startProgramSession(program);
});

startEmptyBtn.addEventListener("click", () => {
  startProgramSession({ id: "empty", name: "Freestyle Workout", level: "Custom", exercises: [] });
});

timerToggleBtn.addEventListener("click", () => {
  if (!activeSession) return;
  if (activeSession.paused) {
    activeSession.startedAt = Date.now();
    activeSession.paused = false;
    timerToggleBtn.textContent = "Pause";
    showToast("Session resumed");
  } else {
    activeSession.elapsedBeforePause = getCurrentElapsedSeconds();
    activeSession.paused = true;
    timerToggleBtn.textContent = "Resume";
    showToast("Session paused");
  }
  persistSession();
});

exercisesContainer.addEventListener("input", (e) => {
  const input = e.target.closest(".set-input");
  if (!input || !activeSession) return;
  const row = input.closest(".set-row");
  const exIdx = Number(row.dataset.ex);
  const setIdx = Number(row.dataset.set);
  const field = input.dataset.field;

  activeSession.exercises[exIdx].sets[setIdx][field] = input.value;
  persistSession();
  updateKPIs();
});

exercisesContainer.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn || !activeSession) return;
  const action = btn.dataset.action;

  if (action === "toggle-set") {
    const row = btn.closest(".set-row");
    const exIdx = Number(row.dataset.ex);
    const setIdx = Number(row.dataset.set);
    const set = activeSession.exercises[exIdx].sets[setIdx];

    set.done = !set.done;
    persistSession();
    renderExercises();

    if (set.done && autoRestToggle.checked) {
      startRestTimer(restState.defaultSeconds);
    }
    return;
  }

  if (action === "add-set") {
    const exIdx = Number(btn.dataset.ex);
    const sets = activeSession.exercises[exIdx].sets;
    const lastSet = sets[sets.length - 1];
    sets.push({
      weight: lastSet ? lastSet.weight : "",
      reps: lastSet ? lastSet.reps : "10",
      prevText: "—",
      done: false
    });
    persistSession();
    renderExercises();
    return;
  }

  if (action === "remove-set") {
    const row = btn.closest(".set-row");
    const exIdx = Number(row.dataset.ex);
    const setIdx = Number(row.dataset.set);
    if (activeSession.exercises[exIdx].sets.length > 1) {
      activeSession.exercises[exIdx].sets.splice(setIdx, 1);
      persistSession();
      renderExercises();
    } else {
      showToast("Each exercise needs at least 1 set");
    }
    return;
  }

  if (action === "remove-exercise") {
    const exIdx = Number(btn.dataset.ex);
    const removed = activeSession.exercises.splice(exIdx, 1)[0];
    persistSession();
    renderExercises();
    showToast(`Removed ${removed.name}`);
  }
});

// Rest timer controls
restPresets.addEventListener("click", (e) => {
  const btn = e.target.closest(".preset-btn");
  if (!btn) return;
  const secs = Number(btn.dataset.seconds);
  restState.defaultSeconds = secs;
  restPresets.querySelectorAll(".preset-btn").forEach((b) => b.classList.toggle("active", b === btn));
  startRestTimer(secs);
});

restPlayBtn.addEventListener("click", () => {
  if (restState.running) pauseRestTimer();
  else startRestTimer();
});

restMinusBtn.addEventListener("click", () => adjustRestTimer(-15));
restPlusBtn.addEventListener("click", () => adjustRestTimer(15));
restResetBtn.addEventListener("click", resetRestTimer);

// Auto-fill muscle group when typing an exercise from exercises.js
newExNameInput.addEventListener("input", () => {
  const matched = findExerciseData(newExNameInput.value.trim());
  if (matched && matched.muscleGroup) {
    const option = [...newExMuscleSelect.options].find(
      (opt) => opt.value.toLowerCase() === matched.muscleGroup.toLowerCase()
    );
    if (option) newExMuscleSelect.value = option.value;
  }
});

// Add exercise modal
openAddExerciseBtn.addEventListener("click", () => {
  addExerciseForm.reset();
  openModal(addExerciseModal);
  newExNameInput.focus();
});

closeAddModalBtn.addEventListener("click", () => closeModal(addExerciseModal));
cancelAddModalBtn.addEventListener("click", () => closeModal(addExerciseModal));

addExerciseForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!activeSession) return;

  const rawName = newExNameInput.value.trim();
  if (!rawName) return;

  const matched = findExerciseData(rawName);
  const name = matched ? matched.name : rawName;
  const id = matched ? matched.id : "";
  const muscle = newExMuscleSelect.value || (matched ? matched.muscleGroup : "");
  const setsCount = Math.max(1, Number(document.getElementById("new-ex-sets").value) || 3);
  const reps = String(document.getElementById("new-ex-reps").value || "10");

  const prevSets = getPreviousSetsMap()[name.toLowerCase()] || [];
  activeSession.exercises.push({
    uid: `ex-${Date.now()}`,
    id,
    name,
    muscle,
    sets: Array.from({ length: setsCount }, (_, idx) => ({
      weight: prevSets[idx]?.weight || "",
      reps: prevSets[idx]?.reps || reps,
      prevText: prevSets[idx] ? `${prevSets[idx].weight || 0}kg × ${prevSets[idx].reps || 0}` : "—",
      done: false
    }))
  });

  persistSession();
  renderExercises();
  closeModal(addExerciseModal);
  showToast(`Added ${name}`);
});

// Discard modal
discardBtn.addEventListener("click", () => openModal(discardModal));
cancelDiscardBtn.addEventListener("click", () => closeModal(discardModal));
confirmDiscardBtn.addEventListener("click", () => {
  activeSession = null;
  persistSession();
  resetRestTimer();
  closeModal(discardModal);
  history.replaceState({}, "", "active-workout.html");
  renderLauncher();
  showToast("Workout discarded");
});

// Finish workout
finishBtn.addEventListener("click", () => {
  if (!activeSession) return;

  const durationSec = Math.round(getCurrentElapsedSeconds());
  let completedSets = 0;
  let totalVolume = 0;

  activeSession.exercises.forEach((ex) => {
    ex.sets.forEach((s) => {
      if (s.done) {
        completedSets++;
        totalVolume += (parseFloat(s.weight) || 0) * (parseFloat(s.reps) || 0);
      }
    });
  });

  if (completedSets === 0) {
    showToast("Complete at least 1 set before finishing");
    return;
  }

  const record = {
    id: `hist-${Date.now()}`,
    programId: activeSession.programId,
    programName: activeSession.programName,
    level: activeSession.level,
    completedAt: Date.now(),
    durationSeconds: durationSec,
    totalSets: completedSets,
    totalVolume: Math.round(totalVolume),
    notes: "",
    exercises: activeSession.exercises.map((ex) => ({
      id: ex.id || "",
      name: ex.name,
      muscle: ex.muscle || "",
      sets: ex.sets
    }))
  };

  const historyList = safeParse(STORAGE_KEYS.HISTORY, []);
  historyList.unshift(record);
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(historyList));
  lastSavedHistoryId = record.id;

  summaryProgramName.textContent = record.programName;
  summaryDuration.textContent = formatDuration(durationSec);
  summaryVolume.textContent = `${record.totalVolume.toLocaleString()} kg`;
  summarySets.textContent = String(completedSets);
  summaryExercises.textContent = String(activeSession.exercises.length);
  summaryNotes.value = "";

  activeSession = null;
  persistSession();
  stopRestInterval();
  clearInterval(elapsedInterval);
  navLiveBadge.hidden = true;

  openModal(summaryModal);
});

summaryNotes.addEventListener("input", saveSessionNotes);
summaryProgramsLink.addEventListener("click", saveSessionNotes);
summaryHistoryLink.addEventListener("click", saveSessionNotes);

[addExerciseModal, discardModal].forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal(modal);
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (addExerciseModal.classList.contains("open")) closeModal(addExerciseModal);
    if (discardModal.classList.contains("open")) closeModal(discardModal);
  }
});

menuToggle.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

/* ==========================================
   INITIALIZATION
   ========================================== */
function init() {
  populateExercisesDatalist();

  const params = new URLSearchParams(window.location.search);
  const urlProgramId = params.get("id");
  const savedSession = safeParse(STORAGE_KEYS.ACTIVE_SESSION, null);

  if (urlProgramId) {
    if (savedSession && String(savedSession.programId) === String(urlProgramId)) {
      activeSession = savedSession;
      renderWorkspace();
      return;
    }

    const matchedProgram = getAllPrograms().find(
      (p) => String(p.id) === String(urlProgramId)
    );
    if (matchedProgram) {
      startProgramSession(matchedProgram);
      return;
    }
  }

  if (savedSession && Array.isArray(savedSession.exercises)) {
    activeSession = savedSession;
    renderWorkspace();
  } else {
    renderLauncher();
  }
}

init();