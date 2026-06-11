import { useState, useEffect } from "react";
import { Search, Heart, User, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { useApp } from "../context/AppContext";

const NAV_ITEMS = [
  {
    label: "New Arrivals",
    href: "/category/new-arrivals",
    mega: false,
  },
  {
    label: "Shirts",
    href: "/category/shirts",
    mega: true,
    featured: {
      image: "https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=400&q=80&fit=crop",
      title: "The Perfect Shirt",
      subtitle: "Premium cotton craftsmanship",
    },
  },
  {
    label: "Trousers",
    href: "/category/trousers",
    mega: true,
    featured: {
      image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=400&q=80&fit=crop",
      title: "Tailored to Perfection",
      subtitle: "Italian wool blend trousers",
    },
  },
  {
    label: "Polo",
    href: "/category/polo",
    mega: false,
  },
  {
    label: "Casual",
    href: "/category/casual",
    mega: false,
  },
  {
    label: "Formal",
    href: "/category/formal",
    mega: true,
    featured: {
      image: "https://images.unsplash.com/photo-1618886614638-80e3c103d31a?w=400&q=80&fit=crop",
      title: "Command Every Room",
      subtitle: "Formal wear that makes a statement",
    },
  },
  {
    label: "Sale",
    href: "/category/sale",
    mega: false,
    accent: true,
  },
];

export function Header({ transparent = false }: { transparent?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setSearchOpen, setCartOpen, cartCount, wishlist } = useApp();
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveMenu(null);
  }, [location.pathname]);

  const isTransparent = transparent && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isTransparent
            ? 'bg-transparent border-transparent'
            : 'bg-white border-b border-[#eaeaea] shadow-[0_1px_0_rgba(0,0,0,0.04)]'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="flex items-center justify-between h-16 md:h-[70px]">
            {/* Logo */}
            <Link
              to="/"
              className={`text-[22px] tracking-[0.22em] uppercase transition-colors duration-300 ${isTransparent ? 'text-white' : 'text-[#111]'}`}
              style={{ fontFamily: 'var(--font-display)', fontWeight: 600, letterSpacing: '0.25em' }}
            >
              ELANO
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8" onMouseLeave={() => setActiveMenu(null)}>
              {NAV_ITEMS.map((item) => (
                <div key={item.label} className="relative" onMouseEnter={() => setActiveMenu(item.label)}>
                  <Link
                    to={item.href}
                    className={`flex items-center gap-1 text-[11px] tracking-[0.18em] uppercase transition-colors duration-200 pb-1 border-b border-transparent hover:border-current ${
                      isTransparent ? 'text-white/90 hover:text-white hover:border-white' : item.accent ? 'text-[#c0392b] hover:border-[#c0392b]' : 'text-[#555] hover:text-[#111] hover:border-[#111]'
                    }`}
                    style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}
                  >
                    {item.label}
                    {item.mega && <ChevronDown size={10} className="opacity-60" />}
                  </Link>
                </div>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setSearchOpen(true)}
                className={`w-10 h-10 flex items-center justify-center transition-colors duration-200 ${isTransparent ? 'text-white hover:text-white/70' : 'text-[#555] hover:text-[#111]'}`}
                aria-label="Search"
              >
                <Search size={18} />
              </button>
              <Link
                to="/wishlist"
                className={`relative w-10 h-10 hidden sm:flex items-center justify-center transition-colors duration-200 ${isTransparent ? 'text-white hover:text-white/70' : 'text-[#555] hover:text-[#111]'}`}
                aria-label="Wishlist"
              >
                <Heart size={18} />
                {wishlist.length > 0 && (
                  <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#111] rounded-full" />
                )}
              </Link>
              <Link
                to="/account"
                className={`w-10 h-10 hidden sm:flex items-center justify-center transition-colors duration-200 ${isTransparent ? 'text-white hover:text-white/70' : 'text-[#555] hover:text-[#111]'}`}
                aria-label="Account"
              >
                <User size={18} />
              </Link>
              <button
                onClick={() => setCartOpen(true)}
                className={`relative w-10 h-10 flex items-center justify-center transition-colors duration-200 ${isTransparent ? 'text-white hover:text-white/70' : 'text-[#555] hover:text-[#111]'}`}
                aria-label="Cart"
              >
                <ShoppingBag size={18} />
                {cartCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#111] text-white text-[9px] rounded-full flex items-center justify-center" style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}>
                    {cartCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={`w-10 h-10 flex items-center justify-center lg:hidden transition-colors duration-200 ${isTransparent ? 'text-white' : 'text-[#555] hover:text-[#111]'}`}
                aria-label="Menu"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mega menu */}
        <AnimatePresence>
          {activeMenu && NAV_ITEMS.find((n) => n.label === activeMenu)?.mega && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="absolute top-full left-0 right-0 bg-white border-b border-[#eaeaea] shadow-lg"
              onMouseEnter={() => setActiveMenu(activeMenu)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <div className="max-w-[1400px] mx-auto px-10 py-8 grid grid-cols-4 gap-8">
                {/* Featured image */}
                {(() => {
                  const item = NAV_ITEMS.find((n) => n.label === activeMenu);
                  return item?.featured ? (
                    <div className="col-span-1">
                      <div className="aspect-[3/4] overflow-hidden">
                        <img
                          src={item.featured.image}
                          alt={item.featured.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-[13px] text-[#111] mt-2" style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '16px' }}>
                        {item.featured.title}
                      </p>
                      <p className="text-[11px] text-[#999] mt-0.5" style={{ fontFamily: 'var(--font-body)' }}>
                        {item.featured.subtitle}
                      </p>
                    </div>
                  ) : null;
                })()}
                <div className="col-span-3 grid grid-cols-3 gap-6">
                  {[['New In', ['Newest Arrivals', 'Trending Now', 'Back in Stock']], ['By Fit', ['Slim Fit', 'Regular Fit', 'Relaxed Fit']], ['By Fabric', ['Cotton', 'Wool Blend', 'Linen', 'Synthetic']]].map(([heading, links]) => (
                    <div key={String(heading)}>
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#999] mb-3" style={{ fontFamily: 'var(--font-body)' }}>
                        {String(heading)}
                      </p>
                      {(links as string[]).map((link) => (
                        <Link
                          key={link}
                          to={`/category/${String(activeMenu).toLowerCase()}`}
                          className="block text-[13px] text-[#444] hover:text-[#111] py-1.5 transition-colors"
                          style={{ fontFamily: 'var(--font-body)' }}
                        >
                          {link}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed inset-0 bg-white z-30 pt-16 overflow-y-auto lg:hidden"
          >
            <nav className="px-6 py-6 space-y-0">
              {NAV_ITEMS.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={item.href}
                    className={`block py-4 text-[22px] border-b border-[#f0f0f0] ${item.accent ? 'text-[#c0392b]' : 'text-[#111]'}`}
                    style={{ fontFamily: 'var(--font-display)', fontWeight: 400 }}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
