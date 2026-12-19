// Everyone uses these exact "id" and "muscleGroup" spellings
const EXERCISES = [
  { id: "bench-press", name: "Bench Press", muscleGroup: "Chest", equipment: "Barbell" },
  { id: "incline-db-press", name: "Incline Dumbbell Press", muscleGroup: "Chest", equipment: "Dumbbell" },
  { id: "push-up", name: "Push-Up", muscleGroup: "Chest", equipment: "Bodyweight" },
  { id: "cable-fly", name: "Cable Fly", muscleGroup: "Chest", equipment: "Cable" },

  { id: "deadlift", name: "Deadlift", muscleGroup: "Back", equipment: "Barbell" },
  { id: "pull-up", name: "Pull-Up", muscleGroup: "Back", equipment: "Bodyweight" },
  { id: "barbell-row", name: "Barbell Row", muscleGroup: "Back", equipment: "Barbell" },
  { id: "lat-pulldown", name: "Lat Pulldown", muscleGroup: "Back", equipment: "Cable" },

  { id: "overhead-press", name: "Overhead Press", muscleGroup: "Shoulders", equipment: "Barbell" },
  { id: "lateral-raise", name: "Lateral Raise", muscleGroup: "Shoulders", equipment: "Dumbbell" },

  { id: "barbell-curl", name: "Barbell Curl", muscleGroup: "Biceps", equipment: "Barbell" },
  { id: "hammer-curl", name: "Hammer Curl", muscleGroup: "Biceps", equipment: "Dumbbell" },

  { id: "tricep-pushdown", name: "Tricep Pushdown", muscleGroup: "Triceps", equipment: "Cable" },
  { id: "dips", name: "Dips", muscleGroup: "Triceps", equipment: "Bodyweight" },

  { id: "squat", name: "Back Squat", muscleGroup: "Legs", equipment: "Barbell" },
  { id: "leg-press", name: "Leg Press", muscleGroup: "Legs", equipment: "Machine" },
  { id: "lunges", name: "Walking Lunges", muscleGroup: "Legs", equipment: "Dumbbell" },

  { id: "hip-thrust", name: "Hip Thrust", muscleGroup: "Glutes", equipment: "Barbell" },

  { id: "plank", name: "Plank", muscleGroup: "Core", equipment: "Bodyweight" },
  { id: "cable-crunch", name: "Cable Crunch", muscleGroup: "Core", equipment: "Cable" }
];

const MUSCLE_GROUPS = ["Chest", "Back", "Shoulders", "Biceps", "Triceps", "Legs", "Glutes", "Core"];
const EQUIPMENT = ["Barbell", "Dumbbell", "Cable", "Machine", "Bodyweight"];
