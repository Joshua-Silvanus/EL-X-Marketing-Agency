"use client";
import { useState } from "react";

/** Third-party frames load only when asked, so they set no cookies on arrival. */
export function ClickToLoad({ src, title, button, note, height }: { src: string; title: string; button: string; note: string; height: number }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="frame-box">
      {loaded ? (
        <iframe src={src} title={title} height={height} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
      ) : (
        <>
          <button className="btn solid" type="button" onClick={() => setLoaded(true)}>{button}</button>
          <p className="soft">{note}</p>
        </>
      )}
    </div>
  );
}
