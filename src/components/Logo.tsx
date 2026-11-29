import Image from "next/image";
import Link from "next/link";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center" aria-label="LEX home">
      <Image src="/lex-logo.png" alt="LEX" width={180} height={96} priority className="h-9 w-auto" />
    </Link>
  );
}
