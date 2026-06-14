/* Stepping Stones — GSAP interactions (faithful rebuild of momoamo.com/invest motion) */
(function () {
  "use strict";

  /* ---------- Inline icons (Lucide-style, MIT) ---------- */
  var ICONS = {
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h8M8 9h2"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M19 21V11a2 2 0 0 0-2-2h-2"/><path d="M9 7h2M9 11h2M9 15h2"/></svg>',
    megaphone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-5v12L3 13v-2Z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>',
    repeat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>'
  };
  document.querySelectorAll("[data-icon]").forEach(function (el) {
    var name = el.getAttribute("data-icon");
    if (ICONS[name]) el.innerHTML = ICONS[name];
  });

  /* ---------- Hero donation slider ---------- */
  var range = document.querySelector("[data-donate-range]");
  var amount = document.querySelector("[data-donate-amount]");
  if (range && amount) {
    var fmt = function (v) { return "£" + Number(v).toLocaleString("en-GB"); };
    range.addEventListener("input", function () { amount.textContent = fmt(range.value); });
  }

  /* ---------- FAQ accordion (height + opacity, GSAP-driven) ---------- */
  var hasGSAP = typeof window.gsap !== "undefined";
  function animateOpen(panel, icon, open) {
    icon && icon.classList.toggle("open", open);
    if (!hasGSAP) { panel.style.height = open ? "auto" : "0"; panel.style.opacity = open ? "1" : "0"; return; }
    gsap.killTweensOf(panel);
    if (open) {
      gsap.set(panel, { height: "auto", opacity: 1 });
      gsap.from(panel, { height: 0, opacity: 0, duration: 0.4, ease: "power2.out",
        onComplete: function () { ScrollTrigger && ScrollTrigger.refresh(); } });
    } else {
      gsap.to(panel, { height: 0, opacity: 0, duration: 0.32, ease: "power2.inOut",
        onComplete: function () { ScrollTrigger && ScrollTrigger.refresh(); } });
    }
  }
  // questions
  document.querySelectorAll(".faq-q-btn").forEach(function (btn) {
    var panel = btn.parentElement.querySelector(".faq-a");
    var icon = btn.querySelector(".accordion-item__icon");
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      animateOpen(panel, icon, !open);
    });
  });
  // categories
  document.querySelectorAll(".faq-cat").forEach(function (btn) {
    var panel = btn.parentElement.querySelector(".faq-cat-body");
    var icon = btn.querySelector(".accordion-item__icon");
    var startOpen = btn.getAttribute("aria-expanded") === "true";
    if (hasGSAP) gsap.set(panel, { height: startOpen ? "auto" : 0, opacity: startOpen ? 1 : 0 });
    else { panel.style.height = startOpen ? "auto" : "0"; panel.style.opacity = startOpen ? "1" : "0"; }
    icon && icon.classList.toggle("open", startOpen);
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      animateOpen(panel, icon, !open);
    });
  });

  if (!hasGSAP) return;
  gsap.registerPlugin(ScrollTrigger);

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return; // CSS already revealed everything

  /* ---------- Hero load timeline (fromTo: CSS pre-hides these to opacity:0) ---------- */
  var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  tl.fromTo('[data-hero="title"]', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 })
    .fromTo('[data-hero="sub"]',   { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, "-=0.55")
    .fromTo('[data-hero="cta"]',   { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.45")
    .fromTo('[data-hero="bullets"]', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.4")
    .fromTo('[data-hero="img-main"]', { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.9 }, "-=0.9")
    .fromTo('[data-hero="img-card"]', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7 }, "-=0.55")
    .fromTo('[data-hero="img-glass"]',{ opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7 }, "-=0.45");

  // gentle float on the hero impact card
  gsap.to('[data-hero="img-card"]', { y: "+=10", duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.4 });

  /* ---------- Generic reveals ---------- */
  gsap.utils.toArray("[data-reveal]").forEach(function (el) {
    gsap.fromTo(el, { y: 48, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.9, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%" }
    });
  });

  /* ---------- Staggered groups ---------- */
  gsap.utils.toArray("[data-stagger]").forEach(function (group) {
    var items = group.children;
    gsap.fromTo(items, { y: 54, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.12,
      scrollTrigger: { trigger: group, start: "top 82%" }
    });
  });

  /* ---------- Model section: scroll-drawn line + active block ---------- */
  var track = document.querySelector("[data-model-track]");
  if (track) {
    var fill = track.querySelector(".model-line-fill");
    if (fill) {
      gsap.fromTo(fill, { scaleY: 0 }, {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: track, start: "top 70%", end: "bottom 75%", scrub: 0.6 }
      });
    }
    var blocks = gsap.utils.toArray(".model-block", track);
    function setActive(i) {
      blocks.forEach(function (b, idx) {
        gsap.to(b, { opacity: idx === i ? 1 : 0.4, duration: 0.4, overwrite: "auto" });
        var dot = b.querySelector(".model-dot");
        if (dot) gsap.to(dot, { scale: idx === i ? 1.6 : 1, duration: 0.4, overwrite: "auto", transformOrigin: "center" });
      });
    }
    blocks.forEach(function (b, i) {
      ScrollTrigger.create({
        trigger: b, start: "top 55%", end: "bottom 55%",
        onEnter: function () { setActive(i); },
        onEnterBack: function () { setActive(i); }
      });
    });
    setActive(0);
  }

  /* ---------- Opportunity "storyline": scroll-drawn line through the cards ---------- */
  (function storyline() {
    var grid = document.querySelector("[data-storyline]");
    if (!grid) return;
    var icons = Array.prototype.slice.call(grid.querySelectorAll(".opp-icon"));
    if (icons.length < 2) return;
    var NS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "storyline-svg");
    svg.setAttribute("preserveAspectRatio", "none");
    var bg = document.createElementNS(NS, "path"); bg.setAttribute("class", "sl-bg");
    var dotsG = document.createElementNS(NS, "g");
    var draw = document.createElementNS(NS, "path"); draw.setAttribute("class", "sl-draw");
    var ring = document.createElementNS(NS, "path"); ring.setAttribute("class", "sl-ring");
    var core = document.createElementNS(NS, "path"); core.setAttribute("class", "sl-core");
    svg.appendChild(bg); svg.appendChild(draw); svg.appendChild(dotsG); svg.appendChild(ring); svg.appendChild(core);
    grid.insertBefore(svg, grid.firstChild);

    var L = 0, lastP = 0;
    function offsetWithin(el, anc) { var x = 0, y = 0, n = el; while (n && n !== anc) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; } return { x: x, y: y }; }
    function smooth(pts) {
      if (pts.length < 2) return "";
      var d = "M " + pts[0].x + " " + pts[0].y;
      for (var i = 0; i < pts.length - 1; i++) {
        var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
        var c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
        var c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
        d += " C " + c1x + " " + c1y + " " + c2x + " " + c2y + " " + p2.x + " " + p2.y;
      }
      return d;
    }
    function apply(p) {
      lastP = p;
      draw.style.strokeDashoffset = L * (1 - p);
      var off = -(L * p);
      ring.style.strokeDashoffset = off;
      core.style.strokeDashoffset = off;
    }
    function build() {
      var gw = grid.offsetWidth, gh = grid.offsetHeight;
      if (!gw || !gh) return;
      svg.setAttribute("viewBox", "0 0 " + gw + " " + gh);
      var raw = icons.map(function (ic) { var o = offsetWithin(ic, grid); return { x: o.x + ic.offsetWidth / 2, y: o.y + ic.offsetHeight / 2, w: ic.offsetWidth }; });
      // cluster icons into rows by y
      var thr = Math.max(48, raw[0].w * 1.6), rows = [];
      raw.slice().sort(function (a, b) { return a.y - b.y; }).forEach(function (p) {
        var r = rows[rows.length - 1];
        if (r && Math.abs(p.y - r.y) < thr) r.pts.push(p); else rows.push({ y: p.y, pts: [p] });
      });
      var cols = rows[0].pts.length;
      var path = [], stops = [];
      if (cols <= 1) {
        // mobile: clean vertical rail in the indented left gutter (no text crossing)
        var sx = 18;
        raw.slice().sort(function (a, b) { return a.y - b.y; }).forEach(function (p) { path.push({ x: sx, y: p.y }); stops.push({ x: sx, y: p.y }); });
      } else {
        // desktop/tablet: boustrophedon through the icons; switch rows via the empty column gutter
        rows.forEach(function (row, ri) {
          var items = row.pts.slice().sort(function (a, b) { return a.x - b.x; });
          if (ri % 2 === 1) items.reverse();
          items.forEach(function (p) { path.push({ x: p.x, y: p.y }); stops.push({ x: p.x, y: p.y }); });
          if (ri < rows.length - 1) {
            var last = items[items.length - 1];
            var nextItems = rows[ri + 1].pts.slice().sort(function (a, b) { return a.x - b.x; });
            if ((ri + 1) % 2 === 1) nextItems.reverse();
            var nf = nextItems[0];
            var dip = Math.min(46, last.w * 1.9);
            var dipX = last.x > gw / 2 ? last.x - dip : last.x + dip; // step into the gutter, away from the card body
            path.push({ x: dipX, y: last.y + 8 });
            path.push({ x: dipX, y: nf.y - 8 });
          }
        });
      }
      var d = smooth(path);
      bg.setAttribute("d", d); draw.setAttribute("d", d); ring.setAttribute("d", d); core.setAttribute("d", d);
      dotsG.textContent = "";
      stops.forEach(function (s) {
        var c = document.createElementNS(NS, "circle");
        c.setAttribute("cx", s.x); c.setAttribute("cy", s.y); c.setAttribute("r", 4); c.setAttribute("class", "sl-stop");
        dotsG.appendChild(c);
      });
      L = draw.getTotalLength();
      draw.style.strokeDasharray = L;
      ring.style.strokeDasharray = "0.1 " + (L + 20);
      core.style.strokeDasharray = "0.1 " + (L + 20);
      apply(lastP);
    }
    build();
    var obj = { p: 0 };
    gsap.to(obj, {
      p: 1, ease: "none",
      scrollTrigger: { trigger: grid, start: "top 80%", end: "bottom 70%", scrub: 1 },
      onUpdate: function () { apply(obj.p); }
    });
    var rt;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { build(); ScrollTrigger.refresh(); }, 200); });
    window.addEventListener("load", function () { build(); ScrollTrigger.refresh(); });
  })();

  /* ---------- Project: subtle video parallax + card rise ---------- */
  var pcard = document.querySelector("[data-project-card]");
  if (pcard) {
    gsap.fromTo(pcard, { y: 60, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.9, ease: "power3.out",
      scrollTrigger: { trigger: pcard, start: "top 88%" }
    });
  }
  var pvideo = document.querySelector("#project video");
  if (pvideo) {
    gsap.fromTo(pvideo, { scale: 1.08 }, {
      scale: 1, ease: "none",
      scrollTrigger: { trigger: pvideo, start: "top bottom", end: "bottom top", scrub: true }
    });
    // ensure autoplay kicks in
    var p = pvideo.play(); if (p && p.catch) p.catch(function () {});
  }

  /* ---------- Footer wordmark drift ---------- */
  var mark = document.querySelector("[data-footer-mark]");
  if (mark) {
    gsap.fromTo(mark, { xPercent: -6 }, {
      xPercent: 6, ease: "none",
      scrollTrigger: { trigger: mark, start: "top bottom", end: "bottom top", scrub: true }
    });
  }

  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
