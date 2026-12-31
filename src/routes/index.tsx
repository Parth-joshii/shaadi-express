import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { JourneyScene } from "@/components/journey/journey-scene";
import { TopBar } from "@/components/journey/top-bar";
import { BoardingPass } from "@/components/sections/boarding-pass";
import { Couple } from "@/components/sections/couple";
import { Memories } from "@/components/sections/memories";
import { Functions } from "@/components/sections/functions";
import { Arrival } from "@/components/sections/arrival";
import { Rsvp } from "@/components/sections/rsvp";
import { Families } from "@/components/sections/families";
import { wedding, weddingDate } from "@/config/wedding";
import { travelTo } from "@/lib/travel";

const title = `${wedding.bride.name} & ${wedding.groom.name} | ${wedding.title}`;
const description = `Board the night train to ${wedding.bride.name} and ${wedding.groom.name}'s wedding in ${wedding.venue.city}, ${weddingDate}.`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Invitation,
});

function Invitation() {
  const [boarded, setBoarded] = useState(false);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const startedRef = useRef(false);

  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    startedRef.current = true;
    audio.volume = 0.75;
    audio.play().then(() => setPlaying(true)).catch(() => {});
  }, []);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!startedRef.current) {
      startMusic();
      setMuted(false);
      return;
    }
    if (muted || audio.paused) {
      setMuted(false);
      audio.muted = false;
      audio.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      setMuted(true);
      audio.muted = true;
      audio.pause();
      setPlaying(false);
    }
  }, [muted, startMusic]);

  useEffect(() => {
    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio || !startedRef.current) return;
      if (document.hidden) {
        audio.pause();
        setPlaying(false);
      } else if (!muted) {
        audio.play().then(() => setPlaying(true)).catch(() => {});
      }
    };
    const onPageHide = () => {
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        setPlaying(false);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", onPageHide);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onPageHide);
    };
  }, [muted]);

  // The later stops exist on the page only once the ticket is torn.
  useEffect(() => {
    if (boarded) travelTo("couple", 3400);
  }, [boarded]);

  return (
    <>
      <audio ref={audioRef} src="/shaadi-express.mp3" loop preload="auto" />
      <button
        type="button"
        onClick={toggleMusic}
        aria-label={playing && !muted ? "Mute wedding music" : "Play wedding music"}
        title={playing && !muted ? "Mute music" : "Play music"}
        className="fixed bottom-4 left-4 z-50 grid size-11 place-items-center rounded-full border border-amber-300/60 bg-peacock text-ivory shadow-lg transition-transform hover:scale-105"
      >
        {playing && !muted ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
      </button>
      <TopBar active={active} boarded={boarded} />
      <JourneyScene onStation={setActive} />
      <main className="relative z-10">
        <BoardingPass onTear={startMusic} onBoard={() => setBoarded(true)} />
        <div hidden={!boarded}>
          <Couple />
          <Families />
          <Memories />
          <Functions />
          <Arrival />
          <Rsvp />
        </div>
      </main>
    </>
  );
}
