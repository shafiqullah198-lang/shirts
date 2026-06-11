import { Home, Grid3X3, Heart, ShoppingBag, User } from "lucide-react";
import { Link, useLocation } from "react-router";
import { useApp } from "../context/AppContext";

export function MobileBottomNav() {
  const location = useLocation();
  const { cartCount, wishlist, setCartOpen } = useApp();
  const isActive = (href: string) => location.pathname === href;

  const items = [
    { icon: Home, label: "Home", href: "/" },
    { icon: Grid3X3, label: "Shop", href: "/category/new-arrivals" },
    { icon: Heart, label: "Saved", href: "/wishlist", badge: wishlist.length },
    {
      icon: ShoppingBag,
      label: "Bag",
      href: "#",
      badge: cartCount,
      onClick: () => setCartOpen(true),
    },
    { icon: User, label: "Account", href: "/account" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#eaeaea] z-30 lg:hidden safe-area-pb">
      <div className="flex">
        {items.map((item) =>
          item.onClick ? (
            <button
              key={item.label}
              onClick={item.onClick}
              className="flex-1 flex flex-col items-center gap-1 py-3 text-[#888] transition-colors"
            >
              <div className="relative">
                <item.icon size={20} strokeWidth={1.5} />
                {item.badge && item.badge > 0 ? (
                  <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-[#111] text-white text-[8px] rounded-full flex items-center justify-center" style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}>
                    {item.badge}
                  </span>
                ) : null}
              </div>
              <span className="text-[9px] tracking-[0.12em] uppercase" style={{ fontFamily: 'var(--font-body)' }}>
                {item.label}
              </span>
            </button>
          ) : (
            <Link
              key={item.label}
              to={item.href}
              className={`flex-1 flex flex-col items-center gap-1 py-3 transition-colors ${isActive(item.href) ? 'text-[#111]' : 'text-[#888]'}`}
            >
              <div className="relative">
                <item.icon size={20} strokeWidth={1.5} />
                {item.badge && item.badge > 0 ? (
                  <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-[#111] text-white text-[8px] rounded-full flex items-center justify-center" style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}>
                    {item.badge}
                  </span>
                ) : null}
              </div>
              <span className="text-[9px] tracking-[0.12em] uppercase" style={{ fontFamily: 'var(--font-body)' }}>
                {item.label}
              </span>
            </Link>
          )
        )}
      </div>
    </nav>
  );
}
