import { createServerFn } from "@tanstack/react-start";
import { rsvpSchema } from "./rsvp";
import { wedding } from "@/config/wedding";

export const submitRsvp = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => rsvpSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { trap, ...entry } = data;
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from("rsvps").insert({ id, ...entry });
    if (error) {
      console.error("RSVP save failed", error.code);
      return { ok: false, message: "We couldn't save your reply. Please try again." };
    }
    if (!trap) {
      const { notifyOwner } = await import("@lovable.dev/email-js");
      await notifyOwner(
        {
          subject: "New Shaadi Express RSVP",
          text: `Name: ${entry.name}\nPhone: ${entry.phone}\nGuests: ${entry.guests}\nFunctions: ${entry.functions.map((id) => wedding.functions.find((event) => event.id === id)?.name ?? id).join(", ")}\n\n${entry.message}\n\nView all replies on your invitation's /admin page.`,
        },
        { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `rsvp-${id}` },
      );
    }
    return { ok: true, message: "Your seat is saved!" };
  });
