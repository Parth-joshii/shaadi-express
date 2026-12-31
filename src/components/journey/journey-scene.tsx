import { wedding, type Station } from "@/config/wedding";
import { DistantHills, Embankment, Sky, Track } from "./landscape";
import { Train } from "./train";
import { useJourneyMotion } from "./use-journey-motion";

function StationStop({ station, index }: { station: Station; index: number }) {
  return (
    <svg
      viewBox="0 0 640 200"
      className="absolute bottom-0 h-full w-auto max-w-none -translate-x-1/2"
      style={{ left: `calc(50vw + ${index} * max(1400px, 150vw))` }}
    >
      {[0, 470].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M40 84h8v80h-8zM122 84h8v80h-8z" className="fill-peacock-soft" />
          <path d="M0 66l18-18h134l18 18v12H0z" className="fill-ivory" />
          <path d={`M0 78${"q5 12 10 0".repeat(17)}z`} className="fill-marigold" />
        </g>
      ))}
      <path d="M214 40h8v124h-8zM418 40h8v124h-8z" className="fill-ivory-shade" />
      <path d="M196 4h248v70H196z" className="fill-midnight-deep" />
      <path d="M200 8h240v62H200z" className="fill-marigold" />
      <path d="M205 13h230v52H205z" className="fill-none stroke-midnight" strokeWidth="1.5" />
      <text
        x="320"
        y="38"
        textAnchor="middle"
        className="fill-midnight-deep font-display text-[23px]"
      >
        {station.nameHindi}
      </text>
      <text x="320" y="58" textAnchor="middle" className="fill-midnight-deep text-[16px] font-bold">
        {station.name}
      </text>
      <path d="M-40 150h720v50H-40z" className="fill-ivory-shade" />
      <path d="M-40 150h720v7H-40z" className="fill-marigold-deep" />
    </svg>
  );
}

/** Fixed scenery. The back sits behind the page; the embankment, stations and train sit in front. */
export function JourneyScene({ onStation }: { onStation: (index: number) => void }) {
  const ref = useJourneyMotion(onStation);

  return (
    <div ref={ref} aria-hidden="true">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <Sky />
        <DistantHills />
      </div>
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 h-(--train-zone)">
        <div className="absolute inset-x-0 bottom-0 h-[calc(var(--train-zone)_+_4rem)] overflow-hidden">
          <Embankment />
          <div
            data-rate={1}
            className="absolute bottom-0 left-0 h-(--train-zone) will-change-transform"
          >
            {wedding.stations.map((station, i) => (
              <StationStop key={station.id} station={station} index={i} />
            ))}
          </div>
        </div>
        <Track />
        <Train className="absolute right-[7vw] bottom-[calc(var(--track-h)_-_0.3rem)]" />
      </div>
    </div>
  );
}
