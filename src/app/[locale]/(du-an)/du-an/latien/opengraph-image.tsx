import { ImageResponse } from "next/og";

export const alt = "La Tiên Villa Nha Trang - Đông Hòa Property";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          background: "linear-gradient(135deg, #f5f1e8 0%, #fff8ed 42%, #7f1d1d 100%)",
          color: "#7f1d1d",
          fontFamily: "Arial",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 42,
            border: "2px solid rgba(178, 95, 18, 0.36)",
            borderRadius: 34,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -120,
            width: 420,
            height: 420,
            borderRadius: 420,
            background: "rgba(178, 95, 18, 0.18)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 80,
            bottom: 80,
            width: 360,
            height: 360,
            borderRadius: 360,
            background: "rgba(255, 255, 255, 0.18)",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: "92px 96px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18, color: "#b25f12", fontSize: 28, letterSpacing: 3 }}>
            <div style={{ width: 58, height: 2, background: "#b25f12" }} />
            ĐÔNG HÒA PROPERTY
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 26, maxWidth: 790 }}>
            <div style={{ color: "#7f1d1d", fontSize: 88, fontWeight: 800, lineHeight: 0.94, letterSpacing: 1 }}>
              La Tiên Villa
              <br />
              Nha Trang
            </div>
            <div style={{ color: "#4b5563", fontSize: 34, lineHeight: 1.28 }}>
              Biệt thự compound hạng sang sở hữu địa thế tựa sơn hướng thủy, tiện ích resort 5 sao.
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 20, color: "#7f1d1d", fontSize: 30, fontWeight: 700 }}>
            <span>3 bãi tắm riêng</span>
            <span style={{ color: "#b25f12" }}>•</span>
            <span>Full nội thất</span>
            <span style={{ color: "#b25f12" }}>•</span>
            <span>Nhận nhà 2026</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
