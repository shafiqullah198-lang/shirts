import { useState, useMemo } from "react";
import { useParams, Link } from "react-router";
import { ChevronDown, SlidersHorizontal, X, Grid2X2, LayoutGrid, Columns3 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { products, categories } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { Footer } from "../components/Footer";

const SORT_OPTIONS = [
  { label: "Newest", value: "newest" },
  { label: "Best Selling", value: "best-selling" },
  { label: "Trending", value: "trending" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
];

const SIZES_MAP: Record<string, string[]> = {
  default: ["XS", "S", "M", "L", "XL", "XXL"],
  trousers: ["28", "30", "32", "34", "36", "38"],
  formal: ["36R", "38R", "40R", "42R", "44R", "46R"],
};

const COLORS = [
  { name: "Black", hex: "#111111" },
  { name: "White", hex: "#f5f3ee" },
  { name: "Navy", hex: "#1e3a5f" },
  { name: "Charcoal", hex: "#3d3d3d" },
  { name: "Stone", hex: "#b8a99a" },
  { name: "Camel", hex: "#c19a6b" },
];

export default function ProductListing() {
  const { slug = "new-arrivals" } = useParams();
  const [sort, setSort] = useState("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [cols, setCols] = useState<2 | 3 | 4>(4);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 150000]);
  const [sortOpen, setSortOpen] = useState(false);

  const category = categories.find((c) => c.id === slug);
  const categoryLabel = category?.label || slug.replace(/-/g, " ");

  const filtered = useMemo(() => {
    let result = slug === "sale"
      ? products.filter((p) => p.isSale)
      : slug === "new-arrivals"
      ? products.filter((p) => p.isNew)
      : products.filter((p) => p.category === slug);

    if (selectedColors.length > 0) {
      result = result.filter((p) =>
        p.colors.some((c) => selectedColors.includes(c.name))
      );
    }
    if (selectedSizes.length > 0) {
      result = result.filter((p) =>
        p.sizes.some((s) => selectedSizes.includes(s))
      );
    }
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    if (sort === "price-asc") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") result = [...result].sort((a, b) => b.price - a.price);
    if (sort === "newest") result = [...result].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));

    return result;
  }, [slug, sort, selectedColors, selectedSizes, priceRange]);

  const toggleSize = (s: string) =>
    setSelectedSizes((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);

  const toggleColor = (c: string) =>
    setSelectedColors((prev) => prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]);

  const sizes = SIZES_MAP[slug] || SIZES_MAP.default;

  const colsClass = {
    2: "grid-cols-2",
    3: "grid-cols-2 md:grid-cols-3",
    4: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
  }[cols];

  return (
    <>
      <div className="pt-16 md:pt-[70px] min-h-screen">
        {/* Breadcrumb + heading */}
        <div className="px-6 md:px-10 py-10 border-b border-[#eaeaea] bg-[#f8f8f8]">
          <div className="max-w-[1400px] mx-auto">
            <div className="flex items-center gap-2 text-[11px] text-[#999] mb-3" style={{ fontFamily: 'var(--font-body)' }}>
              <Link to="/" className="hover:text-[#111] transition-colors">Home</Link>
              <span>/</span>
              <span className="text-[#111]">{categoryLabel}</span>
            </div>
            <div className="flex items-end justify-between">
              <h1 className="text-[#111]" style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(28px, 4vw, 44px)' }}>
                {categoryLabel}
              </h1>
              <span className="text-[12px] text-[#999]" style={{ fontFamily: 'var(--font-body)' }}>
                {filtered.length} styles
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          {/* Toolbar */}
          <div className="flex items-center justify-between py-5 border-b border-[#eaeaea]">
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase text-[#555] hover:text-[#111] transition-colors"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              <SlidersHorizontal size={14} />
              Filters
              {(selectedSizes.length + selectedColors.length) > 0 && (
                <span className="w-4 h-4 bg-[#111] text-white text-[9px] rounded-full flex items-center justify-center">
                  {selectedSizes.length + selectedColors.length}
                </span>
              )}
            </button>

            <div className="flex items-center gap-4">
              {/* Column toggle */}
              <div className="hidden md:flex items-center gap-1">
                {([2, 3, 4] as const).map((n) => {
                  const Icon = n === 2 ? Grid2X2 : n === 3 ? Columns3 : LayoutGrid;
                  return (
                    <button
                      key={n}
                      onClick={() => setCols(n)}
                      className={`w-8 h-8 flex items-center justify-center transition-colors ${cols === n ? 'text-[#111]' : 'text-[#ccc] hover:text-[#888]'}`}
                    >
                      <Icon size={14} />
                    </button>
                  );
                })}
              </div>

              {/* Sort */}
              <div className="relative">
                <button
                  onClick={() => setSortOpen(!sortOpen)}
                  className="flex items-center gap-2 text-[11px] tracking-[0.12em] text-[#555] hover:text-[#111] transition-colors"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {SORT_OPTIONS.find((o) => o.value === sort)?.label}
                  <ChevronDown size={12} className={`transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {sortOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="absolute right-0 top-full mt-2 w-44 bg-white border border-[#eaeaea] shadow-lg z-10"
                    >
                      {SORT_OPTIONS.map((o) => (
                        <button
                          key={o.value}
                          onClick={() => { setSort(o.value); setSortOpen(false); }}
                          className={`block w-full text-left px-4 py-3 text-[12px] hover:bg-[#f8f8f8] transition-colors ${sort === o.value ? 'text-[#111]' : 'text-[#666]'}`}
                          style={{ fontFamily: 'var(--font-body)' }}
                        >
                          {o.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="flex gap-8 py-8">
            {/* Sidebar filters */}
            <AnimatePresence>
              {filtersOpen && (
                <motion.aside
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 220 }}
                  exit={{ opacity: 0, width: 0 }}
                  className="flex-shrink-0 overflow-hidden"
                >
                  <div className="w-52 space-y-8">
                    {/* Size */}
                    <div>
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#999] mb-4" style={{ fontFamily: 'var(--font-body)' }}>
                        Size
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {sizes.map((s) => (
                          <button
                            key={s}
                            onClick={() => toggleSize(s)}
                            className={`px-3 py-1.5 text-[11px] border transition-all ${selectedSizes.includes(s) ? 'border-[#111] bg-[#111] text-white' : 'border-[#eaeaea] text-[#555] hover:border-[#999]'}`}
                            style={{ fontFamily: 'var(--font-body)' }}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Color */}
                    <div>
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#999] mb-4" style={{ fontFamily: 'var(--font-body)' }}>
                        Color
                      </p>
                      <div className="space-y-2">
                        {COLORS.map((c) => (
                          <button
                            key={c.name}
                            onClick={() => toggleColor(c.name)}
                            className={`flex items-center gap-3 w-full group transition-colors ${selectedColors.includes(c.name) ? 'text-[#111]' : 'text-[#666]'}`}
                          >
                            <div
                              className="w-4 h-4 rounded-full border"
                              style={{
                                backgroundColor: c.hex,
                                borderColor: selectedColors.includes(c.name) ? '#111' : '#ddd',
                                outline: selectedColors.includes(c.name) ? '1px solid #111' : 'none',
                                outlineOffset: '2px',
                              }}
                            />
                            <span className="text-[12px]" style={{ fontFamily: 'var(--font-body)' }}>
                              {c.name}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Price */}
                    <div>
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#999] mb-4" style={{ fontFamily: 'var(--font-body)' }}>
                        Price
                      </p>
                      <div className="flex items-center gap-2 text-[12px] text-[#555] mb-3" style={{ fontFamily: 'var(--font-body)' }}>
                        <span>Rs. {priceRange[0].toLocaleString('en-PK')}</span>
                        <span>—</span>
                        <span>Rs. {priceRange[1].toLocaleString('en-PK')}</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={150000}
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                        className="w-full accent-[#111]"
                      />
                    </div>

                    {/* Clear */}
                    {(selectedSizes.length + selectedColors.length) > 0 && (
                      <button
                        onClick={() => { setSelectedSizes([]); setSelectedColors([]); }}
                        className="flex items-center gap-1.5 text-[11px] text-[#999] hover:text-[#111] transition-colors"
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        <X size={11} />
                        Clear all filters
                      </button>
                    )}
                  </div>
                </motion.aside>
              )}
            </AnimatePresence>

            {/* Product grid */}
            <div className="flex-1">
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <p className="text-[#999] text-[15px] mb-2" style={{ fontFamily: 'var(--font-body)' }}>
                    No products match your filters
                  </p>
                  <button
                    onClick={() => { setSelectedSizes([]); setSelectedColors([]); setPriceRange([0, 150000]); }}
                    className="text-[11px] tracking-wide underline text-[#666] hover:text-[#111] transition-colors mt-2"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                <div className={`grid ${colsClass} gap-x-5 gap-y-10`}>
                  {filtered.map((product, i) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: Math.min(i * 0.08, 0.4) }}
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
