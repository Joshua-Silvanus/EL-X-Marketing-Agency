import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { Art } from "./art";

export function ProjectTile({ project: p }: { project: Project }) {
  return (
    <Link className="tile" href={`/work/${p.slug}`}>
      <div className="cover">
        {p.sample && <span className="badge">Sample placeholder</span>}
        {p.cover ? <Image src={p.cover} alt="" fill sizes="(min-width: 48rem) 50vw, 100vw" /> : <Art variant={p.art} />}
      </div>
      <div>
        <h3>{p.title}</h3>
        <p className="soft">{p.client ? `${p.client}, ${p.category.toLowerCase()}` : p.category}</p>
      </div>
    </Link>
  );
}
