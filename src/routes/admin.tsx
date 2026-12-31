import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { LockKeyhole, RefreshCw } from "lucide-react";
import { z } from "zod";
import { wedding } from "@/config/wedding";
import { getAdminStatus, getReplies, signInAdmin, signOutAdmin } from "@/lib/admin.functions";

export const Route = createFileRoute("/admin")({
  validateSearch: z.object({ page: z.number().int().default(1).catch(1) }),
  head: () => ({
    meta: [
      { title: `Couple's replies | ${wedding.title}` },
      { name: "description", content: "Private wedding replies for the couple." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: `Couple's replies | ${wedding.title}` },
      { property: "og:description", content: "Private wedding replies for the couple." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Admin,
});

function Admin() {
  const { page: rawPage } = Route.useSearch();
  const page = Math.max(1, Math.min(100000, rawPage));
  const statusFn = useServerFn(getAdminStatus);
  const listFn = useServerFn(getReplies);
  const loginFn = useServerFn(signInAdmin);
  const logoutFn = useServerFn(signOutAdmin);
  const client = useQueryClient();
  const status = useQuery({ queryKey: ["admin-session"], queryFn: () => statusFn(), retry: false });
  const replies = useQuery({
    queryKey: ["rsvps", page],
    queryFn: () => listFn({ data: { page } }),
    enabled: status.data?.unlocked === true,
    retry: false,
    gcTime: 0,
  });
  const login = useMutation({
    mutationFn: loginFn,
    onSuccess: async (result) => {
      if (result.ok) {
        client.removeQueries({ queryKey: ["rsvps"] });
        await client.invalidateQueries({ queryKey: ["admin-session"] });
      }
    },
  });
  const logout = useMutation({
    mutationFn: logoutFn,
    onSuccess: () => {
      client.removeQueries({ queryKey: ["rsvps"] });
      client.setQueryData(["admin-session"], { ready: true, unlocked: false });
    },
  });
  return (
    <div className="min-h-svh bg-linear-to-b from-midnight-deep to-peacock-deep px-5 py-8 text-ivory md:px-10">
      <header className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 border-b border-ivory/20 pb-5">
        <Link
          to="/"
          className="font-display text-xl text-marigold outline-marigold focus-visible:outline-2"
        >
          {wedding.title}
        </Link>
        {status.data?.unlocked && (
          <button
            type="button"
            onClick={() => logout.mutate({})}
            disabled={logout.isPending}
            className="min-h-11 cursor-pointer rounded-md border border-ivory/30 px-4"
          >
            {logout.isPending ? "Signing out…" : "Sign out"}
          </button>
        )}
      </header>
      {status.isPending ? (
        <p role="status" className="mt-12 text-center">
          Checking private access…
        </p>
      ) : status.isError ? (
        <div role="alert" className="mt-12 text-center">
          <p>Couldn't check access. Please try again.</p>
          <button
            type="button"
            onClick={() => status.refetch()}
            className="mt-4 min-h-11 rounded-md bg-marigold px-5 text-midnight-deep"
          >
            Retry
          </button>
        </div>
      ) : !status.data.unlocked ? (
        <div className="paper-shadow mx-auto mt-12 max-w-sm overflow-hidden rounded-xl bg-ivory text-midnight-deep">
          <div className="flex items-center gap-3 bg-peacock px-6 py-5 text-ivory">
            <LockKeyhole className="size-5 text-marigold" />
            <h1 className="font-display text-2xl">Just for the couple</h1>
          </div>
          <div className="p-6">
            <p className="text-sm text-midnight-soft">
              Your guests' replies belong here. Use the couple's password to open them.
            </p>
            {!status.data.ready ? (
              <p role="status" className="mt-5 rounded-md border border-peacock/30 p-3 text-sm">
                Private access isn't set up yet. The project owner needs to save ADMIN_PASSWORD (at
                least 12 characters) in Project Settings → Secrets. Guest replies can still be
                submitted.
              </p>
            ) : (
              <form
                className="mt-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = new FormData(e.currentTarget);
                  login.mutate({ data: { password: String(form.get("password") ?? "") } });
                }}
              >
                <label className="text-sm font-bold">
                  Couple's password
                  <input
                    type="password"
                    name="password"
                    autoComplete="current-password"
                    required
                    className="mt-1 min-h-12 w-full rounded-md border border-midnight/25 px-3 outline-peacock focus-visible:outline-2"
                  />
                </label>
                {(login.isError || login.data?.ok === false) && (
                  <p role="alert" className="mt-3 text-sm text-destructive">
                    {login.data?.message ?? "Couldn't sign in. Please try again."}
                  </p>
                )}
                <button
                  disabled={login.isPending}
                  className="mt-4 min-h-12 w-full cursor-pointer rounded-md bg-midnight font-display text-xl text-marigold disabled:opacity-60"
                >
                  {login.isPending ? "Opening…" : "Open replies"}
                </button>
              </form>
            )}
          </div>
        </div>
      ) : (
        <main className="mx-auto mt-8 max-w-4xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="font-display text-3xl text-marigold">Your fellow travellers</h1>
              <p className="mt-1 text-sm text-ivory-shade">
                {replies.data ? `${replies.data.count} replies · newest first` : "Loading replies…"}
              </p>
            </div>
            <button
              onClick={() => replies.refetch()}
              type="button"
              className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-ivory/30 px-4"
            >
              <RefreshCw className="size-4" />
              Refresh replies
            </button>
          </div>
          {logout.isError && (
            <p role="alert" className="mt-4">
              Couldn't sign out. Please try again.
            </p>
          )}
          {replies.isPending ? (
            <p role="status" className="mt-8">
              Loading replies…
            </p>
          ) : replies.isError ? (
            <p role="alert" className="mt-8">
              Couldn't load replies. Try refreshing, or sign out and open the page again.
            </p>
          ) : (
            <>
              {replies.data.rows.length === 0 ? (
                <div className="mt-8 rounded-xl border border-ivory/20 bg-midnight-deep p-8 text-center">
                  <h2 className="font-display text-2xl">No replies on this page yet</h2>
                  <p className="mt-2 text-ivory-shade">
                    Share your invitation and watch the seats fill up.
                  </p>
                </div>
              ) : (
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {replies.data.rows.map((reply) => (
                    <article
                      key={reply.id}
                      className="rounded-xl border-t-4 border-marigold bg-ivory p-5 text-midnight-deep"
                    >
                      <div className="flex justify-between gap-3">
                        <h2 className="min-w-0 break-words font-display text-2xl">{reply.name}</h2>
                        <p className="shrink-0 rounded-md bg-peacock px-3 py-1 text-sm text-ivory">
                          {reply.guests} {reply.guests === 1 ? "guest" : "guests"}
                        </p>
                      </div>
                      <p className="mt-2 break-words text-sm">Phone: {reply.phone}</p>
                      <p className="mt-3 text-sm font-bold">
                        {reply.functions
                          .map(
                            (id) => wedding.functions.find((event) => event.id === id)?.name ?? id,
                          )
                          .join(" · ")}
                      </p>
                      {reply.message && (
                        <p className="mt-3 whitespace-pre-wrap break-words border-t border-midnight/15 pt-3 text-sm">
                          {reply.message}
                        </p>
                      )}
                      <time
                        dateTime={reply.created_at}
                        className="mt-4 block text-xs text-midnight-mist"
                      >
                        {new Intl.DateTimeFormat("en-GB", {
                          timeZone: "Asia/Kolkata",
                          dateStyle: "medium",
                          timeStyle: "short",
                        }).format(new Date(reply.created_at))}{" "}
                        IST
                      </time>
                    </article>
                  ))}
                </div>
              )}
              <nav
                aria-label="Replies pages"
                className="mt-6 flex items-center justify-center gap-5"
              >
                {page > 1 && (
                  <Link
                    to="/admin"
                    search={{ page: page - 1 }}
                    className="min-h-11 rounded-md border border-ivory/30 px-4 py-2"
                  >
                    Previous
                  </Link>
                )}
                <span>Page {page}</span>
                {page * 25 < replies.data.count && (
                  <Link
                    to="/admin"
                    search={{ page: page + 1 }}
                    className="min-h-11 rounded-md border border-ivory/30 px-4 py-2"
                  >
                    Next
                  </Link>
                )}
              </nav>
            </>
          )}
        </main>
      )}
    </div>
  );
}
