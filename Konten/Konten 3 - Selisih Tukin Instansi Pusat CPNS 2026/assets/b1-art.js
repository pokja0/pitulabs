/**
 * Pitu Labs B1 · Notebook — doodle paths & draw-on helpers.
 * Semua path deterministik (tanpa Math.random) agar seek render identik.
 */
(function (global) {
  'use strict';

  function hash(seed, i) {
    const s = Math.sin(seed * 91.7 + i * 47.3) * 43758.5453;
    return s - Math.floor(s);
  }

  function jitter(seed, i, amp) {
    return (hash(seed, i) * 2 - 1) * amp;
  }

  // Panah dengan sedikit lengkung; ujung panah terpisah.
  function arrow(x1, y1, x2, y2, bend, seed) {
    const s = seed || 1;
    const b = bend === undefined ? 0 : bend;
    const mx = (x1 + x2) / 2 + (y2 - y1) * 0.12 * b + jitter(s, 1, 10);
    const my = (y1 + y2) / 2 + (x1 - x2) * 0.12 * b + jitter(s, 2, 10);
    const ex = x2 + jitter(s, 3, 4);
    const ey = y2 + jitter(s, 4, 4);
    const ang = Math.atan2(ey - my, ex - mx);
    const h = 22;
    const a1 = ang + Math.PI * 0.82;
    const a2 = ang - Math.PI * 0.82;
    return {
      body: `M ${x1} ${y1} Q ${mx} ${my} ${ex} ${ey}`,
      head: `M ${ex + Math.cos(a1) * h} ${ey + Math.sin(a1) * h} L ${ex} ${ey} L ${ex + Math.cos(a2) * h} ${ey + Math.sin(a2) * h}`,
    };
  }

  // Lingkaran coretan dua putaran.
  function loop(cx, cy, rx, ry, seed) {
    const s = seed || 1;
    const r2 = ry === undefined ? rx : ry;
    const p = [];
    const start = -0.4 + hash(s, 5) * 0.5;
    for (let k = 0; k < 2; k++) {
      const steps = 26;
      for (let i = 0; i <= steps; i++) {
        const a = start + (i / steps) * Math.PI * 2;
        const rr = 1 + (k === 1 ? 0.06 : 0) + (i / steps) * 0.03;
        const x = cx + Math.cos(a) * (rx + jitter(s, i + k * 40, 3)) * rr;
        const y = cy + Math.sin(a) * (r2 + jitter(s, i + k * 40 + 1, 3)) * rr;
        p.push(`${i === 0 && k === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
      }
    }
    return p.join(' ');
  }

  // Garis coret (dua tarikan) untuk membatalkan kartu.
  function cross(x, y, w, h, seed) {
    const s = seed || 1;
    return {
      a: `M ${x} ${y} L ${x + w + jitter(s, 1, 6)} ${y + h + jitter(s, 2, 6)}`,
      b: `M ${x + w} ${y - 4} L ${x + jitter(s, 3, 5)} ${y + h + 4}`,
    };
  }

  function drawIn(tl, targets, at, dur, ease) {
    const nodes = Array.isArray(targets) ? targets.slice() : (typeof targets === 'string' ? Array.from(document.querySelectorAll(targets)) : [targets]);
    nodes.forEach(function (node) {
      const len = typeof node.getTotalLength === 'function' ? node.getTotalLength() : 300;
      node.style.strokeDasharray = len + ' ' + len;
      node.style.strokeDashoffset = len;
    });
    if (!nodes.length) return;
    tl.to(nodes, {
      strokeDashoffset: 0,
      duration: dur === undefined ? 0.55 : dur,
      ease: ease || 'power2.inOut',
      stagger: 0.04,
    }, at);
  }

  function pop(tl, target, at, dur, ease) {
    tl.fromTo(target, { scale: 0.94, opacity: 0, rotate: 0 }, {
      scale: 1, opacity: 1, rotate: 0,
      duration: dur === undefined ? 0.34 : dur,
      ease: ease || 'sine.out',
    }, at);
  }

  global.NB = { arrow: arrow, loop: loop, cross: cross, drawIn: drawIn, pop: pop };
})(window);
