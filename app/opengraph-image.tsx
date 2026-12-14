import { ImageResponse } from "next/og";

export const alt = "Ro & Co. Software for the way you work.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ background: "#151915", color: "#f3f3e9", width: "100%", height: "100%", display: "flex", flexDirection: "column", padding: "56px 72px", justifyContent: "space-between" }}>
      <div style={{ display: "flex", fontSize: 31, fontWeight: 700, letterSpacing: 1 }}>RO &amp; CO.</div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 83, fontWeight: 700, letterSpacing: -4, lineHeight: 1.03 }}><span>Software for the way</span><span style={{ color: "#d4fa8b" }}>you work.</span></div>
      <div style={{ display: "flex", justifyContent: "space-between", color: "#c2ccbc", borderTop: "1px solid #465342", paddingTop: 23, fontSize: 24 }}><span>Independent digital product studio</span><span>01 / ROLU · Launching soon</span></div>
    </div>, size,
  );
}
