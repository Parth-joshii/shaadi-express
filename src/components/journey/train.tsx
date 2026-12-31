import { cn } from "@/lib/utils";

export function Wheel({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const spoke = r * 0.72;
  const diagonal = spoke * 0.707;
  return (
    <g className="wheel">
      <circle cx={cx} cy={cy} r={r} className="fill-ivory-shade" />
      <circle cx={cx} cy={cy} r={r * 0.76} className="fill-midnight-soft" />
      <path
        d={`M${cx - spoke} ${cy}h${spoke * 2}M${cx} ${cy - spoke}v${spoke * 2}M${cx - diagonal} ${cy - diagonal}l${diagonal * 2} ${diagonal * 2}M${cx + diagonal} ${cy - diagonal}l${-diagonal * 2} ${diagonal * 2}`}
        className="stroke-ivory-shade"
        strokeWidth={r * 0.13}
      />
      <circle cx={cx} cy={cy} r={r * 0.3} className="fill-marigold" />
    </g>
  );
}

/** Scalloped string of marigolds, `loops` swags wide. */
export function Garland({
  x = 0,
  y = 0,
  loop = 38,
  loops = 6,
  drop = 9,
}: {
  x?: number;
  y?: number;
  loop?: number;
  loops?: number;
  drop?: number;
}) {
  const beads = 6;
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: loops * beads + 1 }, (_, i) => {
        const t = (i % beads) / beads;
        return (
          <circle
            key={i}
            cx={Math.round(((i * loop) / beads) * 10) / 10}
            cy={Math.round(4 * drop * t * (1 - t) * 10) / 10}
            r={i % beads === 0 ? 4 : 3}
            className={i % 2 ? "fill-marigold-deep" : "fill-marigold"}
          />
        );
      })}
    </g>
  );
}

function Engine() {
  return (
    <svg
      viewBox="0 0 230 120"
      className="animate-sway h-full w-auto shrink-0 overflow-visible"
      style={{ animationDelay: "-0.4s" }}
    >
      <path d="M200 50L520 6v96z" className="fill-marigold-light opacity-15" />
      {[0, 1, 2, 3].map((i) => (
        <circle
          key={i}
          cx="168"
          cy="0"
          r="17"
          className="animate-smoke fill-ivory"
          style={{ animationDelay: `${i * 1.1}s` }}
        />
      ))}
      <path d="M8 28h64v66H8z" className="fill-peacock" />
      <path d="M0 20q0-8 8-8h64q8 0 8 8v9H0z" className="fill-ivory" />
      <path d="M20 66V48q0-9 13-15 13 6 13 15v18z" className="fill-marigold-light" />
      <path d="M70 44h108v48H70z" className="fill-peacock-soft" />
      <path d="M90 44h5v48h-5zM122 44h5v48h-5zM152 44h5v48h-5z" className="fill-marigold" />
      <path d="M98 44c0-14 5-20 11-24 6 4 11 10 11 24z" className="fill-marigold" />
      <path d="M160 44V26l-7-14h30l-7 14v18z" className="fill-midnight-mist" />
      <path d="M150 6h36v8h-36z" className="fill-ivory" />
      <path d="M176 38h14q10 0 10 12v44h-24z" className="fill-midnight-mist" />
      <circle cx="200" cy="50" r="8" className="fill-ivory" />
      <circle cx="201" cy="50" r="5" className="fill-marigold" />
      <path d="M2 88h206v8H2z" className="fill-marigold" />
      <path d="M190 96h16l20 22h-36z" className="fill-marigold-deep" />
      <path d="M197 96l10 22M190 104h22" className="stroke-midnight" strokeWidth="2" />
      <Garland x={99} y={62} loop={26} loops={3} drop={10} />
      <Wheel cx={36} cy={102} r={17} />
      <Wheel cx={78} cy={102} r={17} />
      <Wheel cx={124} cy={108} r={11.5} />
      <Wheel cx={160} cy={108} r={11.5} />
      <path d="M36 101h44v4H36z" className="fill-ivory" />
    </svg>
  );
}

function Coach({ index }: { index: number }) {
  const ivory = index % 2 === 1;
  return (
    <svg
      viewBox="0 0 240 120"
      className="animate-sway h-full w-auto shrink-0 overflow-visible"
      style={{ animationDelay: `-${(index * 0.7) % 2.6}s` }}
    >
      <path d="M-6 90h252v6H-6z" className="fill-midnight-mist" />
      <path d="M6 24h228v70H6z" className={ivory ? "fill-ivory" : "fill-peacock"} />
      <path
        d="M2 26q2-16 20-16h196q18 0 20 16z"
        className={ivory ? "fill-peacock-soft" : "fill-ivory"}
      />
      <path d="M6 74h228v8H6z" className="fill-marigold" />
      <path
        d={[20, 63, 106, 149, 192].map((x) => `M${x} 68V48q0-8 14-13 14 5 14 13v20z`).join("")}
        className="fill-midnight"
      />
      <path
        d={[23, 66, 109, 152, 195].map((x) => `M${x} 66V49q0-6 11-10 11 4 11 10v17z`).join("")}
        className="fill-marigold-light"
      />
      <Garland x={6} y={28} loop={38} loops={6} drop={7} />
      <path d="M30 94h62v6H30zM148 94h62v6h-62z" className="fill-midnight-soft" />
      <Wheel cx={44} cy={108} r={11.5} />
      <Wheel cx={78} cy={108} r={11.5} />
      <Wheel cx={162} cy={108} r={11.5} />
      <Wheel cx={196} cy={108} r={11.5} />
    </svg>
  );
}

export function Train({ className }: { className?: string }) {
  return (
    <div className={cn("flex h-(--train-h) justify-end", className)}>
      {Array.from({ length: 9 }, (_, i) => (
        <Coach key={i} index={i} />
      ))}
      <Engine />
    </div>
  );
}
