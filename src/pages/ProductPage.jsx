import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { PRODUCTS } from "../utils/data";
import { useShop } from "../context/ShopContext";
import ProductCard from "../components/ui/ProductCard";

export default function ProductPage() {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === Number(id));
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const [selectedSize, setSelectedSize] = useState("");
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("details");

  if (!product) return (
    <div style={{ paddingTop: 120, textAlign: "center" }}>
      <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32 }}>Product not found</p>
      <Link to="/shop" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#888", display: "block", marginTop: 16 }}>← Back to Shop</Link>
    </div>
  );

  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) { alert("Please select a size"); return; }
    addToCart(product, selectedSize, qty);
  };

  return (
    <div style={{ paddingTop: 64, minHeight: "100vh", background: "#fafaf8" }}>
      {/* Breadcrumb */}
      <div style={{ padding: "20px 5%", maxWidth: 1200, margin: "0 auto" }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#aaa" }}>
          <Link to="/" style={{ color: "#aaa" }}>Home</Link> / <Link to="/shop" style={{ color: "#aaa" }}>Shop</Link> / {product.name}
        </p>
      </div>

      {/* Product Detail */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 5% 80px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }}>
        {/* Image */}
        <div style={{ position: "relative" }}>
          <img src={product.img} alt={product.name}
            style={{ width: "100%", height: 560, objectFit: "cover", borderRadius: 4, display: "block" }} />
          {product.tag && (
            <span style={{ position: "absolute", top: 16, left: 16, fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", background: "#1a1a18", color: "#fafaf8", padding: "5px 12px", borderRadius: 2 }}>
              {product.tag}
            </span>
          )}
        </div>

        {/* Info */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24, paddingTop: 16 }}>
          <div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#aaa", marginBottom: 8 }}>{product.category} · {product.gender}</p>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 600, lineHeight: 1.1, marginBottom: 8 }}>{product.name}</h1>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#888" }}>{product.color}</p>
          </div>

          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 40, fontWeight: 700 }}>₹{product.price.toLocaleString()}</p>

          {/* Size selector */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#888" }}>Size</p>
              <a href="#" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#aaa", textDecoration: "underline" }}>Size Guide</a>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {product.sizes.map(s => (
                <button key={s} onClick={() => setSelectedSize(s)}
                  style={{ width: 48, height: 48, border: "1px solid", borderColor: selectedSize === s ? "#1a1a18" : "#ddd", background: selectedSize === s ? "#1a1a18" : "transparent", color: selectedSize === s ? "#fafaf8" : "#555", fontFamily: "'DM Sans', sans-serif", fontSize: 12, borderRadius: 2, cursor: "pointer", transition: "all 0.2s" }}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Qty */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#888" }}>Qty</p>
            <div style={{ display: "flex", alignItems: "center", border: "1px solid #ddd", borderRadius: 2 }}>
              <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: 36, height: 36, background: "none", border: "none", fontSize: 18, cursor: "pointer", color: "#555" }}>−</button>
              <span style={{ width: 36, textAlign: "center", fontFamily: "'DM Sans', sans-serif", fontSize: 14 }}>{qty}</span>
              <button onClick={() => setQty(q => q + 1)} style={{ width: 36, height: 36, background: "none", border: "none", fontSize: 18, cursor: "pointer", color: "#555" }}>+</button>
            </div>
          </div>

          {/* Buttons */}
          <div style={{ display: "flex", gap: 12 }}>
            <button onClick={handleAddToCart}
              style={{ flex: 1, padding: "16px", background: "#1a1a18", color: "#fafaf8", border: "none", fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", borderRadius: 2, cursor: "pointer" }}>
              Add to Cart
            </button>
            <button onClick={() => toggleWishlist(product)}
              style={{ width: 52, height: 52, border: "1px solid #ddd", background: isWishlisted(product.id) ? "#1a1a18" : "transparent", color: isWishlisted(product.id) ? "#fafaf8" : "#555", fontSize: 20, borderRadius: 2, cursor: "pointer" }}>
              {isWishlisted(product.id) ? "♥" : "♡"}
            </button>
          </div>

          {/* Tabs */}
          <div style={{ borderTop: "1px solid #eae7e2", paddingTop: 24 }}>
            <div style={{ display: "flex", gap: 0, marginBottom: 20 }}>
              {["details", "shipping", "returns"].map(t => (
                <button key={t} onClick={() => setTab(t)}
                  style={{ flex: 1, padding: "10px", background: "none", border: "none", borderBottom: `2px solid ${tab === t ? "#1a1a18" : "transparent"}`, fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: tab === t ? "#1a1a18" : "#aaa", cursor: "pointer" }}>
                  {t}
                </button>
              ))}
            </div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#777", lineHeight: 1.8 }}>
              {tab === "details" && <p>100% GOTS-certified organic cotton. Relaxed fit. Machine washable at 30°C. Do not tumble dry. Model wears size M.</p>}
              {tab === "shipping" && <p>Free shipping on orders above ₹2,000. Standard delivery: 5–7 business days. Express delivery: 2–3 business days.</p>}
              {tab === "returns" && <p>15-day hassle-free returns on unworn items in original packaging. Contact us at hello@void.in to initiate a return.</p>}
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div style={{ background: "#f4f2ee", padding: "80px 5%" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 600, marginBottom: 40 }}>You may also like</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 24 }}>
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
