import { describe, expect, it } from "vitest";
import { rsvpSchema } from "@/lib/rsvp";
import { matchesAdminPassword, passwordVersion } from "@/lib/admin-credentials.server";
const reply = {
  name: "Test Guest",
  phone: "+91 98765 43210",
  guests: 2,
  functions: ["haldi", "wedding"],
  message: "Looking forward to it!",
  trap: "",
};
describe("RSVP rules", () => {
  it("accepts the ticket's guest and function details", () =>
    expect(rsvpSchema.parse(reply)).toEqual(reply));
  it("requires a name and phone number", () => {
    expect(rsvpSchema.safeParse({ ...reply, name: " " }).success).toBe(false);
    expect(rsvpSchema.safeParse({ ...reply, phone: "invalid" }).success).toBe(false);
  });
  it("requires at least one function from the four celebrations", () => {
    expect(rsvpSchema.safeParse({ ...reply, functions: [] }).success).toBe(false);
    expect(rsvpSchema.safeParse({ ...reply, functions: ["unknown"] }).success).toBe(false);
  });
  it("requires an inclusive positive whole number of guests", () => {
    expect(rsvpSchema.safeParse({ ...reply, guests: 0 }).success).toBe(false);
    expect(rsvpSchema.safeParse({ ...reply, guests: 1.5 }).success).toBe(false);
  });
});
describe("Couple's password", () => {
  const testPassword = "test-only-long-password";
  it("never opens private replies when the owner's password is unset or too short", () => {
    expect(matchesAdminPassword("", undefined)).toBe(false);
    expect(matchesAdminPassword("short", "short")).toBe(false);
  });
  it("accepts only the correct password", () => {
    expect(matchesAdminPassword(testPassword, testPassword)).toBe(true);
    expect(matchesAdminPassword("wrong", testPassword)).toBe(false);
  });
  it("changes the session version when the password changes", () =>
    expect(passwordVersion(testPassword)).not.toBe(passwordVersion(testPassword + "new")));
});
