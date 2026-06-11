import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { lookbookItems } from "../data/products";

export function LookbookSection() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-10 max-w-[1400px] mx-auto">
      {/* Heading */}
      <div className="flex items-end justify-between mb-12">
        <div>
          <p className="text-[10px] tracking-[0.25em] uppercase text-[#999] mb-3" style={{ fontFamily: 'var(--font-body)' }}>
            Editorial
          </p>
          <h2 className="text-[#111] leading-none" style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(32px, 4vw, 52px)' }}>
            The Lookbook
          </h2>
        </div>
        <Link
          to="/lookbook"
          className="hidden md:flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#555] hover:text-[#111] transition-colors group"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          View All Edits
          <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Magazine grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
        {lookbookItems.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
            className={`relative overflow-hidden group ${i === 0 ? 'md:row-span-2 md:aspect-auto aspect-[3/4]' : 'aspect-[3/4] md:aspect-[4/5]'}`}
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              style={{ minHeight: i === 0 ? '100%' : 'auto' }}
              loading="lazy"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <p className="text-white/60 text-[10px] tracking-[0.2em] uppercase mb-2" style={{ fontFamily: 'var(--font-body)' }}>
                {item.category} · {item.subtitle}
              </p>
              <h3
                className="text-white mb-4"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: i === 0 ? 'clamp(24px, 3vw, 36px)' : 'clamp(20px, 2.5vw, 28px)' }}
              >
                {item.title}
              </h3>
              <Link
                to={`/category/${item.category.toLowerCase().replace(' ', '-')}`}
                className="inline-flex items-center gap-2 text-white/80 hover:text-white text-[10px] tracking-[0.2em] uppercase border-b border-white/40 hover:border-white pb-0.5 transition-all duration-200"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Shop the Edit
                <ArrowRight size={11} />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
