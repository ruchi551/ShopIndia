import { Link } from "react-router-dom";
import { useShop } from "../../context/ShopContext";

export default function ProductCard({ product }) {
  const { toggleWishlist, isWishlisted, addToCart } = useShop();
  const wishlisted = isWishlisted(product.id);

  return (
    <div className="product-card" style={{ cursor: "pointer" }}>
      <div style={{ position: "relative", overflow: "hidden", borderRadius: 4, marginBottom: 14, background: "#e8e4dc" }}>
        <Link to={`/product/${product.id}`}>
          <img src={product.img} alt={product.name} className="product-img"
            style={{ width: "100%", height: 320, objectFit: "cover", display: "block" }} />
        </Link>

        {/* Tag */}
        {product.tag && (
          <span style={{ position: "absolute", top: 12, left: 12, fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", background: "#1a1a18", color: "#fafaf8", padding: "4px 10px", borderRadius: 2 }}>
            {product.tag}
          </span>
        )}

        {/* Wishlist button */}
        <button onClick={() => toggleWishlist(product)}
          style={{ position: "absolute", top: 12, right: 12, background: wishlisted ? "#1a1a18" : "rgba(255,255,255,0.9)", border: "none", borderRadius: "50%", width: 34, height: 34, fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s", color: wishlisted ? "#fafaf8" : "#555" }}>
          {wishlisted ? "♥" : "♡"}
        </button>

        {/* Overlay */}
        <div className="product-overlay" style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 50%, rgba(0,0,0,0.45))", display: "flex", alignItems: "flex-end", justifyContent: "center", padding: 16, gap: 10 }}>
          <Link to={`/product/${product.id}`}
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", background: "#fafaf8", color: "#1a1a18", padding: "10px 20px", borderRadius: 2, fontWeight: 600 }}>
            View
          </Link>
          <button onClick={() => addToCart(product, product.sizes[1] || product.sizes[0])}
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", background: "#1a1a18", color: "#fafaf8", border: "none", padding: "10px 20px", borderRadius: 2, fontWeight: 600 }}>
            + Cart
          </button>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <Link to={`/product/${product.id}`} style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 19, fontWeight: 600, color: "#1a1a18" }}>{product.name}</Link>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 17, color: "#1a1a18", marginLeft: 8, whiteSpace: "nowrap" }}>₹{product.price.toLocaleString()}</span>
        </div>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#aaa", letterSpacing: "0.06em" }}>{product.color} · {product.gender}</span>
      </div>
    </div>
  );
}
