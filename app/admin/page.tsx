import type { Metadata } from "next";
import { adminConfigured, isAdmin } from "@/lib/admin";
import { statuses, type Inquiry } from "@/lib/inquiry";
import { listInquiries, storageConfigured } from "@/lib/store";
import { logout, removeInquiry, updateStatus } from "./actions";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Inquiries", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const date = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" });

export default async function Admin({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  if (!adminConfigured || !storageConfigured) {
    return (
      <div className="wrap admin stack">
        <h1>Dashboard is switched off</h1>
        <p className="measure">To use it, set ADMIN_PASSWORD (12 or more characters), ADMIN_SESSION_SECRET (32 or more) and the inquiry storage variables. The README explains each one.</p>
      </div>
    );
  }
  if (!(await isAdmin())) return <div className="wrap admin stack"><h1>Sign in to inquiries</h1><LoginForm /></div>;

  const { status } = await searchParams;
  let all: Inquiry[];
  try {
    all = await listInquiries();
  } catch (error) {
    console.error("Could not load inquiries", error);
    return <div className="wrap admin stack"><h1>Inquiries could not be loaded</h1><p>The storage service did not respond. Reload the page to try again.</p></div>;
  }
  const shown = status ? all.filter((i) => i.status === status) : all;

  return (
    <div className="wrap admin">
      <div className="admin-bar"><h1>Inquiries</h1><form action={logout}><button className="btn">Sign out</button></form></div>
      <nav className="jump" aria-label="Filter by status" style={{ marginBottom: "2rem" }}>
        <a href="/admin" aria-current={status ? undefined : "page"}>All ({all.length})</a>
        {statuses.map((s) => <a key={s} href={`/admin?status=${encodeURIComponent(s)}`} aria-current={status === s ? "page" : undefined}>{s} ({all.filter((i) => i.status === s).length})</a>)}
      </nav>
      {shown.length === 0 && <p className="lead soft">{all.length ? "No inquiries with this status." : "No inquiries yet. New ones appear here as soon as they are sent."}</p>}
      {shown.map((i) => (
        <article className="lead-item" key={i.id}>
          <h2 style={{ fontSize: "1.35rem" }}>{i.name}{i.company && `, ${i.company}`}</h2>
          <dl>
            <div><dt>Received (UTC)</dt><dd>{date.format(new Date(i.createdAt))}</dd></div>
            <div><dt>Service</dt><dd>{i.service}</dd></div>
            <div><dt>Budget</dt><dd>{i.budget}</dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${i.email}`}>{i.email}</a></dd></div>
            <div><dt>Phone</dt><dd>{i.phone || "Not given"}</dd></div>
          </dl>
          <p className="message">{i.message}</p>
          <div className="lead-actions">
            <form action={updateStatus}>
              <input type="hidden" name="id" value={i.id} />
              <label htmlFor={`s-${i.id}`}>Status</label>
              <select key={i.status} id={`s-${i.id}`} name="status" defaultValue={i.status}>{statuses.map((s) => <option key={s}>{s}</option>)}</select>
              <button className="btn">Save status</button>
            </form>
            <details>
              <summary>Delete</summary>
              <form action={removeInquiry}><input type="hidden" name="id" value={i.id} /><button className="btn">Delete permanently</button></form>
            </details>
          </div>
        </article>
      ))}
    </div>
  );
}
