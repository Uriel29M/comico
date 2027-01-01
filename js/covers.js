/* CÔMICO 5.2 — capas de quadrinhos geradas proceduralmente (SVG)
   Herói desenhado, cenário por gênero, logo, selo, chamada.
   Identidade estável por personagem; pose/cena/chamada mudam por edição. */
const Covers = (() => {
  const esc = s => String(s || '').replace(/[<>&"]/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
  function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const pick = (r, arr) => arr[Math.floor(r() * arr.length)];

  const PALETTES = {
    super: [
      { sky1:'#1d3557', sky2:'#e63946', ground:'#14213d', accent:'#ffd60a', title:'#ffd60a' },
      { sky1:'#0b3954', sky2:'#087e8b', ground:'#062a3a', accent:'#ff6b35', title:'#ffffff' },
      { sky1:'#3a0ca3', sky2:'#f72585', ground:'#240046', accent:'#4cc9f0', title:'#ffea00' },
      { sky1:'#7f1d1d', sky2:'#f59e0b', ground:'#450a0a', accent:'#38bdf8', title:'#ffffff' },
    ],
    fantasy: [
      { sky1:'#2d1b4e', sky2:'#7209b7', ground:'#1a1033', accent:'#ffd60a', title:'#ffe9a8' },
      { sky1:'#0f2e23', sky2:'#2a9d8f', ground:'#08231b', accent:'#e9c46a', title:'#ffffff' },
      { sky1:'#3b1d0f', sky2:'#b45309', ground:'#241106', accent:'#facc15', title:'#fff7ed' },
      { sky1:'#111827', sky2:'#334155', ground:'#0b1120', accent:'#a78bfa', title:'#e0e7ff' },
    ],
    scifi: [
      { sky1:'#03045e', sky2:'#0077b6', ground:'#020233', accent:'#00f5d4', title:'#caf0f8' },
      { sky1:'#10002b', sky2:'#5a189a', ground:'#0a0018', accent:'#ffea00', title:'#ffffff' },
      { sky1:'#001219', sky2:'#005f73', ground:'#000a0e', accent:'#ee9b00', title:'#e0fbfc' },
      { sky1:'#1a0533', sky2:'#9d0208', ground:'#12021f', accent:'#4cc9f0', title:'#ffe5d9' },
    ],
    noir: [
      { sky1:'#111418', sky2:'#3a4149', ground:'#0a0c0e', accent:'#e63946', title:'#f1fa8c' },
      { sky1:'#1c1917', sky2:'#44403c', ground:'#0c0a09', accent:'#f59e0b', title:'#fafaf9' },
      { sky1:'#0f172a', sky2:'#334155', ground:'#020617', accent:'#38bdf8', title:'#e2e8f0' },
      { sky1:'#201016', sky2:'#5b2333', ground:'#140a0e', accent:'#ffd60a', title:'#fff1f2' },
    ],
    indie: [
      { sky1:'#ff8fab', sky2:'#ffc2d1', ground:'#fb6f92', accent:'#023047', title:'#023047' },
      { sky1:'#8ecae6', sky2:'#219ebc', ground:'#023047', accent:'#ffb703', title:'#ffffff' },
      { sky1:'#fefae0', sky2:'#faedcd', ground:'#d4a373', accent:'#bc4749', title:'#386641' },
      { sky1:'#cdb4db', sky2:'#ffc8dd', ground:'#a2d2ff', accent:'#3a0ca3', title:'#240046' },
    ],
  };
  const SUITS = [
    ['#e63946','#ffd60a','#7f1d1d'], ['#1d4ed8','#facc15','#172554'], ['#059669','#fef3c7','#064e3b'],
    ['#7c3aed','#f9a8d4','#2e1065'], ['#111827','#e63946','#000000'], ['#f59e0b','#1f2937','#92400e'],
    ['#0891b2','#ffffff','#164e63'], ['#db2777','#fde68a','#500724'], ['#65a30d','#fef9c3','#365314'],
    ['#ea580c','#111827','#7c2d12'], ['#4f46e5','#a5f3fc','#1e1b4b'], ['#0f766e','#fbbf24','#042f2e'],
  ];
  const SKINS = ['#f2c9a0','#e0ac82','#c68863','#9c6644','#7f4f24','#ffdbb4'];
  const HAIRS = ['#1f1305','#3b2314','#6b4423','#b07d4f','#d9d9d9','#111827','#7f1d1d','#1d4ed8'];

  function emblem(kind, cx, cy, s, color) {
    const p = {
      bolt: `M ${cx+4*s} ${cy-16*s} L ${cx-9*s} ${cy+3*s} L ${cx-1*s} ${cy+3*s} L ${cx-5*s} ${cy+16*s} L ${cx+10*s} ${cy-4*s} L ${cx+2*s} ${cy-4*s} Z`,
      star: starPath(cx, cy, 5, 15*s, 6.5*s),
      moon: `M ${cx+10*s} ${cy-13*s} A 15 15 0 1 0 ${cx+10*s} ${cy+13*s} A 11.5 11.5 0 1 1 ${cx+10*s} ${cy-13*s} Z`,
      eye: `M ${cx-16*s} ${cy} Q ${cx} ${cy-15*s} ${cx+16*s} ${cy} Q ${cx} ${cy+15*s} ${cx-16*s} ${cy} Z`,
      flame:`M ${cx} ${cy-17*s} Q ${cx+13*s} ${cy-2*s} ${cx+8*s} ${cy+8*s} Q ${cx+4*s} ${cy+16*s} ${cx} ${cy+16*s} Q ${cx-9*s} ${cy+14*s} ${cx-9*s} ${cy+3*s} Q ${cx-9*s} ${cy-6*s} ${cx} ${cy-17*s} Z`,
      gear: starPath(cx, cy, 8, 15*s, 10*s),
      wave: `M ${cx-16*s} ${cy+4*s} Q ${cx-8*s} ${cy-10*s} ${cx} ${cy+4*s} Q ${cx+8*s} ${cy+16*s} ${cx+16*s} ${cy+2*s} L ${cx+16*s} ${cy+12*s} Q ${cx+8*s} ${cy+22*s} ${cx} ${cy+12*s} Q ${cx-8*s} ${cy+2*s} ${cx-16*s} ${cy+12*s} Z`,
      shield:`M ${cx} ${cy-16*s} L ${cx+14*s} ${cy-10*s} L ${cx+14*s} ${cy+4*s} Q ${cx+14*s} ${cy+14*s} ${cx} ${cy+18*s} Q ${cx-14*s} ${cy+14*s} ${cx-14*s} ${cy+4*s} L ${cx-14*s} ${cy-10*s} Z`,
      heart:`M ${cx} ${cy+15*s} C ${cx-22*s} ${cy-2*s} ${cx-12*s} ${cy-16*s} ${cx} ${cy-6*s} C ${cx+12*s} ${cy-16*s} ${cx+22*s} ${cy-2*s} ${cx} ${cy+15*s} Z`,
      clock:`M ${cx} ${cy-15*s} A 15 15 0 1 0 ${cx+0.1} ${cy-15*s} Z`,
    }[kind] || starPath(cx, cy, 5, 15*s, 6.5*s);
    let extra = '';
    if (kind === 'eye') extra = `<circle cx="${cx}" cy="${cy}" r="${5.5*s}" fill="#111"/>`;
    if (kind === 'clock') extra = `<path d="M ${cx} ${cy} L ${cx} ${cy-10*s} M ${cx} ${cy} L ${cx+7*s} ${cy+4*s}" stroke="#111" stroke-width="${3*s}" stroke-linecap="round"/>`;
    if (kind === 'gear') extra = `<circle cx="${cx}" cy="${cy}" r="${5*s}" fill="#111" opacity=".55"/>`;
    return `<path d="${p}" fill="${color}" stroke="#111" stroke-width="2.4" stroke-linejoin="round"/>${extra}`;
  }
  function starPath(cx, cy, points, outer, inner) {
    let d = '';
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 ? inner : outer, a = Math.PI * i / points - Math.PI / 2;
      d += (i ? 'L' : 'M') + (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1);
    }
    return d + ' Z';
  }
  function emblemKind(char, genre) {
    const t = ((char && char.power) || '') + ' ' + ((char && char.name) || '');
    if (/velocidade|raio|trovão|elétr/i.test(t)) return 'bolt';
    if (/telepatia|mente|olho/i.test(t)) return 'eye';
    if (/necromancia|sombra|noite|lunar|fantasma/i.test(t)) return 'moon';
    if (/fogo|flamejante|solar|fênix/i.test(t)) return 'flame';
    if (/tecnológ|mecân|cyborg|quantum|quânt/i.test(t)) return 'gear';
    if (/tempo/i.test(t)) return 'clock';
    if (/cura|maré|água|gelo|glacial/i.test(t)) return 'wave';
    if (/força|escudo|guardi/i.test(t)) return 'shield';
    if (genre === 'indie') return 'heart';
    if (genre === 'fantasy') return 'star';
    return 'star';
  }

  function scene(genre, pal, r, variant) {
    let s = '';
    const stars = n => Array.from({length:n}, () => `<circle cx="${(r()*300).toFixed(0)}" cy="${(r()*300).toFixed(0)}" r="${(0.8+r()*1.8).toFixed(1)}" fill="#fff" opacity="${(0.35+r()*0.6).toFixed(2)}"/>`).join('');
    if (genre === 'super') {
      const cx = 150, cy = 255;
      for (let i = 0; i < 18; i++) {
        const a = i * Math.PI / 9 + variant * 0.12;
        s += `<path d="M ${cx} ${cy} L ${cx + 340*Math.cos(a)} ${cy + 340*Math.sin(a)} L ${cx + 340*Math.cos(a+0.16)} ${cy + 340*Math.sin(a+0.16)} Z" fill="#fff" opacity="0.10"/>`;
      }
      s += `<circle cx="${variant%2?238:62}" cy="128" r="34" fill="${pal.accent}" opacity=".9"/><circle cx="${variant%2?238:62}" cy="128" r="46" fill="${pal.accent}" opacity=".22"/>`;
      let x = -6;
      while (x < 300) { const w = 26 + r()*34, h = 55 + r()*105;
        s += `<rect x="${x}" y="${424-h}" width="${w}" height="${h}" fill="${pal.ground}"/>`;
        for (let wy = 424-h+10; wy < 410; wy += 15) for (let wx = x+5; wx < x+w-6; wx += 11)
          if (r() > .45) s += `<rect x="${wx}" y="${wy}" width="5" height="7" fill="#ffd60a" opacity="${(.35+r()*.6).toFixed(2)}"/>`;
        x += w + 3;
      }
    } else if (genre === 'fantasy') {
      s += stars(46);
      s += `<circle cx="${variant%2?52:248}" cy="118" r="27" fill="#f8f4d8"/><circle cx="${(variant%2?52:248)+11}" cy="110" r="23" fill="${pal.sky1}" opacity=".55"/>`;
      s += `<path d="M0 424 L70 268 L128 356 L188 238 L252 348 L300 282 L300 424 Z" fill="${pal.ground}" opacity=".82"/>`;
      s += `<path d="M0 424 L52 322 L116 398 L176 306 L238 392 L300 330 L300 424 Z" fill="${pal.ground}"/>`;
      // castelo
      const bx = variant % 2 ? 218 : 26;
      s += `<g fill="#0d0a1a"><rect x="${bx}" y="300" width="52" height="88"/><rect x="${bx-8}" y="276" width="18" height="112"/><rect x="${bx+42}" y="276" width="18" height="112"/><path d="M ${bx-11} 276 L ${bx+1} 252 L ${bx+13} 276 Z"/><path d="M ${bx+39} 276 L ${bx+51} 252 L ${bx+63} 276 Z"/></g>`;
      s += `<rect x="${bx+20}" y="322" width="9" height="13" fill="#ffd60a"/><rect x="${bx-3}" y="300" width="7" height="10" fill="#ffd60a"/>`;
      // dragão silhueta
      s += `<path d="M ${variant%2?36:196} 168 q 26 -20 44 -6 q 20 -16 34 -4 q -14 4 -18 14 q 12 2 16 10 q -20 8 -38 2 q -22 10 -44 2 q 14 -6 6 -18 Z" fill="#0d0a1a" opacity=".85"/>`;
    } else if (genre === 'scifi') {
      s += stars(90);
      const px = variant % 2 ? 58 : 242;
      s += `<circle cx="${px}" cy="140" r="42" fill="${pal.accent}" opacity=".85"/><path d="M ${px-42} 128 Q ${px} 152 ${px+42} 124" stroke="#fff" stroke-width="5" fill="none" opacity=".5"/><ellipse cx="${px}" cy="146" rx="66" ry="13" fill="none" stroke="${pal.accent}" stroke-width="4" opacity=".7" transform="rotate(-14 ${px} 146)"/>`;
      for (let i = 0; i < 9; i++) s += `<path d="M ${-40+i*46} 424 L 150 318" stroke="${pal.accent}" stroke-width="1.6" opacity=".38"/>`;
      for (let i = 0; i < 5; i++) s += `<path d="M 0 ${336+i*20} L 300 ${336+i*20}" stroke="${pal.accent}" stroke-width="1.6" opacity="${.5-i*.08}"/>`;
      s += `<path d="M ${variant%2?214:30} 206 l 34 -12 l -8 16 l 14 8 l -30 6 l -6 12 l -6 -14 l -18 2 l 12 -10 Z" fill="#e5e7eb"/><circle cx="${variant%2?236:52}" cy="202" r="4" fill="${pal.accent}"/>`;
    } else if (genre === 'noir') {
      s += `<circle cx="${variant%2?246:54}" cy="116" r="30" fill="#e8e6df"/><circle cx="${(variant%2?246:54)+13}" cy="108" r="26" fill="${pal.sky1}" opacity=".6"/>`;
      let x = -4;
      while (x < 300) { const w = 34 + r()*40, h = 120 + r()*170;
        s += `<rect x="${x}" y="${424-h}" width="${w}" height="${h}" fill="${pal.ground}"/>`;
        for (let wy = 424-h+14; wy < 405; wy += 22) for (let wx = x+7; wx < x+w-8; wx += 15)
          if (r() > .62) s += `<rect x="${wx}" y="${wy}" width="7" height="10" fill="${pal.accent}" opacity="${(.3+r()*.55).toFixed(2)}"/>`;
        x += w + 5;
      }
      for (let i = 0; i < 46; i++) { const rx = r()*320-10, ry = r()*424; s += `<path d="M ${rx} ${ry} l -7 20" stroke="#cbd5e1" stroke-width="1.4" opacity="${(.18+r()*.3).toFixed(2)}"/>`; }
      const lx = variant % 2 ? 34 : 262;
      s += `<rect x="${lx}" y="252" width="5" height="150" fill="#0a0a0a"/><circle cx="${lx+2}" cy="244" r="11" fill="#ffd60a"/><circle cx="${lx+2}" cy="244" r="26" fill="#ffd60a" opacity=".18"/>`;
    } else { // indie
      s += `<circle cx="${variant%2?240:60}" cy="132" r="40" fill="${pal.accent}" opacity=".28"/><circle cx="${variant%2?240:60}" cy="132" r="27" fill="${pal.accent}"/>`;
      for (let i = 0; i < 26; i++) s += `<circle cx="${(r()*300).toFixed(0)}" cy="${(90+r()*300).toFixed(0)}" r="${(3+r()*9).toFixed(1)}" fill="#fff" opacity="${(.16+r()*.3).toFixed(2)}"/>`;
      s += `<path d="M0 424 Q 75 338 150 386 T 300 368 L300 424 Z" fill="${pal.ground}" opacity=".9"/>`;
      s += `<path d="M0 424 Q 90 372 180 402 T 300 398 L300 424 Z" fill="${pal.ground}"/>`;
      for (let i = 0; i < 7; i++) { const fx = 18 + r()*264, fy = 372 + r()*38;
        s += `<g transform="translate(${fx} ${fy})"><circle r="4.5" fill="#fff"/><circle cx="-6" cy="0" r="4" fill="${pal.accent}"/><circle cx="6" cy="0" r="4" fill="${pal.accent}"/><circle cx="0" cy="-6" r="4" fill="${pal.accent}"/><circle cx="0" cy="6" r="4" fill="${pal.accent}"/></g>`; }
    }
    return s;
  }

  function hero(char, genre, issue, pal) {
    const seed = hash((char && char.name || 'heroi') + '|' + ((char && char.power) || ''));
    const r = rng(seed);
    const suit = pick(r, SUITS), skin = pick(r, SKINS), hair = pick(r, HAIRS);
    const female = /capitã|mulher|garota|menina|rainha|maga|bruxa|elfa|dama|guardiã|paladina|bárbara|inspetora|vovó|tia/i.test((char && char.name) || '') || r() > .62;
    const longHair = female && r() > .25;
    const pose = ((issue - 1) % 6 + 6) % 6;
    const ink = '#101014';
    const limb = (x1,y1,x2,y2,x3,y3,color,w) =>
      `<path d="M ${x1} ${y1} Q ${x2} ${y2} ${x3} ${y3}" fill="none" stroke="${ink}" stroke-width="${w+6}" stroke-linecap="round"/>
       <path d="M ${x1} ${y1} Q ${x2} ${y2} ${x3} ${y3}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
    const glove = (x,y) => `<circle cx="${x}" cy="${y}" r="11" fill="${suit[1]}" stroke="${ink}" stroke-width="3.4"/>`;
    const boot = (x,y,flip) => `<path d="M ${x-10} ${y-14} L ${x+10} ${y-14} L ${x+11} ${y+4} L ${x+(flip?-24:24)} ${y+4} L ${x+(flip?-24:24)} ${y+13} L ${x-11} ${y+13} Z" fill="${suit[2]}" stroke="${ink}" stroke-width="3.4" stroke-linejoin="round"/>`;
    // poses: [braçoE, braçoD, pernaE, pernaD, inclinação, y]
    const POSES = [
      { aL:[118,238, 84,214, 66,168],  aR:[182,238, 216,196, 226,142], lL:[136,318, 118,362, 104,398], lR:[166,318, 186,360, 204,396], rot:-3, dy:0 },
      { aL:[120,242, 82,262, 48,252],  aR:[182,236, 224,214, 254,182], lL:[134,316, 104,348, 66,368],  lR:[164,320, 140,356, 108,388], rot:-16, dy:-16 },
      { aL:[118,252, 82,286, 58,330],  aR:[184,252, 220,282, 244,324], lL:[134,320, 104,344, 78,382],  lR:[168,320, 198,342, 226,376], rot:2, dy:16 },
      { aL:[120,240, 142,272, 176,278], aR:[182,240, 160,272, 126,278], lL:[136,318, 126,362, 118,400], lR:[166,318, 178,362, 188,400], rot:0, dy:0 },
      { aL:[118,240, 86,252, 62,286],  aR:[184,238, 228,232, 258,214], lL:[136,318, 116,360, 100,398], lR:[166,318, 190,358, 210,394], rot:-5, dy:-4 },
      { aL:[118,242, 88,276, 74,318],  aR:[184,240, 220,262, 238,300], lL:[136,318, 120,362, 108,400], lR:[166,318, 184,360, 200,398], rot:3, dy:0 },
    ];
    const P = POSES[pose];
    let s = `<g transform="rotate(${P.rot} 150 300) translate(0 ${P.dy})">`;
    // capa
    if (genre !== 'noir' && genre !== 'indie') {
      const sway = (issue % 3 - 1) * 16;
      s += `<path d="M 116 222 Q ${52+sway} 300 ${64+sway} 402 Q 112 376 150 396 Q 192 374 238 402 Q ${250+sway} 296 186 222 Q 150 240 116 222 Z" fill="${suit[2]}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>`;
    }
    // cabelo longo atrás
    if (longHair) s += `<path d="M 124 168 Q 104 238 116 292 Q 134 272 150 292 Q 168 270 186 292 Q 198 236 178 168 Q 150 146 124 168 Z" fill="${hair}" stroke="${ink}" stroke-width="3.6"/>`;
    // pernas e botas
    s += limb(...P.lL, suit[0], 22) + limb(...P.lR, suit[0], 22);
    s += boot(P.lL[4], P.lL[5], true) + boot(P.lR[4], P.lR[5], false);
    // torso
    const waist = female ? 34 : 42;
    s += `<path d="M 104 222 Q 150 204 196 222 L ${150+waist} 322 Q 150 336 ${150-waist} 322 Z" fill="${suit[0]}" stroke="${ink}" stroke-width="4.4" stroke-linejoin="round"/>`;
    s += `<path d="M 104 222 Q 150 204 196 222 L 190 260 Q 150 244 110 260 Z" fill="#fff" opacity=".16"/>`;
    s += `<rect x="${150-waist-2}" y="306" width="${waist*2+4}" height="15" rx="4" fill="${suit[1]}" stroke="${ink}" stroke-width="3.4"/>`;
    s += `<circle cx="150" cy="313" r="7" fill="${pal.accent}" stroke="${ink}" stroke-width="3"/>`;
    s += emblem(emblemKind(char, genre), 150, 266, 1.05, suit[1]);
    // braços
    s += `<circle cx="112" cy="232" r="19" fill="${suit[2]}" stroke="${ink}" stroke-width="4"/><circle cx="188" cy="232" r="19" fill="${suit[2]}" stroke="${ink}" stroke-width="4"/>`;
    s += limb(...P.aL, suit[0], 19) + limb(...P.aR, suit[0], 19);
    s += glove(P.aL[4], P.aL[5]) + glove(P.aR[4], P.aR[5]);
    // item na mão (pose 5) / energia (pose 4)
    if (pose === 5) {
      const hx = P.aR[4], hy = P.aR[5];
      if (genre === 'fantasy') s += `<g transform="rotate(38 ${hx} ${hy})"><rect x="${hx-3}" y="${hy-78}" width="7" height="66" fill="#e5e7eb" stroke="${ink}" stroke-width="3"/><path d="M ${hx-3} ${hy-78} L ${hx+1} ${hy-96} L ${hx+4} ${hy-78} Z" fill="#e5e7eb" stroke="${ink}" stroke-width="3"/><rect x="${hx-14}" y="${hy-14}" width="30" height="7" rx="3" fill="${pal.accent}" stroke="${ink}" stroke-width="3"/></g>`;
      else if (genre === 'scifi') s += `<g transform="rotate(-24 ${hx} ${hy})"><rect x="${hx-6}" y="${hy-16}" width="46" height="17" rx="6" fill="#374151" stroke="${ink}" stroke-width="3.4"/><circle cx="${hx+44}" cy="${hy-7}" r="7" fill="${pal.accent}" stroke="${ink}" stroke-width="3"/></g>`;
      else if (genre === 'noir') s += `<circle cx="${hx+16}" cy="${hy-16}" r="17" fill="#fff" opacity=".28" stroke="${ink}" stroke-width="4"/><path d="M ${hx+6} ${hy-4} L ${hx-4} ${hy+10}" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>`;
      else s += `<path d="M ${hx} ${hy-8} q 22 -14 40 0 l 0 30 q -20 -12 -40 0 q -20 -12 -40 0 l 0 -30 q 18 -14 40 0 Z" fill="#fff7ed" stroke="${ink}" stroke-width="3.4"/>`;
    }
    if (pose === 4) {
      const hx = P.aR[4], hy = P.aR[5];
      s += `<circle cx="${hx+16}" cy="${hy-6}" r="17" fill="${pal.accent}" opacity=".9"/><circle cx="${hx+16}" cy="${hy-6}" r="27" fill="${pal.accent}" opacity=".3"/>`;
      for (let i = 0; i < 6; i++) { const a = i * Math.PI/3; s += `<path d="M ${hx+16+22*Math.cos(a)} ${hy-6+22*Math.sin(a)} l ${13*Math.cos(a)} ${13*Math.sin(a)}" stroke="${pal.accent}" stroke-width="4" stroke-linecap="round"/>`; }
    }
    // cabeça
    s += `<rect x="140" y="196" width="20" height="26" rx="7" fill="${skin}" stroke="${ink}" stroke-width="3.4"/>`;
    s += `<ellipse cx="150" cy="174" rx="34" ry="39" fill="${skin}" stroke="${ink}" stroke-width="4.2"/>`;
    const arch = (char && char.archetype) || '';
    if (genre === 'noir' || /detetive|vigilante/i.test(arch)) {
      s += `<path d="M 112 158 Q 150 138 188 158 L 196 168 Q 150 154 104 168 Z" fill="#1f2937" stroke="${ink}" stroke-width="3.6"/><path d="M 122 156 Q 126 118 150 116 Q 176 118 180 156 Q 150 144 122 156 Z" fill="#374151" stroke="${ink}" stroke-width="3.6"/><rect x="122" y="146" width="58" height="9" fill="${pal.accent}"/>`;
      s += `<path d="M 128 182 q 8 -6 16 0 M 158 182 q 8 -6 16 0" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    } else if (genre === 'fantasy') {
      if (r() > .5) { // coroa
        s += `<path d="M 122 150 L 126 122 L 140 140 L 150 116 L 162 140 L 176 122 L 180 150 Q 150 138 122 150 Z" fill="#facc15" stroke="${ink}" stroke-width="3.6" stroke-linejoin="round"/>`;
      } else { // capuz
        s += `<path d="M 112 190 Q 106 124 150 112 Q 196 124 188 192 Q 176 156 150 154 Q 124 156 112 190 Z" fill="${suit[2]}" stroke="${ink}" stroke-width="4"/>`;
      }
      s += `<circle cx="137" cy="180" r="3.6" fill="${ink}"/><circle cx="163" cy="180" r="3.6" fill="${ink}"/>`;
    } else if (genre === 'scifi') {
      s += `<path d="M 116 176 Q 114 128 150 124 Q 188 128 184 176 L 172 176 Q 174 146 150 144 Q 126 146 128 176 Z" fill="${suit[2]}" stroke="${ink}" stroke-width="3.8"/>`;
      s += `<path d="M 118 166 Q 150 152 182 166 L 180 182 Q 150 170 120 182 Z" fill="${pal.accent}" stroke="${ink}" stroke-width="3.6"/><circle cx="137" cy="192" r="3.6" fill="${ink}"/><circle cx="163" cy="192" r="3.6" fill="${ink}"/>`;
    } else if (genre === 'indie') {
      s += `<path d="M 118 168 Q 116 128 150 126 Q 186 128 182 170 Q 168 146 150 152 Q 130 144 118 168 Z" fill="${hair}" stroke="${ink}" stroke-width="3.6"/>`;
      s += `<circle cx="150" cy="124" r="13" fill="${hair}" stroke="${ink}" stroke-width="3.4"/>`;
      s += `<circle cx="137" cy="180" r="3.8" fill="${ink}"/><circle cx="163" cy="180" r="3.8" fill="${ink}"/><circle cx="126" cy="194" r="6" fill="#fb7185" opacity=".65"/><circle cx="174" cy="194" r="6" fill="#fb7185" opacity=".65"/>`;
    } else { // máscara de herói
      const ears = r() > .45;
      if (ears) s += `<path d="M 122 152 L 116 112 L 140 136 M 178 152 L 186 112 L 162 136" fill="${suit[0]}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>`;
      s += `<path d="M 118 176 Q 116 130 150 128 Q 184 130 182 176 Q 168 162 150 166 Q 132 162 118 176 Z" fill="${suit[0]}" stroke="${ink}" stroke-width="4"/>`;
      s += `<path d="M 126 176 q 11 -9 22 -2 q -10 9 -22 2 Z M 152 174 q 11 -7 22 2 q -12 7 -22 -2 Z" fill="#fff" stroke="${ink}" stroke-width="2.6"/>`;
    }
    // boca determinada
    s += genre === 'indie'
      ? `<path d="M 140 198 Q 150 206 162 198" stroke="${ink}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`
      : `<path d="M 139 200 Q 150 195 162 200" stroke="${ink}" stroke-width="3.8" fill="none" stroke-linecap="round"/>`;
    s += '</g>';
    return s;
  }

  function wrapTitle(title) {
    const words = String(title || 'Sem título').toUpperCase().split(/\s+/);
    const lines = []; let cur = '';
    words.forEach(w => {
      if ((cur + ' ' + w).trim().length > 13 && cur) { lines.push(cur.trim()); cur = w; }
      else cur += ' ' + w;
    });
    if (cur.trim()) lines.push(cur.trim());
    return lines.slice(0, 3);
  }

  function coverRaw(series, char, companyName, issueOverride) {
    series = series || {}; char = char || { name: series.character || 'Herói' };
    const genre = series.genreId || 'super';
    const issue = Math.max(1, issueOverride || (series.currentIssue || 0) + 1);
    const seed = hash((series.baseTitle || series.title || '') + '|' + (char.name || ''));
    const r = rng(seed + issue * 7919);
    const pals = PALETTES[genre] || PALETTES.super;
    const pal = pals[(seed + Math.floor((issue - 1) / 6)) % pals.length];
    const title = series.baseTitle || series.title || 'Sem título';
    const lines = wrapTitle(title);
    const longest = Math.max(...lines.map(l => l.length));
    const fs = Math.max(19, Math.min(42, Math.floor(224 / (longest * 0.80))));
    const lh = fs * 0.98;
    const titleY = 52 + (3 - lines.length) * lh * 0.42;
    const tilt = genre === 'noir' ? 0 : genre === 'indie' ? -1.5 : -2.5;
    const titleSvg = lines.map((l, i) =>
      `<text x="153" y="${titleY + i * lh + 4}" text-anchor="middle" font-family="'Arial Black',Arial,sans-serif" font-size="${fs}" font-weight="900" letter-spacing="0.5" fill="${pal.accent}" opacity=".85">${esc(l)}</text>
       <text x="150" y="${titleY + i * lh}" text-anchor="middle" font-family="'Arial Black',Arial,sans-serif" font-size="${fs}" font-weight="900" letter-spacing="0.5" fill="${pal.title}" stroke="#101014" stroke-width="${Math.max(2.4, fs/13)}" paint-order="stroke" stroke-linejoin="round">${esc(l)}</text>`).join('');
    const initials = String(companyName || 'Cômico').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
    const callout = issue === 1 ? 'EDIÇÃO #1!' : (series._callout || DATA.callouts[(seed + issue) % DATA.callouts.length]);
    const burst = starPath(0, 0, 12, 44, 34);
    const bars = Array.from({length: 22}, (_, i) => `<rect x="${232 + i * 2.6}" y="386" width="${i % 3 ? 1.3 : 2.2}" height="24" fill="#111"/>`).join('');
    const villain = issue % 4 === 0 && genre !== 'indie'
      ? `<g opacity=".5"><ellipse cx="${issue % 8 ? 248 : 52}" cy="212" rx="34" ry="42" fill="#05050a"/><path d="M ${issue % 8 ? 214 : 18} 424 Q ${issue % 8 ? 248 : 52} 250 ${issue % 8 ? 284 : 88} 424 Z" fill="#05050a"/><circle cx="${(issue % 8 ? 248 : 52) - 11}" cy="206" r="4" fill="#ff2e4d"/><circle cx="${(issue % 8 ? 248 : 52) + 11}" cy="206" r="4" fill="#ff2e4d"/></g>` : '';
    const stamp = series.status === 'cancelled'
      ? `<g transform="rotate(-14 150 250)"><rect x="38" y="224" width="224" height="52" rx="8" fill="none" stroke="#e63946" stroke-width="6"/><text x="150" y="261" text-anchor="middle" font-family="'Arial Black',Arial" font-size="34" font-weight="900" fill="#e63946">CANCELADA</text></g>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="424" viewBox="0 0 300 424">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${pal.sky1}"/><stop offset="1" stop-color="${pal.sky2}"/></linearGradient>
    <linearGradient id="spine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".38"/><stop offset=".14" stop-color="#000" stop-opacity="0"/></linearGradient>
    <pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#000" opacity=".13"/></pattern>
  </defs>
  <rect width="300" height="424" fill="url(#sky)"/>
  ${scene(genre, pal, r, issue)}
  ${villain}
  ${hero(char, genre, issue, pal)}
  <rect width="300" height="424" fill="url(#dots)"/>
  <g transform="rotate(${tilt} 150 70)">${titleSvg}</g>
  <circle cx="30" cy="30" r="21" fill="${pal.accent}" stroke="#101014" stroke-width="3.6"/>
  <text x="30" y="36" text-anchor="middle" font-family="'Arial Black',Arial" font-size="14" font-weight="900" fill="#101014">${esc(initials)}</text>
  <g transform="rotate(6 266 36)"><rect x="244" y="12" width="48" height="34" rx="6" fill="#fff" stroke="#101014" stroke-width="3.4"/>
  <text x="268" y="37" text-anchor="middle" font-family="'Arial Black',Arial" font-size="18" font-weight="900" fill="#101014">#${issue}</text></g>
  <g transform="translate(${issue % 2 ? 52 : 248} 330) rotate(${issue % 2 ? -10 : 10})">
    <path d="${burst}" fill="${pal.accent}" stroke="#101014" stroke-width="3.2" stroke-linejoin="round"/>
    <text text-anchor="middle" font-family="'Arial Black',Arial" font-size="${callout.length > 13 ? 10.5 : 12.5}" font-weight="900" fill="#101014">
      ${callout.split(' ').reduce((acc, w, i, arr) => acc, '')}
      <tspan x="0" y="-2">${esc(callout.split(' ').slice(0, Math.ceil(callout.split(' ').length/2)).join(' '))}</tspan>
      <tspan x="0" y="13">${esc(callout.split(' ').slice(Math.ceil(callout.split(' ').length/2)).join(' '))}</tspan>
    </text>
  </g>
  <rect x="0" y="392" width="300" height="32" fill="#101014"/>
  <text x="12" y="413" font-family="Arial,sans-serif" font-size="13.5" font-weight="bold" fill="#fff">${esc(String(char.name || '').toUpperCase().slice(0, 24))}</text>
  <text x="12" y="413" font-family="Arial,sans-serif" font-size="13.5" font-weight="bold" fill="#fff"></text>
  <rect x="228" y="382" width="64" height="36" fill="#fff"/>${bars}
  <rect width="300" height="424" fill="url(#spine)"/>
  <path d="M 0 0 L 190 0 L 40 424 L 0 424 Z" fill="#fff" opacity=".05"/>
  <rect x="3" y="3" width="294" height="418" fill="none" stroke="#101014" stroke-width="5"/>
  ${stamp}
</svg>`;
  }
  function coverSVG(series, char, companyName, issueOverride) {
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(coverRaw(series, char, companyName, issueOverride));
  }
  return { coverSVG, coverRaw, hash };
})();
if (typeof module !== 'undefined') module.exports = Covers;
