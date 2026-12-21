//Everyone uses these exact "id" and "muscleGroup" spelling please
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

//How-to content for the Exercise Details page by exercise id
const DETAILS = {
  "bench-press": { steps: ["Lie flat on the bench with your feet on the floor.", "Lower the bar slowly to your mid-chest.", "Press the bar up until your arms are straight."], tip: "Keep your shoulder blades pulled back and down." },
  "incline-db-press": { steps: ["Set the bench to a slight incline and hold a dumbbell in each hand.", "Lower the weights to the sides of your upper chest.", "Press them up and bring them together at the top."], tip: "Keep the incline around 30 degrees to protect your shoulders." },
  "push-up": { steps: ["Place your hands slightly wider than your shoulders.", "Keep your body in a straight line and lower your chest to the floor.", "Push back up to the start."], tip: "Squeeze your core so your hips don't sag." },
  "cable-fly": { steps: ["Set the pulleys at chest height and hold a handle in each hand.", "With a slight bend in your elbows, bring your hands together in front of you.", "Open your arms slowly back to the start."], tip: "Think of hugging a tree." },
  "deadlift": { steps: ["Stand with the bar over your mid-foot and grip it just outside your legs.", "Keep your back flat and push the floor away to stand up.", "Lower the bar under control by pushing your hips back."], tip: "Keep the bar close to your legs the whole time." },
  "pull-up": { steps: ["Hang from the bar with your palms facing away.", "Pull your chest toward the bar.", "Lower yourself slowly until your arms are straight."], tip: "Start each rep by pulling your shoulders down." },
  "barbell-row": { steps: ["Hinge forward at the hips with a flat back, holding the bar.", "Pull the bar to your lower ribs.", "Lower it under control."], tip: "Don't use momentum from your lower back." },
  "lat-pulldown": { steps: ["Sit down and grip the bar wider than your shoulders.", "Pull the bar to your upper chest.", "Let it rise slowly back up."], tip: "Lead with your elbows, not your hands." },
  "overhead-press": { steps: ["Hold the bar at shoulder height with your elbows slightly in front.", "Press the bar straight overhead.", "Lower it back to your shoulders."], tip: "Squeeze your glutes to keep your back from arching." },
  "lateral-raise": { steps: ["Stand holding a dumbbell in each hand at your sides.", "Raise your arms out to the sides up to shoulder height.", "Lower them slowly."], tip: "Use a light weight and avoid swinging." },
  "barbell-curl": { steps: ["Stand holding the bar with your palms facing forward.", "Curl the bar up toward your shoulders.", "Lower it slowly."], tip: "Keep your elbows next to your body." },
  "hammer-curl": { steps: ["Hold a dumbbell in each hand with your palms facing each other.", "Curl the weights up toward your shoulders.", "Lower them slowly."], tip: "Don't let your shoulders roll forward." },
  "tricep-pushdown": { steps: ["Stand at a cable machine and grip the bar with your elbows at your sides.", "Push the bar down until your arms are straight.", "Let it rise back up slowly."], tip: "Only your forearms should move." },
  "dips": { steps: ["Support yourself on parallel bars with straight arms.", "Lower your body until your elbows reach about 90 degrees.", "Push back up."], tip: "Stay upright to focus on your triceps." },
  "squat": { steps: ["Rest the bar on your upper back and stand with your feet shoulder-width apart.", "Sit down and back until your thighs are parallel to the floor.", "Drive through your feet to stand up."], tip: "Keep your knees pointing the same way as your toes." },
  "leg-press": { steps: ["Sit in the machine with your feet shoulder-width apart on the platform.", "Lower the platform until your knees reach about 90 degrees.", "Press it away without locking your knees."], tip: "Keep your lower back flat against the seat." },
  "lunges": { steps: ["Hold a dumbbell in each hand and step forward.", "Lower until both knees are bent at 90 degrees.", "Push off and step into the next lunge."], tip: "Take a big enough step so your front knee stays over your ankle." },
  "hip-thrust": { steps: ["Sit with your upper back against a bench and the bar over your hips.", "Drive your hips up until your body is straight from shoulders to knees.", "Lower slowly."], tip: "Squeeze your glutes hard at the top." },
  "plank": { steps: ["Rest on your forearms and toes.", "Keep your body in one straight line.", "Hold the position while breathing steadily."], tip: "Don't let your hips drop or rise." },
  "cable-crunch": { steps: ["Kneel below a cable machine holding the rope beside your head.", "Curl your ribs toward your hips.", "Return slowly to the start."], tip: "Move your spine, not just your hips." }
};
