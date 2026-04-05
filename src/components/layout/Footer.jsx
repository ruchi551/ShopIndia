import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer style={{ background: "#111", borderTop: "1px solid #1e1e1c", padding: "60px 5% 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 40, marginBottom: 48 }}>
          <div>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 700, letterSpacing: "0.12em", color: "#fafaf8", display: "block", marginBottom: 12 }}>VØID</span>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#555", lineHeight: 1.8 }}>Minimal clothing for deliberate people. Made in India.</p>
          </div>
          {[
            { title: "Shop", links: [{ l: "All Products", to: "/shop" }, { l: "Men", to: "/shop?gender=Men" }, { l: "Women", to: "/shop?gender=Women" }, { l: "New Arrivals", to: "/shop?tag=New" }] },
            { title: "Help", links: [{ l: "FAQ", to: "/#faq" }, { l: "Shipping", to: "#" }, { l: "Returns", to: "#" }, { l: "Size Guide", to: "#" }] },
            { title: "Account", links: [{ l: "Login", to: "/login" }, { l: "My Orders", to: "/orders" }, { l: "Wishlist", to: "/wishlist" }, { l: "Profile", to: "/profile" }] },
          ].map(col => (
            <div key={col.title}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "#555", marginBottom: 16 }}>{col.title}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {col.links.map(l => (
                  <Link key={l.l} to={l.to} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#444", transition: "color 0.2s" }}
                    onMouseEnter={e => e.target.style.color = "#aaa"}
                    onMouseLeave={e => e.target.style.color = "#444"}>
                    {l.l}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid #222", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#444" }}>© 2026 VØID Clothing. All rights reserved.</p>
          <div style={{ display: "flex", gap: 20 }}>
            {["Privacy", "Terms", "Instagram"].map(l => (
              <a key={l} href="#" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#444", letterSpacing: "0.08em" }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
