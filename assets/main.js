const page = document.body.dataset.page || "home";
const isEnglish = document.documentElement.lang === "en";
const localText = (ko, en) => isEnglish ? en : ko;
const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[character]));
const language = window.PNDLanguage;
const assetPrefix = isEnglish ? "../assets/" : "assets/";
const phoneNumber = localText("010-5020-9533", "+82-10-5020-9533");
const phoneHref = localText("tel:01050209533", "tel:+821050209533");
const phoneNotice = localText("전화 문의 시 ‘홈페이지를 보고 연락드렸습니다’라고 말씀해 주시면 더 빠른 상담이 가능합니다.", "When calling, please mention that you found us through our website so we can assist you more quickly.");
const navItems = [
  { key: "company", en: "COMPANY", label: localText("회사소개", "Company"), subtitle: localText("회사소개", "About P&D"), href: "company.html", children: [
    [localText("회사소개", "About P&D"), "company.html"],
    [localText("특허 및 인증", "Patents & Certifications"), "certifications.html"],
    [localText("고객사", "Clients & Partners"), "clients.html"]
  ]},
  { key: "products", en: "PRODUCTS", label: localText("제품소개", "Products"), subtitle: localText("제품소개", "Our products"), href: "products.html", children: [
    [localText("에어샤워기", "Air Showers"), "air-shower.html"],
    [localText("헤파박스", "HEPA Boxes"), "hepa-box.html"],
    [localText("패스박스", "Pass Boxes"), "pass-box.html"],
    [localText("필터 유닛", "Filter Units"), "filter-units.html"],
    [localText("클린룸 장비", "Cleanroom Equipment"), "cleanroom.html"],
    [localText("산업용 도어", "Industrial Doors"), "speed-door.html"],
    [localText("위생 설비", "Hygiene Equipment"), "hygiene.html"],
    [localText("기타 설비 자료", "Other Equipment Resources"), "catalog-equipment.html"],
    [localText("제품자료 다운로드", "Product Downloads"), "products.html#catalogs"]
  ]},
  { key: "location", en: "LOCATION", label: localText("오시는 길", "Location"), subtitle: localText("오시는 길", "Find us"), href: "location.html", children: [] },
  { key: "cases", en: "PROJECTS", label: localText("제작·설치사례", "Projects"), subtitle: localText("제작·설치사례", "Project stories"), href: "cases.html", children: [] },
  { key: "contact", en: "SUPPORT", label: localText("고객지원", "Support"), subtitle: localText("고객지원", "Contact us"), href: "contact.html", children: [
    [localText("견적·기술 문의", "Quotes & Technical Enquiries"), "contact.html"],
    [localText("사용설명서·유지관리", "Manuals & Support"), "support.html#manuals"]
  ]}
];
const brand = `<a class="brand" href="index.html" aria-label="${localText("피엔디산업 홈", "P&D INDUSTRY home")}"><img src="${assetPrefix}images/logo.png" alt="P&D INDUSTRY" width="85" height="68"></a>`;
const currentFile = document.body.dataset.pageName || "index.html";
const languageHref = target => language ? language.urlFor(target, { explicit: true }).href
  : (target === "en" ? (isEnglish ? "" : "en/") : (isEnglish ? "../" : "")) + currentFile;
const languageSwitch = `<div class="language-switch" data-language="${isEnglish ? "en" : "ko"}" role="group" aria-label="${localText("언어 선택", "Choose language")}">
  <a href="${escapeHTML(languageHref("ko"))}" data-language-target="ko" lang="ko" hreflang="ko" aria-label="한국어"${!isEnglish ? ' aria-current="true"' : ""}>KO</a>
  <a href="${escapeHTML(languageHref("en"))}" data-language-target="en" lang="en" hreflang="en" aria-label="English"${isEnglish ? ' aria-current="true"' : ""}>EN</a>
</div>`;

