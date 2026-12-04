/* ==========================================================
   ILUSTRACIONES VECTORIALES
   Los productos sin foto usan estas ilustraciones (nítidas en
   cualquier pantalla). Cuando tengas fotos reales, solo agrega
   img: 'assets/mi-foto.jpg' al producto en data.js y listo.
   ========================================================== */
(function () {
  const INK = '#1b1210';
  const S = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const wrap = (inner) => `<svg viewBox="0 0 200 150" role="img" aria-hidden="true" focusable="false">${inner}</svg>`;

  /* --- toppings individuales (centrados en 0,0) --- */
  const T = {
    tomate: () => `<circle r="9" fill="#e63b2e" ${S} stroke-width="2"/><circle r="4" fill="#ff7a66"/>`,
    albahaca: () => `<path d="M0 8C-9 4-9-6 0-11 9-6 9 4 0 8z" fill="#2c8a4b" ${S} stroke-width="2"/><path d="M0 7V-6" stroke="${INK}" stroke-width="1.6"/>`,
    jamon: () => `<rect x="-9" y="-7" width="18" height="14" rx="5" fill="#f4a3a0" ${S} stroke-width="2"/>`,
    pina: () => `<path d="M-9 4Q0-12 9 4z" fill="#ffd23f" ${S} stroke-width="2"/>`,
    pepperoni: () => `<circle r="9.5" fill="#c0392b" ${S} stroke-width="2"/><circle cx="-3" cy="-2" r="1.6" fill="#8e2a1f"/><circle cx="3" cy="3" r="1.6" fill="#8e2a1f"/>`,
    burrata: () => `<ellipse rx="11" ry="8" fill="#fffdf5" ${S} stroke-width="2"/><ellipse cx="-3" cy="-2" rx="4" ry="2.5" fill="#fff"/>`,
    pollo: () => `<path d="M-10 3Q-4-8 2-4T10 4Q0 9-10 3z" fill="#f1d2a1" ${S} stroke-width="2"/>`,
    champi: () => `<path d="M-9 3Q-9-9 0-9T9 3z" fill="#d8bf9a" ${S} stroke-width="2"/><rect x="-3" y="3" width="6" height="6" rx="2" fill="#efe1c8" ${S} stroke-width="2"/>`,
    carne: () => `<path d="M-9 2Q-8-8 1-7T10 1Q6 9-3 8z" fill="#7a4a2e" ${S} stroke-width="2"/>`,
    chorizo: () => `<circle r="8" fill="#a3281d" ${S} stroke-width="2"/><circle cx="-2" cy="-2" r="2" fill="#e8943a"/><circle cx="3" cy="3" r="1.8" fill="#e8943a"/>`,
    maduro: () => `<rect x="-9" y="-6" width="18" height="12" rx="4" fill="#f0a20f" ${S} stroke-width="2"/>`,
    cebolla: () => `<path d="M-10 4Q0-12 10 4" fill="none" stroke="#a04ea0" stroke-width="4" stroke-linecap="round"/>`,
    pimenton: () => `<path d="M-9 3Q-2-8 9-2" fill="none" stroke="#e8602a" stroke-width="5" stroke-linecap="round"/>`,
    tocineta: () => `<path d="M-11 0Q-6-8-1 0T9 0" fill="none" stroke="#b03a2e" stroke-width="5" stroke-linecap="round"/>`
  };
  const SLOTS = [[100, 46, 10], [76, 58, -20], [124, 58, 25], [64, 82, 40], [136, 84, -30], [86, 100, 15], [114, 102, -10], [100, 76, 0], [78, 80, 0], [122, 78, 0]];

  function pizza(tp) {
    let tops = '';
    SLOTS.forEach((s, i) => {
      const k = tp[i % tp.length];
      if (!T[k]) return;
      const x = 100 + (s[0] - 100) * 1.3, y = 75 + (s[1] - 75) * 1.3;
      tops += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${s[2]}) scale(1.12)">${T[k]()}</g>`;
    });
    return wrap(`
      <ellipse cx="100" cy="128" rx="58" ry="8" fill="${INK}" opacity=".12"/>
      <circle cx="100" cy="75" r="64" fill="#e9a94b" ${S}/>
      <circle cx="100" cy="75" r="55" fill="#d9422f" ${S} stroke-width="2"/>
      <circle cx="100" cy="75" r="51" fill="#ffd257"/>
      <path d="M70 50Q80 40 92 46M118 100q10 2 18-8M58 84q2 10 12 14" fill="none" stroke="#ffe9a3" stroke-width="5" stroke-linecap="round"/>
      ${tops}`);
  }

  const dulce = () => wrap(`
    <ellipse cx="100" cy="130" rx="60" ry="8" fill="${INK}" opacity=".12"/>
    <path d="M100 126C28 84 30 28 72 28c16 0 26 8 28 18 2-10 12-18 28-18 42 0 44 56-28 98z" fill="#e9a94b" ${S}/>
    <path d="M100 116C42 82 42 38 72 38c14 0 24 8 28 20 4-12 14-20 28-20 30 0 30 44-28 78z" fill="#6b3b24" ${S} stroke-width="2"/>
    <g fill="#ff4d6d" ${S} stroke-width="2"><path d="M60 52q6-8 14 0 0 10-7 14-8-4-7-14z"/><path d="M118 70q6-8 14 0 0 10-7 14-8-4-7-14z"/><path d="M80 82q6-8 14 0 0 10-7 14-8-4-7-14z"/></g>
    <g fill="#ffe27a" ${S} stroke-width="2"><ellipse cx="116" cy="46" rx="9" ry="6" transform="rotate(-20 116 46)"/><ellipse cx="70" cy="70" rx="9" ry="6" transform="rotate(30 70 70)"/><ellipse cx="102" cy="92" rx="9" ry="6" transform="rotate(-10 102 92)"/></g>
    <circle cx="98" cy="62" r="15" fill="#fff8e7" ${S}/><path d="M88 58q10-8 20 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`);

  const calzon = () => wrap(`
    <ellipse cx="100" cy="126" rx="62" ry="8" fill="${INK}" opacity=".12"/>
    <path d="M26 108C26 56 62 28 100 28s74 28 74 80z" fill="#e0a043" ${S}/>
    <path d="M36 104C38 64 66 40 100 40s62 24 64 64z" fill="#f2bd5f"/>
    <path d="M24 108h152" ${S} stroke-width="5"/>
    <g stroke="${INK}" stroke-width="2.6" stroke-linecap="round"><path d="M40 108v8M56 108v8M72 108v8M88 108v8M104 108v8M120 108v8M136 108v8M152 108v8M168 108v8"/></g>
    <path d="M62 70q14-14 30-18M110 52q18 6 28 22" fill="none" stroke="#fff3d0" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    <g fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".35"><path d="M84 22q-6-8 0-14M100 20q-6-8 0-14M116 22q-6-8 0-14"/></g>`);

  const salchi = () => wrap(`
    <ellipse cx="100" cy="132" rx="64" ry="8" fill="${INK}" opacity=".12"/>
    <g fill="#ffd23f" ${S} stroke-width="2.4"><rect x="52" y="34" width="12" height="62" rx="3" transform="rotate(-22 58 65)"/><rect x="72" y="26" width="12" height="66" rx="3" transform="rotate(-8 78 60)"/><rect x="112" y="26" width="12" height="66" rx="3" transform="rotate(10 118 60)"/><rect x="132" y="34" width="12" height="62" rx="3" transform="rotate(24 138 65)"/><rect x="92" y="22" width="12" height="70" rx="3"/></g>
    <g fill="#c0392b" ${S} stroke-width="2.4"><ellipse cx="78" cy="70" rx="13" ry="9" transform="rotate(-12 78 70)"/><ellipse cx="124" cy="66" rx="13" ry="9" transform="rotate(14 124 66)"/><ellipse cx="102" cy="78" rx="13" ry="9"/></g>
    <path d="M50 84h100c0 28-20 44-50 44S50 112 50 84z" fill="#3b2a22" ${S}/>
    <path d="M58 74q10 12 20 0t20 0 20 0 20 0" fill="none" stroke="#fff3c4" stroke-width="7" stroke-linecap="round"/>
    <path d="M62 80q10 8 18 0t18 0 18 0 18 0" fill="none" stroke="#e63b2e" stroke-width="4" stroke-linecap="round"/>`);

  const maicito = () => wrap(`
    <ellipse cx="100" cy="130" rx="64" ry="8" fill="${INK}" opacity=".12"/>
    <path d="M30 56h140l-14 66H44z" fill="#d9dde0" ${S}/>
    <path d="M38 56h124l-4 12H42z" fill="#fff" opacity=".7"/>
    <path d="M40 58h120l-10 30H50z" fill="#f2bf55" ${S} stroke-width="2.4"/>
    <g fill="#ffd84d" ${S} stroke-width="1.8"><circle cx="64" cy="66" r="6"/><circle cx="82" cy="72" r="6"/><circle cx="100" cy="66" r="6"/><circle cx="118" cy="72" r="6"/><circle cx="136" cy="66" r="6"/><circle cx="74" cy="80" r="6"/><circle cx="92" cy="82" r="6"/><circle cx="110" cy="82" r="6"/><circle cx="128" cy="80" r="6"/></g>
    <path d="M70 62q10-8 20 0" fill="none" stroke="#fff6cf" stroke-width="5" stroke-linecap="round"/>`);

  const glass = (fill, extra = '', rim = '#fff') => wrap(`
    <ellipse cx="100" cy="134" rx="40" ry="6" fill="${INK}" opacity=".12"/>
    <path d="M62 30h76l-8 98H70z" fill="${rim}" fill-opacity=".55" ${S}/>
    <path d="M65 56h70l-5 70H70z" fill="${fill}" ${S} stroke-width="2.4"/>
    <path d="M76 36l6 80" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>${extra}`);

  const jugo = () => glass('#f59a2a', `<circle cx="136" cy="32" r="16" fill="#ffb347" ${S} stroke-width="2.4"/><path d="M136 18v28M122 32h28" stroke="${INK}" stroke-width="1.8"/><path d="M118 26L104 8" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`);
  const lache = () => glass('#fff4d8', `<path d="M120 28L136 4" stroke="#e63b2e" stroke-width="5" stroke-linecap="round"/>`);
  const limonada = () => glass('#b6e04a', `<g transform="translate(130 36) rotate(20)"><path d="M0 8C-9 4-9-6 0-11 9-6 9 4 0 8z" fill="#2c8a4b" ${S} stroke-width="2"/></g><g transform="translate(112 30) rotate(-20)"><path d="M0 8C-9 4-9-6 0-11 9-6 9 4 0 8z" fill="#2c8a4b" ${S} stroke-width="2"/></g>`);

  const bottle = (c, lbl) => wrap(`
    <ellipse cx="100" cy="138" rx="30" ry="5" fill="${INK}" opacity=".12"/>
    <rect x="88" y="6" width="24" height="14" rx="3" fill="${INK}"/>
    <path d="M88 20h24v16l16 22v76H72V58l16-22z" fill="${c}" ${S}/>
    <rect x="72" y="84" width="56" height="30" fill="${lbl}" ${S} stroke-width="2.4"/>
    <path d="M82 50l-4 30" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/>`);
  const gaseosa = () => bottle('#e8438f', '#fff');
  const agua = () => bottle('#8fd3f4', '#fff');

  const MAP = { calzon, salchi, maicito, jugo, lache, limonada, gaseosa, agua, dulce };

  window.LAMIA_ART = function (item) {
    if (item.t === 'pizza') return pizza(item.tp || ['tomate']);
    return (MAP[item.t] || (() => pizza(['tomate'])))();
  };
})();
