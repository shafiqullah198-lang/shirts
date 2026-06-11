import { useState, useEffect } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "react-router";
import { motion } from "motion/react";

const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1755151608612-011278860989?w=1920&q=90&fit=crop",
    headline: "Designed For",
    headlineAccent: "Modern Gentlemen",
    subheadline: "Premium craftsmanship. Timeless style. Everyday confidence.",
    cta1: { label: "Shop Collection", href: "/category/formal" },
    cta2: { label: "Explore New Arrivals", href: "/category/new-arrivals" },
  },
  {
    image: "https://images.unsplash.com/photo-1618886614638-80e3c103d31a?w=1920&q=90&fit=crop",
    headline: "Elevated",
    headlineAccent: "Formal Wear",
    subheadline: "Master every occasion with precision-tailored suiting.",
    cta1: { label: "Shop Formal", href: "/category/formal" },
    cta2: { label: "View Lookbook", href: "/lookbook" },
  },
];

const CATEGORY_SHORTCUTS = [
  { label: "Shirts", href: "/category/shirts" },
  { label: "Trousers", href: "/category/trousers" },
  { label: "Polo", href: "/category/polo" },
  { label: "Casual", href: "/category/casual" },
  { label: "Formal", href: "/category/formal" },
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slide = HERO_SLIDES[currentSlide];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden">
      {/* Background images */}
      {HERO_SLIDES.map((s, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === currentSlide ? 1 : 0 }}
        >
          <img
            src={s.image}
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/40 to-black/20" />
        </div>
      ))}

      {/* Content */}
      <div className="relative h-full flex flex-col justify-center max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="max-w-2xl">
          <motion.p
            key={`eyebrow-${currentSlide}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-white/60 text-[11px] tracking-[0.3em] uppercase mb-5"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Spring / Summer 2026 Collection
          </motion.p>

          <motion.h1
            key={`headline-${currentSlide}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white leading-[1.1] mb-6"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(52px, 8vw, 100px)', letterSpacing: '-0.01em' }}
          >
            {slide.headline}
            <br />
            <em style={{ fontStyle: 'italic', fontWeight: 400 }}>{slide.headlineAccent}</em>
          </motion.h1>

          <motion.p
            key={`sub-${currentSlide}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-white/70 text-[15px] mb-10 max-w-md leading-relaxed"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}
          >
            {slide.subheadline}
          </motion.p>

          <motion.div
            key={`cta-${currentSlide}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              to={slide.cta1.href}
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-white text-[#111] text-[11px] tracking-[0.2em] uppercase hover:bg-white/90 transition-colors duration-200"
              style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}
            >
              {slide.cta1.label}
              <ArrowRight size={13} />
            </Link>
            <Link
              to={slide.cta2.href}
              className="inline-flex items-center gap-2.5 px-8 py-4 border border-white/60 text-white text-[11px] tracking-[0.2em] uppercase hover:border-white hover:bg-white/10 transition-all duration-200"
              style={{ fontFamily: 'var(--font-body)', fontWeight: 400 }}
            >
              {slide.cta2.label}
            </Link>
          </motion.div>
        </div>

        {/* Slide indicators */}
        <div className="absolute right-8 md:right-10 bottom-32 flex flex-col gap-2">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-px transition-all duration-300 ${i === currentSlide ? 'h-10 bg-white' : 'h-5 bg-white/30'}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Category shortcuts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="absolute bottom-14 left-6 md:left-10 right-6 md:right-10 flex items-center justify-between"
        >
          <div className="hidden md:flex items-center gap-1 bg-white/10 backdrop-blur-md border border-white/20 px-5 py-3 rounded-none">
            <span className="text-white/50 text-[10px] tracking-[0.2em] uppercase mr-4" style={{ fontFamily: 'var(--font-body)' }}>
              Shop
            </span>
            {CATEGORY_SHORTCUTS.map((cat, i) => (
              <span key={cat.label} className="flex items-center gap-1">
                {i > 0 && <span className="text-white/30 text-[10px]">·</span>}
                <Link
                  to={cat.href}
                  className="text-white/80 hover:text-white text-[10px] tracking-[0.18em] uppercase px-2 transition-colors"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {cat.label}
                </Link>
              </span>
            ))}
          </div>

          {/* Scroll indicator */}
          <div className="flex flex-col items-center gap-2 ml-auto">
            <span className="text-white/40 text-[9px] tracking-[0.25em] uppercase" style={{ fontFamily: 'var(--font-body)' }}>
              Scroll
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown size={14} className="text-white/40" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
