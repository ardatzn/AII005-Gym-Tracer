const programs = [
  { id: 1, name: "Push", level: "Beginner", exercises: ["Bench press", "Shoulder press", "Dips"] },
  { id: 2, name: "Pull", level: "Beginner", exercises: ["Pull-ups", "Barbell row", "Curls"] },
  { id: 3, name: "Legs", level: "Beginner", exercises: ["Squat", "Leg press", "Calf raises"] }
];

function showPrograms(programs) {
  return programs.map((program) => `
    <div class="card">
      <h2>${program.name}</h2>
      <p>Level: ${program.level}</p>
      <ul>
        ${program.exercises.map((exercise) => `<li>${exercise}</li>`).join("")}
        <a class="start-button" href="active-workout.html?id=${program.id}">Start</a>
      </ul>
    </div>
  `).join("");
}

const container = document.querySelector(".container");
container.innerHTML = showPrograms(programs);

