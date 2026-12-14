// Tema navideño: Polo Norte. Se activa solo del 1 de diciembre al 6 de enero.
(() => {
  "use strict";

  const now = new Date();
  const on = now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 6);
  window.XMAS = on;
  if (!on) return;

  document.documentElement.classList.add("xmas");

  const TREE = (lights) => `
<svg viewBox="0 0 100 150" xmlns="http://www.w3.org/2000/svg">
  <rect x="43" y="126" width="14" height="22" rx="2" fill="#6b4226"/>
  <path d="M50 70 L92 132 L8 132 Z" fill="#1d6b48"/>
  <path d="M50 40 L84 98 L16 98 Z" fill="#23805a"/>
  <path d="M50 8 L76 64 L24 64 Z" fill="#2a9466"/>
  <path d="M50 8 L62 34 Q56 30 50 36 Q44 30 38 34 Z" fill="#fff"/>
  <path d="M30 66 Q40 62 50 68 Q60 62 70 66 L76 74 Q63 70 50 76 Q37 70 24 74 Z" fill="#fff"/>
  <path d="M18 100 Q34 94 50 102 Q66 94 82 100 L90 110 Q70 104 50 112 Q30 104 10 110 Z" fill="#fff"/>
  ${lights ? `
  <circle cx="40" cy="52" r="3" fill="#ff5d73"/><circle cx="58" cy="56" r="3" fill="#f2c94c"/>
  <circle cx="34" cy="86" r="3" fill="#5aa9ff"/><circle cx="62" cy="84" r="3" fill="#ff5d73"/>
  <circle cx="48" cy="90" r="3" fill="#f2c94c"/><circle cx="26" cy="120" r="3" fill="#f2c94c"/>
  <circle cx="72" cy="118" r="3" fill="#5aa9ff"/><circle cx="50" cy="124" r="3" fill="#ff5d73"/>
  <path d="M50 0 L53 7 L60 7 L54 11 L57 18 L50 14 L43 18 L46 11 L40 7 L47 7 Z" fill="#f2c94c"/>` : ""}
</svg>`;

  const IGLOO = `
<svg viewBox="0 0 160 92" xmlns="http://www.w3.org/2000/svg">
  <path d="M8 90 Q8 8 80 8 Q152 8 152 90 Z" fill="#eef6ff" stroke="#b9d3ea" stroke-width="2.5"/>
  <path d="M14 64 L146 64 M24 40 L136 40 M44 20 L116 20" stroke="#c7dcee" stroke-width="2"/>
  <path d="M40 20 L36 40 M80 8 L80 20 M120 20 L124 40 M58 40 L54 64 M102 40 L106 64 M30 64 L28 90 M130 64 L132 90" stroke="#c7dcee" stroke-width="2"/>
  <path d="M52 90 Q52 50 80 50 Q108 50 108 90 Z" fill="#e2eefa" stroke="#b9d3ea" stroke-width="2"/>
  <path d="M64 90 Q64 64 80 64 Q96 64 96 90 Z" fill="#31506e"/>
</svg>`;

  const POLE = `
<svg viewBox="0 0 90 210" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="xmas-stripes" width="14" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
      <rect width="14" height="28" fill="#fff"/><rect width="14" height="12" fill="#d62f3a"/>
    </pattern>
  </defs>
  <rect x="38" y="22" width="14" height="186" rx="5" fill="url(#xmas-stripes)" stroke="#b8c6d4" stroke-width="1.5"/>
  <circle cx="45" cy="16" r="11" fill="#f2c94c" stroke="#c99a1a" stroke-width="2"/>
  <rect x="2" y="56" width="86" height="30" rx="6" fill="#8a5a33" stroke="#5e3a1d" stroke-width="2"/>
  <text x="45" y="76" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-size="14" font-weight="800" fill="#fff4dd">POLO NORTE</text>
  <path d="M4 58 Q24 50 44 57 Q64 50 86 58 L86 62 Q64 56 44 62 Q24 56 4 62 Z" fill="#fff"/>
</svg>`;

  // Bufanda que se dibuja dentro de cada pollito (mismo viewBox que el pollito)
  window.XMAS_SCARF = `
  <g class="scarf">
    <path d="M86 90 L94 124 L106 120 L96 88 Z" fill="#d62f3a" stroke="#9e1b25" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M91 106 L101 103 M93 114 L103 111" stroke="#fff" stroke-width="3"/>
    <path d="M95 124 L94 129 M99 123 L99 128 M103 121 L104 126" stroke="#9e1b25" stroke-width="2" stroke-linecap="round"/>
    <path d="M34 80 Q70 96 106 80 L108 91 Q70 108 32 91 Z" fill="#d62f3a" stroke="#9e1b25" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M46 85 L45 97 M60 89 L60 101 M80 89 L80 101 M94 85 L95 97" stroke="#fff" stroke-width="3.5"/>
  </g>`;

  function build() {
    // Aurora boreal y estrellas en el cielo
    const sky = document.querySelector(".sky");
    const stars = document.createElement("div");
    stars.className = "stars-layer";
    const dots = [];
    for (let i = 0; i < 70; i++) {
      const x = (Math.random() * 100).toFixed(1);
      const y = (Math.random() * 55).toFixed(1);
      const a = (0.4 + Math.random() * 0.6).toFixed(2);
      dots.push(`${x}vw ${y}vh 0 ${Math.random() < 0.15 ? 1 : 0}px rgba(255,255,255,${a})`);
    }
    stars.style.boxShadow = dots.join(",");
    sky.prepend(stars);
    ["a1", "a2", "a3"].forEach((c) => {
      const a = document.createElement("div");
      a.className = `aurora ${c}`;
      sky.prepend(a);
    });

    // Decoración sobre la nieve
    const scene = document.createElement("div");
    scene.className = "xmas-scene";
    scene.setAttribute("aria-hidden", "true");
    scene.innerHTML = `
      <div class="deco tree t1">${TREE(true)}</div>
      <div class="deco tree t2">${TREE(false)}</div>
      <div class="deco pole">${POLE}</div>
      <div class="deco tree t3">${TREE(false)}</div>
      <div class="deco igloo">${IGLOO}</div>`;
    document.querySelector(".ground").after(scene);

    // Nieve cayendo
    const snow = document.createElement("div");
    snow.className = "snow";
    snow.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 45; i++) {
      const f = document.createElement("i");
      const size = 3 + Math.random() * 5;
      f.style.left = `${Math.random() * 100}vw`;
      f.style.width = f.style.height = `${size.toFixed(1)}px`;
      f.style.opacity = (0.5 + Math.random() * 0.5).toFixed(2);
      f.style.setProperty("--drift", `${(Math.random() * 80 - 40).toFixed(0)}px`);
      f.style.animationDuration = `${(8 + Math.random() * 10).toFixed(1)}s`;
      f.style.animationDelay = `${(-Math.random() * 18).toFixed(1)}s`;
      snow.append(f);
    }
    scene.after(snow);

    // Textos de temporada
    const h1 = document.querySelector("#setup h1");
    if (h1) h1.textContent = "Pollitos del Daily 🎄";
    const doneSub = document.querySelector("#done .subtitle");
    if (doneSub) doneSub.textContent = "Buen trabajo, equipo. ¡Felices fiestas! 🎄";
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
