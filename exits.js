// Animaciones de salida de los pollitos.
// Cada salida recibe un contexto { slot, chick, body, tag, size, name } y
// termina cuando el pollito ya no está en pantalla.
window.ChickExits = (() => {
  "use strict";

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const run = (el, frames, opts = {}) =>
    el.animate(frames, { duration: 600, easing: "ease-in-out", fill: "forwards", ...opts }).finished;

  // ---------- Dibujos ----------
  const wheel = (cx, cy, r) => `
    <g class="wheel">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#2d2d35"/>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.45}" fill="#c9ced6"/>
      <path d="M${cx - r * 0.45} ${cy} L${cx + r * 0.45} ${cy} M${cx} ${cy - r * 0.45} L${cx} ${cy + r * 0.45}" stroke="#7d8a99" stroke-width="2"/>
    </g>`;

  const CAR = `
<svg viewBox="0 0 180 95" xmlns="http://www.w3.org/2000/svg">
  <path d="M122 42 L134 16" stroke="#a3262b" stroke-width="7" stroke-linecap="round"/>
  <path d="M122 42 L134 16" stroke="#9fdcff" stroke-width="4" stroke-linecap="round"/>
  <path d="M8 54 Q8 42 22 42 L150 42 Q172 44 176 58 L176 72 Q176 78 170 78 L14 78 Q8 78 8 72 Z" fill="#e5484d" stroke="#a3262b" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M14 62 L170 62" stroke="#fff" stroke-width="3" opacity=".55"/>
  <path d="M66 46 L66 74" stroke="#a3262b" stroke-width="2"/>
  <rect x="72" y="50" width="10" height="3" rx="1.5" fill="#a3262b"/>
  <ellipse cx="171" cy="52" rx="4" ry="5" fill="#ffe680"/>
  <rect x="8" y="47" width="5" height="9" rx="2" fill="#ffb3b3"/>
  ${wheel(44, 78, 16)}
  ${wheel(146, 78, 16)}
</svg>`;

  const PLANE = `
<svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
  <path d="M24 56 L8 20 L32 20 L56 48 Z" fill="#e5484d" stroke="#a3262b" stroke-width="2" stroke-linejoin="round"/>
  <path d="M14 60 Q14 42 40 42 L160 42 Q192 44 194 60 Q192 76 160 78 L40 78 Q14 76 14 60 Z" fill="#f5f7fa" stroke="#7d8a99" stroke-width="2.5"/>
  <path d="M18 68 L186 68" stroke="#e5484d" stroke-width="3"/>
  <path d="M158 45 Q180 47 187 58 L158 58 Z" fill="#9fdcff" stroke="#7d8a99" stroke-width="1.5"/>
  <circle cx="60" cy="56" r="5" fill="#9fdcff"/>
  <circle cx="80" cy="56" r="5" fill="#9fdcff"/>
  <circle cx="120" cy="56" r="5" fill="#9fdcff"/>
  <circle cx="140" cy="56" r="5" fill="#9fdcff"/>
  <path d="M72 66 L122 66 L102 92 L82 92 Z" fill="#c4cfdb" stroke="#7d8a99" stroke-width="2" stroke-linejoin="round"/>
  <rect x="192" y="54" width="6" height="12" rx="2" fill="#7d8a99"/>
  <ellipse class="propeller" cx="198" cy="60" rx="3" ry="24" fill="#55606e" opacity=".85"/>
</svg>`;

  const BUS = `
<svg viewBox="0 0 240 125" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="10" width="228" height="90" rx="16" fill="#f7c331" stroke="#b9861a" stroke-width="3"/>
  <rect x="7" y="68" width="226" height="8" fill="#2d2d35" opacity=".2"/>
  <rect x="18" y="22" width="34" height="30" rx="5" fill="#9fdcff" stroke="#b9861a" stroke-width="2"/>
  <rect x="60" y="22" width="34" height="30" rx="5" fill="#9fdcff" stroke="#b9861a" stroke-width="2"/>
  <rect x="102" y="22" width="34" height="30" rx="5" fill="#9fdcff" stroke="#b9861a" stroke-width="2"/>
  <rect x="144" y="22" width="30" height="30" rx="5" fill="#9fdcff" stroke="#b9861a" stroke-width="2"/>
  <rect x="182" y="22" width="36" height="72" rx="5" fill="#9fdcff" stroke="#b9861a" stroke-width="2"/>
  <path d="M200 22 L200 94" stroke="#b9861a" stroke-width="2"/>
  <circle cx="228" cy="84" r="5" fill="#fff2a8"/>
  <rect x="70" y="0" width="60" height="14" rx="4" fill="#2d2d35"/>
  <text x="100" y="11" text-anchor="middle" font-size="10" font-weight="700" fill="#ffd34d" font-family="sans-serif">DAILY</text>
  ${wheel(54, 100, 17)}
  ${wheel(184, 100, 17)}
</svg>`;

  const ANVIL = `
<svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
  <path d="M2 12 Q20 10 30 10 L114 10 L114 24 Q96 26 88 36 L88 54 L102 56 L102 74 L18 74 L18 56 L32 54 L32 36 Q26 28 2 22 Z" fill="#4b5260" stroke="#2a2e36" stroke-width="3" stroke-linejoin="round"/>
  <path d="M34 15 L110 15" stroke="#8a93a3" stroke-width="3" stroke-linecap="round"/>
  <text x="60" y="50" text-anchor="middle" font-size="13" font-weight="800" fill="#aab3c2" font-family="sans-serif">10 T</text>
</svg>`;

  const JETPACK = `
<svg viewBox="0 0 140 120" xmlns="http://www.w3.org/2000/svg">
  <g class="flame"><path d="M10 82 Q18 122 26 82 Z" fill="#ff9f1c"/><path d="M14 82 Q18 104 22 82 Z" fill="#ffe066"/></g>
  <g class="flame"><path d="M114 82 Q122 122 130 82 Z" fill="#ff9f1c"/><path d="M118 82 Q122 104 126 82 Z" fill="#ffe066"/></g>
  <rect x="10" y="70" width="16" height="12" rx="2" fill="#55606e"/>
  <rect x="114" y="70" width="16" height="12" rx="2" fill="#55606e"/>
  <rect x="4" y="16" width="28" height="58" rx="12" fill="#c3ccd6" stroke="#6b7785" stroke-width="3"/>
  <rect x="108" y="16" width="28" height="58" rx="12" fill="#c3ccd6" stroke="#6b7785" stroke-width="3"/>
  <path d="M4 24 Q18 -6 32 24 Z" fill="#e5484d" stroke="#a3262b" stroke-width="2"/>
  <path d="M108 24 Q122 -6 136 24 Z" fill="#e5484d" stroke="#a3262b" stroke-width="2"/>
</svg>`;

  const BALLOONS = `
<svg viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg">
  <path d="M30 50 Q40 90 50 130 M55 42 Q52 86 50 130 M78 54 Q62 92 50 130" stroke="#7a5236" stroke-width="1.5" fill="none"/>
  <ellipse cx="30" cy="28" rx="17" ry="21" fill="#ff5d73"/>
  <ellipse cx="78" cy="32" rx="17" ry="21" fill="#7bd651"/>
  <ellipse cx="55" cy="20" rx="18" ry="22" fill="#5aa9ff"/>
  <ellipse cx="24" cy="20" rx="4" ry="7" fill="#fff" opacity=".45"/>
  <ellipse cx="49" cy="11" rx="4" ry="7" fill="#fff" opacity=".45"/>
  <ellipse cx="72" cy="24" rx="4" ry="7" fill="#fff" opacity=".45"/>
  <path d="M27 49 L33 49 L30 53 Z M52 42 L58 42 L55 46 Z M75 53 L81 53 L78 57 Z" fill="#7a5236"/>
</svg>`;


  const HORSE = `
<svg viewBox="0 0 240 190" xmlns="http://www.w3.org/2000/svg">
  <!-- patas traseras (lado lejano) -->
  <g class="leg leg-b"><rect x="70" y="122" width="11" height="52" rx="5" fill="#8a5126"/><rect x="68" y="168" width="15" height="8" rx="3" fill="#3b2414"/></g>
  <g class="leg leg-a"><rect x="152" y="122" width="11" height="52" rx="5" fill="#8a5126"/><rect x="150" y="168" width="15" height="8" rx="3" fill="#3b2414"/></g>
  <!-- cola -->
  <path d="M58 104 Q30 100 26 124 Q24 140 36 146 Q34 128 48 118 Q56 114 62 112 Z" fill="#4a2a12"/>
  <!-- cuerpo -->
  <ellipse cx="118" cy="114" rx="64" ry="30" fill="#a8672f"/>
  <ellipse cx="104" cy="104" rx="30" ry="9" fill="#c0803f" opacity=".6"/>
  <!-- cuello y cabeza -->
  <path d="M158 104 Q166 72 188 54 L204 66 Q186 86 180 118 Z" fill="#a8672f"/>
  <ellipse cx="206" cy="66" rx="24" ry="13" fill="#a8672f" transform="rotate(28 206 66)"/>
  <ellipse cx="220" cy="76" rx="9" ry="7" fill="#c0803f" transform="rotate(28 220 76)"/>
  <circle cx="223" cy="78" r="1.8" fill="#3b2414"/>
  <circle cx="200" cy="58" r="3" fill="#1b120c"/>
  <circle cx="201" cy="57" r="1" fill="#fff"/>
  <path d="M190 48 L194 36 L198 50 Z" fill="#8a5126"/>
  <!-- crin -->
  <path d="M186 50 Q176 58 170 72 Q166 82 160 92 Q170 86 172 78 Q178 70 180 62 Q186 56 192 52 Z" fill="#4a2a12"/>
  <!-- riendas -->
  <path d="M212 74 Q180 76 150 70" stroke="#5a3418" stroke-width="2" fill="none"/>
  <!-- silla -->
  <path d="M84 88 Q112 80 150 88 L148 100 Q114 94 86 100 Z" fill="#7a2e1e"/>
  <rect x="110" y="98" width="6" height="24" rx="2" fill="#5a3418"/>
  <!-- vaqueros -->
  
  <g>
    <ellipse cx="96" cy="70" rx="21" ry="25" fill="#f6ae4a"/>
    <ellipse cx="100" cy="64" rx="2.6" ry="3.2" fill="#1b120c"/>
    <ellipse cx="110" cy="64" rx="2.6" ry="3.2" fill="#1b120c"/>
    <path d="M96 58 Q99.5 54.5 103 57 M114 58 Q110.5 54.5 107 57" stroke="#3b2414" stroke-width="2" stroke-linecap="round" fill="none"/>
    <path d="M114 69 L122 71 L114 74 Z" fill="#e0702a"/>
    <path d="M82 80 Q98 92 114 80 L108 90 Q98 96 88 90 Z" fill="#3a7bd5"/>
    <ellipse cx="98" cy="47" rx="28" ry="5" fill="#d9b26f" stroke="#3b2414" stroke-width="1.5"/>
    <path d="M84 47 Q84 28 92 30 Q98 34 104 30 Q112 28 112 47 Z" fill="#d9b26f" stroke="#3b2414" stroke-width="1.5"/>
    <path d="M84 43 L112 43" stroke="#3b2414" stroke-width="3"/>
  </g>
  <g>
    <ellipse cx="136" cy="70" rx="21" ry="25" fill="#f6ae4a"/>
    <ellipse cx="140" cy="64" rx="2.6" ry="3.2" fill="#1b120c"/>
    <ellipse cx="150" cy="64" rx="2.6" ry="3.2" fill="#1b120c"/>
    <path d="M136 58 Q139.5 54.5 143 57 M154 58 Q150.5 54.5 147 57" stroke="#3b2414" stroke-width="2" stroke-linecap="round" fill="none"/>
    <path d="M154 69 L162 71 L154 74 Z" fill="#e0702a"/>
    <path d="M122 80 Q138 92 154 80 L148 90 Q138 96 128 90 Z" fill="#f2c94c"/>
    <ellipse cx="138" cy="47" rx="28" ry="5" fill="#f2efe6" stroke="#3b2414" stroke-width="1.5"/>
    <path d="M124 47 Q124 28 132 30 Q138 34 144 30 Q152 28 152 47 Z" fill="#f2efe6" stroke="#3b2414" stroke-width="1.5"/>
    <path d="M124 43 L152 43" stroke="#3b2414" stroke-width="3"/>
  </g>
  <!-- lazo girando -->
  <g class="rider-lasso">
    <path d="M150 64 L156 26" stroke="#c8a165" stroke-width="3" stroke-linecap="round"/>
    <ellipse class="spin-lasso" cx="156" cy="18" rx="26" ry="7" fill="none" stroke="#c8a165" stroke-width="3.5"/>
  </g>
  <!-- patas delanteras (lado cercano) -->
  <g class="leg leg-a"><rect x="82" y="122" width="12" height="52" rx="5" fill="#a8672f"/><rect x="80" y="168" width="16" height="8" rx="3" fill="#3b2414"/></g>
  <g class="leg leg-b"><rect x="164" y="122" width="12" height="52" rx="5" fill="#a8672f"/><rect x="162" y="168" width="16" height="8" rx="3" fill="#3b2414"/></g>
</svg>`;

  const LASSO = `
<svg viewBox="0 0 100 30" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="50" cy="15" rx="46" ry="11" fill="none" stroke="#c8a165" stroke-width="4"/>
  <path d="M90 12 Q110 0 120 -40" stroke="#c8a165" stroke-width="3" fill="none" stroke-linecap="round"/>
</svg>`;

  const HELICOPTER = `
<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
  <rect x="96" y="22" width="8" height="12" rx="2" fill="#1f2733"/>
  <ellipse class="rotor" cx="100" cy="21" rx="88" ry="4" fill="#3a4556" opacity=".9"/>
  <path d="M14 50 L62 54 L62 66 L14 60 Z" fill="#2f3b4c"/>
  <path d="M8 34 L20 34 L24 58 L12 58 Z" fill="#2f3b4c"/>
  <ellipse class="tail-rotor" cx="14" cy="44" rx="3" ry="13" fill="#3a4556" opacity=".85"/>
  <ellipse cx="104" cy="62" rx="50" ry="28" fill="#2f3b4c" stroke="#1f2733" stroke-width="2.5"/>
  <path d="M122 40 Q150 42 154 62 L124 62 Z" fill="#9fdcff" stroke="#1f2733" stroke-width="2"/>
  <path d="M60 66 L150 66" stroke="#f2c94c" stroke-width="3"/>
  <circle cx="86" cy="55" r="5" fill="#9fdcff" stroke="#1f2733" stroke-width="1.5"/>
  <path d="M78 90 L74 100 M132 90 L136 100" stroke="#1f2733" stroke-width="3" stroke-linecap="round"/>
  <path d="M60 100 L150 100" stroke="#1f2733" stroke-width="4" stroke-linecap="round"/>
</svg>`;

  // Gafas negras de agente secreto (mismo viewBox que el pollito)
  const SPY_GLASSES = `
<svg viewBox="0 0 140 175" xmlns="http://www.w3.org/2000/svg">
  <path d="M40 55 L100 55 L98 60 Q96 71 85 71 Q74 71 72 62 L68 62 Q66 71 55 71 Q44 71 42 60 Z" fill="#111" stroke="#000" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M40 56 L30 53 M100 56 L110 53" stroke="#111" stroke-width="3" stroke-linecap="round"/>
  <path class="glint" d="M47 59 L53 59" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".85"/>
  <path d="M106 62 Q114 70 108 82" stroke="#2b2b2b" stroke-width="1.5" fill="none"/>
  <circle cx="106" cy="61" r="2.5" fill="#2b2b2b"/>
</svg>`;

  // Grupo de pingüinos (tema navideño): reemplaza a los vaqueros en el Polo Norte
  const PENGUINS = `
<svg viewBox="0 0 240 110" xmlns="http://www.w3.org/2000/svg">
  <g class="peng" style="--d:0s">
    <g class="flipper-l"><ellipse cx="4" cy="64" rx="7" ry="19" fill="#1f2a3a" transform="rotate(18 4 64)"/></g>
    <g class="flipper-r"><ellipse cx="46" cy="64" rx="7" ry="19" fill="#1f2a3a" transform="rotate(-18 46 64)"/></g>
    <ellipse cx="16" cy="102" rx="8" ry="3.5" fill="#f39c2b"/>
    <ellipse cx="34" cy="102" rx="8" ry="3.5" fill="#f39c2b"/>
    <ellipse cx="25" cy="64" rx="24" ry="37" fill="#1f2a3a"/>
    <ellipse cx="25" cy="72" rx="16" ry="27" fill="#f5f7fb"/>
    <circle cx="18" cy="46" r="5.5" fill="#fff"/>
    <circle cx="32" cy="46" r="5.5" fill="#fff"/>
    <circle cx="19" cy="47" r="3" fill="#111"/>
    <circle cx="33" cy="47" r="3" fill="#111"/>
    <circle cx="20" cy="46" r="1" fill="#fff"/>
    <circle cx="34" cy="46" r="1" fill="#fff"/>
    <ellipse cx="12" cy="56" rx="4" ry="2.5" fill="#ff8fa3" opacity=".55"/>
    <ellipse cx="38" cy="56" rx="4" ry="2.5" fill="#ff8fa3" opacity=".55"/>
    <path d="M20 52 L30 52 L25 58 Z" fill="#f39c2b" stroke="#c97a14" stroke-width="1" stroke-linejoin="round"/>
    <path d="M6 36 Q25 8 44 36 Z" fill="#d62f3a"/>
    <rect x="5" y="32" width="40" height="7" rx="3.5" fill="#fff" opacity=".9"/>
    <circle cx="25" cy="12" r="5.5" fill="#fff"/>
  </g>
  <g class="peng" style="--d:-0.15s">
    <g class="flipper-l"><ellipse cx="54" cy="64" rx="7" ry="19" fill="#1f2a3a" transform="rotate(18 54 64)"/></g>
    <g class="flipper-r"><ellipse cx="96" cy="64" rx="7" ry="19" fill="#1f2a3a" transform="rotate(-18 96 64)"/></g>
    <ellipse cx="66" cy="102" rx="8" ry="3.5" fill="#f39c2b"/>
    <ellipse cx="84" cy="102" rx="8" ry="3.5" fill="#f39c2b"/>
    <ellipse cx="75" cy="64" rx="24" ry="37" fill="#1f2a3a"/>
    <ellipse cx="75" cy="72" rx="16" ry="27" fill="#f5f7fb"/>
    <circle cx="68" cy="46" r="5.5" fill="#fff"/>
    <circle cx="82" cy="46" r="5.5" fill="#fff"/>
    <circle cx="69" cy="47" r="3" fill="#111"/>
    <circle cx="83" cy="47" r="3" fill="#111"/>
    <circle cx="70" cy="46" r="1" fill="#fff"/>
    <circle cx="84" cy="46" r="1" fill="#fff"/>
    <ellipse cx="62" cy="56" rx="4" ry="2.5" fill="#ff8fa3" opacity=".55"/>
    <ellipse cx="88" cy="56" rx="4" ry="2.5" fill="#ff8fa3" opacity=".55"/>
    <path d="M70 52 L80 52 L75 58 Z" fill="#f39c2b" stroke="#c97a14" stroke-width="1" stroke-linejoin="round"/>
    <path d="M56 36 Q75 8 94 36 Z" fill="#2a9466"/>
    <rect x="55" y="32" width="40" height="7" rx="3.5" fill="#fff" opacity=".9"/>
    <circle cx="75" cy="12" r="5.5" fill="#fff"/>
  </g>
  <g class="peng" style="--d:-0.3s">
    <g class="flipper-l"><ellipse cx="144" cy="64" rx="7" ry="19" fill="#1f2a3a" transform="rotate(18 144 64)"/></g>
    <g class="flipper-r"><ellipse cx="186" cy="64" rx="7" ry="19" fill="#1f2a3a" transform="rotate(-18 186 64)"/></g>
    <ellipse cx="156" cy="102" rx="8" ry="3.5" fill="#f39c2b"/>
    <ellipse cx="174" cy="102" rx="8" ry="3.5" fill="#f39c2b"/>
    <ellipse cx="165" cy="64" rx="24" ry="37" fill="#1f2a3a"/>
    <ellipse cx="165" cy="72" rx="16" ry="27" fill="#f5f7fb"/>
    <circle cx="158" cy="46" r="5.5" fill="#fff"/>
    <circle cx="172" cy="46" r="5.5" fill="#fff"/>
    <circle cx="159" cy="47" r="3" fill="#111"/>
    <circle cx="173" cy="47" r="3" fill="#111"/>
    <circle cx="160" cy="46" r="1" fill="#fff"/>
    <circle cx="174" cy="46" r="1" fill="#fff"/>
    <ellipse cx="152" cy="56" rx="4" ry="2.5" fill="#ff8fa3" opacity=".55"/>
    <ellipse cx="178" cy="56" rx="4" ry="2.5" fill="#ff8fa3" opacity=".55"/>
    <path d="M160 52 L170 52 L165 58 Z" fill="#f39c2b" stroke="#c97a14" stroke-width="1" stroke-linejoin="round"/>
    <path d="M146 36 Q165 8 184 36 Z" fill="#5aa9ff"/>
    <rect x="145" y="32" width="40" height="7" rx="3.5" fill="#fff" opacity=".9"/>
    <circle cx="165" cy="12" r="5.5" fill="#fff"/>
  </g>
  <g class="peng" style="--d:-0.08s">
    <g class="flipper-l"><ellipse cx="194" cy="64" rx="7" ry="19" fill="#1f2a3a" transform="rotate(18 194 64)"/></g>
    <g class="flipper-r"><ellipse cx="236" cy="64" rx="7" ry="19" fill="#1f2a3a" transform="rotate(-18 236 64)"/></g>
    <ellipse cx="206" cy="102" rx="8" ry="3.5" fill="#f39c2b"/>
    <ellipse cx="224" cy="102" rx="8" ry="3.5" fill="#f39c2b"/>
    <ellipse cx="215" cy="64" rx="24" ry="37" fill="#1f2a3a"/>
    <ellipse cx="215" cy="72" rx="16" ry="27" fill="#f5f7fb"/>
    <circle cx="208" cy="46" r="5.5" fill="#fff"/>
    <circle cx="222" cy="46" r="5.5" fill="#fff"/>
    <circle cx="209" cy="47" r="3" fill="#111"/>
    <circle cx="223" cy="47" r="3" fill="#111"/>
    <circle cx="210" cy="46" r="1" fill="#fff"/>
    <circle cx="224" cy="46" r="1" fill="#fff"/>
    <ellipse cx="202" cy="56" rx="4" ry="2.5" fill="#ff8fa3" opacity=".55"/>
    <ellipse cx="228" cy="56" rx="4" ry="2.5" fill="#ff8fa3" opacity=".55"/>
    <path d="M210 52 L220 52 L215 58 Z" fill="#f39c2b" stroke="#c97a14" stroke-width="1" stroke-linejoin="round"/>
    <path d="M196 36 Q215 8 234 36 Z" fill="#f2c94c"/>
    <rect x="195" y="32" width="40" height="7" rx="3.5" fill="#fff" opacity=".9"/>
    <circle cx="215" cy="12" r="5.5" fill="#fff"/>
  </g>
</svg>`;

  // Oso polar (tema navideño): el pollito se sube a su lomo
  const POLAR_BEAR = `
<svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">
  <g class="leg leg-b"><rect x="52" y="96" width="22" height="38" rx="10" fill="#dde6ef"/><ellipse cx="63" cy="133" rx="12" ry="5" fill="#c9d6e3"/></g>
  <g class="leg leg-a"><rect x="138" y="96" width="22" height="38" rx="10" fill="#dde6ef"/><ellipse cx="149" cy="133" rx="12" ry="5" fill="#c9d6e3"/></g>
  <circle cx="26" cy="70" r="9" fill="#eef3f8" stroke="#c9d6e3" stroke-width="2"/>
  <ellipse cx="100" cy="78" rx="74" ry="40" fill="#f6f9fc" stroke="#c9d6e3" stroke-width="2.5"/>
  <ellipse cx="96" cy="94" rx="52" ry="18" fill="#e7eef5"/>
  <g class="bear-head">
    <circle cx="168" cy="40" r="9" fill="#f6f9fc" stroke="#c9d6e3" stroke-width="2"/>
    <circle cx="168" cy="40" r="4.5" fill="#f3c6cf"/>
    <circle cx="190" cy="40" r="9" fill="#f6f9fc" stroke="#c9d6e3" stroke-width="2"/>
    <circle cx="190" cy="40" r="4.5" fill="#f3c6cf"/>
    <circle cx="180" cy="62" r="27" fill="#f6f9fc" stroke="#c9d6e3" stroke-width="2.5"/>
    <ellipse cx="198" cy="70" rx="14" ry="11" fill="#ffffff" stroke="#c9d6e3" stroke-width="2"/>
    <ellipse cx="208" cy="66" rx="5" ry="4" fill="#1b1f27"/>
    <path d="M200 76 Q204 80 209 76" stroke="#1b1f27" stroke-width="2" fill="none" stroke-linecap="round"/>
    <circle cx="183" cy="55" r="3.6" fill="#1b1f27"/>
    <circle cx="184.2" cy="53.8" r="1.2" fill="#fff"/>
    <ellipse cx="182" cy="68" rx="5" ry="3" fill="#ff9fb0" opacity=".5"/>
  </g>
  <path d="M150 72 Q162 86 172 84 L174 94 Q160 96 146 82 Z" fill="#2a9466" stroke="#1d6b48" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M156 84 L150 106 L160 107 L164 87 Z" fill="#2a9466" stroke="#1d6b48" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M154 78 L160 84 M162 84 L166 90" stroke="#fff" stroke-width="2.5"/>
  <g class="leg leg-a"><rect x="40" y="98" width="24" height="38" rx="11" fill="#f6f9fc" stroke="#c9d6e3" stroke-width="2"/></g>
  <g class="leg leg-b"><rect x="126" y="98" width="24" height="38" rx="11" fill="#f6f9fc" stroke="#c9d6e3" stroke-width="2"/></g>
</svg>`;

  // ---------- Ayudantes ----------
  // Pone un objeto en el slot del pollito. `anchor` es la fracción del ancho del
  // objeto que queda alineada con el centro del pollito (+ `shift` px).
  function addProp(ctx, svg, { width, anchor = 0.5, shift = 0, bottom = 0, z = 3, cls = "" }) {
    const el = document.createElement("div");
    el.className = `prop ${cls}`;
    el.innerHTML = svg;
    el.style.width = `${width}px`;
    el.style.left = `${ctx.slot.offsetWidth / 2 - width * anchor + shift}px`;
    el.style.bottom = `${bottom}px`;
    el.style.zIndex = z;
    ctx.slot.append(el);
    return el;
  }

  // Distancias para sacar un elemento de la pantalla (medidas en reposo).
  function offscreen(el, margin = 60) {
    const r = el.getBoundingClientRect();
    return {
      left: -(r.right + margin),
      right: window.innerWidth - r.left + margin,
      up: -(r.bottom + margin),
    };
  }

  // Mete al pollito dentro de un vehículo para que se muevan juntos.
  function board(chick, vehicle) {
    const c = chick.getBoundingClientRect();
    const v = vehicle.getBoundingClientRect();
    chick.getAnimations().forEach((a) => a.cancel());
    chick.style.position = "absolute";
    chick.style.left = `${c.left - v.left}px`;
    chick.style.top = `${c.top - v.top}px`;
    vehicle.prepend(chick); // detrás del dibujo del vehículo
  }

  function puff(ctx, x, bottom, { dx = 0, dy = -20, delay = 0, scale = 1.6 } = {}) {
    const p = document.createElement("div");
    p.className = "puff";
    p.style.left = `${x}px`;
    p.style.bottom = `${bottom}px`;
    ctx.slot.append(p);
    run(p, [
      { transform: "translate(-50%, 0) scale(.3)", opacity: 1 },
      { transform: `translate(calc(-50% + ${dx}px), ${dy}px) scale(${scale})`, opacity: 0 },
    ], { duration: 700, delay, easing: "ease-out" }).then(() => p.remove());
  }

  function dust(ctx, count = 6) {
    const cx = ctx.slot.offsetWidth / 2;
    for (let i = 0; i < count; i++) {
      const side = i % 2 ? 1 : -1;
      puff(ctx, cx + side * ctx.size * 0.3, 0, {
        dx: side * (30 + Math.random() * 40), dy: -10 - Math.random() * 20, delay: i * 30,
      });
    }
  }

  function bubble(ctx, text) {
    const b = document.createElement("div");
    b.className = "bubble";
    b.textContent = text;
    ctx.slot.append(b);
    return b;
  }

  function feathers(ctx, count = 6) {
    const cx = ctx.slot.offsetWidth / 2;
    for (let i = 0; i < count; i++) {
      const f = document.createElement("div");
      f.className = "feather";
      f.style.left = `${cx + (Math.random() - 0.5) * ctx.size * 0.6}px`;
      f.style.bottom = `${ctx.size * (0.6 + Math.random() * 0.4)}px`;
      ctx.slot.append(f);
      const sway = (Math.random() - 0.5) * 60;
      run(f, [
        { transform: "translate(0,0) rotate(0)", opacity: 1 },
        { transform: `translate(${sway}px, ${ctx.size * 0.3}px) rotate(${120 + Math.random() * 120}deg)`, opacity: 1, offset: 0.6 },
        { transform: `translate(${-sway}px, ${ctx.size * 0.6}px) rotate(300deg)`, opacity: 0 },
      ], { duration: 1600 + Math.random() * 600, delay: i * 80, easing: "ease-out" }).then(() => f.remove());
    }
  }

  // ---------- Las salidas ----------
  const EXITS = {
    carro: {
      label: (n) => `${n} se va en su carro 🚗`,
      async play(ctx) {
        const { chick, size } = ctx;
        const car = addProp(ctx, CAR, { width: size * 1.9, anchor: 0.52, bottom: -8 });
        const off = offscreen(car);
        car.classList.add("moving");
        await run(car, [{ transform: `translateX(${off.left}px)` }, { transform: "translateX(0)" }],
          { duration: 1100, easing: "cubic-bezier(.2,.8,.3,1)" });
        car.classList.remove("moving");
        await run(chick, [
          { transform: "translateY(0)" },
          { transform: `translateY(${-size * 0.55}px)`, offset: 0.5 },
          { transform: `translateY(${-size * 0.1}px)` },
        ], { duration: 500 });
        board(chick, car);
        await run(car, [{ transform: "translateY(0)" }, { transform: "translateY(5px)" }, { transform: "translateY(0)" }], { duration: 250 });
        await sleep(200);
        const tailX = parseFloat(car.style.left);
        [0, 120, 240].forEach((d) => puff(ctx, tailX, 6, { dx: -40, dy: -10, delay: d }));
        car.classList.add("moving");
        await run(car, [{ transform: "translateX(0)" }, { transform: `translateX(${off.right}px)` }],
          { duration: 1100, easing: "cubic-bezier(.5,0,.8,.4)" });
      },
    },

    avion: {
      label: (n) => `${n} despega en avión ✈️`,
      async play(ctx) {
        const { chick, size } = ctx;
        const plane = addProp(ctx, PLANE, { width: size * 2.1, anchor: 0.48, bottom: size * 0.15 });
        const off = offscreen(plane);
        await run(plane, [
          { transform: `translate(${off.left}px, ${-size * 1.6}px) rotate(8deg)` },
          { transform: "translate(0, 0) rotate(0)" },
        ], { duration: 1300, easing: "cubic-bezier(.2,.8,.3,1)" });
        const seat = -size * 0.56;
        await run(chick, [
          { transform: "translateY(0)" },
          { transform: `translateY(${seat - size * 0.35}px)`, offset: 0.55 },
          { transform: `translateY(${seat}px)` },
        ], { duration: 600 });
        board(chick, plane);
        await sleep(250);
        await run(plane, [
          { transform: "translate(0, 0) rotate(0)" },
          { transform: `translate(${size * 0.5}px, -6px) rotate(-6deg)`, offset: 0.25 },
          { transform: `translate(${off.right}px, ${off.up - size}px) rotate(-18deg)` },
        ], { duration: 1700, easing: "ease-in" });
      },
    },

    yunque: {
      label: (n) => `¡Cuidado, ${n}! 💥`,
      async play(ctx) {
        const { chick, body, tag, size, slot } = ctx;
        const bodyH = body.offsetHeight;
        const flatH = bodyH * 0.22;
        const shadow = addProp(ctx, "", { width: size * 0.9, bottom: -6, cls: "anvil-shadow", z: 1 });
        const anvil = addProp(ctx, ANVIL, { width: size * 0.95, bottom: flatH - 3 });
        const fall = offscreen(anvil, 20).up;
        anvil.style.transform = `translateY(${fall}px)`;

        const b = bubble(ctx, "❗");
        run(shadow, [{ transform: "scale(.1)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 900, easing: "ease-in" });
        await run(chick, [
          { transform: "translateX(0)" }, { transform: "translateX(-3px)" }, { transform: "translateX(3px)" },
          { transform: "translateX(-3px)" }, { transform: "translateX(0)" },
        ], { duration: 400, iterations: 1 });
        b.remove();

        await run(anvil, [{ transform: `translateY(${fall}px)` }, { transform: `translateY(${-(bodyH - flatH)}px)` }],
          { duration: 500, easing: "cubic-bezier(.55,0,1,.45)" });
        // ¡Plaf!
        run(tag, [
          { transform: "translateY(0) rotate(0)", opacity: 1 },
          { transform: `translate(${size * 0.6}px, ${-size}px) rotate(200deg)`, opacity: 0 },
        ], { duration: 700, easing: "ease-out" });
        run(anvil, [{ transform: `translateY(${-(bodyH - flatH)}px)` }, { transform: "translateY(0)" }], { duration: 90, easing: "ease-out" });
        await run(body, [{ transform: "scale(1, 1)" }, { transform: "scale(1.35, .22)" }], { duration: 90, easing: "ease-out" });
        slot.parentElement.animate(
          [{ transform: "translateY(0)" }, { transform: "translateY(5px)" }, { transform: "translateY(-3px)" }, { transform: "translateY(0)" }],
          { duration: 260 });
        dust(ctx, 8);
        const stars = document.createElement("div");
        stars.className = "stars";
        stars.textContent = "💫 💫";
        stars.style.bottom = `${flatH + anvil.offsetHeight + 4}px`;
        slot.append(stars);
        run(stars, [{ transform: "translateX(-50%) rotate(-10deg)" }, { transform: "translateX(-50%) rotate(10deg)" }],
          { duration: 300, iterations: 4, direction: "alternate", fill: "none" });
        await sleep(1300);
        await Promise.all([anvil, chick, shadow, stars].map((el) =>
          run(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 400 })));
      },
    },

    bus: {
      label: (n) => `${n} va tarde… ¡al bus! 🚌`,
      async play(ctx) {
        const { chick, body, size } = ctx;
        const b = bubble(ctx, "⌚ ¡Se me hizo tarde!");
        await run(body, [
          { transform: "rotate(0)" }, { transform: "rotate(-10deg)", offset: 0.3 },
          { transform: "rotate(-10deg)", offset: 0.7 }, { transform: "rotate(0)" },
        ], { duration: 1100 });
        await run(chick, [
          { transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" },
          { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" },
        ], { duration: 450 });
        b.remove();

        const bus = addProp(ctx, BUS, { width: size * 2.6, anchor: 200 / 240, shift: size * 0.62, bottom: -14, z: 1 });
        const off = offscreen(bus);
        bus.classList.add("moving");
        await run(bus, [{ transform: `translateX(${off.left}px)` }, { transform: "translateX(0)" }],
          { duration: 1200, easing: "cubic-bezier(.2,.8,.3,1)" });
        bus.classList.remove("moving");
        await run(bus, [{ transform: "rotate(0)" }, { transform: "rotate(-1.5deg)" }, { transform: "rotate(0)" }],
          { duration: 300, fill: "none" });
        await run(chick, [
          { transform: "translate(0, 0) scale(1)", opacity: 1 },
          { transform: `translate(${size * 0.35}px, ${-size * 0.35}px) scale(.95)`, opacity: 1, offset: 0.5 },
          { transform: `translate(${size * 0.62}px, ${-size * 0.1}px) scale(.75)`, opacity: 0 },
        ], { duration: 650 });
        await sleep(250);
        bus.classList.add("moving");
        await run(bus, [{ transform: "translateX(0)" }, { transform: `translateX(${off.right}px)` }],
          { duration: 1200, easing: "cubic-bezier(.5,0,.8,.4)" });
      },
    },

    cohete: {
      label: (n) => `${n} sale disparado 🚀`,
      async play(ctx) {
        const { chick, body, size, slot } = ctx;
        const pack = document.createElement("div");
        pack.className = "jetpack";
        pack.innerHTML = JETPACK;
        body.append(pack);
        await run(pack, [{ transform: "scale(0)" }, { transform: "scale(1.1)", offset: 0.7 }, { transform: "scale(1)" }],
          { duration: 350, easing: "ease-out" });
        pack.classList.add("on");
        const shake = [];
        for (let i = 0; i < 10; i++) shake.push({ transform: `translate(${(Math.random() - 0.5) * 6}px, ${-Math.random() * 4}px)` });
        shake.push({ transform: "translate(0, 0)" });
        const cx = slot.offsetWidth / 2;
        [0, 150, 300, 450].forEach((d) => {
          puff(ctx, cx - size * 0.45, 0, { dx: -30, delay: d });
          puff(ctx, cx + size * 0.45, 0, { dx: 30, delay: d });
        });
        await run(chick, shake, { duration: 700, easing: "linear" });
        dust(ctx, 8);
        await run(chick, [{ transform: "translateY(0)" }, { transform: `translateY(${offscreen(chick).up - size}px)` }],
          { duration: 1000, easing: "cubic-bezier(.6,0,.9,.6)" });
      },
    },

    globos: {
      label: (n) => `${n} se va flotando 🎈`,
      async play(ctx) {
        const { chick, size } = ctx;
        const bal = document.createElement("div");
        bal.className = "balloons";
        bal.innerHTML = BALLOONS;
        chick.append(bal);
        await run(bal, [{ transform: "scale(0)" }, { transform: "scale(1.1)", offset: 0.7 }, { transform: "scale(1)" }],
          { duration: 500, easing: "ease-out" });
        await run(chick, [
          { transform: "translateY(0)" }, { transform: `translateY(${-size * 0.08}px)` }, { transform: "translateY(0)" },
        ], { duration: 500 });
        const up = offscreen(chick).up - size * 1.6;
        await run(chick, [
          { transform: "translate(0, 0) rotate(0)" },
          { transform: `translate(${size * 0.2}px, ${up * 0.15}px) rotate(5deg)`, offset: 0.2 },
          { transform: `translate(${-size * 0.2}px, ${up * 0.45}px) rotate(-5deg)`, offset: 0.5 },
          { transform: `translate(${size * 0.25}px, ${up * 0.75}px) rotate(4deg)`, offset: 0.75 },
          { transform: `translate(0, ${up}px) rotate(0)` },
        ], { duration: 2800, easing: "ease-in" });
      },
    },

    pinguinos: {
      label: (n) => `¡Llegaron los pingüinos por ${n}! 🐧`,
      async play(ctx) {
        const { chick, size } = ctx;
        const group = addProp(ctx, PENGUINS, { width: size * 2.6, bottom: -6, z: 1, cls: "penguins" });
        const off = offscreen(group);
        group.classList.add("waddling");
        await run(group, [{ transform: `translateX(${off.left}px)` }, { transform: "translateX(0)" }],
          { duration: 1900, easing: "cubic-bezier(.25,.7,.4,1)" });
        group.classList.remove("waddling");

        // Saltito de alegría y levantan las aletas
        group.classList.add("cheer");
        await sleep(650);
        group.classList.remove("cheer");
        group.classList.add("carrying");
        await sleep(250);

        // ¡Arriba el pollito!
        const lift = -size * 0.8;
        await run(chick, [
          { transform: "translateY(0) rotate(0)" },
          { transform: `translateY(${lift - size * 0.35}px) rotate(-10deg)`, offset: 0.55 },
          { transform: `translateY(${lift}px) rotate(-6deg)` },
        ], { duration: 650, easing: "ease-out" });
        board(chick, group);
        chick.style.transform = "rotate(-6deg)";
        chick.animate([{ transform: "rotate(-6deg) translateY(0)" }, { transform: "rotate(4deg) translateY(-6px)" }],
          { duration: 260, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });

        await sleep(200);
        group.classList.add("waddling");
        await run(group, [{ transform: "translateX(0)" }, { transform: `translateX(${off.right + size}px)` }],
          { duration: 2200, easing: "cubic-bezier(.5,0,.75,.6)" });
      },
    },
    oso: {
      label: (n) => `${n} se va en oso polar 🐻‍❄️`,
      async play(ctx) {
        const { chick, size } = ctx;
        // El lomo (x≈96 de 220) queda alineado con el pollito
        const bear = addProp(ctx, POLAR_BEAR, { width: size * 2.9, anchor: 96 / 220, bottom: -8, z: 1, cls: "bear" });
        const off = offscreen(bear);
        bear.classList.add("walking");
        await run(bear, [{ transform: `translateX(${off.left}px)` }, { transform: "translateX(0)" }],
          { duration: 2000, easing: "cubic-bezier(.25,.7,.4,1)" });
        bear.classList.remove("walking");

        // Se agacha para que el pollito se suba
        bear.classList.add("crouch");
        await sleep(450);
        const seat = -size * 0.95;
        await run(chick, [
          { transform: "translate(0, 0) rotate(0)" },
          { transform: `translate(0, ${seat - size * 0.45}px) rotate(-12deg)`, offset: 0.55 },
          { transform: `translate(0, ${seat}px) rotate(0)` },
        ], { duration: 650, easing: "ease-out" });
        board(chick, bear);
        bear.classList.remove("crouch");
        await run(bear, [{ transform: "translateY(0)" }, { transform: "translateY(4px)" }, { transform: "translateY(0)" }],
          { duration: 260, fill: "none" });
        chick.animate([{ transform: "translateY(0) rotate(-2deg)" }, { transform: "translateY(-4px) rotate(2deg)" }],
          { duration: 400, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });

        await sleep(250);
        bear.classList.add("walking");
        await run(bear, [{ transform: "translateX(0)" }, { transform: `translateX(${off.right + size}px)` }],
          { duration: 2300, easing: "cubic-bezier(.5,0,.75,.6)" });
      },
    },
    vaqueros: {
      label: (n) => `¡Yiijaa! Unos vaqueros se llevan a ${n} 🤠`,
      async play(ctx) {
        const { chick, size } = ctx;
        // El anca del caballo (x≈62 de 240) queda alineada con el pollito
        const horse = addProp(ctx, HORSE, { width: size * 3.4, anchor: 58 / 240, bottom: -10, cls: "horse" });
        const off = offscreen(horse);
        horse.classList.add("galloping");
        await run(horse, [{ transform: `translateX(${off.left}px)` }, { transform: "translateX(0)" }],
          { duration: 1500, easing: "cubic-bezier(.2,.7,.35,1)" });
        horse.classList.remove("galloping");
        await run(horse, [{ transform: "rotate(0)" }, { transform: "rotate(-4deg)" }, { transform: "rotate(0)" }],
          { duration: 350, fill: "none" });

        // Lanza el lazo
        horse.querySelector(".rider-lasso").style.opacity = "0";
        const lasso = document.createElement("div");
        lasso.className = "lasso";
        lasso.innerHTML = LASSO;
        ctx.body.append(lasso);
        await run(lasso, [
          { transform: `translate(${size * 0.9}px, ${-size * 1.3}px) scale(1.4) rotate(-30deg)`, opacity: 0 },
          { transform: `translate(${size * 0.4}px, ${-size * 0.9}px) scale(1.3) rotate(-10deg)`, opacity: 1, offset: 0.4 },
          { transform: "translate(0, 0) scale(1) rotate(0)", opacity: 1 },
        ], { duration: 700, easing: "ease-in" });
        await run(chick, [
          { transform: "translateY(0)" }, { transform: "translateY(4px) scale(1.05, .95)" }, { transform: "translateY(0)" },
        ], { duration: 220 });

        // ¡Arriba!
        const seat = -size * 1.12;
        await run(chick, [
          { transform: "translate(0, 0) rotate(0)" },
          { transform: `translate(${size * 0.05}px, ${seat - size * 0.45}px) rotate(-20deg)`, offset: 0.55 },
          { transform: `translate(0, ${seat}px) rotate(-8deg)` },
        ], { duration: 650, easing: "ease-out" });
        board(chick, horse);
        chick.style.transform = "rotate(-8deg)";
        await sleep(200);
        horse.classList.add("galloping");
        await run(horse, [
          { transform: "translateX(0)" },
          { transform: `translateX(${off.right + size}px)` },
        ], { duration: 1500, easing: "cubic-bezier(.5,0,.8,.5)" });
      },
    },
    volando: {
      label: (n) => `${n} se va volando 🐥`,
      async play(ctx) {
        const { chick, size } = ctx;
        chick.classList.add("flying");
        await run(chick, [{ transform: "translateY(0)" }, { transform: `translateY(${-size * 0.3}px)` }],
          { duration: 700, easing: "ease-out" });
        feathers(ctx, 7);
        const off = offscreen(chick);
        await run(chick, [
          { transform: `translate(0, ${-size * 0.3}px) rotate(0)` },
          { transform: `translate(${size * 0.8}px, ${-size * 0.9}px) rotate(10deg)`, offset: 0.3 },
          { transform: `translate(${size * 1.8}px, ${-size * 0.7}px) rotate(6deg)`, offset: 0.5 },
          { transform: `translate(${off.right}px, ${off.up - size}px) rotate(15deg)` },
        ], { duration: 1800, easing: "ease-in" });
      },
    },
  };

  // "pinguinos" no entra al sorteo: reemplaza a "vaqueros" cuando es Navidad.
  // El oso polar solo entra al sorteo cuando es Navidad
  const NAMES = Object.keys(EXITS).filter((k) => k !== "pinguinos" && (k !== "oso" || window.XMAS));
  let bag = [];

  function pick() {
    if (!bag.length) {
      bag = NAMES.slice();
      for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
    }
    return bag.pop();
  }

  // ---------- Despedidas ----------
  // Comunes a todos + específicas de programación (dev) o de diseño (design)
  const FAREWELLS = {
    common: [
      "¡Me voy a tomar un café… de 3 horas! ☕",
      "Si alguien pregunta, estoy en otra reunión",
      "Nos vemos en el próximo daily… o no 😎",
      "Bueno, a fingir que trabajo",
      "Me llama mi mamá gallina 🐔",
      "Alt + F4 y me voy 👋",
      "Mi update era que me voy",
      "Esta reunión pudo ser un correo 📧",
      "Cámara apagada, modo siesta 😴",
      "Les dejo mis bloqueos de regalo 🎁",
      "¿Ya me puedo ir? ¡Gracias!",
    ],
    dev: [
      "¡En mi máquina funciona! 👋",
      "Me voy antes de que me asignen otro ticket",
      "¡Hasta la vista, bugs!",
      "Voy a hacer merge sin review 😈",
      "¡Chao! Dejé el build roto 🙃",
      "Me voy a picotear unos bugs 🐛",
      "¡Adiós! No toquen producción 🔥",
      "Me voy a mover tickets a «Done» 😏",
      "Es un cambio de una línea… son 400 archivos",
      "Voy a renombrar variables, deséenme suerte",
    ],
    design: [
      "Me voy a mover píxeles 🎨",
      "Ese botón necesita 2px más a la izquierda",
      "Voy a pelear con Figma, deséenme suerte",
      "¡Chao! Alineen sus márgenes 📐",
      "Me voy a buscar la tipografía perfecta",
      "Mi update: 47 versiones del mismo ícono",
      "No toquen mi Figma 🔒",
      "En el diseño se veía mejor 👀",
      "Ese no es rojo, es coral 🪸",
      "Me voy a hacer un moodboard ✨",
    ],
  };
  const CLAUDE_FAREWELL = "Si se cae Claude, no trabajo 🤷";
  let usedFarewells = new Set();
  let farewellCount = 0;
  let claudeSlot = 0; // en qué despedida de la ronda (0–3) sale la de Claude

  function newRound(participants = 4) {
    bag = [];
    usedFarewells = new Set();
    farewellCount = 0;
    claudeSlot = Math.floor(Math.random() * Math.min(4, Math.max(1, participants)));
  }

  function farewell(role) {
    const turn = farewellCount++;
    if (turn === claudeSlot) return CLAUDE_FAREWELL;
    const options = [...FAREWELLS.common, ...(FAREWELLS[role] || FAREWELLS.dev)];
    let fresh = options.filter((f) => !usedFarewells.has(f));
    if (!fresh.length) {
      options.forEach((f) => usedFarewells.delete(f));
      fresh = options;
    }
    const pick = fresh[Math.floor(Math.random() * fresh.length)];
    usedFarewells.add(pick);
    return pick;
  }

  async function sayGoodbye(ctx) {
    const b = bubble(ctx, farewell(ctx.role));
    b.classList.add("farewell");
    // Que el globo no se salga de la pantalla
    const r = b.getBoundingClientRect();
    const margin = 8;
    if (r.left < margin) b.style.marginLeft = `${margin - r.left}px`;
    else if (r.right > window.innerWidth - margin) b.style.marginLeft = `${window.innerWidth - margin - r.right}px`;

    await run(ctx.chick, [
      { transform: "translateY(0)" }, { transform: "translateY(-10px)" }, { transform: "translateY(0)" },
      { transform: "translateY(-6px)" }, { transform: "translateY(0)" },
    ], { duration: 600, fill: "none" });
    await sleep(2300);
    await run(b, [{ opacity: 1 }, { opacity: 0 }], { duration: 250 });
    b.remove();
  }

  // Lee ?salida=... una sola vez y lo borra de la URL para que no se quede pegado
  let urlExit = new URLSearchParams(location.search).get("salida");
  if (urlExit) {
    try {
      const url = new URL(location.href);
      url.searchParams.delete("salida");
      history.replaceState(null, "", url);
    } catch { /* sin history */ }
  }
  function takeUrlExit() {
    const k = EXITS[urlExit] ? urlExit : null;
    urlExit = null;
    return k;
  }

  // ---------- Ausentes: se los lleva un helicóptero a una misión secreta ----------
  const MISSIONS = [
    "Tengo una misión 🕶️",
    "Esto es información clasificada 🤫",
    "Si preguntan, nunca estuve aquí",
    "Misión aceptada 🫡",
    "Me necesitan en otro lugar",
    "Agente pollito, reportándose 🕶️",
    "Les cuento cuando vuelva… o no",
    "Hoy opero en modo incógnito",
  ];

  async function missionFor(slot, text, delay, index = 0) {
    const chick = slot.querySelector(".chick");
    const ctx = {
      slot, chick,
      body: chick.querySelector(".chick-body"),
      tag: chick.querySelector(".tag"),
      size: chick.offsetWidth,
    };
    const { size, body } = ctx;
    const lift = index % 2 ? size * 0.6 : 0; // alterna alturas para que no choquen con el vecino
    slot.classList.add("leaving");
    await sleep(delay);

    // 1. Se pone las gafas
    const glasses = document.createElement("div");
    glasses.className = "spy-glasses";
    glasses.innerHTML = SPY_GLASSES;
    body.append(glasses);
    await run(glasses, [
      { transform: `translateY(${-size * 0.5}px)`, opacity: 0 },
      { transform: "translateY(0)", opacity: 1 },
    ], { duration: 450, easing: "cubic-bezier(.34,1.56,.64,1)" });
    glasses.classList.add("shine");

    // 2. Mensaje de misión
    const b = bubble(ctx, text);
    b.classList.add("farewell");
    if (index % 2) b.style.bottom = "calc(100% + 62px)";
    await run(chick, [{ transform: "translateY(0)" }, { transform: "translateY(-6px)" }, { transform: "translateY(0)" }],
      { duration: 300, fill: "none" });
    await sleep(2000);
    run(b, [{ opacity: 1 }, { opacity: 0 }], { duration: 250 }).then(() => b.remove());

    // 3. Llega el helicóptero y se queda flotando encima
    const width = size * 1.8;
    const heli = addProp(ctx, HELICOPTER, {
      width, shift: -size * 0.3, bottom: slot.offsetHeight + size * 0.35 + lift, cls: "heli", z: 4,
    });
    const off = offscreen(heli);
    await run(heli, [
      { transform: `translate(${off.left}px, ${off.up}px) rotate(12deg)` },
      { transform: "translate(0, 0) rotate(0)" },
    ], { duration: 1400, easing: "cubic-bezier(.2,.8,.3,1)" });
    heli.classList.add("hover");

    // 4. Baja la cuerda hasta el ala del pollito
    const skid = width * 0.6 * (20 / 120);           // de la base del dibujo a los patines
    const reach = body.offsetHeight * 0.72;          // altura del ala levantada
    const rope = document.createElement("div");
    rope.className = "rope";
    rope.style.top = `${width * 0.6 - skid}px`;
    rope.style.height = `${slot.offsetHeight + size * 0.35 + lift + skid - reach}px`;
    heli.append(rope);
    await run(rope, [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 600, easing: "ease-out" });

    // 5. Se agarra y sube
    chick.classList.add("grab");
    await run(chick, [{ transform: "translateY(0)" }, { transform: `translateY(${-size * 0.12}px)` }],
      { duration: 300, easing: "ease-out" });
    board(chick, heli);
    heli.classList.remove("hover");
    chick.style.transformOrigin = "25% 30%";
    chick.animate([{ transform: "rotate(-6deg)" }, { transform: "rotate(6deg)" }],
      { duration: 500, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
    await sleep(250);
    await run(heli, [
      { transform: "translate(0, 0) rotate(0)" },
      { transform: `translate(${size * 0.2}px, ${-size * 0.5}px) rotate(-4deg)`, offset: 0.3 },
      { transform: `translate(${off.right}px, ${off.up - size * 2}px) rotate(-10deg)` },
    ], { duration: 1800, easing: "ease-in" });
    slot.style.visibility = "hidden";
  }

  // Recibe los slots de los ausentes y se los lleva a todos a la vez
  async function mission(slots) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      await Promise.all(slots.map((s) => run(s, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 })));
      return;
    }
    const texts = MISSIONS.slice().sort(() => Math.random() - 0.5);
    await Promise.all(slots.map((slot, i) =>
      missionFor(slot, texts[i % texts.length], i * 400, i).catch((err) => console.error(err))));
  }

  async function play(slot, name, setHint, role = "dev", forced = null) {
    const chick = slot.querySelector(".chick");
    const ctx = {
      slot, chick, name, role,
      body: chick.querySelector(".chick-body"),
      tag: chick.querySelector(".tag"),
      size: chick.offsetWidth,
    };
    slot.classList.add("leaving");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      await run(chick, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 });
      return;
    }

    // ?salida=carro en la URL fuerza esa salida SOLO para el siguiente pollito
    let key = forced || takeUrlExit() || pick();
    if (key === "vaqueros" && window.XMAS) key = "pinguinos";
    try {
      setHint(`${name} se despide 👋`);
      await sayGoodbye(ctx);
      setHint(EXITS[key].label(name));
      await EXITS[key].play(ctx);
    } catch (err) {
      console.error(err);
    }
    slot.style.visibility = "hidden";
  }

  return { play, mission, reset: newRound, names: NAMES };
})();
