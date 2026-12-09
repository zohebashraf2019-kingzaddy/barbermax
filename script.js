/* Maxwell's Barbershop — interactions */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const initials = n => n.split(" ").map(p => p[0]).join("").slice(0, 2);
  const firstName = n => n.split(" ")[0];

  /* ---------- Nav ---------- */
  const nav = $(".nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const toggle = $(".nav__toggle");
  const drawer = $(".drawer");
  const setDrawer = open => {
    document.body.classList.toggle("drawer-open", open);
    toggle.setAttribute("aria-expanded", open);
    drawer.setAttribute("aria-hidden", !open);
  };
  toggle.addEventListener("click", () => setDrawer(!document.body.classList.contains("drawer-open")));
  $$("a", drawer).forEach(a => a.addEventListener("click", () => setDrawer(false)));

  /* Logo / back-to-top: always scroll to the very top */
  $$('a[href="#top"]').forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    setDrawer(false);
    window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    history.replaceState(null, "", location.pathname + location.search);
  }));

  /* ---------- Barbers ---------- */
  const grid = $("#barberGrid");
  const portrait = (b, cls) => b.photo
    ? `<img src="${esc(b.photo)}" alt="${esc(b.name)}" class="${cls}" loading="lazy" />`
    : `<div class="${cls} monogram" aria-hidden="true"><span>${esc(initials(b.name))}</span></div>`;

  grid.innerHTML = BARBERS.map((b, i) => `
    <article class="barber reveal" style="--d:${i * 70}ms">
      <div class="barber__frame">
        ${portrait(b, "barber__img")}
        <span class="barber__chair">Chair ${esc(b.chair)}</span>
      </div>
      <div class="barber__body">
        <h3 class="barber__name">${esc(b.name)}</h3>
        <p class="barber__tags">${b.specialties.map(esc).join(" · ")}</p>
        <p class="barber__bio">${esc(b.bio)}</p>
        <div class="barber__actions">
          <a class="btn btn--brass btn--sm" href="${esc(b.booking)}" target="_blank" rel="noopener">Book with ${esc(firstName(b.name))}</a>
          <button class="btn btn--text" data-profile="${esc(b.id)}">Full profile</button>
        </div>
      </div>
    </article>`).join("");

  /* Profile modal */
  const modal = $("#barberModal");
  const modalBody = $("#modalBody");
  let lastFocus = null;
  const openProfile = id => {
    const b = BARBERS.find(x => x.id === id);
    if (!b) return;
    modalBody.innerHTML = `
      <div class="profile">
        <div class="profile__media">${portrait(b, "profile__img")}</div>
        <div class="profile__info">
          <p class="eyebrow">Chair ${esc(b.chair)} · ${esc(b.title)}</p>
          <h3 id="modalName" class="profile__name">${esc(b.name)}</h3>
          <ul class="profile__tags">${b.specialties.map(s => `<li>${esc(s)}</li>`).join("")}</ul>
          <p class="profile__bio">${esc(b.bio)}</p>
          <dl class="profile__menu">
            <div><dt>Haircut</dt><dd>$35</dd></div>
            <div><dt>Beard Trim</dt><dd>$25</dd></div>
            <div><dt>Cut + Beard</dt><dd>$45</dd></div>
            <div><dt>Straight Razor Shave</dt><dd>$35</dd></div>
          </dl>
          <div class="profile__actions">
            <a class="btn btn--brass" href="${esc(b.booking)}" target="_blank" rel="noopener">Book with ${esc(firstName(b.name))}</a>
            ${b.instagram ? `<a class="btn btn--ghost" href="${esc(b.instagram)}" target="_blank" rel="noopener">Instagram</a>` : ""}
          </div>
          <p class="profile__note">Tue–Sat · Cash only · Book up to 7 days out</p>
        </div>
      </div>`;
    lastFocus = document.activeElement;
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add("is-open"));
    document.body.classList.add("no-scroll");
    $(".modal__close", modal).focus();
  };
  const closeProfile = () => {
    modal.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    setTimeout(() => { modal.hidden = true; }, 250);
    lastFocus && lastFocus.focus();
  };
  grid.addEventListener("click", e => {
    const btn = e.target.closest("[data-profile]");
    if (btn) openProfile(btn.dataset.profile);
  });
  $$("[data-close]", modal).forEach(el => el.addEventListener("click", closeProfile));

  /* ---------- Gallery ---------- */
  const gGrid = $("#galleryGrid");
  gGrid.innerHTML = GALLERY.map((g, i) => `
    <figure class="tile ${g.size ? "tile--" + g.size : ""}" data-cat="${esc(g.category)}" data-index="${i}" tabindex="0" role="button" aria-label="Open photo: ${esc(g.caption)}">
      <img src="${esc(g.src)}" alt="${esc(g.alt)}" loading="lazy" />
      <figcaption>${esc(g.caption)}</figcaption>
    </figure>`).join("");

  let current = "all";
  $$(".filter").forEach(btn => btn.addEventListener("click", () => {
    current = btn.dataset.filter;
    $$(".filter").forEach(b => { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-selected", b === btn); });
    $$(".tile", gGrid).forEach(t => t.classList.toggle("is-hidden", current !== "all" && t.dataset.cat !== current));
  }));

  /* Lightbox (navigates within current filter) */
  const lb = $("#lightbox"), lbImg = $("#lightboxImg"), lbCap = $("#lightboxCap");
  let lbList = [], lbPos = 0;
  const showLb = () => {
    const g = GALLERY[lbList[lbPos]];
    lbImg.src = g.src; lbImg.alt = g.alt; lbCap.textContent = g.caption;
  };
  const openLb = idx => {
    lbList = $$(".tile:not(.is-hidden)", gGrid).map(t => +t.dataset.index);
    lbPos = Math.max(0, lbList.indexOf(idx));
    showLb();
    lb.hidden = false;
    requestAnimationFrame(() => lb.classList.add("is-open"));
    document.body.classList.add("no-scroll");
  };
  const closeLb = () => {
    lb.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    setTimeout(() => { lb.hidden = true; }, 250);
  };
  const stepLb = d => { lbPos = (lbPos + d + lbList.length) % lbList.length; showLb(); };
  gGrid.addEventListener("click", e => { const t = e.target.closest(".tile"); if (t) openLb(+t.dataset.index); });
  gGrid.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("tile")) { e.preventDefault(); openLb(+e.target.dataset.index); } });
  $(".lightbox__close").addEventListener("click", closeLb);
  $(".lightbox__prev").addEventListener("click", () => stepLb(-1));
  $(".lightbox__next").addEventListener("click", () => stepLb(1));
  lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });

  document.addEventListener("keydown", e => {
    if (!lb.hidden) {
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") stepLb(-1);
      if (e.key === "ArrowRight") stepLb(1);
    } else if (!modal.hidden && e.key === "Escape") closeProfile();
  });

  /* ---------- Reviews ---------- */
  $("#reviewTrack").innerHTML = REVIEWS.map((r, i) => `
    <blockquote class="review reveal" style="--d:${i * 80}ms">
      <span class="review__mark" aria-hidden="true">“</span>
      <p class="review__text">${esc(r.text)}</p>
      <footer class="review__foot">
        <span class="review__avatar" aria-hidden="true">${esc(r.name[0])}</span>
        <span><strong>${esc(r.name)}</strong><small>Recommends · ${esc(r.source)} · ${esc(r.date)}</small></span>
        ${r.tag ? `<em class="review__tag">${esc(r.tag)}</em>` : ""}
      </footer>
    </blockquote>`).join("");

  /* ---------- Then / Now compare ---------- */
  $$("[data-compare]").forEach(c => {
    const range = $(".compare__range", c);
    const set = v => c.style.setProperty("--pos", v + "%");
    range.addEventListener("input", () => set(range.value));
    set(range.value);
  });

  /* ---------- Reel videos ---------- */
  $$(".reel__frame").forEach(frame => {
    const video = $("video", frame), sound = $(".reel__sound", frame);
    new IntersectionObserver(([en]) => {
      if (en.isIntersecting) video.play().catch(() => {}); else video.pause();
    }, { threshold: 0.4 }).observe(video);
    sound.addEventListener("click", () => {
      const turnOn = video.muted;
      if (turnOn) $$(".reel__frame video").forEach(v => { if (v !== video) { v.muted = true; const b = $(".reel__sound", v.parentElement); b.textContent = "Sound off"; } });
      video.muted = !turnOn;
      sound.textContent = turnOn ? "Sound on" : "Sound off";
      sound.setAttribute("aria-label", turnOn ? "Turn sound off" : "Turn sound on");
      video.play().catch(() => {});
    });
  });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach(el => io.observe(el));

  /* Floating book button: show after hero */
  const floatBtn = $(".book-float");
  const heroIo = new IntersectionObserver(([en]) => floatBtn.classList.toggle("is-on", !en.isIntersecting), { threshold: 0.1 });
  heroIo.observe($(".hero"));

  $("#year").textContent = new Date().getFullYear();
})();
