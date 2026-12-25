"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

type Errors = Record<string, string>;
type Props = { services: { slug: string; title: string }[]; other: string; budgets: readonly string[]; connected: boolean };

export function InquiryForm({ services, other, budgets, connected }: Props) {
  const wanted = useSearchParams().get("service");
  const [errors, setErrors] = useState<Errors>({});
  const [problem, setProblem] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const startedAt = useRef(0);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => { startedAt.current = Date.now(); }, []);
  useEffect(() => { if (state === "sent") done.current?.focus(); }, [state]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending"); setErrors({}); setProblem("");
    const body = { ...Object.fromEntries(new FormData(e.currentTarget)), elapsed: Date.now() - startedAt.current };
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
      });
      if (res.ok) return setState("sent");
      const data = (await res.json()) as { message: string; errors?: Errors };
      setProblem(data.message); setErrors(data.errors ?? {});
      const first = Object.keys(data.errors ?? {})[0];
      if (first) (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
    } catch {
      setProblem("We could not reach the server. Check your connection and try again.");
    }
    setState("idle");
  }

  if (state === "sent") {
    return (
      <div className="notice stack" ref={done} tabIndex={-1} role="status">
        <h3>Your inquiry has been sent</h3>
        <p>Thank you. We have your details and will reply to the email address you gave.</p>
        <button className="btn" type="button" onClick={() => { startedAt.current = Date.now(); setState("idle"); }}>Send another inquiry</button>
      </div>
    );
  }

  const field = (name: string, label: string, control: (props: object) => ReactNode, opts: { optional?: boolean; full?: boolean } = {}) => (
    <div className={opts.full ? "field full" : "field"}>
      <label htmlFor={name}>{label}{opts.optional && <span> (optional)</span>}</label>
      {control({ id: name, name, required: !opts.optional, "aria-invalid": errors[name] ? true : undefined, "aria-describedby": errors[name] ? `${name}-error` : undefined })}
      {errors[name] && <p className="err" id={`${name}-error`}>{errors[name]}</p>}
    </div>
  );

  return (
    <form className="form" ref={form} onSubmit={submit} noValidate>
      {!connected && (
        <p className="notice full"><strong>Not connected yet.</strong> This form checks your answers but cannot deliver them until email or storage is set up for the site.</p>
      )}
      {field("name", "Full name", (p) => <input {...p} autoComplete="name" maxLength={100} />)}
      {field("company", "Company name", (p) => <input {...p} autoComplete="organization" maxLength={120} />, { optional: true })}
      {field("email", "Email address", (p) => <input {...p} type="email" autoComplete="email" maxLength={200} />)}
      {field("phone", "Phone number", (p) => <input {...p} type="tel" autoComplete="tel" maxLength={30} />, { optional: true })}
      {field("service", "Service required", (p) => (
        <select {...p} defaultValue={services.find((s) => s.slug === wanted)?.title ?? other}>
          {services.map((s) => <option key={s.slug}>{s.title}</option>)}
          <option>{other}</option>
        </select>
      ))}
      {field("budget", "Estimated budget", (p) => <select {...p}>{budgets.map((b) => <option key={b}>{b}</option>)}</select>)}
      {field("message", "Project description", (p) => <textarea {...p} maxLength={4000} />, { full: true })}
      <div className="trap" aria-hidden="true">
        <label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="full stack">
        {problem && <p className="notice bad" role="alert">{problem}</p>}
        <button className="btn gold" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Submit inquiry"}</button>
        <p className="soft">We use these details only to reply to you. Read the <a href="/privacy">privacy notice</a>.</p>
      </div>
    </form>
  );
}
