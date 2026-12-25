import Image from "next/image";
import { Photo } from "@/components/photo";
import { Cta, PageHero, Value } from "@/components/ui";
import { team } from "@/content/team";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Our team", "Meet the people behind EL-X Marketing.", "/team");

export default function Team() {
  return (
    <>
      <PageHero title="The People Behind the Ideas" art="waves">
        <p className="lead soft">Good marketing comes from people who take responsibility for it. These are the ones who will know your name, your business and your deadline.</p>
      </PageHero>
      <section className="section">
        <div className="wrap team">
          {team.map((m, i) => (
            <article className="member" key={m.name ?? i}>
              <div className="portrait">
                {m.photo ? <Image src={m.photo} alt={m.name ? `Portrait of ${m.name}` : "Team member portrait"} fill sizes="(min-width: 60rem) 33vw, 100vw" /> : <Value value={null} label="real profile photograph" />}
              </div>
              <div>
                <h2 style={{ fontSize: "1.5rem" }}><Value value={m.name} label="full name" /></h2>
                <p style={{ marginTop: "0.5rem" }}><Value value={m.role} label="actual job title" /></p>
              </div>
              <p className="soft"><Value value={m.bio} label="short biography" /></p>
              <p><strong>Expertise:</strong> {m.expertise.length ? m.expertise.join(", ") : <Value value={null} label="areas of expertise" />}</p>
              {m.linkedin ? <a className="text-link" href={m.linkedin} rel="noopener">LinkedIn<span className="sr-only"> profile of {m.name}</span></a> : !m.name && <Value value={null} label="LinkedIn link, if available" />}
            </article>
          ))}
        </div>
      </section>
      <section className="section mist">
        <div className="wrap duo">
          <div className="stack">
            <h2>One person in charge of every project</h2>
            <p className="lead soft">We share work early and question it openly. You always know who to ask.</p>
          </div>
          <Photo name="hands" />
        </div>
      </section>
      <Cta title="Meet us properly." text="Book a consultation and talk to the people who will do the work." />
    </>
  );
}