const header = document.querySelector("[data-site-header]");
if (header) {
  header.innerHTML = `
    <a class="skip-link" href="#main">${localText("본문 바로가기", "Skip to content")}</a>
    <header class="site-header">
      <div class="container header-inner">
        ${brand}
        <nav class="desktop-nav" aria-label="${localText("주 메뉴", "Main navigation")}">
          ${navItems.map(item => `<div class="nav-item" data-menu-key="${item.key}"><a href="${item.href}" class="nav-link ${page === item.key || (page === "notices" && item.key === "contact") ? "active" : ""}"${item.children.length ? ' aria-expanded="false" aria-controls="mega-all"' : ""}>${item.en}<span>${escapeHTML(item.subtitle)}</span></a>${item.children.length ? `<button type="button" class="nav-submenu-toggle" data-label-closed="${escapeHTML(localText(item.label + " 하위 메뉴 펼치기", "Show " + item.label.toLowerCase() + " submenu"))}" data-label-open="${escapeHTML(localText(item.label + " 하위 메뉴 접기", "Hide " + item.label.toLowerCase() + " submenu"))}" aria-label="${escapeHTML(localText(item.label + " 하위 메뉴 펼치기", "Show " + item.label.toLowerCase() + " submenu"))}" aria-expanded="false" aria-controls="mega-all"><span aria-hidden="true">⌄</span></button>` : ""}</div>`).join("")}
          <div class="mega-menu mega-all" id="mega-all"><div class="container all-menu-inner">${navItems.map(item => `<section class="all-menu-column" data-menu-key="${item.key}" aria-label="${escapeHTML(item.label)}"><h2><a href="${item.href}"><small>${item.en}</small>${escapeHTML(item.label)}</a></h2>${item.children.length ? `<ul>${item.children.map(([label, href]) => `<li><a href="${href}">${escapeHTML(label)}</a></li>`).join("")}</ul>` : ""}</section>`).join("")}</div></div>
        </nav>
        <div class="header-actions">
          <a class="header-cta" href="contact.html">${localText("견적·기술 문의", "Contact us")}</a>
          ${languageSwitch}
          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="${localText("메뉴 열기", "Open menu")}"><span></span></button>
        </div>
      </div>
    </header>
    <nav class="mobile-nav" id="mobile-nav" aria-hidden="true" aria-label="${localText("모바일 메뉴", "Mobile navigation")}">
      ${navItems.map(item => `<div class="mobile-nav-group${item.children.length ? "" : " mobile-nav-direct"}"><div class="mobile-nav-heading"><a class="mobile-category-link" href="${item.href}"><span><b>${item.en}</b>${escapeHTML(item.subtitle)}</span>${item.children.length ? "" : '<span class="mobile-direct-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24" focusable="false"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span>'}</a>${item.children.length ? `<button type="button" class="mobile-submenu-toggle" data-label-closed="${escapeHTML(localText(item.label + " 하위 메뉴 펼치기", "Show " + item.label.toLowerCase() + " submenu"))}" data-label-open="${escapeHTML(localText(item.label + " 하위 메뉴 접기", "Hide " + item.label.toLowerCase() + " submenu"))}" aria-label="${escapeHTML(localText(item.label + " 하위 메뉴 펼치기", "Show " + item.label.toLowerCase() + " submenu"))}" aria-expanded="false" aria-controls="mobile-${item.key}"><i aria-hidden="true">＋</i></button>` : ""}</div>${item.children.length ? `<div class="mobile-submenu" id="mobile-${item.key}">${item.children.map(([label, href]) => `<a href="${href}">${escapeHTML(label)}<span aria-hidden="true">→</span></a>`).join("")}</div>` : ""}</div>`).join("")}
    </nav>`;
}

const footer = document.querySelector("[data-site-footer]");
if (footer) footer.innerHTML = `<footer class="site-footer"><div class="container footer-main"><div class="footer-brand">${brand}<p>${localText("클린룸 및 공기조화 설비 전문 제조기업", "Specialist manufacturer of cleanroom and HVAC equipment")}</p></div><nav class="footer-nav" aria-label="${localText("하단 메뉴", "Footer navigation")}">${navItems.map(item => `<a href="${item.href}">${escapeHTML(item.label)}</a>`).join("")}<a href="${phoneHref}">${phoneNumber}</a></nav></div><div class="container"><p class="footer-call-note">${escapeHTML(phoneNotice)}</p></div><div class="container footer-meta"><p>${localText("㈜피엔디산업 · 대표 박은영", "P&D INDUSTRY Co., Ltd. · CEO Park Eun-young")}</p><p>${localText("경기도 화성시 팔탄면 율암길 164-8", "164-8 Yuram-gil, Paltan-myeon, Hwaseong-si, Gyeonggi-do, Republic of Korea")}</p><p>TEL <a href="${phoneHref}">${phoneNumber}</a> · FAX ${localText("031-352-1249", "+82-31-352-1249")}</p><p>© <span data-year></span> P&D INDUSTRY. All rights reserved.</p></div></footer>`;
document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

