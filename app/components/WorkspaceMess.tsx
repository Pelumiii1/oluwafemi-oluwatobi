"use client";

import React, { useEffect, useRef, useState } from "react";

interface ItemDef {
  k: string;
  w: number;
  h: number;
  d: [number, number, number]; // [x, y, r] desktop
  m: [number, number, number]; // [x, y, r] mobile
  c: string; // HTML content
}

const PAL = ["141414", "16a34a", "2563eb", "f59e0b", "e11d8a"];

const SVG_ICONS: Record<string, string> = {
  comp: '<path d="M12 3l3 3-3 3-3-3zM6 9l3 3-3 3-3-3zM18 9l3 3-3 3-3-3zM12 15l3 3-3 3-3-3z"/>',
  text: '<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16zM14 6l3 3"/>',
};

function rep(n: number, t: string) {
  return new Array(n + 1).join(t);
}

function ic(k: string, c: string) {
  return (
    '<div class="wm-bx wm-ic" style="color:' +
    c +
    '"><svg viewBox="0 0 24 24">' +
    SVG_ICONS[k] +
    "</svg></div>"
  );
}

function stk(bg: string, t: string) {
  return '<div class="wm-bx wm-stk" style="background:' + bg + '">' + t + "</div>";
}

const ITEMS: ItemDef[] = [
  {
    k: "Figma frame: Home Port",
    w: 300,
    h: 210,
    d: [50, 70, -2],
    m: [20, 50, -2],
    c:
      '<div class="wm-lbl">Home Port</div><div class="wm-bx wm-fr"><div class="wm-bar"><i></i><i></i><i></i><b></b></div><div class="wm-row"><span class="wm-av"></span><span><u></u><u class="wm-s"></u></span></div><div class="wm-t1"></div><div class="wm-t1 wm-s"></div><div class="wm-tg">' +
      rep(4, "<i></i>") +
      "</div></div>",
  },
  {
    k: "Figma frame: mobile send money",
    w: 150,
    h: 290,
    d: [400, 40, 3],
    m: [350, 40, 3],
    c:
      '<div class="wm-lbl">Mobile / Send money</div><div class="wm-bx wm-ph"><div class="wm-nt"></div><small>Send money</small><strong>$300</strong><div class="wm-kp">' +
      rep(9, "<i></i>") +
      '</div><span class="wm-pb">Send</span></div>',
  },
  {
    k: "Sticky note: from idea to shipped",
    w: 150,
    h: 150,
    d: [610, 50, 5],
    m: [30, 330, -4],
    c: stk("#ffe58a", "From idea to shipped, without the mess."),
  },
  {
    k: "Sticky note: ship it",
    w: 140,
    h: 140,
    d: [800, 170, -6],
    m: [200, 350, 5],
    c: stk("#ffc2d9", "Ship it. Then fix the 8px gap."),
  },
  {
    k: "Sticky note: tap targets",
    w: 130,
    h: 130,
    d: [90, 350, 4],
    m: [360, 350, -3],
    c: stk("#bfe8c8", "Tap targets: 44px minimum!"),
  },
  {
    k: "Colour palette",
    w: 230,
    h: 122,
    d: [300, 390, -3],
    m: [30, 520, -2],
    c:
      '<div class="wm-lbl">Colour palette</div><div class="wm-bx wm-pal"><div class="wm-sw">' +
      PAL.map((c) => '<span><i style="background:#' + c + '"></i><em>' + c + "</em></span>").join("") +
      "</div></div>",
  },
  {
    k: "Wireframe",
    w: 210,
    h: 150,
    d: [580, 330, 2],
    m: [290, 500, 3],
    c:
      '<div class="wm-lbl">Wireframe</div><div class="wm-bx wm-wf"><div class="wm-xb"><svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M0 0L100 60M100 0L0 60" vector-effect="non-scaling-stroke"/></svg></div><u></u><u class="wm-s"></u><span class="wm-ob"></span></div>',
  },
  {
    k: "Component icon",
    w: 56,
    h: 56,
    d: [860, 400, 8],
    m: [30, 690, 6],
    c: ic("comp", "#9747ff"),
  },
  {
    k: "Text icon",
    w: 56,
    h: 56,
    d: [50, 520, -8],
    m: [110, 700, -6],
    c: ic("text", "#0d99ff"),
  },
  {
    k: "Layers icon",
    w: 56,
    h: 56,
    d: [250, 545, 6],
    m: [190, 690, 5],
    c: ic("layers", "#16a34a"),
  },
  {
    k: "Pen icon",
    w: 56,
    h: 56,
    d: [790, 510, -5],
    m: [270, 700, -8],
    c: ic("pen", "#e11d8a"),
  },
  {
    k: "Type specimen",
    w: 120,
    h: 120,
    d: [455, 520, -4],
    m: [370, 660, 4],
    c: '<div class="wm-bx wm-ty"><b>Aa</b><small>SF Pro Rounded</small></div>',
  },
  {
    k: "Cursor: Femi",
    w: 90,
    h: 50,
    d: [920, 60, 0],
    m: [430, 290, 0],
    c:
      '<div class="wm-bx wm-cur"><svg width="22" height="22" viewBox="0 0 22 22"><path d="M3 2l15 7-6.5 2L9 18z" fill="#0d99ff" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg><span class="wm-ctag">Femi</span></div>',
  },
  {
    k: "Component tag: button primary",
    w: 150,
    h: 30,
    d: [330, 335, 0],
    m: [60, 290, 0],
    c:
      '<div class="wm-bx wm-ct"><svg viewBox="0 0 24 24"><path d="M12 3l3 3-3 3-3-3zM6 9l3 3-3 3-3-3zM18 9l3 3-3 3-3-3zM12 15l3 3-3 3-3-3z"/></svg>Button / Primary</div>',
  },
];

