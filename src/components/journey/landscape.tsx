import { cn } from "@/lib/utils";

const TILE_W = 1200;
const TILE_H = 400;
const TILE_COUNT = 5;

type Wave = readonly [amplitude: number, cycles: number, phase: number];

/** Height of a hill at x. Whole cycles only, so each tile meets the next without a seam. */
const heightAt = (x: number, base: number, waves: readonly Wave[]) =>
  Math.round(
    (base +
      waves.reduce(
        (sum, [amplitude, cycles, phase]) =>
          sum + amplitude * Math.sin((2 * Math.PI * cycles * x) / TILE_W + phase),
        0,
      )) *
      10,
  ) / 10;

const hillPath = (base: number, waves: readonly Wave[]) => {
  const points: string[] = [];
  for (let x = 0; x <= TILE_W; x += 20) points.push(`L${x} ${heightAt(x, base, waves)}`);
  return `M0 ${TILE_H + 10} ${points.join(" ")} L${TILE_W} ${TILE_H + 10}Z`;
};

type LayerProps = {
  id: string;
  rate: number;
  base: number;
  waves: readonly Wave[];
  fill: string;
  edge: string;
  className?: string;
  children?: (y: (x: number) => number) => React.ReactNode;
};

function HillLayer({ id, rate, base, waves, fill, edge, className, children }: LayerProps) {
  const path = hillPath(base, waves);
  return (
    <svg
      data-rate={rate}
      data-tiles={TILE_COUNT}
      viewBox={`0 0 ${TILE_W * TILE_COUNT} ${TILE_H}`}
      className={cn("absolute bottom-0 left-0 w-auto max-w-none will-change-transform", className)}
    >
      <defs>
        <g id={id}>
          {children?.((x) => heightAt(x, base, waves))}
          <path d={path} className={edge} transform="translate(0 -5)" />
          <path d={path} className={fill} />
        </g>
      </defs>
      {Array.from({ length: TILE_COUNT }, (_, i) => (
        <use key={i} href={`#${id}`} x={i * TILE_W} />
      ))}
    </svg>
  );
}

/** Domed pavilion seen on Rajasthani forts and lake palaces. */
function Chhatri({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-24 0h48v-6h-48zM-20-6h5v-26h-5zM-2.5-6h5v-26h-5zM15-6h5v-26h-5z" />
      <path d="M-28-32h56l-5-7h-46z" />
      <path d="M-21-39c-3-18 10-24 21-35 11 11 24 17 21 35z" />
      <path d="M-1.5-88h3v16h-3z" />
      <circle cy="-88" r="3" />
    </g>
  );
}

const archWindow = (x: number, y: number) => `M${x} ${y}v-13q0-7 6-11q6 4 6 11v13z`;

function Fort({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="fill-midnight-mist">
        <path d="M-170 40v-74h12v-9h12v9h12v-9h12v9h12v-9h12v9h220v-9h12v9h12v-9h12v9h12v-9h12v9h12v74z" />
        <path d="M-90-30v-46h180v46z" />
        <Chhatri x={-66} y={-74} />
        <Chhatri x={0} y={-74} scale={1.5} />
        <Chhatri x={66} y={-74} />
        <Chhatri x={-150} y={-36} scale={0.8} />
        <Chhatri x={174} y={-36} scale={0.8} />
      </g>
      <path
        className="fill-marigold"
        d={[-72, -44, -6, 32, 60].map((wx) => archWindow(wx, -40)).join("")}
      />
      <path
        className="fill-marigold-deep"
        d={[-140, -100, 100, 140].map((wx) => archWindow(wx, 8)).join("")}
      />
    </g>
  );
}

function LakePalace({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="fill-peacock-soft">
        <path d="M-120 40v-80h240v80zM-60-38v-40h120v40z" />
        <Chhatri x={-104} y={-38} scale={0.9} />
        <Chhatri x={104} y={-38} scale={0.9} />
        <Chhatri x={-46} y={-76} scale={0.8} />
        <Chhatri x={46} y={-76} scale={0.8} />
        <Chhatri x={0} y={-76} scale={1.25} />
      </g>
      <path
        className="fill-marigold-light"
        d={
          [-104, -76, -48, -6, 36, 64, 92].map((wx) => archWindow(wx, -4)).join("") +
          [-42, -6, 30].map((wx) => archWindow(wx, -46)).join("")
        }
      />
    </g>
  );
}

function Palm({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-5 12C-3-30 2-62 12-96l7 2C10-60 5-30 6 12z" />
      <path d="M15-98c-22-20-44-12-52 8 18-8 34-10 52-8zM15-98c-10-28-32-34-50-24 20 2 36 10 50 24zM15-98c2-28 22-40 42-34-18 6-32 16-42 34zM15-98c18-20 44-14 54 6-18-8-36-10-54-6zM15-98c-14 6-26 22-24 42 8-16 14-28 24-42zM15-98c16 4 32 20 30 44-8-18-18-32-30-44z" />
    </g>
  );
}

