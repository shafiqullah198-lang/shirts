import { Link } from "react-router";
import { Instagram, Twitter, Youtube, ArrowRight } from "lucide-react";
import { useState } from "react";

const LINKS = {
  Shop: [
    { label: "New Arrivals", href: "/category/new-arrivals" },
    { label: "Shirts", href: "/category/shirts" },
    { label: "Trousers", href: "/category/trousers" },
    { label: "Polo Shirts", href: "/category/polo" },
    { label: "Casual Wear", href: "/category/casual" },
    { label: "Formal Wear", href: "/category/formal" },
    { label: "Sale", href: "/category/sale" },
  ],
  Help: [
    { label: "Size Guide", href: "#" },
    { label: "Shipping & Delivery", href: "#" },
    { label: "Returns & Exchanges", href: "#" },
    { label: "Care Instructions", href: "#" },
    { label: "Contact Us", href: "#" },
    { label: "FAQ", href: "#" },
  ],
  Company: [
    { label: "Our Story", href: "#" },
    { label: "Sustainability", href: "#" },
    { label: "Craftsmanship", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
  ],
};

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#111] text-white">
      {/* Newsletter banner */}
      <div className="border-b border-white/10 py-14 px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <h3 className="text-white leading-tight mb-2" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(24px, 3vw, 36px)' }}>
              Join the ELANO Circle
            </h3>
            <p className="text-white/50 text-[13px]" style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}>
              Exclusive access to new arrivals, private sales, and style guides.
            </p>
          </div>
          {subscribed ? (
            <div className="flex items-center gap-2 text-white/70">
              <span className="text-[12px] tracking-wide" style={{ fontFamily: 'var(--font-body)' }}>
                Thank you for subscribing.
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex w-full md:w-auto md:min-w-[380px]">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="flex-1 bg-white/5 border border-white/20 text-white placeholder-white/30 px-5 py-3.5 text-[13px] outline-none focus:border-white/50 transition-colors"
                style={{ fontFamily: 'var(--font-body)' }}
              />
              <button
                type="submit"
                className="px-6 py-3.5 bg-white text-[#111] text-[11px] tracking-[0.15em] uppercase hover:bg-white/90 transition-colors flex items-center gap-2 flex-shrink-0"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}
              >
                Subscribe
                <ArrowRight size={12} />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Links */}
      <div className="py-16 px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link
              to="/"
              className="text-white text-[20px] tracking-[0.25em] uppercase block mb-4"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}
            >
              ELANO
            </Link>
            <p className="text-white/40 text-[12px] leading-relaxed mb-6" style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}>
              Crafted for modern gentlemen. Premium menswear with impeccable attention to detail.
            </p>
            <div className="flex items-center gap-4">
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="text-white/40 hover:text-white transition-colors duration-200"
                >
                  <Icon size={16} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([heading, links]) => (
            <div key={heading}>
              <p className="text-white/40 text-[10px] tracking-[0.2em] uppercase mb-5" style={{ fontFamily: 'var(--font-body)' }}>
                {heading}
              </p>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-white/60 hover:text-white text-[12px] transition-colors duration-150"
                      style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-5 px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-[11px]" style={{ fontFamily: 'var(--font-body)' }}>
            © 2026 ELANO. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-white/30 hover:text-white/60 text-[11px] transition-colors"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