const languageLinks = [...document.querySelectorAll("[data-language-target]")];
let languageNavigationTimer;
function refreshLanguageLinks() {
  languageLinks.forEach(link => { link.href = languageHref(link.dataset.languageTarget); });
}
languageLinks.forEach(link => {
  link.addEventListener("click", event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const target = link.dataset.languageTarget;
    if (language) language.remember(target);
    clearTimeout(languageNavigationTimer);
    event.preventDefault();
    link.closest(".language-switch").dataset.language = target;
    if (target === (isEnglish ? "en" : "ko")) return;
    const destination = languageHref(target);
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 160;
    languageNavigationTimer = setTimeout(() => location.assign(destination), delay);
  });
});
window.addEventListener("hashchange", refreshLanguageLinks);
window.addEventListener("popstate", refreshLanguageLinks);
window.addEventListener("pageshow", () => {
  clearTimeout(languageNavigationTimer);
  document.querySelectorAll(".language-switch").forEach(group => { group.dataset.language = isEnglish ? "en" : "ko"; });
  refreshLanguageLinks();
});

const toggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");
const mobileSubmenuButtons = [...document.querySelectorAll(".mobile-submenu-toggle")];
function setMobileSubmenu(button, open) {
  button.setAttribute("aria-expanded", String(open));
  button.setAttribute("aria-label", open ? button.dataset.labelOpen : button.dataset.labelClosed);
  button.closest(".mobile-nav-group").classList.toggle("open", open);
}
if (toggle && mobileNav) {
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    if (!open) { closeMobileMenu({ restoreFocus: true }); return; }
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", localText("메뉴 닫기", "Close menu"));
    mobileNav.setAttribute("aria-hidden", "false");
    mobileNav.classList.add("open");
    document.body.classList.add("menu-open");
  });
}

