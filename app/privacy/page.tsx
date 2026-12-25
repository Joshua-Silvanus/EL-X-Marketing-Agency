import { Value } from "@/components/ui";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Privacy notice", "How EL-X Marketing handles the information you share through this website.", "/privacy");

export default function Privacy() {
  return (
    <section className="section">
      <div className="wrap prose">
        <h1>Privacy notice</h1>
        <p className="notice">Draft for review. EL-X Marketing should confirm this notice against the law where it operates before launch.</p>
        <h2>What we collect</h2>
        <p>When you send an inquiry, we receive your name, email address, project description, the service and budget you choose, and your company and phone number if you give them.</p>
        <h2>Why we use it</h2>
        <p>We use it to reply to you and discuss your project. We do not sell it.</p>
        <h2>Who processes it</h2>
        <p>The website is hosted by Vercel. Inquiries may be stored with Upstash and sent to us by email through Resend.</p>
        <h2>How long we keep it</h2>
        <p><Value value={null} label="approved retention period" /></p>
        <h2>Cookies</h2>
        <p>If analytics or advertising tools are in use, they load only after you agree, and you can change your choice at any time under Cookie settings in the footer. Your choice is saved in your browser. Maps and booking calendars load only when you ask for them.</p>
        <p>To limit spam, we briefly use your IP address to count how many inquiries are sent from it.</p>
        <h2>Your choices</h2>
        <p>You can ask us to show, correct or delete your information. Contact: <Value value={site.email} label="privacy contact email" /></p>
      </div>
    </section>
  );
}
