
// Gym Tracer - JavaScript
// This file controls the program details and program builder pages.

// Shared localStorage key
const STORAGE_KEY = "gymTracerSavedPrograms";


// Sample workout programs
const samplePrograms = [
    {
        id: "1",
        name: "Beginner Full Body",
        description: "A simple workout program for beginners.",
        level: "Beginner",
        duration: 3,
        exercises: [
            { name: "Push Up", muscle: "Chest", sets: 3, reps: 12 },
            { name: "Squat", muscle: "Legs", sets: 3, reps: 15 },
            { name: "Plank", muscle: "Core", sets: 3, reps: 30 }
        ]
    },

    {
        id: "2",
        name: "Muscle Building",
        description: "A workout program focused on building muscle and strength.",
        level: "Intermediate",
        duration: 4,
        exercises: [
            { name: "Bench Press", muscle: "Chest", sets: 4, reps: 10 },
            { name: "Lat Pulldown", muscle: "Back", sets: 3, reps: 12 },
            { name: "Shoulder Press", muscle: "Shoulders", sets: 3, reps: 10 },
            { name: "Bicep Curl", muscle: "Arms", sets: 3, reps: 12 }
        ]
    },

    {
        id: "3",
        name: "Fat Loss Program",
        description: "A balanced workout program with strength and cardio exercises.",
        level: "All Levels",
        duration: 5,
        exercises: [
            { name: "Jumping Jacks", muscle: "Core", sets: 3, reps: 30 },
            { name: "Lunges", muscle: "Legs", sets: 3, reps: 12 },
            { name: "Push Up", muscle: "Chest", sets: 3, reps: 10 },
            { name: "Mountain Climbers", muscle: "Core", sets: 3, reps: 20 }
        ]
    }
];


// Get saved programs from localStorage
function getSavedPrograms() {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData === null) {
        return [];
    }

    try {
        return JSON.parse(savedData);
    } catch (error) {
        console.log("Could not read saved programs.");
        return [];
    }
}


// Find a program by its ID
function findProgram(programId) {
    const allPrograms = samplePrograms.concat(getSavedPrograms());

    return allPrograms.find(function(program) {
        return String(program.id) === String(programId);
    });
}


// Show program information on the details page
function displayProgramDetails() {
    const nameElement = document.getElementById("programName");
    const exerciseList = document.getElementById("exerciseList");
    const descriptionElement = document.getElementById("programDescription");

    // Check if this is the program details page
    if (!nameElement || !exerciseList || !descriptionElement) {
        return;
    }

    const urlParameters = new URLSearchParams(window.location.search);
    const programId = urlParameters.get("id");

    const program = findProgram(programId);

    if (!program) {
        nameElement.textContent = "Program Not Found";
        exerciseList.textContent = "This program does not exist.";
        return;
    }

    // Display program information
    nameElement.textContent = program.name;

descriptionElement.textContent =
    program.description || "Personal workout program.";

    document.getElementById("programLevel").textContent = program.level;

    document.getElementById("programDuration").textContent =
        program.duration + " Days / Week";

    // Clear old exercise information
    exerciseList.innerHTML = "";

    // Display each exercise
    program.exercises.forEach(function(exercise) {
        const exerciseBox = document.createElement("div");
        exerciseBox.className = "exercise-item";

        const exerciseName = document.createElement("h5");
        exerciseName.textContent = exercise.name;

        const muscleName = document.createElement("p");
        muscleName.className = "mb-1";
        muscleName.textContent = "Muscle: " + exercise.muscle;

        const exerciseInfo = document.createElement("p");
        exerciseInfo.className = "mb-0";
        exerciseInfo.textContent =
            exercise.sets + " Sets x " + exercise.reps + " Reps";

        exerciseBox.appendChild(exerciseName);
        exerciseBox.appendChild(muscleName);
        exerciseBox.appendChild(exerciseInfo);

        exerciseList.appendChild(exerciseBox);
    });

    // Send the selected program to the builder page
    const customizeButton = document.getElementById("customizeButton");

    if (customizeButton) {
        customizeButton.href = "builder.html?id=" + program.id;
    }
}


// Exercises added by the user
let myExercises = [];