interface ObjState {
  el: HTMLDivElement;
  d: ItemDef;
  x: number;
  y: number;
  r: number;
  ox: number;
  oy: number;
  or: number;
}

export function WorkspaceMess() {
  const scRef = useRef<HTMLDivElement>(null);
  const cvRef = useRef<HTMLDivElement>(null);
  const [messPercent, setMessPercent] = useState(0);
  const [sayText, setSayText] = useState(
    "Everything is where I left it. Go ahead, touch something."
  );

  const objsRef = useRef<ObjState[]>([]);
  const zRef = useRef(10);
  const movesRef = useRef(0);
  const wasResetRef = useRef(false);
  const scaleRef = useRef(1);
  const widthRef = useRef(1000);
  const heightRef = useRef(620);
  const modeRef = useRef<"d" | "m">("d");

  useEffect(() => {
    const sc = scRef.current;
    const cv = cvRef.current;
    if (!sc || !cv) return;

    function clamp(v: number, a: number, b: number) {
      return Math.max(a, Math.min(b, v));
    }

    function put(o: ObjState, lift?: boolean) {
      o.el.style.transform =
        "translate(" +
        o.x +
        "px," +
        o.y +
        "px) rotate(" +
        o.r +
        "deg)" +
        (lift ? " scale(1.04)" : "");
    }

    function updateSay(customText?: string) {
      if (customText) {
        setSayText(customText);
        return;
      }
      const m =
        movesRef.current === 0
          ? wasResetRef.current
            ? "Tidy again. Until the next deadline."
            : "Everything is where I left it. Go ahead, touch something."
          : movesRef.current < 4
          ? "That’s a start. Keep going."
          : movesRef.current < 10
          ? "Now it’s a mess. Fine by me."
          : "This is what my desk looks like on deadline day.";
      setSayText(m);
    }

    function calcMess() {
      let t = 0;
      objsRef.current.forEach((o) => {
        const dd = Math.hypot(o.x - o.ox, o.y - o.oy);
        const dr = Math.abs(((o.r - o.or + 540) % 360) - 180);
        t += Math.min(1, (dd / 300 + dr / 50) / 2);
      });
      const v = Math.min(1, (t / objsRef.current.length) * 2.2);
      setMessPercent(Math.round(v * 100));
    }

    function sel(o: ObjState | null) {
      objsRef.current.forEach((x) => {
        x.el.classList.toggle("wm-sel", x === o);
      });
    }

    function bind(o: ObjState) {
      const el = o.el;

      function startRot(e: PointerEvent) {
        e.stopPropagation();
        e.preventDefault();
        const h = e.target as HTMLElement;
        h.setPointerCapture(e.pointerId);
        o.el.style.zIndex = String(++zRef.current);

        function mv(ev: PointerEvent) {
          const r = o.el.getBoundingClientRect();
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height / 2;
          let a =
            (Math.atan2(ev.clientY - cy, ev.clientX - cx) * 180) / Math.PI + 90;
          if (ev.shiftKey) a = Math.round(a / 15) * 15;
          a = ((a + 540) % 360) - 180;
          o.r = Math.round(a * 10) / 10;
          put(o);
          setSayText("Rotation: " + Math.round(o.r) + "°");
          calcMess();
        }

        function up() {
          h.removeEventListener("pointermove", mv);
          h.removeEventListener("pointerup", up);
          h.removeEventListener("pointercancel", up);
          movesRef.current++;
          wasResetRef.current = false;
          updateSay();
        }

        h.addEventListener("pointermove", mv);
        h.addEventListener("pointerup", up);
        h.addEventListener("pointercancel", up);
      }

      function onPointerDown(e: PointerEvent) {
        if ((e.target as HTMLElement).classList.contains("wm-rot")) {
          startRot(e);
          return;
        }
        if (e.pointerType === "mouse" && e.button !== 0) return;
        e.preventDefault();
        sel(o);
        el.focus({ preventScroll: true });
        el.style.zIndex = String(++zRef.current);

        const sx = e.clientX;
        const sy = e.clientY;
        const bx = o.x;
        const by = o.y;
        let moved = false;

        el.setPointerCapture(e.pointerId);
        el.classList.add("wm-drag");
        put(o, true);

        function mv(ev: PointerEvent) {
          const s = scaleRef.current;
          const dx = (ev.clientX - sx) / s;
          const dy = (ev.clientY - sy) / s;
          if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
          o.x = clamp(bx + dx, -o.d.w / 2, widthRef.current - o.d.w / 2);
          o.y = clamp(by + dy, -o.d.h / 2, heightRef.current - o.d.h / 2);
          put(o, true);
          calcMess();
        }

        function up() {
          el.removeEventListener("pointermove", mv);
          el.removeEventListener("pointerup", up);
          el.removeEventListener("pointercancel", up);
          el.classList.remove("wm-drag");
          put(o, false);
          if (moved) {
            movesRef.current++;
            wasResetRef.current = false;
            updateSay();
          }
        }

        el.addEventListener("pointermove", mv);
        el.addEventListener("pointerup", up);
        el.addEventListener("pointercancel", up);
      }

      function onDblClick() {
        o.r = 0;
        put(o);
        calcMess();
      }

      function onKeyDown(e: KeyboardEvent) {
        const st = e.shiftKey ? 40 : 10;
        const k = e.key;
        let h = true;
        if (k === "ArrowLeft") o.x -= st;
        else if (k === "ArrowRight") o.x += st;
        else if (k === "ArrowUp") o.y -= st;
        else if (k === "ArrowDown") o.y += st;
        else if (k === "q" || k === "Q") o.r -= 5;
        else if (k === "e" || k === "E") o.r += 5;
        else if (k === "Escape") {
          sel(null);
          h = false;
        } else {
          h = false;
        }

        if (h) {
          e.preventDefault();
          o.x = clamp(o.x, -o.d.w / 2, widthRef.current - o.d.w / 2);
          o.y = clamp(o.y, -o.d.h / 2, heightRef.current - o.d.h / 2);
          put(o);
          movesRef.current++;
          wasResetRef.current = false;
          updateSay();
          calcMess();
        }
      }

      el.addEventListener("pointerdown", onPointerDown);
      el.addEventListener("dblclick", onDblClick);
      el.addEventListener("keydown", onKeyDown);
      el.addEventListener("focus", () => sel(o));
    }

    function build() {
      if (!cv) return;
      cv.innerHTML = "";
      objsRef.current = [];
      zRef.current = ITEMS.length + 5;
      cv.style.width = widthRef.current + "px";
      cv.style.height = heightRef.current + "px";

      ITEMS.forEach((d, i) => {
        const p = d[modeRef.current];
        const el = document.createElement("div");
        el.className = "wm-o";
        el.tabIndex = 0;
        el.setAttribute("role", "button");
        el.setAttribute(
          "aria-label",
          d.k + ". Draggable. Arrow keys move, Q and E rotate."
        );
        el.style.width = d.w + "px";
        el.style.height = d.h + "px";
        el.style.zIndex = String(i + 1);
        el.innerHTML =
          d.c +
          '<i class="wm-hd wm-tl"></i><i class="wm-hd wm-tr"></i><i class="wm-hd wm-bl"></i><i class="wm-hd wm-br"></i><b class="wm-rot"></b>';

        const o: ObjState = {
          el,
          d,
          x: p[0],
          y: p[1],
          r: p[2],
          ox: p[0],
          oy: p[1],
          or: p[2],
        };
        objsRef.current.push(o);
        put(o);
        bind(o);
        cv.appendChild(el);
      });
      calcMess();
    }

    function fit() {
      if (!sc || !cv) return;
      const s = Math.min(1, sc.clientWidth / widthRef.current);
      scaleRef.current = s;
      cv.style.transform = "scale(" + s + ")";
      sc.style.height = Math.round(heightRef.current * s) + "px";
    }

    function updateMode() {
      if (!sc) return;
      const nextMode = sc.clientWidth < 700 ? "m" : "d";
      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        if (nextMode === "m") {
          widthRef.current = 520;
          heightRef.current = 840;
        } else {
          widthRef.current = 1000;
          heightRef.current = 620;
        }
        movesRef.current = 0;
        build();
        updateSay();
      }
      fit();
    }

    // Initial setup
    modeRef.current = sc.clientWidth < 700 ? "m" : "d";
    if (modeRef.current === "m") {
      widthRef.current = 520;
      heightRef.current = 840;
    } else {
      widthRef.current = 1000;
      heightRef.current = 620;
    }
    build();
    fit();

    let resizeTimer: NodeJS.Timeout;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        updateMode();
      }, 100);
    };

    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(resizeTimer);
    };
  }, []);

  const handleReset = () => {
    const cv = cvRef.current;
    if (!cv) return;
    cv.classList.add("wm-anim");
    objsRef.current.forEach((o) => {
      o.el.style.transitionDelay = (Math.random() * 0.15).toFixed(2) + "s";
      o.x = o.ox;
      o.y = o.oy;
      o.r = o.or;
      o.el.style.transform =
        "translate(" + o.x + "px," + o.y + "px) rotate(" + o.r + "deg)";
      o.el.classList.remove("wm-sel");
    });
    movesRef.current = 0;
    wasResetRef.current = true;
    setSayText("Tidy again. Until the next deadline.");
    setMessPercent(0);

    setTimeout(() => {
      cv.classList.remove("wm-anim");
      objsRef.current.forEach((o) => {
        o.el.style.transitionDelay = "";
      });
    }, 950);
  };

  const handleScatter = () => {
    const cv = cvRef.current;
    if (!cv) return;
    cv.classList.add("wm-anim");
    const W = widthRef.current;
    const H = heightRef.current;
    objsRef.current.forEach((o) => {
      o.el.style.transitionDelay = (Math.random() * 0.15).toFixed(2) + "s";
      o.x = 20 + Math.random() * (W - o.d.w - 40);
      o.y = 30 + Math.random() * (H - o.d.h - 60);
      o.r = Math.round((Math.random() * 50 - 25) * 10) / 10;
      o.el.style.transform =
        "translate(" + o.x + "px," + o.y + "px) rotate(" + o.r + "deg)";
      o.el.classList.remove("wm-sel");
    });
    movesRef.current = Math.max(movesRef.current, 1);
    wasResetRef.current = false;
    setSayText("Scattered. Hit Reset when you’ve seen enough.");

    let t = 0;
    objsRef.current.forEach((o) => {
      const dd = Math.hypot(o.x - o.ox, o.y - o.oy);
      const dr = Math.abs(((o.r - o.or + 540) % 360) - 180);
      t += Math.min(1, (dd / 300 + dr / 50) / 2);
    });
    const v = Math.min(1, (t / objsRef.current.length) * 2.2);
    setMessPercent(Math.round(v * 100));

    setTimeout(() => {
      cv.classList.remove("wm-anim");
      objsRef.current.forEach((o) => {
        o.el.style.transitionDelay = "";
      });
    }, 950);
  };

  return (
    <div className="w-full font-sans">
      <style>{`
        .wm-stage {
          --wm-bg: #fff;
          --wm-stage: #fafafa;
          --wm-dot: #dcdce0;
          --wm-card: #fff;
          --wm-ink: #141414;
          --wm-mute: #6a6a6a;
          --wm-faint: #cfcfd2;
          --wm-line: #e7e7e9;
          --wm-tile: #f3f3f5;
          --wm-tile2: #e4e4e8;
          --wm-acc: #16a34a;
          --wm-btn: #141414;
          --wm-btnink: #fff;
          border: 1px solid var(--wm-line);
          border-radius: 16px;
          overflow: hidden;
          background-color: var(--wm-stage);
          background-image: radial-gradient(var(--wm-dot) 1px, transparent 1px);
          background-size: 20px 20px;
        }
        .wm-sc {
          position: relative;
          width: 100%;
          overflow: hidden;
        }
        .wm-cv {
          position: absolute;
          left: 0;
          top: 0;
          transform-origin: 0 0;
        }
        .wm-o {
          position: absolute;
          left: 0;
          top: 0;
          touch-action: none;
          cursor: grab;
          user-select: none;
          -webkit-user-select: none;
          will-change: transform;
        }
        .wm-o.wm-drag {
          cursor: grabbing;
          filter: drop-shadow(0 20px 22px rgba(0,0,0,.28));
        }
        .wm-anim .wm-o {
          transition: transform .75s cubic-bezier(.2,.9,.25,1.15);
        }
        .wm-o.wm-sel::after {
          content: "";
          position: absolute;
          inset: -3px;
          border: 1.5px solid #0d99ff;
          pointer-events: none;
          border-radius: 4px;
        }
        .wm-hd {
          display: none;
          position: absolute;
          width: 9px;
          height: 9px;
          background: #fff;
          border: 1.5px solid #0d99ff;
          border-radius: 2px;
          pointer-events: none;
          z-index: 3;
        }
        .wm-sel .wm-hd { display: block; }
        .wm-tl { left: -7px; top: -7px; }
        .wm-tr { right: -7px; top: -7px; }
        .wm-bl { left: -7px; bottom: -7px; }
        .wm-br { right: -7px; bottom: -7px; }
        .wm-rot {
          display: none;
          position: absolute;
          left: 50%;
          top: -36px;
          width: 16px;
          height: 16px;
          margin-left: -8px;
          border-radius: 50%;
          background: #fff;
          border: 1.5px solid #0d99ff;
          cursor: grab;
          z-index: 4;
          touch-action: none;
        }
        .wm-rot::before {
          content: "";
          position: absolute;
          left: 50%;
          top: 100%;
          width: 1.5px;
          height: 16px;
          margin-left: -0.75px;
          background: #0d99ff;
        }
        .wm-rot::after {
          content: "";
          position: absolute;
          inset: -12px;
        }
        .wm-sel .wm-rot { display: block; }
        .wm-bx { position: absolute; inset: 0; }
        .wm-lbl {
          position: absolute;
          left: 0;
          top: -20px;
          font-size: 12px;
          color: #6a6a6a;
          white-space: nowrap;
          font-family: inherit;
        }
        .wm-fr, .wm-ph, .wm-pal, .wm-wf, .wm-ty, .wm-ic {
          background: #fff;
          border: 1px solid #e7e7e9;
          box-shadow: 0 10px 24px -14px rgba(0,0,0,.3);
        }
        .wm-fr { border-radius: 10px; overflow: hidden; }
        .wm-bar {
          height: 26px;
          border-bottom: 1px solid #e7e7e9;
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 0 10px;
        }
        .wm-bar i {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #cfcfd2;
        }
        .wm-bar b {
          margin-left: auto;
          width: 48px;
          height: 12px;
          border-radius: 6px;
          background: #141414;
        }
        .wm-fr .wm-av {
          display: inline-block;
          width: 26px;
          height: 26px;
          border-radius: 7px;
          background: #e4e4e8;
          flex: none;
        }
        .wm-fr .wm-row {
          display: flex;
          gap: 8px;
          align-items: center;
          padding: 12px 14px 6px;
        }
        .wm-fr u {
          display: block;
          height: 6px;
          width: 90px;
          background: #cfcfd2;
          border-radius: 3px;
          margin: 3px 0;
          text-decoration: none;
        }
        .wm-fr u.wm-s {
          width: 60px;
          background: #e4e4e8;
        }
        .wm-t1 {
          height: 9px;
          margin: 8px 14px 0;
          width: 70%;
          background: #141414;
          border-radius: 3px;
        }
        .wm-t1.wm-s {
          width: 50%;
          background: #cfcfd2;
          height: 6px;
        }
        .wm-tg {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
          padding: 14px;
        }
        .wm-tg i {
          aspect-ratio: 1;
          background: #f3f3f5;
          border-radius: 5px;
          border: 1px solid #e7e7e9;
        }
        .wm-ph {
          border: 4px solid #141414;
          border-radius: 26px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 10px 12px;
        }
        .wm-nt {
          width: 44px;
          height: 10px;
          border-radius: 5px;
          background: #141414;
          margin-bottom: 12px;
        }
        .wm-ph small {
          color: #6a6a6a;
          font-size: 11px;
        }
        .wm-ph strong {
          font: 600 30px/1.2 Inter, sans-serif;
          margin: 2px 0 8px;
        }
        .wm-kp {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 7px;
          width: 100%;
          padding: 0 10px;
        }
        .wm-kp i {
          aspect-ratio: 1;
          border-radius: 50%;
          background: #f3f3f5;
        }
        .wm-pb {
          margin-top: auto;
          width: 100%;
          text-align: center;
          background: #16a34a;
          color: #fff;
          border-radius: 9px;
          padding: 6px 0;
          font-size: 12px;
          font-weight: 600;
        }
        .wm-stk {
          padding: 22px 14px 12px;
          border-radius: 2px;
          font: 600 23px/1.15 Caveat, "Comic Sans MS", cursive;
          color: #2b2b2b;
          box-shadow: 0 10px 18px -8px rgba(0,0,0,.4);
        }
        .wm-stk::before {
          content: "";
          position: absolute;
          left: 50%;
          top: -7px;
          width: 48px;
          height: 16px;
          margin-left: -24px;
          background: rgba(255,255,255,.55);
          box-shadow: 0 1px 2px rgba(0,0,0,.12);
        }
        .wm-pal {
          border-radius: 10px;
          padding: 14px 12px;
        }
        .wm-sw {
          display: flex;
          gap: 6px;
        }
        .wm-sw span {
          flex: 1;
          min-width: 0;
        }
        .wm-sw i {
          display: block;
          height: 58px;
          border-radius: 8px;
        }
        .wm-sw em {
          display: block;
          font: 500 9.5px/1 Inter, sans-serif;
          font-style: normal;
          color: #6a6a6a;
          margin-top: 7px;
          text-align: center;
        }
        .wm-wf {
          border-radius: 8px;
          padding: 12px;
          border-style: dashed;
        }
        .wm-xb {
          height: 66px;
          border: 1.5px solid #cfcfd2;
          margin-bottom: 10px;
        }
        .wm-xb svg {
          display: block;
          width: 100%;
          height: 100%;
        }
        .wm-xb path {
          stroke: #cfcfd2;
          stroke-width: 1.5;
          fill: none;
        }
        .wm-wf u {
          display: block;
          height: 6px;
          background: #cfcfd2;
          border-radius: 3px;
          margin: 6px 0;
          text-decoration: none;
        }
        .wm-wf u.wm-s { width: 60%; }
        .wm-ob {
          display: block;
          width: 64px;
          height: 20px;
          border: 1.5px solid #cfcfd2;
          border-radius: 5px;
          margin-top: 10px;
        }
        .wm-ic {
          border-radius: 14px;
          display: grid;
          place-items: center;
        }
        .wm-ic svg {
          width: 26px;
          height: 26px;
          fill: none;
          stroke: currentColor;
          stroke-width: 1.8;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .wm-ty {
          border-radius: 12px;
          display: grid;
          place-items: center;
          align-content: center;
        }
        .wm-ty b {
          font: 600 52px/1 Inter, sans-serif;
        }
        .wm-ty small {
          font-size: 11px;
          color: #6a6a6a;
          margin-top: 6px;
        }
        .wm-cur svg {
          position: absolute;
          left: 0;
          top: 0;
        }
        .wm-ctag {
          position: absolute;
          left: 16px;
          top: 20px;
          background: #0d99ff;
          color: #fff;
          font-size: 12px;
          font-weight: 500;
          padding: 2px 9px;
          border-radius: 99px 99px 99px 3px;
        }
        .wm-ct {
          display: flex;
          align-items: center;
          gap: 6px;
          background: #f1e8ff;
          color: #7b3fe4;
          border-radius: 6px;
          padding: 0 10px;
          font-size: 12px;
          font-weight: 500;
          white-space: nowrap;
        }
        .wm-ct svg {
          width: 13px;
          height: 13px;
          fill: #7b3fe4;
        }
      `}</style>

      {/* Header */}
      <div className="flex justify-between items-end gap-5 flex-wrap mb-5">
        <div>
          <h2 className="text-[24px] sm:text-[28px] font-semibold text-black tracking-tight leading-tight">
            Mess with my workspace
          </h2>
          <p className="mt-1.5 text-[14px] text-neutral-500 max-w-xl">
            Drag anything. Grab the round handle to rotate. Double-click to
            straighten.
          </p>
        </div>
        <div className="flex gap-2.5">
          <button
            onClick={handleScatter}
            type="button"
            className="border border-neutral-200 bg-white hover:bg-neutral-50 active:scale-95 text-neutral-900 rounded-lg px-4 py-2 text-[14px] font-medium transition cursor-pointer shadow-2xs"
          >
            Scatter
          </button>
          <button
            onClick={handleReset}
            type="button"
            className="border border-neutral-900 bg-neutral-900 hover:bg-black active:scale-95 text-white rounded-lg px-4 py-2 text-[14px] font-medium transition cursor-pointer shadow-2xs"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Interactive Stage Canvas */}
      <div className="wm-stage shadow-2xs">
        <div ref={scRef} className="wm-sc">
          <div ref={cvRef} className="wm-cv" />
        </div>
      </div>

      {/* Footer Status Bar */}
      <div className="flex flex-wrap items-center gap-x-7 gap-y-2.5 mt-4 text-[13px] text-neutral-500">
        <div className="flex items-center gap-2.5">
          <span>Mess level</span>
          <div className="w-36 h-1.5 rounded-full bg-neutral-200 overflow-hidden">
            <div
              className="h-full bg-neutral-900 transition-all duration-200"
              style={{ width: `${messPercent}%` }}
            />
          </div>
          <b className="text-neutral-900 font-medium min-w-[34px]">
            {messPercent}%
          </b>
        </div>
        <p className="text-neutral-900 m-0" aria-live="polite">
          {sayText}
        </p>
        <p className="hidden sm:block text-neutral-400 m-0 text-[12px]">
          Keyboard: Tab to pick an object, arrow keys to move, Q and E to rotate.
        </p>
      </div>
    </div>
  );
}
