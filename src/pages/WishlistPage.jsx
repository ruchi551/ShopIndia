// WishlistPage.jsx
import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import ProductCard from "../components/ui/ProductCard";

export function WishlistPage() {
  const { wishlist } = useShop();
  return (
    <div style={{ paddingTop: 64, minHeight: "100vh", background: "#fafaf8" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 5%" }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 600, marginBottom: 8 }}>Wishlist</h1>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#aaa", marginBottom: 40 }}>{wishlist.length} saved items</p>
        {wishlist.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <p style={{ fontSize: 56, marginBottom: 20 }}>♡</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, marginBottom: 12 }}>Nothing saved yet</h2>
            <Link to="/shop" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", background: "#1a1a18", color: "#fafaf8", padding: "14px 32px", borderRadius: 2, display: "inline-block", marginTop: 16 }}>Explore Collection</Link>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 24 }}>
            {wishlist.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
