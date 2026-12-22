/* ==========================================================
   Portfolio runtime — renders content from js/config.js
   No external dependencies. All user-facing text is inserted
   with textContent, never raw HTML.
   ========================================================== */
(function () {
  "use strict";

  const C = window.PORTFOLIO_CONFIG || {};
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- Icons (inline SVG, stroke-based) ---------- */
  const ICON_PATHS = {
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
    server: '<rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 7h.01M6 17h.01"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    terminal: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 9l3 3-3 3M13 15h5"/>',
    brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-3 3 3 3 0 0 0 1.5 2.6A3 3 0 0 0 6 20a3 3 0 0 0 3 0V4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 3 3 3 3 0 0 1-1.5 2.6A3 3 0 0 1 18 20a3 3 0 0 1-3 0V4z"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
    wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="20" r="1"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    code: '<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 6l10 7 10-7"/>',
    github: '<path d="M9 19c-4 1.3-4-2-6-2.5m12 4.5v-3.5c0-1 .1-1.6-.4-2.2 2.6-.3 5.4-1.3 5.4-5.8a4.5 4.5 0 0 0-1.2-3.1 4.2 4.2 0 0 0-.1-3.1s-1-.3-3.3 1.2a11.3 11.3 0 0 0-6 0C6.6 2.2 5.6 2.5 5.6 2.5a4.2 4.2 0 0 0-.1 3.1A4.5 4.5 0 0 0 4.3 8.7c0 4.5 2.8 5.5 5.4 5.8-.5.5-.5 1-.5 1.8V21"/>',
    linkedin: '<rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/><path d="M10 9h4v2c.6-1.1 2-2.2 4-2.2 3.1 0 4 2 4 5V21h-4v-6.2c0-1.5-.3-3-2.2-3S14 13.3 14 14.8V21h-4z"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
    external: '<path d="M14 3h7v7M10 14L21 3M21 14v7H3V3h7"/>',
    cap: '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  };

  function svgIcon(name, className = "") {
    const body = ICON_PATHS[name] || ICON_PATHS.code;
    const wrap = document.createElement("span");
    wrap.innerHTML =
      `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="${className}">${body}</svg>`;
    return wrap.firstElementChild;
  }

  /* ---------- Tiny DOM helper (safe text) ---------- */
  function h(tag, props = {}, ...children) {
    const el = document.createElement(tag);
    for (const [key, val] of Object.entries(props)) {
      if (val === undefined || val === null || val === false) continue;
      if (key === "class") el.className = val;
      else if (key === "text") el.textContent = val;
      else if (key === "dataset") Object.assign(el.dataset, val);
      else if (key.startsWith("on") && typeof val === "function") el.addEventListener(key.slice(2), val);
      else el.setAttribute(key, val === true ? "" : String(val));
    }
    for (const child of children.flat()) {
      if (child === null || child === undefined || child === false) continue;
      el.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }
    return el;
  }

  /* ---------- Shared content fill ---------- */
  function fillConfigText() {
    $$("[data-config]").forEach((el) => {
      const value = C[el.dataset.config];
      if (typeof value === "string") el.textContent = value;
    });
    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function emailHref() {
    return C.email ? `mailto:${C.email}` : null;
  }

  function renderPhoto(container, { label, initials, imageSrc, alt }) {
    container.textContent = "";
    if (imageSrc) {
      const img = h("img", { src: imageSrc, alt: alt || C.name || "Profile photo", loading: "lazy" });
      img.addEventListener("error", () => {
        renderPhoto(container, { label, initials, imageSrc: null, alt });
      });
      container.append(img);
      return;
    }
    container.append(
      h(
        "div",
        { class: "placeholder-label" },
        h("div", { class: "placeholder-initials", text: initials }),
        h("span", { text: label })
      )
    );
  }

  function initials() {
    return (C.name || "")
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w[0].toUpperCase())
      .slice(0, 2)
      .join("");
  }

  /* ---------- Hero ---------- */
  function renderHero() {
    renderPhoto($("#profile-frame"), {
      label: "Add a photo in js/config.js",
      initials: initials(),
      imageSrc: C.profileImage,
      alt: `${C.name} profile photo`,
    });

    const links = $("#hero-links");
    if (links) {
      links.textContent = "";
      if (C.github) {
        links.append(
          h("li", {}, h("a", { href: C.github, target: "_blank", rel: "noopener noreferrer" }, svgIcon("github"), "GitHub"))
        );
      }
      if (C.email) {
        links.append(h("li", {}, h("a", { href: emailHref() }, svgIcon("mail"), C.email)));
      }
      if (C.linkedin) {
        links.append(
          h("li", {}, h("a", { href: C.linkedin, target: "_blank", rel: "noopener noreferrer" }, svgIcon("linkedin"), "LinkedIn"))
        );
      }
    }
  }

  /* ---------- About ---------- */
  function renderAbout() {
    renderPhoto($("#about-photo"), {
      label: "Photograph placeholder",
      initials: initials(),
      imageSrc: C.profileImage,
      alt: `${C.name} photograph`,
    });

    const wrap = $("#about-paragraphs");
    (C.about || []).forEach((text) => wrap.append(h("p", { text })));

    const interests = $("#interests");
    (C.technicalInterests || []).forEach((item) => {
      interests.append(h("li", { class: "chip" }, item.name));
    });
  }

  /* ---------- Skills ---------- */
  function renderSkills() {
    const grid = $("#skills-grid");
    (C.skills || []).forEach((group) => {
      grid.append(
        h(
          "article",
          { class: "card skill-card reveal" },
          h("h3", {}, h("span", { class: "icon-badge" }, svgIcon(group.icon)), group.category),
          h("ul", { class: "skill-list" }, group.items.map((item) => h("li", { text: item })))
        )
      );
    });

    grid.append(
      h(
        "article",
        { class: "card skill-card interests-card reveal" },
        h(
          "h3",
          {},
          h("span", { class: "icon-badge" }, svgIcon("brain")),
          "Technical interests"
        ),
        h(
          "ul",
          { class: "chip-list" },
          (C.technicalInterests || []).map((item) =>
            h("li", { class: "chip" }, svgIcon(item.icon), item.name)
          )
        )
      )
    );
  }

  /* ---------- Projects ---------- */
  function hasLink(url) {
    return typeof url === "string" && url.trim().length > 0;
  }

  function projectThumb(project) {
    const thumb = h("div", { class: "project-thumb" + (project.image ? " has-image" : "") });
    if (project.image) {
      const img = h("img", { src: project.image, alt: `${project.name} screenshot`, loading: "lazy" });
      img.addEventListener("error", () => {
        img.remove();
        thumb.classList.remove("has-image");
        thumb.append(h("span", { class: "project-thumb-label", text: project.short || "" }));
      });
      thumb.append(img);
    } else {
      thumb.append(h("span", { class: "project-thumb-label", text: project.short || "" }));
    }
    return thumb;
  }

  function linkButton(url, label, title) {
    if (hasLink(url)) {
      return h(
        "a",
        { class: "btn btn-ghost btn-small", href: url, target: "_blank", rel: "noopener noreferrer" },
        label
      );
    }
    return h(
      "button",
      {
        class: "btn btn-ghost btn-small",
        type: "button",
        disabled: true,
        title: title,
        "aria-label": `${label} (link not added yet)`,
      },
      label
    );
  }

  function renderProjects() {
    const grid = $("#projects-grid");
    (C.projects || []).forEach((project, index) => {
      const card = h(
        "article",
        { class: "card project-card reveal", dataset: { index: String(index) } },
        projectThumb(project),
        h(
          "div",
          { class: "project-body" },
          h("h3", { text: project.name }),
          h("p", { text: project.description }),
          h(
            "ul",
            { class: "tag-list", "aria-label": "Technologies" },
            (project.tags || []).map((t) => h("li", { class: "tag", text: t }))
          ),
          h(
            "ul",
            { class: "feature-preview" },
            (project.features || []).slice(0, 3).map((f) => h("li", { text: f })),
            (project.features || []).length > 3
              ? h("li", { text: `+ ${project.features.length - 3} more features` })
              : null
          ),
          h(
            "div",
            { class: "project-actions" },
            h(
              "button",
              {
                class: "btn btn-primary btn-small",
                type: "button",
                onclick: (e) => openProject(project, e.currentTarget),
              },
              "View Details"
            ),
            linkButton(project.github, "GitHub", "Repository link to be added in js/config.js"),
            linkButton(project.liveDemo, "Live Demo", "Live demo link to be added in js/config.js")
          )
        )
      );
      grid.append(card);
    });
  }

  /* ---------- Project dialog ---------- */
  const dialog = $("#project-dialog");
  const dialogContent = $("#dialog-content");
  let lastTrigger = null;

  function openProject(project, trigger) {
    lastTrigger = trigger || null;
    dialogContent.textContent = "";

    dialogContent.append(
      h("p", { class: "eyebrow", text: "Project details" }),
      h("h2", { id: "dialog-title", text: project.name }),
      h("p", { text: project.description }),
      h("h3", { text: "Key features" }),
      h("ul", { class: "feature-full" }, (project.features || []).map((f) => h("li", { text: f }))),
      project.futureEnhancements && project.futureEnhancements.length
        ? h(
            "div",
            {},
            h("h3", { text: "Potential future enhancements" }),
            h("ul", { class: "feature-full" }, project.futureEnhancements.map((f) => h("li", { text: f })))
          )
        : null,
      h("h3", { text: "Technologies" }),
      h("ul", { class: "tag-list" }, (project.tags || []).map((t) => h("li", { class: "tag", text: t }))),
      h(
        "div",
        { class: "dialog-actions" },
        hasLink(project.github)
          ? h("a", { class: "btn btn-primary btn-small", href: project.github, target: "_blank", rel: "noopener noreferrer" }, svgIcon("github"), "GitHub repository")
          : h("button", { class: "btn btn-ghost btn-small", type: "button", disabled: true }, "Repository link to be added"),
        hasLink(project.liveDemo)
          ? h("a", { class: "btn btn-ghost btn-small", href: project.liveDemo, target: "_blank", rel: "noopener noreferrer" }, svgIcon("external"), "Live demo")
          : h("button", { class: "btn btn-ghost btn-small", type: "button", disabled: true }, "Live demo link to be added")
      ),
      h("p", {
        class: "dialog-note",
        text: "Repository and demo links are added in js/config.js once they are available.",
      })
    );

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function closeProject() {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  function bindDialog() {
    $("#dialog-close").addEventListener("click", closeProject);
    dialog.addEventListener("click", (e) => {
      // Click on the backdrop (outside the inner box) closes the dialog.
      if (e.target === dialog) closeProject();
    });
    dialog.addEventListener("close", () => {
      if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
      lastTrigger = null;
    });
  }

  /* ---------- Education ---------- */
  function renderEducation() {
    const edu = C.education || {};
    const list = $("#education-timeline");
    list.append(
      h(
        "li",
        { class: "timeline-item is-current reveal" },
        h(
          "article",
          { class: "card timeline-card" },
          h("span", { class: "status", text: edu.status || "" }),
          h("h3", { text: edu.degree || "" }),
          h("p", { class: "org", text: edu.college || "" }),
          h("p", { class: "muted", text: edu.university ? `Affiliated with ${edu.university}` : "" }),
          h(
            "div",
            { class: "coursework" },
            h("h4", { text: "Relevant coursework" }),
            h(
              "ul",
              {},
              (edu.coursework || []).map((c) => h("li", { text: c }))
            )
          )
        )
      )
    );
  }

  /* ---------- Journey ---------- */
  function renderJourney() {
    const list = $("#journey-list");
    (C.journey || []).forEach((step, i) => {
      list.append(
        h(
          "li",
          { class: "reveal" },
          h("span", { class: "journey-num", text: String(i + 1).padStart(2, "0") }),
          h("div", {}, h("h3", { text: step.title }), h("p", { text: step.text }))
        )
      );
    });
  }

  /* ---------- Contact & footer ---------- */
  function renderContactAndFooter() {
    const list = $("#contact-list");
    if (C.email) {
      list.append(
        h(
          "li",
          {},
          h("a", { href: emailHref() }, h("span", { class: "icon-badge" }, svgIcon("mail")), h("span", {}, h("span", { class: "label", text: "Email" }), C.email))
        )
      );
    }
    if (C.github) {
      list.append(
        h(
          "li",
          {},
          h("a", { href: C.github, target: "_blank", rel: "noopener noreferrer" }, h("span", { class: "icon-badge" }, svgIcon("github")), h("span", {}, h("span", { class: "label", text: "GitHub" }), C.github.replace(/^https?:\/\//, "")))
        )
      );
    }
    if (C.linkedin) {
      list.append(
        h(
          "li",
          {},
          h("a", { href: C.linkedin, target: "_blank", rel: "noopener noreferrer" }, h("span", { class: "icon-badge" }, svgIcon("linkedin")), h("span", {}, h("span", { class: "label", text: "LinkedIn" }), "View profile"))
        )
      );
    }

    const footerLinks = $("#footer-links");
    if (C.github) footerLinks.append(h("a", { href: C.github, target: "_blank", rel: "noopener noreferrer" }, "GitHub"));
    if (C.email) footerLinks.append(h("a", { href: emailHref() }, "Email"));
    if (C.linkedin) footerLinks.append(h("a", { href: C.linkedin, target: "_blank", rel: "noopener noreferrer" }, "LinkedIn"));
  }

  /* ---------- Resume download ---------- */
  function bindResume() {
    const btn = $("#resume-btn");
    const status = $("#resume-status");
    const path = C.resumePath;

    btn.addEventListener("click", async () => {
      status.className = "form-status";
      status.textContent = "";
      if (!path) {
        status.classList.add("is-error");
        status.textContent = "Resume is not configured yet. Set resumePath in js/config.js.";
        return;
      }
      const fileName = path.split("/").pop() || "resume.pdf";
      const trigger = () => {
        const a = h("a", { href: path, download: fileName });
        document.body.append(a);
        a.click();
        a.remove();
      };
      try {
        const res = await fetch(path, { method: "HEAD", cache: "no-store" });
        if (!res.ok) throw new Error("missing");
        trigger();
      } catch (err) {
        // On file:// fetch is blocked; attempt the download directly.
        if (location.protocol === "file:") {
          trigger();
        } else {
          status.classList.add("is-error");
          status.textContent = `Resume file not found. Add a PDF at ${path}.`;
        }
      }
    });
  }

  /* ---------- Contact form ---------- */
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const RULES = {
    name: { label: "Name", validate: (v) => (v.length < 2 ? "Please enter your name (at least 2 characters)." : "") },
    email: {
      label: "Email",
      validate: (v) => (!EMAIL_RE.test(v) ? "Please enter a valid email address." : ""),
    },
    subject: { label: "Subject", validate: (v) => (v.length < 3 ? "Please enter a subject (at least 3 characters)." : "") },
    message: { label: "Message", validate: (v) => (v.length < 10 ? "Please write a message (at least 10 characters)." : "") },
  };

  function bindContact() {
    const form = $("#contact-form");
    const status = $("#cf-status");
    const submit = $("#cf-submit");
    if (!form) return;

    const fieldOf = (name) => form.elements[name];
    const wrapOf = (input) => input.closest(".field");

    function validateField(name) {
      const input = fieldOf(name);
      const value = input.value.trim();
      const message = RULES[name].validate(value);
      const errEl = $(`#cf-${name}-error`);
      errEl.textContent = message;
      wrapOf(input).classList.toggle("has-error", Boolean(message));
      input.setAttribute("aria-invalid", message ? "true" : "false");
      return !message;
    }

    ["name", "email", "subject", "message"].forEach((name) => {
      const input = fieldOf(name);
      input.addEventListener("blur", () => {
        if (input.value.trim()) validateField(name);
      });
      input.addEventListener("input", () => {
        if (wrapOf(input).classList.contains("has-error")) validateField(name);
      });
    });

    function setStatus(kind, text) {
      status.className = "form-status" + (kind ? ` is-${kind}` : "");
      status.textContent = text;
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      setStatus("", "");

      const names = ["name", "email", "subject", "message"];
      let firstInvalid = null;
      names.forEach((n) => {
        const ok = validateField(n);
        if (!ok && !firstInvalid) firstInvalid = fieldOf(n);
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const data = {
        name: fieldOf("name").value.trim(),
        email: fieldOf("email").value.trim(),
        subject: fieldOf("subject").value.trim(),
        message: fieldOf("message").value.trim(),
      };

      const endpoint = C.contact && C.contact.formEndpoint;

      if (endpoint) {
        submit.disabled = true;
        setStatus("info", "Sending your message…");
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(data),
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          form.reset();
          names.forEach((n) => wrapOf(fieldOf(n)).classList.remove("has-error"));
          setStatus("success", "Thanks, your message has been sent.");
        } catch (err) {
          setStatus(
            "error",
            `Your message could not be sent. Please email me directly at ${C.email || "the address above"}.`
          );
        } finally {
          submit.disabled = false;
        }
        return;
      }

      // No backend configured: hand the message to the visitor's own email app.
      // This is not a submission, so we say so plainly rather than confirming receipt.
      const body = `From: ${data.name} <${data.email}>\n\n${data.message}`;
      const mailto =
        `mailto:${C.email}?subject=${encodeURIComponent("[Portfolio] " + data.subject)}` +
        `&body=${encodeURIComponent(body)}`;
      setStatus(
        "info",
        `Opening your email app. If nothing opens, write to ${C.email} directly.`
      );
      window.location.href = mailto;
    });
  }

  /* ---------- Navigation & page behaviour ---------- */
  function bindNav() {
    const toggle = $("#nav-toggle");
    const nav = $("#primary-nav");
    const header = $(".site-header");

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) setOpen(false);
    });

    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 10);
      $("#back-to-top").classList.toggle("is-visible", window.scrollY > 500);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    $("#back-to-top").addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    });

    // Highlight the nav link for the section in view.
    if ("IntersectionObserver" in window) {
      const links = new Map(
        $$("#primary-nav a").map((a) => [a.getAttribute("href").slice(1), a])
      );
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const link = links.get(entry.target.id);
            if (!link) return;
            if (entry.isIntersecting) {
              links.forEach((l) => l.classList.remove("is-active"));
              link.classList.add("is-active");
            }
          });
        },
        { rootMargin: "-45% 0px -50% 0px" }
      );
      links.forEach((_, id) => {
        const section = document.getElementById(id);
        if (section) io.observe(section);
      });
    }
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function bindReveal() {
    const items = $$(".reveal");
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => io.observe(el));
  }

  /* ---------- Boot ---------- */
  function init() {
    fillConfigText();
    renderHero();
    renderAbout();
    renderSkills();
    renderProjects();
    renderEducation();
    renderJourney();
    renderContactAndFooter();
    bindDialog();
    bindResume();
    bindContact();
    bindNav();
    bindReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
