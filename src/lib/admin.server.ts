import {
  useSession as getEncryptedSession,
  getRequestHeader,
  setResponseHeader,
} from "@tanstack/react-start/server";
import { matchesAdminPassword, passwordVersion } from "./admin-credentials.server";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

function config() {
  const secret = process.env["SESSION_SECRET"];
  if (!secret || secret.length < 32) throw new Error("Private access isn't configured yet.");
  return {
    password: secret,
    name: "shaadi-couple-session",
    maxAge: 60 * 60 * 8,
    cookie: {
      httpOnly: true,
      secure: true,
      sameSite: "none" as const,
      partitioned: true,
      path: "/",
    },
  };
}
export async function adminStatus() {
  setResponseHeader("Cache-Control", "no-store");
  const version = passwordVersion(process.env["ADMIN_PASSWORD"]);
  if (!version || !process.env["SESSION_SECRET"]) return { ready: false, unlocked: false };
  const session = await getEncryptedSession<{ version?: string }>(config());
  return { ready: true, unlocked: session.data.version === version };
}
export async function requireAdmin() {
  const status = await adminStatus();
  if (!status.unlocked) throw new Error("Please sign in to see replies.");
}
export async function unlockAdmin(password: string) {
  setResponseHeader("Cache-Control", "no-store");
  if (!passwordVersion(process.env["ADMIN_PASSWORD"]))
    return { ok: false, message: "The couple's password hasn't been set yet." };
  const addressKey = `shared:shaadi-admin:${getRequestHeader("cf-connecting-ip") ?? "none"}`;
  for (const attempt of [
    { key: addressKey, limit: 30, window: "15 minutes" },
    { key: "shared:shaadi-admin", limit: 3000, window: "1 hour" },
  ]) {
    const result = await supabaseAdmin.rpc("take_sign_in_attempt", {
      _key: attempt.key,
      _limit: attempt.limit,
      _window: attempt.window,
    });
    if (result.error || result.data !== true)
      return { ok: false, message: "Too many attempts. Please try again later." };
  }
  if (!matchesAdminPassword(password, process.env["ADMIN_PASSWORD"]))
    return { ok: false, message: "Incorrect password. Please try again." };
  const session = await getEncryptedSession<{ version?: string }>(config());
  await session.update({ version: passwordVersion(process.env["ADMIN_PASSWORD"])! });
  await supabaseAdmin.from("sign_in_attempts").delete().eq("key", addressKey);
  await supabaseAdmin.rpc("return_sign_in_attempt", { _key: "shared:shaadi-admin" });
  return { ok: true, message: "Welcome aboard." };
}
export async function lockAdmin() {
  setResponseHeader("Cache-Control", "no-store");
  const session = await getEncryptedSession(config());
  await session.clear();
  return { ok: true };
}
export async function listReplies(page: number) {
  await requireAdmin();
  const rows: {
    id: string;
    name: string;
    phone: string;
    guests: number;
    functions: string[];
    message: string;
    created_at: string;
  }[] = [];
  let count = 0;
  let offset = (page - 1) * 25;
  while (rows.length < 25) {
    const result = await supabaseAdmin
      .from("rsvps")
      .select("id,name,phone,guests,functions,message,created_at", { count: "exact" })
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .range(offset, offset + 24 - rows.length);
    if (result.error) {
      if (result.error.code === "PGRST103") break;
      console.error("Reply list failed", result.error.code);
      throw new Error("Couldn't load replies. Please try again.");
    }
    count = result.count ?? 0;
    const entries = result.data ?? [];
    rows.push(...entries);
    offset += entries.length;
    if (!entries.length || offset >= count) break;
  }
  return { rows, count };
}
