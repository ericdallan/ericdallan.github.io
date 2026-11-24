// ── Theme & Lang: restore saved preference ───────────────────────────────────
(function () {
  const savedTheme = localStorage.getItem("theme");
  const savedLang = localStorage.getItem("lang");
  if (savedTheme === "light") document.documentElement.classList.add("light");
  if (savedLang) document.documentElement.dataset.lang = savedLang;
})();

// ── DOM ready ────────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  // ── State ──────────────────────────────────────────────────────────────────
  let currentLang = localStorage.getItem("lang") || "en";

  // ── Theme toggle ───────────────────────────────────────────────────────────
  const btnTheme = document.getElementById("themeBtn");
  const optDark = document.getElementById("optDark");
  const optLight = document.getElementById("optLight");

  const isLightOnLoad = document.documentElement.classList.contains("light");
  optDark.classList.toggle("active", !isLightOnLoad);
  optLight.classList.toggle("active", isLightOnLoad);

  btnTheme.addEventListener("click", () => {
    const isLight = document.documentElement.classList.toggle("light");
    optDark.classList.toggle("active", !isLight);
    optLight.classList.toggle("active", isLight);
    localStorage.setItem("theme", isLight ? "light" : "dark");
  });

  // ── Language toggle ────────────────────────────────────────────────────────
  const btnLang = document.getElementById("langBtn");
  const optEN = document.getElementById("optEN");
  const optID = document.getElementById("optID");

  optEN.classList.toggle("active", currentLang === "en");
  optID.classList.toggle("active", currentLang === "id");

  function syncViewToggleLabels() {
    const t = translations[currentLang];
    if (!t) return;
    document.querySelectorAll(".case-view-toggle").forEach((btn) => {
      const group = btn.dataset.toggleGroup;
      const panelWrap = document.querySelector(
        `.case-panels[data-tab-group="${group}"]`,
      );
      const isShowAll = panelWrap && panelWrap.classList.contains("show-all");
      const labelEl = btn.querySelector("[data-i18n]");
      if (labelEl) {
        labelEl.innerHTML = isShowAll ? t["lbl-tab-view"] : t["lbl-show-all"];
      }
    });
  }

  function applyLang(lang) {
    const t = translations[lang];
    if (!t) return;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (t[key] !== undefined) el.innerHTML = t[key];
    });
    document.querySelectorAll("[data-tooltip]").forEach((el) => {
      const key = el.dataset.tooltip;
      if (t[key] !== undefined) {
        el.setAttribute("title", t[key]);
        delete el.dataset.tooltipBound;
      }
    });
    syncViewToggleLabels();
    initTooltips();
  }

  applyLang(currentLang);

  btnLang.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "id" : "en";
    optEN.classList.toggle("active", currentLang === "en");
    optID.classList.toggle("active", currentLang === "id");
    localStorage.setItem("lang", currentLang);
    applyLang(currentLang);
  });

  // ── Navbar Dropdown Sub-Menus & Mobile Drawer ──────────────────────────────
  const stickyNav = document.getElementById("stickyNav");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const dropdowns = document.querySelectorAll(".nav-dropdown");
  const isDesktop = () => window.innerWidth > 860;

  function closeAllDropdowns(except = null) {
    dropdowns.forEach((dd) => {
      if (dd !== except) {
        dd.classList.remove("open");
        const trigger = dd.querySelector(".nav-dropdown-trigger");
        if (trigger) trigger.setAttribute("aria-expanded", "false");
      }
    });
  }

  function closeMobileMenu() {
    if (!stickyNav) return;
    stickyNav.classList.remove("mobile-open");
    if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", "false");
    closeAllDropdowns();
  }

  if (mobileMenuBtn && stickyNav) {
    mobileMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !stickyNav.classList.contains("mobile-open");
      stickyNav.classList.toggle("mobile-open", willOpen);
      mobileMenuBtn.setAttribute("aria-expanded", String(willOpen));
      if (!willOpen) closeAllDropdowns();
    });
  }

  dropdowns.forEach((dd) => {
    const trigger = dd.querySelector(".nav-dropdown-trigger");
    let hoverCloseTimer = null;

    if (trigger) {
      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = !dd.classList.contains("open");
        closeAllDropdowns(willOpen ? dd : null);
        dd.classList.toggle("open", willOpen);
        trigger.setAttribute("aria-expanded", String(willOpen));
      });
    }

    dd.addEventListener("mouseenter", () => {
      if (!isDesktop()) return;
      clearTimeout(hoverCloseTimer);
      closeAllDropdowns(dd);
      dd.classList.add("open");
      if (trigger) trigger.setAttribute("aria-expanded", "true");
    });

    dd.addEventListener("mouseleave", () => {
      if (!isDesktop()) return;
      hoverCloseTimer = setTimeout(() => {
        dd.classList.remove("open");
        if (trigger) trigger.setAttribute("aria-expanded", "false");
      }, 140);
    });
  });

  document.addEventListener("click", (e) => {
    if (stickyNav && !stickyNav.contains(e.target)) {
      closeMobileMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMobileMenu();
  });

  document.querySelectorAll(".nav-brand, .nav-link[href^='#'], .nav-submenu-item[data-scroll-target]").forEach((link) => {
    link.addEventListener("click", () => {
      closeMobileMenu();
    });
  });

  // ── Tabbed Case Studies + Pager + Show All Toggle ──────────────────────────
  const groupRegistry = {};

  document.querySelectorAll(".case-panels[data-tab-group]").forEach((wrap) => {
    const group = wrap.dataset.tabGroup;
    const panels = [...wrap.querySelectorAll("[data-tab-panel]")];
    const ids = panels.map((p) => p.dataset.tabPanel);
    const tabs = [...document.querySelectorAll(`.case-tab[data-tab-group="${group}"]`)];
    const submenuItems = [
      ...document.querySelectorAll(`.nav-submenu-item[data-tab-group="${group}"]`),
    ];
    const pager = document.querySelector(`.case-pager[data-pager-group="${group}"]`);
    const toggleBtn = document.querySelector(
      `.case-view-toggle[data-toggle-group="${group}"]`,
    );

    groupRegistry[group] = {
      wrap,
      panels,
      ids,
      tabs,
      submenuItems,
      pager,
      toggleBtn,
      activeId: ids[0],
    };
  });

  function activateTab(group, targetId, { scrollSection = false } = {}) {
    const g = groupRegistry[group];
    if (!g || !g.ids.includes(targetId)) return;

    g.activeId = targetId;
    const idx = g.ids.indexOf(targetId);

    g.panels.forEach((panel) => {
      const isMatch = panel.dataset.tabPanel === targetId;
      panel.classList.toggle("active", isMatch);
    });

    g.tabs.forEach((tab) => {
      const isMatch = tab.dataset.tabTarget === targetId;
      tab.classList.toggle("active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
    });

    g.submenuItems.forEach((item) => {
      item.classList.toggle("active", item.dataset.tabTarget === targetId);
    });

    if (g.pager) {
      const status = g.pager.querySelector(".case-pager-status");
      const prevBtn = g.pager.querySelector('[data-pager-dir="-1"]');
      const nextBtn = g.pager.querySelector('[data-pager-dir="1"]');
      if (status) status.textContent = `${idx + 1} / ${g.ids.length}`;
      if (prevBtn) prevBtn.disabled = idx === 0;
      if (nextBtn) nextBtn.disabled = idx === g.ids.length - 1;
    }

    if (scrollSection) {
      const isShowAll = g.wrap.classList.contains("show-all");
      const scrollEl = isShowAll
        ? document.getElementById(targetId)
        : g.wrap.closest("section");
      if (scrollEl) {
        scrollEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  Object.entries(groupRegistry).forEach(([group, g]) => {
    // Tab bar clicks
    g.tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        if (g.wrap.classList.contains("show-all")) {
          const panel = document.getElementById(tab.dataset.tabTarget);
          activateTab(group, tab.dataset.tabTarget);
          if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          activateTab(group, tab.dataset.tabTarget);
        }
      });
    });

    // Navbar sub-menu clicks
    g.submenuItems.forEach((item) => {
      item.addEventListener("click", (e) => {
        e.preventDefault();
        closeMobileMenu();
        activateTab(group, item.dataset.tabTarget, { scrollSection: true });
      });
    });

    // Pager clicks
    if (g.pager) {
      g.pager.querySelectorAll(".case-pager-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const dir = Number(btn.dataset.pagerDir);
          const nextIdx = g.ids.indexOf(g.activeId) + dir;
          if (nextIdx >= 0 && nextIdx < g.ids.length) {
            activateTab(group, g.ids[nextIdx], { scrollSection: true });
          }
        });
      });
    }

    // Show All / Tab View toggle
    if (g.toggleBtn) {
      g.toggleBtn.addEventListener("click", () => {
        const isShowAll = g.wrap.classList.toggle("show-all");
        g.toggleBtn.setAttribute("aria-pressed", String(isShowAll));
        g.toggleBtn.classList.toggle("active", isShowAll);
        if (g.pager) g.pager.classList.toggle("hidden", isShowAll);
        syncViewToggleLabels();
      });
    }

    activateTab(group, g.ids[0]);
  });

  // Handle direct hash deep-links (e.g. #wac or #exp-sap-naming)
  function handleHashTarget() {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    for (const [group, g] of Object.entries(groupRegistry)) {
      if (g.ids.includes(hash)) {
        activateTab(group, hash, { scrollSection: true });
        return;
      }
    }
  }
  handleHashTarget();
  window.addEventListener("hashchange", handleHashTarget);

  // ── Scroll spy with IntersectionObserver ───────────────────────────────────
  const sectionIds = [
    "experience",
    "enterprise",
    "demos",
    "cases",
    "analyst",
    "connect",
  ];
  const navTargets = document.querySelectorAll(".nav-link[data-section]");

  const setActive = (id) => {
    const mapped = id === "cases" ? "demos" : id;
    navTargets.forEach((el) =>
      el.classList.toggle("active", el.dataset.section === mapped),
    );
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-25% 0px -65% 0px" },
  );

  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });

  const initialActive = sectionIds.find((id) => {
    const el = document.getElementById(id);
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    return rect.top <= 100;
  });
  setActive(initialActive || sectionIds[0]);

  // ── Reading progress bar ───────────────────────────────────────────────────
  const progressBar = document.getElementById("progressBar");

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + "%";
  }

  // ── Back to top button ─────────────────────────────────────────────────────
  const backToTop = document.getElementById("backToTop");

  function updateBackToTop() {
    if (!backToTop) return;
    if (window.scrollY > 400) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  }

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ── Custom Tooltip ─────────────────────────────────────────────────────────
  const tooltip = document.createElement("div");
  tooltip.id = "custom-tooltip";
  tooltip.setAttribute("role", "tooltip");
  document.body.appendChild(tooltip);

  let tooltipTimer = null;

  function showTooltip(el) {
    const text = el.title;
    if (!text) return;

    el.dataset.titleCache = text;
    el.removeAttribute("title");

    tooltip.textContent = text;
    tooltip.classList.add("visible");

    positionTooltip(el);
  }

  function positionTooltip(el) {
    const rect = el.getBoundingClientRect();
    const tw = tooltip.offsetWidth;
    const th = tooltip.offsetHeight;
    const gap = 10;
    const margin = 8;

    let left = rect.left + rect.width / 2 - tw / 2;
    left = Math.max(margin, Math.min(left, window.innerWidth - tw - margin));

    const spaceAbove = rect.top;
    const spaceBelow = window.innerHeight - rect.bottom;
    let top;
    let placement;

    if (spaceAbove >= th + gap + margin) {
      top = rect.top + window.scrollY - th - gap;
      placement = "top";
    } else if (spaceBelow >= th + gap + margin) {
      top = rect.bottom + window.scrollY + gap;
      placement = "bottom";
    } else {
      top =
        spaceAbove > spaceBelow
          ? rect.top + window.scrollY - th - gap
          : rect.bottom + window.scrollY + gap;
      placement = spaceAbove > spaceBelow ? "top" : "bottom";
    }

    tooltip.style.left = left + "px";
    tooltip.style.top = top + "px";
    tooltip.dataset.placement = placement;
  }

  function hideTooltip(el) {
    if (el.dataset.titleCache) {
      el.setAttribute("title", el.dataset.titleCache);
      delete el.dataset.titleCache;
    }
    tooltip.classList.remove("visible");
  }

  function initTooltips() {
    document.querySelectorAll("[data-tooltip]").forEach((el) => {
      if (el.dataset.tooltipBound) return;
      el.dataset.tooltipBound = "1";

      el.addEventListener("mouseenter", () => {
        tooltipTimer = setTimeout(() => showTooltip(el), 300);
      });
      el.addEventListener("mouseleave", () => {
        clearTimeout(tooltipTimer);
        hideTooltip(el);
      });
      el.addEventListener("focus", () => showTooltip(el));
      el.addEventListener("blur", () => hideTooltip(el));
      el.addEventListener("click", () => hideTooltip(el));
    });
  }

  initTooltips();

  // ── Unified scroll handler ─────────────────────────────────────────────────
  window.addEventListener(
    "scroll",
    () => {
      updateProgress();
      updateBackToTop();
      tooltip.classList.remove("visible");
    },
    { passive: true },
  );

  // Init on load
  updateProgress();
  updateBackToTop();
});
