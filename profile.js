const profileFields = ["username", "age", "fitnessLevel", "weeklyGoal"];
try {
  const profile = JSON.parse(localStorage.getItem("gymTracerProfile") || "{}");
  profileFields.forEach(id => document.getElementById(id).value = profile[id] || "");
  document.getElementById("weeklyGoal").value = localStorage.getItem("weeklyGoal") || 3;
} catch {}
function saveGoal() {
  const profile = {};
  profileFields.forEach(id => profile[id] = document.getElementById(id).value.trim());
  const goal = Number(profile.weeklyGoal);
  const age = Number(profile.age);
  const message = document.getElementById("message");
  if (!Number.isInteger(goal) || goal < 1 || goal > 7 || (profile.age && (!Number.isInteger(age) || age < 1 || age > 120))) {
    message.textContent = "Enter a weekly goal from 1 to 7 and a valid age.";
    return;
  }
  localStorage.setItem("gymTracerProfile", JSON.stringify(profile));
  localStorage.setItem("weeklyGoal", String(goal));
  message.textContent = "Profile and goals saved.";
}
