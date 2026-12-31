import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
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

  // The later stops exist on the page only once the ticket is torn.
  useEffect(() => {
    if (boarded) travelTo("couple", 3400);
  }, [boarded]);

  return (
    <>
      <TopBar active={active} boarded={boarded} />
      <JourneyScene onStation={setActive} />
      <main className="relative z-10">
        <BoardingPass onBoard={() => setBoarded(true)} />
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
