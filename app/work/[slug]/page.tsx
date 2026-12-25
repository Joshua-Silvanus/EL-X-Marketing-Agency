import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Art } from "@/components/art";
import { Cta, Value } from "@/components/ui";
import { projects } from "@/content/projects";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  if (!p) return {};
  return {
    ...pageMeta(p.title, p.overview ?? `${p.category} by EL-X Marketing.`, `/work/${p.slug}`),
    robots: p.sample ? { index: false } : undefined,
  };
}

export default async function ProjectPage({ params }: Props) {
  const p = await find(params);
  if (!p) notFound();
  const parts = [
    ["Overview", p.overview, "project overview"],
    ["The challenge", p.challenge, "the client's challenge"],
    ["Our solution", p.solution, "what EL-X did"],
  ] as const;
  return (
    <>
      <section className="section">
        <div className="wrap stack">
          <Link className="text-link" href="/work">All work</Link>
          <h1>{p.title}</h1>
          {p.sample && <p className="notice">This is a sample placeholder. It does not describe a real client or completed project.</p>}
          <dl className="btns" style={{ gap: "1rem 3rem" }}>
            <div><dt className="soft">Client</dt><dd><Value value={p.client} label="client name" /></dd></div>
            <div><dt className="soft">Category</dt><dd>{p.category}</dd></div>
          </dl>
        </div>
      </section>
      <div className="case-cover">{p.cover ? <Image src={p.cover} alt="" fill priority sizes="100vw" style={{ objectFit: "cover" }} /> : <Art variant={p.art} />}</div>
      <section className="section">
        <div className="wrap">
          {parts.map(([title, value, label]) => (
            <div className="split" key={title} style={{ marginBottom: "4rem" }}><h2>{title}</h2><p className="lead"><Value value={value} label={label} /></p></div>
          ))}
          <div className="split" style={{ marginBottom: "4rem" }}>
            <h2>What we delivered</h2>
            {p.deliverables.length ? <ul className="ticks lead">{p.deliverables.map((d) => <li key={d}>{d}</li>)}</ul> : <p><Value value={null} label="final deliverables" /></p>}
          </div>
          <div className="split"><h2>Results</h2><p className="lead"><Value value={p.results} label="results confirmed by the client" /></p></div>
        </div>
      </section>
      <section className="section mist">
        <div className="wrap gallery">
          <h2>Project images</h2>
          {p.gallery.length
            ? p.gallery.map((g) => <Image key={g.src} src={g.src} alt={g.alt} width={1600} height={1000} sizes="(min-width: 82rem) 82rem, 100vw" style={{ width: "100%", height: "auto" }} />)
            : <p><Value value={null} label="project images or video" /></p>}
        </div>
      </section>
      <Cta title="Have something similar in mind?" text="Tell us about it and we will suggest a way forward." />
    </>
  );
}
