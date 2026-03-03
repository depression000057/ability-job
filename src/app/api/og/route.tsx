import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const jobName = searchParams.get("job") || "Unknown";
  const jobTitle = searchParams.get("title") || "";
  const matchScore = searchParams.get("score") || "0";
  const paramsStr = searchParams.get("params") || "50,50,50,50";
  const [comm, spec, mktg, ai] = paramsStr.split(",").map(Number);

  // SVGレーダーチャート用の座標計算
  const cx = 150,
    cy = 150,
    r = 100;
  const angles = [
    -Math.PI / 2,
    0,
    Math.PI / 2,
    Math.PI,
  ];
  const values = [comm, spec, mktg, ai];
  const points = values
    .map((v, i) => {
      const ratio = v / 100;
      const x = cx + r * ratio * Math.cos(angles[i]);
      const y = cy + r * ratio * Math.sin(angles[i]);
      return `${x},${y}`;
    })
    .join(" ");

  // グリッドライン
  const gridLevels = [25, 50, 75, 100];

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          background: "linear-gradient(145deg, #0a0e1a, #1a1f36)",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
          padding: "40px 60px",
        }}
      >
        {/* Left side: Job info */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingRight: "40px",
          }}
        >
          <div
            style={{
              fontSize: "16px",
              color: "#9a94a8",
              marginBottom: "8px",
              display: "flex",
            }}
          >
            ABILITY JOB DIAGNOSIS
          </div>
          <div
            style={{
              fontSize: "18px",
              color: "#9a94a8",
              marginBottom: "12px",
              display: "flex",
            }}
          >
            あなたのジョブは…
          </div>
          <div
            style={{
              fontSize: "48px",
              fontWeight: "900",
              color: "#ffd700",
              marginBottom: "8px",
              display: "flex",
              textShadow:
                "0 0 10px rgba(255,215,0,0.5), 0 0 20px rgba(255,215,0,0.3)",
            }}
          >
            {jobName}
          </div>
          <div
            style={{
              fontSize: "24px",
              fontWeight: "700",
              color: "#ff6b35",
              marginBottom: "24px",
              display: "flex",
            }}
          >
            {jobTitle}
          </div>
          <div
            style={{
              fontSize: "20px",
              color: "#ffd700",
              backgroundColor: "rgba(255,215,0,0.1)",
              border: "1px solid rgba(255,215,0,0.3)",
              padding: "8px 20px",
              borderRadius: "20px",
              display: "flex",
              width: "fit-content",
            }}
          >
            マッチ度 {matchScore}%
          </div>
        </div>

        {/* Right side: Simple chart */}
        <div
          style={{
            width: "320px",
            height: "320px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {/* Parameter bars */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              width: "100%",
            }}
          >
            {[
              { label: "コミュ力", value: comm, color: "#4fc3f7" },
              { label: "専門スキル", value: spec, color: "#ff6b35" },
              { label: "マーケ力", value: mktg, color: "#66bb6a" },
              { label: "AIスキル", value: ai, color: "#ab47bc" },
            ].map((p) => (
              <div
                key={p.label}
                style={{ display: "flex", flexDirection: "column", gap: "4px" }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "14px",
                  }}
                >
                  <span style={{ color: "#e8e0d0" }}>{p.label}</span>
                  <span style={{ color: p.color, fontWeight: "700" }}>
                    {p.value}
                  </span>
                </div>
                <div
                  style={{
                    height: "16px",
                    backgroundColor: "#1a1f36",
                    borderRadius: "8px",
                    overflow: "hidden",
                    display: "flex",
                    border: "1px solid #8b735533",
                  }}
                >
                  <div
                    style={{
                      width: `${p.value}%`,
                      height: "100%",
                      backgroundColor: p.color,
                      borderRadius: "8px",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
