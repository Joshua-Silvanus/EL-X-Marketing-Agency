import { Suspense } from "react";
import { ClickToLoad } from "@/components/click-to-load";
import { InquiryForm } from "@/components/inquiry-form";
import { Photo } from "@/components/photo";
import { PageHero, Value } from "@/components/ui";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { publicEnv } from "@/lib/env";
import { budgets, OTHER_SERVICE } from "@/lib/inquiry";
import { pageMeta } from "@/lib/meta";
import { emailConfigured } from "@/lib/notify";
import { storageConfigured } from "@/lib/store";

export const metadata = pageMeta("Contact", "Talk to EL-X Marketing about your project. Send an inquiry, message us on WhatsApp or book a consultation.", "/contact");

export default function Contact() {
  return (
    <>
      <PageHero title="Let’s talk about what’s next." art="steps">
        <p className="lead soft">Tell us about your business, your idea or the problem you want solved. A few sentences is enough to start.</p>
        <div className="btns">
          {publicEnv.whatsappUrl ? <a className="btn gold" href={publicEnv.whatsappUrl}>Message us on WhatsApp</a> : <a className="btn gold" href="#inquiry">Send an inquiry</a>}
        </div>
      </PageHero>
      <section className="section">
        <div className="wrap contact-grid">
          <div id="inquiry">
            <h2 style={{ marginBottom: "2rem" }}>Project inquiry</h2>
            <Suspense>
              <InquiryForm services={services.map(({ slug, title }) => ({ slug, title }))} other={OTHER_SERVICE} budgets={budgets} connected={storageConfigured || emailConfigured} />
            </Suspense>
          </div>
          <div>
            <h2 style={{ marginBottom: "2rem", fontSize: "1.6rem" }}>Contact details</h2>
            <dl className="details">
              <div><dt>Phone</dt><dd>{site.phone ? <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}>{site.phone}</a> : <Value value={null} label="official phone number" />}</dd></div>
              <div><dt>WhatsApp</dt><dd>{publicEnv.whatsappUrl ? <a href={publicEnv.whatsappUrl}>Start a conversation</a> : <Value value={null} label="WhatsApp Business number" />}</dd></div>
              <div><dt>Email</dt><dd>{site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : <Value value={null} label="business email" />}</dd></div>
              <div><dt>Office</dt><dd><Value value={site.address} label="office address" /></dd></div>
              <div><dt>Opening hours</dt><dd><Value value={site.openingHours} label="opening hours" /></dd></div>
              <div><dt>Social media</dt><dd className="btns">{site.socials.map((s) => s.url ? <a key={s.name} href={s.url} rel="noopener">{s.name}</a> : <Value key={s.name} value={null} label={s.name} />)}</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <section className="section mist" id="book">
        <div className="wrap split">
          <div className="stack"><Photo name="desk" /><h2>Book a consultation</h2><p className="lead soft">A first conversation about your goals, your customers and where to begin.</p></div>
          {publicEnv.calendlyUrl ? (
            <ClickToLoad src={publicEnv.calendlyUrl} title="Choose a consultation time" button="Choose a time" note="This loads the booking calendar from Calendly, which may set its own cookies." height={700} />
          ) : (
            <div className="frame-box">
              <p>Online booking is not connected yet. Send an inquiry and tell us which days suit you.</p>
              <a className="btn solid" href="#inquiry">Go to the inquiry form</a>
            </div>
          )}
        </div>
      </section>
      {site.address && (
        <section className="section">
          <div className="wrap split">
            <div className="stack"><h2>Find us</h2><p>{site.address}</p></div>
            <ClickToLoad src={`https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`} title="Map showing our office" button="Show the map" note="This loads a map from Google, which may set its own cookies." height={420} />
          </div>
        </section>
      )}
    </>
  );
}
