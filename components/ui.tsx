import Link from "next/link";
import type { ReactNode } from "react";
import { Art } from "./art";
import type { ArtVariant } from "@/content/projects";

/** Shows a confirmed value, or a clearly marked placeholder while it is still null. */
export function Value({ value, label }: { value: string | null; label: string }) {
  return value ? <>{value}</> : <span className="todo">To add: {label}</span>;
}

export function PageHero({ title, children, art }: { title: string; children: ReactNode; art: ArtVariant }) {
  return (
    <section className="page-hero ink">
      <div className="art-box"><Art variant={art} draw={art === "cross"} /></div>
      <div className="wrap">
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  );
}

export function Cta({ title, text }: { title: string; text: string }) {
  return (
    <section className="cta">
      <div className="wrap">
        <h2>{title}</h2>
        <p className="lead">{text}</p>
        <div className="btns">
          <Link className="btn solid" href="/contact#book">Book a consultation</Link>
          <Link className="btn" href="/contact#inquiry">Request a custom quote</Link>
        </div>
      </div>
    </section>
  );
}

export function Mark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b58b38" /><stop offset="0.45" stopColor="#f3dfa8" /><stop offset="1" stopColor="#b58b38" />
        </linearGradient>
      </defs>
      <g stroke="url(#mark)" strokeWidth="1.9">
        <path d="M3 3 L21 29 M7 3 L25 29 M11 3 L29 29" /><path d="M29 3 L11 29 M25 3 L7 29 M21 3 L3 29" />
      </g>
    </svg>
  );
}
