import { useEffect, useState } from "react";
import axios from "axios";

function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get("https://vulnscan-82wq.onrender.com/api/history", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setHistory(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchHistory();
  }, []);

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
        <button
  onClick={() => window.location.href = "/dashboard"}
  style={{
    padding: "10px 18px",
    border: "none",
    borderRadius: "8px",
    background: "#334155",
    color: "white",
    cursor: "pointer",
    marginBottom: "20px",
  }}
>
  Back
</button>
      <h1>Scan History</h1>
      <p style={{ color: "#94a3b8" }}>Your saved scan reports</p>

      <div style={{ marginTop: "25px" }}>
        {history.map((scan) => (
          <div
            key={scan._id}
            style={{
              background: "#1e293b",
              padding: "18px",
              borderRadius: "12px",
              marginBottom: "15px",
            }}
          >
            <p><strong>Target:</strong> {scan.target}</p>
            <p><strong>Status:</strong> {scan.status}</p>
            <p><strong>Score:</strong> {scan.score}/100</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default History;