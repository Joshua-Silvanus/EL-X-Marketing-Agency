import type { Metadata } from "next";
import Link from "next/link";
import { Art } from "@/components/art";
import { Photo } from "@/components/photo";
import { ProjectTile } from "@/components/project-tile";
import { Cta } from "@/components/ui";
import { projects } from "@/content/projects";
import { groups, services } from "@/content/services";
import { site, testimonials } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const reasons = [
  ["One team", "Strategy, brand, website and campaigns, planned together."],
  ["Business first", "We start with how you make money, then pick the channels."],
  ["Clear numbers", "We agree what matters before we start, then report on it."],
];

const steps = [
  ["Understand", "Your business, customers and competitors."],
  ["Plan", "A direction, a budget and clear measures."],
  ["Create", "We design, build and launch. You approve."],
  ["Improve", "We keep what works and change what does not."],
];

const groupPhoto = { Position: "web-design", Reach: "phone", Build: "content-video" };

export default function Home() {
  return (
    <>
      <section className="hero ink">
        <div className="art-box"><Art variant="cross" draw /></div>
        <div className="wrap">
          <h1>Be the brand they choose next.</h1>
          <p className="lead">
            EL-X Marketing is your strategic partner in digital growth. We bring marketing, branding, technology and business strategy together in one team.
          </p>
          <div className="btns">
            <Link className="btn gold" href="/contact#book">Book a consultation</Link>
            <Link className="btn" href="/services">See our services</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap duo">
          <div className="stack">
            <h2>Your marketing, all pulling the same way.</h2>
            <p className="lead soft">Most businesses buy marketing in pieces. We put the pieces together.</p>
            <Link className="text-link" href="/about">More about EL-X</Link>
          </div>
          <div className="photo-pair">
            <Photo name="table" ratio="4 / 5" sizes="(min-width: 56rem) 33vw, 60vw" />
            <Photo name="cafe" ratio="1" sizes="(min-width: 56rem) 25vw, 45vw" />
          </div>
        </div>
      </section>

      <section className="section mist">
        <div className="wrap">
          <div className="section-head"><h2>Ten services, three jobs to do</h2></div>
          <div className="service-groups">
            {groups.map((g) => (
              <div key={g.name}>
                <Photo name={groupPhoto[g.name]} sizes="(min-width: 64rem) 33vw, 100vw" />
                <h3>{g.name}</h3>
                <p className="soft">{g.line}</p>
                <ul>
                  {services.filter((s) => s.group === g.name).map((s) => (
                    <li key={s.slug}><Link href={`/services#${s.slug}`}>{s.title}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section ink">
        <div className="wrap">
          <div className="duo">
            <Photo name="filming" ratio="1" />
            <div className="stack">
              <h2>Why work this way</h2>
              <div className="rules">
                {reasons.map(([title, text]) => <div key={title}><h3>{title}</h3><p className="soft">{text}</p></div>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Featured work</h2>
            <p className="lead soft">
              {projects.some((p) => p.sample)
                ? "These are sample placeholders showing how projects will be presented. Real work will replace them."
                : "A selection of recent projects."}
            </p>
          </div>
          <div className="projects">{projects.filter((p) => p.featured).map((p) => <ProjectTile key={p.slug} project={p} />)}</div>
          <p style={{ marginTop: "3rem" }}><Link className="text-link" href="/work">See all work</Link></p>
        </div>
      </section>

      <section className="section mist">
        <div className="wrap">
          <div className="section-head"><h2>How we get to a result</h2></div>
          <ol className="steps">{steps.map(([title, text]) => <li key={title}><h3>{title}</h3><p className="soft">{text}</p></li>)}</ol>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head"><h2>What clients say</h2></div>
            <div className="points">
              {testimonials.map((t) => (
                <figure key={t.name}><blockquote className="lead">{t.quote}</blockquote><figcaption className="soft">{t.name}, {t.role}, {t.company}</figcaption></figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <Cta title="Tell us where you want the business to be." text={`${site.name} works with startups, SMEs and established businesses. Start with a conversation about your goals.`} />
    </>
  );
}
