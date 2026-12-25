import Link from "next/link";
import { site } from "@/content/site";
import { publicEnv } from "@/lib/env";
import { ConsentButton } from "./consent";
import { Mark, Value } from "./ui";

export function Footer() {
  const tracking = publicEnv.ga4Id || publicEnv.metaPixelId;
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="cols">
          <div className="stack">
            <Link className="logo" href="/" aria-label="EL-X Marketing, home"><Mark /><span>EL-X <span>Marketing</span></span></Link>
            <p>{site.tagline}.</p>
          </div>
          <nav aria-label="Footer">
            <h2>Explore</h2>
            <ul>
              {[["/about", "About us"], ["/vision-mission", "Vision & Mission"], ["/services", "Services"], ["/work", "Our work"], ["/team", "Our team"], ["/contact", "Contact"]].map(([href, label]) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </nav>
          <div>
            <h2>Contact</h2>
            <ul>
              <li>{site.phone ? <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}>{site.phone}</a> : <Value value={null} label="phone" />}</li>
              <li>{site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : <Value value={null} label="email" />}</li>
              <li>{publicEnv.whatsappUrl ? <a href={publicEnv.whatsappUrl}>WhatsApp</a> : <Value value={null} label="WhatsApp" />}</li>
              <li><Value value={site.address} label="address" /></li>
            </ul>
          </div>
          <div>
            <h2>Follow</h2>
            <ul>
              {site.socials.map((s) => (
                <li key={s.name}>{s.url ? <a href={s.url} rel="noopener">{s.name}</a> : <Value value={null} label={`${s.name} link`} />}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="base">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span className="btns"><Link href="/privacy">Privacy</Link>{tracking && <ConsentButton />}</span>
        </div>
      </div>
    </footer>
  );
}
