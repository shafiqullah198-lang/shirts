import { useState, useEffect, useRef } from "react";
import { X, Search, ArrowRight, TrendingUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router";
import { useApp } from "../context/AppContext";
import { products } from "../data/products";

const POPULAR_SEARCHES = [
  "Formal Shirts",
  "Slim Trousers",
  "Polo Shirts",
  "New Arrivals",
  "Sale Items",
  "Blazers",
];

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useApp();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const results = query.length > 1
    ? products.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.categoryLabel.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
    : [];

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setQuery("");
    }
  }, [searchOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [setSearchOpen]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 bg-white z-50 overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center px-6 md:px-12 py-5 border-b border-[#eaeaea]">
            <Search size={18} className="text-[#999] flex-shrink-0 mr-4" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for products..."
              className="flex-1 text-[18px] text-[#111] placeholder-[#ccc] bg-transparent outline-none border-none"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 300 }}
            />
            <button
              onClick={() => setSearchOpen(false)}
              className="w-10 h-10 flex items-center justify-center text-[#666] hover:text-[#111] transition-colors ml-4"
            >
              <X size={20} />
            </button>
          </div>

          <div className="max-w-4xl mx-auto px-6 md:px-12 py-10">
            <AnimatePresence mode="wait">
              {query.length > 1 ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  {results.length > 0 ? (
                    <>
                      <p className="text-[11px] tracking-[0.15em] uppercase text-[#999] mb-5" style={{ fontFamily: 'var(--font-body)' }}>
                        {results.length} results for "{query}"
                      </p>
                      <div className="space-y-2">
                        {results.map((product) => (
                          <Link
                            key={product.id}
                            to={`/product/${product.id}`}
                            onClick={() => setSearchOpen(false)}
                            className="flex items-center gap-5 p-4 hover:bg-[#f8f8f8] transition-colors duration-150 group"
                          >
                            <div className="w-16 h-20 bg-[#f0f0f0] flex-shrink-0 overflow-hidden">
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover object-top"
                              />
                            </div>
                            <div className="flex-1">
                              <p className="text-[11px] text-[#999] tracking-wide uppercase mb-1" style={{ fontFamily: 'var(--font-body)' }}>
                                {product.categoryLabel}
                              </p>
                              <p className="text-[17px] text-[#111]" style={{ fontFamily: 'var(--font-display)', fontWeight: 500 }}>
                                {product.name}
                              </p>
                              <p className="text-[13px] text-[#666] mt-1" style={{ fontFamily: 'var(--font-body)' }}>
                                Rs. {product.price.toLocaleString('en-PK')}
                              </p>
                            </div>
                            <ArrowRight size={16} className="text-[#ccc] group-hover:text-[#111] transition-colors" />
                          </Link>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-16">
                      <p className="text-[#999] text-[15px]" style={{ fontFamily: 'var(--font-body)' }}>
                        No results for "{query}"
                      </p>
                      <p className="text-[#bbb] text-[13px] mt-2" style={{ fontFamily: 'var(--font-body)' }}>
                        Try a different search term
                      </p>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="suggestions"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="grid md:grid-cols-2 gap-12"
                >
                  {/* Popular searches */}
                  <div>
                    <div className="flex items-center gap-2 mb-5">
                      <TrendingUp size={13} className="text-[#999]" />
                      <p className="text-[11px] tracking-[0.15em] uppercase text-[#999]" style={{ fontFamily: 'var(--font-body)' }}>
                        Popular Searches
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {POPULAR_SEARCHES.map((term) => (
                        <button
                          key={term}
                          onClick={() => setQuery(term)}
                          className="px-4 py-2 border border-[#eaeaea] text-[12px] text-[#555] hover:border-[#111] hover:text-[#111] transition-all duration-150"
                          style={{ fontFamily: 'var(--font-body)' }}
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Featured categories */}
                  <div>
                    <p className="text-[11px] tracking-[0.15em] uppercase text-[#999] mb-5" style={{ fontFamily: 'var(--font-body)' }}>
                      Browse Categories
                    </p>
                    <div className="space-y-2">
                      {['New Arrivals', 'Shirts', 'Trousers', 'Polo Shirts', 'Formal Wear', 'Casual Wear'].map((cat) => (
                        <Link
                          key={cat}
                          to={`/category/${cat.toLowerCase().replace(' ', '-')}`}
                          onClick={() => setSearchOpen(false)}
                          className="flex items-center justify-between py-2.5 border-b border-[#f0f0f0] text-[14px] text-[#333] hover:text-[#111] group transition-colors"
                          style={{ fontFamily: 'var(--font-body)' }}
                        >
                          {cat}
                          <ArrowRight size={13} className="text-[#ccc] group-hover:text-[#111] transition-colors" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
