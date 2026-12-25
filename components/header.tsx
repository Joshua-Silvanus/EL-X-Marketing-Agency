"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Mark } from "./ui";

const links = [
  ["/about", "About"],
  ["/vision-mission", "Vision & Mission"],
  ["/services", "Services"],
  ["/work", "Our Work"],
  ["/team", "Team"],
  ["/contact", "Contact"],
] as const;

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="logo" href="/" aria-label="EL-X Marketing, home" onClick={() => setOpen(false)}>
          <Mark /><span>EL-X <span>Marketing</span></span>
        </Link>
        <button ref={button} className="menu-btn" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="nav" className="nav" data-open={open} aria-label="Main">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href || path.startsWith(`${href}/`) ? "page" : undefined} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <Link className="btn gold" href="/contact#book" onClick={() => setOpen(false)}>Book a consultation</Link>
        </nav>
      </div>
    </header>
  );
}
