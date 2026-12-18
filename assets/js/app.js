(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const brandById = Object.fromEntries(BRANDS.map((b) => [b.id, b]));
  const catById = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
  const prodById = Object.fromEntries([...PRODUCTS, ...DIDACTIC_PRODUCTS].map((p) => [p.id, p]));
  // versión liviana (480px) de las fotos de producto que ofrece el hosting actual
  const small = (src) => src.replace(/(product-image-\d+)\.png$/, "$1-480.png");
  // si una imagen falla, se reintenta una vez y luego se muestra un placeholder
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || img.src.startsWith("data:")) return;
    if (!img.dataset.retry) {
      img.dataset.retry = "1";
      const src = img.src;
      setTimeout(() => { img.src = src.includes("-480.png") ? src.replace("-480.png", ".png") : src + (src.includes("?") ? "&" : "?") + "r=1"; }, 1200);
    } else {
      img.classList.add("is-broken");
      img.parentElement && img.parentElement.classList.add("img-fallback");
    }
  }, true);
  const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  const waLink = (text) => `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
  const productWa = (p) => waLink(`¡Hola!\nMe interesa este producto:\n${location.origin}${location.pathname}#producto/${p.id}\nProducto: ${p.name.toUpperCase()}\n\n¡Gracias!`);

  // WhatsApp genérico
  $$("[data-wa]").forEach((a) => {
    a.href = waLink(CONTACT.whatsappGreeting);
    a.target = "_blank";
    a.rel = "noopener";
  });
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Header ---------- */
  const header = $(".header");
  const burger = $("#burger");
  const nav = $("#nav");
  const onScroll = () => header.classList.toggle("is-stuck", scrollY > 10);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const closeNav = () => { nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); };
  burger.addEventListener("click", () => {
    const open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
  });
  $$("a", nav).forEach((a) => a.addEventListener("click", closeNav));

  // Scroll-spy
  const spyLinks = $$("[data-spy]");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) spyLinks.forEach((l) => l.classList.toggle("is-active", l.dataset.spy === e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["inicio", "productos", "marcas", "empresa", "didactica", "contacto"].forEach((id) => spy.observe(document.getElementById(id)));

  /* ---------- Hero ---------- */
  const hero = $(".hero");
  const slidesEl = $("#heroSlides");
  const textEl = $("#heroText");
  const dotsEl = $("#heroDots");
  slidesEl.innerHTML = HERO.map(() => `<div class="hero__slide"></div>`).join("");
  dotsEl.innerHTML = HERO.map((s, i) => `<button role="tab" aria-label="Destacado ${i + 1}: ${esc(s.eyebrow)}"></button>`).join("");
  const slides = $$(".hero__slide", slidesEl);
  const dots = $$("button", dotsEl);
  let cur = -1, timer;
  const show = (i) => {
    cur = (i + HERO.length) % HERO.length;
    const s = HERO[cur];
    // carga diferida: el slide actual y el siguiente
    [cur, (cur + 1) % HERO.length].forEach((k) => { if (!slides[k].style.backgroundImage) slides[k].style.backgroundImage = `url('${HERO[k].bg}')`; });
    slides.forEach((el, k) => el.classList.toggle("is-on", k === cur));
    dots.forEach((el, k) => { el.classList.toggle("is-on", k === cur); el.setAttribute("aria-selected", k === cur); });
    textEl.innerHTML =
      (s.logo ? `<img class="hero__logo" src="${s.logo}" alt="${esc(s.eyebrow)}">` : `<span class="hero__eyebrow">${esc(s.eyebrow)}</span>`) +
      (cur === 0 ? `<h1>${esc(s.title)}</h1>` : `<h1 style="font-size:clamp(2.1rem,1.2rem + 3.4vw,3.9rem)">${esc(s.title)}</h1>`) +
      (s.text ? `<p class="hero__lead">${esc(s.text)}</p>` : `<p class="hero__lead">Distribuidores oficiales.</p>`);
    clearTimeout(timer);
    if (!hero.classList.contains("is-paused")) timer = setTimeout(() => show(cur + 1), 6500);
  };
  dots.forEach((d, i) => d.addEventListener("click", () => show(i)));
  $("#heroPrev").addEventListener("click", () => show(cur - 1));
  $("#heroNext").addEventListener("click", () => show(cur + 1));
  hero.addEventListener("mouseenter", () => { hero.classList.add("is-paused"); clearTimeout(timer); });
  hero.addEventListener("mouseleave", () => { hero.classList.remove("is-paused"); show(cur); });
  // swipe
  let tx = null;
  hero.addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
  hero.addEventListener("touchend", (e) => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    tx = null;
  });
  show(0);

  /* ---------- Categorías ---------- */
  const catsEl = $("#cats");
  catsEl.innerHTML = CATEGORIES.map((c, i) => `
    <button class="cat reveal" data-cat="${c.id}" style="transition-delay:${(i % 5) * 50}ms">
      <span class="cat__n">${String(i + 1).padStart(2, "0")}</span>
      <span class="cat__img"><img src="${c.img}" alt="" loading="lazy"></span>
      <span class="cat__name">${esc(c.name)}<svg><use href="#i-arrow"/></svg></span>
    </button>`).join("");

  /* ---------- Catálogo ---------- */
  const state = { cat: "", brand: "", q: "" };
  const chipsEl = $("#chips");
  const gridEl = $("#grid");
  const brandSel = $("#brandSel");
  const search = $("#search");
  chipsEl.innerHTML = `<button class="chip" data-chip="">Todos</button>` + CATEGORIES.map((c) => `<button class="chip" data-chip="${c.id}">${esc(c.name)}</button>`).join("");
  brandSel.insertAdjacentHTML("beforeend", BRANDS.map((b) => `<option value="${b.id}">${esc(b.name)}</option>`).join(""));

  const productsFor = () => PRODUCTS.filter((p) => {
    if (state.cat && !p.cats.includes(state.cat)) return false;
    if (state.brand && !(BRAND_PRODUCTS[state.brand] || []).includes(p.id)) return false;
    if (state.q) {
      const hay = norm([p.name, ...(p.body || []), ...(p.list || []), ...(p.sections || []).map((s) => s.title + " " + s.text), ...p.brands.map((b) => brandById[b].name), ...p.cats.map((c) => catById[c].name)].join(" "));
      if (!norm(state.q).split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    if (!state.cat && !state.brand && !state.q && p.soon) return true;
    return true;
  });

  const render = () => {
    const list = productsFor();
    $$(".chip", chipsEl).forEach((c) => c.classList.toggle("is-on", c.dataset.chip === state.cat));
    $$(".cat", catsEl).forEach((c) => c.classList.toggle("is-on", c.dataset.cat === state.cat));
    brandSel.value = state.brand;
    $("#count").textContent = `${list.length} ${list.length === 1 ? "producto" : "productos"}`;
    $("#empty").hidden = list.length > 0;
    gridEl.innerHTML = list.map((p, i) => {
      const cat = p.cats[0] ? catById[p.cats[0]].name : "Marcas";
      return `
      <article class="card" style="animation-delay:${Math.min(i, 8) * 40}ms">
        <button class="card__img" data-open="${p.id}" aria-label="Ver ficha de ${esc(p.name)}">
          <img src="${small(p.images[0])}" alt="${esc(p.name)}" loading="lazy" decoding="async">
          <span class="card__more">Ver ficha <svg><use href="#i-arrow"/></svg></span>
        </button>
        <div class="card__body">
          <span class="card__cat">${esc(cat)}</span>
          <h4>${esc(p.name)}</h4>
          ${p.brands.length ? `<div class="card__brands">${p.brands.map((b) => `<span>${esc(brandById[b].name)}</span>`).join("")}</div>` : ""}
          <div class="card__foot">
            <button class="btn btn--line" data-open="${p.id}">Ver detalle</button>
            <a class="card__wa" href="${productWa(p)}" target="_blank" rel="noopener" aria-label="Consultar ${esc(p.name)} por WhatsApp"><svg><use href="#i-wa"/></svg></a>
          </div>
        </div>
      </article>`;
    }).join("");
  };

  const goCatalog = () => document.getElementById("catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
  chipsEl.addEventListener("click", (e) => { const b = e.target.closest("[data-chip]"); if (!b) return; state.cat = b.dataset.chip; render(); });
  catsEl.addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (!b) return; state.cat = b.dataset.cat; state.brand = ""; state.q = ""; search.value = ""; render(); goCatalog(); });
  $$(".offer [data-cat]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); state.cat = a.dataset.cat; state.brand = ""; render(); goCatalog(); }));
  brandSel.addEventListener("change", () => { state.brand = brandSel.value; render(); });
  let qt;
  search.addEventListener("input", () => { clearTimeout(qt); qt = setTimeout(() => { state.q = search.value.trim(); render(); }, 120); });
  gridEl.addEventListener("click", (e) => { const b = e.target.closest("[data-open]"); if (b) openProduct(b.dataset.open); });
  render();

  /* ---------- Marcas ---------- */
  $("#brands").innerHTML = BRANDS.map((b, i) => {
    return `<button class="brandcard reveal" data-brand="${b.id}" style="transition-delay:${(i % 8) * 40}ms" aria-label="${esc(b.name)}: ver productos">
      <img src="${b.logo}" alt="${esc(b.name)}" loading="lazy">
    </button>`;
  }).join("");
  $("#brands").addEventListener("click", (e) => {
    const b = e.target.closest("[data-brand]");
    if (!b) return;
    state.brand = b.dataset.brand; state.cat = ""; state.q = ""; search.value = "";
    render(); goCatalog();
  });
  const logos = BRANDS.map((b) => `<img src="${b.logo}" alt="">`).join("");
  $("#marquee").innerHTML = logos + logos;

  /* ---------- División didáctica ---------- */
  const lex = DIDACTIC.lexsolar;
  $("#didacticLines").innerHTML = DIDACTIC.lines.map((l) => `
    <article class="dline reveal">
      <header class="dline__head">
        <img class="dline__logo" src="${l.logo}" alt="">
        <h3>${esc(l.name)}</h3>
      </header>
      ${l.id === "lexsolar"
        ? `<div class="dgrid dgrid--lex">${lex.map((x, i) => `<button class="dtile" data-open="lexsolar" data-img="${i + 1}"><span class="dtile__img"><img src="${x.img}" alt="" loading="lazy"></span><span class="dtile__name">${esc(x.name)}</span></button>`).join("")}</div>`
        : `<div class="dgrid">${l.items.map((id) => { const p = prodById[id]; return `<button class="dtile dtile--big" data-open="${id}"><span class="dtile__img"><img src="${p.images[0]}" alt="" loading="lazy"></span><span class="dtile__name">${esc(p.short)}<svg><use href="#i-arrow"/></svg></span></button>`; }).join("")}</div>`}
    </article>`).join("");
  $("#didacticLines").addEventListener("click", (e) => {
    const b = e.target.closest("[data-open]");
    if (b) openProduct(b.dataset.open, true, +(b.dataset.img || 0));
  });

  /* ---------- Ficha de producto ---------- */
  const pd = $("#pd");
  const openProduct = (id, push = true, imgIdx = 0) => {
    const p = prodById[id];
    if (!p) return;
    const mainImg = $("#pdImg");
    mainImg.src = p.images[imgIdx] || p.images[0];
    mainImg.alt = p.name;
    $("#pdThumbs").innerHTML = p.images.length > 1 ? p.images.map((src, i) => `<button class="${i === imgIdx ? "is-on" : ""}" data-src="${src}" aria-label="Imagen ${i + 1}"><img src="${small(src)}" alt="" decoding="async"></button>`).join("") : "";
    $("#pdCat").textContent = p.didactic ? "División didáctica" : p.cats.length ? p.cats.map((c) => catById[c].name).join(" · ") : "Marcas";
    $("#pdTitle").textContent = p.name;
    $("#pdBrands").innerHTML = (p.logo ? `<img src="${p.logo}" alt="">` : "") + p.brands.map((b) => `<img src="${brandById[b].logo}" alt="${esc(brandById[b].name)}" title="${esc(brandById[b].name)}">`).join("");
    $("#pdWa").href = productWa(p);
    let html = (p.body || []).map((t) => `<p>${esc(t)}</p>`).join("");
    if (p.sections) html += p.sections.map((s) => `<h4>${esc(s.title)}</h4><p>${esc(s.text)}</p>`).join("");
    if (p.specs) html += `<div class="pd__specs">${p.specs.map(([k, v]) => `<div><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join("")}</div>`;
    if (p.list) html += `<ul>${p.list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
    if (p.principles) html += `<p>${esc(p.principles.title)}</p><ol class="pd__ol">${p.principles.items.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>`;
    if (p.groups) html += p.groups.map((g) => `<h4>${esc(g.title)}</h4><ul>${g.items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`).join("");
    if (p.after) html += p.after.map((t) => typeof t === "string" ? `<p><b>${esc(t)}</b></p>` : `<h4>${esc(t.title)}</h4>${t.paras.map((x) => `<p>${esc(x)}</p>`).join("")}`).join("");
    $("#pdText").innerHTML = html;
    const groups = [];
    p.catalogs.forEach((c) => {
      let g = groups.find((x) => x.brand === c.brand);
      if (!g) groups.push((g = { brand: c.brand, items: [] }));
      g.items.push(c);
    });
    $("#pdCatalogs").innerHTML = groups.length ? `<h4>Catálogos y descargas por marca</h4>` + groups.map((g) => {
      const b = brandById[g.brand];
      return `<section class="pd__group">
        <header><img src="${b.logo}" alt=""><b>${esc(b.name)}</b></header>
        <ul>${g.items.map((c) => c.url
          ? `<li><a href="${c.url}" target="_blank" rel="noopener"><svg><use href="#i-${c.web ? "ext" : "pdf"}"/></svg>${esc(c.label)}<em>${c.web ? "Sitio web" : "Descargar"}</em></a></li>`
          : `<li><span class="nolink"><svg><use href="#i-pdf"/></svg>${esc(c.label)} — consultar</span></li>`).join("")}</ul>
      </section>`;
    }).join("") : "";
    const mailBtn = $("#pdMail");
    if (p.didactic) {
      mailBtn.href = `mailto:${CONTACT.emailDidactica}?subject=${encodeURIComponent("Consulta: " + p.name)}`;
      mailBtn.onclick = null;
    } else {
      mailBtn.href = "#contacto";
      mailBtn.onclick = () => {
      pd.close();
      const msg = $("#form [name=mensaje]");
      msg.value = `Hola, quisiera recibir información sobre: ${p.name}.\n\n`;
      setTimeout(() => msg.focus({ preventScroll: true }), 600);
      };
    }
    if (!pd.open) pd.showModal();
    $(".pd__body", pd).scrollTop = 0;
    $(".pd__gallery", pd).scrollTop = 0;
    pd.querySelector(".pd__in").scrollTop = 0;
    document.title = `${p.name} — Lineartec`;
    if (push && location.hash !== `#producto/${id}`) history.pushState({ p: id }, "", `#producto/${id}`);
  };
  $("#pdThumbs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-src]");
    if (!b) return;
    $("#pdImg").src = b.dataset.src;
    $$("#pdThumbs button").forEach((x) => x.classList.toggle("is-on", x === b));
  });
  const baseTitle = "Lineartec — Un mundo de soluciones en control de movimiento";
  pd.addEventListener("close", () => {
    document.title = baseTitle;
    if (location.hash.startsWith("#producto/")) history.pushState({}, "", location.pathname + "#catalogo");
  });
  $("#pdClose").addEventListener("click", () => pd.close());
  pd.addEventListener("click", (e) => { if (e.target === pd) pd.close(); });
  const fromHash = () => {
    const m = location.hash.match(/^#producto\/(.+)$/);
    if (m && prodById[m[1]]) openProduct(m[1], false);
    else if (pd.open) pd.close();
  };
  addEventListener("popstate", fromHash);
  fromHash();

  /* ---------- Reveal ---------- */
  const rv = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); rv.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  $$(".reveal").forEach((el) => rv.observe(el));

  /* ---------- Formulario ---------- */
  const form = $("#form");
  const msgEl = $("#formMsg");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    msgEl.className = "form__msg";
    let ok = true;
    $$("[required]", form).forEach((f) => {
      const bad = !f.value.trim() || (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
      f.classList.toggle("is-bad", bad);
      if (bad) ok = false;
    });
    if (!ok) { msgEl.textContent = "Revisá los campos marcados."; msgEl.classList.add("err"); return; }
    if (form.website.value) return; // honeypot
    const data = Object.fromEntries(new FormData(form));
    const btn = $("button[type=submit]", form);
    btn.disabled = true;
    msgEl.textContent = "Enviando…";
    try {
      // En el hosting con PHP se envía por contacto.php; en GitHub Pages (sin PHP) se abre el correo.
      if (/github\.io$/.test(location.hostname) || location.protocol === "file:") throw new Error("static");
      const r = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || "server");
      form.reset();
      msgEl.textContent = "¡Gracias! Recibimos tu consulta y te responderemos a la brevedad.";
      msgEl.classList.add("ok");
    } catch (err) {
      const body = `Nombre: ${data.nombre}\nE-mail: ${data.email}\nTeléfono: ${data.telefono || "-"}\nEmpresa: ${data.empresa || "-"}\n\n${data.mensaje}`;
      location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Consulta web — " + data.nombre)}&body=${encodeURIComponent(body)}`;
      msgEl.textContent = "Abrimos tu programa de correo con la consulta lista para enviar.";
      msgEl.classList.add("ok");
    } finally {
      btn.disabled = false;
    }
  });
  $$("input, textarea", form).forEach((f) => f.addEventListener("input", () => f.classList.remove("is-bad")));
})();
