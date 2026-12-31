import { MapPin } from "lucide-react";
import { wedding, formatFunctionDate, formatFunctionTime, mapLink } from "@/config/wedding";
import { JourneySection, SectionHeading } from "./journey-section";

export function Functions() {
  return (
    <JourneySection id="functions" aria-labelledby="functions-heading">
      <SectionHeading id="functions-heading">The celebration timetable</SectionHeading>
      <p className="mt-2 text-center text-sm text-ivory-shade">
        Four stops. Countless reasons to celebrate.
      </p>
      <div className="paper-shadow mt-5 w-full max-w-3xl overflow-hidden rounded-lg border-2 border-marigold/70 bg-midnight-deep md:mt-8">
        <div className="flex justify-between gap-2 bg-marigold px-4 py-2 text-xs font-bold tracking-widest text-midnight-deep md:px-6">
          <span>{wedding.title.toUpperCase()}</span>
          <span>ALL TIMES · IST</span>
        </div>
        <ol className="divide-y divide-ivory/15">
          {wedding.functions.map((event, i) => (
            <li
              key={event.id}
              className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 px-4 py-3 md:grid-cols-[minmax(0,1fr)_8rem_12rem] md:px-6 md:py-5"
            >
              <div className="min-w-0">
                <p className="text-xs tracking-widest text-peacock-soft">STOP 0{i + 1}</p>
                <h3 className="font-display text-2xl leading-tight text-marigold md:text-3xl">
                  {event.name}{" "}
                  <span lang="hi" className="ml-2 text-base text-ivory-shade">
                    {event.nameHindi}
                  </span>
                </h3>
                <p className="mt-1 text-sm text-ivory-shade">{event.note}</p>
              </div>
              <div className="text-right md:text-left">
                <p className="text-base font-bold tabular-nums">
                  {formatFunctionDate(event.startsAt)}
                </p>
                <time dateTime={event.startsAt} className="text-sm text-marigold-light">
                  {formatFunctionTime(event.startsAt)}
                </time>
              </div>
              <a
                href={mapLink(event.mapQuery)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Map for ${event.name}`}
                className="col-span-2 flex min-h-9 items-center gap-2 text-sm text-ivory underline decoration-peacock-soft underline-offset-4 outline-marigold hover:text-marigold focus-visible:outline-2 md:col-span-1"
              >
                <MapPin className="size-4 shrink-0" />
                <span>{event.venue}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-3 text-center text-xs text-ivory-shade">
        Sample dates & venues. Map links show the city until the venues are confirmed.
      </p>
    </JourneySection>
  );
}
