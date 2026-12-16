import Link from "next/link";

// Wordmark only for now: the emblem (public/brand/yt-emblem.png) is off until the new logo is chosen.
export function Logo({ href }: { href: string }) {
  return (
    <Link href={href} className="whitespace-nowrap text-base font-semibold tracking-tight text-ink sm:text-[19px]" aria-label="YT Aluminium">
      YT Aluminium
    </Link>
  );
}
