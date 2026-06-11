import { Shield, RefreshCw, Truck, Award } from "lucide-react";
import { motion } from "motion/react";

const TRUST_ITEMS = [
  {
    icon: Award,
    title: "Premium Quality",
    description: "Every garment crafted from carefully sourced, fine-grade materials.",
  },
  {
    icon: RefreshCw,
    title: "Easy Returns",
    description: "30-day hassle-free returns. No questions asked.",
  },
  {
    icon: Shield,
    title: "Secure Payments",
    description: "256-bit SSL encryption. Your data is always safe.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Free delivery across Pakistan on orders over Rs. 15,000.",
  },
];

export function TrustSection() {
  return (
    <section className="py-16 border-y border-[#eaeaea]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {TRUST_ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="flex flex-col items-start gap-3"
            >
              <item.icon size={20} strokeWidth={1.5} className="text-[#111]" />
              <div>
                <h3 className="text-[13px] text-[#111] mb-1" style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}>
                  {item.title}
                </h3>
                <p className="text-[12px] text-[#888] leading-relaxed" style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}>
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
