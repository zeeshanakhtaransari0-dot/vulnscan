import { Link } from "react-router-dom";
import { useState } from "react";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  // Mock data – no real logic change
  const [securityScore] = useState(47);
  const [vulnerabilities] = useState({
    critical: 2,
    high: 4,
    medium: 7,
    low: 12,
  });
  const [lastScan] = useState("2026-04-27 14:32");
  const [previousScore] = useState(62);
  const [scheduledScan] = useState(false);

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
      {/* Header section - unchanged */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h1>Welcome, {user?.name}</h1>
          <p style={{ color: "#94a3b8" }}>Security overview and quick actions</p>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <Link to="/scanner">
            <button
              style={{
                padding: "12px 18px",
                border: "none",
                borderRadius: "8px",
                background: "#2563eb",
                color: "white",
                cursor: "pointer",
              }}
            >
              Scan Website
            </button>
          </Link>

          <Link to="/history">
            <button
              style={{
                padding: "12px 18px",
                border: "none",
                borderRadius: "8px",
                background: "#334155",
                color: "white",
                cursor: "pointer",
              }}
            >
              History
            </button>
          </Link>
        </div>
        
      </div>
<button
  onClick={() => window.location.href = "/"}
  style={{
    padding: "12px 18px",
    border: "none",
    borderRadius: "8px",
    background: "#f70505",
    color: "white",
    cursor: "pointer",
  }}
>
  Back
</button>
      {/* Existing 3 info cards - unchanged */}
      <div
        style={{
          marginTop: "30px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        <div style={{ background: "#1e293b", padding: "20px", borderRadius: "12px" }}>
          <h3>Security Warning</h3>
          <p style={{ color: "#94a3b8" }}>
            Weak headers and exposed server details are common web risks.
          </p>
        </div>

        <div style={{ background: "#1e293b", padding: "20px", borderRadius: "12px" }}>
          <h3>Quick Info</h3>
          <p style={{ color: "#94a3b8" }}>
            Scan websites to detect risks, review security score, and save reports.
          </p>
        </div>

        <div style={{ background: "#1e293b", padding: "20px", borderRadius: "12px" }}>
          <h3>Project Info</h3>
          <p style={{ color: "#94a3b8" }}>
            VulnScan performs live, non-intrusive scans to detect OWASP Top 10
            risks, missing headers, and exposed services.
          </p>
        </div>
      </div>

      {/* NEW SECTION: Security Dashboard Enhancements */}
      <div style={{ marginTop: "40px" }}>
        <h2 style={{ marginBottom: "20px" }}>Security Dashboard</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >
          {/* Security Score Card */}
          <div
            style={{
              background: "#1e293b",
              padding: "20px",
              borderRadius: "12px",
            }}
          >
            <h3>Security Score</h3>
            <div style={{ fontSize: "48px", fontWeight: "bold", margin: "10px 0" }}>
              {securityScore}/100
            </div>
            <div
              style={{
                background: "#334155",
                height: "10px",
                borderRadius: "5px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${securityScore}%`,
                  background: securityScore < 50 ? "#ef4444" : "#eab308",
                  height: "100%",
                }}
              />
            </div>
            <p style={{ color: "#94a3b8", marginTop: "10px", fontSize: "14px" }}>
              {securityScore < 50
                ? "⚠️ Critical – immediate action required"
                : "🟡 Moderate – improvement needed"}
            </p>
            <button
              style={{
                marginTop: "15px",
                background: "transparent",
                border: "1px solid #475569",
                padding: "6px 12px",
                borderRadius: "6px",
                color: "#cbd5e1",
                cursor: "pointer",
              }}
            >
              Compare with previous scan ({previousScore})
            </button>
          </div>

          {/* Vulnerability Breakdown */}
          <div
            style={{
              background: "#1e293b",
              padding: "20px",
              borderRadius: "12px",
            }}
          >
            <h3>Vulnerabilities by Severity</h3>
            <div style={{ marginTop: "15px" }}>
              {[
                { label: "Critical", count: vulnerabilities.critical, color: "#ef4444" },
                { label: "High", count: vulnerabilities.high, color: "#f97316" },
                { label: "Medium", count: vulnerabilities.medium, color: "#eab308" },
                { label: "Low", count: vulnerabilities.low, color: "#3b82f6" },
              ].map((item) => (
                <div key={item.label} style={{ marginBottom: "12px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "4px",
                    }}
                  >
                    <span>{item.label}</span>
                    <span>{item.count}</span>
                  </div>
                  <div
                    style={{
                      background: "#334155",
                      height: "8px",
                      borderRadius: "4px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${(item.count / 25) * 100}%`,
                        background: item.color,
                        height: "100%",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Last Scan & Scheduling */}
          <div
            style={{
              background: "#1e293b",
              padding: "20px",
              borderRadius: "12px",
            }}
          >
            <h3>Scan Status</h3>
            <p style={{ color: "#94a3b8", marginTop: "10px" }}>
              🕒 Last scan: {lastScan}
            </p>
            <div
              style={{
                marginTop: "15px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <label style={{ cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={scheduledScan}
                  onChange={() => {}}
                  style={{ marginRight: "8px" }}
                />
                Weekly automated scan
              </label>
            </div>
            <button
              style={{
                marginTop: "15px",
                background: "#2563eb",
                border: "none",
                padding: "8px 16px",
                borderRadius: "6px",
                color: "white",
                cursor: "pointer",
                width: "100%",
              }}
              onClick={() => alert("Export report – feature coming soon")}
            >
              📄 Export Report (PDF/JSON)
            </button>
          </div>
        </div>

        {/* Remediation Snippet / Playbook */}
        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
            marginTop: "20px",
          }}
        >
          <h3>🔧 Quick Remediation Tip</h3>
          <p style={{ color: "#94a3b8" }}>
            <strong>Missing HSTS header</strong> – Add this line to your .htaccess or server config:
          </p>
          <pre
            style={{
              background: "#0f172a",
              padding: "10px",
              borderRadius: "8px",
              overflowX: "auto",
              color: "#a5f3c3",
            }}
          >
            Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"
          </pre>
        </div>

        {/* Raw request/response mock (optional) */}
        <details
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
            marginTop: "20px",
            cursor: "pointer",
          }}
        >
          <summary style={{ fontWeight: "bold" }}>📡 Raw HTTP Example (from last scan)</summary>
          <pre
            style={{
              background: "#0f172a",
              padding: "10px",
              borderRadius: "8px",
              marginTop: "10px",
              overflowX: "auto",
              color: "#cbd5e1",
              fontSize: "12px",
            }}
          >
            GET / HTTP/1.1
            Host: example.com
            Server: Apache/2.4.41 (Ubuntu)
            X-Powered-By: PHP/7.4
          </pre>
        </details>
      </div>
      
    </div>
  );
}

export default Dashboard;