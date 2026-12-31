import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Check, Ticket } from "lucide-react";
import { wedding } from "@/config/wedding";
import { rsvpSchema } from "@/lib/rsvp";
import { submitRsvp } from "@/lib/rsvp.functions";
import { JourneySection, SectionHeading } from "./journey-section";

const inputStyle =
  "mt-1 min-h-11 w-full rounded-md border border-midnight/25 bg-ivory px-3 py-2 text-base text-midnight-deep outline-offset-2 focus-visible:outline-2 focus-visible:outline-peacock placeholder:text-midnight-mist";

export function Rsvp() {
  const [error, setError] = useState("");
  const save = useServerFn(submitRsvp);
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: save,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["rsvps"] }),
  });
  const done = mutation.data?.ok === true;
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mutation.isPending) return;
    const form = new FormData(e.currentTarget);
    const parsed = rsvpSchema.safeParse({
      name: form.get("name"),
      phone: form.get("phone"),
      guests: Number(form.get("guests")),
      functions: form.getAll("functions"),
      message: form.get("message"),
      trap: form.get("website"),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your reply.");
      return;
    }
    setError("");
    mutation.mutate({ data: parsed.data });
  }
  return (
    <JourneySection
      id="rsvp"
      aria-labelledby="rsvp-heading"
      className="pt-[calc(var(--topbar-h)_+_1.5rem)]"
    >
      <SectionHeading id="rsvp-heading">{wedding.rsvp.title}</SectionHeading>
      <p className="mt-2 max-w-sm text-center text-sm text-ivory-shade">
        {wedding.rsvp.introduction}
      </p>
      <div className="paper-shadow mt-5 w-full max-w-xl overflow-hidden rounded-xl bg-ivory text-midnight-deep">
        <div className="flex items-center justify-between gap-3 bg-peacock px-5 py-3 text-ivory">
          <span className="font-display text-xl">Your return ticket</span>
          <Ticket className="size-6 text-marigold" />
        </div>
        {done ? (
          <div role="status" className="px-6 py-9 text-center">
            <Check className="mx-auto size-12 rounded-full bg-peacock p-3 text-ivory" />
            <h3 className="mt-4 font-display text-3xl">Your seat is saved!</h3>
            <p className="mt-2">Thank you for being part of our journey.</p>
            <p className="mt-1 text-sm text-midnight-soft">
              {wedding.bride.name} &amp; {wedding.groom.name} have your reply.
            </p>
          </div>
        ) : (
          <form onSubmit={submit} className="px-5 py-5 md:px-7" aria-label="RSVP form">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-sm font-bold">
                Your name
                <input
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={100}
                  className={inputStyle}
                />
              </label>
              <label className="text-sm font-bold">
                Phone number
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  maxLength={25}
                  placeholder="+91"
                  className={inputStyle}
                />
              </label>
            </div>
            <label className="mt-3 block text-sm font-bold">
              Number of guests (including you)
              <input
                name="guests"
                type="number"
                inputMode="numeric"
                defaultValue={1}
                min={1}
                max={50}
                required
                className={inputStyle}
              />
            </label>
            <fieldset className="mt-4">
              <legend className="text-sm font-bold">Functions attending</legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {wedding.functions.map((event) => (
                  <label
                    key={event.id}
                    className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-midnight/20 px-3 text-sm has-checked:border-peacock has-checked:bg-peacock/10"
                  >
                    <input
                      type="checkbox"
                      name="functions"
                      value={event.id}
                      className="size-4 accent-peacock"
                    />
                    {event.name}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="mt-3 block text-sm font-bold">
              A message for the couple (optional)
              <textarea name="message" maxLength={1000} rows={2} className={inputStyle} />
            </label>
            <div className="absolute -left-[10000px]" aria-hidden="true">
              <label>
                Leave this empty
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <p className="mt-3 text-xs leading-snug text-midnight-soft">{wedding.rsvp.privacy}</p>
            {(error || mutation.isError || mutation.data?.ok === false) && (
              <p role="alert" className="mt-3 text-sm font-bold text-destructive">
                {error ||
                  mutation.data?.message ||
                  "We couldn't save your reply. Please try again."}
              </p>
            )}
            <button
              type="submit"
              disabled={mutation.isPending}
              className="mt-4 min-h-12 w-full cursor-pointer rounded-md bg-midnight px-4 font-display text-xl text-marigold outline-offset-4 focus-visible:outline-2 focus-visible:outline-peacock disabled:cursor-wait disabled:opacity-60"
            >
              {mutation.isPending ? "Saving your seat…" : "Send RSVP"}
            </button>
          </form>
        )}
        <div className="border-t-2 border-dashed border-midnight/20 px-5 py-3 text-center text-xs tracking-widest text-midnight-mist">
          {wedding.title.toUpperCase()} · LOVE IS THE DESTINATION
        </div>
      </div>
      <p className="mt-5 text-center font-display text-xl text-marigold">
        With love, {wedding.bride.name} &amp; {wedding.groom.name}
      </p>
      <Link
        to="/admin"
        className="mt-2 inline-flex min-h-11 items-center text-xs text-ivory-shade underline underline-offset-4 outline-marigold focus-visible:outline-2"
      >
        Couple's replies page
      </Link>
    </JourneySection>
  );
}
