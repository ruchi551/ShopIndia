import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";

export default function LoginPage() {
  const [mode, setMode] = useState("login"); // login | signup
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useShop();
  const navigate = useNavigate();

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      // Simulated auth — replace with real API call
      await new Promise(r => setTimeout(r, 800));
      if (mode === "login" && form.email && form.password) {
        login({ id: 1, name: form.email.split("@")[0], email: form.email, role: "user" });
        navigate("/profile");
      } else if (mode === "signup" && form.name && form.email && form.password) {
        login({ id: 1, name: form.name, email: form.email, role: "user" });
        navigate("/");
      } else {
        setError("Please fill all fields");
      }
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ paddingTop: 64, minHeight: "100vh", background: "#f4f2ee", display: "flex", alignItems: "center", justifyContent: "center", padding: "100px 5%" }}>
      <div style={{ background: "#fff", borderRadius: 4, padding: "48px 40px", width: "100%", maxWidth: 420, border: "1px solid #eae7e2" }}>
        {/* Logo */}
        <Link to="/" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 700, letterSpacing: "0.12em", color: "#1a1a18", display: "block", textAlign: "center", marginBottom: 32 }}>VØID</Link>

        {/* Tabs */}
        <div style={{ display: "flex", marginBottom: 32, borderBottom: "1px solid #eae7e2" }}>
          {["login", "signup"].map(m => (
            <button key={m} onClick={() => { setMode(m); setError(""); }}
              style={{ flex: 1, padding: "12px 0", background: "none", border: "none", borderBottom: `2px solid ${mode === m ? "#1a1a18" : "transparent"}`, fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", color: mode === m ? "#1a1a18" : "#aaa", cursor: "pointer", marginBottom: -1 }}>
              {m === "login" ? "Login" : "Sign Up"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {mode === "signup" && (
            <div>
              <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#888", display: "block", marginBottom: 8 }}>Full Name</label>
              <input type="text" value={form.name} onChange={e => update("name", e.target.value)} placeholder="Ruchi Kumari" required={mode === "signup"}
                style={{ width: "100%", padding: "12px 14px", border: "1px solid #e0ddd8", borderRadius: 2, fontFamily: "'DM Sans', sans-serif", fontSize: 14, outline: "none", background: "#fafaf8" }} />
            </div>
          )}
          <div>
            <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#888", display: "block", marginBottom: 8 }}>Email</label>
            <input type="email" value={form.email} onChange={e => update("email", e.target.value)} placeholder="you@email.com" required
              style={{ width: "100%", padding: "12px 14px", border: "1px solid #e0ddd8", borderRadius: 2, fontFamily: "'DM Sans', sans-serif", fontSize: 14, outline: "none", background: "#fafaf8" }} />
          </div>
          <div>
            <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#888", display: "block", marginBottom: 8 }}>Password</label>
            <input type="password" value={form.password} onChange={e => update("password", e.target.value)} placeholder="••••••••" required
              style={{ width: "100%", padding: "12px 14px", border: "1px solid #e0ddd8", borderRadius: 2, fontFamily: "'DM Sans', sans-serif", fontSize: 14, outline: "none", background: "#fafaf8" }} />
          </div>

          {error && <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#c00" }}>{error}</p>}

          <button type="submit" disabled={loading}
            style={{ padding: "14px", background: loading ? "#888" : "#1a1a18", color: "#fafaf8", border: "none", borderRadius: 2, fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", cursor: loading ? "not-allowed" : "pointer", marginTop: 8 }}>
            {loading ? "Please wait..." : mode === "login" ? "Login" : "Create Account"}
          </button>
        </form>

        {mode === "login" && (
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#aaa", textAlign: "center", marginTop: 20 }}>
            Don't have an account? <button onClick={() => setMode("signup")} style={{ background: "none", border: "none", color: "#1a1a18", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontSize: 12, textDecoration: "underline" }}>Sign up</button>
          </p>
        )}
      </div>
    </div>
  );
}
