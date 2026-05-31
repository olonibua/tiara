"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    // sub-pages have a dark image hero; home has a light cream hero
    document.body.dataset.hero = pathname === "/" ? "light" : "dark";

    const nav = document.getElementById("nav");
    const onScroll = () => {
      if (nav) nav.classList.toggle("scrolled", window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in");
        }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
