import { useLocation, useNavigate } from "react-router-dom";

function Summary() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const result = state?.result;

  if (!result) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#0f172a",
          color: "white",
          padding: "30px",
          fontFamily: "Arial",
        }}
      >
        <h1>No Summary Data Found</h1>
      </div>
    );
  }

  const scoreColor =
    result.score >= 80 ? "#22c55e" : result.score >= 50 ? "#f59e0b" : "#ef4444";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #020617 0%, #0f172a 100%)",
        color: "white",
        padding: "28px",
        fontFamily: "Arial",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* background glow */}
      <div
        style={{
          position: "absolute",
          width: "300px",
          height: "300px",
          background: "rgba(37,99,235,0.14)",
          borderRadius: "999px",
          filter: "blur(90px)",
          top: "8%",
          left: "8%",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "260px",
          height: "260px",
          background: "rgba(124,58,237,0.12)",
          borderRadius: "999px",
          filter: "blur(90px)",
          bottom: "10%",
          right: "8%",
          zIndex: 0,
        }}
      />

      <div style={{ position: "relative", zIndex: 2 }}>
        {/* top bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div>
            <h1 style={{ fontSize: "34px", marginBottom: "6px" }}>Security Summary</h1>
            <p style={{ color: "#94a3b8" }}>Detailed audit report for scanned website</p>
          </div>

          <button
            onClick={() => navigate("/dashboard")}
            style={{
              padding: "12px 18px",
              border: "none",
              borderRadius: "10px",
              background: "#1e293b",
              color: "white",
              cursor: "pointer",
            }}
          >
            Back to Dashboard
          </button>
        </div>

        {/* quick stats */}
        <div
          style={{
            marginTop: "24px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "14px",
          }}
        >
          <div style={{ background: "#1e293b", padding: "18px", borderRadius: "14px" }}>
            <p style={{ color: "#94a3b8", fontSize: "14px" }}>Security Score</p>
            <h2 style={{ marginTop: "8px", color: scoreColor }}>{result.score}/100</h2>
          </div>

          <div style={{ background: "#1e293b", padding: "18px", borderRadius: "14px" }}>
            <p style={{ color: "#94a3b8", fontSize: "14px" }}>Status Code</p>
            <h2 style={{ marginTop: "8px" }}>{result.status}</h2>
          </div>

          <div style={{ background: "#1e293b", padding: "18px", borderRadius: "14px" }}>
            <p style={{ color: "#94a3b8", fontSize: "14px" }}>Total Findings</p>
            <h2 style={{ marginTop: "8px" }}>{result.findings.length}</h2>
          </div>
        </div>

        {/* report cards */}
        <div
          style={{
            marginTop: "24px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "16px",
          }}
        >
          <div style={{ background: "#1e293b", padding: "20px", borderRadius: "14px" }}>
            <h3>Problem</h3>
            <p style={{ color: "#cbd5e1", marginTop: "10px", lineHeight: "1.7" }}>
              The scanned website contains multiple missing protections and weak security
              configurations that may expose users and services to unnecessary risk.
            </p>
          </div>

          <div style={{ background: "#1e293b", padding: "20px", borderRadius: "14px" }}>
            <h3>Vulnerability</h3>
            <p style={{ color: "#cbd5e1", marginTop: "10px", lineHeight: "1.7" }}>
              {result.findings.map((item) => item.issue).join(", ")}
            </p>
          </div>

          <div style={{ background: "#1e293b", padding: "20px", borderRadius: "14px" }}>
            <h3>Solution</h3>
            <p style={{ color: "#cbd5e1", marginTop: "10px", lineHeight: "1.7" }}>
              {result.findings.map((item) => item.recommendation).join(", ")}
            </p>
          </div>

          <div style={{ background: "#1e293b", padding: "20px", borderRadius: "14px" }}>
            <h3>Alternative</h3>
            <p style={{ color: "#cbd5e1", marginTop: "10px", lineHeight: "1.7" }}>
              Apply hardened server policies, secure headers, traffic filtering, and
              safer deployment configurations to reduce long-term exposure.
            </p>
          </div>

          <div
            style={{
              background: "#3f1d1d",
              padding: "20px",
              borderRadius: "14px",
              border: "1px solid #7f1d1d",
            }}
          >
            <h3 style={{ color: "#fca5a5" }}>Risk</h3>
            <p style={{ color: "#fecaca", marginTop: "10px", lineHeight: "1.7" }}>
              {result.findings.map((item) => item.risk).join(", ")}
            </p>
          </div>
        </div>

        {/* footer actions */}
        <div style={{ display: "flex", gap: "12px", marginTop: "26px", flexWrap: "wrap" }}>
          <button
            onClick={() => navigate("/dashboard")}
            style={{
              flex: 1,
              minWidth: "220px",
              padding: "14px",
              border: "none",
              borderRadius: "10px",
              background: "#334155",
              color: "white",
              cursor: "pointer",
            }}
          >
            Back to Dashboard
          </button>

          <button
            onClick={() => navigate("/scanner")}
            style={{
              flex: 1,
              minWidth: "220px",
              padding: "14px",
              border: "none",
              borderRadius: "10px",
              background: "linear-gradient(135deg, #2563eb, #06b6d4)",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Scan Again
          </button>
        </div>
      </div>
    </div>
  );
}

export default Summary;