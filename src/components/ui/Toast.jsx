import { useShop } from "../../context/ShopContext";

export default function Toast() {
  const { toast } = useShop();
  if (!toast) return null;
  return (
    <div className="slide-in" style={{
      position: "fixed", bottom: 24, right: 24, zIndex: 999,
      background: toast.type === "error" ? "#c00" : "#1a1a18",
      color: "#fafaf8", padding: "14px 24px", borderRadius: 4,
      fontFamily: "'DM Sans', sans-serif", fontSize: 13,
      boxShadow: "0 8px 32px rgba(0,0,0,0.2)", maxWidth: 320,
    }}>
      {toast.msg}
    </div>
  );
}
