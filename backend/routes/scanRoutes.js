const express = require("express");
const axios = require("axios");

const router = express.Router();
const Scan = require("../models/Scan");
const protect = require("../middleware/authMiddleware");

router.post("/scan", protect, async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ message: "URL is required" });
    }

    const response = await axios.get(url);
    const headers = response.headers;
    const findings = [];

    if (!url.startsWith("https://")) {
      findings.push({
        issue: "HTTPS Not Enabled",
        severity: "High",
        risk: "Data can be intercepted over insecure connection.",
        recommendation: "Use HTTPS with a valid SSL certificate.",
      });
    }

    if (!headers["content-security-policy"]) {
      findings.push({
        issue: "Missing Content-Security-Policy",
        severity: "Medium",
        risk: "Increases risk of XSS attacks.",
        recommendation: "Implement Content-Security-Policy header.",
      });
    }

    if (!headers["x-frame-options"]) {
      findings.push({
        issue: "Missing X-Frame-Options",
        severity: "Medium",
        risk: "Website may be vulnerable to clickjacking.",
        recommendation: "Add X-Frame-Options header.",
      });
    }

    if (!headers["x-content-type-options"]) {
      findings.push({
        issue: "Missing X-Content-Type-Options",
        severity: "Low",
        risk: "Browser may MIME-sniff unsafe content.",
        recommendation: "Set X-Content-Type-Options to nosniff.",
      });
    }

    if (headers["server"]) {
      findings.push({
        issue: "Server Information Exposed",
        severity: "Low",
        risk: "Exposed server details help attackers fingerprint technology.",
        recommendation: "Hide or mask server headers.",
      });
    }
    if (!headers["strict-transport-security"]) {
  findings.push({
    issue: "Missing HSTS",
    severity: "Medium",
    risk: "Connection may be vulnerable to protocol downgrade attacks.",
    recommendation: "Enable Strict-Transport-Security header.",
  });
}

if (!headers["referrer-policy"]) {
  findings.push({
    issue: "Missing Referrer-Policy",
    severity: "Low",
    risk: "Referrer information may leak sensitive browsing data.",
    recommendation: "Add Referrer-Policy header.",
  });
}

if (!headers["permissions-policy"]) {
  findings.push({
    issue: "Missing Permissions-Policy",
    severity: "Low",
    risk: "Browser features may be exposed unnecessarily.",
    recommendation: "Add Permissions-Policy header.",
  });
}

if (headers["x-powered-by"]) {
  findings.push({
    issue: "Technology Exposure",
    severity: "Low",
    risk: "Exposed framework details help attackers fingerprint the stack.",
    recommendation: "Hide X-Powered-By header.",
  });
}
let score = 100;

findings.forEach((item) => {
  if (item.severity === "High") score -= 30;
  if (item.severity === "Medium") score -= 15;
  if (item.severity === "Low") score -= 5;
});

if (score < 0) score = 0;
await Scan.create({
  user: req.user.id,
  target: url,
  status: response.status,
  score,
  findings,
});
    res.json({
      success: true,
      target: url,
      status: response.status,
      score,
      findings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Scan failed",
      error: error.message,
    });
  }
});
router.get("/history", protect, async (req, res) => {
  try {
    const scans = await Scan.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(scans);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch scan history" });
  }
});
module.exports = router;