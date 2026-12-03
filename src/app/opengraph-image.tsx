import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "MSCODE — PT Mscode Inovasi Digital: Software Engineering, System Integration & AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/assets/img/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #0048AC 0%, #002F73 100%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex" }}>
          <div style={{ display: "flex", background: "#fff", borderRadius: 16, padding: "18px 28px" }}>
            <img src={logoSrc} width={285} height={90} alt="" />
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1, letterSpacing: -2, maxWidth: 980 }}>
            Membangun sistem digital untuk institusi yang tidak boleh gagal.
          </div>
          <div style={{ fontSize: 30, marginTop: 24, color: "#C9DAF4" }}>
            Software Engineering · System Integration · AI Integration
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#9FC0F0" }}>
          <span>{site.legalName}</span>
          <span>mscode.id</span>
        </div>
      </div>
    ),
    size
  );
}
