import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ShopProvider } from "./context/ShopContext";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Toast from "./components/ui/Toast";

// Pages
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import { WishlistPage } from "./pages/WishlistPage";
import LoginPage from "./pages/LoginPage";
import { ProfilePage, OrdersPage } from "./pages/ProfilePage";

export default function App() {
  return (
    <BrowserRouter>
      <ShopProvider>
        <Navbar />
        <Routes>
          <Route path="/"           element={<HomePage />} />
          <Route path="/shop"       element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart"       element={<CartPage />} />
          <Route path="/wishlist"   element={<WishlistPage />} />
          <Route path="/login"      element={<LoginPage />} />
          <Route path="/profile"    element={<ProfilePage />} />
          <Route path="/orders"     element={<OrdersPage />} />
        </Routes>
        <Footer />
        <Toast />
      </ShopProvider>
    </BrowserRouter>
  );
}
