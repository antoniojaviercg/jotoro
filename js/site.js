(() => {
  const D = window.JOTORO, ES = window.JOTORO_ES || { page: {}, days: {}, text: {} }, IMG = "assets/img/";
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const slug = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const money = n => n == null ? "" : "$" + (Number.isInteger(n) ? n : n.toFixed(2));

  /* ---------- Language: English (default) or Spanish ---------- */
  const SAVE = "jotoro-lang";
  let lang = "en";
  try { if (localStorage.getItem(SAVE) === "es") lang = "es"; } catch (e) {}
  const es = () => lang === "es";
  /* t("English text", {vars}) gives the Spanish version from translations.js when Spanish is on */
  const t = (en, v) => {
    let s = es() && ES.text[en] != null ? ES.text[en] : en;
    if (v) for (const k in v) s = s.replace("{" + k + "}", v[k]);
    return s;
  };

  /* Times: "10pm" in English, "10 p. m." in Spanish */
  const clock = h => (Math.floor(h) % 12 || 12) + (h % 1 ? ":" + String(Math.round(h % 1 * 60)).padStart(2, "0") : "");
  const hr = h => es()
    ? (h % 24 === 0 ? "medianoche" : h === 12 ? "mediodía" : clock(h) + (h % 24 < 12 ? " a. m." : " p. m."))
    : (h % 24 === 0 ? "midnight" : h === 12 ? "noon" : clock(h) + (h % 24 < 12 ? "am" : "pm"));
  /* "at 10pm" needs an article in Spanish: "las 10 p. m.", "la 1 p. m.", "la medianoche" */
  const at = h => !es() ? hr(h) : h % 24 === 0 ? "la medianoche" : h === 12 ? "el mediodía" : (clock(h) === "1" ? "la " : "las ") + hr(h);
  const day = d => es() ? ES.days[d] || d : d;

  /* Fixed texts in the HTML (marked with data-i18n) */
  function pageText() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      if (el.dataset.en == null) el.dataset.en = el.innerHTML;
      const s = es() && ES.page[el.dataset.i18n];
      el.innerHTML = s || el.dataset.en;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(el => el.dataset.i18nAttr.split(";").forEach(pair => {
      const [attr, key] = pair.split(":"), keep = "en" + attr.replace(/[^a-z]/g, "");
      if (el.dataset[keep] == null) el.dataset[keep] = el.getAttribute(attr) || "";
      el.setAttribute(attr, es() && ES.page[key] || el.dataset[keep]);
    }));
    const b = $("#lang");
    if (b) b.innerHTML = es() ? '<span lang="en">English</span>' : '<span lang="es">Español</span>';
  }

  /* Current day and time in Tampa, wherever the visitor is */
  function tampa() {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "long", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date()).map(x => [x.type, x.value]));
    return { d: D.hours.findIndex(h => h.day === p.weekday), t: +p.hour + p.minute / 60 };
  }
  const now = tampa(), today = D.hours[now.d];
  const all = D.menu.flatMap(t => t.sections.flatMap(s => s.items || []));
  const body = i => `<span class="row"><span>${esc(t(i.name))}</span><span class="price">${money(i.price)}</span></span>${i.desc ? `<span class="desc">${esc(t(i.desc))}</span>` : ""}${i.fav ? `<span class="fav">${t("JoToro favorite")}</span>` : ""}`;

  function home() {
    /* Promo bar */
    const promo = $("#promo"), P = D.promo;
    if (promo && P.active && (!P.days.length || P.days.includes(now.d))) {
      promo.innerHTML = `${esc(t(P.text))} <a href="${esc(P.link)}">${esc(t(P.linkText))}</a>`;
      promo.hidden = false;
    }

    /* Open / closed */
    const st = $("#status");
    if (st) {
      const open = now.t >= today.open && now.t < today.close;
      st.classList.toggle("open", open);
      st.textContent = open ? t("Open now until {t}", { t: at(today.close) })
        : now.t < today.open ? t("Opens today at {t}", { t: at(today.open) })
        : t("Closed now. Opens tomorrow at {t}", { t: at(D.hours[(now.d + 1) % 7].open) });
    }

    /* Hours table, Monday first */
    const ht = $("#hours");
    if (ht) ht.innerHTML = [1, 2, 3, 4, 5, 6, 0].map(i => { const h = D.hours[i];
      return `<tr${i === now.d ? ' class="today"' : ""}><th scope="row">${day(h.day)}${i === now.d ? " " + t("(today)") : ""}</th><td>${t("{a} to {b}", { a: hr(h.open), b: hr(h.close) })}</td></tr>`; }).join("");

    /* Home favorites */
    const fv = $("#favs");
    if (fv) fv.innerHTML = D.homeFavorites.map(n => all.find(i => i.name === n)).filter(i => i && i.photo)
      .map(i => `<li><a class="dish-card" href="menu.html#${slug(i.name)}"><span class="ph"><img src="${IMG + i.photo}" alt="" loading="lazy"></span><span class="row"><span>${esc(t(i.name))}</span><span class="price">${money(i.price)}</span></span><span class="desc">${esc(t(i.desc || ""))}</span></a></li>`).join("");
  }

  /* ---------- Google reviews: rating + short quotes, fading every 5 seconds ---------- */
  const rvSlot = $("#reviews-slot");
  let rvTimer, rvShow, rvHold = false, rvI = 0;
  function reviews() {
    if (!rvSlot) return;
    clearInterval(rvTimer);
    const G = D.reviews || {};
    const quotes = (G.quotes || []).filter(r => r && r.text);
    const full = Math.round(G.rating || 0);
    rvSlot.innerHTML = `<section class="sec reviews on-dark" id="reviews" aria-labelledby="h-rv"><div class="wrap">
  <div class="rv-head">
    <h2 id="h-rv">${esc(t(G.title || "What people are saying"))}</h2>
    ${G.rating ? `<p class="rv-score"><strong>${G.rating.toFixed(1)}</strong> <span class="stars" role="img" aria-label="${t("{r} out of 5 stars", { r: G.rating.toFixed(1) })}">${"★".repeat(full)}<span aria-hidden="true">${"★".repeat(5 - full)}</span></span> <span>${G.count ? t("{n} reviews on Google", { n: G.count.toLocaleString("en-US") }) : t("on Google")}</span></p>` : ""}
    <a class="btn btn-line" href="${esc(G.googleUrl)}" target="_blank" rel="noopener">${t("Read all reviews on Google")}</a>
  </div>
  <div class="rv-box">
    ${quotes.length ? `<div class="rv-stage">${quotes.map((r, i) => `
      <blockquote class="rv${i === rvI % quotes.length ? " on" : ""}"${i === rvI % quotes.length ? "" : ' aria-hidden="true"'}>
        <p lang="en">“${esc(r.text)}”</p>
        <footer>— ${r.name ? esc(r.name) + ", " : ""}${t("Google review")}</footer>
      </blockquote>`).join("")}
    </div>` : `<p class="rv-empty">${t("Our guests review us on Google every week. Tap the button to read what they say.")}</p>`}
  </div>
</div></section>`;

    /* Next quote every 5 seconds; stops while the mouse is over it */
    rvShow = null;
    if (quotes.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const slides = [...rvSlot.querySelectorAll(".rv")], box = $(".rv-box", rvSlot);
      rvI %= slides.length;
      rvShow = () => {
        slides[rvI].classList.remove("on"); slides[rvI].setAttribute("aria-hidden", "true");
        rvI = (rvI + 1) % slides.length;
        slides[rvI].classList.add("on"); slides[rvI].removeAttribute("aria-hidden");
      };
      box.addEventListener("pointerenter", () => { rvHold = true; rvRun(); });
      box.addEventListener("pointerleave", () => { rvHold = false; rvRun(); });
      rvRun();
    }
  }
  function rvRun() {
    clearInterval(rvTimer);
    if (rvShow && !rvHold && !document.hidden) rvTimer = setInterval(rvShow, 5000);
  }
  document.addEventListener("visibilitychange", rvRun);

  /* Search engine data, built from the same content */
  const ld = document.createElement("script");
  ld.type = "application/ld+json";
  const pad = h => h === 24 ? "23:59" : String(Math.floor(h)).padStart(2, "0") + ":" + String(Math.round(h % 1 * 60)).padStart(2, "0");
  ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "Restaurant", name: "JoToro Kitchen & Tequila Bar", url: "https://www.jotoro.com/", image: "https://www.jotoro.com/assets/img/storefront-day.jpg", telephone: "+1-855-352-8676", servesCuisine: ["Tex-Mex", "Mexican"], priceRange: "$$", acceptsReservations: "https://www.opentable.com/r/jotoro-reservations-tampa?restref=1088101", hasMenu: "https://www.jotoro.com/menu.html",
    address: { "@type": "PostalAddress", streetAddress: "615 Channelside Drive #114", addressLocality: "Tampa", addressRegion: "FL", postalCode: "33602", addressCountry: "US" }, geo: { "@type": "GeoCoordinates", latitude: 27.9434725, longitude: -82.4475534 },
    openingHoursSpecification: D.hours.map(h => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.day, opens: pad(h.open), closes: pad(h.close) })), sameAs: ["https://www.instagram.com/jotorotpa/", "https://www.facebook.com/JotoroTPA"],
    ...(D.reviews && D.reviews.rating && D.reviews.count ? { aggregateRating: { "@type": "AggregateRating", ratingValue: D.reviews.rating, reviewCount: D.reviews.count, bestRating: 5 } } : {}) });
  document.head.append(ld);

  /* ---------- Menu page ---------- */
  const root = $("#menu");
  let draw = () => {};
  if (root) {
    const tabs = $("#tabs"), jump = $("#jump"), q = $("#q"), dlg = $("#dish"), live = $("#count");
    let cur = 0, spy;

    const section = s => {
      let h = `<section class="msec" id="${slug(s.name)}"><h2>${esc(t(s.name))}</h2>${s.note ? `<p class="note">${esc(t(s.note))}</p>` : ""}`;
      if (s.rows) return h + `<table class="pours"><thead><tr><th scope="col"><span class="vh">${t("Name")}</span></th>${s.columns.map(c => `<th scope="col">${t(c)}</th>`).join("")}</tr></thead><tbody>${s.rows.map(r => `<tr><th scope="row">${esc(r[0])}</th><td>${money(r[1])}</td><td>${money(r[2])}</td></tr>`).join("")}</tbody></table></section>`;
      if (s.groups) return h + `<div class="lists">${s.groups.map(g => `<div><h3>${esc(t(g.name))}</h3><ul>${g.items.map(i => `<li class="row"><span>${esc(t(i[0]))}</span><span class="price">${money(i[1])}</span></li>`).join("")}</ul></div>`).join("")}</div></section>`;
      const pics = s.items.filter(i => i.photo), rest = s.items.filter(i => !i.photo);
      const cards = pics.map(i => `<button class="dish-card" id="${slug(i.name)}" data-n="${esc(i.name)}" aria-haspopup="dialog"><span class="ph"><img src="${IMG + i.photo}" alt="" loading="lazy"></span><span>${body(i)}</span></button>`);
      if (cards.length) h += `<div class="cards${cards.length === 1 ? " one" : ""}">${cards.join("")}</div>`;
      if (rest.length) h += `<ul class="items">${rest.map(i => `<li id="${slug(i.name)}">${body(i)}</li>`).join("")}</ul>`;
      return h + "</section>";
    };

    /* Keep only what matches the search, in every tab (finds English and Spanish words) */
    const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    const both = s => s + " " + (ES.text[s] || "");
    function filter(term) {
      const words = norm(term).split(/\s+/).filter(Boolean).map(w => [w, ...((ES.search || {})[w] || "").split(" ").filter(Boolean)]);
      const hit = (...x) => { const s = norm(x.map(both).join(" ")); return words.every(alts => alts.some(w => s.includes(w))); };
      return D.menu.flatMap(t => t.sections).map(s => {
        const c = { ...s };
        if (s.items) c.items = s.items.filter(i => hit(s.name, i.name, i.desc || ""));
        if (s.rows) c.rows = s.rows.filter(r => hit(s.name, r[0]));
        if (s.groups) c.groups = s.groups.map(g => ({ ...g, items: g.items.filter(i => hit(s.name, g.name, i[0])) })).filter(g => g.items.length);
        c.n = (c.items || c.rows || []).length + (c.groups || []).reduce((a, g) => a + g.items.length, 0);
        return c;
      }).filter(s => s.n);
    }

    draw = () => {
      const term = q.value.trim(), secs = term ? filter(term) : D.menu[cur].sections;
      tabs.innerHTML = D.menu.map((x, i) => `<button role="tab" id="t${i}" aria-controls="menu" aria-selected="${!term && i === cur}" tabindex="${i === cur ? 0 : -1}">${t(x.tab)}</button>`).join("");
      jump.innerHTML = secs.map(s => `<a href="#${slug(s.name)}">${esc(t(s.name))}</a>`).join("");
      root.innerHTML = secs.length ? secs.map(section).join("") : `<p class="none">${t("Nothing on the menu matches “{q}”. Try “shrimp”, “birria” or “spicy”.", { q: esc(term) })}</p>`;
      const n = secs.reduce((a, s) => a + (s.n || 0), 0);
      live.textContent = term ? t(n === 1 ? "{n} result" : "{n} results", { n }) : "";
      spy && spy.disconnect();
      spy = new IntersectionObserver(list => list.forEach(e => {
        if (!e.isIntersecting) return;
        jump.querySelectorAll("a").forEach(a => {
          const on = a.hash === "#" + e.target.id;
          a.classList.toggle("on", on);
          if (on) jump.scrollTo({ left: a.offsetLeft - jump.offsetLeft - 20, behavior: "smooth" });
        });
      }), { rootMargin: "-30% 0px -65% 0px" });
      root.querySelectorAll(".msec").forEach(s => spy.observe(s));
    };
    function go(i, focus) {
      cur = i; q.value = ""; draw();
      const y = $(".mnav").parentElement.offsetTop + $(".mhead").offsetHeight;
      if (scrollY > y) scrollTo({ top: y, behavior: "instant" });
      if (focus) $("#t" + i).focus();
    }
    tabs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) go(+b.id.slice(1), true); });
    tabs.addEventListener("keydown", e => {
      const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (s) { e.preventDefault(); go((cur + s + D.menu.length) % D.menu.length, true); }
    });
    q.addEventListener("input", draw);

    root.addEventListener("click", e => {
      const b = e.target.closest("button.dish-card"); if (!b) return;
      const i = all.find(x => x.name === b.dataset.n);
      dlg.innerHTML = `<img src="${IMG + i.photo}" alt="${esc(t(i.name))}"><div class="in">${body(i)}<div class="btns"><a class="btn btn-hot" href="${esc(D.orderUrl)}" target="_blank" rel="noopener">${t("Order online")}</a><button class="btn btn-line" data-close>${t("Close")}</button></div></div>`;
      dlg.setAttribute("aria-label", t(i.name));
      dlg.showModal();
    });
    dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest("[data-close]")) dlg.close(); });

    /* Links like menu.html#drinks or menu.html#birria-tacos */
    function fromHash() {
      const id = decodeURIComponent(location.hash.slice(1)); if (!id) return;
      const x = D.menu.findIndex(x => slug(x.tab) === id || x.sections.some(s => slug(s.name) === id || (s.items || []).some(i => slug(i.name) === id)));
      if (x < 0) return;
      if (x !== cur) { cur = x; draw(); }
      const el = document.getElementById(id);
      if (el) requestAnimationFrame(() => el.scrollIntoView({ block: el.matches(".msec") ? "start" : "center", behavior: "instant" }));
    }
    draw(); fromHash();
    addEventListener("hashchange", () => { if (!document.getElementById(location.hash.slice(1))) fromHash(); });
  }

  /* Draw everything in the chosen language */
  function render() { pageText(); home(); reviews(); draw(); }
  pageText(); home(); reviews();

  /* The EN / ES button */
  const btn = $("#lang");
  if (btn) btn.addEventListener("click", () => {
    lang = es() ? "en" : "es";
    try { localStorage.setItem(SAVE, lang); } catch (e) {}
    render();
    btn.focus();
  });
})();
