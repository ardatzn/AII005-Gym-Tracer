// Owner: Aseel
// // "Go back" button for Gym Tracker pages 
// Add this line to a page, just before footer.js, naming the page it should go back to:
//   <script src="back.js" data-to="map.html"></script>

(function () {
  const target = document.currentScript.dataset.to;
  if (!target) return;   // no target given, so no button

  const style = document.createElement("style");
  style.textContent = `
    .gt-back-bar { padding: 12px 20px 0; }
    .gt-back { font: inherit; font-size: 0.9rem; cursor: pointer; padding: 8px 14px; border-radius: 6px;
      color: var(--ink, #f4f4f4); background: var(--card, #1a1a1a); border: 1px solid var(--line, #333); }
    .gt-back:hover { border-color: var(--accent, #e11d2e); color: var(--accent, #e11d2e); }
    .gt-back:focus-visible { outline: 3px solid var(--accent, #e11d2e); outline-offset: 2px; }
  `;
  document.head.appendChild(style);

  const bar = document.createElement("div");
  bar.className = "gt-back-bar";
  bar.innerHTML = '<button type="button" class="gt-back">&larr; Go back</button>';
  bar.firstChild.addEventListener("click", () => { location.href = target; });
  document.body.insertBefore(bar, document.body.firstChild);
})();