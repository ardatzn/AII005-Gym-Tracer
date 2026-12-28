(() => {
  const faviconHref =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect x='4' y='4' width='56' height='56' rx='14' fill='%23111111' stroke='%23e50914' stroke-width='4'/%3E%3Crect x='11' y='22' width='5' height='20' rx='2' fill='%23ffffff'/%3E%3Crect x='18' y='16' width='5' height='32' rx='2' fill='%23ffffff'/%3E%3Crect x='41' y='16' width='5' height='32' rx='2' fill='%23ffffff'/%3E%3Crect x='48' y='22' width='5' height='20' rx='2' fill='%23ffffff'/%3E%3Cpath d='M23 32h4l3-8 4 16 3-8h4' fill='none' stroke='%23e50914' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E";

  const svgMarkup = (cls) => `
    <svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="#111111" stroke="#e50914" stroke-width="4" />
      <rect x="11" y="22" width="5" height="20" rx="2" fill="#ffffff" />
      <rect x="18" y="16" width="5" height="32" rx="2" fill="#ffffff" />
      <rect x="41" y="16" width="5" height="32" rx="2" fill="#ffffff" />
      <rect x="48" y="22" width="5" height="20" rx="2" fill="#ffffff" />
      <path d="M23 32h4l3-8 4 16 3-8h4" fill="none" stroke="#e50914" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
    </svg>`;
  if (!document.querySelector("link[rel*='icon']")) {
    const link = document.createElement("link");
    link.rel = "icon";
    link.type = "image/svg+xml";
    link.href = faviconHref;
    document.head.appendChild(link);
  }
  if (!document.getElementById("gt-logo-styles")) {
    const style = document.createElement("style");
    style.id = "gt-logo-styles";
    style.textContent = `
      .gt-loader { position: fixed; inset: 0; z-index: 9999; background: #0d0d0d; display: grid; place-items: center; transition: opacity 0.3s ease, visibility 0.3s ease; }
      .gt-loader.gt-hidden { opacity: 0; visibility: hidden; pointer-events: none; }
      .gt-loader-wrap { position: relative; width: 78px; height: 78px; display: grid; place-items: center; }
      .gt-loader-ring { position: absolute; inset: 0; border-radius: 50%; border: 3px solid #262626; border-top-color: #e50914; animation: gt-spin 0.8s linear infinite; }
      .gt-loader-logo { width: 40px; height: 40px; display: block; }
      @keyframes gt-spin { to { transform: rotate(360deg); } }
      .gt-logo { display: inline-flex; align-items: center; gap: 10px; font-weight: bold; letter-spacing: 1.5px; color: inherit; text-decoration: none; }
      .gt-site-logo { width: 30px; height: 30px; display: block; flex-shrink: 0; }
    `;
    document.head.appendChild(style);
  }
  const mount = () => {
    const skipLoader = document.currentScript?.hasAttribute("data-no-loader");

    if (!skipLoader && !document.getElementById("gt-page-loader") && !document.getElementById("page-loader")) {
      const loader = document.createElement("div");
      loader.id = "gt-page-loader";
      loader.className = "gt-loader";
      loader.setAttribute("aria-hidden", "true");
      loader.innerHTML = `<div class="gt-loader-wrap"><div class="gt-loader-ring"></div>${svgMarkup("gt-loader-logo")}</div>`;
      document.body.prepend(loader);

      const hide = () => loader.classList.add("gt-hidden");
      if (document.readyState === "complete") setTimeout(hide, 250);
      else window.addEventListener("load", () => setTimeout(hide, 250), { once: true });
      setTimeout(hide, 1500);
    }

    document.querySelectorAll(".gt-logo").forEach((el) => {
      if (el.dataset.gtMounted) return;
      el.dataset.gtMounted = "1";
      const iconOnly = el.hasAttribute("data-icon-only");
      el.innerHTML = `${svgMarkup("gt-site-logo")}${iconOnly ? "" : "<span>GYM TRACER</span>"}`;
    });
  };
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount, { once: true });
})();