import { createHash, timingSafeEqual } from "node:crypto";

export const passwordVersion = (password: string | undefined) =>
  password && password.length >= 12 ? createHash("sha256").update(password).digest("hex") : null;
export function matchesAdminPassword(candidate: string, expected: string | undefined) {
  const version = passwordVersion(expected);
  return (
    version !== null &&
    timingSafeEqual(Buffer.from(version, "hex"), createHash("sha256").update(candidate).digest())
  );
}
