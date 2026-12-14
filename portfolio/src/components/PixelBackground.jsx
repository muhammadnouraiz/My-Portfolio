import { useEffect, useRef } from "react";

/* ─────────────────────────────────────────────────────────────
   Retro pixel background: pixel snow, slowly falling block
   pieces, and small original pixel critters wandering across.
   One <canvas>, fixed behind the content, no pointer events.
   ───────────────────────────────────────────────────────────── */

const PX = 4; // size of one "pixel" in sprites/blocks

// Original 2-frame sprites (1 = body, 2 = eye/detail). 10 wide.
// A sprite with a `palette` maps each letter to its own colour instead.
const SPRITES = [
  {
    name: "blob",
    color: "#4ade80",
    frames: [
      [
        "...1111...",
        "..111111..",
        ".11211211.",
        ".11111111.",
        "1111111111",
        "1111111111",
        "11.1111.11",
        "1...11...1",
      ],
      [
        "...1111...",
        "..111111..",
        ".11211211.",
        ".11111111.",
        "1111111111",
        "1111111111",
        ".11.11.11.",
        "..1....1..",
      ],
    ],
  },
  {
    name: "bot",
    color: "#22d3ee",
    frames: [
      [
        "....11....",
        "....11....",
        ".11111111.",
        ".12111121.",
        ".11111111.",
        ".11.22.11.",
        ".11111111.",
        "..1....1..",
      ],
      [
        "....11....",
        "...1..1...",
        ".11111111.",
        ".11211211.",
        ".11111111.",
        ".11.22.11.",
        ".11111111.",
        ".1......1.",
      ],
    ],
  },
  {
    name: "bug",
    color: "#f472b6",
    frames: [
      [
        ".1......1.",
        "..1....1..",
        "..111111..",
        ".11211211.",
        "1111111111",
        "1.111111.1",
        "1.1....1.1",
        "...1..1...",
      ],
      [
        ".1......1.",
        "1.1....1.1",
        "1.111111.1",
        "1121111211",
        "1111111111",
        "..111111..",
        "..1....1..",
        ".1......1.",
      ],
    ],
  },
  {
    name: "phantom",
    color: "#a78bfa",
    frames: [
      [
        "..111111..",
        ".11111111.",
        "1122112211",
        "1122112211",
        "1111111111",
        "1111111111",
        "1111111111",
        "1.11..11.1",
      ],
      [
        "..111111..",
        ".11111111.",
        "1122112211",
        "1122112211",
        "1111111111",
        "1111111111",
        "1111111111",
        ".11.11.11.",
      ],
    ],
  },
  {
    name: "me",
    fps: 1.5, // slower wave than the other critters
    scale: 0.5,
    palette: { c: "#2a3040", f: "#4a5366", k: "#e0a77a", j: "#b97d55", a: "#0a0d12", h: "#a8604a",
               m: "#f1f5f9", i: "#b8c2cf", b: "#1a1d24", e: "#2c3a55", d: "#1f2a40", l: "#e5e7eb", g: "#9ca3af" },
    frames: [
      [
        "....ccccccc.........",
        "..cccccccccc........",
        ".cccccccfcccc.......",
        ".ccccccccccccc......",
        ".ccckkkkkkkkcc......",
        ".ckcckkkkkcckc......",
        ".ckkkkkkkkkkkc......",
        ".jkkaakkkaakkj......",
        "..kkkkkjkkkkk.....kk",
        "..kkkkkkkkkkk.....kk",
        "...kkkhhhkkk.....mm.",
        "....kkkkkkk....mmm..",
        ".....kkkkk.....mmm..",
        "..mmmmbbbbmmmmmmm...",
        ".mmmmmbbbbmmmmmm....",
        "mmimmmbbbbmmm.......",
        "mmimmmbbbbmmm.......",
        "mmimmmbbbbmmm.......",
        "mmimmmbbbbmmm.......",
        "mmimmmbbbbmmm.......",
        "kk.mmmbbbbmmm.......",
        "kk.mmmbbbbmmm.......",
        "...eeeeeeeeee.......",
        "...eeeedeeeee.......",
        "...eeee..eeee.......",
        "...eeee..eeee.......",
        "...eeee..eeee.......",
        "...eeee..eeee.......",
        "..lllll..lllll......",
        "..ggggg..ggggg......",
      ],
      [
        "....ccccccc.........",
        "..cccccccccc........",
        ".cccccccfcccc.......",
        ".ccccccccccccc......",
        ".ccckkkkkkkkcc......",
        ".ckcckkkkkcckc......",
        ".ckkkkkkkkkkkc......",
        ".jkkaakkkaakkj......",
        "..kkkkkjkkkkk.......",
        "..kkkkkkkkkkk.......",
        "...kkkhhhkkk........",
        "....kkkkkkk.........",
        ".....kkkkk..........",
        "..mmmmbbbbmmmm......",
        ".mmmmmbbbbmmmmm.....",
        "mmimmmbbbbmmmimm....",
        "mmimmmbbbbmmmimm....",
        "mmimmmbbbbmmmimm....",
        "mmimmmbbbbmmmimm....",
        "mmimmmbbbbmmmimm....",
        "kk.mmmbbbbmmm.kk....",
        "kk.mmmbbbbmmm.kk....",
        "...eeeeeeeeee.......",
        "...eeeedeeeee.......",
        "..eeee....eeee......",
        "..eeee....eeee......",
        ".eeee......eeee.....",
        ".eeee......eeee.....",
        "lllll......lllll....",
        "ggggg......ggggg....",
      ],
    ],
  },
];

