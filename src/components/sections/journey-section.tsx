import { cn } from "@/lib/utils";

/** One stop on the route. Leaves room for the top bar and for the train at the bottom. */
export function JourneySection({
  className,
  ...props
}: React.ComponentProps<"section"> & { id: string }) {
  return (
    <section
      data-station
      className={cn(
        "relative flex min-h-svh overflow-x-clip flex-col items-center justify-center px-5 pt-(--topbar-h) pb-[calc(var(--train-zone)_+_0.75rem)]",
        className,
      )}
      {...props}
    />
  );
}

export function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      tabIndex={-1}
      data-arrival-focus
      className="text-center font-display text-[min(1.7rem,6.9vw)] leading-tight text-balance text-ivory outline-hidden md:text-5xl"
    >
      {children}
    </h2>
  );
}
