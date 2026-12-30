(function () {
  const menu = document.getElementById("gt-navbar");
  if (!menu) return;
  document.body.prepend(menu);
  const current = location.pathname.split("/").pop() || "index.html";
  const active = current === "exercise.html" ? "exercises.html" : current === "program.html" ? "programs.html" : current;
  const groups = [
    ["Home", "index.html"], ["Dashboard", "dashboard.html"],
    ["Exercises", [["Exercise Library", "exercises.html"], ["Muscle Map", "map.html"]]],
    ["Programs", [["Program Library", "programs.html"], ["Program Builder", "builder.html"], ["My Programs", "my-programs.html"]]],
    ["Workouts", [["Active Workout", "active-workout.html"], ["Workout History", "History.html"], ["Quick Start: Push", "active-workout.html?id=1"], ["Quick Start: Pull", "active-workout.html?id=2"], ["Quick Start: Legs", "active-workout.html?id=3"]]],
    ["Progress", [["Muscle Analytics", "muscles.html"], ["Exercise Progress", "progress.html"], ["Streak Calendar", "streak.html"]]],
    ["Profile", "profile.html"], ["About Us", "about.html"]
  ];
  function link(label, url) {
    return '<a href="' + url + '"' + (active === url ? ' aria-current="page"' : '') + '>' + label + '</a>';
  }
  menu.innerHTML = '<nav class="gt-navbar" aria-label="Main navigation"><a class="gt-nav-brand" href="index.html"><img src="logo.svg" alt="" width="34" height="34"><span>GYM TRACER</span></a><button type="button" class="gt-menu-toggle" aria-expanded="false" aria-controls="gt-nav-links">Menu ☰</button><div class="gt-nav-links" id="gt-nav-links">' +
    groups.map(function (group) {
      if (typeof group[1] === "string") return link(group[0], group[1]);
      return '<details class="gt-dropdown' + (group[1].some(item => item[1] === active) ? ' gt-active' : '') + '"><summary>' + group[0] + '</summary><div>' + group[1].map(item => link(item[0], item[1])).join("") + '</div></details>';
    }).join("") + '</div></nav>';
  const toggle = menu.querySelector(".gt-menu-toggle");
  toggle.addEventListener("click", function () {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("gt-menu-open", open);
  });
  const dropdowns = menu.querySelectorAll("details");
  dropdowns.forEach(item => item.addEventListener("toggle", () => {
    if (item.open) dropdowns.forEach(other => { if (other !== item) other.open = false; });
  }));
  document.addEventListener("click", event => {
    if (!menu.contains(event.target)) dropdowns.forEach(item => item.open = false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") dropdowns.forEach(item => item.open = false);
  });
})();
