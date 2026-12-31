import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
export const getAdminStatus = createServerFn({ method: "GET" }).handler(async () => {
  const { adminStatus } = await import("./admin.server");
  return adminStatus();
});
export const signInAdmin = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => z.object({ password: z.string().min(1).max(500) }).parse(data))
  .handler(async ({ data }) => {
    const { unlockAdmin } = await import("./admin.server");
    return unlockAdmin(data.password);
  });
export const signOutAdmin = createServerFn({ method: "POST" }).handler(async () => {
  const { lockAdmin } = await import("./admin.server");
  return lockAdmin();
});
export const getReplies = createServerFn({ method: "GET" })
  .inputValidator((data: unknown) =>
    z.object({ page: z.number().int().min(1).max(100000) }).parse(data),
  )
  .handler(async ({ data }) => {
    const { listReplies } = await import("./admin.server");
    return listReplies(data.page);
  });
