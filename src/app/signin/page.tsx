import { redirect } from "next/navigation";
import { auth, enabledProviders, signIn } from "@/auth";
import { SideNav } from "@/components/SideNav";
import { Disclaimer } from "@/components/Disclaimer";
import { PasswordForm } from "@/components/PasswordForm";
import Link from "next/link";
import { PASSWORD_MIN } from "@/lib/password";

export const metadata = { title: "Sign in" };

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string; callbackUrl?: string }>;
}) {
  const { sent, callbackUrl } = await searchParams;
  const session = await auth();
  const target =
    callbackUrl?.startsWith("/") && !callbackUrl.startsWith("//")
      ? callbackUrl
      : "/dashboard";
  if (session?.user) redirect(target);
  const providers = enabledProviders();

  return (
    <>
      <SideNav />
      <div className="md:pl-56">
        <div className="mx-auto flex min-h-[80dvh] max-w-md flex-col justify-center gap-6 px-4 py-10">
          <div className="card space-y-5 p-6">
            <h1 className="font-display text-2xl font-semibold">
              Sign in to LEX
            </h1>
            <p className="text-sm text-muted">
              Your matters and documents are private to your account and
              encrypted at rest.
            </p>

            {sent && (
              <p className="rounded-lg border border-line bg-low-soft p-3 text-sm text-low">
                Check your email for a sign-in link.
              </p>
            )}

            <PasswordForm
              mode="signin"
              callbackUrl={target}
              minLength={PASSWORD_MIN}
            />
            <p className="text-sm">
              New here?{" "}
              <Link
                href={
                  callbackUrl
                    ? `/signup?callbackUrl=${encodeURIComponent(target)}`
                    : "/signup"
                }
                className="underline underline-offset-4"
              >
                Create an account
              </Link>
            </p>

            {providers.length > 0 && (
              <div
                className="flex items-center gap-3 text-xs text-muted"
                aria-hidden
              >
                <span className="h-px flex-1 bg-line" />
                or
                <span className="h-px flex-1 bg-line" />
              </div>
            )}

            {providers.some((p) => p.id === "google") && (
              <form
                action={async () => {
                  "use server";
                  await signIn("google", { redirectTo: target });
                }}
              >
                <button className="btn btn-ghost w-full">
                  Continue with Google
                </button>
              </form>
            )}

            {providers.some((p) => p.id === "resend") && (
              <form
                className="space-y-2"
                action={async (fd: FormData) => {
                  "use server";
                  await signIn("resend", {
                    email: String(fd.get("email") ?? ""),
                    redirectTo: target,
                  });
                }}
              >
                <label className="block text-sm">
                  <span className="eyebrow mb-1 block">Email</span>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="field"
                    placeholder="you@example.com"
                  />
                </label>
                <button className="btn btn-ghost w-full">
                  Email me a sign-in link
                </button>
              </form>
            )}
          </div>
          <Disclaimer compact />
        </div>
      </div>
    </>
  );
}
