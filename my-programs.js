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

const savedPrograms = JSON.parse(localStorage.getItem("gymTracerSavedPrograms") || "[]");
const allPrograms = [...defaultPrograms, ...savedPrograms];

const container = document.querySelector(".container");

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

function showPrograms(programsList) {
  return programsList
    .map((program) => {
      const exercisesHtml = (program.exercises || [])
        .map((ex) => {
          const matched = findExerciseData(ex);
          const name = typeof ex === "string" ? (matched ? matched.name : ex) : ex.name;
          const id = (typeof ex === "object" && ex.id) || (matched ? matched.id : "");
          const muscleName =
            (typeof ex === "object" && (ex.muscle || ex.muscleGroup)) ||
            (matched ? matched.muscleGroup : "");

          const namePart = id
            ? `<a class="exercise-link" href="exercise.html?id=${encodeURIComponent(id)}">${name}</a>`
            : name;
          const musclePart = muscleName
            ? ` (<a class="muscle-link" href="exercises.html?muscle=${encodeURIComponent(muscleName)}">${muscleName}</a>)`
            : "";
          const targetPart =
            typeof ex === "object" && ex.sets && ex.reps
              ? ` - ${ex.sets} × ${ex.reps}`
              : "";

          return `<li>${namePart}${musclePart}${targetPart}</li>`;
        })
        .join("");

      return `
        <div class="card">
          <h2>${program.name}</h2>
          <p>Level: ${program.level || "Custom"}</p>
          <ul>${exercisesHtml}</ul>
          <a class="start-button" href="active-workout.html?id=${program.id}">Start Workout</a>
        </div>
      `;
    })
    .join("");
}

container.innerHTML = showPrograms(allPrograms);