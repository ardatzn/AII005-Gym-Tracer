
// Gym Tracer - JavaScript
// This file controls the Program Details and Program Builder pages.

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
            { id: "push-up", name: "Push-Up", muscle: "Chest", sets: 3, reps: 12 },
            { id: "squat", name: "Back Squat", muscle: "Legs", sets: 3, reps: 15 },
            { id: "plank", name: "Plank", muscle: "Core", sets: 3, reps: 30 }
        ]
    },
    {
        id: "2",
        name: "Muscle Building",
        description: "A workout program focused on building muscle and strength.",
        level: "Intermediate",
        duration: 4,
        exercises: [
            { id: "bench-press", name: "Bench Press", muscle: "Chest", sets: 4, reps: 10 },
            { id: "lat-pulldown", name: "Lat Pulldown", muscle: "Back", sets: 3, reps: 12 },
            { id: "overhead-press", name: "Overhead Press", muscle: "Shoulders", sets: 3, reps: 10 },
            { id: "barbell-curl", name: "Barbell Curl", muscle: "Biceps", sets: 3, reps: 12 }
        ]
    },
    {
        id: "3",
        name: "Fat Loss Program",
        description: "A balanced workout program with strength and bodyweight exercises.",
        level: "All Levels",
        duration: 5,
        exercises: [
            { id: "lunges", name: "Walking Lunges", muscle: "Legs", sets: 3, reps: 12 },
            { id: "push-up", name: "Push-Up", muscle: "Chest", sets: 3, reps: 10 },
            { id: "cable-crunch", name: "Cable Crunch", muscle: "Core", sets: 3, reps: 15 },
            { id: "plank", name: "Plank", muscle: "Core", sets: 3, reps: 30 }
        ]
    }
];


// Old exercise names are matched to the current exercise library
const exerciseAliases = {
    "push up": "push-up",
    "shoulder press": "overhead-press",
    "bicep curl": "barbell-curl",
    "squat": "squat",
    "lunges": "lunges"
};


// Get saved programs from localStorage
function getSavedPrograms() {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);
        const programs = savedData ? JSON.parse(savedData) : [];

        return Array.isArray(programs) ? programs : [];
    } catch (error) {
        console.log("Could not read saved programs.");
        return [];
    }
}


// Find an exercise in Aseel's exercise library
function findCatalogExercise(exercise) {
    if (typeof EXERCISES === "undefined" || !Array.isArray(EXERCISES)) {
        return null;
    }

    const item = typeof exercise === "string"
        ? { name: exercise }
        : (exercise || {});

    // First, search by exercise ID
    if (item.id) {
        const foundById = EXERCISES.find(function (ex) {
            return ex.id === item.id;
        });

        if (foundById) {
            return foundById;
        }
    }

    // Then, search by exercise name
    const exerciseName = (item.name || "").trim().toLowerCase();

    if (exerciseName) {
        const foundByName = EXERCISES.find(function (ex) {
            return ex.name.toLowerCase() === exerciseName;
        });

        if (foundByName) {
            return foundByName;
        }

        // Try the old exercise names
        const aliasId = exerciseAliases[exerciseName];

        if (aliasId) {
            return EXERCISES.find(function (ex) {
                return ex.id === aliasId;
            }) || null;
        }
    }

    return null;
}


// Prepare exercise data for saving and displaying
function prepareExercise(exercise) {
    const item = typeof exercise === "string"
        ? { name: exercise }
        : (exercise || {});

    const matchedExercise = findCatalogExercise(item);

    if (matchedExercise) {
        return {
            id: matchedExercise.id,
            name: matchedExercise.name,
            muscle: matchedExercise.muscleGroup,
            sets: Number(item.sets) || 3,
            reps: Number(item.reps) || 10
        };
    }

    // Keep an old exercise if it is not in the current library
    return {
        id: item.id || "",
        name: item.name || "Exercise",
        muscle: item.muscle || item.muscleGroup || "",
        sets: Number(item.sets) || 3,
        reps: Number(item.reps) || 10
    };
}


