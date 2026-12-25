"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type Choice = { analytics: boolean; marketing: boolean };
const KEY = "elx-consent";
const OPEN = "elx-open-consent";

declare global {
  interface Window { fbq?: (...args: unknown[]) => void }
}

export function ConsentButton() {
  return (
    <button type="button" className="link-btn" onClick={() => window.dispatchEvent(new Event(OPEN))}>
      Cookie settings
    </button>
  );
}

/** Asks first, then loads analytics. Rendered only when at least one ID is configured. */
export function Consent({ ga4Id, pixelId }: { ga4Id: string | null; pixelId: string | null }) {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [draft, setDraft] = useState<Choice>({ analytics: false, marketing: false });
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const firstPath = useRef(true);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as Choice | null;
      if (saved) { setChoice(saved); setDraft(saved); } else setOpen(true);
    } catch {
      setOpen(true);
    }
    const show = () => setOpen(true);
    window.addEventListener(OPEN, show);
    return () => window.removeEventListener(OPEN, show);
  }, []);

  // The pixel records the first page itself. GA4 follows page changes on its own.
  useEffect(() => {
    if (firstPath.current) { firstPath.current = false; return; }
    window.fbq?.("track", "PageView");
  }, [path]);

  const save = (next: Choice) => {
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
    const withdrawn = choice && ((choice.analytics && !next.analytics) || (choice.marketing && !next.marketing));
    setChoice(next); setDraft(next); setOpen(false);
    if (withdrawn) {
      for (const c of document.cookie.split("; ")) {
        const name = c.split("=")[0];
        if (!/^(_ga|_fbp|_fbc)/.test(name)) continue;
        const parts = location.hostname.split(".");
        document.cookie = `${name}=; Max-Age=0; path=/`;
        for (let i = 0; i < parts.length - 1; i++) document.cookie = `${name}=; Max-Age=0; path=/; domain=.${parts.slice(i).join(".")}`;
      }
      location.reload(); // a loaded script cannot be unloaded any other way
    }
  };

  return (
    <>
      {choice?.analytics && ga4Id && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`} />
          <Script id="ga4">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga4Id}');`}</Script>
        </>
      )}
      {choice?.marketing && pixelId && (
        <Script id="meta-pixel">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];n.disablePushState=!0;t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`}</Script>
      )}
      {open && (
        <section className="consent" aria-label="Cookie settings">
          <h2>Cookies on this site</h2>
          <p>We would like to measure how the site is used. Nothing loads until you choose.</p>
          <div>
            {ga4Id && (
              <label><input type="checkbox" checked={draft.analytics} onChange={(e) => setDraft({ ...draft, analytics: e.target.checked })} /> Analytics (Google Analytics)</label>
            )}
            {pixelId && (
              <label><input type="checkbox" checked={draft.marketing} onChange={(e) => setDraft({ ...draft, marketing: e.target.checked })} /> Advertising (Meta Pixel)</label>
            )}
          </div>
          <div className="btns">
            <button className="btn" type="button" onClick={() => save({ analytics: false, marketing: false })}>Reject all</button>
            <button className="btn" type="button" onClick={() => save({ analytics: Boolean(ga4Id), marketing: Boolean(pixelId) })}>Accept all</button>
            <button className="btn" type="button" onClick={() => save(draft)}>Save my choices</button>
          </div>
        </section>
      )}
    </>
  );
}