// Classic 4-cell block pieces (generic shapes)
const PIECES = [
  { cells: [[0, 0], [1, 0], [2, 0], [3, 0]], color: "#22d3ee" },
  { cells: [[0, 0], [1, 0], [0, 1], [1, 1]], color: "#fbbf24" },
  { cells: [[1, 0], [0, 1], [1, 1], [2, 1]], color: "#a78bfa" },
  { cells: [[1, 0], [2, 0], [0, 1], [1, 1]], color: "#4ade80" },
  { cells: [[0, 0], [1, 0], [1, 1], [2, 1]], color: "#f87171" },
  { cells: [[0, 0], [0, 1], [1, 1], [2, 1]], color: "#60a5fa" },
  { cells: [[2, 0], [0, 1], [1, 1], [2, 1]], color: "#fb923c" },
];

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];
const snap = (v) => Math.round(v / PX) * PX; // keep everything on the pixel grid

function drawSprite(ctx, sprite, frame, x, y, flip, scale = sprite.scale || 1) {
  const rows = sprite.frames[frame];
  const s = PX * scale;
  rows.forEach((row, r) => {
    [...row].forEach((c, col) => {
      if (c === ".") return;
      const cx = flip ? row.length - 1 - col : col;
      ctx.fillStyle = sprite.palette ? sprite.palette[c] : c === "2" ? "#0a0d12" : sprite.color;
      ctx.fillRect(snap(x) + cx * s, snap(y) + r * s, s, s);
    });
  });
}

function drawPiece(ctx, p) {
  const cell = PX * 4; // 16px cells
  p.shape.forEach(([cx, cy]) => {
    const x = snap(p.x) + cx * cell;
    const y = snap(p.y) + cy * cell;
    ctx.fillStyle = p.color;
    ctx.fillRect(x, y, cell, cell);
    // pixel bevel
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.fillRect(x, y, cell, PX);
    ctx.fillRect(x, y, PX, cell);
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.fillRect(x, y + cell - PX, cell, PX);
    ctx.fillRect(x + cell - PX, y, PX, cell);
  });
}

const rotate = (cells) => cells.map(([x, y]) => [-y, x]).map(([x, y], _, a) => {
  const minX = Math.min(...a.map((c) => c[0]));
  const minY = Math.min(...a.map((c) => c[1]));
  return [x - minX, y - minY];
});

