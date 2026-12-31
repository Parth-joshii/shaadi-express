import { useState } from "react";
import { wedding, weddingDate, weddingDay, weddingTime } from "@/config/wedding";
import { Garland } from "@/components/journey/train";
import { cn } from "@/lib/utils";
import { JourneySection } from "./journey-section";

const TEAR_MS = 1000;

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-midnight-mist">{label}</dt>
      <dd className="text-base leading-tight font-bold tabular-nums md:text-lg">{value}</dd>
    </div>
  );
}

export function BoardingPass({ onBoard, onTear }: { onBoard: () => void; onTear?: () => void }) {
  const [torn, setTorn] = useState(false);
  const { ticket, venue, bride, groom } = wedding;

  const board = () => {
    setTorn(true);
    onTear?.();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(onBoard, reduced ? 0 : TEAR_MS);
  };

  const half = "paper-shadow transition-transform duration-1000 ease-[cubic-bezier(0.3,1.3,0.5,1)]";

  return (
    <JourneySection id="boarding" aria-label="Boarding pass">
      <div className="flex w-full max-w-sm flex-col text-card-foreground md:max-w-4xl md:flex-row">
        <div
          className={cn(
            half,
            "md:flex-1",
            torn && "-translate-y-2 -rotate-3 md:-translate-x-5 md:translate-y-0 md:-rotate-2",
          )}
        >
          <div className="ticket-main h-full">
            <div className="h-full rounded-t-xl bg-card md:rounded-l-xl md:rounded-tr-none">
              <header className="relative overflow-hidden rounded-t-xl bg-peacock px-5 pt-5 pb-2.5 text-ivory md:rounded-tr-none md:px-8 md:pt-7 md:pb-4">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 684 18"
                  className="absolute top-0 left-0 h-4 w-auto max-w-none md:h-5"
                >
                  <Garland loops={18} drop={10} />
                </svg>
                <div className="flex items-baseline justify-between gap-3">
                  <h1 className="font-display text-[min(1.5rem,6vw)] leading-tight md:text-4xl">
                    {wedding.title}
                  </h1>
                  <p
                    lang="hi"
                    className="shrink-0 font-display text-sm text-marigold-light md:text-xl"
                  >
                    {wedding.titleHindi}
                  </p>
                </div>
              </header>

              <div className="px-5 pt-3 pb-3 md:px-8 md:pt-6 md:pb-7">
                <p className="text-center font-display text-[min(2.6rem,10.6vw)] leading-none md:text-left md:text-5xl lg:text-7xl">
                  {bride.name} <span className="text-marigold-deep">&amp;</span> {groom.name}
                </p>
                <p className="mt-2 text-center text-[0.95rem] leading-snug text-pretty text-midnight-soft md:mt-4 md:text-left md:text-lg">
                  {ticket.invitation}
                </p>

                <div className="mt-3 grid grid-cols-[auto_minmax(2rem,1fr)_auto] items-end gap-2.5 md:mt-6">
                  <div>
                    <p className="text-xs text-midnight-mist">From</p>
                    <p className="font-display text-lg leading-tight md:text-2xl">{ticket.from}</p>
                  </div>
                  <div aria-hidden="true" className="mb-2.5 flex items-center text-marigold-deep">
                    <span className="size-2 rounded-full border-2 border-current" />
                    <span className="flex-1 border-t-2 border-dashed border-current" />
                    <span className="size-2 rounded-full bg-current" />
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-midnight-mist">To</p>
                    <p className="font-display text-lg leading-tight md:text-2xl">{venue.city}</p>
                  </div>
                </div>

                <dl className="mt-3 grid grid-cols-[1fr_auto_auto] gap-x-5 border-t border-midnight/15 pt-2.5 md:mt-5 md:pt-4">
                  <Detail label={weddingDay} value={weddingDate} />
                  <Detail label="Departs" value={weddingTime} />
                  <Detail label="Seat" value={ticket.seat} />
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div
          className={cn(
            half,
            "md:w-60",
            torn && "translate-y-3 rotate-2 md:translate-x-5 md:translate-y-4 md:rotate-6",
          )}
        >
          <div className="ticket-stub h-full">
            <div className="flex h-full items-center justify-between gap-4 rounded-b-xl bg-ivory-shade px-5 py-3.5 md:flex-col md:justify-center md:gap-6 md:short:justify-start md:short:pt-6 md:rounded-r-xl md:rounded-bl-none md:px-6">
              <div className="md:text-center">
                <p className="text-xs text-midnight-mist md:text-sm">Train number</p>
                <p className="font-display text-xl leading-tight tabular-nums md:text-3xl">
                  {ticket.trainNumber}
                </p>
                <p className="text-sm leading-tight md:mt-1 md:text-base">Coach {ticket.coach}</p>
              </div>
              {torn ? (
                <p className="-rotate-6 rounded-md border-3 border-peacock px-4 py-1.5 font-display text-xl text-peacock">
                  Boarded
                </p>
              ) : (
                <button
                  type="button"
                  onClick={board}
                  className="min-h-13 min-w-36 cursor-pointer rounded-md bg-midnight px-8 font-display text-2xl text-marigold shadow-[0_4px_0_var(--marigold-deep)] transition-[translate,box-shadow] outline-offset-4 outline-peacock hover:-translate-y-0.5 focus-visible:outline-3 active:translate-y-1 active:shadow-none md:w-full"
                >
                  Board
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </JourneySection>
  );
}