// Find a program by its ID
function findProgram(programId) {
    const allPrograms = samplePrograms.concat(getSavedPrograms());

    return allPrograms.find(function (program) {
        return String(program.id) === String(programId);
    });
}


// Display program information on the details page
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
        descriptionElement.textContent = "The selected program could not be found.";
        exerciseList.textContent = "This program does not exist.";
        return;
    }

    // Display program information
    nameElement.textContent = program.name;
    descriptionElement.textContent =
        program.description || "Personal workout program.";

    const levelElement = document.getElementById("programLevel");
    const durationElement = document.getElementById("programDuration");

    if (levelElement) {
        levelElement.textContent = program.level || "Custom";
    }

    if (durationElement) {
        durationElement.textContent =
            (program.duration || 3) + " Days / Week";
    }

    // Clear old exercise information
    exerciseList.innerHTML = "";

    // Display each exercise
    (program.exercises || []).forEach(function (item) {
        const exercise = prepareExercise(item);
        const catalogExercise = findCatalogExercise(exercise);

        const exerciseBox = document.createElement("div");
        exerciseBox.className = "col-12 col-md-6 col-lg-4";

        let movementImage = "";
        let muscleImage = "";

        // Use the shared image functions from exercises.js
        if (catalogExercise && typeof thumbHTML === "function") {
            movementImage = `
                <div class="mb-3">
                    <p class="small text-muted mb-2">Exercise</p>
                    ${thumbHTML(catalogExercise, 110)}
                </div>
            `;
        }

        if (catalogExercise && typeof muscleCropHTML === "function") {
            muscleImage = `
                <div class="mb-3">
                    <p class="small text-muted mb-2">Muscle Group</p>
                    ${muscleCropHTML(catalogExercise, 110)}
                </div>
            `;
        }

        const nameHTML = exercise.id
            ? `<a href="exercise.html?id=${encodeURIComponent(exercise.id)}">${exercise.name}</a>`
            : exercise.name;

        exerciseBox.innerHTML = `
            <div class="card exercise-card h-100">
                <div class="card-body">

                    <div class="d-flex flex-wrap gap-3">
                        ${movementImage}
                        ${muscleImage}
                    </div>

                    <h5 class="card-title">${nameHTML}</h5>

                    <p class="mb-1">
                        Muscle: ${exercise.muscle}
                    </p>

                    <p class="mb-0">
                        ${exercise.sets} Sets x ${exercise.reps} Reps
                    </p>

                </div>
            </div>
        `;

        exerciseList.appendChild(exerciseBox);
    });

    // Send the selected program to the builder page
    const customizeButton = document.getElementById("customizeButton");

    if (customizeButton) {
        customizeButton.href = "builder.html?id=" + encodeURIComponent(program.id);
    }
}


// Exercises added by the user
let myExercises = [];


// Fill the exercise dropdown with Aseel's exercise library
function populateExerciseOptions() {
    const exerciseInput = document.getElementById("exerciseName");

    if (!exerciseInput || typeof EXERCISES === "undefined") {
        return;
    }

    exerciseInput.innerHTML = '<option value="">Select an exercise</option>';

    EXERCISES.forEach(function (exercise) {
        const option = document.createElement("option");

        option.value = exercise.id;
        option.textContent = exercise.name;

        exerciseInput.appendChild(option);
    });
}


// Update the muscle group when an exercise is selected
function updateSelectedExercise() {
    const exerciseInput = document.getElementById("exerciseName");
    const muscleInput = document.getElementById("exerciseMuscle");

    if (!exerciseInput || !muscleInput) {
        return;
    }

    const selectedExercise = EXERCISES.find(function (exercise) {
        return exercise.id === exerciseInput.value;
    });

    muscleInput.value = selectedExercise
        ? selectedExercise.muscleGroup
        : "";
}