export default function PixelBackground() {
  const canvasRef = useRef(null);
  const on =
    typeof window === "undefined" ||
    !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (!on) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, raf, last = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
    };
    resize();
    window.addEventListener("resize", resize);

    const small = () => W < 768;

    // pixel snow
    const flakes = Array.from({ length: small() ? 45 : 90 }, () => ({
      x: rand(0, W), y: rand(0, H),
      size: pick([2, 2, 3, 4]),
      vy: rand(12, 35), drift: rand(0, Math.PI * 2),
    }));

    // falling pieces
    const newPiece = (y = rand(-H, -40)) => {
      const base = pick(PIECES);
      return {
        shape: base.cells, color: base.color,
        x: rand(0, W - 64), y, vy: rand(14, 28),
        nextRot: rand(1.5, 4),
      };
    };
    const pieces = Array.from({ length: small() ? 3 : 6 }, () => newPiece(rand(-H, H)));

    // critters
    const critters = [];
    let nextCritter = 1.5;
    // Enter from a random point on any of the four edges and walk toward
    // a random point on the screen, so paths cross the whole page.
    const spawnCritter = () => {
      const edge = (Math.random() * 4) | 0;
      const x = edge === 0 ? -60 : edge === 1 ? W + 20 : rand(0, W);
      const y = edge === 2 ? -70 : edge === 3 ? H + 10 : rand(0, H);
      const tx = rand(W * 0.1, W * 0.9), ty = rand(H * 0.1, H * 0.9);
      const d = Math.hypot(tx - x, ty - y) || 1, speed = rand(40, 80);
      critters.push({
        sprite: pick(SPRITES),
        x, y,
        vx: ((tx - x) / d) * speed,
        vy: ((ty - y) / d) * speed,
        bob: rand(0, Math.PI * 2),
        t: 0,
      });
    };

    const loop = (now) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      ctx.clearRect(0, 0, W, H);

      // snow
      ctx.fillStyle = "rgba(220,235,255,0.55)";
      flakes.forEach((f) => {
        f.y += f.vy * dt;
        f.drift += dt;
        const x = f.x + Math.sin(f.drift) * 10;
        if (f.y > H) { f.y = -5; f.x = rand(0, W); }
        ctx.fillRect(Math.round(x / 2) * 2, Math.round(f.y / 2) * 2, f.size, f.size);
      });

      // pieces (dim)
      ctx.globalAlpha = 0.16;
      pieces.forEach((p, i) => {
        p.y += p.vy * dt;
        p.nextRot -= dt;
        if (p.nextRot <= 0) { p.shape = rotate(p.shape); p.nextRot = rand(1.5, 4); }
        if (p.y > H + 40) pieces[i] = newPiece(-80);
        drawPiece(ctx, p);
      });
      ctx.globalAlpha = 1;

      // critters
      nextCritter -= dt;
      if (nextCritter <= 0 && critters.length < (small() ? 1 : 3)) {
        spawnCritter();
        nextCritter = rand(3, 7);
      }
      ctx.globalAlpha = 0.5;
      for (let i = critters.length - 1; i >= 0; i--) {
        const c = critters[i];
        c.t += dt;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        const y = c.y + Math.sin(c.t * 3 + c.bob) * 6;
        const frame = Math.floor(c.t * (c.sprite.fps || 4)) % 2;
        drawSprite(ctx, c.sprite, frame, c.x, c.sprite.palette ? c.y : y, c.vx < 0);
        if (c.t > 1 && (c.x < -80 || c.x > W + 80 || c.y < -90 || c.y > H + 30)) critters.splice(i, 1);
      }
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(loop);
    };

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) { last = 0; raf = requestAnimationFrame(loop); }
    };
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
      ctx.clearRect(0, 0, W, H);
    };
  }, [on]);

  if (!on) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
      style={{ imageRendering: "pixelated" }}
    />
  );
}
