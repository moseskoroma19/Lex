/**
 * Turns database failures into messages people can act on, without showing SQL.
 * The real error is always logged on the server.
 */

export class DatabaseNotConfiguredError extends Error {
  constructor(reason: string) {
    super(reason);
    this.name = "DatabaseNotConfiguredError";
  }
}

/** True when DATABASE_URL is missing or still the example value from .env.example. */
export function databaseUrlProblem(url: string | undefined): string | null {
  if (!url?.trim()) return "DATABASE_URL is not set";
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return "DATABASE_URL is not a valid URL";
  }
  if (!/^postgres(ql)?:$/.test(parsed.protocol)) return "DATABASE_URL must start with postgres://";
  if (parsed.hostname === "host" || (parsed.username === "user" && parsed.password === "password")) {
    return "DATABASE_URL is still the example value from .env.example";
  }
  return null;
}

type Kind = "not_configured" | "unreachable" | "not_migrated" | "other";

const UNREACHABLE_CODES = new Set([
  "ECONNREFUSED", "ENOTFOUND", "EAI_AGAIN", "ETIMEDOUT", "ECONNRESET", "CONNECT_TIMEOUT", "CONNECTION_CLOSED", "CONNECTION_ENDED",
  "28P01", // wrong password
  "28000", // not authorised
  "3D000", // database does not exist
]);
const NOT_MIGRATED_CODES = new Set(["42P01", "42703"]); // table or column missing

export function classifyDbError(e: unknown): Kind | null {
  for (let cur: unknown = e, depth = 0; cur && depth < 6; depth++) {
    if (cur instanceof DatabaseNotConfiguredError) return "not_configured";
    const code = (cur as { code?: unknown }).code;
    if (typeof code === "string") {
      if (UNREACHABLE_CODES.has(code)) return "unreachable";
      if (NOT_MIGRATED_CODES.has(code)) return "not_migrated";
    }
    if (cur instanceof Error && cur.message.startsWith("Failed query")) return classifyDbError(cur.cause) ?? "other";
    // Auth.js wraps errors thrown in authorize() as { cause: { err } }.
    const c = cur as { cause?: unknown; err?: unknown };
    cur = c.cause ?? c.err;
  }
  return null;
}

const DEV_HINT: Record<Kind, string> = {
  not_configured: "Set DATABASE_URL in .env.local to your Postgres database, then restart the app.",
  unreachable: "The app can't connect to the database in DATABASE_URL. Check that Postgres is running and the address, user and password are right.",
  not_migrated: "The database tables are missing or out of date. Run `npm run db:migrate`, then try again.",
  other: "A database query failed. See the server console for details.",
};

/**
 * If `e` is a database problem, logs it and returns a message for the page.
 * Setup hints are shown only outside production; visitors get a generic message.
 */
export function dbErrorMessage(e: unknown, where: string): string | null {
  const kind = classifyDbError(e);
  if (!kind) return null;
  console.error(`[lex] database error in ${where} (${kind}):`, e);
  if (process.env.NODE_ENV !== "production") return `Setup problem: ${DEV_HINT[kind]}`;
  return "The service can't reach its database right now. Please try again in a few minutes.";
}
