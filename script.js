
// Gym Tracer - Main JavaScript
// Controls Program Library, Program Details and Program Builder.


// Shared localStorage key
const STORAGE_KEY = "gymTracerSavedPrograms";


// =====================================
// 1. SAMPLE WORKOUT PROGRAMS
// =====================================

const samplePrograms = [

    // 1. Beginner Full Body
    {
        id: "1",
        name: "Beginner Full Body",
        description: "A simple full body workout for beginners.",
        level: "Beginner",
        focus: "Full Body",
        duration: 3,
        exercises: [
            { id: "push-up", name: "Push-Up", muscle: "Chest", sets: 3, reps: 12 },
            { id: "squat", name: "Back Squat", muscle: "Legs", sets: 3, reps: 12 },
            { id: "plank", name: "Plank", muscle: "Core", sets: 3, reps: 30 }
        ]
    },

    // 2. Muscle Building
    {
        id: "2",
        name: "Muscle Building",
        description: "A workout focused on building muscle and strength.",
        level: "Intermediate",
        focus: "Upper Body",
        duration: 4,
        exercises: [
            { id: "bench-press", name: "Bench Press", muscle: "Chest", sets: 4, reps: 10 },
            { id: "lat-pulldown", name: "Lat Pulldown", muscle: "Back", sets: 3, reps: 12 },
            { id: "overhead-press", name: "Overhead Press", muscle: "Shoulders", sets: 3, reps: 10 },
            { id: "barbell-curl", name: "Barbell Curl", muscle: "Biceps", sets: 3, reps: 12 }
        ]
    },

    // 3. Fat Loss Program
    {
        id: "3",
        name: "Fat Loss Program",
        description: "A balanced workout combining strength and bodyweight exercises.",
        level: "All Levels",
        focus: "Full Body",
        duration: 5,
        exercises: [
            { id: "lunges", name: "Walking Lunges", muscle: "Legs", sets: 3, reps: 12 },
            { id: "push-up", name: "Push-Up", muscle: "Chest", sets: 3, reps: 10 },
            { id: "cable-crunch", name: "Cable Crunch", muscle: "Core", sets: 3, reps: 15 },
            { id: "plank", name: "Plank", muscle: "Core", sets: 3, reps: 30 }
        ]
    },

    // 4. Beginner Push
    {
        id: "lib-beginner-push",
        name: "Beginner Push",
        description: "A beginner friendly workout focusing on chest, shoulders and triceps.",
        level: "Beginner",
        focus: "Push",
        duration: 3,
        exercises: [
            { id: "push-up", name: "Push-Up", muscle: "Chest", sets: 3, reps: 10 },
            { id: "lateral-raise", name: "Lateral Raise", muscle: "Shoulders", sets: 2, reps: 12 },
            { id: "tricep-pushdown", name: "Tricep Pushdown", muscle: "Triceps", sets: 2, reps: 12 }
        ]
    },

    // 5. Beginner Legs
    {
        id: "lib-beginner-legs",
        name: "Beginner Legs",
        description: "A basic leg workout for people who are new to strength training.",
        level: "Beginner",
        focus: "Legs",
        duration: 3,
        exercises: [
            { id: "squat", name: "Back Squat", muscle: "Legs", sets: 3, reps: 10 },
            { id: "lunges", name: "Walking Lunges", muscle: "Legs", sets: 2, reps: 10 },
            { id: "hip-thrust", name: "Hip Thrust", muscle: "Glutes", sets: 2, reps: 12 }
        ]
    },

    // 6. Intermediate Pull
    {
        id: "lib-intermediate-pull",
        name: "Intermediate Pull",
        description: "A pulling workout focusing on back and biceps.",
        level: "Intermediate",
        focus: "Pull",
        duration: 4,
        exercises: [
            { id: "lat-pulldown", name: "Lat Pulldown", muscle: "Back", sets: 3, reps: 10 },
            { id: "barbell-row", name: "Barbell Row", muscle: "Back", sets: 3, reps: 10 },
            { id: "deadlift", name: "Deadlift", muscle: "Back", sets: 3, reps: 8 },
            { id: "hammer-curl", name: "Hammer Curl", muscle: "Biceps", sets: 3, reps: 12 }
        ]
    },

    // 7. Intermediate Push
    {
        id: "lib-intermediate-push",
        name: "Intermediate Push",
        description: "A strength workout focusing on chest, shoulders and triceps.",
        level: "Intermediate",
        focus: "Push",
        duration: 4,
        exercises: [
            { id: "bench-press", name: "Bench Press", muscle: "Chest", sets: 4, reps: 8 },
            { id: "incline-db-press", name: "Incline Dumbbell Press", muscle: "Chest", sets: 3, reps: 10 },
            { id: "overhead-press", name: "Overhead Press", muscle: "Shoulders", sets: 3, reps: 10 },
            { id: "dips", name: "Dips", muscle: "Triceps", sets: 3, reps: 10 }
        ]
    },

    // 8. Advanced Legs
    {
        id: "lib-advanced-legs",
        name: "Advanced Legs",
        description: "An advanced lower body workout focusing on legs and glutes.",
        level: "Advanced",
        focus: "Legs",
        duration: 4,
        exercises: [
            { id: "squat", name: "Back Squat", muscle: "Legs", sets: 4, reps: 8 },
            { id: "leg-press", name: "Leg Press", muscle: "Legs", sets: 4, reps: 10 },
            { id: "lunges", name: "Walking Lunges", muscle: "Legs", sets: 3, reps: 10 },
            { id: "hip-thrust", name: "Hip Thrust", muscle: "Glutes", sets: 3, reps: 10 },
            { id: "deadlift", name: "Deadlift", muscle: "Back", sets: 3, reps: 8 }
        ]
    },

    // 9. Beginner Pull
    {
        id: "lib-beginner-pull",
        name: "Beginner Pull",
        description: "A beginner friendly workout focusing on back and biceps.",
        level: "Beginner",
        focus: "Pull",
        duration: 3,
        exercises: [
            { id: "lat-pulldown", name: "Lat Pulldown", muscle: "Back", sets: 3, reps: 12 },
            { id: "barbell-row", name: "Barbell Row", muscle: "Back", sets: 2, reps: 12 },
            { id: "barbell-curl", name: "Barbell Curl", muscle: "Biceps", sets: 2, reps: 12 }
        ]
    },

    // 10. Intermediate Legs
    {
        id: "lib-intermediate-legs",
        name: "Intermediate Legs",
        description: "A lower body workout for building leg strength.",
        level: "Intermediate",
        focus: "Legs",
        duration: 4,
        exercises: [
            { id: "squat", name: "Back Squat", muscle: "Legs", sets: 4, reps: 10 },
            { id: "leg-press", name: "Leg Press", muscle: "Legs", sets: 3, reps: 12 },
            { id: "lunges", name: "Walking Lunges", muscle: "Legs", sets: 3, reps: 10 },
            { id: "hip-thrust", name: "Hip Thrust", muscle: "Glutes", sets: 3, reps: 12 }
        ]
    },

    // 11. Advanced Push
    {
        id: "lib-advanced-push",
        name: "Advanced Push",
        description: "An advanced upper body workout focusing on chest, shoulders and triceps.",
        level: "Advanced",
        focus: "Push",
        duration: 5,
        exercises: [
            { id: "bench-press", name: "Bench Press", muscle: "Chest", sets: 4, reps: 8 },
            { id: "incline-db-press", name: "Incline Dumbbell Press", muscle: "Chest", sets: 3, reps: 10 },
            { id: "overhead-press", name: "Overhead Press", muscle: "Shoulders", sets: 4, reps: 8 },
            { id: "lateral-raise", name: "Lateral Raise", muscle: "Shoulders", sets: 3, reps: 12 },
            { id: "dips", name: "Dips", muscle: "Triceps", sets: 3, reps: 10 }
        ]
    },

    // 12. Advanced Pull
    {
        id: "lib-advanced-pull",
        name: "Advanced Pull",
        description: "An advanced pulling workout focusing on back and biceps.",
        level: "Advanced",
        focus: "Pull",
        duration: 5,
        exercises: [
            { id: "deadlift", name: "Deadlift", muscle: "Back", sets: 4, reps: 6 },
            { id: "pull-up", name: "Pull-Up", muscle: "Back", sets: 3, reps: 8 },
            { id: "barbell-row", name: "Barbell Row", muscle: "Back", sets: 3, reps: 10 },
            { id: "lat-pulldown", name: "Lat Pulldown", muscle: "Back", sets: 3, reps: 10 },
            { id: "hammer-curl", name: "Hammer Curl", muscle: "Biceps", sets: 3, reps: 12 }
        ]
    }
];


