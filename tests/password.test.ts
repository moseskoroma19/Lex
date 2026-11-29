import { describe, expect, it } from "vitest";
import { hashPassword, normalizeEmail, verifyPassword } from "@/lib/password";

describe("password hashing", () => {
  it("verifies the right password and rejects a wrong one", async () => {
    const h = await hashPassword("correct horse battery");
    expect(h.startsWith("scrypt$")).toBe(true);
    expect(h).not.toContain("correct horse");
    expect(await verifyPassword("correct horse battery", h)).toBe(true);
    expect(await verifyPassword("correct horse batterz", h)).toBe(false);
  });

  it("salts each hash", async () => {
    expect(await hashPassword("same password!")).not.toBe(await hashPassword("same password!"));
  });

  it("rejects malformed stored values", async () => {
    expect(await verifyPassword("x", "")).toBe(false);
    expect(await verifyPassword("x", "bcrypt$a$b")).toBe(false);
    expect(await verifyPassword("x", ["scrypt", 99999999, 8, 1, "AA==", "AA=="].join("$"))).toBe(false);
  });

  it("normalises emails", () => {
    expect(normalizeEmail("  Moses@Example.COM ")).toBe("moses@example.com");
  });
});