mobileSubmenuButtons.forEach(button => {
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") === "true";
    mobileSubmenuButtons.forEach(item => setMobileSubmenu(item, item === button && !open));
  });
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0, rootMargin: "0px 0px -25px 0px" });
  document.documentElement.classList.add("motion-ready");
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// Shared disclosure navigation: pointer, keyboard and touch.
const desktopItems = [...document.querySelectorAll(".nav-item")];
const desktopNav = document.querySelector(".desktop-nav");
const desktopPanel = document.querySelector("#mega-all");
let desktopFocusRequest = 0;
let desktopMenuTrigger = null;
function setDesktopExpanded(item, open) {
  item.querySelectorAll(".nav-link[aria-controls], .nav-submenu-toggle").forEach(trigger => {
    trigger.setAttribute("aria-expanded", String(open));
    if (trigger.classList.contains("nav-submenu-toggle")) {
      trigger.setAttribute("aria-label", open ? trigger.dataset.labelOpen : trigger.dataset.labelClosed);
    }
  });
}
function closeDesktopMenus() {
  cancelAnimationFrame(desktopFocusRequest);
  desktopFocusRequest = 0;
  desktopMenuTrigger = null;
  if (desktopNav) desktopNav.classList.remove("all-open");
  desktopItems.forEach(item => {
    item.classList.remove("is-open");
    setDesktopExpanded(item, false);
  });
}
function openDesktopMenu(item, trigger = item.querySelector(".nav-link")) {
  if (!desktopNav || !desktopPanel || !item.querySelector(".nav-link[aria-controls]")) return false;
  desktopMenuTrigger = trigger;
  desktopNav.classList.add("all-open");
  desktopItems.forEach(other => {
    other.classList.toggle("is-open", other === item);
    setDesktopExpanded(other, true);
  });
  return true;
}
desktopItems.forEach(item => {
  const button = item.querySelector(".nav-link");
  const disclosure = item.querySelector(".nav-submenu-toggle");
  const hasChildren = button.hasAttribute("aria-controls");
  button.addEventListener("click", closeDesktopMenus);
  button.addEventListener("pointerenter", event => {
    if (event.pointerType !== "mouse") return;
    if (hasChildren) openDesktopMenu(item);
    else closeDesktopMenus();
  });
  if (!hasChildren) {
    button.addEventListener("focus", closeDesktopMenus);
    return;
  }
  // A separate native button makes the disclosure available to touch and to
  // Enter/Space while the category link continues to navigate normally.
  disclosure.addEventListener("click", () => {
    if (desktopNav.classList.contains("all-open")) closeDesktopMenus();
    else openDesktopMenu(item, disclosure);
  });
  const openWithKeyboard = event => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      const trigger = event.currentTarget;
      if (!openDesktopMenu(item, trigger)) return;
      const firstLink = desktopPanel.querySelector(`[data-menu-key="${item.dataset.menuKey}"] li a`);
      if (!firstLink) return;
      cancelAnimationFrame(desktopFocusRequest);
      // Resolve the newly visible menu before scheduling focus. The stylesheet
      // deliberately animates opacity/transform, never visibility itself.
      // A lone rAF can otherwise run before a visibility transition starts.
      desktopPanel.getBoundingClientRect();
      desktopFocusRequest = requestAnimationFrame(() => {
        desktopFocusRequest = 0;
        if (desktopNav.classList.contains("all-open") && document.activeElement === trigger) firstLink.focus({ preventScroll: true });
      });
    }
  };
  button.addEventListener("keydown", openWithKeyboard);
  disclosure.addEventListener("keydown", openWithKeyboard);
});
if (desktopNav) {
  desktopNav.addEventListener("focusout", event => {
    if (!desktopNav.contains(event.relatedTarget)) closeDesktopMenus();
  });
  desktopNav.querySelectorAll(".all-menu-column a").forEach(link => link.addEventListener("click", closeDesktopMenus));
}
const siteHeader = document.querySelector(".site-header");
if (siteHeader) siteHeader.addEventListener("pointerleave", event => {
  if (event.pointerType === "mouse" && (!desktopPanel || !desktopPanel.contains(document.activeElement))) closeDesktopMenus();
});
document.addEventListener("click", event => {
  if (!event.target.closest(".desktop-nav")) closeDesktopMenus();
});
function closeMobileMenu(options = {}) {
  if (!toggle || !mobileNav) return;
  if (options.restoreFocus === true || mobileNav.contains(document.activeElement)) {
    const destination = toggle.getClientRects().length ? toggle : document.querySelector(".site-header .brand");
    if (destination) destination.focus({ preventScroll: true });
  }
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", localText("메뉴 열기", "Open menu"));
  mobileNav.setAttribute("aria-hidden", "true");
  mobileNav.classList.remove("open");
  document.body.classList.remove("menu-open");
  mobileSubmenuButtons.forEach(button => setMobileSubmenu(button, false));
}
document.querySelectorAll(".mobile-submenu a, .mobile-category-link").forEach(link => link.addEventListener("click", closeMobileMenu));
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  const openItem = document.querySelector(".nav-item.is-open");
  if (openItem) (desktopMenuTrigger || openItem.querySelector(".nav-link")).focus({ preventScroll: true });
  closeDesktopMenus();
  if (mobileNav && mobileNav.classList.contains("open")) {
    closeMobileMenu({ restoreFocus: true });
  }
});
window.matchMedia("(min-width: 901px)").addEventListener("change", () => {
  closeMobileMenu();
  closeDesktopMenus();
});
document.querySelectorAll('.detail-nav a[href^="#"]').forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll('.detail-nav a[href^="#"]').forEach(item => item.removeAttribute("aria-current"));
    link.setAttribute("aria-current", "location");
  });
});

// Keep the active product tab visible without changing the page's vertical
// position. Recheck after font loading and layout changes on narrow screens.
const productNavs = [...document.querySelectorAll(".product-page-nav .detail-nav-inner")];
let productNavRevealRequest = 0;
function revealCurrentProductTab() {
  productNavRevealRequest = 0;
  productNavs.forEach(nav => {
    const current = nav.querySelector('a[aria-current="page"]');
    const maxScroll = nav.scrollWidth - nav.clientWidth;
    if (!current || maxScroll <= 0) return;
    const navRect = nav.getBoundingClientRect();
    const currentRect = current.getBoundingClientRect();
    const left = navRect.left + nav.clientLeft;
    const right = left + nav.clientWidth;
    const delta = currentRect.left < left ? currentRect.left - left
      : currentRect.right > right ? currentRect.right - right : 0;
    if (delta) nav.scrollLeft = Math.max(0, Math.min(maxScroll, nav.scrollLeft + delta));
  });
}
function scheduleProductTabReveal() {
  cancelAnimationFrame(productNavRevealRequest);
  productNavRevealRequest = requestAnimationFrame(revealCurrentProductTab);
}
if (productNavs.length) {
  scheduleProductTabReveal();
  window.addEventListener("resize", scheduleProductTabReveal);
  if (document.fonts) document.fonts.ready.then(scheduleProductTabReveal);
}