// Load a selected program into the builder page
function loadProgramToBuilder() {

    // Check if this is the builder page
    const exerciseNameInput = document.getElementById("exerciseName");

    if (!exerciseNameInput) {
        return;
    }

    const programNameInput = document.getElementById("programName");

    const urlParameters = new URLSearchParams(window.location.search);
    const programId = urlParameters.get("id");

    if (!programId) {
        displayExercises();
        return;
    }

    const program = findProgram(programId);

    if (!program) {
        alert("The selected program could not be found.");
        return;
    }

    // Fill the form with the selected program
    programNameInput.value = program.name;

    const levelInput = document.getElementById("programLevel");
    const durationInput = document.getElementById("programDuration");

    if (levelInput) {
        levelInput.value =
            program.level === "All Levels" ? "Intermediate" : program.level;
    }

    if (durationInput) {
        durationInput.value = String(program.duration || 3);
    }

    // Make a separate copy of the exercises
    myExercises = (program.exercises || []).map(function (exercise) {
        return prepareExercise(exercise);
    });

    displayExercises();
}


// Add a new exercise
function addExercise() {
    const nameInput = document.getElementById("exerciseName");
    const muscleInput = document.getElementById("exerciseMuscle");
    const setsInput = document.getElementById("exerciseSets");
    const repsInput = document.getElementById("exerciseReps");

    const exerciseId = nameInput.value;

    const selectedExercise = EXERCISES.find(function (exercise) {
        return exercise.id === exerciseId;
    });

    const sets = Number(setsInput.value);
    const reps = Number(repsInput.value);

    // Check the exercise selection
    if (!selectedExercise) {
        alert("Please select an exercise.");
        return;
    }

    // Check sets and reps
    if (!Number.isInteger(sets) || sets < 1 ||
        !Number.isInteger(reps) || reps < 1) {
        alert("Sets and reps must be positive whole numbers.");
        return;
    }

    // Create a new exercise object
    const newExercise = {
        id: selectedExercise.id,
        name: selectedExercise.name,
        muscle: selectedExercise.muscleGroup,
        sets: sets,
        reps: reps
    };

    myExercises.push(newExercise);

    // Clear the exercise selection
    nameInput.value = "";
    muscleInput.value = "";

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
    myExercises.forEach(function (exercise, index) {
        const exerciseBox = document.createElement("div");

        exerciseBox.className =
            "exercise-item d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3";

        const exerciseInfo = document.createElement("div");

        const exerciseName = document.createElement("h5");

        if (exercise.id) {
            const exerciseLink = document.createElement("a");

            exerciseLink.href =
                "exercise.html?id=" + encodeURIComponent(exercise.id);

            exerciseLink.textContent = exercise.name;
            exerciseLink.className = "text-decoration-none";

            exerciseName.appendChild(exerciseLink);
        } else {
            exerciseName.textContent = exercise.name;
        }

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

        removeButton.addEventListener("click", function () {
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

    const existingIndex = savedPrograms.findIndex(function (program) {
        return String(program.id) === String(selectedId);
    });

    // Create the program object
    const newProgram = {
        id: existingIndex !== -1 ? selectedId : String(Date.now()),
        name: programName,
        description: "Personal workout program.",
        level: levelInput.value,
        duration: Number(durationInput.value),
        exercises: myExercises.map(function (exercise) {
            return { ...exercise };
        })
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
    window.location.href = "program.html?id=" + encodeURIComponent(newProgram.id);
}


// Run the correct functions when the page loads
document.addEventListener("DOMContentLoaded", function () {

    // Prepare the exercise selection
    populateExerciseOptions();

    const exerciseInput = document.getElementById("exerciseName");

    if (exerciseInput) {
        exerciseInput.addEventListener("change", updateSelectedExercise);
    }

    // Load the correct page
    displayProgramDetails();
    loadProgramToBuilder();
});
