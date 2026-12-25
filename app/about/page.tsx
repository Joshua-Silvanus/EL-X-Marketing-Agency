import Link from "next/link";
import { Photo } from "@/components/photo";
import { Cta, PageHero, Value } from "@/components/ui";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("About us", "Who EL-X Marketing is, how we work, and what makes us different from other marketing agencies.", "/about");

const approach = [
  ["Marketing", "The right channels, run as one programme.", "seo"],
  ["Branding", "A name, voice and look that hold up everywhere.", "brand-identity"],
  ["Digital strategy", "Website, search, social and email, connected.", "web-design"],
  ["Business growth", "Plans built around revenue, not clicks.", "marketing-strategy"],
];
const different = [
  ["Strategy and execution together", "The people who set the plan stay in the work."],
  ["Your business, not our metrics", "Enquiries, sales and repeat customers are the point."],
  ["Technology built in", "We design, build and automate in one team."],
  ["Sized to fit", "Focus for startups. Coordination for larger companies."],
];

export default function About() {
  return (
    <>
      <PageHero title="A growth partner, not another supplier." art="rings">
        <p className="lead soft">EL-X Marketing combines marketing, branding, technology and business strategy, so companies can grow with one clear direction.</p>
      </PageHero>
      <section className="section">
        <div className="wrap duo">
          <div className="stack">
            <h2>Who we are</h2>
            <p className="lead">We help businesses decide what they want to be known for, then build the brand, website and campaigns that get them there.</p>
            <p className="soft">For startups, SMEs and established businesses.</p>
            <p>Based in: <Value value={site.basedIn} label="company location" /></p>
          </div>
          <Photo name="studio" />
        </div>
      </section>
      <section className="section mist">
        <div className="wrap duo">
          <Photo name="writing" />
          <div className="stack">
            <h2>Our story</h2>
            {site.story ? <p className="lead">{site.story}</p> : (
              <>
                <p className="lead">Good businesses are often held back by scattered marketing. EL-X exists to fix that.</p>
                <p><Value value={null} label="founding story, in the founder's own words" /></p>
              </>
            )}
            <p>Founded by: <Value value={site.foundedBy} label="founder name and year" /></p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2>What we do</h2></div>
          <div className="photo-cards">
            {approach.map(([t, d, photo]) => (
              <div key={t}><Photo name={photo} ratio="4 / 5" sizes="(min-width: 60rem) 25vw, 50vw" /><h3>{t}</h3><p className="soft">{d}</p></div>
            ))}
          </div>
          <p style={{ marginTop: "3rem" }}><Link className="text-link" href="/services">See all ten services</Link></p>
        </div>
      </section>
      <section className="section ink">
        <div className="wrap duo">
          <div className="stack">
            <h2>Our philosophy</h2>
            <p className="statement">An original idea gets you noticed. Careful execution gets you chosen.</p>
          </div>
          <Photo name="graphic-design" />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2>Why EL-X</h2></div>
          <div className="points">{different.map(([t, d]) => <div key={t}><h3>{t}</h3><p className="soft">{d}</p></div>)}</div>
        </div>
      </section>
      <Cta title="See if we are the right fit." text="Tell us what you are trying to achieve. If we are not the right team for it, we will say so." />
    </>
  );
}
