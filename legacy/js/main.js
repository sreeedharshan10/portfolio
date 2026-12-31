/* Routing, scene transitions and rendering. No dependencies. */
(function () {
  "use strict";
  var S = window.SITE;
  var PAGES = ["home", "projects", "skills", "experience", "contact"];
  var TITLES = { home: "Home", projects: "Projects", skills: "Skills", experience: "Experience", contact: "Contact" };
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var GRADS = [
    "linear-gradient(135deg,#FF5FA2 0%,#A13DD2 55%,#36104A 100%)",
    "linear-gradient(135deg,#FF8A4C 0%,#CA10D0 55%,#36104A 100%)",
    "linear-gradient(135deg,#E2AAFD 0%,#A13DD2 50%,#12051C 100%)",
    "linear-gradient(135deg,#FFB07A 0%,#FF5FA2 50%,#781384 100%)",
    "linear-gradient(135deg,#A13DD2 0%,#FF5FA2 55%,#FF8A4C 100%)",
    "linear-gradient(135deg,#CA10D0 0%,#36104A 55%,#12051C 100%)"
  ];

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  // tiny DOM helper: el("div", {class:"x"}, child, "text")
  function el(tag, attrs) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "class") node.className = attrs[k];
      else if (k === "style") node.style.cssText = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null) continue;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return node;
  }
  function tags(list, cls) { return el.apply(null, ["div", { class: "tags" }].concat(list.map(function (t) { return el("span", { class: cls || "tag" }, t); }))); }

  /* ---------- static text from content.js ---------- */
  function fillText() {
    $$("[data-text]").forEach(function (n) { n.textContent = S[n.getAttribute("data-text")]; });
    $("#logo-name").textContent = S.logo;
    $("#footer-name").textContent = "© " + S.year + " " + S.name;
    $("#about-bio").textContent = S.about.bio;
    $("#learning").textContent = S.learning;
    var stack = $("#about-stack"); stack.textContent = "";
    S.about.stack.forEach(function (t) { stack.appendChild(el("span", { class: "tag" }, t)); });
    var facts = $("#about-facts"); facts.textContent = "";
    S.about.facts.forEach(function (f) {
      facts.appendChild(el("div", { class: "fact" }, el("span", { class: "fact__k" }, f.k), el("span", { class: "fact__v" }, f.v)));
    });
    var soc = $("#socials"); soc.textContent = "";
    S.socials.forEach(function (s) { soc.appendChild(el("a", { href: s.href, target: "_blank", rel: "noopener" }, s.label)); });
  }

  /* ---------- cards ---------- */
  function projectCard(p, i, withButton) {
    return el("article", { class: "card" },
      el("div", { class: "card__thumb", style: "background:" + GRADS[i % GRADS.length] }, "[ thumbnail / diagram ]"),
      el("h3", { class: "card__title" }, p.title),
      el("p", { class: "card__desc" }, p.desc),
      tags(p.tags),
      el("a", { class: "card__link", href: p.link || "#/projects" }, "View case study")
    );
  }
  function renderFeatured() {
    var box = $("#featured"); box.textContent = "";
    S.projects.slice(0, 3).forEach(function (p, i) { box.appendChild(projectCard(p, i)); });
  }
  var filter = "All";
  function renderFilters() {
    var box = $("#filters"); box.textContent = "";
    ["All", "Data Engineering", "Data Science", "AI / LLM"].forEach(function (label) {
      var b = el("button", { class: "chip", type: "button", "aria-pressed": String(filter === label) }, label);
      b.addEventListener("click", function () { filter = label; renderFilters(); renderProjects(); });
      box.appendChild(b);
    });
  }
  function renderProjects() {
    var box = $("#projects-grid"); box.textContent = "";
    S.projects.forEach(function (p, i) {
      if (filter === "All" || p.cat === filter) box.appendChild(projectCard(p, i));
    });
  }
  function renderSkills() {
    var box = $("#skill-groups"); box.textContent = "";
    S.skillGroups.forEach(function (g) {
      box.appendChild(el("div", { class: "panel skill" }, el("h3", { class: "skill__title" }, g.title), el("div", { class: "rule" }), tags(g.items)));
    });
  }
  function renderJobs() {
    var box = $("#jobs"); box.textContent = "";
    S.jobs.forEach(function (j, i) {
      var last = i === S.jobs.length - 1;
      var ul = el.apply(null, ["ul", { class: "job__points" }].concat(j.points.map(function (p) { return el("li", {}, p); })));
      box.appendChild(el("div", { class: "job" },
        el("div", { class: "job__when" }, j.when),
        el("div", { class: "job__track" }, el("span", { class: "job__dot" }), last ? null : el("span", { class: "job__line" })),
        el("div", { class: "job__body" }, el("h3", { class: "job__role" }, j.role), el("span", { class: "job__org" }, j.org), ul, tags(j.tags))
      ));
    });
  }
  function renderContacts() {
    var box = $("#contacts"); box.textContent = "";
    S.contacts.forEach(function (c) {
      var v = c.href ? el("a", { class: "contact__v", href: c.href, target: c.href.indexOf("mailto:") === 0 ? "_self" : "_blank", rel: "noopener" }, c.v) : el("span", { class: "contact__v" }, c.v);
      box.appendChild(el("div", { class: "contact" }, el("span", { class: "contact__k" }, c.k), v));
    });
  }

  /* ---------- contact form: opens the visitor's email app ---------- */
  function wireForm() {
    var form = $("#contact-form"), status = $("#form-status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("#c-name").value.trim(), from = $("#c-email").value.trim(), msg = $("#c-msg").value.trim();
      var body = msg + "\n\n— " + name + (from ? " (" + from + ")" : "");
      var subject = "Portfolio message from " + (name || "a visitor");
      status.textContent = "Opening your email app…";
      window.location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }

  /* ---------- routing + transitions ---------- */
  function routeFromHash() {
    var h = location.hash.replace(/^#\/?/, "").split("?")[0] || "home";
    return PAGES.indexOf(h) > -1 ? h : "home";
  }
  var current = null;
  function show(page, first) {
    document.body.setAttribute("data-page", page);
    PAGES.forEach(function (p) {
      var sec = $("#page-" + p), on = p === page;
      sec.hidden = !on;
      if (on && !first) { sec.classList.remove("page-in"); void sec.offsetWidth; sec.classList.add("page-in"); }
    });
    $$("[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === page) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.title = (page === "home" ? S.name : TITLES[page] + " · " + S.name);
    if (!first && current !== page) {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      var h = $("#page-" + page + " h1"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    }
    current = page;
  }

  fillText(); renderFeatured(); renderFilters(); renderProjects(); renderSkills(); renderJobs(); renderContacts(); wireForm();
  window.addEventListener("hashchange", function () { show(routeFromHash(), false); });
  show(routeFromHash(), true);
  requestAnimationFrame(function () { document.body.classList.add("ready"); });
})();
