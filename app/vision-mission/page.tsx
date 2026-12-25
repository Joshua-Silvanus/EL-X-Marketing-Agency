import { Art } from "@/components/art";
import { Photo } from "@/components/photo";
import { Cta } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Vision & Mission", "The vision, mission and five core values that guide EL-X Marketing.", "/vision-mission");

const values = [
  ["Creativity", "We look for the idea only this business could own."],
  ["Clarity", "We explain our thinking in plain words, including when the news is not good."],
  ["Accountability", "We say what we will do, then show whether it worked."],
  ["Curiosity", "We keep testing and learning, because customers and platforms keep changing."],
  ["Partnership", "We treat your budget, your reputation and your customers as carefully as our own."],
];

export default function VisionMission() {
  return (
    <>
      <section className="page-hero ink">
        <div className="art-box"><Art variant="cross" draw /></div>
        <div className="wrap">
          <h1 className="lead" style={{ letterSpacing: 0, fontStretch: "100%" }}>Our vision</h1>
          <p className="vision">To become a recognised name in marketing and creative solutions, known for helping businesses grow, compete and thrive in a digital world.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap duo">
          <Photo name="table" />
          <div className="stack">
            <h2>Our mission</h2>
            <p className="lead">We help businesses build stronger brands, reach the right people, improve their digital presence and achieve growth they can measure.</p>
          </div>
        </div>
      </section>
      <section className="section mist">
        <div className="wrap">
          <div className="section-head"><h2>Five values we work by</h2></div>
          <ul className="values">{values.map(([t, d]) => <li key={t}><h3>{t}</h3><p className="lead soft">{d}</p></li>)}</ul>
        </div>
      </section>
      <section className="section">
        <div className="wrap photo-cards two">
          <div>
            <Photo name="hands" />
            <h2>Our commitment to clients</h2>
            <ul className="ticks soft">
              <li>You know the goal, cost and timeline first.</li>
              <li>You approve what goes out in your name.</li>
              <li>You see the results, good or bad.</li>
            </ul>
          </div>
          <div>
            <Photo name="ai-marketing" />
            <h2>Innovation and technology</h2>
            <p className="soft">AI helps us research, draft and analyse. People make the decisions.</p>
          </div>
        </div>
      </section>
      <section className="section ink">
        <div className="wrap duo">
          <div className="stack">
            <h2>The Future We Are Building</h2>
            <p className="lead soft">One where a small company with a good product can look, sound and compete like a large one.</p>
          </div>
          <Photo name="city" />
        </div>
      </section>
      <Cta title="Build the next stage with us." text="Bring the ambition. We will help you turn it into a plan." />
    </>
  );
}