// Load a selected program into the builder page
function loadProgramToBuilder() {
    const programNameInput = document.getElementById("programName");

    // Check if this is the builder page
    if (!programNameInput) {
        return;
    }

    const urlParameters = new URLSearchParams(window.location.search);
    const programId = urlParameters.get("id");

    if (!programId) {
        displayExercises();
        return;
    }

    const program = findProgram(programId);

    if (!program) {
        return;
    }

    // Fill the form with the selected program
    programNameInput.value = program.name;

    document.getElementById("programLevel").value =
        program.level === "All Levels" ? "Intermediate" : program.level;

    document.getElementById("programDuration").value = program.duration;

    // Make a separate copy of the exercises
    myExercises = program.exercises.map(function(exercise) {
        return { ...exercise };
    });

    displayExercises();
}


// Add a new exercise
function addExercise() {
    const nameInput = document.getElementById("exerciseName");
    const muscleInput = document.getElementById("exerciseMuscle");
    const setsInput = document.getElementById("exerciseSets");
    const repsInput = document.getElementById("exerciseReps");

    const exerciseName = nameInput.value.trim();
    const muscle = muscleInput.value;
    const sets = Number(setsInput.value);
    const reps = Number(repsInput.value);

    // Check the form values
    if (exerciseName === "") {
        alert("Please enter an exercise name.");
        return;
    }

    if (!Number.isInteger(sets) || sets < 1 ||
        !Number.isInteger(reps) || reps < 1) {
        alert("Sets and reps must be positive whole numbers.");
        return;
    }

    // Create a new exercise object
    const newExercise = {
        name: exerciseName,
        muscle: muscle,
        sets: sets,
        reps: reps
    };

    myExercises.push(newExercise);

    // Clear the exercise name field
    nameInput.value = "";

    // Update the exercise list
    displayExercises();
}


// Display exercises in the builder page
function displayExercises() {
    const exerciseList = document.getElementById("exerciseList");

    if (!exerciseList) {
        return;
    }

    exerciseList.innerHTML = "";

    if (myExercises.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "text-muted";
        emptyMessage.textContent = "No exercises added yet.";

        exerciseList.appendChild(emptyMessage);
        return;
    }

    // Create a box for every exercise
    myExercises.forEach(function(exercise, index) {
        const exerciseBox = document.createElement("div");
        exerciseBox.className = "exercise-item d-flex justify-content-between align-items-center flex-wrap gap-2";

        const exerciseInfo = document.createElement("div");

        const exerciseName = document.createElement("h5");
        exerciseName.textContent = exercise.name;

        const exerciseDetails = document.createElement("p");
        exerciseDetails.className = "mb-0 text-muted";
        exerciseDetails.textContent =
            exercise.muscle + " | " +
            exercise.sets + " Sets x " +
            exercise.reps + " Reps";

        exerciseInfo.appendChild(exerciseName);
        exerciseInfo.appendChild(exerciseDetails);

        // Create the remove button
        const removeButton = document.createElement("button");
        removeButton.className = "btn btn-danger btn-sm";
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function() {
            removeExercise(index);
        });

        exerciseBox.appendChild(exerciseInfo);
        exerciseBox.appendChild(removeButton);

        exerciseList.appendChild(exerciseBox);
    });
}


// Remove an exercise
function removeExercise(index) {
    myExercises.splice(index, 1);

    displayExercises();
}


// Save the personal program
function saveProgram() {
    const nameInput = document.getElementById("programName");
    const levelInput = document.getElementById("programLevel");
    const durationInput = document.getElementById("programDuration");

    const programName = nameInput.value.trim();

    // Check the program name
    if (programName === "") {
        alert("Please enter a program name.");
        return;
    }

    // A program must have at least one exercise
    if (myExercises.length === 0) {
        alert("Please add at least one exercise.");
        return;
    }

    // Read existing saved programs
    let savedPrograms = getSavedPrograms();

    // Check if an existing saved program is being edited
    const urlParameters = new URLSearchParams(window.location.search);
    const selectedId = urlParameters.get("id");

    const existingIndex = savedPrograms.findIndex(function(program) {
        return String(program.id) === String(selectedId);
    });

    // Create the program object
    const newProgram = {
        id: existingIndex !== -1 ? selectedId : String(Date.now()),
        name: programName,
        description: "Personal workout program.",
        level: levelInput.value,
        duration: Number(durationInput.value),
        exercises: myExercises
    };

    // Update the program or add a new one
    if (existingIndex !== -1) {
        savedPrograms[existingIndex] = newProgram;
    } else {
        savedPrograms.push(newProgram);
    }

    // Save programs in localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedPrograms));

    alert("Your program has been saved successfully!");

    // Open the saved program details
    window.location.href = "program.html?id=" + newProgram.id;
}


// Run the correct functions when the page loads
document.addEventListener("DOMContentLoaded", function() {
    displayProgramDetails();
    loadProgramToBuilder();
});
 