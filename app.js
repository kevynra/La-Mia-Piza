/* ==========================================================
   LA MÍA PIZZA · LÓGICA DEL SITIO
   Menú dinámico · carrito · pedido por WhatsApp · animaciones
   ========================================================== */
(() => {
  'use strict';

  const D = window.LAMIA, C = D.config;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const EASE = 'cubic-bezier(0.23, 1, 0.32, 1)';          // ease-out fuerte
  const EASE_IO = 'cubic-bezier(0.77, 0, 0.175, 1)';      // ease-in-out fuerte
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const isMobile = () => matchMedia('(max-width: 720px)').matches;

  /* ---------- utilidades ---------- */
  const cop = (n) => '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* modo privado */ } }
  };
  const animate = (el, kf, opt) => (reduce || !el.animate) ? null : el.animate(kf, opt);
  /* WhatsApp de escritorio muestra los emojis del enlace como "�", así que se quitan del mensaje */
  const clean = (t) => String(t).replace(/[\u{10000}-\u{10FFFF}‍️]/gu, '').split('\n').map((l) => l.trim()).join('\n').trim();
  const waLink = (text) => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(clean(text))}`;
  const hourLabel = (h) => { const x = h % 24; return x === 0 ? '12 a.m.' : x === 12 ? '12 p.m.' : x < 12 ? `${x} a.m.` : `${x - 12} p.m.`; };

  const ITEMS = [...D.items, ...D.casa];
  const BY_ID = Object.fromEntries(ITEMS.map((i) => [i.id, i]));

  /* ==========================================================
     1. DATOS FIJOS EN EL DOM
     ========================================================== */
  function fillStatic() {
    const hello = waLink('¡Hola La Mía Pizza! 🍕 Quiero hacer un pedido.');
    ['heroWa', 'waFab'].forEach((id) => { const a = $('#' + id); if (a) a.href = hello; });
    $('#iAddr').textContent = C.direccion;
    $('#iRef').textContent = C.referencia;
    $('#iHours').textContent = `Hasta las ${hourLabel(C.cierra)} · Abrimos a las ${hourLabel(C.abre)}`;
    const wa = $('#iWa'); wa.href = hello; wa.textContent = C.whatsappVisible;
    const tel = $('#iTel'); tel.href = 'tel:+57' + C.telefono; tel.textContent = C.telefonoVisible;
    const ig = $('#iIg'); ig.href = 'https://instagram.com/' + C.instagram; ig.textContent = '@' + C.instagram;
    $('#dirLink').href = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(C.mapsQuery);
    $('#callLink').href = 'tel:+57' + C.telefono;
    $('#reviewLink').href = C.googleReview;
    $('#map').src = 'https://maps.google.com/maps?q=' + encodeURIComponent(C.mapsQuery) + '&z=16&output=embed';
    $('#yr').textContent = new Date().getFullYear();
  }

  /* Estado abierto / cerrado (hora de Bogotá) */
  function updateStatus() {
    const h = +new Intl.DateTimeFormat('en-US', { hour: 'numeric', hour12: false, timeZone: 'America/Bogota' }).format(new Date()) % 24;
    const open = h >= C.abre && h < C.cierra;
    const el = $('#status');
    el.classList.toggle('closed', !open);
    $('span', el).textContent = open ? `Abierto · hasta las ${hourLabel(C.cierra)}` : `Cerrado · abrimos a las ${hourLabel(C.abre)}`;
  }

  /* ==========================================================
     2. REVEAL AL HACER SCROLL (stagger no uniforme)
     ========================================================== */
  const STAGGER = [0, 60, 125, 180, 225, 260, 285];
  function initReveal() {
    const els = $$('.reveal');
    els.forEach((el) => {
      const sibs = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
      el.style.setProperty('--d', STAGGER[Math.min(sibs.indexOf(el), STAGGER.length - 1)] + 'ms');
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        if (e.target.id === 'stars' || e.target.classList.contains('score')) countUp();
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach((el) => io.observe(el));
  }

  let counted = false;
  function countUp() {
    if (counted) return; counted = true;
    const n = $('#scoreN'), target = C.rating;
    if (reduce) { n.textContent = target.toFixed(1); return; }
    const t0 = performance.now();
    (function tick(t) {
      const p = Math.min((t - t0) / 1100, 1), e = 1 - Math.pow(1 - p, 3);
      n.textContent = (target * e).toFixed(1);
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }

  function buildStars() {
    const star = '<svg viewBox="0 0 24 24" width="30" height="30"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" stroke-linejoin="round"/></svg>';
    const box = $('#stars');
    const row = star.repeat(5);
    box.innerHTML = `<div class="st-bg">${row}</div><div class="st-fg" style="--fill:${100 - (C.rating / 5) * 100}%">${row}</div>`;
    box.setAttribute('aria-label', `${C.rating} de 5 estrellas`);
    box.classList.add('reveal');
    $('.score p').textContent = `${C.reseñas} reseñas en Google`;
  }

  /* ==========================================================
     3. HEADER + PROGRESO + PARALLAX
     ========================================================== */
  function initScroll() {
    const hd = $('#hd'), bar = $('#progress');
    let ticking = false;
    const run = () => {
      const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
      hd.classList.toggle('sc', y > 30);
      bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
    run();
  }

  /* Parallax con spring en el hero (decorativo → solo puntero fino) */
  function initHeroParallax() {
    if (reduce || !finePointer) return;
    const hero = $('#hero'), floats = $$('.float'), wrap = $('#pizzaWrap');
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const loop = () => {
      cx += (tx - cx) * 0.075; cy += (ty - cy) * 0.075;
      floats.forEach((f) => { const d = +f.dataset.depth; f.style.transform = `translate3d(${cx * d}px, ${cy * d}px, 0)`; });
      wrap.style.transform = `translate3d(${cx * -10}px, ${cy * -8}px, 0) rotate(${cx * 2.5}deg)`;
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) raf = requestAnimationFrame(loop); else raf = 0;
    };
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(loop);
    });
    hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(loop); });
  }

  /* Tilt 3D de la foto de Angus */
  function initTilt() {
    if (reduce || !finePointer) return;
    const box = $('#angusImg'), img = $('img', box);
    box.addEventListener('pointermove', (e) => {
      const r = box.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      img.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) scale(1.02)`;
    });
    box.addEventListener('pointerleave', () => { img.style.transform = ''; });
  }

  /* Galería infinita */
  function initGallery() {
    const t = $('#galTrack');
    [...t.children].forEach((f) => { const c = f.cloneNode(true); c.setAttribute('aria-hidden', 'true'); $('img', c).alt = ''; t.appendChild(c); });
  }

  /* ==========================================================
     4. MENÚ
     ========================================================== */
  const state = { cat: 'all', q: '', sel: {} };     // sel[id] = {size, opt}
  const grid = $('#grid'), tabs = $('#tabs'), tabInd = $('#tabInd');

  function buildTabs() {
    const all = [{ id: 'all', n: 'Todo', e: '✨' }, ...D.cats];
    all.forEach((c) => {
      const b = document.createElement('button');
      b.className = 'tab'; b.type = 'button'; b.role = 'tab'; b.dataset.cat = c.id;
      b.innerHTML = `<span class="tab-e">${c.e}</span>${esc(c.n)}`;
      tabs.appendChild(b);
    });
    tabs.addEventListener('click', (e) => {
      const b = e.target.closest('.tab'); if (!b) return;
      $('#q').value = ''; state.q = '';
      setCat(b.dataset.cat);
    });
    setCat('all', true);
    addEventListener('resize', () => moveInd($(`.tab[data-cat="${state.cat}"]`), true));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => moveInd($(`.tab[data-cat="${state.cat}"]`), true));
  }

  function moveInd(btn, instant) {
    if (!btn) return;
    if (instant) tabInd.style.transition = 'none';
    tabInd.style.width = btn.offsetWidth + 'px';
    tabInd.style.transform = `translateX(${btn.offsetLeft}px)`;
    if (instant) { void tabInd.offsetWidth; tabInd.style.transition = ''; }
  }

  function setCat(id, first) {
    state.cat = id;
    $$('.tab', tabs).forEach((b) => { const on = b.dataset.cat === id; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    const btn = $(`.tab[data-cat="${id}"]`);
    moveInd(btn, first);
    const wrapEl = tabs.parentElement;
    wrapEl.scrollTo({ left: btn.offsetLeft - 20, behavior: reduce || first ? 'auto' : 'smooth' });
    renderGrid();
  }

  function artHTML(it) {
    if (it.img) return `<img src="${it.img}" alt="${esc(it.n)}" loading="lazy" decoding="async">`;
    return `<div class="art art-${it.t || 'pizza'}">${window.LAMIA_ART(it)}</div>`;
  }

  function cardHTML(it, i) {
    const sel = state.sel[it.id] || (state.sel[it.id] = { size: 0, opt: it.opts ? it.opts[0] : null });
    const multi = it.p && it.p.length > 1;
    const seg = multi ? `
      <div class="seg" role="radiogroup" aria-label="Tamaño de ${esc(it.n)}" style="--n:${it.p.length};--i:${sel.size}">
        <i class="seg-thumb"></i>
        ${D.sizes.slice(0, it.p.length).map((s, k) => `<button type="button" role="radio" aria-checked="${k === sel.size}" data-size="${k}">${s}</button>`).join('')}
      </div>` : '';
    const opts = it.opts ? `<select class="opt" aria-label="Sabor">${it.opts.map((o) => `<option ${o === sel.opt ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>` : '';
    const priceTxt = it.p ? cop(it.p[sel.size]) : 'Consultar';
    const btn = it.p
      ? `<button class="add" type="button" data-act="add"><span class="add-l"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>Agregar</span><span class="add-d" aria-hidden="true">✓ Listo</span></button>`
      : `<a class="add add-wa" target="_blank" rel="noopener" href="${waLink(`¡Hola! Quiero preguntar el precio de: ${it.n} 🍕`)}">Preguntar</a>`;
    return `
    <article class="card" data-id="${it.id}" style="--d:${Math.min(i, 9) * 38}ms">
      <div class="card-img">${artHTML(it)}${it.tag ? `<span class="chip chip-${norm(it.tag).replace(/\s+/g, '-')}">${esc(it.tag)}</span>` : ''}<span class="inbag" aria-hidden="true"></span></div>
      <div class="card-b">
        <h3>${esc(it.n)}</h3>
        <p>${esc(it.d)}</p>
        ${seg}${opts}
        <div class="card-f"><span class="price">${priceTxt}</span>${btn}</div>
      </div>
    </article>`;
  }

  function renderGrid() {
    const q = norm(state.q.trim());
    let list = D.items;
    if (q) list = list.filter((it) => norm(it.n + ' ' + it.d).includes(q));
    else if (state.cat !== 'all') list = list.filter((it) => it.c === state.cat);

    if (state.cat === 'all' && !q) {
      // agrupado con encabezados por categoría
      grid.innerHTML = D.cats.map((c) => {
        const its = list.filter((it) => it.c === c.id);
        return its.length ? `<h3 class="grp"><span>${c.e}</span>${esc(c.n)}</h3>${its.map((it, i) => cardHTML(it, i)).join('')}` : '';
      }).join('');
    } else {
      grid.innerHTML = list.map(cardHTML).join('');
    }
    $('#empty').hidden = list.length > 0;
    syncCards();
  }

  /* Interacciones de tarjeta (delegación) */
  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.card'); if (!card) return;
    const it = BY_ID[card.dataset.id], sel = state.sel[it.id];
    const sz = e.target.closest('[data-size]');
    if (sz) {
      sel.size = +sz.dataset.size;
      const seg = $('.seg', card); seg.style.setProperty('--i', sel.size);
      $$('button', seg).forEach((b) => b.setAttribute('aria-checked', b === sz));
      const pr = $('.price', card); pr.textContent = cop(it.p[sel.size]);
      animate(pr, [{ opacity: 0, transform: 'translateY(6px)', filter: 'blur(2px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 200, easing: EASE });
      return;
    }
    const add = e.target.closest('[data-act="add"]');
    if (add) {
      addToCart(it.id, sel.size, sel.opt, add);
      add.classList.add('done');
      clearTimeout(add._t); add._t = setTimeout(() => add.classList.remove('done'), 1100);
    }
  });
  grid.addEventListener('change', (e) => {
    if (!e.target.classList.contains('opt')) return;
    const card = e.target.closest('.card'); state.sel[card.dataset.id].opt = e.target.value;
  });

  $('#q').addEventListener('input', (e) => {
    state.q = e.target.value;
    if (state.q && state.cat !== 'all') { state.cat = 'all'; $$('.tab', tabs).forEach((b) => b.classList.toggle('on', b.dataset.cat === 'all')); moveInd($('.tab[data-cat="all"]')); }
    renderGrid();
  });

  /* Tarjetas "De la casa" */
  function renderCasa() {
    $('#casaGrid').innerHTML = D.casa.map((it) => `
      <article class="casa-card reveal">
        <div class="casa-art art art-${it.t}">${window.LAMIA_ART(it)}</div>
        <span class="chip">${esc(it.tag)}</span>
        <h3>${esc(it.n)}</h3><p>${esc(it.d)}</p>
        <a class="btn btn-r btn-sm" target="_blank" rel="noopener" href="${waLink(`¡Hola! Quiero cotizar la ${it.n} 🍕 ¿Qué tamaños y sabores tienen?`)}">Cotizar por WhatsApp</a>
      </article>`).join('');
  }

  /* ==========================================================
     5. CARRITO
     ========================================================== */
  const KEY = 'lamia_cart_v2';
  let cart = store.get(KEY, []).filter((l) => BY_ID[l.id] && BY_ID[l.id].p && BY_ID[l.id].p[l.size] != null);
  let lastAdded = null;

  const lineKey = (id, size, opt) => `${id}|${size}|${opt || ''}`;
  const linePrice = (l) => BY_ID[l.id].p[l.size];
  const count = () => cart.reduce((a, l) => a + l.qty, 0);
  const subtotal = () => cart.reduce((a, l) => a + linePrice(l) * l.qty, 0);
  const save = () => store.set(KEY, cart);

  function addToCart(id, size, opt, srcEl) {
    const k = lineKey(id, size, opt);
    const ex = cart.find((l) => l.key === k);
    if (ex) ex.qty++; else cart.push({ key: k, id, size, opt, qty: 1 });
    lastAdded = k; save(); renderCart();
    const it = BY_ID[id];
    toast(`${it.n}${it.p.length > 1 ? ' · ' + D.sizes[size] : ''}`, 'Agregado a tu pedido');
    if (srcEl) flyTo(srcEl);
    bump($('#cartN')); bump($('#cbN'));
  }

  function setQty(key, d) {
    const l = cart.find((x) => x.key === key); if (!l) return;
    l.qty += d;
    if (l.qty <= 0) { removeLine(key); return; }
    save(); renderCart();
  }
  function removeLine(key) {
    const li = $(`.line[data-key="${CSS.escape(key)}"]`);
    const done = () => { cart = cart.filter((x) => x.key !== key); save(); renderCart(); };
    if (li && !reduce) { li.classList.add('out'); setTimeout(done, 170); } else done();
  }

  function bump(el) { animate(el, [{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 260, easing: EASE }); }

  /* Vuelo del producto hacia el carrito */
  function flyTo(src) {
    if (reduce) return;
    const a = src.getBoundingClientRect(), b = $('#cartBtn').getBoundingClientRect();
    const dot = document.createElement('div');
    dot.className = 'fly'; dot.textContent = '🍕';
    dot.style.left = a.left + a.width / 2 - 18 + 'px'; dot.style.top = a.top + a.height / 2 - 18 + 'px';
    document.body.appendChild(dot);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const an = dot.animate([
      { transform: 'translate(0,0) scale(1) rotate(0)', opacity: 1 },
      { transform: `translate(${dx * 0.55}px, ${dy * 0.55 - 70}px) scale(1.15) rotate(160deg)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${dx}px, ${dy}px) scale(.45) rotate(340deg)`, opacity: 0.2 }
    ], { duration: 640, easing: EASE_IO });
    an.onfinish = () => dot.remove();
  }

  function thumbHTML(it) {
    return it.img ? `<img src="${it.img}" alt="" loading="lazy">` : `<div class="art art-${it.t}">${window.LAMIA_ART(it)}</div>`;
  }

  function renderCart() {
    const n = count(), sub = subtotal();
    $('#cartN').textContent = n; $('#cbN').textContent = n; $('#cbT').textContent = cop(sub);
    $('#cartBtn').classList.toggle('has', n > 0);
    document.body.classList.toggle('has-cart', n > 0);
    $('#dSub').textContent = cop(sub);
    $('#dEmpty').hidden = n > 0;
    $('#chk').hidden = n === 0; $('#dFoot').hidden = n === 0;
    $('#lines').innerHTML = cart.map((l) => {
      const it = BY_ID[l.id];
      const variant = [it.p.length > 1 ? D.sizes[l.size] : '', l.opt || ''].filter(Boolean).join(' · ');
      return `<li class="line ${l.key === lastAdded ? 'new' : ''}" data-key="${esc(l.key)}">
        <div class="l-img">${thumbHTML(it)}</div>
        <div class="l-b"><b>${esc(it.n)}</b>${variant ? `<small>${esc(variant)}</small>` : ''}<span class="l-p">${cop(linePrice(l) * l.qty)}</span></div>
        <div class="qty"><button type="button" data-d="-1" aria-label="Quitar uno">${l.qty === 1 ? '🗑' : '−'}</button><output>${l.qty}</output><button type="button" data-d="1" aria-label="Agregar uno">+</button></div>
      </li>`;
    }).join('');
    lastAdded = null;
    syncCards();
  }

  /* Marca en cada tarjeta cuántos hay en el pedido */
  function syncCards() {
    const totals = {};
    cart.forEach((l) => { totals[l.id] = (totals[l.id] || 0) + l.qty; });
    $$('.card', grid).forEach((c) => {
      const t = totals[c.dataset.id] || 0, b = $('.inbag', c);
      c.classList.toggle('has', t > 0); b.textContent = t > 0 ? `${t} en tu pedido` : '';
    });
  }

  $('#lines').addEventListener('click', (e) => {
    const b = e.target.closest('[data-d]'); if (!b) return;
    setQty(b.closest('.line').dataset.key, +b.dataset.d);
  });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-add]'); if (!a) return;
    addToCart(a.dataset.add, 0, null, a);
  });
  $('#clear').addEventListener('click', () => { cart = []; save(); renderCart(); toast('Pedido vacío', 'Puedes empezar de nuevo'); });

  /* ---------- Drawer ---------- */
  const drawer = $('#drawer'), scrim = $('#scrim');
  let lastFocus = null;
  const inertTargets = () => $$('main, header.hd, footer.ft, .wa-fab, .cart-bar');
  function openCart() {
    if (drawer.classList.contains('open')) return;
    lastFocus = document.activeElement;
    drawer.classList.add('open'); scrim.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
    inertTargets().forEach((el) => el.setAttribute('inert', ''));
    setTimeout(() => $('#dClose').focus({ preventScroll: true }), 60);
  }
  function closeCart() {
    if (!drawer.classList.contains('open')) return;
    drawer.classList.remove('open'); scrim.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lock');
    inertTargets().forEach((el) => el.removeAttribute('inert'));
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  $('#cartBtn').addEventListener('click', openCart);
  $('#cartBar').addEventListener('click', openCart);
  $('#dClose').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  $('#dGoMenu').addEventListener('click', () => { closeCart(); setTimeout(() => $('#menu').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }), 80); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCart(); });

  /* Arrastrar para cerrar (bottom sheet en móvil) — sigue el dedo 1:1 y respeta velocidad */
  (function initSheetDrag() {
    const handles = [$('#grab'), $('.d-h')];
    let startY = 0, y = 0, t0 = 0, active = false, pid = null;
    handles.forEach((h) => {
      h.addEventListener('pointerdown', (e) => {
        if (!isMobile() || active || e.target.closest('button')) return;
        active = true; pid = e.pointerId; startY = e.clientY; t0 = performance.now(); y = 0;
        h.setPointerCapture(pid); drawer.style.transition = 'none';
      });
      h.addEventListener('pointermove', (e) => {
        if (!active || e.pointerId !== pid) return;
        const dy = e.clientY - startY;
        y = dy > 0 ? dy : dy * 0.12;                        // fricción hacia arriba
        drawer.style.transform = `translateY(${y}px)`;
      });
      const end = (e) => {
        if (!active || e.pointerId !== pid) return;
        active = false;
        const v = Math.abs(y) / Math.max(performance.now() - t0, 1);
        drawer.style.transition = ''; drawer.style.transform = '';
        if (y > 110 || (v > 0.11 && y > 20)) closeCart();
      };
      h.addEventListener('pointerup', end); h.addEventListener('pointercancel', end);
    });
  })();

  /* ---------- Formulario / WhatsApp ---------- */
  const chk = $('#chk'), errEl = $('#err');
  const saved = store.get('lamia_cust', {});
  ['name', 'tel', 'addr'].forEach((k) => { if (saved[k]) chk.elements[k].value = saved[k]; });
  const radio = (name) => (chk.querySelector(`input[name="${name}"]:checked`) || {}).value;
  function syncMode() {
    const dom = radio('mode') === 'Domicilio';
    $('#addrF').hidden = !dom;
    $('#dNote').textContent = dom ? 'El valor del domicilio se confirma por WhatsApp.' : 'Te avisamos por WhatsApp cuando esté listo.';
  }
  chk.addEventListener('change', syncMode); syncMode();

  function showErr(msg, field) {
    errEl.textContent = msg; errEl.hidden = false;
    animate(errEl, [{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(-3px)' }, { transform: 'translateX(0)' }], { duration: 300, easing: EASE });
    if (field) field.focus();
  }

  chk.addEventListener('submit', (e) => {
    e.preventDefault();
    errEl.hidden = true;
    if (!cart.length) return showErr('Tu pedido está vacío.');
    const f = chk.elements, mode = radio('mode'), pay = radio('pay');
    const name = f.name.value.trim(), tel = f.tel.value.replace(/\D/g, ''), addr = f.addr.value.trim(), note = f.note.value.trim();
    if (name.length < 2) return showErr('Dinos tu nombre para el pedido.', f.name);
    if (mode !== 'En el local' && tel.length < 7) return showErr('Necesitamos un teléfono para confirmarte.', f.tel);
    if (mode === 'Domicilio' && addr.length < 6) return showErr('Escribe la dirección de entrega.', f.addr);
    store.set('lamia_cust', { name, tel: f.tel.value.trim(), addr });

    const lines = cart.map((l) => {
      const it = BY_ID[l.id];
      const v = [it.p.length > 1 ? D.sizes[l.size] : '', l.opt || ''].filter(Boolean).join(', ');
      return `• ${l.qty}x ${it.n}${v ? ' (' + v + ')' : ''} — ${cop(linePrice(l) * l.qty)}`;
    }).join('\n');
    const msg = [
      `🍕 *Pedido · La Mía Pizza*`, '',
      `👤 *Nombre:* ${name}`,
      tel ? `📞 *Teléfono:* ${f.tel.value.trim()}` : null,
      `📦 *Modalidad:* ${mode}`,
      mode === 'Domicilio' ? `📍 *Dirección:* ${addr}` : null, '',
      `*Mi pedido:*`, lines, '',
      `💰 *Subtotal:* ${cop(subtotal())}${mode === 'Domicilio' ? ' (+ domicilio por confirmar)' : ''}`,
      `💳 *Pago:* ${pay}`,
      note ? `📝 *Notas:* ${note}` : null
    ].filter((x) => x !== null).join('\n');

    const w = window.open(waLink(msg), '_blank', 'noopener');
    if (!w) location.href = waLink(msg);
    celebrate($('#send'));
    toast('¡Pedido listo!', 'Confirma el envío en WhatsApp');
  });

  /* Confeti de pizzas — momento de deleite (raro) */
  function celebrate(origin) {
    if (reduce) return;
    const r = origin.getBoundingClientRect(), em = ['🍕', '🍔', '🍟', '💗', '🌿', '🍅'];
    for (let i = 0; i < 18; i++) {
      const p = document.createElement('span');
      p.className = 'confetti'; p.textContent = em[i % em.length];
      p.style.left = r.left + r.width / 2 + 'px'; p.style.top = r.top + 'px';
      document.body.appendChild(p);
      const ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.1, v = 140 + Math.random() * 220;
      const dx = Math.cos(ang) * v, dy = Math.sin(ang) * v;
      p.animate([
        { transform: 'translate(-50%,-50%) scale(.6) rotate(0)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.1) rotate(${Math.random() * 300 - 150}deg)`, opacity: 1, offset: 0.45 },
        { transform: `translate(calc(-50% + ${dx * 1.25}px), calc(-50% + ${dy + 260}px)) scale(.9) rotate(${Math.random() * 500 - 250}deg)`, opacity: 0 }
      ], { duration: 1100 + Math.random() * 500, easing: 'cubic-bezier(.2,.6,.3,1)' }).onfinish = () => p.remove();
    }
  }

  /* ==========================================================
     6. TOASTS (transiciones, no keyframes → interrumpibles)
     ========================================================== */
  function toast(title, sub) {
    const box = $('#toasts');
    while (box.children.length >= 3) box.firstElementChild.remove();
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = `<span class="t-ic">🍕</span><div><b>${esc(title)}</b><small>${esc(sub || '')}</small></div>`;
    box.appendChild(t);
    requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('in')));
    setTimeout(() => { t.classList.remove('in'); t.classList.add('out'); setTimeout(() => t.remove(), 260); }, 2400);
  }

  /* ==========================================================
     7. LEGAL
     ========================================================== */
  const LEGAL = {
    terms: `<h2>Términos y condiciones</h2>
      <h3>1. Aceptación</h3><p>Al usar este sitio y hacer pedidos aceptas estos términos. La Mía Pizza (Marroquín II, Cali) puede actualizarlos en cualquier momento.</p>
      <h3>2. Pedidos</h3><p>Los pedidos se envían por WhatsApp y quedan confirmados cuando el local los acepta. Dependen de la disponibilidad de productos y de la cobertura de domicilios.</p>
      <h3>3. Precios y pagos</h3><p>Los precios están en pesos colombianos (COP) y pueden cambiar sin previo aviso. El domicilio puede tener un costo adicional según la zona, que se confirma por WhatsApp. Aceptamos efectivo y Nequi.</p>
      <h3>4. Entregas</h3><p>Los tiempos son estimados y pueden variar por demanda, clima o tráfico. Debes dar una dirección y un teléfono correctos.</p>
      <h3>5. Cambios y cancelaciones</h3><p>Puedes modificar o cancelar tu pedido solo antes de que empiece su preparación, escribiendo por WhatsApp.</p>
      <h3>6. Alérgenos</h3><p>Nuestros productos pueden contener gluten, lácteos, huevo, frutos secos y otros alérgenos. Avísanos de cualquier alergia en las notas del pedido.</p>
      <h3>7. Contacto</h3><p>WhatsApp +57 ${C.whatsappVisible} · Instagram @${C.instagram}.</p>`,
    privacy: `<h2>Privacidad y datos</h2>
      <h3>Qué datos usamos</h3><p>Nombre, teléfono, dirección y notas del pedido. Se usan solo para preparar y entregar tu pedido y se envían directamente al WhatsApp del local. Este sitio no los guarda en ningún servidor.</p>
      <h3>Almacenamiento en tu dispositivo</h3><p>Guardamos en tu navegador (localStorage) tu carrito y, para que no repitas datos, tu nombre, teléfono y dirección. Puedes borrarlos desde la configuración de tu navegador.</p>
      <h3>Terceros</h3><p>El mapa (Google Maps) y las tipografías (Google Fonts) pueden usar cookies propias. No usamos cookies de publicidad.</p>
      <h3>Tus derechos (Ley 1581 de 2012)</h3><p>Puedes conocer, actualizar, corregir o pedir la eliminación de tus datos escribiéndonos por WhatsApp.</p>`
  };
  const legal = $('#legal');
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-legal]');
    if (b) { $('#legalBody').innerHTML = LEGAL[b.dataset.legal]; legal.showModal(); }
    if (e.target === legal) legal.close();
  });

  /* ==========================================================
     INICIO
     ========================================================== */
  fillStatic(); updateStatus(); setInterval(updateStatus, 60000);
  buildStars(); buildTabs(); renderCasa(); renderCart();
  initGallery(); initScroll(); initHeroParallax(); initTilt(); initReveal();
  document.documentElement.classList.add('ready');
})();
