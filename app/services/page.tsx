import Link from "next/link";
import { Photo } from "@/components/photo";
import { ServiceIcon } from "@/components/service-icon";
import { Cta, PageHero, Value } from "@/components/ui";
import { groups, pricingApproved, services, tiers } from "@/content/services";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Services", "Ten marketing, branding, web, content and AI services from EL-X Marketing, with Starter, Growth and Enterprise packages.", "/services");

export default function Services() {
  return (
    <>
      <PageHero title="Everything your growth needs, from one partner." art="columns">
        <p className="lead soft">Take one service, or combine several into a full marketing programme.</p>
        <div className="btns">
          <Link className="btn gold" href="/contact#inquiry">Request a custom quote</Link>
          <Link className="btn" href="#packages">See packages</Link>
        </div>
      </PageHero>
      <section className="section mist">
        <div className="wrap">
          {groups.map((g) => (
            <div key={g.name}>
              <div className="group-head"><h2>{g.name}</h2><p className="lead soft">{g.line}</p></div>
              <div className={services.filter((s) => s.group === g.name).length === 3 ? "service-cards three" : "service-cards"}>
                {services.filter((s) => s.group === g.name).map((s) => (
                  <article key={s.slug} id={s.slug} className="service-card">
                    <Photo name={s.slug} sizes="(min-width: 72rem) 45vw, 100vw" />
                    <ServiceIcon slug={s.slug} />
                    <h3>{s.title}</h3>
                    <p>{s.benefit}</p>
                    <details>
                      <summary>What is included<span className="sr-only"> in {s.title}</span></summary>
                      <p>{s.description}</p>
                      <dl>
                        <div><dt>What you get</dt><dd><ul className="ticks">{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul></dd></div>
                        <div><dt>Ideal for</dt><dd>{s.idealFor}</dd></div>
                        <div><dt>How it is priced</dt><dd>{s.pricing}</dd></div>
                      </dl>
                    </details>
                    <Link className="text-link" href={`/contact?service=${s.slug}#inquiry`}>Request a quote<span className="sr-only"> for {s.title}</span></Link>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section ink" id="packages">
        <div className="wrap">
          <div className="section-head">
            <h2>Three ways to work together</h2>
            <p className="lead soft">
              {pricingApproved ? "Choose a starting point. We adjust the scope to fit your business." : "These packages are a draft. Prices and contents are not confirmed until EL-X Marketing approves them."}
            </p>
          </div>
          <div className="tiers">
            {tiers.map((t) => (
              <div key={t.name}>
                <h3>{t.name}</h3>
                <div className="price"><Value value={t.price} label="approved price" />{t.price && !pricingApproved && <small>Draft price, not confirmed</small>}</div>
                <p className="soft">{t.summary}</p>
                <ul className="ticks">{t.includes.map((i) => <li key={i}>{i}</li>)}</ul>
                <Link className="btn" href="/contact#inquiry">Ask about {t.name}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Cta title="Not sure which service you need?" text="Describe the problem and we will recommend where to start." />
    </>
  );
}
