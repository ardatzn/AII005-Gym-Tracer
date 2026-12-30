(function () {
  if (document.querySelector(".gt-footer")) return;
  const footer = document.createElement("footer");
  footer.className = "gt-footer";
  footer.innerHTML = '<div><span><strong>Gym Tracer</strong> · AII005 Internet Programming</span><span><a href="about.html">About Us</a> <a href="https://github.com/ardatzn/AII005-Gym-Tracer" target="_blank" rel="noopener">GitHub</a></span></div>';
  document.body.appendChild(footer);
})();
