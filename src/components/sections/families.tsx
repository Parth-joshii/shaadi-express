import { wedding, type Family } from "@/config/wedding";
import { useSeen } from "@/hooks/use-seen";
import { cn } from "@/lib/utils";
import { JourneySection, SectionHeading } from "./journey-section";

function Signboard({
  family,
  flipped,
  delay,
}: {
  family: Family;
  flipped: boolean;
  delay: number;
}) {
  const face =
    "board-face flex flex-col items-center justify-center rounded-md bg-marigold p-1.5 text-midnight-deep shadow-[0_5px_0_var(--marigold-deep)]";
  const inner =
    "flex h-full w-full flex-col items-center justify-center rounded-sm border-2 border-midnight-deep px-4 py-2.5 text-center md:px-6 md:py-7";

  return (
    <div className="relative w-full">
      <div
        aria-hidden="true"
        className="absolute inset-y-[-1rem] right-[14%] left-[14%] border-x-8 border-ivory-shade"
      />
      <div className="board-scene relative">
        <div
          className={cn("board-flip grid", flipped && "[transform:rotateX(180deg)]")}
          style={{ transitionDelay: `${delay}ms` }}
        >
          <div className={face} aria-hidden="true">
            <div className={inner}>
              <p lang="hi" className="font-display text-4xl leading-tight md:text-6xl">
                {family.sideHindi}
              </p>
              <p className="text-xl font-bold md:text-2xl">{family.side}</p>
            </div>
          </div>
          <div className={cn(face, "[transform:rotateX(180deg)]")}>
            <div className={inner}>
              <p className="text-sm leading-tight font-medium">
                {family.side}, from {family.hometown}
              </p>
              <h3 className="mt-0.5 font-display text-[1.7rem] leading-tight md:mt-2 md:text-4xl">
                {family.name}
              </h3>
              <p lang="hi" className="font-display text-base leading-tight md:text-xl">
                {family.nameHindi}
              </p>
              <p className="mt-1.5 text-lg leading-tight font-bold md:mt-4 md:text-xl">
                {family.parents}
              </p>
              <p className="mt-0.5 text-sm leading-snug text-balance md:mt-2 md:text-base">
                {family.blessings}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Families() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.35);

  return (
    <JourneySection id="families" aria-labelledby="families-heading">
      <SectionHeading id="families-heading">Two families, one platform</SectionHeading>
      <div
        ref={ref}
        className="mt-6 grid w-full max-w-sm gap-6 md:mt-12 md:max-w-4xl md:grid-cols-2 md:gap-10"
      >
        {wedding.families.map((family, i) => (
          <Signboard key={family.name} family={family} flipped={seen} delay={900 + i * 600} />
        ))}
      </div>
    </JourneySection>
  );
}
