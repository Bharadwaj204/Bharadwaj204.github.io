import { useEffect, useRef, useState } from "react";
import { Pause, Play, RefreshCw } from "lucide-react";

// A sampled surface projected onto two oblique axes. No network or model input.
function render(
  c: HTMLCanvasElement,
  phase: number,
  tilt: number,
  mode: number,
) {
  const ctx = c.getContext("2d")!;
  const dark = document.documentElement.dataset.theme === "dark";
  const scale = c.width / 680;
  const colors = dark
    ? ["#68e4d4", "#50c6c6", "#76e0df", "#bbfcf0"]
    : ["#173f42", "#025b60", "#008988", "#0ab4a2"];
  const peak = (x: number, y: number) => Math.exp(-(x * x + y * y));
  const p = phase * 0.6;
  const turn = tilt + 0.075 * Math.sin(p);
  const opacity = dark ? 0.91 : 1;
  // Rasterize points in one pass so overlapping paths never require tessellation.
  const frame = ctx.createImageData(c.width, c.height);
  const pixels = frame.data;
  const palette = colors.map((hex) => parseInt(hex.slice(1), 16));
  for (let i = 0; i <= 99; i++) {
    const v = i / 99,
      z = v - 0.5;
    for (let j = 0; j <= 143; j++) {
      const u = j / 143,
        x = u - 0.5;
      const X = x * Math.cos(turn) + z * Math.sin(turn),
        Y = z * Math.cos(turn) - x * Math.sin(turn);
      let h =
        1.14 * peak((X - 0.13) * 5.7, (Y + 0.09) * 4.6) +
        0.72 * peak((X + 0.255) * 6, (Y - 0.025) * 5.2) +
        0.41 * peak((X - 0.36) * 7, (Y - 0.25) * 6) +
        0.19 * Math.cos(9 * X + Y * 6 + p) * Math.sin(6 * Y + X * 3 + p) +
        0.09 * Math.sin(X * 12 - Y * 9 + p);
      if (mode === 1)
        h =
          0.42 +
          0.34 * Math.sin(12 * X + p + Math.sin(Y * 7)) * Math.cos(Y * 7 - p) +
          0.2 * Math.cos(Y * 8 + X * 6);
      if (mode === 2)
        h =
          0.48 +
          0.46 *
            Math.cos(22 * Math.hypot(X, Y) + p) *
            Math.exp(-3 * (X * X + Y * Y));
      const a = 344 + 460 * x + 175 * z,
        b = 271 + 161 * z - 79 * x - h * 175;
      const rgb = palette[h > 0.83 ? 3 : h > 0.46 ? 2 : h > 0.16 ? 1 : 0];
      const alpha = Math.min(1, 0.48 + 0.46 * v + 0.23 * h) * opacity;
      const r = (0.93 + 0.54 * v + 0.18 * h) * scale;
      const px = a * scale,
        py = b * scale;
      for (
        let row = Math.max(0, Math.floor(py - r));
        row < Math.min(c.height, py + r + 1);
        row++
      ) {
        for (let col = Math.floor(px - r); col < px + r + 1; col++) {
          const coverage =
            r + 0.5 - Math.sqrt((px - col) ** 2 + (py - row) ** 2);
          if (coverage <= 0) continue;
          const k = (row * c.width + col) * 4;
          const blend = Math.min(1, coverage) * alpha;
          const finalAlpha = blend + ((1 - blend) * pixels[k + 3]) / 255;
          const w = blend / finalAlpha;
          pixels[k] = (rgb >> 16) * w + pixels[k] * (1 - w);
          pixels[k + 1] = ((rgb >> 8) & 255) * w + pixels[k + 1] * (1 - w);
          pixels[k + 2] = (rgb & 255) * w + pixels[k + 2] * (1 - w);
          pixels[k + 3] = finalAlpha * 255;
        }
      }
    }
  }
  ctx.putImageData(frame, 0, 0);
}
export function Terrain() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [active, activate] = useState(false);
  const [playing, setPlaying] = useState(false),
    [mode, setMode] = useState(0);
  const tilt = useRef(0),
    t = useRef(0);
  useEffect(() => {
    const canvas = ref.current!;
    const start = () => activate(true);
    canvas.addEventListener("pointerenter", start, { once: true });
    return () => canvas.removeEventListener("pointerenter", start);
  }, []);
  useEffect(() => {
    if (!active && !playing && mode === 0) return;
    const canvas = ref.current!;
    let frame = 0,
      last = 0,
      shown = true;
    function draw() {
      render(canvas, t.current, tilt.current, mode);
    }
    function tick(now: number) {
      if (now - last > 72 && shown) {
        t.current += 0.032;
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function move(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      tilt.current = (e.offsetX / canvas.clientWidth - 0.5) * 0.65;
      if (!playing) {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(draw);
      }
    }
    const ob = new IntersectionObserver((entries) => {
      shown = entries[0].isIntersecting;
    });
    ob.observe(canvas);
    const watch = new MutationObserver(draw);
    watch.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    canvas.addEventListener("pointermove", move);
    draw();
    if (playing) frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      ob.disconnect();
      watch.disconnect();
      canvas.removeEventListener("pointermove", move);
    };
  }, [mode, playing, active]);
  return (
    <figure className="terrain">
      <div className="plot">
        {!active && !playing && !mode && (
          <img
            className="poster"
            fetchPriority="high"
            alt=""
            src="/surface.webp"
            srcSet="/surface-small.webp 720w, /surface.webp 1360w"
            sizes="(max-width: 660px) 96vw, 620px"
          />
        )}
        <svg viewBox="0 0 680 445" aria-hidden="true" className="grid">
          <defs>
            <pattern
              id="plus"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path d="M22 24h4m-2 -2v4" stroke="currentColor" opacity=".27" />
            </pattern>
          </defs>
          <rect width="680" height="445" fill="url(#plus)" />
          <g fill="none" stroke="currentColor" strokeWidth=".85" opacity=".55">
            <path
              d="M22 193v123l176 96 456-83m-456 83v-21"
              strokeDasharray="3 4"
            />
            <path d="M16 216h12m-6 -6v12m169 190h14m-7-7v14m448-90h14m-7-7v14" />
          </g>
          <g fill="currentColor" fontFamily="monospace" fontSize="12">
            <text x="7" y="200">
              Z
            </text>
            <text x="163" y="417">
              Y
            </text>
            <text x="662" y="346">
              X
            </text>
          </g>
        </svg>
        <canvas
          ref={ref}
          width={1360}
          height={890}
          role="img"
          aria-label="A mathematical surface sampled as a field of teal points"
        >
          Teal peaks formed from a grid of points.
        </canvas>
      </div>
      <figcaption>
        <span className="mono">
          FIG. 0{mode + 1} <i />{" "}
          {["Data terrain", "Wave field", "Radial pulse"][mode]}
        </span>
        <div>
          <button
            aria-label={playing ? "Pause terrain" : "Play terrain"}
            title={playing ? "Pause" : "Play"}
            onClick={() => {
              activate(true);
              setPlaying(!playing);
            }}
          >
            {playing ? (
              <Pause size={14} fill="currentColor" />
            ) : (
              <Play size={14} />
            )}
          </button>
          <button
            aria-label="Next surface"
            title="Next surface"
            onClick={() => {
              activate(true);
              setMode((mode + 1) % 3);
            }}
          >
            <RefreshCw size={15} />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
