import { MapPin, ArrowRight } from "lucide-react";
import { wedding, weddingDate, mapLink } from "@/config/wedding";
import { useSeen } from "@/hooks/use-seen";
import { travelTo } from "@/lib/travel";
import { JourneySection, SectionHeading } from "./journey-section";

function Palace() {
  return (
    <svg viewBox="0 0 600 250" className="w-full" aria-hidden="true">
      <path d="M0 240h600v10H0z" className="fill-marigold" />
      {[80, 180, 300, 420, 520].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i === 2 ? 25 : 65})`}>
          <path d="M-34 60h68v150h-68zM-40 55h80v8h-80z" className="fill-ivory" />
          <path d="M-32 55q-6-30 32-55 38 25 32 55zM-2-12h4v16h-4z" className="fill-marigold" />
          <path
            d="M-10 105V90q0-10 10-18 10 8 10 18v15zM-10 148v-15q0-10 10-18 10 8 10 18v15z"
            className="fill-peacock"
          />
        </g>
      ))}
      <path d="M55 185h490v55H55z" className="fill-ivory-shade" />
      <path d="M272 240v-38q0-20 28-35 28 15 28 35v38z" className="fill-peacock-deep" />
      {[100, 150, 200, 380, 430, 480].map((x) => (
        <path key={x} d={`M${x} 224v-15q0-9 9-15 9 6 9 15v15z`} className="fill-marigold-deep" />
      ))}
      <path
        d="M50 185q60 45 120 0t130 0 130 0 120 0"
        className="fill-none stroke-marigold"
        strokeWidth="5"
        strokeDasharray="1 9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Arrival() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.2);
  return (
    <JourneySection id="arrival" aria-labelledby="arrival-heading">
      <SectionHeading id="arrival-heading">{wedding.arrival.title}</SectionHeading>
      <div ref={ref} className="relative mt-3 w-full max-w-xl md:mt-6">
        <svg
          viewBox="0 0 600 200"
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 inset-x-0 w-full overflow-visible"
        >
          {[
            { x: 70, y: 60 },
            { x: 300, y: 5 },
            { x: 530, y: 70 },
          ].map((burst, i) => (
            <g
              key={i}
              transform={`translate(${burst.x} ${burst.y})`}
              className={seen ? "firework" : "opacity-0"}
              style={{ animationDelay: `${i * 0.65}s` }}
            >
              {Array.from({ length: 12 }, (_, j) => (
                <g key={j} transform={`rotate(${j * 30})`}>
                  <path
                    d="M0-24v-20"
                    className={i % 2 ? "stroke-ivory" : "stroke-marigold"}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle cy="-55" r="2" className="fill-peacock-soft" />
                </g>
              ))}
            </g>
          ))}
        </svg>
        <Palace />
      </div>
      <h3 className="mt-3 text-center font-display text-3xl text-marigold md:text-4xl">
        {wedding.venue.name}
      </h3>
      <p className="mt-1 text-center text-sm">{wedding.venue.address}</p>
      <p className="mt-1 text-center text-sm text-marigold-light">{weddingDate}</p>
      <p className="mt-4 max-w-md text-center text-base leading-snug text-ivory-shade">
        {wedding.arrival.invitation}
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <a
          href={mapLink(wedding.venue.mapQuery)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center gap-2 rounded-md border border-ivory/30 bg-midnight-deep px-4 text-sm outline-marigold focus-visible:outline-2"
        >
          <MapPin className="size-4" />
          Explore the area
        </a>
        <button
          type="button"
          onClick={() => travelTo("rsvp")}
          className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md bg-marigold px-5 font-bold text-midnight-deep outline-offset-4 outline-marigold focus-visible:outline-2"
        >
          Save your seat <ArrowRight className="size-4" />
        </button>
      </div>
    </JourneySection>
  );
}
