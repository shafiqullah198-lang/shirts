import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { products } from "../data/products";
import { ProductCard } from "./ProductCard";

export function FeaturedCollection() {
  const featured = products.slice(0, 12);

  return (
    <section className="py-20 md:py-28 bg-[#f8f8f8]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Heading */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#999] mb-3" style={{ fontFamily: 'var(--font-body)' }}>
              Curated Selection
            </p>
            <h2 className="text-[#111] leading-none" style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(32px, 4vw, 52px)' }}>
              Featured Collection
            </h2>
          </div>
          <Link
            to="/category/new-arrivals"
            className="hidden md:flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#555] hover:text-[#111] transition-colors group"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            View All Products
            <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
          {featured.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>

        {/* Mobile view all */}
        <div className="mt-10 text-center md:hidden">
          <Link
            to="/category/new-arrivals"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#111] border-b border-[#111] pb-0.5"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            View All Products
            <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </section>
  );
}