// =====================================
// 2. EXERCISE NAME COMPATIBILITY
// =====================================

const exerciseAliases = {
    "push up": "push-up",
    "shoulder press": "overhead-press",
    "bicep curl": "barbell-curl",
    "squat": "squat",
    "lunges": "lunges"
};


// Escape text before displaying it in HTML
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}


// Get the exercise catalogue
function getExerciseCatalog() {
    if (typeof EXERCISES !== "undefined" && Array.isArray(EXERCISES)) {
        return EXERCISES;
    }

    return [];
}


// Find an exercise in Aseel's exercise library
function findCatalogExercise(exercise) {
    const catalog = getExerciseCatalog();

    const item = typeof exercise === "string"
        ? { name: exercise }
        : (exercise || {});

    // First, search by exercise ID
    if (item.id) {
        const foundById = catalog.find(function (ex) {
            return ex.id === item.id;
        });

        if (foundById) {
            return foundById;
        }
    }

    // Then, search by exercise name
    const exerciseName = (item.name || "").trim().toLowerCase();

    if (exerciseName) {
        const foundByName = catalog.find(function (ex) {
            return ex.name.toLowerCase() === exerciseName;
        });

        if (foundByName) {
            return foundByName;
        }

        // Try matching old exercise names
        const aliasId = exerciseAliases[exerciseName];

        if (aliasId) {
            return catalog.find(function (ex) {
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

    return {
        id: item.id || "",
        name: item.name || "Exercise",
        muscle: item.muscle || item.muscleGroup || "",
        sets: Number(item.sets) || 3,
        reps: Number(item.reps) || 10
    };
}


// =====================================
// 3. LOCAL STORAGE
// =====================================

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


// Find a program by its ID
function findProgram(programId) {
    const allPrograms = samplePrograms.concat(getSavedPrograms());

    return allPrograms.find(function (program) {
        return String(program.id) === String(programId);
    });
}


// =====================================
// 4. PROGRAM DETAILS PAGE
// =====================================

function displayProgramDetails() {
    const nameElement = document.getElementById("programName");
    const exerciseList = document.getElementById("exerciseList");
    const descriptionElement = document.getElementById("programDescription");

    // Check if this is the Program Details page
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
            (Number(program.duration) || 3) + " Days / Week";
    }

    // Clear old exercise information
    exerciseList.innerHTML = "";

    // Create a card for every exercise
    (program.exercises || []).forEach(function (item) {

        const exercise = prepareExercise(item);
        const catalogExercise = findCatalogExercise(exercise);

        const exerciseBox = document.createElement("div");
        exerciseBox.className = "col-12 col-md-6 col-lg-4";

        let movementImage = "";
        let muscleImage = "";

        // Add the exercise photo
        if (catalogExercise && typeof thumbHTML === "function") {
            movementImage = `
                <div class="mb-3">
                    <p class="small text-muted mb-2">Exercise</p>
                    ${thumbHTML(catalogExercise, 110)}
                </div>
            `;
        }

        // Add the muscle illustration
        if (catalogExercise && typeof muscleCropHTML === "function") {
            muscleImage = `
                <div class="mb-3">
                    <p class="small text-muted mb-2">Muscle Group</p>
                    ${muscleCropHTML(catalogExercise, 110)}
                </div>
            `;
        }

        const nameHTML = exercise.id
            ? `<a href="exercise.html?id=${encodeURIComponent(exercise.id)}">${escapeHTML(exercise.name)}</a>`
            : escapeHTML(exercise.name);

        exerciseBox.innerHTML = `
            <div class="card exercise-card h-100">
                <div class="card-body">

                    <div class="d-flex flex-wrap gap-3">
                        ${movementImage}
                        ${muscleImage}
                    </div>

                    <h5 class="card-title">${nameHTML}</h5>

                    <p class="mb-1">
                        Muscle: ${escapeHTML(exercise.muscle)}
                    </p>

                    <p class="mb-0">
                        ${Number(exercise.sets)} Sets x ${Number(exercise.reps)} Reps
                    </p>

                </div>
            </div>
        `;

        exerciseList.appendChild(exerciseBox);
    });

    // Open the selected program in Program Builder
    const customizeButton = document.getElementById("customizeButton");

    if (customizeButton) {
        customizeButton.href =
            "builder.html?id=" + encodeURIComponent(program.id);
    }
}


// =====================================
// 5. PROGRAM BUILDER
// =====================================

// Exercises added by the user
let myExercises = [];


// Fill the exercise dropdown with Aseel's exercise library
function populateExerciseOptions() {
    const exerciseInput = document.getElementById("exerciseName");

    if (!exerciseInput) {
        return;
    }

    const catalog = getExerciseCatalog();

    exerciseInput.innerHTML = '<option value="">Select an exercise</option>';

    catalog.forEach(function (exercise) {
        const option = document.createElement("option");

        option.value = exercise.id;
        option.textContent = exercise.name;

        exerciseInput.appendChild(option);
    });

    if (catalog.length === 0) {
        exerciseInput.innerHTML =
            '<option value="">Exercise library is not available</option>';
    }
}


// Update the muscle group when an exercise is selected
function updateSelectedExercise() {
    const exerciseInput = document.getElementById("exerciseName");
    const muscleInput = document.getElementById("exerciseMuscle");

    if (!exerciseInput || !muscleInput) {
        return;
    }

    const catalog = getExerciseCatalog();

    const selectedExercise = catalog.find(function (exercise) {
        return exercise.id === exerciseInput.value;
    });

    muscleInput.value = selectedExercise
        ? selectedExercise.muscleGroup
        : "";
}


// Load a selected program into the Builder page
function loadProgramToBuilder() {
    // Check exerciseName to identify the Builder page.
    // programName also exists on Program Details, so it cannot be used alone.
    const exerciseNameInput = document.getElementById("exerciseName");

    if (!exerciseNameInput) {
        return;
    }

    const programNameInput = document.getElementById("programName");

    const urlParameters = new URLSearchParams(window.location.search);
    const programId = urlParameters.get("id");

    if (!programId) {
        myExercises = [];
        displayExercises();
        return;
    }

    const program = findProgram(programId);

    if (!program) {
        alert("The selected program could not be found.");
        myExercises = [];
        displayExercises();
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

    // Copy the exercises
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

    if (!nameInput || !setsInput || !repsInput) {
        return;
    }

    const exerciseId = nameInput.value;
    const catalog = getExerciseCatalog();

    const selectedExercise = catalog.find(function (exercise) {
        return exercise.id === exerciseId;
    });

    const sets = Number(setsInput.value);
    const reps = Number(repsInput.value);

    // Check the exercise selection
    if (!selectedExercise) {
        alert("Please select an exercise.");
        return;
    }

    // Check sets and repetitions
    if (!Number.isInteger(sets) || sets < 1 ||
        !Number.isInteger(reps) || reps < 1) {
        alert("Sets and reps must be positive whole numbers.");
        return;
    }

    // Create the exercise object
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

    if (muscleInput) {
        muscleInput.value = "";
    }

    // Update the exercise list
    displayExercises();
}


// Display exercises in the Builder page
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

        // Link the exercise to its detail page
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

    if (!nameInput || !levelInput || !durationInput) {
        return;
    }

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

    // Read saved programs
    let savedPrograms = getSavedPrograms();

    // Check whether an existing saved program is being edited
    const urlParameters = new URLSearchParams(window.location.search);
    const selectedId = urlParameters.get("id");

    const existingIndex = savedPrograms.findIndex(function (program) {
        return String(program.id) === String(selectedId);
    });

    const originalProgram = selectedId ? findProgram(selectedId) : null;

    // Create the new program object
    const newProgram = {
        id: existingIndex !== -1
            ? savedPrograms[existingIndex].id
            : String(Date.now()),

        name: programName,

        description: originalProgram
            ? originalProgram.description
            : "Personal workout program.",

        level: levelInput.value,

        focus: originalProgram
            ? originalProgram.focus || getProgramFocus({ exercises: myExercises })
            : getProgramFocus({ exercises: myExercises }),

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
    window.location.href =
        "program.html?id=" + encodeURIComponent(newProgram.id);
}


// =====================================
// 6. PROGRAM LIBRARY
// =====================================


// Determine the workout type of a program
function getProgramFocus(program) {

    // Use the saved focus if it exists
    if (program.focus) {
        return program.focus;
    }

    const muscles = new Set(
        (program.exercises || []).map(function (exercise) {
            return prepareExercise(exercise).muscle;
        })
    );

    const hasPush = ["Chest", "Shoulders", "Triceps"]
        .some(function (muscle) {
            return muscles.has(muscle);
        });

    const hasPull = ["Back", "Biceps"]
        .some(function (muscle) {
            return muscles.has(muscle);
        });

    const hasLegs = ["Legs", "Glutes"]
        .some(function (muscle) {
            return muscles.has(muscle);
        });

    // Push and pull together means upper body
    if (hasPush && hasPull && !hasLegs) {
        return "Upper Body";
    }

    // Exercises from different main groups
    if ((hasPush && hasPull) ||
        (hasPush && hasLegs) ||
        (hasPull && hasLegs)) {
        return "Full Body";
    }

    if (hasPush) return "Push";
    if (hasPull) return "Pull";
    if (hasLegs) return "Legs";

    return "Full Body";
}


// Get a suitable image for each program card
function getProgramCardImage(program) {

    const exercise = (program.exercises || [])
        .map(function (item) {
            return findCatalogExercise(item);
        })
        .find(Boolean);

    // Use the first exercise photo
    if (exercise && typeof thumbHTML === "function") {
        return thumbHTML(exercise, 320);
    }

    // Fallback when no exercise image is available
    return `
        <div class="program-image-placeholder">
            Gym Tracer
        </div>
    `;
}


// Display the filtered program cards
function displayProgramLibrary() {

    const programGrid = document.getElementById("programGrid");
    const programCount = document.getElementById("programCount");

    const searchInput = document.getElementById("programSearch");
    const levelFilter = document.getElementById("levelFilter");
    const focusFilter = document.getElementById("focusFilter");

    // Check if this is the Program Library page
    if (!programGrid || !searchInput || !levelFilter || !focusFilter) {
        return;
    }

    const searchText = searchInput.value.trim().toLowerCase();
    const selectedLevel = levelFilter.value;
    const selectedFocus = focusFilter.value;

    // Include default programs and saved programs
    const allPrograms = samplePrograms.concat(getSavedPrograms());

    // Filter the programs
    const filteredPrograms = allPrograms.filter(function (program) {

        if (!program || !Array.isArray(program.exercises)) {
            return false;
        }

        const focus = getProgramFocus(program);

        const matchesSearch =
            String(program.name || "").toLowerCase().includes(searchText) ||
            String(program.description || "").toLowerCase().includes(searchText) ||
            focus.toLowerCase().includes(searchText);

        const matchesLevel =
            selectedLevel === "All" ||
            (program.level || "Custom") === selectedLevel;

        const matchesFocus =
            selectedFocus === "All" ||
            focus === selectedFocus;

        return matchesSearch && matchesLevel && matchesFocus;
    });

    // Update the number of programs
    if (programCount) {
        programCount.textContent =
            filteredPrograms.length + " Programs Found";
    }

    // Show a message if no programs match
    if (filteredPrograms.length === 0) {

        programGrid.innerHTML = `
            <div class="col-12">
                <div class="alert alert-dark border-danger text-center">
                    No programs found. Try another search or filter.
                </div>
            </div>
        `;

        return;
    }

    // Create a card for every program
    programGrid.innerHTML = filteredPrograms.map(function (program) {

        const level = program.level || "Custom";
        const focus = getProgramFocus(program);
        const exercises = program.exercises || [];

        // Select a badge color according to the level
        let badgeClass = "text-bg-warning";

        if (level === "Beginner") {
            badgeClass = "text-bg-success";
        } else if (level === "Intermediate") {
            badgeClass = "text-bg-primary";
        } else if (level === "Advanced") {
            badgeClass = "text-bg-danger";
        }

        const image = getProgramCardImage(program);

        return `
            <div class="col-12 col-md-6 col-lg-4">

                <div class="card program-library-card h-100">

                    <div class="program-library-image">
                        ${image}
                    </div>

                    <div class="card-body d-flex flex-column">

                        <div class="d-flex justify-content-between
                            align-items-center flex-wrap gap-2 mb-3">

                            <span class="badge ${badgeClass}">
                                ${escapeHTML(level)}
                            </span>

                            <span class="badge text-bg-secondary">
                                ${escapeHTML(focus)}
                            </span>

                        </div>

                        <h5 class="card-title">
                            ${escapeHTML(program.name)}
                        </h5>

                        <p class="card-text text-muted">
                            ${escapeHTML(program.description || "Personal workout program.")}
                        </p>

                        <div class="program-card-info mt-auto">

                            <p class="mb-2">
                                <strong>Duration:</strong>
                                ${Number(program.duration) || 3} Days / Week
                            </p>

                            <p class="mb-3">
                                <strong>Exercises:</strong>
                                ${exercises.length}
                            </p>

                        </div>

                        <a href="program.html?id=${encodeURIComponent(program.id)}"
                            class="btn btn-gym w-100">

                            View Program

                        </a>

                    </div>

                </div>

            </div>
        `;

    }).join("");
}


// Connect the search and filter controls
function setupProgramLibrary() {

    const searchInput = document.getElementById("programSearch");
    const levelFilter = document.getElementById("levelFilter");
    const focusFilter = document.getElementById("focusFilter");

    if (!searchInput || !levelFilter || !focusFilter) {
        return;
    }

    searchInput.addEventListener("input", displayProgramLibrary);
    levelFilter.addEventListener("change", displayProgramLibrary);
    focusFilter.addEventListener("change", displayProgramLibrary);

    // Display all programs when the page opens
    displayProgramLibrary();
}


// =====================================
// 7. PAGE INITIALIZATION
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // Prepare the Builder exercise dropdown
    populateExerciseOptions();

    const exerciseInput = document.getElementById("exerciseName");

    if (exerciseInput) {
        exerciseInput.addEventListener("change", updateSelectedExercise);
    }

    // Load the correct page functionality
    displayProgramDetails();
    loadProgramToBuilder();
    setupProgramLibrary();

});
