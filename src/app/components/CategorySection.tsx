import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { categories } from "../data/products";

export function CategorySection() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-10 max-w-[1400px] mx-auto">
      {/* Heading */}
      <div className="flex items-end justify-between mb-12">
        <div>
          <p className="text-[10px] tracking-[0.25em] uppercase text-[#999] mb-3" style={{ fontFamily: 'var(--font-body)' }}>
            Explore
          </p>
          <h2 className="text-[#111] leading-none" style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(32px, 4vw, 52px)' }}>
            Shop by Category
          </h2>
        </div>
        <Link
          to="/category/new-arrivals"
          className="hidden md:flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#555] hover:text-[#111] transition-colors group"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          View All
          <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <Link
              to={`/category/${cat.id}`}
              className="block relative overflow-hidden group"
              style={{ aspectRatio: i === 0 ? '4/5' : '3/4' }}
            >
              <img
                src={cat.image}
                alt={cat.label}
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent transition-opacity duration-300 group-hover:from-black/70" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-white/60 text-[10px] tracking-[0.15em] uppercase mb-1" style={{ fontFamily: 'var(--font-body)' }}>
                      {cat.count} styles
                    </p>
                    <h3
                      className="text-white leading-tight"
                      style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(18px, 2.5vw, 26px)' }}
                    >
                      {cat.label}
                    </h3>
                  </div>
                  <div className="w-8 h-8 border border-white/40 flex items-center justify-center opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                    <ArrowRight size={13} className="text-white" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
