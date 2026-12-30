(function () {
  const menu = document.getElementById("gt-navbar");
  if (!menu) return;
  document.body.insertBefore(menu, document.body.firstChild);

  const links = [
    ["Home", "index.html"],
    ["Dashboard", "dashboard.html"],
    ["Profile &amp; Goals", "profile.html"],
    ["Muscle Map", "map.html"],
    ["Exercises", "exercises.html"],
    ["Programs", "programs.html"],
    ["Program Builder", "builder.html"],
    ["My Programs", "my-programs.html"],
    ["Active Workout", "active-workout.html"],
    ["History", "History.html"],
    ["Muscle Analytics", "muscles.html"],
    ["Exercise Progress", "progress.html"],
    ["Streak Calendar", "streak.html"],
    ["About Us", "about.html"]
  ];

  const current = location.pathname.split("/").pop() || "index.html";
  const active = current === "exercise.html" ? "exercises.html" :
    current === "program.html" ? "programs.html" : current;

  menu.innerHTML = '<nav class="gt-navbar" aria-label="Main navigation">' +
    '<a class="gt-nav-brand" href="index.html"><img src="logo.svg" alt="" width="34" height="34"><span>GYM TRACER</span></a>' +
    '<div class="gt-nav-links">' +
    links.map(function (item) {
      return '<a href="' + item[1] + '"' +
        (active === item[1] ? ' aria-current="page"' : '') + '>' + item[0] + '</a>';
    }).join("") +
    '<details class="gt-quick-start"><summary>Quick Start</summary>' +
    '<div><a href="active-workout.html?id=1">Push</a><a href="active-workout.html?id=2">Pull</a><a href="active-workout.html?id=3">Legs</a></div>' +
    '</details></div></nav>';
})();
