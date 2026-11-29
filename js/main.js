/* Sabrina Cesar · Portfólio — interactions */
(() => {
  "use strict";

  const doc = document.documentElement;
  doc.classList.add("js");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- Reveal on scroll ---------- */
  const revealEls = $$("[data-reveal]");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- Header state, progress bar, parallax, spin ---------- */
  const header = $(".site-header");
  const bar = $(".progress span");
  const speedEls = $$("[data-speed]");
  const spinEls = $$("[data-spin]");
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    const max = doc.scrollHeight - window.innerHeight;
    header.classList.toggle("is-scrolled", y > 40);
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    if (!reduceMotion) {
      const vh = window.innerHeight;
      speedEls.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const offset = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.speed);
        el.style.translate = `0 ${offset.toFixed(1)}px`;
      });
      spinEls.forEach((el) => {
        el.style.rotate = `${(y * parseFloat(el.dataset.spin)).toFixed(1)}deg`;
      });
    }
    ticking = false;
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- Active nav link ---------- */
  const navLinks = $$(".nav a");
  const sections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const navIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${e.target.id}`));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => navIO.observe(s));
  }

  /* ---------- Mobile menu ---------- */
  const toggle = $(".menu-toggle");
  const nav = $("#nav");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    nav.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  navLinks.forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

  /* ---------- Multiplayer cursors that follow the visitor ----------
     While the pointer is inside `area`, `cursor` glides after it; when the
     pointer leaves, the cursor glides back to its resting spot. */
  function followPointer(area, cursor) {
    if (!area || !cursor || !finePointer || reduceMotion) return;
    let target = { x: 0, y: 0 };
    let pos = { x: 0, y: 0 };
    let active = false;
    let raf = null;

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.14;
      pos.y += (target.y - pos.y) * 0.14;
      cursor.style.transform = `translate(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px)`;
      if (Math.abs(target.x - pos.x) > 0.3 || Math.abs(target.y - pos.y) > 0.3 || active) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = null;
      }
    };
    const start = () => { if (!raf) raf = requestAnimationFrame(loop); };

    area.addEventListener("pointermove", (e) => {
      // offset relative to the cursor's resting point (ignores current transform)
      const r = cursor.getBoundingClientRect();
      const homeX = r.left - pos.x;
      const homeY = r.top - pos.y;
      target = { x: e.clientX - homeX + 6, y: e.clientY - homeY + 6 };
      active = true;
      start();
    });
    area.addEventListener("pointerleave", () => {
      target = { x: 0, y: 0 };
      active = false;
      start();
    });
  }

  followPointer($(".hero"), $("#youCursor"));                       // "você" in the hero
  followPointer($(".tools-card"), $(".tools-card .cursor--static")); // green one in "softwares"

  /* ---------- Project mockups: 3D tilt ---------- */
  if (finePointer && !reduceMotion) {
    $$("[data-tilt]").forEach((wrap) => {
      const img = $("img", wrap);
      wrap.addEventListener("pointermove", (e) => {
        const r = wrap.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        img.style.setProperty("--ry", `${(px * 8).toFixed(2)}deg`);
        img.style.setProperty("--rx", `${(-py * 8).toFixed(2)}deg`);
        img.style.setProperty("--s", "1.02");
      });
      wrap.addEventListener("pointerleave", () => {
        img.style.setProperty("--ry", "0deg");
        img.style.setProperty("--rx", "0deg");
        img.style.setProperty("--s", "1");
      });
    });
  }

  /* ---------- Copy e-mail ---------- */
  const toast = $(".toast");
  let toastTimer;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
  };
  $$("[data-copy]").forEach((btn) =>
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        showToast("E-mail copiado! ✦");
      } catch {
        showToast(btn.dataset.copy);
      }
    })
  );

  /* ---------- Infinite marquee ---------- */
  const marquee = $(".marquee");
  const track = marquee && $(".marquee-track", marquee);
  const group = track && $(".marquee-group", track);
  if (marquee && track && group && !reduceMotion) {
    const BASE_SPEED = 60; // px per second
    let groupWidth = 0;
    let x = 0;
    let direction = 1; // 1 = left, -1 = right (follows scroll direction)
    let boost = 0; // extra speed from scrolling, decays over time
    let hovering = false;
    let last = performance.now();
    let lastScrollY = window.scrollY;

    // Fill the track with enough copies to cover the viewport + one extra group,
    // so wrapping by exactly one group width is invisible.
    const build = () => {
      $$(".marquee-group", track).slice(1).forEach((g) => g.remove());
      groupWidth = group.getBoundingClientRect().width;
      if (!groupWidth) return;
      const copies = Math.ceil(marquee.clientWidth / groupWidth) + 1;
      for (let i = 0; i < copies; i++) track.appendChild(group.cloneNode(true));
      x = ((x % groupWidth) - groupWidth) % groupWidth;
    };

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const speed = hovering ? 0 : BASE_SPEED + boost;
      x -= speed * direction * dt;
      // wrap seamlessly in both directions
      if (x <= -groupWidth) x += groupWidth;
      if (x > 0) x -= groupWidth;
      track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      boost *= 0.92;
      requestAnimationFrame(tick);
    };

    window.addEventListener(
      "scroll",
      () => {
        const dy = window.scrollY - lastScrollY;
        lastScrollY = window.scrollY;
        if (dy !== 0) direction = dy > 0 ? 1 : -1;
        boost = Math.min(boost + Math.abs(dy) * 2, 480);
      },
      { passive: true }
    );
    marquee.addEventListener("pointerenter", () => (hovering = true));
    marquee.addEventListener("pointerleave", () => (hovering = false));

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(build, 150);
    });

    // measure after web fonts load so the group width is correct
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
      build();
      requestAnimationFrame(tick);
    });
  }

  /* ---------- Current year (header + footer) ---------- */
  const currentYear = new Date().getFullYear();
  $$("[data-year]").forEach((el) => (el.textContent = currentYear));
})();
