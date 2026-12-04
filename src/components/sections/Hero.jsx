import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiCheck,
  FiSun,
  FiPhone,
  FiMessageCircle,
  FiArrowRight,
} from "react-icons/fi";

const billOptions = [
  "Less than ₹1,500",
  "₹1,500 – ₹2,500",
  "₹2,500 – ₹4,000",
  "₹4,000 – ₹8,000",
  "More than ₹8,000",
];

const capacityOptions = [
  "Not sure",
  "1 kW",
  "2 kW",
  "3 kW",
  "4 kW",
  "5 kW",
  "6 kW",
  "7 kW",
  "8 kW",
  "10 kW",
];

export default function Hero() {
  const [formData, setFormData] = useState({
    propertyType: "Residential",
    fullName: "",
    whatsappNumber: "",
    pinCode: "",
    monthlyBill: "",
    capacity: "Not sure",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
Hello Elight Energy! I would like to get a Free Solar Quote.

Property Type: ${formData.propertyType}
Full Name: ${formData.fullName}
WhatsApp Number: ${formData.whatsappNumber}
Pin Code: ${formData.pinCode}
Monthly Electricity Bill: ${formData.monthlyBill}
Preferred Solar Capacity: ${formData.capacity}

Please arrange a free site survey and contact me for further details.
    `.trim();

    const whatsappURL = `https://wa.me/919822869998?text=${encodeURIComponent(
      message,
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#05291f] pt-28 text-white sm:pt-32 lg:pt-26"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2000&q=90')",
        }}
      />

      {/* Dark Green Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#03251b] via-[#06392b]/95 to-[#06392b]/65" />

      {/* Bottom Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#03251b]/80 via-transparent to-[#03251b]/20" />

      {/* Decorative Glow */}
      <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-green-500/10 blur-[140px]" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex max-w-7xl items-center px-5 md:px-8">
        <div className="grid w-full items-center gap-12 py-10 lg:grid-cols-[1fr_440px] lg:gap-10 lg:py-12 xl:grid-cols-[1fr_470px] xl:gap-12">
          {/* Left Content */}
          <div className="max-w-2xl">
            {/* Hero Badge */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-8 inline-flex items-center gap-3 rounded-full border border-lime-300/20 bg-white/5 px-4 py-2 backdrop-blur-md"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-lime-400" />

              <span className="text-xs tracking-wide text-white/80 md:text-sm">
                Powering a Greener Tomorrow
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="font-heading text-5xl font-extrabold leading-[1.02] tracking-[-0.02em] sm:text-6xl md:text-7xl xl:text-[82px]"
            >
              Your Roof.
              <br />
              Your Power.
              <br />
              <span className="text-[#c7f442]">Your Future.</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-7 max-w-xl font-body text-base leading-8 text-white/70 md:text-lg"
            >
              Switch to clean solar energy with Elight Energy. Reduce your
              electricity bills, power your home with the sun, and move towards
              a sustainable future.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <Link
                to="/contact"
                className="group flex items-center gap-3 rounded-full bg-[#c7f442] px-7 py-4 text-sm font-bold text-[#073d2c] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-lime-400/10 md:text-base"
              >
                Get Free Solar Quote
                <FiArrowUpRight
                  size={20}
                  className="transition-transform duration-300 group-hover:rotate-45"
                />
              </Link>

              <Link
                to="/solutions"
                className="flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-white/10 md:text-base"
              >
                Explore Solutions
                <FiArrowUpRight size={18} />
              </Link>

              <a
                href="tel:9822869998"
                className="group flex items-center gap-3 rounded-full border border-lime-400/40 bg-lime-400/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#c7f442] hover:bg-[#c7f442] hover:text-[#073d2c] md:text-base"
              >
                <FiPhone size={18} className="group-hover:animate-pulse" />
                Call Now
              </a>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm text-white/70"
            >
              <div className="flex items-center gap-2">
                <FiCheck className="text-lime-400" />
                Quality Solar Products
              </div>

              <div className="flex items-center gap-2">
                <FiCheck className="text-lime-400" />
                Expert Installation
              </div>

              <div className="flex items-center gap-2">
                <FiCheck className="text-lime-400" />
                Reliable Support
              </div>
            </motion.div>
          </div>

          {/* Free Solar Quote Form */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="relative mt-4 lg:mt-0"
          >
            {/* Form Glow */}
            <div className="absolute -inset-3 rounded-[32px] bg-lime-400/10 blur-2xl" />

            {/* Form Card */}
            <div className="relative overflow-hidden rounded-[28px] border border-white/15 bg-[#092f23]/90 p-5 shadow-2xl backdrop-blur-2xl sm:p-7">
              {/* Form Header */}
              <div className="mb-6">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-lime-400/15 text-lime-300">
                    <FiSun size={24} />
                  </div>

                  <span className="rounded-full border border-lime-400/20 bg-lime-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-lime-300 sm:text-xs">
                    Free Consultation
                  </span>
                </div>

                <h2 className="font-heading text-2xl font-extrabold sm:text-3xl">
                  Get a Free Solar Quote
                </h2>

                <p className="mt-2 text-xs leading-6 text-white/60 sm:text-sm">
                  Free site survey · Subsidy support · Quick callback
                </p>
              </div>

              {/* Quote Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Property Type */}
                <div>
                  <label
                    htmlFor="propertyType"
                    className="mb-2 block text-xs font-semibold text-white/80"
                  >
                    Property Type <span className="text-lime-300">*</span>
                  </label>

                  <select
                    id="propertyType"
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-white/10 bg-[#0b3b2c] px-4 py-3 text-sm text-white outline-none transition focus:border-lime-400 focus:ring-2 focus:ring-lime-400/10"
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Society">Society</option>
                  </select>
                </div>

                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-xs font-semibold text-white/80"
                  >
                    Full Name <span className="text-lime-300">*</span>
                  </label>

                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    minLength={2}
                    autoComplete="name"
                    className="w-full rounded-xl border border-white/10 bg-[#0b3b2c] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-lime-400 focus:ring-2 focus:ring-lime-400/10"
                  />
                </div>

                {/* WhatsApp Number */}
                <div>
                  <label
                    htmlFor="whatsappNumber"
                    className="mb-2 block text-xs font-semibold text-white/80"
                  >
                    WhatsApp Number <span className="text-lime-300">*</span>
                  </label>

                  <input
                    id="whatsappNumber"
                    name="whatsappNumber"
                    type="tel"
                    value={formData.whatsappNumber}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    required
                    pattern="[6-9][0-9]{9}"
                    maxLength={10}
                    inputMode="numeric"
                    autoComplete="tel"
                    title="Enter a valid 10-digit Indian mobile number"
                    className="w-full rounded-xl border border-white/10 bg-[#0b3b2c] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-lime-400 focus:ring-2 focus:ring-lime-400/10"
                  />
                </div>

                {/* Pin Code */}
                <div>
                  <label
                    htmlFor="pinCode"
                    className="mb-2 block text-xs font-semibold text-white/80"
                  >
                    Pin Code <span className="text-lime-300">*</span>
                  </label>

                  <input
                    id="pinCode"
                    name="pinCode"
                    type="text"
                    value={formData.pinCode}
                    onChange={handleChange}
                    placeholder="6-digit area pin code"
                    required
                    pattern="[0-9]{6}"
                    maxLength={6}
                    inputMode="numeric"
                    autoComplete="postal-code"
                    title="Enter a valid 6-digit pin code"
                    className="w-full rounded-xl border border-white/10 bg-[#0b3b2c] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-lime-400 focus:ring-2 focus:ring-lime-400/10"
                  />
                </div>

                {/* Monthly Bill + Capacity */}
                <div className="grid grid-cols-2 gap-3">
                  {/* Monthly Bill */}
                  <div>
                    <label
                      htmlFor="monthlyBill"
                      className="mb-2 block text-xs font-semibold text-white/80"
                    >
                      Monthly Bill <span className="text-lime-300">*</span>
                    </label>

                    <select
                      id="monthlyBill"
                      name="monthlyBill"
                      value={formData.monthlyBill}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl border border-white/10 bg-[#0b3b2c] px-3 py-3 text-xs text-white outline-none transition focus:border-lime-400 focus:ring-2 focus:ring-lime-400/10 sm:text-sm"
                    >
                      <option value="" disabled>
                        Select Bill
                      </option>

                      {billOptions.map((bill) => (
                        <option key={bill} value={bill}>
                          {bill}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Capacity */}
                  <div>
                    <label
                      htmlFor="capacity"
                      className="mb-2 block text-xs font-semibold text-white/80"
                    >
                      Capacity <span className="text-lime-300">*</span>
                    </label>

                    <select
                      id="capacity"
                      name="capacity"
                      value={formData.capacity}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl border border-white/10 bg-[#0b3b2c] px-3 py-3 text-xs text-white outline-none transition focus:border-lime-400 focus:ring-2 focus:ring-lime-400/10 sm:text-sm"
                    >
                      {capacityOptions.map((capacity) => (
                        <option key={capacity} value={capacity}>
                          {capacity}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group mt-2 flex w-full items-center justify-center gap-3 rounded-xl bg-[#c7f442] px-5 py-4 font-bold text-[#073d2c] shadow-lg shadow-lime-400/10 transition hover:bg-white"
                >
                  <FiMessageCircle size={20} />
                  Get My Free Solar Quote
                  <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                </motion.button>

                <p className="text-center text-[10px] leading-5 text-white/40 sm:text-xs">
                  Your details will be used to respond to your solar enquiry.
                  Submitting opens WhatsApp to send your quote request.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-lime-400/40 to-transparent" />
    </section>
  );
}
