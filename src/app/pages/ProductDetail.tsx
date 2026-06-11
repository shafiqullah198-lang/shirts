import { useState } from "react";
import { useParams, Link } from "react-router";
import { Heart, ShoppingBag, ChevronDown, Star, ZoomIn, ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { products } from "../data/products";
import { useApp } from "../context/AppContext";
import { ProductCard } from "../components/ProductCard";
import { Footer } from "../components/Footer";

function AccordionItem({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#eaeaea]">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-4 text-left"
      >
        <span className="text-[12px] tracking-[0.15em] uppercase text-[#111]" style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
          {title}
        </span>
        <ChevronDown size={14} className={`text-[#999] transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="pb-5 text-[13px] text-[#666] leading-relaxed" style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id) || products[0];
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [lightbox, setLightbox] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const { addToCart, toggleWishlist, isInWishlist } = useApp();
  const inWishlist = isInWishlist(product.id);

  const recommendations = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);
  const similar = recommendations.length < 4 ? [...recommendations, ...products.filter((p) => p.id !== product.id).slice(0, 4 - recommendations.length)] : recommendations;

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 2000);
      return;
    }
    addToCart(product, selectedSize, selectedColor.name);
  };

  return (
    <>
      <div className="pt-16 md:pt-[70px]">
        {/* Breadcrumb */}
        <div className="px-6 md:px-10 py-4 border-b border-[#eaeaea]">
          <div className="max-w-[1400px] mx-auto flex items-center gap-2 text-[11px] text-[#999]" style={{ fontFamily: 'var(--font-body)' }}>
            <Link to="/" className="hover:text-[#111] transition-colors">Home</Link>
            <span>/</span>
            <Link to={`/category/${product.category}`} className="hover:text-[#111] transition-colors">{product.categoryLabel}</Link>
            <span>/</span>
            <span className="text-[#111]">{product.name}</span>
          </div>
        </div>

        {/* Product layout */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-10 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">
            {/* Image gallery */}
            <div className="flex gap-3">
              {/* Thumbnails */}
              <div className="hidden md:flex flex-col gap-2 w-16 flex-shrink-0">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`aspect-[3/4] overflow-hidden border-2 transition-all ${selectedImage === i ? 'border-[#111]' : 'border-transparent'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover object-top" />
                  </button>
                ))}
              </div>

              {/* Main image */}
              <div className="flex-1 relative overflow-hidden group aspect-[3/4] bg-[#f8f8f8]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedImage}
                    src={product.images[selectedImage]}
                    alt={product.name}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-103"
                    style={{ transform: 'scale(1)' }}
                  />
                </AnimatePresence>

                {/* Zoom button */}
                <button
                  onClick={() => setLightbox(true)}
                  className="absolute bottom-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ZoomIn size={15} />
                </button>

                {/* Mobile image nav */}
                <div className="flex md:hidden absolute inset-x-0 bottom-4 justify-center gap-1.5">
                  {product.images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`w-1.5 h-1.5 rounded-full transition-all ${selectedImage === i ? 'bg-[#111]' : 'bg-[#111]/30'}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Product info */}
            <div className="flex flex-col">
              {product.tag && (
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#999] mb-3" style={{ fontFamily: 'var(--font-body)' }}>
                  {product.tag}
                </span>
              )}
              <h1 className="text-[#111] mb-2" style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(28px, 3.5vw, 42px)', lineHeight: 1.15 }}>
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-5">
                <div className="flex items-center gap-0.5">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={12} className={i <= Math.round(product.rating) ? 'fill-[#111] text-[#111]' : 'text-[#ddd]'} />
                  ))}
                </div>
                <span className="text-[12px] text-[#999]" style={{ fontFamily: 'var(--font-body)' }}>
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-[24px] text-[#111]" style={{ fontFamily: 'var(--font-display)', fontWeight: 500 }}>
                  Rs. {product.price.toLocaleString('en-PK')}
                </span>
                {product.originalPrice && (
                  <span className="text-[16px] text-[#999] line-through" style={{ fontFamily: 'var(--font-body)' }}>
                    Rs. {product.originalPrice.toLocaleString('en-PK')}
                  </span>
                )}
              </div>

              {/* Color selection */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] tracking-[0.15em] uppercase text-[#555]" style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
                    Colour: <span className="text-[#111]">{selectedColor.name}</span>
                  </span>
                </div>
                <div className="flex gap-2.5">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c)}
                      className="w-7 h-7 rounded-full border-2 transition-all"
                      style={{
                        backgroundColor: c.hex,
                        borderColor: selectedColor.name === c.name ? '#111' : 'transparent',
                        outline: selectedColor.name === c.name ? '1px solid #111' : '1px solid #ddd',
                        outlineOffset: '2px',
                      }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>

              {/* Size selection */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[11px] tracking-[0.15em] uppercase transition-colors ${sizeError ? 'text-red-500' : 'text-[#555]'}`} style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
                    {sizeError ? 'Please select a size' : 'Size'}
                  </span>
                  <button className="text-[11px] text-[#999] underline underline-offset-2 hover:text-[#111] transition-colors" style={{ fontFamily: 'var(--font-body)' }}>
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-4 py-2.5 text-[12px] border transition-all duration-150 ${selectedSize === s ? 'border-[#111] bg-[#111] text-white' : 'border-[#ddd] text-[#555] hover:border-[#999]'}`}
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity + CTA */}
              <div className="flex gap-3 mb-4">
                <div className="flex items-center border border-[#ddd]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-11 h-12 flex items-center justify-center text-[#666] hover:text-[#111] transition-colors"
                  >
                    −
                  </button>
                  <span className="w-10 text-center text-[14px]" style={{ fontFamily: 'var(--font-body)' }}>{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-11 h-12 flex items-center justify-center text-[#666] hover:text-[#111] transition-colors"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3.5 bg-[#111] text-white text-[11px] tracking-[0.2em] uppercase hover:bg-[#333] transition-colors flex items-center justify-center gap-2"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}
                >
                  <ShoppingBag size={14} />
                  Add to Bag
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`w-12 h-12 flex items-center justify-center border transition-all ${inWishlist ? 'border-[#111] bg-[#111] text-white' : 'border-[#ddd] text-[#666] hover:border-[#999]'}`}
                >
                  <Heart size={16} className={inWishlist ? 'fill-white' : ''} />
                </button>
              </div>

              <button className="w-full py-3.5 border border-[#111] text-[#111] text-[11px] tracking-[0.2em] uppercase hover:bg-[#111] hover:text-white transition-all duration-200 mb-8" style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
                Buy Now
              </button>

              {/* Accordions */}
              <div>
                <AccordionItem title="Product Details">
                  <p className="mb-3">{product.description}</p>
                  <p>Fit: {product.fit}</p>
                </AccordionItem>
                <AccordionItem title="Fabric & Materials">
                  <p>{product.fabric}</p>
                </AccordionItem>
                <AccordionItem title="Care Instructions">
                  <p>{product.care}</p>
                </AccordionItem>
                <AccordionItem title="Shipping & Returns">
                  <p>Free standard delivery on orders over £150. Express delivery available. Easy 30-day returns — free for all orders.</p>
                </AccordionItem>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          {similar.length > 0 && (
            <div className="mt-24">
              <div className="flex items-end justify-between mb-10">
                <h2 className="text-[#111]" style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(24px, 3vw, 36px)' }}>
                  You May Also Like
                </h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                {similar.slice(0, 4).map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
            onClick={() => setLightbox(false)}
          >
            <button className="absolute top-5 right-5 text-white/60 hover:text-white">
              <span className="text-2xl">×</span>
            </button>
            <div className="max-w-2xl w-full mx-6">
              <img src={product.images[selectedImage]} alt={product.name} className="w-full max-h-[85vh] object-contain" />
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); setSelectedImage((p) => Math.max(0, p - 1)); }}
              className="absolute left-5 text-white/60 hover:text-white"
            >
              <ArrowLeft size={24} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setSelectedImage((p) => Math.min(product.images.length - 1, p + 1)); }}
              className="absolute right-5 text-white/60 hover:text-white"
            >
              <ArrowRight size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
