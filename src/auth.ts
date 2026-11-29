import NextAuth, { type NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import Resend from "next-auth/providers/resend";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db, schema } from "@/lib/db";
import { databaseUrlProblem } from "@/lib/db/errors";
import { PASSWORD_MAX, dummyHash, normalizeEmail, verifyPassword } from "@/lib/password";

const credentialsInput = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(PASSWORD_MAX),
});

/** Email and password sign-in. Always available; Google and email links are optional extras. */
const passwordProvider = Credentials({
  id: "password",
  name: "Email and password",
  credentials: { email: { type: "email" }, password: { type: "password" } },
  async authorize(raw) {
    const parsed = credentialsInput.safeParse(raw);
    if (!parsed.success) return null;
    const email = normalizeEmail(parsed.data.email);
    const [user] = await db().select().from(schema.users).where(eq(schema.users.email, email)).limit(1);
    // Hash even when the account doesn't exist, so response time doesn't reveal registered emails.
    const ok = await verifyPassword(parsed.data.password, user?.passwordHash ?? (await dummyHash()));
    if (!user?.passwordHash || !ok) return null;
    return { id: user.id, email: user.email, name: user.name, image: user.image };
  },
});

function providers(): NextAuthConfig["providers"] {
  const list: NextAuthConfig["providers"] = [passwordProvider];
  if (process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET) list.push(Google);
  if (process.env.AUTH_RESEND_KEY) list.push(Resend({ from: process.env.EMAIL_FROM ?? "LEX <no-reply@example.com>" }));
  return list;
}

export const { handlers, auth, signIn, signOut } = NextAuth(() => ({
  // Without a configured database, pages still render and sign-in shows a setup message instead of crashing.
  adapter: databaseUrlProblem(process.env.DATABASE_URL)
    ? undefined
    : DrizzleAdapter(db(), {
        usersTable: schema.users,
        accountsTable: schema.accounts,
        sessionsTable: schema.sessions,
        verificationTokensTable: schema.verificationTokens,
      }),
  providers: providers(),
  // Auth.js only supports password sign-in with JWT sessions: an encrypted, httpOnly cookie signed with AUTH_SECRET.
  session: { strategy: "jwt", maxAge: 60 * 60 * 24 * 14 },
  pages: { signIn: "/signin", verifyRequest: "/signin?sent=1", error: "/signin" },
  callbacks: {
    jwt({ token, user }) {
      if (user?.id) token.sub = user.id;
      return token;
    },
    session({ session, token }) {
      if (token.sub) session.user.id = token.sub;
      return session;
    },
  },
}));

/** Optional sign-in methods, shown under the email and password form. */
export function enabledProviders(): { id: string; name: string }[] {
  const out: { id: string; name: string }[] = [];
  if (process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET) out.push({ id: "google", name: "Google" });
  if (process.env.AUTH_RESEND_KEY) out.push({ id: "resend", name: "Email" });
  return out;
}

/** Returns the signed-in user's id, or null. */
export async function currentUserId(): Promise<string | null> {
  const session = await auth();
  return session?.user?.id ?? null;
}
