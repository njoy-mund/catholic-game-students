// Single source of truth for the shared top section pill bar across all main pages.
// To add, rename, or reorder a section pill everywhere, edit SECTION_LINKS here.
const SECTION_LINKS = [
  { href: "index.html", icon: "🎮", title: "Games", homeHref: "#games-section" },
  { href: "prayers.html", icon: "🙏", title: "Prayers" },
  { href: "catholic-bible.html", icon: "📖", title: "Catholic Bible" },
  { href: "rosary.html", icon: "📿", title: "Rosary" },
  { href: "adoration.html", icon: "🕯️", title: "Live Adoration" },
  { href: "miracles.html", icon: "🍞", title: "Miracles", extraClass: "hub-card-miracles" },
  { href: "catholic-help.html", icon: "✝️", title: "Catholic Guide" },
];

function getCurrentPageFile() {
  const file = window.location.pathname.split("/").pop();
  return file || "index.html";
}

function renderSectionHub() {
  const nav = document.querySelector(".section-hub");
  if (!nav || nav.dataset.rendered === "true") return Boolean(nav);

  const currentFile = getCurrentPageFile();
  const isHome = currentFile === "index.html";
  const fragment = document.createDocumentFragment();

  for (const item of SECTION_LINKS) {
    const isActive = item.href === currentFile;
    const link = document.createElement("a");
    link.href = isHome && item.homeHref ? item.homeHref : item.href;

    const classes = ["hub-card"];
    if (isActive) {
      classes.push("hub-card-active");
      link.setAttribute("aria-current", "page");
    } else if (item.extraClass) {
      classes.push(item.extraClass);
    }
    link.className = classes.join(" ");

    const iconSpan = document.createElement("span");
    iconSpan.className = "hub-icon";
    iconSpan.textContent = item.icon;

    const titleSpan = document.createElement("span");
    titleSpan.className = "hub-title";
    titleSpan.textContent = item.title;

    link.append(iconSpan, titleSpan);
    fragment.appendChild(link);
  }

  nav.replaceChildren(fragment);
  nav.dataset.rendered = "true";
  return true;
}

function injectBackToHubButton() {
  if (document.querySelector(".section-hub") || document.querySelector(".back-to-hub-btn")) {
    return;
  }

  const isSubfolder = window.location.pathname.includes("/special-game-1/");
  const homePath = isSubfolder ? "../index.html" : "index.html";

  const backBtn = document.createElement("a");
  backBtn.href = homePath;
  backBtn.className = "back-to-hub-btn";
  backBtn.textContent = "← All Games";

  document.body.appendChild(backBtn);
}

function loadTracker() {
  if (document.querySelector('script[data-csg-track]')) return;
  const s = document.createElement("script");
  s.src = (window.location.pathname.includes("/special-game-1/") ? "../" : "") + "track.js";
  s.defer = true;
  s.dataset.csgTrack = "1";
  document.head.appendChild(s);
}

function initSharedNav() {
  renderSectionHub();
  injectBackToHubButton();
  loadTracker();
}

if (document.readyState === "loading") {
  // Render immediately if .section-hub is already parsed; otherwise wait for DOMContentLoaded
  renderSectionHub();
  document.addEventListener("DOMContentLoaded", initSharedNav);
} else {
  initSharedNav();
}
