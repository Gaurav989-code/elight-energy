import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiFileText,
  FiHome,
  FiSun,
  FiZap,
} from "react-icons/fi";

import { FaIndianRupeeSign } from "react-icons/fa6";

const benefits = [
  "Guidance with PM Surya Ghar Yojana application",
  "Support with required subsidy documentation",
  "Assistance through the application process",
  "Expert rooftop solar system recommendations",
];

export default function SubsidyHighlight() {
  return (
    <section className="relative overflow-hidden bg-[#f4f8ef] px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#c9f36b]/20 blur-[110px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-[#a5e6bd]/20 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#dce9d2] bg-white px-4 py-2 text-sm font-semibold text-[#347343]">
            <FiSun className="text-[#85b932]" />
            Government Solar Subsidy
          </div>

          <h2 className="font-heading text-4xl font-bold leading-tight text-[#143c28] sm:text-5xl lg:text-6xl">
            Make Solar More
            <br />
            <span className="text-[#78a92c]">Affordable</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#68776a] sm:text-lg">
            Go solar with the PM Surya Ghar Muft Bijli Yojana and get assistance
            with the government subsidy application process.
          </p>
        </motion.div>

        <div className="grid overflow-hidden rounded-[32px] bg-[#103b27] shadow-[0_30px_80px_rgba(20,60,40,0.15)] lg:grid-cols-[1fr_1fr]">
          {/* Left Panel */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative flex flex-col justify-center overflow-hidden p-8 sm:p-12 lg:p-14"
          >
            <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-[#c9f36b]/10 blur-[100px]" />

            <div className="relative">
              <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#c9f36b] text-3xl text-[#174b2e]">
                <FaIndianRupeeSign />
              </div>

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c9f36b]">
                Eligible Residential Households
              </p>

              <h3 className="mt-4 font-heading text-5xl font-extrabold tracking-tight text-white sm:text-7xl">
                ₹78,000
              </h3>

              <p className="mt-4 max-w-md text-lg leading-8 text-white/65">
                Potential central government subsidy for eligible residential
                rooftop solar installations.
              </p>

              <div className="mt-9 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <FiHome className="shrink-0 text-2xl text-[#c9f36b]" />
                <p className="text-sm leading-6 text-white/70">
                  We help you navigate the PM Surya Ghar subsidy process.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Panel */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative bg-white p-8 sm:p-12 lg:p-14"
          >
            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf6e5] text-xl text-[#347343]">
                <FiFileText />
              </div>

              <div>
                <p className="text-sm font-semibold text-[#78a92c]">
                  Subsidy Assistance
                </p>
                <h3 className="font-heading text-2xl font-bold text-[#173e29]">
                  We Help You Get Started
                </h3>
              </div>
            </div>

            <p className="mb-7 text-sm leading-7 text-[#68776a]">
              Our team supports you with the paperwork and application guidance
              needed for your eligible rooftop solar project.
            </p>

            <div className="space-y-5">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <FiCheckCircle className="mt-1 shrink-0 text-lg text-[#80b333]" />
                  <p className="text-sm leading-6 text-[#405b48]">{benefit}</p>
                </motion.div>
              ))}
            </div>

            <Link
              to="/contact"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#174b2e] px-6 py-4 font-bold text-white transition-all duration-300 hover:bg-[#276a3e]"
            >
              Get Subsidy Assistance
              <FiArrowUpRight className="transition-transform duration-300 group-hover:rotate-45" />
            </Link>

            <p className="mt-5 text-xs leading-5 text-[#89958a]">
              Subsidy is subject to government eligibility, approvals, and
              scheme guidelines. The amount is not guaranteed.
            </p>
          </motion.div>
        </div>

        {/* Bottom Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 flex flex-col items-center justify-center gap-4 rounded-3xl border border-[#dce9d2] bg-white p-6 text-center sm:flex-row sm:text-left"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#edf6e5] text-2xl text-[#347343]">
            <FiZap />
          </div>

          <p className="text-sm leading-7 text-[#526653] sm:text-base">
            <span className="font-bold text-[#173e29]">
              Going solar is easier with the right guidance.
            </span>{" "}
            Start with a free consultation and discover your rooftop's
            potential.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
