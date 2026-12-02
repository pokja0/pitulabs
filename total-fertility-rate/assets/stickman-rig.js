// Deterministic B1/B2 Editorial Hand-Drawn 2D Stickman rig + SVG drafting helpers.
// Strictly deterministic from timeline time t (no Math.random, no Date.now, no timers).
window.StickmanRig = (function () {
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function lerp(a, b, p) {
    return a + (b - a) * clamp01(p);
  }

  function easeOutCubic(x) {
    const c = clamp01(x);
    return 1 - Math.pow(1 - c, 3);
  }

  function easeInOut(x) {
    const c = clamp01(x);
    return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
  }

  function jitterPoint(x, y, rand, amp) {
    return [
      +(x + (rand() - 0.5) * 2 * amp).toFixed(2),
      +(y + (rand() - 0.5) * 2 * amp).toFixed(2),
    ];
  }

  function makeBoilLine(x1, y1, x2, y2, rand, amp) {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const [sx, sy] = jitterPoint(x1, y1, rand, amp);
    const [cx, cy] = jitterPoint(mx, my, rand, amp * 1.15);
    const [ex, ey] = jitterPoint(x2, y2, rand, amp);
    return `M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey}`;
  }

  function makeBoilOval(cx, cy, rx, ry, rand, amp) {
    const pts = [];
    const steps = 12;
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const px = cx + Math.cos(a) * rx;
      const py = cy + Math.sin(a) * ry;
      pts.push(jitterPoint(px, py, rand, amp));
    }
    const sx = ((pts[0][0] + pts[steps - 1][0]) / 2).toFixed(2);
    const sy = ((pts[0][1] + pts[steps - 1][1]) / 2).toFixed(2);
    let d = `M ${sx} ${sy}`;
    for (let i = 0; i < steps; i++) {
      const curr = pts[i];
      const next = pts[(i + 1) % steps];
      const mx = ((curr[0] + next[0]) / 2).toFixed(2);
      const my = ((curr[1] + next[1]) / 2).toFixed(2);
      d += ` Q ${curr[0]} ${curr[1]} ${mx} ${my}`;
    }
    return d + " Z";
  }

  function makeBoilRect(x, y, w, h, seed, t, amp) {
    const step = Math.floor(t * 12);
    const rand = mulberry32(seed + step * 4099);
    const a = amp == null ? 0.9 : amp;
    return [
      makeBoilLine(x, y, x + w, y, rand, a),
      makeBoilLine(x + w, y, x + w, y + h, rand, a),
      makeBoilLine(x + w, y + h, x, y + h, rand, a),
      makeBoilLine(x, y + h, x, y, rand, a),
    ].join(" ");
  }

  function drawHand(x, y, fill, stroke) {
    return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="5.5" ry="4.5" fill="${fill}" stroke="${stroke}" stroke-width="2.6"/>`;
  }

  function drawFoot(x, y, dir, stroke) {
    const cx = x + dir * 6;
    return `<ellipse cx="${cx.toFixed(1)}" cy="${(y - 2).toFixed(1)}" rx="10.5" ry="4.5" fill="${stroke}"/>`;
  }

  /**
   * Articulated B1/B2 Editorial Hand-Drawn Stickman (~215 px tall, ~4.3 heads).
   * Origin (0, 0) rests cleanly at ground between the feet.
   */
  function updateStickman(groupEl, t, opts) {
    if (!groupEl) return;
    const o = Object.assign(
      {
        seedBase: 101,
        boilAmp: 0.45,
        strokeWidth: 3.6,
        scale: 1,
        facing: 1, // 1 right, -1 left
        role: "budi", // "budi" | "skeptis" | "neutral"
        stroke: "#063459",
        fillHead: "#FAFAF8",
        mood: "calm", // calm|curious|panicked|serious|insistent|laughing|smug|determined|effort|worried|amazed|awe|happy|sad
        leftShoulderDeg: 26, // from downward vertical
        leftElbowDeg: 18,
        rightShoulderDeg: 26,
        rightElbowDeg: -18,
        leanDeg: 0,
        squashY: 1,
        stride: 0, // -1..1 leg stride
        prop: "none", // "none"|"clipboard"|"flag"|"whistle"|"pointer"
        blinkEvery: 3.2,
      },
      opts || {},
    );

    const frameStep = Math.floor(t * 12);
    const rand = mulberry32(o.seedBase + frameStep * 7919);

    const breath = Math.sin(t * 2.6 + o.seedBase) * 1.4;
    const leanRad = (o.leanDeg * Math.PI) / 180;
    const sy = o.squashY;
    const sx = 1 / Math.sqrt(Math.max(0.7, sy));

    // Anchor (0, 0) = ground level
    const hipX = Math.sin(leanRad) * 18;
    const hipY = -82 * sy;
    const shoulderX = hipX + Math.sin(leanRad) * 68;
    const shoulderY = hipY - 68 * sy + breath;
    const neckX = shoulderX + Math.sin(leanRad) * 8;
    const neckY = shoulderY - 9 * sy;
    const headX = neckX + Math.sin(leanRad) * 20;
    const headY = neckY - 26 * sy;

    // Legs (grounded unless jumping in parent transform)
    const stridePx = o.stride * 22;
    const lFootX = -20 * sx - stridePx;
    const rFootX = 20 * sx + stridePx;
    const lKneeX = (hipX + lFootX) / 2 - 4;
    const lKneeY = hipY / 2 - Math.abs(o.stride) * 4;
    const rKneeX = (hipX + rFootX) / 2 + 4;
    const rKneeY = hipY / 2 - Math.abs(o.stride) * 4;

    // 2-segment arms (upper 34 px, forearm 32 px)
    const lsRad = ((90 + o.leftShoulderDeg) * Math.PI) / 180;
    const leRad = lsRad + (o.leftElbowDeg * Math.PI) / 180;
    const lElbowX = shoulderX + Math.cos(lsRad) * 34;
    const lElbowY = shoulderY + Math.sin(lsRad) * 34;
    const lHandX = lElbowX + Math.cos(leRad) * 32;
    const lHandY = lElbowY + Math.sin(leRad) * 32;

    const rsRad = ((90 - o.rightShoulderDeg) * Math.PI) / 180;
    const reRad = rsRad + (o.rightElbowDeg * Math.PI) / 180;
    const rElbowX = shoulderX + Math.cos(rsRad) * 34;
    const rElbowY = shoulderY + Math.sin(rsRad) * 34;
    const rHandX = rElbowX + Math.cos(reRad) * 32;
    const rHandY = rElbowY + Math.sin(reRad) * 32;

    const headRx = 23.5 * sx;
    const headRy = 25 * sy;

    const headD = makeBoilOval(headX, headY, headRx, headRy, rand, o.boilAmp);
    const spineD = makeBoilLine(hipX, hipY, neckX, neckY, rand, o.boilAmp * 0.8);
    const lLegD =
      makeBoilLine(hipX, hipY, lKneeX, lKneeY, rand, o.boilAmp * 0.7) +
      " " +
      makeBoilLine(lKneeX, lKneeY, lFootX, -3, rand, o.boilAmp * 0.7);
    const rLegD =
      makeBoilLine(hipX, hipY, rKneeX, rKneeY, rand, o.boilAmp * 0.7) +
      " " +
      makeBoilLine(rKneeX, rKneeY, rFootX, -3, rand, o.boilAmp * 0.7);
    const lArmD =
      makeBoilLine(shoulderX, shoulderY, lElbowX, lElbowY, rand, o.boilAmp * 0.8) +
      " " +
      makeBoilLine(lElbowX, lElbowY, lHandX, lHandY, rand, o.boilAmp * 0.8);
    const rArmD =
      makeBoilLine(shoulderX, shoulderY, rElbowX, rElbowY, rand, o.boilAmp * 0.8) +
      " " +
      makeBoilLine(rElbowX, rElbowY, rHandX, rHandY, rand, o.boilAmp * 0.8);

    // Character accessories
    let roleDecor = "";
    if (o.role === "budi") {
      // Subtle round editorial glasses & amber lapel dot
      const gY = headY - 2;
      roleDecor += `<circle cx="${headX - 8}" cy="${gY}" r="6.8" fill="none" stroke="${o.stroke}" stroke-width="2.1"/>`;
      roleDecor += `<circle cx="${headX + 8}" cy="${gY}" r="6.8" fill="none" stroke="${o.stroke}" stroke-width="2.1"/>`;
      roleDecor += `<line x1="${headX - 1.2}" y1="${gY}" x2="${headX + 1.2}" y2="${gY}" stroke="${o.stroke}" stroke-width="2.1"/>`;
    } else if (o.role === "skeptis") {
      // Distinctive hair tuft & playful cobalt tie at collar
      roleDecor += `<path d="M ${headX - 9} ${headY - headRy + 3} Q ${headX - 3} ${headY - headRy - 13} ${headX + 4} ${headY - headRy + 2} Q ${headX + 10} ${headY - headRy - 9} ${headX + 14} ${headY - headRy + 4}" fill="none" stroke="${o.stroke}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`;
      roleDecor += `<path d="M ${shoulderX - 5} ${shoulderY + 3} L ${shoulderX + 5} ${shoulderY + 3} L ${shoulderX} ${shoulderY + 18} Z" fill="#1D4ED8" stroke="${o.stroke}" stroke-width="1.8"/>`;
    }

    // Expressions
    const modBlink = t % o.blinkEvery;
    const isBlinking = modBlink > o.blinkEvery - 0.13 && o.mood !== "panicked" && o.mood !== "laughing";
    const eyeY = headY - 2;
    const lx = headX - 8;
    const rx = headX + 8;
    let face = "";

    if (isBlinking) {
      face += `<path d="M ${lx - 3.5} ${eyeY} L ${lx + 3.5} ${eyeY} M ${rx - 3.5} ${eyeY} L ${rx + 3.5} ${eyeY}" stroke="${o.stroke}" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;
    } else if (o.mood === "panicked" || o.mood === "worried" || o.mood === "shocked") {
      face += `<circle cx="${lx}" cy="${eyeY}" r="4.2" fill="#FAFAF8" stroke="${o.stroke}" stroke-width="2"/>`;
      face += `<circle cx="${rx}" cy="${eyeY}" r="4.5" fill="#FAFAF8" stroke="${o.stroke}" stroke-width="2"/>`;
      face += `<circle cx="${lx + 0.8}" cy="${eyeY}" r="1.8" fill="${o.stroke}"/>`;
      face += `<circle cx="${rx + 0.8}" cy="${eyeY}" r="1.8" fill="${o.stroke}"/>`;
      face += `<path d="M ${lx - 4} ${eyeY - 10} L ${lx + 3} ${eyeY - 12} M ${rx - 3} ${eyeY - 12} L ${rx + 4} ${eyeY - 10}" stroke="${o.stroke}" stroke-width="2.4" stroke-linecap="round"/>`;
      if (o.mood === "shocked") {
        face += `<ellipse cx="${headX + 1}" cy="${headY + 12}" rx="4.5" ry="6" fill="#C92A15" stroke="${o.stroke}" stroke-width="2.2"/>`;
      } else {
        face += `<path d="M ${headX - 8} ${headY + 13} Q ${headX} ${headY + 7} ${headX + 8} ${headY + 13}" stroke="${o.stroke}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
      }
    } else if (o.mood === "laughing") {
      const laughBounce = Math.sin(t * 24) * 1.8;
      face += `<path d="M ${lx - 4} ${eyeY + 1} Q ${lx} ${eyeY - 5} ${lx + 4} ${eyeY + 1}" stroke="${o.stroke}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
      face += `<path d="M ${rx - 4} ${eyeY + 1} Q ${rx} ${eyeY - 5} ${rx + 4} ${eyeY + 1}" stroke="${o.stroke}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
      face += `<path d="M ${headX - 9} ${headY + 7} Q ${headX} ${headY + 20 + laughBounce} ${headX + 9} ${headY + 7} Z" fill="#C92A15" stroke="${o.stroke}" stroke-width="2.3"/>`;
    } else if (o.mood === "smug" || o.mood === "confident" || o.mood === "happy") {
      face += `<circle cx="${lx}" cy="${eyeY}" r="3" fill="${o.stroke}"/>`;
      face += `<circle cx="${rx}" cy="${eyeY - 0.5}" r="3" fill="${o.stroke}"/>`;
      if (o.mood === "smug") {
        face += `<path d="M ${lx - 4} ${eyeY - 7} L ${lx + 4} ${eyeY - 7} M ${rx - 4} ${eyeY - 10} Q ${rx} ${eyeY - 13} ${rx + 5} ${eyeY - 8}" stroke="${o.stroke}" stroke-width="2.3" fill="none" stroke-linecap="round"/>`;
        face += `<path d="M ${headX - 7} ${headY + 10} Q ${headX + 2} ${headY + 14} ${headX + 8} ${headY + 7}" stroke="${o.stroke}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
      } else {
        face += `<path d="M ${headX - 8} ${headY + 9} Q ${headX} ${headY + 16} ${headX + 8} ${headY + 9}" stroke="${o.stroke}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
      }
    } else if (o.mood === "determined" || o.mood === "insistent" || o.mood === "serious") {
      face += `<circle cx="${lx}" cy="${eyeY}" r="3.1" fill="${o.stroke}"/>`;
      face += `<circle cx="${rx}" cy="${eyeY}" r="3.1" fill="${o.stroke}"/>`;
      face += `<path d="M ${lx - 4} ${eyeY - 9} L ${lx + 4} ${eyeY - 6} M ${rx - 4} ${eyeY - 6} L ${rx + 4} ${eyeY - 9}" stroke="${o.stroke}" stroke-width="2.5" stroke-linecap="round"/>`;
      face += `<path d="M ${headX - 6} ${headY + 11} L ${headX + 6} ${headY + 10}" stroke="${o.stroke}" stroke-width="2.6" stroke-linecap="round"/>`;
    } else if (o.mood === "effort") {
      face += `<path d="M ${lx - 4} ${eyeY - 3} L ${lx + 2} ${eyeY} L ${lx - 4} ${eyeY + 3}" stroke="${o.stroke}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
      face += `<path d="M ${rx + 4} ${eyeY - 3} L ${rx - 2} ${eyeY} L ${rx + 4} ${eyeY + 3}" stroke="${o.stroke}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
      face += `<path d="M ${headX - 6} ${headY + 12} Q ${headX} ${headY + 8} ${headX + 6} ${headY + 12}" stroke="${o.stroke}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
    } else if (o.mood === "amazed" || o.mood === "awe" || o.mood === "curious") {
      face += `<circle cx="${lx}" cy="${eyeY}" r="3" fill="${o.stroke}"/>`;
      face += `<circle cx="${rx}" cy="${eyeY - 1}" r="3.6" fill="${o.stroke}"/>`;
      face += `<path d="M ${lx - 4} ${eyeY - 8} Q ${lx} ${eyeY - 11} ${lx + 4} ${eyeY - 8} M ${rx - 4} ${eyeY - 10} Q ${rx} ${eyeY - 14} ${rx + 4} ${eyeY - 10}" stroke="${o.stroke}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
      face += `<circle cx="${headX + 1}" cy="${headY + 11}" r="3.4" fill="none" stroke="${o.stroke}" stroke-width="2.4"/>`;
    } else {
      // calm / reflective / sad
      face += `<circle cx="${lx}" cy="${eyeY}" r="2.9" fill="${o.stroke}"/>`;
      face += `<circle cx="${rx}" cy="${eyeY}" r="2.9" fill="${o.stroke}"/>`;
      const mCurve = o.mood === "sad" ? headY + 7 : headY + 13;
      face += `<path d="M ${headX - 6} ${headY + 10} Q ${headX} ${mCurve} ${headX + 6} ${headY + 10}" stroke="${o.stroke}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    }

    // Held props anchored directly at hand
    let propMarkup = "";
    if (o.prop === "clipboard") {
      propMarkup = `<g transform="translate(${rHandX.toFixed(1)}, ${rHandY.toFixed(1)}) rotate(-12)">
        <rect x="-15" y="-22" width="30" height="38" rx="4" fill="#FD9E07" stroke="${o.stroke}" stroke-width="2.8"/>
        <rect x="-7" y="-26" width="14" height="7" rx="2" fill="#063459"/>
        <line x1="-9" y1="-8" x2="9" y2="-8" stroke="#063459" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="-9" y1="0" x2="5" y2="0" stroke="#063459" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="0" cy="9" r="3" fill="#C92A15"/>
      </g>`;
    } else if (o.prop === "flag") {
      propMarkup = `<g transform="translate(${rHandX.toFixed(1)}, ${rHandY.toFixed(1)})">
        <line x1="0" y1="0" x2="0" y2="-66" stroke="${o.stroke}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M 0 -64 L 54 -50 L 0 -34 Z" fill="#FD9E07" stroke="${o.stroke}" stroke-width="2.8" stroke-linejoin="round"/>
      </g>`;
    }

    groupEl.innerHTML = `
      <g transform="scale(${o.scale * o.facing}, ${o.scale})">
        <ellipse cx="0" cy="0" rx="28" ry="6" fill="rgba(6, 52, 89, 0.11)"/>
        <path d="${lLegD} ${rLegD} ${spineD} ${lArmD} ${rArmD}" stroke="${o.stroke}" stroke-width="${o.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        ${drawFoot(lFootX, 0, -1, o.stroke)}
        ${drawFoot(rFootX, 0, 1, o.stroke)}
        ${drawHand(lHandX, lHandY, o.fillHead, o.stroke)}
        <path d="${headD}" fill="${o.fillHead}" stroke="${o.stroke}" stroke-width="${o.strokeWidth}" stroke-linejoin="round"/>
        ${roleDecor}
        ${face}
        ${propMarkup}
        ${drawHand(rHandX, rHandY, o.fillHead, o.stroke)}
      </g>
    `;
  }

  function updateMiniFigure(groupEl, t, opts) {
    if (!groupEl) return;
    const o = Object.assign(
      {
        seedBase: 300,
        stroke: "#063459",
        fillHead: "#FAFAF8",
        scale: 1,
        dashed: false,
        opacity: 1,
        crossed: false,
      },
      opts || {},
    );
    const frameStep = Math.floor(t * 12);
    const rand = mulberry32(o.seedBase + frameStep * 3571);
    const amp = 0.55;
    const headD = makeBoilOval(0, -68, 12.5, 13.5, rand, amp);
    const bodyD =
      makeBoilLine(0, -55, 0, -24, rand, amp) +
      " " +
      makeBoilLine(0, -47, -14, -33, rand, amp) +
      " " +
      makeBoilLine(0, -47, 14, -33, rand, amp) +
      " " +
      makeBoilLine(0, -24, -10, 0, rand, amp) +
      " " +
      makeBoilLine(0, -24, 10, 0, rand, amp);
    const dashAttr = o.dashed ? 'stroke-dasharray="5 5"' : "";
    const crossMarkup = o.crossed
      ? `<path d="M -18 -82 L 18 -4 M 18 -82 L -18 -4" stroke="#C92A15" stroke-width="4.5" stroke-linecap="round"/>`
      : "";
    groupEl.innerHTML = `
      <g transform="scale(${o.scale})" opacity="${o.opacity}">
        <path d="${bodyD}" stroke="${o.stroke}" stroke-width="4" stroke-linecap="round" fill="none" ${dashAttr}/>
        <path d="${headD}" fill="${o.fillHead}" stroke="${o.stroke}" stroke-width="4" ${dashAttr}/>
        ${crossMarkup}
      </g>
    `;
  }

  function drawRoomBackdrop(svgEl, seedBase) {
    if (!svgEl) return "";
    // Adds rich architectural room wall light shafts, upper ceiling picture rail, and perspective floor tiles (1580..1920)
    return `
      <g data-layout-ignore="true">
        <!-- Warm angled studio skylight beams (flat crisp vector polygons, zero gradient banding) -->
        <polygon points="0,0 320,0 780,1580 390,1580" fill="#FFF4E0" opacity="0.48"/>
        <polygon points="410,0 560,0 1020,1580 860,1580" fill="#FFF4E0" opacity="0.28"/>
        <!-- Upper studio ceiling trim & subtle corner pin marks -->
        <line x1="0" y1="68" x2="1080" y2="68" stroke="rgba(6,52,89,0.12)" stroke-width="3"/>
        <line x1="0" y1="1526" x2="1080" y2="1526" stroke="rgba(6,52,89,0.14)" stroke-width="3"/>
        <!-- Wall baseboard molding -->
        <rect x="0" y="1526" width="1080" height="54" fill="#E8EEF5"/>
        <!-- Perspective tiled floor plane (y=1580..1920) -->
        <rect x="0" y="1580" width="1080" height="340" fill="#E2E9F2"/>
        <line x1="0" y1="1580" x2="1080" y2="1580" stroke="#063459" stroke-width="5.5"/>
        <line x1="540" y1="1580" x2="540" y2="1920" stroke="rgba(6,52,89,0.13)" stroke-width="2.5"/>
        <line x1="360" y1="1580" x2="120" y2="1920" stroke="rgba(6,52,89,0.13)" stroke-width="2.5"/>
        <line x1="720" y1="1580" x2="960" y2="1920" stroke="rgba(6,52,89,0.13)" stroke-width="2.5"/>
        <line x1="180" y1="1580" x2="0" y2="1784" stroke="rgba(6,52,89,0.11)" stroke-width="2.5"/>
        <line x1="900" y1="1580" x2="1080" y2="1784" stroke="rgba(6,52,89,0.11)" stroke-width="2.5"/>
        <line x1="0" y1="1685" x2="1080" y2="1685" stroke="rgba(6,52,89,0.11)" stroke-width="2.5"/>
        <line x1="0" y1="1810" x2="1080" y2="1810" stroke="rgba(6,52,89,0.11)" stroke-width="2.5"/>
      </g>
    `;
  }

  function drawStandLegs(x1, x2, topY, floorY) {
    const fy = floorY == null ? 1580 : floorY;
    return `
      <g data-layout-ignore="true">
        <line x1="${x1}" y1="${topY}" x2="${x1 - 24}" y2="${fy}" stroke="#063459" stroke-width="8" stroke-linecap="round"/>
        <line x1="${x2}" y1="${topY}" x2="${x2 + 24}" y2="${fy}" stroke="#063459" stroke-width="8" stroke-linecap="round"/>
        <line x1="${x1 - 12}" y1="${fy - 165}" x2="${x2 + 12}" y2="${fy - 165}" stroke="#063459" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="${x1 - 24}" cy="${fy}" rx="20" ry="6" fill="rgba(6,52,89,0.18)"/>
        <ellipse cx="${x2 + 24}" cy="${fy}" rx="20" ry="6" fill="rgba(6,52,89,0.18)"/>
      </g>
    `;
  }

  return {
    mulberry32,
    clamp01,
    lerp,
    easeOutCubic,
    easeInOut,
    makeBoilLine,
    makeBoilOval,
    makeBoilRect,
    drawRoomBackdrop,
    drawStandLegs,
    updateStickman,
    updateMiniFigure,
  };
})();
