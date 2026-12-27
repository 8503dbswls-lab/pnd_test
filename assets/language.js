/* Static language routing works at a GitHub project path or a custom-domain root. */
(function () {
  "use strict";
  const script = document.currentScript;
  if (!script) return;

  const root = new URL("../", script.src);
  const pages = new Set([
    "index.html", "company.html", "vision.html", "company-profile.html",
    "certifications.html", "clients.html", "products.html", "air-shower.html",
    "hepa-box.html", "catalog-equipment.html", "pass-box.html", "filter-units.html", "cleanroom.html", "speed-door.html",
    "hygiene.html", "location.html", "cases.html", "contact.html", "support.html",
    "404.html"
  ]);
  const locale = document.documentElement.lang === "en" ? "en" : "ko";
  const relativePath = location.pathname.startsWith(root.pathname)
    ? location.pathname.slice(root.pathname.length) : "";
  const filename = document.documentElement.dataset.pageName
    || relativePath.replace(/^en\//, "") || "index.html";
  const pageName = pages.has(filename) ? filename : "404.html";
  const storageKey = "pnd.language:" + root.pathname;

  function urlFor(language, options = {}) {
    const path = (language === "en" ? "en/" : "") + pageName;
    const url = new URL(path, root);
    url.search = location.search;
    url.hash = location.hash;
    url.searchParams.delete("lang");
    if (options.explicit) url.searchParams.set("lang", language === "en" ? "en" : "ko");
    return url;
  }

  function remember(language) {
    if (language !== "ko" && language !== "en") return false;
    try {
      localStorage.setItem(storageKey, language);
      return localStorage.getItem(storageKey) === language;
    } catch (_) { return false; }
  }

  window.PNDLanguage = Object.freeze({ locale, pageName, root: root.href, urlFor, remember });

  // Restore the choice on the neutral home entry. Explicit page URLs keep their language.
  let preferred = null;
  try { preferred = localStorage.getItem(storageKey); } catch (_) { /* Korean remains the default. */ }
  const isHomeEntry = locale === "ko" && pageName === "index.html"
    && (relativePath === "" || relativePath === "index.html");
  const explicit = new URLSearchParams(location.search).get("lang");
  if (explicit === "ko" || explicit === "en") {
    const saved = remember(explicit);
    if (explicit !== locale) {
      location.replace(urlFor(explicit, { explicit: true }).href);
    } else if (saved) {
      // If saving is blocked, keep the explicit URL so a refresh cannot reverse the choice.
      const cleanURL = new URL(location.href);
      cleanURL.searchParams.delete("lang");
      try { history.replaceState(history.state, "", cleanURL.href); } catch (_) { /* Explicit URLs are also valid. */ }
    }
  } else if (isHomeEntry && preferred === "en") {
    location.replace(urlFor("en").href);
  }
})();