function Tree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-4 10v-40h8v40z" />
      <circle cy="-52" r="27" />
      <circle cx="-22" cy="-38" r="19" />
      <circle cx="22" cy="-38" r="19" />
    </g>
  );
}

/** Seeded so the server and the browser draw the same sky. */
const STARS = (() => {
  let seed = 2611;
  const next = () => {
    seed = (seed * 16807) % 2147483647;
    return seed % 1000;
  };
  return Array.from({ length: 70 }, (_, i) => ({
    x: next() / 10,
    y: next() / 14,
    size: 1.5 + (next() % 3),
    twinkles: i % 3 === 0,
    delay: (next() % 40) / 10,
  }));
})();

export function Sky() {
  return (
    <div className="absolute inset-0 bg-linear-to-b from-midnight-deep via-midnight via-45% to-peacock-deep">
      {STARS.map((star, i) => (
        <span
          key={i}
          className={cn(
            "absolute rounded-full bg-ivory",
            star.twinkles ? "animate-twinkle" : "opacity-60",
          )}
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            animationDelay: `-${star.delay}s`,
          }}
        />
      ))}
      <svg
        viewBox="0 0 200 200"
        className="absolute top-[46%] right-[-12%] w-56 lg:top-[9%] lg:right-[9%] lg:w-80"
      >
        <circle cx="100" cy="100" r="98" className="fill-midnight-soft opacity-40" />
        <circle cx="100" cy="100" r="74" className="fill-midnight-soft opacity-70" />
        <circle cx="100" cy="100" r="52" className="fill-midnight-mist opacity-60" />
        <path d="M118 60a42 42 0 1 0 22 58a34 34 0 1 1-22-58z" className="fill-ivory" />
      </svg>
    </div>
  );
}

const HILL_HEIGHT = "h-[max(44svh,17rem)]";

export function DistantHills() {
  return (
    <>
      <HillLayer
        id="hills-far"
        rate={0.05}
        base={215}
        waves={[
          [34, 1, 0.4],
          [20, 3, 1.2],
          [7, 7, 0],
        ]}
        fill="fill-midnight-soft"
        edge="fill-midnight-mist"
        className={HILL_HEIGHT}
      >
        {(y) => <Fort x={300} y={y(300)} />}
      </HillLayer>
      <HillLayer
        id="hills-mid"
        rate={0.14}
        base={262}
        waves={[
          [24, 2, 2.4],
          [14, 3, 0.3],
        ]}
        fill="fill-peacock"
        edge="fill-peacock-soft"
        className={HILL_HEIGHT}
      >
        {(y) => (
          <>
            <LakePalace x={820} y={y(820)} />
            <g className="fill-peacock">
              <Tree x={180} y={y(180)} />
              <Tree x={228} y={y(228)} scale={0.7} />
              <Tree x={560} y={y(560)} scale={0.9} />
            </g>
          </>
        )}
      </HillLayer>
      <HillLayer
        id="hills-near"
        rate={0.3}
        base={312}
        waves={[
          [18, 2, 0.2],
          [10, 5, 1.4],
        ]}
        fill="fill-peacock-deep"
        edge="fill-peacock"
        className={HILL_HEIGHT}
      >
        {(y) => (
          <g className="fill-peacock-deep">
            <Palm x={120} y={y(120)} />
            <Palm x={172} y={y(172)} scale={0.75} />
            <Palm x={640} y={y(640)} scale={0.9} />
            <Tree x={700} y={y(700)} scale={0.8} />
            <Palm x={1040} y={y(1040)} scale={1.1} />
          </g>
        )}
      </HillLayer>
    </>
  );
}

/** Opaque hill in front of the page: sections rise from behind it like a paper pop-up. */
export function Embankment() {
  return (
    <HillLayer
      id="embankment"
      rate={0.6}
      base={62}
      waves={[
        [22, 2, 0.8],
        [12, 5, 0],
      ]}
      fill="fill-midnight"
      edge="fill-peacock"
      className="h-(--train-zone)"
    />
  );
}

export function Track() {
  return (
    <div className="absolute inset-x-0 bottom-0 h-(--track-h) overflow-hidden bg-midnight-deep">
      <svg
        data-rate={1}
        data-tiles={100}
        viewBox="0 0 4000 32"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 h-full w-[4000px] max-w-none will-change-transform"
      >
        <defs>
          <pattern id="sleepers" width="40" height="32" patternUnits="userSpaceOnUse">
            <rect
              x="8"
              y="6"
              width="22"
              height="7"
              rx="1.5"
              className="fill-marigold-deep opacity-70"
            />
          </pattern>
        </defs>
        <rect width="4000" height="32" fill="url(#sleepers)" />
      </svg>
      <div className="absolute inset-x-0 top-0 h-1.5 bg-ivory-shade" />
    </div>
  );
}
