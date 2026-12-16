import Link from "next/link";

// Wordmark only for now: the emblem (public/brand/yt-emblem.png) is off until the new logo is chosen.
export function Logo({ href }: { href: string }) {
  return (
    <Link href={href} className="text-[19px] font-semibold tracking-tight text-ink" aria-label="YT Aluminium">
      YT Aluminium
    </Link>
  );
}
