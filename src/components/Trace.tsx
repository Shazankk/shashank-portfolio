import { useEffect, useRef, useState, type RefObject } from 'react';

type Geometry = {
  width: number;
  height: number;
  path: string;
  xs: number[];
  lengths: number[];
  events: { x: number; y: number; label: string }[];
};

const STEP = 4;

// Deterministic "sensor" signal: a few incommensurate sines read like real telemetry drift.
const drift = (y: number) =>
  0.5 * Math.sin(y * 0.019) +
  0.28 * Math.sin(y * 0.053 + 1.3) +
  0.14 * Math.sin(y * 0.127 + 0.4) +
  0.08 * Math.sin(y * 0.31 + 2.1);

// A damped ring after each event, like a recorder pen catching a step change.
const burst = (d: number) => (d < 0 || d > 140 ? 0 : Math.exp(-d / 34) * Math.sin(d * 0.3));

function build(host: HTMLElement, width: number): Geometry {
  const top = host.getBoundingClientRect().top;
  const height = host.scrollHeight;
  const narrow = width < 100;
  const centre = width * (narrow ? 0.42 : 0.62);
  const amp = narrow ? width * 0.1 : Math.min(width * 0.14, 22);
  const kick = narrow ? width * 0.22 : Math.min(width * 0.36, 48);

  const anchors = Array.from(host.querySelectorAll<HTMLElement>('[data-event]')).map((el) => ({
    y: el.getBoundingClientRect().top - top + 18,
    label: el.dataset.event ?? '',
  }));

  const xAt = (y: number) =>
    centre + amp * drift(y) + anchors.reduce((sum, a) => sum + kick * burst(y - a.y), 0);

  const xs: number[] = [];
  const lengths: number[] = [];
  let d = '';
  let total = 0;
  for (let i = 0, y = 0; y <= height; i++, y += STEP) {
    const x = xAt(y);
    if (i > 0) total += Math.hypot(x - xs[i - 1], STEP);
    xs.push(x);
    lengths.push(total);
    d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y}`;
  }
  return {
    width,
    height,
    path: d,
    xs,
    lengths: lengths.map((l) => l / total),
    events: anchors.map((a) => ({ ...a, x: xAt(a.y) })),
  };
}

export default function Trace({ host }: { host: RefObject<HTMLElement | null> }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const penRef = useRef<SVGCircleElement>(null);
  const [geo, setGeo] = useState<Geometry | null>(null);
  const [reached, setReached] = useState(-1);
  const [entering, setEntering] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setEntering(false), 1700);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const el = host.current;
    const svg = svgRef.current;
    if (!el || !svg) return;
    const measure = () => setGeo(build(el, svg.clientWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [host]);

  useEffect(() => {
    const el = host.current;
    const path = pathRef.current;
    const pen = penRef.current;
    if (!geo || !el || !path || !pen) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const y = still
        ? geo.height
        : Math.max(0, Math.min(geo.height, window.innerHeight * 0.62 - rect.top));
      const i = Math.min(geo.xs.length - 1, Math.floor(y / STEP));
      path.style.strokeDashoffset = String(1 - geo.lengths[i]);
      pen.setAttribute('cx', geo.xs[i].toFixed(1));
      pen.setAttribute('cy', String(i * STEP));
      setReached(geo.events.filter((e) => e.y <= y).length - 1);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [geo, host]);

  return (
    <svg
      ref={svgRef}
      className={entering ? 'trace is-entering' : 'trace'}
      aria-hidden="true"
      viewBox={geo ? `0 0 ${geo.width} ${geo.height}` : undefined}
      height={geo?.height}
    >
      {geo && (
        <>
          <path ref={pathRef} className="trace-line" d={geo.path} pathLength={1} />
          {geo.events.map((e, i) => (
            <g key={e.label} className={i <= reached ? 'trace-event is-reached' : 'trace-event'}>
              <line x1={e.x + 6} x2={geo.width} y1={e.y} y2={e.y} />
              <circle cx={e.x} cy={e.y} r={4.5} />
            </g>
          ))}
          <circle ref={penRef} className="trace-pen" r={3.5} />
        </>
      )}
    </svg>
  );
}
