import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";

export function ProfilePage() {
  const { user, logout, cart, wishlist } = useShop();
  const navigate = useNavigate();
  const [tab, setTab] = useState("profile");
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "", phone: "", city: "", state: "", pincode: "" });

  if (!user) return (
    <div style={{ paddingTop: 120, textAlign: "center", minHeight: "80vh" }}>
      <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, marginBottom: 16 }}>Please login first</h2>
      <Link to="/login" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", background: "#1a1a18", color: "#fafaf8", padding: "14px 32px", borderRadius: 2 }}>Login</Link>
    </div>
  );

  const handleLogout = () => { logout(); navigate("/"); };

  return (
    <div style={{ paddingTop: 64, minHeight: "100vh", background: "#fafaf8" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "48px 5%" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40 }}>
          <div>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 40, fontWeight: 600 }}>Hello, {user.name} 👋</h1>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#aaa" }}>{user.email}</p>
          </div>
          <button onClick={handleLogout} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", border: "1px solid #eae7e2", background: "transparent", color: "#888", padding: "10px 20px", borderRadius: 2, cursor: "pointer" }}>Logout</button>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 40 }}>
          {[{ label: "Cart Items", value: cart.length, to: "/cart" }, { label: "Wishlist", value: wishlist.length, to: "/wishlist" }, { label: "Orders", value: 0, to: "/orders" }].map(s => (
            <Link key={s.label} to={s.to} style={{ background: "#fff", border: "1px solid #eae7e2", borderRadius: 4, padding: "24px", textAlign: "center", textDecoration: "none" }}>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 40, fontWeight: 700, color: "#1a1a18" }}>{s.value}</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#aaa", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 4 }}>{s.label}</p>
            </Link>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ borderBottom: "1px solid #eae7e2", marginBottom: 32, display: "flex" }}>
          {["profile", "address"].map(t => (
            <button key={t} onClick={() => setTab(t)}
              style={{ padding: "12px 24px", background: "none", border: "none", borderBottom: `2px solid ${tab === t ? "#1a1a18" : "transparent"}`, fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: tab === t ? "#1a1a18" : "#aaa", cursor: "pointer", marginBottom: -1 }}>
              {t}
            </button>
          ))}
        </div>

        <div style={{ background: "#fff", border: "1px solid #eae7e2", borderRadius: 4, padding: 32 }}>
          {tab === "profile" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {[["Full Name", "name", "text"], ["Email", "email", "email"], ["Phone", "phone", "tel"]].map(([label, key, type]) => (
                <div key={key}>
                  <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#888", display: "block", marginBottom: 8 }}>{label}</label>
                  <input type={type} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                    style={{ width: "100%", padding: "12px 14px", border: "1px solid #e0ddd8", borderRadius: 2, fontFamily: "'DM Sans', sans-serif", fontSize: 14, outline: "none" }} />
                </div>
              ))}
              <button style={{ alignSelf: "flex-start", padding: "12px 28px", background: "#1a1a18", color: "#fafaf8", border: "none", borderRadius: 2, fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer" }}>
                Save Changes
              </button>
            </div>
          )}
          {tab === "address" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[["City", "city"], ["State", "state"], ["Pincode", "pincode"]].map(([label, key]) => (
                <div key={key}>
                  <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#888", display: "block", marginBottom: 8 }}>{label}</label>
                  <input type="text" value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                    style={{ width: "100%", padding: "12px 14px", border: "1px solid #e0ddd8", borderRadius: 2, fontFamily: "'DM Sans', sans-serif", fontSize: 14, outline: "none" }} />
                </div>
              ))}
              <button style={{ gridColumn: "span 2", padding: "12px 28px", background: "#1a1a18", color: "#fafaf8", border: "none", borderRadius: 2, fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer" }}>
                Save Address
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function OrdersPage() {
  const { user } = useShop();

  if (!user) return (
    <div style={{ paddingTop: 120, textAlign: "center", minHeight: "80vh" }}>
      <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, marginBottom: 16 }}>Please login to view orders</h2>
      <Link to="/login" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", background: "#1a1a18", color: "#fafaf8", padding: "14px 32px", borderRadius: 2 }}>Login</Link>
    </div>
  );

  return (
    <div style={{ paddingTop: 64, minHeight: "100vh", background: "#fafaf8" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "48px 5%" }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 40, fontWeight: 600, marginBottom: 40 }}>Order History</h1>
        <div style={{ textAlign: "center", padding: "80px 0", background: "#fff", border: "1px solid #eae7e2", borderRadius: 4 }}>
          <p style={{ fontSize: 48, marginBottom: 16 }}>📦</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, marginBottom: 8 }}>No orders yet</h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#aaa", marginBottom: 28 }}>Your orders will appear here once you make a purchase</p>
          <Link to="/shop" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", background: "#1a1a18", color: "#fafaf8", padding: "14px 32px", borderRadius: 2, display: "inline-block" }}>Start Shopping</Link>
        </div>
      </div>
    </div>
  );
}
