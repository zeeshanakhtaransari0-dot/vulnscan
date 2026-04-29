import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async () => {
    try {
     await axios.post("https://vulnscan-82wq.onrender.com/api/auth/signup", form);
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          background: "#1e293b",
          padding: "30px",
          borderRadius: "12px",
          width: "350px",
        }}
      >
        <h1>Sign Up</h1>

        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
          style={{ width: "100%", padding: "12px", marginTop: "15px", borderRadius: "8px", border: "none" }}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          style={{ width: "100%", padding: "12px", marginTop: "15px", borderRadius: "8px", border: "none" }}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          style={{ width: "100%", padding: "12px", marginTop: "15px", borderRadius: "8px", border: "none" }}
        />

        <button
          onClick={handleSignup}
          style={{
            width: "100%",
            marginTop: "20px",
            padding: "12px",
            border: "none",
            borderRadius: "8px",
            background: "#2563eb",
            color: "white",
            cursor: "pointer",
          }}
        >
          Create Account
        </button>

        <p style={{ marginTop: "15px", fontSize: "14px" }}>
          Already have an account? <Link to="/login" style={{ color: "#60a5fa" }}>Login</Link>
        </p>
      </div>
      <button
  onClick={() => window.location.href = "/"}
  style={{
    position: "absolute",
    top: "30px",
    left: "30px",
    padding: "10px 18px",
    border: "none",
    borderRadius: "8px",
    background: "#334155",
    color: "white",
    cursor: "pointer",
  }}
>
  Back
</button>
    </div>
  );
}

export default Signup;