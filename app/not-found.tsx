import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap stack">
        <h1>We can’t find that page.</h1>
        <p className="lead soft">It may have moved, or the address may be mistyped.</p>
        <div className="btns"><Link className="btn solid" href="/">Go to the homepage</Link><Link className="btn" href="/contact">Contact us</Link></div>
      </div>
    </section>
  );
}
