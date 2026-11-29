import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { SideNav } from "@/components/SideNav";
import { Disclaimer } from "@/components/Disclaimer";
import { PasswordForm } from "@/components/PasswordForm";
import { PASSWORD_MIN } from "@/lib/password";

export const metadata = { title: "Create an account" };

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const { callbackUrl } = await searchParams;
  const target =
    callbackUrl?.startsWith("/") && !callbackUrl.startsWith("//")
      ? callbackUrl
      : "/dashboard";
  const session = await auth();
  if (session?.user) redirect(target);

  return (
    <>
      <SideNav />
      <div className="md:pl-56">
        <div className="mx-auto flex min-h-[80dvh] max-w-md flex-col justify-center gap-6 px-4 py-10">
          <div className="card space-y-5 p-6">
            <h1 className="font-display text-2xl font-semibold">
              Create your LEX account
            </h1>
            <p className="text-sm text-muted">
              Your matters and documents are private to your account and
              encrypted at rest.
            </p>
            <PasswordForm
              mode="signup"
              callbackUrl={target}
              minLength={PASSWORD_MIN}
            />
            <p className="text-sm">
              Already have an account?{" "}
              <Link href="/signin" className="underline underline-offset-4">
                Sign in
              </Link>
            </p>
          </div>
          <Disclaimer compact />
        </div>
      </div>
    </>
  );
}
