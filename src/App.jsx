import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CartProvider, useCart } from './context/CartContext';
import { INITIAL_CART_ITEMS } from './data/delishDropData';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import MenuPage from './pages/MenuPage';
import OffersPage from './pages/OffersPage';
import ReviewsPage from './pages/ReviewsPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';

gsap.registerPlugin(ScrollTrigger);

function ToastBanner() {
  const { toast } = useCart();
  if (!toast) return null;
  return (
    <div className="dd-toast" role="status" aria-live="polite">
      {toast}
    </div>
  );
}

export default function App() {
  return (
    <CartProvider initialItems={INITIAL_CART_ITEMS}>
      <BrowserRouter>
        <ScrollToTop />
        <div className="app-shell">
          <Navbar />
          <main className="app-main">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/offers" element={<OffersPage />} />
              <Route path="/reviews" element={<ReviewsPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <ToastBanner />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}
