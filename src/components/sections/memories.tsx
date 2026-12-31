import { wedding } from "@/config/wedding";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { JourneySection, SectionHeading } from "./journey-section";
import { Expand } from "lucide-react";

export function Memories() {
  return (
    <JourneySection id="memories" aria-labelledby="memories-heading">
      <SectionHeading id="memories-heading">A coach full of memories</SectionHeading>
      <p className="mt-2 text-center text-sm text-ivory-shade">
        Little moments, treasured forever. Tap a window to look closer.
      </p>
      <div className="paper-shadow mt-5 w-full max-w-3xl rounded-t-[2rem] border-t-12 border-ivory bg-peacock px-4 py-5 md:mt-8 md:px-8 md:py-8">
        <div className="grid grid-cols-2 gap-4 md:gap-8">
          {wedding.memories.map((memory) => (
            <Dialog key={memory.title}>
              <div className="min-w-0 text-center">
                <DialogTrigger asChild>
                  <button
                    type="button"
                    aria-label={`Enlarge ${memory.title}`}
                    className="group relative block w-full cursor-pointer overflow-hidden rounded-t-[50%] rounded-b-lg border-5 border-ivory outline-offset-4 focus-visible:outline-2 focus-visible:outline-marigold"
                  >
                    <img
                      src={memory.photo}
                      alt={memory.alt}
                      width={880}
                      height={880}
                      loading="lazy"
                      className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-2 bottom-2 rounded-full bg-midnight/80 p-2 text-ivory">
                      <Expand className="size-4" />
                    </span>
                  </button>
                </DialogTrigger>
                <h3 className="mt-3 font-display text-lg leading-tight md:text-2xl">
                  {memory.title}
                </h3>
                <p className="mt-1 text-sm leading-snug text-ivory-shade">{memory.caption}</p>
              </div>
              <DialogContent className="max-h-[90svh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-xl border-marigold/40 bg-midnight-deep p-5">
                <DialogTitle className="pr-6 font-display text-2xl text-marigold">
                  {memory.title}
                </DialogTitle>
                <img
                  src={memory.photo}
                  alt={memory.alt}
                  width={880}
                  height={880}
                  className="max-h-[65svh] w-full rounded-lg object-contain"
                />
                <DialogDescription>{memory.caption}</DialogDescription>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
      <p className="mt-3 text-xs text-ivory-shade">
        Sample memories with fictional photos, until you share your own.
      </p>
    </JourneySection>
  );
}
