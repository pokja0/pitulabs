/**
 * Pitu Labs — Clean Minimalist Explainer SVG Helpers (design.md)
 * Smooth rounded geometric flat silhouettes (zero sketch outlines, zero line boil).
 * Deterministic across seeks: pure function of time t and parameters.
 */
(function (global) {
  const NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs, parent) {
    const node = document.createElementNS(NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        node.setAttribute(k, String(v));
      }
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function deg2rad(d) {
    return (d * Math.PI) / 180;
  }

  /**
   * Draws a clean 2px horizontal floor line at y = 1190 inside safe-x (128..772).
   */
  function drawFloorLine(svg, y = 1190, x1 = 128, x2 = 772) {
    return el(
      "line",
      {
        x1,
        y1: y,
        x2,
        y2: y,
        stroke: "#DCE3EA",
        "stroke-width": 2.5,
        "stroke-linecap": "round",
        "data-layout-ignore": "true",
      },
      svg,
    );
  }

  /**
   * Renders Pitu Labs' signature sleek dark-silhouette explainer character standing at (0, 0).
   * Keeps the iconic mouthless minimalist silhouette (#063459 hero / #94A3B8 crowd) with distinct
   * Pitu Labs identity: diagonal #FD9E07 crossbody selempang + pouch, tailored jacket hem with
   * subtle collar notch, squircle head with expressive white pill eyes (zero mouth), and sleek
   * white-soled minimalist sneakers.
   */
  function updateCharacter(container, opts) {
    const o = Object.assign(
      {
        role: "hero",
        scale: 1,
        facing: 1,
        mood: "normal",
        walkPhase: null,
        leanDeg: 0,
        headTiltDeg: 0,
        lookX: 2,
        lookY: 0,
        leftArm: [-12, 10],
        rightArm: [14, 18],
        slump: 0,
        scarfWave: 0,
        opacity: 1,
      },
      opts || {},
    );

    const isHero = o.role === "hero";
    const isCrowd = o.role === "crowd";
    const fill = isCrowd ? "#94A3B8" : "#063459";
    const limbSubtle = isCrowd ? "#8596AB" : "#063459";
    const soleColor = isCrowd ? "#DCE3EA" : "#FFFFFF";
    const slumpY = o.slump * 18;

    container.innerHTML = "";
    const wrap = el(
      "g",
      {
        transform: `scale(${o.facing * o.scale}, ${o.scale})`,
        opacity: o.opacity,
        "data-layout-ignore": "true",
      },
      container,
    );

    // Minimalist ground contact oval
    el(
      "ellipse",
      {
        cx: 0,
        cy: 0,
        rx: 34,
        ry: 5,
        fill: "#DCE3EA",
        opacity: 0.75,
      },
      wrap,
    );

    // Legs & minimalist white-soled sneakers grounded at y=0
    const hipY = -95 + slumpY;
    const thighLen = 45;
    const shinLen = 44;

    let lHipDeg = -4;
    let lKneeDeg = 4;
    let rHipDeg = 4;
    let rKneeDeg = -4;

    if (o.walkPhase !== null) {
      const s = Math.sin(o.walkPhase);
      lHipDeg = s * 28;
      lKneeDeg = s < 0 ? -s * 24 : 4;
      rHipDeg = -s * 28;
      rKneeDeg = -s < 0 ? s * 24 : 4;
    } else if (o.slump > 0.2) {
      lHipDeg = -10;
      lKneeDeg = 14;
      rHipDeg = 10;
      rKneeDeg = 8;
    }

    function drawLeg(hipX, hipDeg, kneeDeg) {
      const a1 = deg2rad(hipDeg);
      const kx = hipX + Math.sin(a1) * thighLen;
      const ky = hipY + Math.cos(a1) * thighLen;
      const a2 = deg2rad(hipDeg - kneeDeg);
      const fx = kx + Math.sin(a2) * shinLen;
      const fy = Math.min(-6, ky + Math.cos(a2) * shinLen);

      el(
        "line",
        {
          x1: hipX,
          y1: hipY,
          x2: kx,
          y2: ky,
          stroke: limbSubtle,
          "stroke-width": 15,
          "stroke-linecap": "round",
        },
        wrap,
      );
      el(
        "line",
        {
          x1: kx,
          y1: ky,
          x2: fx,
          y2: fy,
          stroke: limbSubtle,
          "stroke-width": 14,
          "stroke-linecap": "round",
        },
        wrap,
      );
      // Sleek minimalist sneaker silhouette + clean thin sole highlight
      el(
        "path",
        {
          d: `M ${fx - 7.5} ${fy + 3} L ${fx - 6.5} ${fy - 5} C ${fx - 2} ${fy - 8}, ${fx + 7} ${fy - 6.5}, ${fx + 14} ${fy - 2.5} C ${fx + 18.5} ${fy - 0.5}, ${fx + 19} ${fy + 3}, ${fx + 16.5} ${fy + 3} Z`,
          fill: limbSubtle,
        },
        wrap,
      );
      el(
        "rect",
        {
          x: fx - 7.5,
          y: fy + 2,
          width: 25.5,
          height: 3.5,
          rx: 1.75,
          fill: soleColor,
        },
        wrap,
      );
      if (isHero) {
        el("circle", { cx: fx - 4, cy: fy - 2, r: 2.0, fill: "#FD9E07" }, wrap);
      }
    }

    // Back leg then front leg
    drawLeg(-10, lHipDeg, lKneeDeg);
    drawLeg(10, rHipDeg, rKneeDeg);

    // Upper body group leaning from hip
    const upper = el(
      "g",
      {
        transform: `translate(0, ${hipY}) rotate(${o.leanDeg})`,
      },
      wrap,
    );

    const shoulderY = -74;
    const armLen1 = 35;
    const armLen2 = 33;

    function drawArm(sx, sy, angles) {
      const a1 = deg2rad(angles[0]);
      const ex = sx + Math.sin(a1) * armLen1;
      const ey = sy + Math.cos(a1) * armLen1;
      const a2 = deg2rad(angles[0] + angles[1]);
      const hx = ex + Math.sin(a2) * armLen2;
      const hy = ey + Math.cos(a2) * armLen2;

      el(
        "line",
        {
          x1: sx,
          y1: sy,
          x2: ex,
          y2: ey,
          stroke: fill,
          "stroke-width": 13,
          "stroke-linecap": "round",
        },
        upper,
      );
      el(
        "line",
        {
          x1: ex,
          y1: ey,
          x2: hx,
          y2: hy,
          stroke: fill,
          "stroke-width": 12.5,
          "stroke-linecap": "round",
        },
        upper,
      );
      el("circle", { cx: hx, cy: hy, r: 7.2, fill }, upper);
      return { hx, hy };
    }

    // Back arm
    drawArm(-14, shoulderY + 6, o.leftArm);

    // Compact amber hip sling-pouch behind hero (part of the selempang)
    if (isHero) {
      const sway = o.scarfWave * 0.7;
      el(
        "rect",
        {
          x: -31,
          y: -15 + sway,
          width: 17,
          height: 22,
          rx: 5,
          transform: `rotate(${8 + sway}, -22, -4)`,
          fill: "#E58B00",
        },
        upper,
      );
    }

    // Sleek tailored silhouette torso (tapered rounded shoulders + clean straight jacket hem)
    el(
      "path",
      {
        d: "M -24 -64 C -24 -79, -15 -86, 0 -86 C 15 -86, 24 -79, 24 -64 L 22 -2 C 22 4, 18 7, 13 7 L -13 7 C -18 7, -22 4, -22 -2 Z",
        fill,
      },
      upper,
    );

    // Subtle crisp collar notch at chest top for hero
    if (!isCrowd) {
      el(
        "path",
        {
          d: "M -7.5 -86 L 0 -76 L 7.5 -86 Z",
          fill: "#FAFAF8",
        },
        upper,
      );
    }

    // Signature #FD9E07 Diagonal Crossbody Selempang + Buckle (centered right on strap)
    if (isHero) {
      el(
        "path",
        {
          d: "M -18 -81 L -9 -84 L 23 -12 L 22 -1 Z",
          fill: "#FD9E07",
        },
        upper,
      );
      el("rect", { x: -4.5, y: -51.5, width: 13, height: 7, rx: 3.5, transform: "rotate(-25, 2, -48)", fill: "#FFFFFF" }, upper);
    }

    // Smooth squircle dark silhouette head — NO mouth, NO eyebrows, expressive white eyes only
    const head = el(
      "g",
      {
        transform: `translate(0, -118) rotate(${o.headTiltDeg})`,
      },
      upper,
    );
    el(
      "rect",
      {
        x: -25,
        y: -25,
        width: 50,
        height: 49,
        rx: 22,
        fill,
      },
      head,
    );

    // Crisp expressive vertical-pill white eyes (no mouth)
    const ex1 = 4 + o.lookX;
    const ex2 = 15.5 + o.lookX;
    const ey = -2 + o.lookY;

    if (!isCrowd) {
      if (o.mood === "happy") {
        // Cheerful upward white eye arcs
        el(
          "path",
          {
            d: `M ${ex1 - 4} ${ey + 1.5} Q ${ex1} ${ey - 5}, ${ex1 + 4} ${ey + 1.5}`,
            fill: "none",
            stroke: "#FFFFFF",
            "stroke-width": 3.5,
            "stroke-linecap": "round",
          },
          head,
        );
        el(
          "path",
          {
            d: `M ${ex2 - 4} ${ey + 1.5} Q ${ex2} ${ey - 5}, ${ex2 + 4} ${ey + 1.5}`,
            fill: "none",
            stroke: "#FFFFFF",
            "stroke-width": 3.5,
            "stroke-linecap": "round",
          },
          head,
        );
      } else if (o.mood === "shocked") {
        // Wide alert white pill-ovals
        el("ellipse", { cx: ex1, cy: ey, rx: 4.5, ry: 5.8, fill: "#FFFFFF" }, head);
        el("ellipse", { cx: ex2, cy: ey, rx: 4.5, ry: 5.8, fill: "#FFFFFF" }, head);
      } else if (o.mood === "stressed") {
        // Slanted tired half-lid white eyes (expressive without brows/mouth)
        el("path", { d: `M ${ex1 - 4} ${ey - 1} L ${ex1 + 4} ${ey + 1} C ${ex1 + 4} ${ey + 4.5}, ${ex1 - 4} ${ey + 4}, ${ex1 - 4} ${ey - 1} Z`, fill: "#FFFFFF" }, head);
        el("path", { d: `M ${ex2 - 4} ${ey + 1} L ${ex2 + 4} ${ey - 1} C ${ex2 + 4} ${ey + 4}, ${ex2 - 4} ${ey + 4.5}, ${ex2 - 4} ${ey + 1} Z`, fill: "#FFFFFF" }, head);
      } else if (o.mood === "confused") {
        // One tall curious white pill eye + one narrowed squint
        el("ellipse", { cx: ex1, cy: ey - 1.5, rx: 3.6, ry: 5.2, fill: "#FFFFFF" }, head);
        el("ellipse", { cx: ex2, cy: ey + 1.2, rx: 3.4, ry: 2.5, fill: "#FFFFFF" }, head);
      } else {
        // Signature vertical pill eyes (distinct from circular dot eyes)
        el("ellipse", { cx: ex1, cy: ey, rx: 3.2, ry: 4.9, fill: "#FFFFFF" }, head);
        el("ellipse", { cx: ex2, cy: ey, rx: 3.2, ry: 4.9, fill: "#FFFFFF" }, head);
      }
    } else {
      // Muted understated white-ivory pill eyes for grey crowd silhouettes
      el("ellipse", { cx: ex1, cy: ey, rx: 2.4, ry: 3.6, fill: "#FAFAF8", opacity: 0.72 }, head);
      el("ellipse", { cx: ex2, cy: ey, rx: 2.4, ry: 3.6, fill: "#FAFAF8", opacity: 0.72 }, head);
    }

    // Front arm
    const hand = drawArm(12, shoulderY + 6, o.rightArm);
    return { handX: hand.hx, handY: hand.hy };
  }

  /**
   * Draws an architectural flat geometric door grounded at (x, floorY).
   * openRatio: 0 (closed) .. 1 (wide open)
   * width: frame outer width (e.g. 168)
   * height: frame outer height (e.g. 270)
   */
  function drawDoor(parent, opts) {
    const o = Object.assign(
      {
        x: 450,
        floorY: 1190,
        width: 170,
        height: 270,
        openRatio: 0,
        accentColor: "#063459",
        innerColor: "#EEF3F7",
        locked: false,
      },
      opts || {},
    );

    const g = el(
      "g",
      {
        transform: `translate(${o.x}, ${o.floorY})`,
        "data-layout-ignore": "true",
      },
      parent,
    );

    const hw = o.width / 2;
    // Outer frame
    el(
      "rect",
      {
        x: -hw,
        y: -o.height,
        width: o.width,
        height: o.height,
        rx: 10,
        fill: o.innerColor,
        stroke: o.accentColor,
        "stroke-width": 6,
      },
      g,
    );

    // Door leaf swinging inward/sideways via horizontal scale
    const leafScale = Math.max(0.14, 1 - o.openRatio * 0.84);
    const leaf = el(
      "g",
      {
        transform: `translate(${-hw + 6}, ${-o.height + 6}) scale(${leafScale}, 1)`,
      },
      g,
    );
    el(
      "rect",
      {
        x: 0,
        y: 0,
        width: o.width - 12,
        height: o.height - 8,
        rx: 4,
        fill: "#FFFFFF",
        stroke: o.accentColor,
        "stroke-width": 4,
      },
      leaf,
    );
    // Inner panel inset
    el(
      "rect",
      {
        x: 16,
        y: 22,
        width: Math.max(20, o.width - 44),
        height: o.height - 64,
        rx: 4,
        fill: "#EEF3F7",
      },
      leaf,
    );
    // Door knob
    el(
      "circle",
      {
        cx: o.width - 28,
        cy: (o.height - 8) * 0.52,
        r: 7,
        fill: o.locked ? "#C92A15" : "#FD9E07",
      },
      leaf,
    );

    return g;
  }

  global.PituExplainer = {
    el,
    drawFloorLine,
    updateCharacter,
    drawDoor,
  };
})(window);
