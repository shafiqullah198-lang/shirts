import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Lock, CheckCircle, CreditCard, Smartphone, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useApp } from "../context/AppContext";

const STEPS = ["Information", "Delivery", "Payment"];

const PK_CITIES = [
  "Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad",
  "Multan", "Peshawar", "Quetta", "Hyderabad", "Gujranwala",
  "Sialkot", "Bahawalpur", "Sargodha", "Sukkur", "Larkana",
  "Abbottabad", "Mardan", "Dera Ghazi Khan", "Sahiwal", "Gujrat",
];

const PK_PROVINCES = [
  "Punjab", "Sindh", "Khyber Pakhtunkhwa", "Balochistan",
  "Gilgit-Baltistan", "Azad Kashmir", "Islamabad Capital Territory",
];

type FormData = {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  shipping: string;
  cardNumber: string;
  cardName: string;
  expiry: string;
  cvv: string;
};

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, cartTotal } = useApp();
  const [step, setStep] = useState(0);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState<FormData>({
    email: "",
    firstName: "",
    lastName: "",
    phone: "+92 ",
    address: "",
    city: "",
    province: "",
    postalCode: "",
    shipping: "standard",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });

  const shippingFee = form.shipping === "express" ? 500 : cartTotal >= 15000 ? 0 : 250;
  const total = cartTotal + shippingFee;
  const fmt = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;

  const update = (field: keyof FormData, value: string) =>
    setForm((f) => ({ ...f, [field]: value }));

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    setTimeout(() => navigate("/"), 4000);
  };

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-[#999]" style={{ fontFamily: "var(--font-body)" }}>
          Your bag is empty.
        </p>
        <Link
          to="/"
          className="text-[11px] tracking-wide underline text-[#111]"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen flex flex-col items-center justify-center gap-5 px-6 text-center"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
        >
          <CheckCircle size={52} strokeWidth={1} className="text-[#0F9D58]" />
        </motion.div>
        <h2
          className="text-[#111]"
          style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "36px" }}
        >
          Order Confirmed
        </h2>
        <p
          className="text-[#666] text-[14px] max-w-sm leading-relaxed"
          style={{ fontFamily: "var(--font-body)", fontWeight: 300 }}
        >
          Thank you for shopping with ELANO. A confirmation email has been sent
          to your inbox. Your order will be delivered across Pakistan within
          3–5 business days.
        </p>
        <p
          className="text-[#bbb] text-[11px] mt-2"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Redirecting to home...
        </p>
      </motion.div>
    );
  }

  const inputClass =
    "w-full border border-[#ddd] px-4 py-3 text-[14px] text-[#111] placeholder-[#ccc] outline-none focus:border-[#111] transition-colors bg-white";
  const labelClass =
    "block text-[11px] tracking-[0.12em] uppercase text-[#666] mb-1.5";

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-[#eaeaea] px-6 py-5 flex items-center justify-between">
        <Link
          to="/"
          className="text-[20px] tracking-[0.25em] uppercase text-[#111]"
          style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
        >
          ELANO
        </Link>
        <div className="flex items-center gap-2 text-[#999]">
          <Lock size={13} />
          <span
            className="text-[11px] tracking-wide"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Secure Checkout
          </span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-[1fr,380px] gap-10 lg:gap-16">
        {/* Left: Form */}
        <div>
          {/* Step indicators */}
          <div className="flex items-center gap-3 mb-10">
            {STEPS.map((s, i) => (
              <span key={s} className="flex items-center gap-2">
                <button
                  onClick={() => i < step && setStep(i)}
                  className={`flex items-center gap-2 text-[11px] tracking-[0.12em] uppercase transition-colors ${
                    i === step
                      ? "text-[#111]"
                      : i < step
                      ? "text-[#666] cursor-pointer"
                      : "text-[#bbb]"
                  }`}
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  <span
                    className={`w-5 h-5 rounded-full text-[10px] flex items-center justify-center border transition-all ${
                      i === step
                        ? "border-[#111] bg-[#111] text-white"
                        : i < step
                        ? "border-[#111] text-[#111]"
                        : "border-[#ddd] text-[#bbb]"
                    }`}
                  >
                    {i < step ? "✓" : i + 1}
                  </span>
                  {s}
                </button>
                {i < STEPS.length - 1 && (
                  <span className="text-[#ddd] text-xs">›</span>
                )}
              </span>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* ── Step 0: Information ── */}
            {step === 0 && (
              <motion.div
                key="info"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <h2
                  className="text-[#111]"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 400,
                    fontSize: "24px",
                  }}
                >
                  Contact Information
                </h2>

                <div>
                  <label
                    className={labelClass}
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="your@email.com"
                    className={inputClass}
                    style={{ fontFamily: "var(--font-body)" }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      className={labelClass}
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      First Name
                    </label>
                    <input
                      type="text"
                      value={form.firstName}
                      onChange={(e) => update("firstName", e.target.value)}
                      placeholder="Ahmad"
                      className={inputClass}
                      style={{ fontFamily: "var(--font-body)" }}
                    />
                  </div>
                  <div>
                    <label
                      className={labelClass}
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={form.lastName}
                      onChange={(e) => update("lastName", e.target.value)}
                      placeholder="Raza"
                      className={inputClass}
                      style={{ fontFamily: "var(--font-body)" }}
                    />
                  </div>
                </div>

                <div>
                  <label
                    className={labelClass}
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="+92 300 1234567"
                    className={inputClass}
                    style={{ fontFamily: "var(--font-body)" }}
                  />
                </div>

                <div>
                  <label
                    className={labelClass}
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    Street Address
                  </label>
                  <input
                    type="text"
                    value={form.address}
                    onChange={(e) => update("address", e.target.value)}
                    placeholder="House No., Street, Area"
                    className={inputClass}
                    style={{ fontFamily: "var(--font-body)" }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      className={labelClass}
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      City
                    </label>
                    <select
                      value={form.city}
                      onChange={(e) => update("city", e.target.value)}
                      className={inputClass}
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      <option value="">Select city</option>
                      {PK_CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      className={labelClass}
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      Postal Code
                    </label>
                    <input
                      type="text"
                      value={form.postalCode}
                      onChange={(e) => update("postalCode", e.target.value)}
                      placeholder="75500"
                      maxLength={5}
                      className={inputClass}
                      style={{ fontFamily: "var(--font-body)" }}
                    />
                  </div>
                </div>

                <div>
                  <label
                    className={labelClass}
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    Province
                  </label>
                  <select
                    value={form.province}
                    onChange={(e) => update("province", e.target.value)}
                    className={inputClass}
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    <option value="">Select province</option>
                    {PK_PROVINCES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={() => setStep(1)}
                  className="w-full py-4 bg-[#111] text-white text-[11px] tracking-[0.2em] uppercase hover:bg-[#333] transition-colors flex items-center justify-center gap-2"
                  style={{ fontFamily: "var(--font-body)", fontWeight: 500 }}
                >
                  Continue to Delivery
                  <ArrowRight size={13} />
                </button>

                <p
                  className="text-center text-[11px] text-[#999]"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  We deliver across all of Pakistan
                </p>
              </motion.div>
            )}

            {/* ── Step 1: Delivery ── */}
            {step === 1 && (
              <motion.div
                key="shipping"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <h2
                  className="text-[#111]"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 400,
                    fontSize: "24px",
                  }}
                >
                  Delivery Method
                </h2>

                {[
                  {
                    value: "standard",
                    label: "Standard Delivery",
                    sub: "3–5 business days · Delivered via TCS / Leopards",
                    price:
                      cartTotal >= 15000 ? "Free" : fmt(250),
                  },
                  {
                    value: "express",
                    label: "Express Delivery",
                    sub: "1–2 business days · Major cities only",
                    price: fmt(500),
                  },
                ].map((opt) => (
                  <label
                    key={opt.value}
                    className={`flex items-center justify-between p-4 border cursor-pointer transition-all ${
                      form.shipping === opt.value
                        ? "border-[#111] bg-[#fafafa]"
                        : "border-[#ddd] hover:border-[#999]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        value={opt.value}
                        checked={form.shipping === opt.value}
                        onChange={(e) => update("shipping", e.target.value)}
                        className="accent-[#111]"
                      />
                      <div>
                        <p
                          className="text-[13px] text-[#111]"
                          style={{ fontFamily: "var(--font-body)", fontWeight: 500 }}
                        >
                          {opt.label}
                        </p>
                        <p
                          className="text-[11px] text-[#999] mt-0.5"
                          style={{ fontFamily: "var(--font-body)" }}
                        >
                          {opt.sub}
                        </p>
                      </div>
                    </div>
                    <span
                      className="text-[13px] text-[#111] flex-shrink-0 ml-4"
                      style={{ fontFamily: "var(--font-body)", fontWeight: 500 }}
                    >
                      {opt.price}
                    </span>
                  </label>
                ))}

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setStep(0)}
                    className="flex-1 py-4 border border-[#ddd] text-[11px] tracking-[0.15em] uppercase text-[#666] hover:border-[#999] transition-colors"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 py-4 bg-[#111] text-white text-[11px] tracking-[0.2em] uppercase hover:bg-[#333] transition-colors flex items-center justify-center gap-2"
                    style={{ fontFamily: "var(--font-body)", fontWeight: 500 }}
                  >
                    Continue to Payment
                    <ArrowRight size={13} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* ── Step 2: Payment ── */}
            {step === 2 && (
              <motion.div
                key="payment"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <h2
                  className="text-[#111]"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 400,
                    fontSize: "24px",
                  }}
                >
                  Payment
                </h2>

                {/* Payment method tiles */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: "card", label: "Credit / Debit Card", icon: CreditCard },
                    { id: "easypaisa", label: "EasyPaisa", icon: Smartphone },
                    { id: "jazzcash", label: "JazzCash", icon: Smartphone },
                  ].map((m) => (
                    <div
                      key={m.id}
                      className="border border-[#ddd] flex flex-col items-center justify-center gap-2 py-4 px-2 cursor-pointer hover:border-[#999] transition-colors"
                    >
                      <m.icon size={18} className="text-[#555]" strokeWidth={1.5} />
                      <span
                        className="text-[10px] text-[#555] text-center leading-tight"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div>
                  <label
                    className={labelClass}
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    Card Number
                  </label>
                  <input
                    type="text"
                    value={form.cardNumber}
                    onChange={(e) => update("cardNumber", e.target.value)}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    className={inputClass}
                    style={{ fontFamily: "var(--font-body)" }}
                  />
                </div>

                <div>
                  <label
                    className={labelClass}
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    Name on Card
                  </label>
                  <input
                    type="text"
                    value={form.cardName}
                    onChange={(e) => update("cardName", e.target.value)}
                    placeholder="Ahmad Raza"
                    className={inputClass}
                    style={{ fontFamily: "var(--font-body)" }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      className={labelClass}
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      Expiry (MM/YY)
                    </label>
                    <input
                      type="text"
                      value={form.expiry}
                      onChange={(e) => update("expiry", e.target.value)}
                      placeholder="MM/YY"
                      maxLength={5}
                      className={inputClass}
                      style={{ fontFamily: "var(--font-body)" }}
                    />
                  </div>
                  <div>
                    <label
                      className={labelClass}
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      CVV
                    </label>
                    <input
                      type="text"
                      value={form.cvv}
                      onChange={(e) => update("cvv", e.target.value)}
                      placeholder="•••"
                      maxLength={4}
                      className={inputClass}
                      style={{ fontFamily: "var(--font-body)" }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[#aaa] py-1">
                  <Lock size={12} />
                  <span className="text-[11px]" style={{ fontFamily: "var(--font-body)" }}>
                    Your payment is protected by 256-bit SSL encryption
                  </span>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-4 border border-[#ddd] text-[11px] tracking-[0.15em] uppercase text-[#666] hover:border-[#999] transition-colors"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    className="flex-1 py-4 bg-[#111] text-white text-[11px] tracking-[0.15em] uppercase hover:bg-[#333] transition-colors"
                    style={{ fontFamily: "var(--font-body)", fontWeight: 500 }}
                  >
                    Place Order · {fmt(total)}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:border-l lg:border-[#eaeaea] lg:pl-10">
          <h3
            className="text-[11px] tracking-[0.2em] uppercase text-[#999] mb-6"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Order Summary ({cart.reduce((s, i) => s + i.quantity, 0)} items)
          </h3>

          <div className="space-y-4 mb-6">
            {cart.map((item) => (
              <div
                key={`${item.product.id}-${item.size}-${item.color}`}
                className="flex gap-4"
              >
                <div className="relative w-16 h-20 bg-[#f8f8f8] flex-shrink-0 overflow-hidden">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <span
                    className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#555] text-white text-[9px] rounded-full flex items-center justify-center"
                    style={{ fontFamily: "var(--font-body)", fontWeight: 600 }}
                  >
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className="text-[14px] text-[#111] leading-tight"
                    style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
                  >
                    {item.product.name}
                  </p>
                  <p
                    className="text-[11px] text-[#999] mt-0.5"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {item.color} · Size {item.size}
                  </p>
                </div>
                <span
                  className="text-[13px] text-[#111] flex-shrink-0"
                  style={{ fontFamily: "var(--font-body)", fontWeight: 500 }}
                >
                  {fmt(item.product.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-[#eaeaea] pt-5 space-y-3">
            <div className="flex justify-between">
              <span className="text-[12px] text-[#666]" style={{ fontFamily: "var(--font-body)" }}>
                Subtotal
              </span>
              <span className="text-[12px] text-[#111]" style={{ fontFamily: "var(--font-body)" }}>
                {fmt(cartTotal)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[12px] text-[#666]" style={{ fontFamily: "var(--font-body)" }}>
                Delivery
              </span>
              <span
                className={`text-[12px] ${shippingFee === 0 ? "text-[#0F9D58]" : "text-[#111]"}`}
                style={{ fontFamily: "var(--font-body)" }}
              >
                {shippingFee === 0 ? "Free" : fmt(shippingFee)}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-[#eaeaea]">
              <span
                className="text-[13px] text-[#111]"
                style={{ fontFamily: "var(--font-body)", fontWeight: 600 }}
              >
                Total (PKR)
              </span>
              <span
                className="text-[20px] text-[#111]"
                style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
              >
                {fmt(total)}
              </span>
            </div>
          </div>

          <div
            className="mt-5 p-4 bg-[#f8f8f8] text-[11px] text-[#888] leading-relaxed"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Free delivery on orders above Rs. 15,000 · Nationwide delivery via
            TCS, Leopards & M&P
          </div>
        </div>
      </div>
    </div>
  );
}
