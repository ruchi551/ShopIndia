import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";

export default function CartPage() {
  const { cart, removeFromCart, updateQty, cartTotal, clearCart } = useShop();

  if (cart.length === 0) return (
    <div style={{ paddingTop: 120, textAlign: "center", minHeight: "80vh" }}>
      <p style={{ fontSize: 64, marginBottom: 20 }}>🛒</p>
      <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, marginBottom: 12 }}>Your cart is empty</h2>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#888", marginBottom: 32 }}>Add some pieces to get started</p>
      <Link to="/shop" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", background: "#1a1a18", color: "#fafaf8", padding: "14px 32px", borderRadius: 2 }}>Browse Shop</Link>
    </div>
  );

  return (
    <div style={{ paddingTop: 64, minHeight: "100vh", background: "#fafaf8" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 5%" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40 }}>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 600 }}>Your Cart</h1>
          <button onClick={clearCart} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#aaa", background: "none", border: "none", letterSpacing: "0.08em", cursor: "pointer" }}>Clear all</button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 48 }}>
          {/* Items */}
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {cart.map((item, i) => (
              <div key={`${item.id}-${item.size}`} style={{ display: "flex", gap: 20, padding: "24px 0", borderBottom: "1px solid #eae7e2" }}>
                <img src={item.img} alt={item.name} style={{ width: 100, height: 120, objectFit: "cover", borderRadius: 4, flexShrink: 0 }} />
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <Link to={`/product/${item.id}`} style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 600, color: "#1a1a18" }}>{item.name}</Link>
                    <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 600 }}>₹{(item.price * item.qty).toLocaleString()}</span>
                  </div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#aaa" }}>{item.color} · Size: {item.size}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", border: "1px solid #e0ddd8", borderRadius: 2 }}>
                      <button onClick={() => updateQty(item.id, item.size, item.qty - 1)} style={{ width: 32, height: 32, background: "none", border: "none", fontSize: 16, cursor: "pointer", color: "#555" }}>−</button>
                      <span style={{ width: 32, textAlign: "center", fontFamily: "'DM Sans', sans-serif", fontSize: 14 }}>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.size, item.qty + 1)} style={{ width: 32, height: 32, background: "none", border: "none", fontSize: 16, cursor: "pointer", color: "#555" }}>+</button>
                    </div>
                    <button onClick={() => removeFromCart(item.id, item.size)} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#bbb", background: "none", border: "none", cursor: "pointer", letterSpacing: "0.06em" }}>Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div style={{ background: "#fff", border: "1px solid #eae7e2", borderRadius: 4, padding: 32, height: "fit-content", position: "sticky", top: 80 }}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 600, marginBottom: 24 }}>Order Summary</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#888" }}>Subtotal</span>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18 }}>₹{cartTotal.toLocaleString()}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#888" }}>Shipping</span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: cartTotal >= 2000 ? "#6a9e6a" : "#888" }}>
                  {cartTotal >= 2000 ? "FREE" : "₹99"}
                </span>
              </div>
              {cartTotal < 2000 && (
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#c8a96e" }}>Add ₹{(2000 - cartTotal).toLocaleString()} more for free shipping</p>
              )}
              <div style={{ borderTop: "1px solid #eae7e2", paddingTop: 14, display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600 }}>Total</span>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 700 }}>₹{(cartTotal + (cartTotal >= 2000 ? 0 : 99)).toLocaleString()}</span>
              </div>
            </div>
            <Link to="/checkout" style={{ display: "block", textAlign: "center", fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", background: "#1a1a18", color: "#fafaf8", padding: "16px", borderRadius: 2 }}>
              Proceed to Checkout
            </Link>
            <Link to="/shop" style={{ display: "block", textAlign: "center", fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#aaa", marginTop: 14, letterSpacing: "0.06em" }}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
