/**
 * Pitu Labs B1 · Minimal Line Art Stickman & Prop Engine
 * Deterministic 12fps line-boil math keyed to timeline time `t` so
 * HyperFrames frame-by-frame seeks remain 100% reproducible.
 */
(function (global) {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';

  const PALETTE = {
    paper: '#F8FAFC',
    ink: '#17252E',
    navy: '#0F172A',
    amber: '#FD9E07',
    amberSoft: '#FFF4E0',
    red: '#EB2E33',
    green: '#047857',
    blue: '#2C99D6',
    crowd: '#64748B',
    crowdLight: '#94A3B8',
    white: '#FFFFFF',
  };

  function hash2D(seed, idx) {
    const s = Math.sin(seed * 127.1 + idx * 311.7) * 43758.5453123;
    return (s - Math.floor(s)) * 2 - 1; // [-1, 1]
  }

  function boilFrame(t) {
    return Math.floor(Math.max(0, t || 0) * 12);
  }

  function el(tag, attrs, parent) {
    const node = document.createElementNS(NS, tag);
    if (attrs) {
      for (const k of Object.keys(attrs)) {
        if (attrs[k] !== undefined && attrs[k] !== null) {
          node.setAttribute(k, String(attrs[k]));
        }
      }
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function wobbleLinePath(x1, y1, x2, y2, seed, amp) {
    const a = amp === undefined ? 1.8 : amp;
    const mx = (x1 + x2) * 0.5 + hash2D(seed, 1) * a;
    const my = (y1 + y2) * 0.5 + hash2D(seed, 2) * a;
    const sx1 = x1 + hash2D(seed, 3) * (a * 0.45);
    const sy1 = y1 + hash2D(seed, 4) * (a * 0.45);
    const ex2 = x2 + hash2D(seed, 5) * (a * 0.45);
    const ey2 = y2 + hash2D(seed, 6) * (a * 0.45);
    return `M ${sx1.toFixed(1)} ${sy1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${ex2.toFixed(1)} ${ey2.toFixed(1)}`;
  }

  function wobbleCirclePath(cx, cy, r, seed, amp) {
    const a = amp === undefined ? 1.6 : amp;
    const pts = [];
    const n = 12;
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2;
      const rr = r + hash2D(seed + i, i * 3 + 7) * a;
      pts.push([cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr]);
    }
    let d = `M ${((pts[n - 1][0] + pts[0][0]) / 2).toFixed(1)} ${((pts[n - 1][1] + pts[0][1]) / 2).toFixed(1)} `;
    for (let i = 0; i < n; i++) {
      const next = pts[(i + 1) % n];
      const mx = (pts[i][0] + next[0]) / 2;
      const my = (pts[i][1] + next[1]) / 2;
      d += `Q ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)} `;
    }
    return d + 'Z';
  }

  function wobbleRectPath(x, y, w, h, r, seed, amp) {
    const a = amp === undefined ? 2.0 : amp;
    const rad = Math.min(r || 12, w * 0.3, h * 0.3);
    const dx = (i) => hash2D(seed, i) * a;
    const x0 = x + dx(1);
    const y0 = y + dx(2);
    const x1 = x + w + dx(3);
    const y1 = y + h + dx(4);
    const mxT = (x0 + x1) / 2;
    const mxB = (x0 + x1) / 2;
    const myL = (y0 + y1) / 2;
    const myR = (y0 + y1) / 2;
    return [
      `M ${(x0 + rad).toFixed(1)} ${y0.toFixed(1)}`,
      `Q ${mxT.toFixed(1)} ${(y0 + dx(5)).toFixed(1)} ${(x1 - rad).toFixed(1)} ${y0.toFixed(1)}`,
      `Q ${x1.toFixed(1)} ${y0.toFixed(1)} ${x1.toFixed(1)} ${(y0 + rad).toFixed(1)}`,
      `Q ${(x1 + dx(6)).toFixed(1)} ${myR.toFixed(1)} ${x1.toFixed(1)} ${(y1 - rad).toFixed(1)}`,
      `Q ${x1.toFixed(1)} ${y1.toFixed(1)} ${(x1 - rad).toFixed(1)} ${y1.toFixed(1)}`,
      `Q ${mxB.toFixed(1)} ${(y1 + dx(7)).toFixed(1)} ${(x0 + rad).toFixed(1)} ${y1.toFixed(1)}`,
      `Q ${x0.toFixed(1)} ${y1.toFixed(1)} ${x0.toFixed(1)} ${(y1 - rad).toFixed(1)}`,
      `Q ${(x0 + dx(8)).toFixed(1)} ${myL.toFixed(1)} ${x0.toFixed(1)} ${(y0 + rad).toFixed(1)}`,
      `Q ${x0.toFixed(1)} ${y0.toFixed(1)} ${(x0 + rad).toFixed(1)} ${y0.toFixed(1)}`,
      'Z',
    ].join(' ');
  }

  function drawFloorLine(svg, y, x1, x2, frame) {
    const yy = y === undefined ? 1520 : y;
    const sx = x1 === undefined ? 104 : x1;
    const ex = x2 === undefined ? 976 : x2;
    const f = frame || 0;
    const g = el('g', { opacity: '0.88' }, svg);
    el(
      'path',
      {
        d: wobbleLinePath(sx, yy, ex, yy, 11 + (f % 3), 2.2),
        fill: 'none',
        stroke: PALETTE.ink,
        'stroke-width': 4,
        'stroke-linecap': 'round',
      },
      g,
    );
    // Subtle hand-sketched ground ticks
    for (let i = 0; i < 6; i++) {
      const tx = sx + 60 + i * ((ex - sx - 120) / 5);
      el(
        'path',
        {
          d: wobbleLinePath(tx, yy + 6, tx - 14, yy + 18, 41 + i + (f % 2), 1.0),
          fill: 'none',
          stroke: PALETTE.crowdLight,
          'stroke-width': 2.6,
          'stroke-linecap': 'round',
        },
        g,
      );
    }
    return g;
  }

  function deg2rad(d) {
    return (d * Math.PI) / 180;
  }

  /**
   * Draw B2 Stickman Character centered at floor (x, y).
   * Strictly follows B2 Character Style Lock:
   * - White circle head (#FFFFFF), bold dark ink outline, minimal dot eyes & simple line mouth.
   * - Single-line stick torso & limbs (zero filled shirts/blocky clothing).
   * - KAR1: round dark glasses + warm amber #2C99D6 diagonal sling pouch.
   * - KAR2: slightly taller stick figure + crisp #0F172A navy cap.
   * - KAR3: muted slate-gray #64748B crowd figure.
   */
  function drawCharacter(svg, opts) {
    const o = Object.assign(
      {
        id: 'KAR1',
        x: 540,
        y: 1520,
        scale: 2.0,
        facing: 1, // 1 right, -1 left
        mood: 'normal', // normal, shocked, confused, happy, worried, relaxed, panicked
        lean: 0,
        headTilt: 0,
        armL: [-148, 28], // angle deg down=0, + = right/forward, [upper, forearmBend]
        armR: [148, -28],
        walkPhase: 0, // 0 standing neutral, >0 animates stride
        legSpread: 20,
        prop: null, // 'magnifying', 'diploma', 'coffee', 'phone', 'paper', null
        frame: 0,
        opacity: 1,
      },
      opts || {},
    );

    const isCrowd = o.id === 'KAR3';
    const isKar2 = o.id === 'KAR2';
    const strokeCol = isCrowd ? PALETTE.crowd : PALETTE.ink;
    const strokeW = isCrowd ? 3.8 : 5.9;
    const seed = (o.id === 'KAR1' ? 100 : o.id === 'KAR2' ? 200 : 300) + (o.frame % 4) * 17;

    // Ground ellipse shadow
    el(
      'ellipse',
      {
        cx: o.x,
        cy: o.y + 3,
        rx: 34 * o.scale,
        ry: 7 * o.scale,
        fill: 'rgba(15, 23, 42, 0.06)',
        opacity: o.opacity,
      },
      svg,
    );

    const root = el(
      'g',
      {
        transform: `translate(${o.x}, ${o.y}) scale(${o.scale * o.facing}, ${o.scale})`,
        opacity: o.opacity,
      },
      svg,
    );

    // Proportions in local units (0 = floor, negative = up)
    const hipY = -58;
    const shoulderY = isKar2 ? -114 : -106;
    const neckY = shoulderY - 6;
    const headR = isKar2 ? 25 : 26;
    const headY = neckY - headR + 1;

    // Legs (from hipY down to y=0)
    const stride = o.walkPhase ? Math.sin(o.walkPhase * Math.PI * 2) * 26 : 0;
    const spread = o.legSpread;
    const lFootX = -spread * 0.65 - stride;
    const rFootX = spread * 0.65 + stride;
    const lKneeX = lFootX * 0.52 - 3;
    const rKneeX = rFootX * 0.52 + 3;
    const lFootY = o.walkPhase ? -Math.max(0, Math.cos(o.walkPhase * Math.PI * 2) * 6) : 0;
    const rFootY = o.walkPhase ? -Math.max(0, -Math.cos(o.walkPhase * Math.PI * 2) * 6) : 0;

    function drawStickLeg(kx, ky, fx, fy, sIdx) {
      el(
        'path',
        {
          d: wobbleLinePath(0, hipY, kx, ky, seed + sIdx, 1.1),
          fill: 'none',
          stroke: strokeCol,
          'stroke-width': strokeW,
          'stroke-linecap': 'round',
        },
        root,
      );
      el(
        'path',
        {
          d: wobbleLinePath(kx, ky, fx, fy, seed + sIdx + 1, 1.1),
          fill: 'none',
          stroke: strokeCol,
          'stroke-width': strokeW,
          'stroke-linecap': 'round',
        },
        root,
      );
      // Simple stickman foot tick (never bulky sneaker silhouette in B2)
      el(
        'path',
        {
          d: wobbleLinePath(fx - 2, fy, fx + 12, fy, seed + sIdx + 2, 0.8),
          fill: 'none',
          stroke: strokeCol,
          'stroke-width': strokeW,
          'stroke-linecap': 'round',
        },
        root,
      );
    }

    drawStickLeg(lKneeX, -29, lFootX, lFootY, 10);
    drawStickLeg(rKneeX, -29, rFootX, rFootY, 20);

    // Upper body pivot from hipY
    const upper = el(
      'g',
      { transform: `translate(0, ${hipY}) rotate(${o.lean})` },
      root,
    );
    const localShoulderY = shoulderY - hipY;
    const localHeadY = headY - hipY;

    // Single-line stick torso
    el(
      'path',
      {
        d: wobbleLinePath(0, 0, 0, localShoulderY, seed + 30, 1.2),
        fill: 'none',
        stroke: strokeCol,
        'stroke-width': strokeW + 0.4,
        'stroke-linecap': 'round',
      },
      upper,
    );

    // KAR1 signature prop: diagonal #2C99D6 sling pouch across torso
    if (o.id === 'KAR1') {
      el(
        'path',
        {
          d: wobbleLinePath(-10, localShoulderY + 4, 11, -7, seed + 34, 0.8),
          fill: 'none',
          stroke: PALETTE.amber,
          'stroke-width': 3.2,
          'stroke-linecap': 'round',
        },
        upper,
      );
      el(
        'path',
        {
          d: wobbleRectPath(3, -15, 16, 13, 4, seed + 36, 0.8),
          fill: PALETTE.amber,
          stroke: PALETTE.ink,
          'stroke-width': 2.6,
        },
        upper,
      );
    }

    // Arms helper (0 deg points down, +90 right, -90 left, 180 up)
    function drawStickArm(angles, sIdx, holdPropType) {
      const a1 = deg2rad(angles[0]);
      const len1 = isKar2 ? 26 : 24;
      const len2 = isKar2 ? 24 : 22;
      const ex = Math.sin(a1) * len1;
      const ey = localShoulderY + Math.cos(a1) * len1;
      const a2 = deg2rad(angles[0] + angles[1]);
      const hx = ex + Math.sin(a2) * len2;
      const hy = ey + Math.cos(a2) * len2;

      el(
        'path',
        {
          d: wobbleLinePath(0, localShoulderY, ex, ey, seed + sIdx, 1.0),
          fill: 'none',
          stroke: strokeCol,
          'stroke-width': strokeW - 0.6,
          'stroke-linecap': 'round',
        },
        upper,
      );
      el(
        'path',
        {
          d: wobbleLinePath(ex, ey, hx, hy, seed + sIdx + 1, 1.0),
          fill: 'none',
          stroke: strokeCol,
          'stroke-width': strokeW - 0.8,
          'stroke-linecap': 'round',
        },
        upper,
      );
      // Rounded dot hand
      el(
        'circle',
        {
          cx: hx.toFixed(1),
          cy: hy.toFixed(1),
          r: isCrowd ? 3.5 : 4.2,
          fill: strokeCol,
        },
        upper,
      );

      // Optional hand-held prop
      if (holdPropType === 'magnifying') {
        const mx = hx + 13;
        const my = hy - 14;
        el(
          'line',
          {
            x1: hx,
            y1: hy,
            x2: mx - 6,
            y2: my + 6,
            stroke: PALETTE.ink,
            'stroke-width': 4,
            'stroke-linecap': 'round',
          },
          upper,
        );
        el(
          'circle',
          {
            cx: mx,
            cy: my,
            r: 12,
            fill: 'rgba(224, 242, 254, 0.55)',
            stroke: PALETTE.navy,
            'stroke-width': 3.5,
          },
          upper,
        );
      } else if (holdPropType === 'coffee') {
        el(
          'path',
          {
            d: wobbleRectPath(hx - 6, hy - 14, 13, 16, 2, seed + 88, 0.5),
            fill: PALETTE.amberSoft,
            stroke: PALETTE.ink,
            'stroke-width': 2.5,
          },
          upper,
        );
        el(
          'line',
          {
            x1: hx - 7,
            y1: hy - 14,
            x2: hx + 8,
            y2: hy - 14,
            stroke: PALETTE.navy,
            'stroke-width': 3.5,
            'stroke-linecap': 'round',
          },
          upper,
        );
      } else if (holdPropType === 'phone') {
        el(
          'rect',
          {
            x: hx - 5,
            y: hy - 14,
            width: 11,
            height: 17,
            rx: 2,
            fill: PALETTE.navy,
            stroke: PALETTE.ink,
            'stroke-width': 2,
          },
          upper,
        );
      } else if (holdPropType === 'diploma') {
        el(
          'rect',
          {
            x: hx - 4,
            y: hy - 18,
            width: 24,
            height: 10,
            rx: 4,
            transform: `rotate(-25 ${hx} ${hy})`,
            fill: '#EAF6FD',
            stroke: PALETTE.ink,
            'stroke-width': 2.4,
          },
          upper,
        );
        el(
          'rect',
          {
            x: hx + 6,
            y: hy - 18,
            width: 4,
            height: 10,
            transform: `rotate(-25 ${hx} ${hy})`,
            fill: PALETTE.red,
          },
          upper,
        );
      } else if (holdPropType === 'paper') {
        el(
          'path',
          {
            d: wobbleRectPath(hx - 4, hy - 19, 18, 22, 3, seed + 92, 0.7),
            fill: '#FFFFFF',
            stroke: PALETTE.ink,
            'stroke-width': 2.4,
          },
          upper,
        );
      }
      return { hx, hy };
    }

    // armL convention: negative angles point left (-50 = down-left, -120 = up-left)
    drawStickArm(o.armL, 40, null);
    drawStickArm(o.armR, 50, o.prop);

    // Head group
    const head = el(
      'g',
      { transform: `translate(0, ${localHeadY}) rotate(${o.headTilt})` },
      upper,
    );

    el('circle', { r: headR, fill: strokeCol }, head);

    return root;
  }

  function drawCoinStack(svg, x, y, count, color, frame, labelText) {
    const f = frame || 0;
    const g = el('g', {}, svg);
    const col = color || PALETTE.amber;
    for (let i = 0; i < count; i++) {
      const cy = y - i * 16;
      const dx = hash2D(300 + i + (f % 3), i) * 1.4;
      el(
        'ellipse',
        {
          cx: x + dx,
          cy: cy,
          rx: 42,
          ry: 13,
          fill: col,
          stroke: PALETTE.ink,
          'stroke-width': 3.4,
        },
        g,
      );
    }
    // Top coin highlight ring
    const topY = y - (count - 1) * 16;
    el(
      'ellipse',
      {
        cx: x,
        cy: topY,
        rx: 28,
        ry: 7,
        fill: 'none',
        stroke: PALETTE.ink,
        'stroke-width': 1.8,
        opacity: '0.45',
      },
      g,
    );
    if (labelText) {
      const t = el(
        'text',
        {
          x: x,
          y: topY - 26,
          'text-anchor': 'middle',
          'font-family': 'Fredoka, Plus Jakarta Sans, sans-serif',
          'font-size': 32,
          'font-weight': 700,
          fill: PALETTE.navy,
          'data-layout-ignore': 'true',
        },
        g,
      );
      t.textContent = labelText;
    }
    return g;
  }

  function drawCurvedArrow(svg, x1, y1, cx, cy, x2, y2, color, frame) {
    const f = frame || 0;
    const col = color || PALETTE.red;
    const dx = hash2D(500 + (f % 3), 1) * 1.5;
    const dy = hash2D(500 + (f % 3), 2) * 1.5;
    const g = el('g', {}, svg);
    el(
      'path',
      {
        d: `M ${(x1 + dx).toFixed(1)} ${(y1 + dy).toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
        fill: 'none',
        stroke: col,
        'stroke-width': 6,
        'stroke-linecap': 'round',
      },
      g,
    );
    const ang = Math.atan2(y2 - cy, x2 - cx);
    const hLen = 18;
    const p1x = x2 - hLen * Math.cos(ang - 0.5);
    const p1y = y2 - hLen * Math.sin(ang - 0.5);
    const p2x = x2 - hLen * Math.cos(ang + 0.5);
    const p2y = y2 - hLen * Math.sin(ang + 0.5);
    el(
      'path',
      {
        d: `M ${p1x.toFixed(1)} ${p1y.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} L ${p2x.toFixed(1)} ${p2y.toFixed(1)}`,
        fill: 'none',
        stroke: col,
        'stroke-width': 6,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      },
      g,
    );
    return g;
  }

  function drawPadlock(svg, x, y, scale, frame) {
    const sc = scale || 1;
    const f = frame || 0;
    const g = el('g', { transform: `translate(${x}, ${y}) scale(${sc})` }, svg);
    el(
      'path',
      {
        d: 'M -22 -4 L -22 -24 C -22 -42 22 -42 22 -24 L 22 -4',
        fill: 'none',
        stroke: PALETTE.navy,
        'stroke-width': 10,
        'stroke-linecap': 'round',
      },
      g,
    );
    el(
      'path',
      {
        d: wobbleRectPath(-32, -6, 64, 52, 10, 77 + (f % 3), 1.4),
        fill: PALETTE.amber,
        stroke: PALETTE.ink,
        'stroke-width': 4.2,
      },
      g,
    );
    el('circle', { cx: 0, cy: 15, r: 7, fill: PALETTE.ink }, g);
    el('path', { d: 'M -3 19 L 3 19 L 5 33 L -5 33 Z', fill: PALETTE.ink }, g);
    return g;
  }

  /**
   * Synchronize a dynamic SVG stage with GSAP timeline `tl` at ~12fps cadence.
   */
  function bindStage(tl, renderAt) {
    tl.eventCallback('onUpdate', () => renderAt(tl.time(), 0));
    renderAt(0, 0);
  }

  function blendPose(time, cue, before, after) {
    const progress = Math.max(0, Math.min(1, (time - cue + .32) / .68));
    const eased = progress * progress * (3 - 2 * progress);
    return before.map((angle, index) => angle + (after[index] - angle) * eased);
  }

  global.B1 = {
    PALETTE,
    el,
    boilFrame,
    wobbleLinePath,
    wobbleCirclePath,
    wobbleRectPath,
    drawFloorLine,
    drawCharacter,
    drawCoinStack,
    drawCurvedArrow,
    drawPadlock,
    bindStage,
    blendPose,
  };
})(window);
