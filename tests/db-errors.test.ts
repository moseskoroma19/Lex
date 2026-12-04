import { describe, expect, it } from "vitest";
import { DatabaseNotConfiguredError, classifyDbError, databaseUrlProblem } from "@/lib/db/errors";

describe("databaseUrlProblem", () => {
  it("flags missing, invalid and example URLs", () => {
    expect(databaseUrlProblem(undefined)).toMatch(/not set/);
    expect(databaseUrlProblem("  ")).toMatch(/not set/);
    expect(databaseUrlProblem("not a url")).toMatch(/valid/);
    expect(databaseUrlProblem("mysql://a@b/c")).toMatch(/postgres/);
    expect(databaseUrlProblem("postgres://user:password@host:5432/lex")).toMatch(/example/);
  });

  it("accepts a real URL", () => {
    expect(databaseUrlProblem("postgres://lex:s3cret@db.example.com:5432/lex")).toBeNull();
    expect(databaseUrlProblem("postgresql://postgres@localhost:5432/lex")).toBeNull();
  });
});

describe("classifyDbError", () => {
  const failed = (cause: unknown) => Object.assign(new Error("Failed query: select 1"), { cause });
  it("recognises setup problems through wrapping", () => {
    expect(classifyDbError(new DatabaseNotConfiguredError("x"))).toBe("not_configured");
    expect(classifyDbError(failed({ code: "ENOTFOUND" }))).toBe("unreachable");
    expect(classifyDbError(failed({ code: "42703" }))).toBe("not_migrated");
    expect(classifyDbError(failed(new Error("odd")))).toBe("other");
    expect(classifyDbError({ cause: { cause: failed({ code: "ECONNREFUSED" }) } })).toBe("unreachable");
    // Auth.js CallbackRouteError shape
    expect(classifyDbError(Object.assign(new Error("cb"), { cause: { err: new DatabaseNotConfiguredError("x") } }))).toBe("not_configured");
  });
  it("ignores errors that aren't from the database", () => {
    expect(classifyDbError(new Error("nope"))).toBeNull();
  });
});
