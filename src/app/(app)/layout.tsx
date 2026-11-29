import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { Disclaimer } from "@/components/Disclaimer";
import { SideNav } from "@/components/SideNav";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/signin");

  return (
    <div className="min-h-dvh">
      <SideNav signedIn />
      <div className="md:pl-56">
        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">{children}</main>
        <footer className="mx-auto max-w-5xl px-4 pb-10 sm:px-6">
          <Disclaimer compact />
        </footer>
      </div>
    </div>
  );
}
