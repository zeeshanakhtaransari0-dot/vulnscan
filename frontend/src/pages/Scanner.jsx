import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Scanner() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  const getSeverityColor = (severity) => {
    if (severity === "High") return "#ef4444";
    if (severity === "Medium") return "#f59e0b";
    return "#22c55e";
  };

  const getScoreStatus = (score) => {
    if (score >= 80) return { label: "Strong", color: "#22c55e" };
    if (score >= 50) return { label: "Moderate", color: "#f59e0b" };
    return { label: "Weak", color: "#ef4444" };
  };

  const handleScan = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "https://vulnscan-82wq.onrender.com/api/scan",
        { url },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setResult(res.data);
    } catch (error) {
      console.log(error);
    }
  };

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
          width: "320px",
          height: "320px",
          background: "rgba(37,99,235,0.14)",
          borderRadius: "999px",
          filter: "blur(90px)",
          top: "8%",
          left: "10%",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "280px",
          height: "280px",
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
            <h1 style={{ fontSize: "36px", marginBottom: "6px" }}>Website Scanner</h1>
            <p style={{ color: "#94a3b8" }}>Run live vulnerability scans</p>
          </div>

          <button
            onClick={() => navigate("/dashboard")}
            style={{
              padding: "12px 18px",
              border: "none",
              borderRadius: "10px",
              background: "#033b51",
              color: "white",
              cursor: "pointer",
            }}
          >
            Back to Dashboard
          </button>
        </div>

        {/* scan box */}
        <div
          style={{
            marginTop: "24px",
            background: "rgba(30,41,59,0.75)",
            border: "1px solid #334155",
            padding: "18px",
            borderRadius: "16px",
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
          }}
        >
          <input
            type="text"
            placeholder="Enter website URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            style={{
              flex: 1,
              minWidth: "260px",
              padding: "10px",
              borderRadius: "13px",
              border: "none",
              outline: "none",
              fontSize: "15px",
            }}
          />

          <button
            onClick={handleScan}
            style={{
              padding: "14px 24px",
              border: "none",
              borderRadius: "10px",
              background: "linear-gradient(135deg, #2563eb, #058ba39d)",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
              boxShadow: "0 10px 25px rgba(37,99,235,0.35)",
            }}
          >
            Scan
          </button>
        </div>

        {!result && (
          <div
            style={{
              marginTop: "60px",
              textAlign: "center",
              color: "#94a3b8",
            }}
          >
            <div style={{ fontSize: "52px" }}>🛡️</div>
            <h2 style={{ color: "white", marginTop: "10px" }}>No scan yet</h2>
            <p>Enter a website URL to begin scanning and review security findings.</p>
          </div>
        )}

        {result && (
          <div style={{ marginTop: "28px" }}>
            {/* quick stats */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: "14px",
              }}
            >
              <div style={{ background: "#1e293b", padding: "18px", borderRadius: "14px" }}>
                <p style={{ color: "#94a3b8", fontSize: "14px" }}>Security Score</p>
                <h2 style={{ marginTop: "8px" }}>
                  {result.score}/100{" "}
                  <span style={{ color: getScoreStatus(result.score).color, fontSize: "14px" }}>
                    {getScoreStatus(result.score).label}
                  </span>
                </h2>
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

            {/* findings */}
            <div style={{ marginTop: "26px" }}>
              <h2>Findings</h2>

              <div
                style={{
                  marginTop: "16px",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                  gap: "16px",
                }}
              >
                {result.findings.map((item, index) => (
                  <div
                    key={index}
                    style={{
                      background: "#1e293b",
                      padding: "18px",
                      borderRadius: "14px",
                      borderLeft: `4px solid ${getSeverityColor(item.severity)}`,
                    }}
                  >
                    <p><strong>Issue:</strong> {item.issue}</p>

                    <p style={{ marginTop: "10px" }}>
                      <strong>Severity:</strong>{" "}
                      <span
                        style={{
                          background: getSeverityColor(item.severity),
                          padding: "4px 10px",
                          borderRadius: "999px",
                          color: "white",
                          fontSize: "12px",
                        }}
                      >
                        {item.severity}
                      </span>
                    </p>

                    <p style={{ marginTop: "10px" }}><strong>Risk:</strong> {item.risk}</p>
                    <p style={{ marginTop: "10px" }}><strong>Recommendation:</strong> {item.recommendation}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* actions */}
            <div style={{ display: "flex", gap: "12px", marginTop: "24px", flexWrap: "wrap" }}>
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
                onClick={() => navigate("/summary", { state: { result } })}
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
                View Full Summary
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Scanner;