// Mark current section and make deep links into scope disclosures usable.
function revealHashTarget() {
  const hash = location.hash.slice(1);
  if (!hash) return;
  const target = document.getElementById(hash);
  if (target && target.matches("details")) target.open = true;
}
revealHashTarget();
window.addEventListener("hashchange", revealHashTarget);
const sectionLinks = [...document.querySelectorAll(".detail-nav a[href^='#']")];
if ("IntersectionObserver" in window && sectionLinks.length) {
  const activeObserver = new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting).forEach(entry => {
      sectionLinks.forEach(link => {
        if (link.hash === "#" + entry.target.id) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-145px 0px -55% 0px", threshold: 0 });
  sectionLinks.forEach(link => {
    const target = document.querySelector(link.hash);
    if (target) activeObserver.observe(target);
  });
}
document.addEventListener("keydown", event => {
  if (event.key !== "Tab" || !mobileNav || !mobileNav.classList.contains("open")) return;
  const focusable = [...languageLinks, toggle, ...mobileNav.querySelectorAll("button, a")].filter(el => el.getClientRects().length);
  const first = focusable[0], last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
});


// Home-only restrained motion, with explicit pause and reduced-motion support.
const homeSlider = document.querySelector(".hp-banner-slider");
if (homeSlider) {
  const track = homeSlider.querySelector(".hp-banner-track");
  const slides = [...track.children];
  const clone = slides[0].cloneNode(true);
  clone.setAttribute("aria-hidden", "true");
  track.appendChild(clone);
  const dots = [...homeSlider.querySelectorAll("[data-slide]")];
  const pause = homeSlider.querySelector(".hp-slide-pause");
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  let current = 0, timer = null, resetTimer = null, paused = motionPreference.matches, inView = true, moving = false;
  function label() { pause.textContent = paused ? localText("자동 재생 시작", "Play slideshow") : localText("자동 재생 정지", "Pause slideshow"); }
  function normalize() {
    clearTimeout(resetTimer);
    if (current === slides.length) {
      track.style.transition = "none";
      current = 0;
      track.style.transform = "translateX(0)";
    }
    moving = false;
  }
  function show(index) {
    if (moving) normalize();
    current = index;
    track.style.transition = motionPreference.matches ? "none" : "transform 850ms cubic-bezier(.22,.61,.36,1)";
    void track.offsetWidth;
    track.style.transform = "translateX(-" + current * 100 + "%)";
    const logical = current % slides.length;
    slides.forEach((slide, i) => slide.setAttribute("aria-hidden", String(i !== logical)));
    dots.forEach((dot, i) => dot.setAttribute("aria-pressed", String(i === logical)));
    homeSlider.querySelector(".hp-slide-count").textContent = String(logical + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2,"0");
    moving = true;
    resetTimer = setTimeout(normalize, motionPreference.matches ? 0 : 870);
  }
  function schedule() {
    clearTimeout(timer);
    if (paused || !inView || document.hidden) return;
    timer = setTimeout(() => { show(current + 1); schedule(); }, 3500);
  }
  homeSlider.querySelector(".hp-slider-controls").hidden = false;
  dots.forEach((dot, i) => dot.addEventListener("click", () => { show(i); paused = true; label(); schedule(); }));
  pause.addEventListener("click", () => { paused = !paused; label(); schedule(); });
  // Pause when navigating into the content; explicit Play can keep button focus.
  homeSlider.addEventListener("focusin", event => {
    if (event.target === pause) return;
    paused = true;
    label();
    schedule();
  });
  document.addEventListener("visibilitychange", schedule);
  motionPreference.addEventListener("change", () => { paused = motionPreference.matches; label(); schedule(); });
  if ("IntersectionObserver" in window) new IntersectionObserver(entries => { inView = entries[0].isIntersecting; schedule(); }, {threshold: .15}).observe(homeSlider);
  label();
  schedule();
}
const homeMotionTargets = document.querySelectorAll(".home-premium .hp-section-head, .home-premium .hp-business-card, .home-premium .hp-engineering-intro, .home-premium .hp-steps li, .home-premium .hp-cert-grid article, .home-premium .hp-contact-inner");
const homeReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if ("IntersectionObserver" in window && !homeReducedMotion.matches) {
  const entranceObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.remove("hp-awaiting"); entranceObserver.unobserve(entry.target); }
    });
  }, { threshold: 0.08 });
  homeMotionTargets.forEach(el => { el.classList.add("hp-motion", "hp-awaiting"); entranceObserver.observe(el); });
  homeReducedMotion.addEventListener("change", event => {
    if (event.matches) { homeMotionTargets.forEach(el => el.classList.remove("hp-awaiting")); entranceObserver.disconnect(); }
  });
}
