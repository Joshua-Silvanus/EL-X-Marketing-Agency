"use client";
import { useState } from "react";
import { categories, type Category, type Project } from "@/content/projects";
import { ProjectTile } from "./project-tile";

export function ProjectFilter({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Category | "Featured" | "All">("All");
  const shown = projects.filter((p) => active === "All" || (active === "Featured" ? p.featured : p.category === active));
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {(["All", "Featured", ...categories] as const).map((c) => (
          <button key={c} type="button" aria-pressed={active === c} onClick={() => setActive(c)}>{c}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{shown.length} {shown.length === 1 ? "project" : "projects"} shown</p>
      <h2 className="sr-only">Projects</h2>
      {shown.length ? (
        <div className="projects">{shown.map((p) => <ProjectTile key={p.slug} project={p} />)}</div>
      ) : (
        <p className="lead">No projects in this category yet.</p>
      )}
    </>
  );
}
