import { Star, CheckCircle } from "lucide-react";
import { motion } from "motion/react";
import { reviews } from "../data/products";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={12}
          className={i <= rating ? 'fill-[#111] text-[#111]' : 'text-[#ddd]'}
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section className="py-20 md:py-28 bg-[#111] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-white/40 text-[10px] tracking-[0.25em] uppercase mb-3" style={{ fontFamily: 'var(--font-body)' }}>
            Customer Reviews
          </p>
          <h2 className="text-white leading-none" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(32px, 4vw, 52px)' }}>
            What Our Clients Say
          </h2>
          <div className="flex items-center justify-center gap-2 mt-5">
            <div className="flex items-center gap-0.5">
              {[1,2,3,4,5].map(i => <Star key={i} size={14} className="fill-white text-white" />)}
            </div>
            <span className="text-white/50 text-[12px]" style={{ fontFamily: 'var(--font-body)' }}>
              4.8 out of 5 · 850+ reviews
            </span>
          </div>
        </div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 p-6 hover:bg-white/8 transition-colors duration-200"
            >
              <div className="flex items-center justify-between mb-4">
                <StarRating rating={review.rating} />
                {review.verified && (
                  <div className="flex items-center gap-1 text-white/40">
                    <CheckCircle size={11} />
                    <span className="text-[9px] tracking-wide uppercase" style={{ fontFamily: 'var(--font-body)' }}>
                      Verified
                    </span>
                  </div>
                )}
              </div>

              <p className="text-white/80 text-[13px] leading-relaxed mb-5" style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}>
                "{review.text}"
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-8 h-8 rounded-full object-cover grayscale"
                  loading="lazy"
                />
                <div>
                  <p className="text-white text-[12px]" style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
                    {review.name}
                  </p>
                  <p className="text-white/40 text-[10px]" style={{ fontFamily: 'var(--font-body)' }}>
                    {review.date} · {review.productName}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
