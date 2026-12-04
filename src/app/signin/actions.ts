"use server";

import { AuthError } from "next-auth";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { signIn } from "@/auth";
import { db, schema } from "@/lib/db";
import { dbErrorMessage } from "@/lib/db/errors";
import { PASSWORD_MAX, PASSWORD_MIN, hashPassword, normalizeEmail } from "@/lib/password";

export type AuthFormState = { error?: string };

function safeTarget(v: FormDataEntryValue | null): string {
  const s = typeof v === "string" ? v : "";
  return s.startsWith("/") && !s.startsWith("//") ? s : "/dashboard";
}

async function passwordSignIn(email: string, password: string, redirectTo: string): Promise<AuthFormState> {
  try {
    await signIn("password", { email, password, redirectTo });
  } catch (e) {
    // A successful sign-in throws Next's redirect, which must be re-thrown.
    if (e instanceof AuthError) {
      // authorize() errors arrive wrapped (CallbackRouteError); a wrong password is CredentialsSignin.
      const dbMessage = e.type === "CredentialsSignin" ? null : dbErrorMessage(e, "sign-in");
      if (dbMessage) return { error: dbMessage };
      if (e.type !== "CredentialsSignin") console.error("[lex] sign-in failed:", e);
      return { error: e.type === "CredentialsSignin" ? "That email and password don't match an account." : "Sign-in failed. Please try again." };
    }
    throw e;
  }
  return {};
}

export async function signInWithPassword(_prev: AuthFormState, fd: FormData): Promise<AuthFormState> {
  const email = String(fd.get("email") ?? "");
  const password = String(fd.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password." };
  return passwordSignIn(email, password, safeTarget(fd.get("callbackUrl")));
}

const signUpInput = z
  .object({
    name: z.string().trim().max(100),
    email: z.string().trim().email("Enter a valid email address.").max(254),
    password: z
      .string()
      .min(PASSWORD_MIN, `Use at least ${PASSWORD_MIN} characters for your password.`)
      .max(PASSWORD_MAX, `Use at most ${PASSWORD_MAX} characters for your password.`),
    confirm: z.string(),
  })
  .refine((v) => v.password === v.confirm, { message: "The two passwords don't match.", path: ["confirm"] });

export async function signUpWithPassword(_prev: AuthFormState, fd: FormData): Promise<AuthFormState> {
  const parsed = signUpInput.safeParse({
    name: fd.get("name") ?? "",
    email: fd.get("email") ?? "",
    password: fd.get("password") ?? "",
    confirm: fd.get("confirm") ?? "",
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Check the form and try again." };
  const { name, password } = parsed.data;
  const email = normalizeEmail(parsed.data.email);

  try {
    const [existing] = await db().select({ hash: schema.users.passwordHash }).from(schema.users).where(eq(schema.users.email, email)).limit(1);
    if (existing) {
      return existing.hash
        ? { error: "An account with this email already exists. Sign in instead." }
        : { error: "This email already signs in with Google or an email link. Use that method instead." };
    }
    await db().insert(schema.users).values({ email, name: name || null, passwordHash: await hashPassword(password) });
  } catch (e) {
    if (hasCode(e, "23505")) return { error: "An account with this email already exists. Sign in instead." };
    const dbMessage = dbErrorMessage(e, "sign-up");
    if (dbMessage) return { error: dbMessage };
    throw e;
  }
  return passwordSignIn(email, password, safeTarget(fd.get("callbackUrl")));
}

function hasCode(e: unknown, code: string): boolean {
  for (let cur: unknown = e, i = 0; cur && i < 6; i++) {
    if ((cur as { code?: unknown }).code === code) return true;
    cur = (cur as { cause?: unknown }).cause;
  }
  return false;
}
