import { ImageResponse } from "next/og";

export const alt = "EL-X Marketing: your strategic partner in digital growth";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  const i = Array.from({ length: 24 }, (_, n) => n * 8);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0b0b0a", color: "#fff", padding: 80, alignItems: "flex-end" }}>
        <svg width="640" height="630" viewBox="0 0 640 630" style={{ position: "absolute", right: 0, top: 0 }}>
          {i.map((x) => <path key={`a${x}`} d={`M${40 + x} 0 L${400 + x} 630`} stroke="#cda653" strokeWidth="1.5" />)}
          {i.map((x) => <path key={`b${x}`} d={`M${400 + x} 0 L${40 + x} 630`} stroke="#f0d894" strokeWidth="1.5" />)}
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, letterSpacing: -3 }}>EL-X Marketing</div>
          <div style={{ fontSize: 34, color: "#e6c97f", marginTop: 12 }}>Your strategic partner in digital growth</div>
        </div>
      </div>
    ),
    size,
  );
}
