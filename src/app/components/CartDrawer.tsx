import { X, Minus, Plus, ShoppingBag, Truck, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router";
import { useApp } from "../context/AppContext";

const FREE_SHIPPING_THRESHOLD = 15000;

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, cartTotal, cartCount, removeFromCart, updateQuantity } = useApp();
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - cartTotal);
  const progress = Math.min(100, (cartTotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#eaeaea]">
              <div className="flex items-center gap-3">
                <ShoppingBag size={18} className="text-[#111]" />
                <h2 className="text-[13px] tracking-[0.15em] uppercase text-[#111]" style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
                  Shopping Bag ({cartCount})
                </h2>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="w-8 h-8 flex items-center justify-center text-[#666] hover:text-[#111] transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Free shipping progress */}
            <div className="px-6 py-3.5 bg-[#f8f8f8] border-b border-[#eaeaea]">
              {remaining > 0 ? (
                <p className="text-[11px] text-[#666] tracking-wide mb-2" style={{ fontFamily: 'var(--font-body)' }}>
                  Add <span className="text-[#111] font-medium">Rs. {remaining.toLocaleString('en-PK')}</span> more for free delivery
                </p>
              ) : (
                <p className="text-[11px] text-[#0F9D58] tracking-wide mb-2 flex items-center gap-1.5" style={{ fontFamily: 'var(--font-body)' }}>
                  <Truck size={11} />
                  You've unlocked free delivery!
                </p>
              )}
              <div className="h-0.5 bg-[#eaeaea] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#111] rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Cart items */}
            <div className="flex-1 overflow-y-auto">
              <AnimatePresence>
                {cart.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-full gap-4 px-6"
                  >
                    <ShoppingBag size={40} className="text-[#eaeaea]" strokeWidth={1} />
                    <p className="text-[#999] text-[13px]" style={{ fontFamily: 'var(--font-body)' }}>Your bag is empty</p>
                    <button
                      onClick={() => setCartOpen(false)}
                      className="text-[11px] tracking-[0.15em] uppercase text-[#111] underline underline-offset-4"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      Continue Shopping
                    </button>
                  </motion.div>
                ) : (
                  <div className="divide-y divide-[#eaeaea]">
                    {cart.map((item) => (
                      <motion.div
                        key={`${item.product.id}-${item.size}-${item.color}`}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="flex gap-4 px-6 py-5"
                      >
                        <div className="w-20 h-24 bg-[#f8f8f8] flex-shrink-0 overflow-hidden">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="text-[13px] text-[#111] leading-tight mb-1" style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '15px' }}>
                                {item.product.name}
                              </p>
                              <p className="text-[11px] text-[#999]" style={{ fontFamily: 'var(--font-body)' }}>
                                {item.color} · Size {item.size}
                              </p>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                              className="text-[#bbb] hover:text-[#111] transition-colors ml-2"
                            >
                              <X size={14} />
                            </button>
                          </div>
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center border border-[#eaeaea]">
                              <button
                                onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                                className="w-7 h-7 flex items-center justify-center text-[#666] hover:text-[#111] transition-colors"
                              >
                                <Minus size={11} />
                              </button>
                              <span className="w-8 text-center text-[13px] text-[#111]" style={{ fontFamily: 'var(--font-body)' }}>
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                                className="w-7 h-7 flex items-center justify-center text-[#666] hover:text-[#111] transition-colors"
                              >
                                <Plus size={11} />
                              </button>
                            </div>
                            <span className="text-[14px] text-[#111]" style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
                              Rs. {(item.product.price * item.quantity).toLocaleString('en-PK')}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-[#eaeaea] px-6 py-5 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[12px] tracking-[0.1em] uppercase text-[#666]" style={{ fontFamily: 'var(--font-body)' }}>
                    Subtotal
                  </span>
                  <span className="text-[18px] text-[#111]" style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>
                    Rs. {cartTotal.toLocaleString('en-PK')}
                  </span>
                </div>
                <p className="text-[11px] text-[#999]" style={{ fontFamily: 'var(--font-body)' }}>
                  Delivery calculated at checkout · Free over Rs. 15,000
                </p>
                <Link
                  to="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="w-full py-4 bg-[#111] text-white text-[11px] tracking-[0.2em] uppercase flex items-center justify-center gap-2 hover:bg-[#333] transition-colors duration-200"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Proceed to Checkout
                  <ArrowRight size={13} />
                </Link>
                <button
                  onClick={() => setCartOpen(false)}
                  className="w-full py-3 text-[11px] tracking-[0.15em] uppercase text-[#666] hover:text-[#111] transition-colors"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
