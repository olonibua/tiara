"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <nav id="nav" className={open ? "menu-open" : ""}>
      <Link href="/" className="brand-logo" aria-label="Tiara Shades — home">
        <Image
          src="/tiara-shades-icon.png"
          alt=""
          width={390}
          height={533}
          priority
          aria-hidden
        />
        <span className="brand-word">
          TIARA SHADES
          <small>HAIR &amp; BEAUTY</small>
        </span>
      </Link>
      <ul className={open ? "open" : ""}>
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              style={pathname === l.href ? { color: "var(--gold)", opacity: 1 } : undefined}
            >
              {l.label}
            </Link>
          </li>
        ))}
        <li>
          <Link href="/book" className="nav-cta">
            Book Now
          </Link>
        </li>
      </ul>
      <button
        type="button"
        className="burger"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
}
