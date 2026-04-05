import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useShop } from "../../context/ShopContext";

export default function Navbar() {
  const { cartCount, wishlist, user, logout } = useShop();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const navLinks = [
    { label: "Shop", to: "/shop" },
    { label: "Men", to: "/shop?gender=Men" },
    { label: "Women", to: "/shop?gender=Women" },
    { label: "About", to: "/#story" },
  ];

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 300,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 5%", height: 64,
        background: scrolled ? "rgba(250,250,248,0.96)" : "rgba(250,250,248,0.80)",
        backdropFilter: "blur(14px)",
        borderBottom: scrolled ? "1px solid rgba(0,0,0,0.07)" : "1px solid transparent",
        transition: "all 0.3s ease",
      }}>
        {/* Logo */}
        <Link to="/" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 700, letterSpacing: "0.12em", color: "#1a1a18" }}>VØID</Link>

        {/* Desktop Nav Links */}
        <div className="hide-mobile" style={{ display: "flex", gap: 32 }}>
          {navLinks.map(l => (
            <Link key={l.label} to={l.to}
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: "#777", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "#1a1a18"}
              onMouseLeave={e => e.target.style.color = "#777"}>
              {l.label}
            </Link>
          ))}
        </div>

        {/* Icons */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* Search */}
          <button onClick={() => setSearchOpen(!searchOpen)}
            style={{ background: "none", border: "none", fontSize: 18, color: "#555", padding: 4 }}>
            🔍
          </button>

          {/* Wishlist */}
          <Link to="/wishlist" style={{ position: "relative", fontSize: 18, color: "#555" }}>
            ♡
            {wishlist.length > 0 && (
              <span style={{ position: "absolute", top: -6, right: -8, background: "#c8a96e", color: "#fff", fontSize: 9, borderRadius: "50%", width: 16, height: 16, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif" }}>
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link to="/cart" style={{ position: "relative", fontSize: 18, color: "#555" }}>
            🛒
            {cartCount > 0 && (
              <span style={{ position: "absolute", top: -6, right: -8, background: "#1a1a18", color: "#fff", fontSize: 9, borderRadius: "50%", width: 16, height: 16, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif" }}>
                {cartCount}
              </span>
            )}
          </Link>

          {/* User */}
          {user ? (
            <div style={{ position: "relative" }} className="hide-mobile">
              <Link to="/profile" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "#555" }}>
                {user.name?.split(" ")[0]}
              </Link>
            </div>
          ) : (
            <Link to="/login" className="hide-mobile"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", background: "#1a1a18", color: "#fafaf8", padding: "9px 18px", borderRadius: 2 }}>
              Login
            </Link>
          )}

          {/* Hamburger */}
          <button className="show-mobile" onClick={() => setMenuOpen(!menuOpen)}
            style={{ display: "none", background: "none", border: "none", fontSize: 22, color: "#1a1a18" }}>
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* Search Bar */}
      {searchOpen && (
        <div style={{ position: "fixed", top: 64, left: 0, right: 0, zIndex: 299, background: "#fafaf8", borderBottom: "1px solid #eae7e2", padding: "16px 5%" }}>
          <form onSubmit={handleSearch} style={{ display: "flex", gap: 12, maxWidth: 600, margin: "0 auto" }}>
            <input
              autoFocus
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{ flex: 1, padding: "12px 16px", border: "1px solid #e0ddd8", borderRadius: 2, fontFamily: "'DM Sans', sans-serif", fontSize: 14, background: "#fff", outline: "none" }}
            />
            <button type="submit"
              style={{ padding: "12px 24px", background: "#1a1a18", color: "#fafaf8", border: "none", borderRadius: 2, fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Search
            </button>
            <button type="button" onClick={() => setSearchOpen(false)}
              style={{ padding: "12px", background: "transparent", border: "1px solid #e0ddd8", borderRadius: 2, fontSize: 16, color: "#888" }}>
              ✕
            </button>
          </form>
        </div>
      )}

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{ position: "fixed", top: 64, left: 0, right: 0, zIndex: 298, background: "#fafaf8", borderBottom: "1px solid #eee", padding: "16px 5% 24px", display: "flex", flexDirection: "column", gap: 0 }}>
          {navLinks.map(l => (
            <Link key={l.label} to={l.to}
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "#333", padding: "14px 0", borderBottom: "1px solid #f0ede8" }}>
              {l.label}
            </Link>
          ))}
          {user ? (
            <>
              <Link to="/profile" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "#333", padding: "14px 0", borderBottom: "1px solid #f0ede8" }}>Profile</Link>
              <button onClick={logout} style={{ background: "none", border: "none", textAlign: "left", fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "#c00", padding: "14px 0" }}>Logout</button>
            </>
          ) : (
            <Link to="/login" style={{ marginTop: 12, textAlign: "center", background: "#1a1a18", color: "#fafaf8", padding: 14, borderRadius: 2, fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase" }}>
              Login / Sign Up
            </Link>
          )}
        </div>
      )}
    </>
  );
}
