import { useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";
import track from "@/assets/shaadi-express.mp3.asset.json";
import { wedding } from "@/config/wedding";
import { travelTo } from "@/lib/travel";
import { cn } from "@/lib/utils";

function MusicButton() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const element = audio.current;
    if (!element) return;
    if (playing) {
      element.pause();
      return;
    }
    element.volume = 0.5;
    element.play().catch(() => setPlaying(false));
  };

  return (
    <>
      <audio
        ref={audio}
        src={track.url}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label="Music"
        className={cn(
          "flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-md px-3 text-sm font-medium transition-colors",
          "outline-offset-2 outline-marigold focus-visible:outline-2",
          playing ? "bg-marigold text-midnight-deep" : "bg-midnight-soft text-ivory",
        )}
      >
        {playing ? <Music className="size-4" /> : <VolumeX className="size-4" />}
        <span aria-hidden="true">{playing ? "On" : "Off"}</span>
      </button>
    </>
  );
}

export function TopBar({ active, boarded }: { active: number; boarded: boolean }) {
  const { stations } = wedding;

  return (
    <div className="fixed inset-x-0 top-0 z-30 flex h-(--topbar-h) items-center justify-between gap-2 bg-linear-to-b from-midnight-deep from-55% to-transparent pr-3 pl-2 md:px-8">
      <nav
        aria-label="Stations"
        className={cn(
          "min-w-0 flex-1 overflow-x-auto transition-opacity duration-700 [scrollbar-width:none]",
          boarded ? "opacity-100" : "invisible opacity-0",
        )}
      >
        <ol className="flex w-max">
          {stations.map((station, i) => (
            <li key={station.id} className="relative">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-[0.9rem] right-1/2 h-0.5 w-full transition-colors duration-500",
                    i <= active ? "bg-marigold" : "bg-midnight-mist",
                  )}
                />
              )}
              <button
                type="button"
                onClick={() => travelTo(station.id)}
                aria-current={i === active ? "location" : undefined}
                className="relative flex h-11 w-12 cursor-pointer flex-col items-center gap-1 rounded-md pt-2 text-[0.65rem] leading-none text-ivory outline-marigold focus-visible:outline-2 md:w-24 md:text-sm"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-3.5 rounded-full border-2 transition-colors duration-500",
                    i <= active ? "border-marigold" : "border-midnight-mist",
                    i === active ? "bg-marigold" : "bg-midnight-deep",
                  )}
                />
                {station.label}
              </button>
            </li>
          ))}
        </ol>
      </nav>
      <MusicButton />
    </div>
  );
}
