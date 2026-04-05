import { createContext, useContext, useState, useEffect } from "react";

const ShopContext = createContext();

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("void_cart") || "[]"));
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem("void_wishlist") || "[]"));
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("void_user") || "null"));
  const [toast, setToast] = useState(null);

  useEffect(() => { localStorage.setItem("void_cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("void_wishlist", JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem("void_user", JSON.stringify(user)); }, [user]);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  // ── CART ──
  const addToCart = (product, size, qty = 1) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id && i.size === size);
      if (exists) return prev.map(i => i.id === product.id && i.size === size ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { ...product, size, qty }];
    });
    showToast(`${product.name} added to cart!`);
  };

  const removeFromCart = (id, size) => {
    setCart(prev => prev.filter(i => !(i.id === id && i.size === size)));
  };

  const updateQty = (id, size, qty) => {
    if (qty <= 0) return removeFromCart(id, size);
    setCart(prev => prev.map(i => i.id === id && i.size === size ? { ...i, qty } : i));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  // ── WISHLIST ──
  const toggleWishlist = (product) => {
    const inList = wishlist.find(i => i.id === product.id);
    if (inList) {
      setWishlist(prev => prev.filter(i => i.id !== product.id));
      showToast("Removed from wishlist");
    } else {
      setWishlist(prev => [...prev, product]);
      showToast("Added to wishlist ♥");
    }
  };

  const isWishlisted = (id) => wishlist.some(i => i.id === id);

  // ── AUTH ──
  const login = (userData) => { setUser(userData); showToast(`Welcome back, ${userData.name}!`); };
  const logout = () => { setUser(null); showToast("Logged out successfully"); };

  return (
    <ShopContext.Provider value={{
      cart, addToCart, removeFromCart, updateQty, clearCart, cartTotal, cartCount,
      wishlist, toggleWishlist, isWishlisted,
      user, login, logout,
      toast,
    }}>
      {children}
    </ShopContext.Provider>
  );
}

export const useShop = () => useContext(ShopContext);
