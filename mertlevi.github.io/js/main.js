(function () {
  const SITE = window.SITE;
  if (!SITE) return;

  const storageKey = "ml-lang";
  let lang = document.documentElement.lang === "en" ? "en" : "tr";

  const header = document.getElementById("header");
  const nav = document.getElementById("site-nav");
  const navToggle = document.getElementById("nav-toggle");
  const lightbox = document.getElementById("lightbox");

  function t(key) {
    const pack = SITE.copy[lang] || SITE.copy.tr;
    if (pack[key] != null) return pack[key];
    return SITE.copy.tr[key] != null ? SITE.copy.tr[key] : key;
  }

  function localized(value) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    return value[lang] || value.tr || value.en || "";
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function recordedBests() {
    return (SITE.bests || []).filter(function (best) {
      return best.mark && best.mark !== "—" && best.mark !== "-";
    });
  }

  function findBest(id) {
    return (SITE.bests || []).find(function (best) {
      return best.id === id;
    });
  }

  function hasMark(best) {
    return !!(best && best.mark && best.mark !== "—" && best.mark !== "-");
  }

  function statValue(stat) {
    if (stat.value) return stat.value;
    if (stat.bestId) {
      const best = findBest(stat.bestId);
      if (hasMark(best)) return best.mark;
    }
    if (stat.id === "pbs") {
      const count = recordedBests().length;
      return count ? String(count) : "—";
    }
    return "—";
  }

  function statDetail(stat) {
    if (stat.id === "pbs") {
      return recordedBests().length ? t("stats.pbsReady") : t("stats.pbsEmpty");
    }
    if (stat.bestId) {
      const best = findBest(stat.bestId);
      if (hasMark(best)) {
        const meet = localized(best.meet);
        return meet ? meet : t("stats.recorded");
      }
    }
    return localized(stat.detail);
  }

  function hrefFor(url) {
    if (!url) return "";
    const trimmed = String(url).trim();
    if (!trimmed) return "";
    if (trimmed.indexOf("@") !== -1 && trimmed.indexOf("mailto:") !== 0) {
      return "mailto:" + trimmed;
    }
    return trimmed;
  }

  function applyI18n() {
    document.documentElement.lang = lang;
    document.title = t("meta.title");

    const desc = document.getElementById("meta-desc");
    if (desc) desc.setAttribute("content", t("meta.description"));
    const ogTitle = document.getElementById("og-title");
    if (ogTitle) ogTitle.setAttribute("content", t("meta.title"));
    const ogDesc = document.getElementById("og-desc");
    if (ogDesc) ogDesc.setAttribute("content", t("meta.description"));

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      node.textContent = t(node.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (node) {
      node.setAttribute("aria-label", t(node.dataset.i18nAria));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (node) {
      node.alt = t(node.dataset.i18nAlt);
    });
    document.querySelectorAll("[data-set-lang]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.dataset.setLang === lang ? "true" : "false");
    });

    if (navToggle) {
      const open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-label", t(open ? "nav.close" : "nav.open"));
    }
  }

  function renderStats() {
    const root = document.getElementById("stat-grid");
    if (!root) return;
    root.replaceChildren();

    (SITE.stats || []).forEach(function (stat) {
      const linked = stat.id !== "club";
      const card = el(linked ? "a" : "article", "stat-card");
      card.dataset.id = stat.id;
      if (linked) card.href = "#bests";

      const valueText = statValue(stat);
      const value = el("p", "stat-value");
      value.textContent = valueText;
      if (valueText.length > 3) value.classList.add("is-text");

      const unitLabel = localized(stat.unit);
      if (unitLabel && valueText !== "—") {
        value.append(el("span", "unit", unitLabel));
      }

      card.append(el("p", "stat-label", localized(stat.label)));
      card.append(value);
      card.append(el("p", "stat-detail", statDetail(stat)));
      root.append(card);
    });
  }

  function metaLine(label, value) {
    const row = el("p");
    row.append(el("strong", null, label));
    row.append(document.createTextNode(value || "—"));
    return row;
  }

  function renderBests() {
    const root = document.getElementById("bests-board");
    if (!root) return;
    root.replaceChildren();

    const head = el("div", "board-head");
    head.append(el("span", null, t("bests.event")));
    head.append(el("span", null, t("bests.mark")));
    head.append(el("span", null, t("bests.detail")));
    root.append(head);

    (SITE.bests || []).forEach(function (best) {
      const row = el("article", "best");
      row.append(el("h3", "best-event", localized(best.event)));
      row.append(el("p", "best-mark", best.mark || "—"));

      const meta = el("div", "best-meta");
      meta.append(metaLine(t("bests.wind"), best.wind || "—"));
      meta.append(metaLine(t("bests.date"), best.date || "—"));
      meta.append(metaLine(t("bests.meet"), localized(best.meet) || t("bests.pending")));
      row.append(meta);
      root.append(row);
    });
  }

  function renderAchievements() {
    const root = document.getElementById("achievement-list");
    if (!root) return;
    root.replaceChildren();

    const items = SITE.achievements || [];
    if (!items.length) {
      const empty = el("div", "empty-panel");
      empty.append(el("p", "empty-mark", "—"));
      empty.append(el("p", "empty-copy", t("ach.empty")));
      root.append(empty);
      return;
    }

    const list = el("ol", "timeline");
    items.forEach(function (item) {
      const li = el("li", "milestone");
      li.append(el("p", "milestone-year", item.year || "—"));
      const rail = el("div", "rail");
      rail.append(el("span", "dot"));
      const body = el("div", "milestone-body");
      body.append(el("h3", null, localized(item.title) || "—"));
      const detail = localized(item.detail);
      if (detail) body.append(el("p", null, detail));
      const result = localized(item.result);
      if (result && result !== "—") body.append(el("p", "result", result));
      li.append(rail, body);
      list.append(li);
    });
    root.append(list);
  }

  function renderGallery() {
    const root = document.getElementById("gallery-grid");
    if (!root) return;
    root.replaceChildren();

    (SITE.gallery || []).forEach(function (item, index) {
      const frame = el("figure", "frame");
      frame.append(el("span", "frame-index", String(index + 1).padStart(2, "0")));

      if (item.src) {
        const image = el("img");
        image.src = item.src;
        image.alt = localized(item.alt) || localized(item.caption) || localized(item.category);
        image.loading = "lazy";
        image.decoding = "async";
        frame.append(image);

        const opener = el("button", "frame-open");
        opener.type = "button";
        opener.setAttribute("aria-label", t("gallery.open"));
        opener.addEventListener("click", function () {
          openLightbox(item.src, image.alt, localized(item.caption) || localized(item.category));
        });
        frame.append(opener);
      } else {
        frame.classList.add("is-empty");
        frame.append(el("span", "frame-plus", "+"));
      }

      const caption = el("figcaption");
      caption.append(el("span", "frame-cat", localized(item.category)));
      caption.append(el("span", "frame-note", item.src ? (localized(item.caption) || "") : t("gallery.add")));
      frame.append(caption);
      root.append(frame);
    });
  }

  function renderSocials() {
    const root = document.getElementById("social-list");
    if (!root) return;
    root.replaceChildren();

    (SITE.socials || []).forEach(function (item) {
      const href = hrefFor(item.url);
      if (!href) return;
      const li = el("li");
      const link = el("a");
      link.href = href;
      const label = el("span", null, item.label);
      const arrow = el("span", "arrow", "↗");
      arrow.setAttribute("aria-hidden", "true");
      link.append(label, arrow);
      if (href.indexOf("http") === 0) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.append(el("span", "sr-only", " (" + t("a11y.newTab") + ")"));
      }
      li.append(link);
      root.append(li);
    });
  }

  function renderAll() {
    if (lightbox && lightbox.open) lightbox.close();
    applyI18n();
    renderStats();
    renderBests();
    renderAchievements();
    renderGallery();
    renderSocials();
  }

  function setLang(next) {
    if (next !== "tr" && next !== "en") return;
    lang = next;
    try {
      localStorage.setItem(storageKey, next);
    } catch (error) {
      /* storage can be blocked; the switch still applies for this view */
    }
    renderAll();
  }

  function setNavOpen(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle("is-open", open);
    navToggle.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", t(open ? "nav.close" : "nav.open"));
    document.body.classList.toggle("nav-open", open);
  }

  function openLightbox(src, alt, caption) {
    if (!lightbox) return;
    const image = lightbox.querySelector("img");
    const text = lightbox.querySelector(".lightbox-caption");
    image.src = src;
    image.alt = alt || "";
    text.textContent = caption || "";
    lightbox.showModal();
  }

  function watchReveals() {
    const nodes = document.querySelectorAll(".reveal");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach(function (node) { node.classList.add("is-in"); });
      return;
    }
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });
    nodes.forEach(function (node) { observer.observe(node); });
  }

  function watchSections() {
    const links = Array.prototype.slice.call(document.querySelectorAll(".site-nav a[href^='#']"));
    if (!links.length || !("IntersectionObserver" in window)) return;
    const sections = links.map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    }).filter(Boolean);

    const spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const id = "#" + entry.target.id;
        links.forEach(function (link) {
          link.classList.toggle("is-active", link.getAttribute("href") === id);
        });
      });
    }, { rootMargin: "-45% 0px -48% 0px", threshold: 0 });

    sections.forEach(function (section) { spy.observe(section); });
  }

  document.querySelectorAll("[data-set-lang]").forEach(function (button) {
    button.addEventListener("click", function () {
      setLang(button.dataset.setLang);
    });
  });

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      setNavOpen(navToggle.getAttribute("aria-expanded") !== "true");
    });
  }

  if (nav) {
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setNavOpen(false);
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setNavOpen(false);
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 1040) setNavOpen(false);
  });

  if (header) {
    const onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  const heroImage = document.querySelector(".hero-media img");
  if (heroImage) {
    heroImage.addEventListener("error", function () {
      const media = heroImage.closest(".hero-media");
      if (media) media.classList.add("is-fallback");
    });
  }

  if (lightbox) {
    lightbox.querySelector(".lightbox-close").addEventListener("click", function () {
      lightbox.close();
    });
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener("close", function () {
      const image = lightbox.querySelector("img");
      image.src = "";
      image.alt = "";
    });
  }

  renderAll();
  watchReveals();
  watchSections();
})();
