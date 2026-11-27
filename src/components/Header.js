"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const overHero = pathname === "/";

  return (
    <header className={`site-header${overHero ? " over-hero" : ""}`}>
      <Link href="/" className="brand">
        {site.name}
      </Link>
      <nav aria-label="Main">
        <Link href="/#work">Work</Link>
        <Link href="/content-creation">Content creation</Link>
        <Link href="/about">About</Link>
        <a href={`mailto:${site.email}`} className="hide-sm">
          Contact
        </a>
      </nav>
    </header>
  );
}
