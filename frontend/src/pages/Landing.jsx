import { Link } from "react-router-dom";

function Landing() {
  const features = [
    {
      title: "Live Vulnerability Scanning",
      desc: "Scan websites in real time and detect practical security issues instantly.",
      color: "linear-gradient(135deg, #1d4ed8, #1e3a8a)",
    },
    {
      title: "Security Score Reports",
      desc: "Clear risk scoring with structured vulnerability insights.",
      color: "linear-gradient(135deg, #0f766e, #134e4a)",
    },
    {
      title: "Private Scan History",
      desc: "Private user reports, isolated history, and dashboard access.",
      color: "linear-gradient(135deg, #7c3aed, #581c87)",
    },
    {
      title: "Detailed Security Summary",
      desc: "Review risk, solution, and vulnerability analysis clearly.",
      color: "linear-gradient(135deg, #d97706, #92400e)",
    },
    {
      title: "Mobile Friendly Dashboard",
      desc: "Smooth access across desktop, tablet, and mobile devices.",
      color: "linear-gradient(135deg, #db2777, #831843)",
    },
  ];

  const checks = [
    "HTTPS",
    "Content Security Policy",
    "HSTS",
    "Server Exposure",
    "Clickjacking",
    "MIME Sniffing",
    "Referrer Policy",
    "Permissions Policy",
  ];

  // Colorful backgrounds for each check item (vibrant but readable)
  const checkColors = [
    "linear-gradient(135deg, #1e3a8a, #3b82f6)",
    "linear-gradient(135deg, #065f46, #10b981)",
    "linear-gradient(135deg, #6d28d9, #8b5cf6)",
    "linear-gradient(135deg, #b45309, #f59e0b)",
    "linear-gradient(135deg, #9d174d, #ec4899)",
    "linear-gradient(135deg, #0e7f7f, #14b8b6)",
    "linear-gradient(135deg, #831843, #f43f5e)",
    "linear-gradient(135deg, #4c1d95, #a855f7)",
  ];

  return (
    <>
      <style>
        {`
          /* Animated gradient background */
          .animated-bg {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -2;
            background: linear-gradient(-45deg, #020617, #0f172a, #0f0c29, #0a0f1c);
            background-size: 400% 400%;
            animation: gradientFlow 18s ease infinite;
          }

          @keyframes gradientFlow {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          /* Floating particles effect */
          .particles {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
            overflow: hidden;
          }
          .particle {
            position: absolute;
            background: rgba(59, 130, 246, 0.2);
            border-radius: 50%;
            animation: float linear infinite;
          }
          @keyframes float {
            0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
            10% { opacity: 0.6; }
            90% { opacity: 0.6; }
            100% { transform: translateY(-20vh) rotate(360deg); opacity: 0; }
          }

          /* Button hover */
          .btn-primary {
            transition: all 0.25s ease;
            cursor: pointer;
          }
          .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 12px 20px -10px #2563eb80;
            filter: brightness(1.05);
          }
          .btn-secondary {
            transition: all 0.25s ease;
            cursor: pointer;
          }
          .btn-secondary:hover {
            background: rgba(37, 99, 235, 0.15);
            border-color: #3b82f6 !important;
            transform: translateY(-2px);
          }

          /* Smaller feature card */
          .features-row {
  display: flex;
  flex-direction: row;
  gap: 20px;           /* reduced gap */
  overflow-x: auto;
  padding-bottom: 12px;
}
.feature-card {
  flex: 0 0 240px;     /* smaller width */
  transition: all 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.1);
  cursor: default;
  padding: 12px 16px !important;   /* smaller padding */
  min-height: 130px !important;    /* smaller height */
  border-radius: 18px !important;
}
.feature-card h3 {
  font-size: 18px;      /* smaller title */
  margin-bottom: 6px;
}
.feature-card p {
  font-size: 13px;      /* smaller description */
  line-height: 1.4;
}
          /* Work step cards - enhanced */
          .work-step {
            transition: all 0.25s ease;
            cursor: default;
            background: rgba(15, 23, 42, 0.7);
            backdrop-filter: blur(4px);
            border: 1px solid rgba(59,130,246,0.3);
          }
          .work-step:hover {
            transform: translateY(-6px);
            border-color: #3b82f6;
            box-shadow: 0 10px 25px -8px #3b82f6;
            background: rgba(15, 23, 42, 0.9);
          }

          /* Colorful check item */
          .check-item {
            transition: all 0.2s ease;
            cursor: default;
            text-align: center;
            font-weight: 600;
            letter-spacing: 0.3px;
          }
          .check-item:hover {
            transform: scale(1.02) translateY(-2px);
            filter: brightness(1.1);
            box-shadow: 0 8px 20px -6px rgba(0,0,0,0.4);
          }

          /* Footer links */
          .footer-link {
            transition: color 0.2s;
            cursor: pointer;
          }
          .footer-link:hover {
            color: #60a5fa;
            text-decoration: underline;
          }

          /* Terminal cursor */
          @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
          }
          .terminal-cursor {
            animation: blink 1s step-end infinite;
          }
        `}
      </style>

      {/* Animated Background + Particles */}
      <div className="animated-bg"></div>
      <div className="particles" id="particles"></div>

      <div
        style={{
          position: "relative",
          minHeight: "100vh",
          color: "white",
          fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
          padding: "24px 32px",
          zIndex: 1,
        }}
      >
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
            marginBottom: "20px",
          }}
        >
          <h1
            style={{
              fontSize: "clamp(22px, 5vw, 28px)",
              background: "linear-gradient(135deg, #fff, #94a3b8)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              fontWeight: 700,
            }}
          >
            VulnScan
          </h1>
          <div style={{ display: "flex", gap: "24px", color: "#cbd5e1", fontSize: "clamp(12px, 2.8vw, 15px)" }}>
            <span style={{ cursor: "pointer" }}>Features</span>
            <span style={{ cursor: "pointer" }}>Docs</span>
            <span style={{ cursor: "pointer" }}>Pricing</span>
          </div>
        </nav>

        {/* Hero Section (unchanged logic) */}
        <div
          style={{
            marginTop: "40px",
            textAlign: "center",
            maxWidth: "1100px",
            marginInline: "auto",
          }}
        >
          <p
            style={{
              display: "inline-block",
              background: "#0f2b4d",
              padding: "6px 16px",
              borderRadius: "40px",
              color: "#7ab7ff",
              fontSize: "clamp(11px, 2.6vw, 13px)",
              fontWeight: 500,
              backdropFilter: "blur(4px)",
            }}
          >
            🔒 Trusted by learners, developers, and security-first teams
          </p>

          <h1
            style={{
              fontSize: "clamp(42px, 7vw, 72px)",
              lineHeight: "1.2",
              marginTop: "24px",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              background: "linear-gradient(to right, #ffffff, #b9c8ff)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Smart Web Vulnerability
            <br />
            Scanning for Modern Security
          </h1>

          <p
            style={{
              marginTop: "24px",
              fontSize: "clamp(16px, 2vw, 20px)",
              color: "#94a3b8",
              maxWidth: "760px",
              marginInline: "auto",
              lineHeight: 1.5,
            }}
          >
            Run live website scans, identify real vulnerabilities, review security scores,
            and manage reports through a modern security dashboard.
          </p>

          <div
            style={{
              marginTop: "36px",
              display: "flex",
              gap: "18px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link to="/signup">
              <button
                className="btn-primary"
                style={{
                  padding: "14px 32px",
                  borderRadius: "40px",
                  background: "#2563eb",
                  color: "white",
                  fontWeight: 600,
                  fontSize: "16px",
                  boxShadow: "0 8px 20px -6px #2563eb",
                  border: "none",
                }}
              >
                Get Started →
              </button>
            </Link>

            <Link to="/login">
              <button
                className="btn-secondary"
                style={{
                  padding: "14px 32px",
                  borderRadius: "40px",
                  border: "1.5px solid #334155",
                  background: "rgba(15, 23, 42, 0.6)",
                  color: "white",
                  fontWeight: 500,
                  fontSize: "16px",
                  backdropFilter: "blur(4px)",
                }}
              >
                Login
              </button>
            </Link>
          </div>

          <div
            style={{
              marginTop: "28px",
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {["Live Scanning", "Private Reports", "Real Security Checks", "Mobile Ready"].map(
              (item) => (
                <span
                  key={item}
                  style={{
                    background: "#0f172a",
                    padding: "6px 14px",
                    borderRadius: "40px",
                    fontSize: "13px",
                    color: "#cbd5e1",
                    border: "1px solid #1e293b",
                  }}
                >
                  ✦ {item}
                </span>
              )
            )}
          </div>

          {/* Terminal Preview (kept for engagement) */}
          <div
            style={{
              marginTop: "56px",
              background: "#0a0f1c",
              borderRadius: "24px",
              border: "1px solid #1e293b",
              padding: "20px 24px",
              textAlign: "left",
              maxWidth: "720px",
              marginInline: "auto",
              boxShadow: "0 20px 35px -12px black",
            }}
          >
            <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
              <span style={{ width: "12px", height: "12px", background: "#ef4444", borderRadius: "50%" }}></span>
              <span style={{ width: "12px", height: "12px", background: "#f59e0b", borderRadius: "50%" }}></span>
              <span style={{ width: "12px", height: "12px", background: "#10b981", borderRadius: "50%" }}></span>
            </div>
            <div style={{ fontFamily: "monospace", fontSize: "13px", color: "#a5f3c3" }}>
              <span>$ vulnscan scan https://example.com --full</span>
              <div style={{ marginTop: "12px", color: "#94a3b8" }}>
                <span style={{ color: "#facc15" }}>✓</span> HTTPS valid certificate<br />
                <span style={{ color: "#facc15" }}>✓</span> CSP header detected<br />
                <span style={{ color: "#ef4444" }}>⚠</span> Missing HSTS<br />
                <span style={{ color: "#22c55e" }}>🔍</span> Scan completed · Risk score: <strong style={{ color: "#f97316" }}>42/100</strong>
                <span className="terminal-cursor" style={{ display: "inline-block", width: "8px", height: "14px", background: "#fff", marginLeft: "6px", verticalAlign: "middle" }}></span>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section - SMALLER CARDS */}
        <div style={{ marginTop: "100px" }}>
          <h2
            style={{
              textAlign: "center",
              fontSize: "clamp(28px, 5vw, 42px)",
              fontWeight: 700,
            }}
          >
            Powerful Features
          </h2>
          <p
            style={{
              textAlign: "center",
              color: "#94a3b8",
              marginTop: "12px",
              fontSize: "18px",
            }}
          >
            Everything you need to secure your web applications
          </p>

          <div
            style={{
              marginTop: "48px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "24px",
            }}
          >
            {features.map((item) => (
              <div
                key={item.title}
                className="feature-card"
                style={{
                  background: item.color,
                  padding: "18px 20px",
                  borderRadius: "20px",
                  minHeight: "160px",
                  boxShadow: "0 10px 20px -8px rgba(0,0,0,0.3)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "8px" }}>{item.title}</h3>
                <p
                  style={{
                    color: "#f1f5f9",
                    fontSize: "14px",
                    lineHeight: "1.45",
                    opacity: 0.9,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works - ENHANCED (less dry) */}
        <div style={{ marginTop: "40px", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(28px, 5vw, 40px)", fontWeight: 700 }}>
            How It Works
          </h2>
          <p style={{ color: "#94a3b8", marginTop: "5px", fontSize: "15px" }}>
            Simple steps for strong security
          </p>

          <div
            style={{
              marginTop: "10px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))",
              gap: "70px",
            }}
          >
            {[
              { name: "Enter Website URL", icon: "🌐", color: "#3b82f6" },
              { name: "Run Live Scan", icon: "⚡", color: "#f59e0b" },
              { name: "Review Security Report", icon: "📊", color: "#10b981" },
            ].map((step, i) => (
              <div
                key={step.name}
                className="work-step"
                style={{
                  background: "rgba(15, 23, 42, 0.7)",
                  backdropFilter: "blur(4px)",
                  border: "1px solid rgba(59,130,246,0.3)",
                  padding: "28px 20px",
                  borderRadius: "28px",
                  transition: "all 0.25s",
                }}
              >
                <div
                  style={{
                    width: "70px",
                    height: "70px",
                    background: `linear-gradient(135deg, ${step.color}, ${step.color}cc)`,
                    borderRadius: "60px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 18px",
                    fontSize: "34px",
                    fontWeight: 700,
                    boxShadow: `0 0 0 3px ${step.color}30, 0 8px 20px -6px black`,
                  }}
                >
                  {step.icon}
                </div>
                <div
                  style={{
                    fontSize: "22px",
                    fontWeight: 600,
                    background: `linear-gradient(135deg, ${step.color}, white)`,
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    marginBottom: "8px",
                  }}
                >
                  {i + 1}
                </div>
                <p style={{ color: "#f1f5f9", fontSize: "18px", fontWeight: 500 }}>{step.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Security Checks - WITH COLORS */}
        <div style={{ marginTop: "100px", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(28px, 5vw, 40px)", fontWeight: 700 }}>
            What VulnScan Checks
          </h2>
          <p style={{ color: "#94a3b8", marginTop: "12px", fontSize: "18px" }}>
            Comprehensive security checks to protect your website
          </p>

          <div
            style={{
              marginTop: "48px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              gap: "16px",
            }}
          >
            {checks.map((item, idx) => (
              <div
                key={item}
                className="check-item"
                style={{
                  background: checkColors[idx % checkColors.length],
                  padding: "12px 12px",
                  borderRadius: "40px",
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "white",
                  textAlign: "center",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                🛡️ {item}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer
          style={{
            marginTop: "120px",
            paddingTop: "48px",
            borderTop: "1px solid #1e293b",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "36px",
            color: "#94a3b8",
            fontSize: "14px",
          }}
        >
          <div>
            <h4 style={{ color: "white", fontSize: "18px", marginBottom: "16px" }}>Product</h4>
            <p className="footer-link">Scanner</p>
            <p className="footer-link">Summary</p>
            <p className="footer-link">History</p>
            <p className="footer-link">API</p>
          </div>

          <div>
            <h4 style={{ color: "white", fontSize: "18px", marginBottom: "16px" }}>Resources</h4>
            <p className="footer-link">Documentation</p>
            <p className="footer-link">Security Guide</p>
            <p className="footer-link">Support</p>
            <p className="footer-link">Blog</p>
          </div>

          <div>
            <h4 style={{ color: "white", fontSize: "18px", marginBottom: "16px" }}>Company</h4>
            <p className="footer-link">About</p>
            <p className="footer-link">Privacy</p>
            <p className="footer-link">Terms</p>
            <p className="footer-link">Status</p>
          </div>

          <div>
            <h4 style={{ color: "white", fontSize: "18px", marginBottom: "16px" }}>Social</h4>
            <p className="footer-link">🐙 GitHub</p>
            <p className="footer-link">🔗 LinkedIn</p>
            <p className="footer-link">🐦 Twitter</p>
            <p className="footer-link">📧 Contact</p>
          </div>
        </footer>

        <div
          style={{
            textAlign: "center",
            marginTop: "48px",
            paddingBottom: "32px",
            fontSize: "13px",
            color: "#475569",
          }}
        >
          © {new Date().getFullYear()} VulnScan — Secure your web apps with confidence.
        </div>
      </div>

      {/* Script to generate floating particles */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              const container = document.getElementById('particles');
              if (!container) return;
              const particleCount = 40;
              for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                const size = Math.random() * 6 + 2;
                particle.style.width = size + 'px';
                particle.style.height = size + 'px';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.animationDuration = Math.random() * 15 + 8 + 's';
                particle.style.animationDelay = Math.random() * 10 + 's';
                particle.style.opacity = Math.random() * 0.4 + 0.1;
                container.appendChild(particle);
              }
            })();
          `,
        }}
      />
    </>
  );
}

export default Landing;