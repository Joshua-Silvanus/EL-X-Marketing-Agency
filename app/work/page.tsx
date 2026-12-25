import { ProjectFilter } from "@/components/project-filter";
import { Cta, PageHero } from "@/components/ui";
import { projects } from "@/content/projects";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Our work", "Brand identity, website, social media, advertising, video and strategy projects by EL-X Marketing.", "/work");

export default function Work() {
  return (
    <>
      <PageHero title="Judge us by the work." art="fan">
        <p className="lead soft">
          {projects.some((p) => p.sample)
            ? "Projects marked as samples are placeholders. They show the format, not completed client work."
            : "What the client needed, what we made, and what changed."}
        </p>
      </PageHero>
      <section className="section"><div className="wrap"><ProjectFilter projects={projects} /></div></section>
      <Cta title="Your project could be next." text="Tell us what you want to launch, fix or grow." />
    </>
  );
}
