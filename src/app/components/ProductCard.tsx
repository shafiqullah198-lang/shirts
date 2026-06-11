import { useState } from "react";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { useApp } from "../context/AppContext";
import type { Product } from "../data/products";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className = "" }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useApp();
  const [hovered, setHovered] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const inWishlist = isInWishlist(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes[2] || product.sizes[0], selectedColor.name);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <div
      className={`group relative bg-white ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link to={`/product/${product.id}`} className="block">
        {/* Image container */}
        <div className="relative overflow-hidden bg-[#f8f8f8] aspect-[3/4]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.tag && (
              <span
                className="px-2.5 py-1 text-[10px] tracking-[0.15em] uppercase"
                style={{
                  background: product.isSale ? '#111111' : product.isNew ? '#000000' : '#000000',
                  color: '#ffffff',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {product.tag}
              </span>
            )}
          </div>

          {/* Wishlist button */}
          <button
            onClick={handleWishlist}
            className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-white/90 backdrop-blur-sm transition-all duration-200 hover:bg-white"
            aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart
              size={15}
              className={`transition-colors duration-200 ${inWishlist ? 'fill-[#111] text-[#111]' : 'text-[#666]'}`}
            />
          </button>

          {/* Quick view on mobile / actions on hover */}
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: hovered ? 0 : 10, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-0 left-0 right-0 flex"
          >
            <button
              onClick={handleQuickAdd}
              className="flex-1 py-3.5 text-[11px] tracking-[0.15em] uppercase text-white bg-[#111111] hover:bg-[#333] transition-colors duration-200 flex items-center justify-center gap-2"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              <ShoppingBag size={13} />
              Quick Add
            </button>
            <Link
              to={`/product/${product.id}`}
              className="w-12 py-3.5 bg-white text-[#111] hover:bg-[#f0f0f0] transition-colors duration-200 flex items-center justify-center border-l border-[#eaeaea]"
              onClick={(e) => e.stopPropagation()}
            >
              <Eye size={14} />
            </Link>
          </motion.div>
        </div>

        {/* Product info */}
        <div className="pt-4 pb-2">
          <p className="text-[11px] text-[#999] tracking-[0.12em] uppercase mb-1" style={{ fontFamily: 'var(--font-body)' }}>
            {product.categoryLabel}
          </p>
          <h3 className="text-[15px] text-[#111] mb-2 leading-snug" style={{ fontFamily: 'var(--font-display)', fontWeight: 500 }}>
            {product.name}
          </h3>

          {/* Color swatches */}
          <div className="flex items-center gap-1.5 mb-2.5">
            {product.colors.map((color) => (
              <button
                key={color.name}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSelectedColor(color);
                }}
                className="w-3.5 h-3.5 rounded-full border transition-all duration-150"
                style={{
                  backgroundColor: color.hex,
                  borderColor: selectedColor.name === color.name ? '#111111' : 'transparent',
                  outline: selectedColor.name === color.name ? '1px solid #111111' : '1px solid transparent',
                  outlineOffset: '2px',
                }}
                title={color.name}
              />
            ))}
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="text-[15px] text-[#111]" style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
              Rs. {product.price.toLocaleString('en-PK')}
            </span>
            {product.originalPrice && (
              <span className="text-[13px] text-[#999] line-through" style={{ fontFamily: 'var(--font-body)' }}>
                Rs. {product.originalPrice.toLocaleString('en-PK')}
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
