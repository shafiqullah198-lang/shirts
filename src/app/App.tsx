import { BrowserRouter, Routes, Route, useLocation } from "react-router";
import { AppProvider } from "./context/AppContext";
import { Header } from "./components/Header";
import { CartDrawer } from "./components/CartDrawer";
import { SearchOverlay } from "./components/SearchOverlay";
import { MobileBottomNav } from "./components/MobileBottomNav";
import HomePage from "./pages/HomePage";
import ProductListing from "./pages/ProductListing";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/Checkout";

function AppShell() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const isCheckout = location.pathname === "/checkout";

  return (
    <div className="min-h-screen bg-white">
      {!isCheckout && <Header transparent={isHome} />}
      <CartDrawer />
      <SearchOverlay />

      <main className={!isCheckout && !isHome ? "pb-16 lg:pb-0" : ""}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/category/:slug" element={<ProductListing />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/checkout" element={<Checkout />} />
          {/* Fallback routes */}
          <Route path="/wishlist" element={<ProductListing />} />
          <Route path="/account" element={<ProductListing />} />
          <Route path="/lookbook" element={<ProductListing />} />
        </Routes>
      </main>

      {!isCheckout && <MobileBottomNav />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </BrowserRouter>
  );
}
