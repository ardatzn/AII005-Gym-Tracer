// Owner: Aseel
// Shared footer for ALL Gym Tracker pages
// Add <script src="footer.js"></script> just before </body> on every page


const REPO_URL = "https://github.com/ardatzn/AII005-Gym-Tracer";

const TEAM = [
  { name: "Judith", pages: "Home, Dashboard, Profile & Goals",                  github: "20225455-collab" },
  { name: "Aseel",  pages: "Muscle Map, Exercise Library, Exercise Details",    github: "asseeel" },
  { name: "Civan",  pages: "Program Library, Program Details, Program Builder", github: "SMAKEL7" },
  { name: "Ahmed",  pages: "My Programs, Active Workout, Workout History",      github: "AHMED89889689896786787878678" },
  { name: "Arda",   pages: "Muscle Analytics, Exercise Progress, Streak Calendar", github: "ardatzn" }
];

(function () {
  const GAP = 24; 

  const css = `
    .gt-footer { margin-top: ${GAP}px; padding: 10px 20px; background: var(--card, #1a1a1a); color: var(--muted, #a3a3a3);
      border-top: 3px solid var(--accent, #e11d2e); font-family: "Segoe UI", Helvetica, Arial, sans-serif; font-size: 0.75rem; line-height: 1.4; }
    .gt-footer-inner { max-width: 960px; margin: 0 auto; }
    .gt-footer-top { margin-bottom: 6px; color: var(--ink, #f4f4f4); }
    .gt-footer-top strong { color: var(--accent, #e11d2e); }
    .gt-footer ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 2px 18px; }
    .gt-footer li b { color: var(--ink, #f4f4f4); font-weight: 600; }
    .gt-footer a { color: var(--accent, #e11d2e); }
  `;

  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  const footer = document.createElement("footer");
  footer.className = "gt-footer";
  footer.innerHTML = `
    <div class="gt-footer-inner">
      <div class="gt-footer-top">
        <strong>Gym Tracer</strong> | AII005 Final Project |
        <a href="${REPO_URL}" target="_blank" rel="noopener">GitHub repository</a>
      </div>
      <ul>
        ${TEAM.map(m => `
          <li><b>${m.name}</b> (${m.pages})
            <a href="https://github.com/${m.github}" target="_blank" rel="noopener">@${m.github}</a></li>`).join("")}
      </ul>
    </div>`;
  document.body.appendChild(footer);

  function stickToBottom() {
    footer.style.marginTop = GAP + "px";
    const footerBottom = footer.getBoundingClientRect().bottom + window.scrollY;
    const extra = window.innerHeight - footerBottom;
    if (extra > 0) footer.style.marginTop = (GAP + extra) + "px";
  }
  stickToBottom();
  window.addEventListener("load", stickToBottom);   
  window.addEventListener("resize", stickToBottom);
})();