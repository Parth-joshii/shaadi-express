import { wedding, type Person } from "@/config/wedding";
import { BridePortrait, GroomPortrait } from "@/components/journey/portraits";
import { Garland } from "@/components/journey/train";
import { useSeen } from "@/hooks/use-seen";
import { cn } from "@/lib/utils";
import { JourneySection, SectionHeading } from "./journey-section";

const ARCH = "M14 262V112C14 66 62 62 100 14c38 48 86 52 86 98v150z";

function CoachWindow({
  person,
  portrait,
  lit,
  delay,
}: {
  person: Person;
  portrait: React.ReactNode;
  lit: boolean;
  delay: number;
}) {
  const clip = `window-${person.name}`;
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center lg:flex-row lg:gap-6">
      <svg
        viewBox="0 0 200 270"
        role="img"
        aria-label={person.photo ? `Photo of ${person.name}` : `Illustration of ${person.name}`}
        className="h-auto w-full max-w-[10.5rem] short:max-w-[8.75rem] md:max-w-60 lg:w-44 lg:shrink-0 lg:tall:w-56"
      >
        <defs>
          <clipPath id={clip}>
            <path d={ARCH} />
          </clipPath>
        </defs>
        <path d="M4 268V110C4 56 56 56 100 0c44 56 96 56 96 110v158z" className="fill-ivory" />
        <g clipPath={`url(#${clip})`}>
          <path d="M0 0h200v270H0z" className="fill-marigold-light" />
          <circle cx="100" cy="124" r="86" className="fill-ivory opacity-60" />
          {person.photo ? (
            <image
              href={person.photo}
              width="200"
              height="270"
              preserveAspectRatio="xMidYMid slice"
            />
          ) : (
            portrait
          )}
          <path
            d="M0 0h200v270H0z"
            className={cn("fill-midnight-deep", lit && "animate-lamp-on")}
            style={{ animationDelay: `${delay}ms` }}
          />
          <g
            className={cn(
              "transition-transform duration-1000 ease-in-out",
              lit ? "-translate-y-[215px]" : "translate-y-0",
            )}
            style={{ transitionDelay: `${delay + 350}ms` }}
          >
            {Array.from({ length: 20 }, (_, i) => (
              <path key={i} d={`M0 ${i * 13}h200v10H0z`} className="fill-peacock-deep" />
            ))}
            <path d="M0 258h200v8H0z" className="fill-marigold" />
          </g>
        </g>
        <path d="M0 260h200v10H0z" className="fill-marigold" />
      </svg>

      <div
        className={cn(
          "mt-2 text-center lg:mt-0 lg:text-left transition-[opacity,translate] duration-700",
          lit ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
        )}
        style={{ transitionDelay: `${delay + 900}ms` }}
      >
        <h3 className="font-display text-3xl leading-none text-ivory md:text-5xl">{person.name}</h3>
        <p
          lang="hi"
          className="mt-1 font-display text-base leading-tight text-marigold-light md:text-xl"
        >
          {person.nameHindi}
        </p>
        <p className="mt-1.5 max-w-[17rem] text-sm leading-snug text-pretty text-ivory md:mt-3 md:text-base">
          {person.intro}
        </p>
      </div>
    </div>
  );
}

export function Couple() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.35);

  return (
    <JourneySection id="couple" aria-labelledby="couple-heading">
      <SectionHeading id="couple-heading">Meet your fellow travellers</SectionHeading>

      <div
        ref={ref}
        className="mt-3 -mx-5 self-stretch md:mx-auto md:mt-6 md:w-full md:max-w-3xl lg:max-w-5xl"
      >
        <div className="animate-sway paper-shadow [animation-duration:5s]">
          <div className="h-5 bg-ivory md:h-7 md:rounded-t-[2.5rem]" />
          <div className="relative overflow-hidden bg-peacock px-4 pt-6 pb-4 md:rounded-b-lg md:px-12 md:pt-10 md:pb-7">
            <svg
              aria-hidden="true"
              viewBox="0 0 1140 20"
              className="absolute top-0.5 left-0 h-5 w-auto max-w-none md:h-6"
            >
              <Garland loops={30} drop={11} />
            </svg>
            <div className="flex justify-center gap-4 md:gap-10">
              <CoachWindow
                person={wedding.bride}
                portrait={<BridePortrait />}
                lit={seen}
                delay={200}
              />
              <CoachWindow
                person={wedding.groom}
                portrait={<GroomPortrait />}
                lit={seen}
                delay={1100}
              />
            </div>
          </div>
        </div>
      </div>
    </JourneySection>
  );
}
