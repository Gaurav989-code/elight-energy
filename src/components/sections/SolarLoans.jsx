import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiUnlock,
  FiCalendar,
  FiFileText,
  FiZap,
  FiHome,
} from "react-icons/fi";
import { FaIndianRupeeSign } from "react-icons/fa6";


const banks = [
  { short: "SBI", name: "State Bank of India" },
  { short: "CBI", name: "Central Bank of India" },
  { short: "BOI", name: "Bank of India" },
  { short: "PNB", name: "Punjab National Bank" },
  { short: "BOB", name: "Bank of Baroda" },
  { short: "BOM", name: "Bank of Maharashtra" },
  { short: "CB", name: "Canara Bank" },
  { short: "UBI", name: "Union Bank of India" },
];

const loanBenefits = [
  {
    icon: FaIndianRupeeSign,
    title: "Lowest Interest",
    description: "Government-backed rates linked to RBI repo rate",
  },
  {
    icon: FiUnlock,
    title: "No Collateral",
    description: "Collateral-free loans for residential rooftops",
  },
  {
    icon: FiCalendar,
    title: "Up to 10 Years",
    description: "Easy EMIs often lower than your current bill",
  },
  {
    icon: FiFileText,
    title: "We Handle It",
    description: "Our team helps with the application & paperwork",
  },
];

export default function SolarLoans() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#c9f36b]/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-[#a5e6bd]/20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dce9d2] bg-[#f5faef] px-4 py-2 text-sm font-semibold text-[#347343]">
            <FaIndianRupeeSign className="text-[#85b932]" />
            Easy Solar Financing
          </div>

          <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-[#143c28] sm:text-5xl lg:text-6xl">
            Govt. Bank Solar Loans
            <br />
            <span className="text-[#78a92c]">at Lowest Interest</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#68776a] sm:text-lg">
            Finance your rooftop solar with leading public-sector banks under
            the PM Surya Ghar scheme.
          </p>
        </motion.div>

        {/* Loan Slabs */}
        <div className="mb-16 grid gap-6 lg:grid-cols-2">
          {/* Up to 3 kW */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-[28px] bg-[#103b27] p-7 text-white sm:p-10"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#c9f36b]/10 blur-[80px]" />

            <div className="relative">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#c9f36b] text-2xl text-[#174b2e]">
                  <FiHome />
                </div>

                <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-[#c9f36b]">
                  RESIDENTIAL
                </span>
              </div>

              <p className="text-sm font-medium text-white/60">System Size</p>

              <h3 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">
                Up to 3 kW
              </h3>

              <p className="mt-7 text-sm text-white/60">
                Interest starting from
              </p>

              <h4 className="mt-2 font-heading text-5xl font-extrabold text-[#c9f36b] sm:text-6xl">
                5.75%
                <span className="ml-2 text-lg font-semibold text-white/70">
                  p.a.*
                </span>
              </h4>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-xs text-white/50">Loan Amount</p>
                  <p className="mt-2 text-xl font-bold text-white sm:text-2xl">
                    Up to ₹2 lakh
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-xs text-white/50">Security</p>
                  <p className="mt-2 text-xl font-bold text-white sm:text-2xl">
                    No Collateral
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 3 to 10 kW */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-[28px] border border-[#e2ebda] bg-[#f4f8ef] p-7 sm:p-10"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#a5e6bd]/25 blur-[80px]" />

            <div className="relative">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#174b2e] text-2xl text-[#c9f36b]">
                  <FiZap />
                </div>

                <span className="rounded-full border border-[#dce9d2] bg-white px-4 py-2 text-xs font-semibold text-[#347343]">
                  HIGHER CAPACITY
                </span>
              </div>

              <p className="text-sm font-medium text-[#718071]">System Size</p>

              <h3 className="mt-2 font-heading text-3xl font-bold text-[#173e29] sm:text-4xl">
                3 kW – 10 kW
              </h3>

              <p className="mt-7 text-sm text-[#718071]">
                Interest starting from
              </p>

              <h4 className="mt-2 font-heading text-5xl font-extrabold text-[#78a92c] sm:text-6xl">
                ~10%
                <span className="ml-2 text-lg font-semibold text-[#718071]">
                  p.a.*
                </span>
              </h4>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[#e2ebda] bg-white p-5">
                  <p className="text-xs text-[#89958a]">Loan Amount</p>
                  <p className="mt-2 text-xl font-bold text-[#173e29] sm:text-2xl">
                    Up to ₹6 lakh
                  </p>
                </div>

                <div className="rounded-2xl border border-[#e2ebda] bg-white p-5">
                  <p className="text-xs text-[#89958a]">Documentation</p>
                  <p className="mt-2 text-xl font-bold text-[#173e29] sm:text-2xl">
                    Minimal
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bank Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-[#78a92c]">
                Trusted Banking Partners
              </p>

              <h3 className="mt-2 font-heading text-3xl font-bold text-[#173e29] sm:text-4xl">
                Leading Public-Sector Banks
              </h3>
            </div>

            <p className="max-w-md text-sm leading-6 text-[#89958a]">
              Explore rooftop solar loan options through India's leading banks.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {banks.map((bank, index) => (
              <motion.div
                key={bank.short}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                whileHover={{ y: -5 }}
                className="group rounded-2xl border border-[#e5ecdf] bg-white p-6 transition-all duration-300 hover:border-[#c9f36b] hover:shadow-[0_15px_40px_rgba(25,65,35,0.08)]"
              >
                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#edf6e5] font-heading text-lg font-extrabold text-[#174b2e] transition-colors duration-300 group-hover:bg-[#c9f36b]">
                    {bank.short}
                  </div>

                  <div>
                    <h4 className="font-heading text-base font-bold text-[#173e29]">
                      {bank.short}
                    </h4>

                    <p className="mt-1 text-xs leading-5 text-[#89958a]">
                      {bank.name}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#edf1e8] pt-5">
                  <p className="text-xs text-[#89958a]">Rooftop Solar Loan</p>

                  <p className="mt-2 font-heading text-2xl font-bold text-[#78a92c]">
                    From 5.75% p.a.*
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Loan Benefits */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {loanBenefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-2xl border border-[#e5ecdf] bg-[#f9fbf6] p-6"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf6e5] text-xl text-[#347343]">
                  <Icon />
                </div>

                <h4 className="font-heading text-lg font-bold text-[#173e29]">
                  {benefit.title}
                </h4>

                <p className="mt-3 text-sm leading-6 text-[#718071]">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col items-center justify-between gap-6 rounded-[28px] bg-[#103b27] p-8 sm:flex-row sm:px-10 sm:py-9"
        >
          <div>
            <p className="mb-2 text-sm font-semibold text-[#c9f36b]">
              Solar Loan Assistance
            </p>

            <h3 className="font-heading text-2xl font-bold text-white sm:text-3xl">
              Need help financing your solar system?
            </h3>

            <p className="mt-3 text-sm leading-6 text-white/60">
              Our team can help you understand the application and paperwork.
            </p>
          </div>

          <a
            href="https://wa.me/919822869998?text=Hello%20Elight%20Energy%2C%20I%20need%20solar%20loan%20assistance."
            target="_blank"
            rel="noopener noreferrer"
            className="group flex shrink-0 items-center gap-3 rounded-full bg-[#c9f36b] px-6 py-4 font-bold text-[#174b2e] transition-all duration-300 hover:bg-white"
          >
            Get Loan Assistance on WhatsApp
            <FiArrowUpRight className="transition-transform duration-300 group-hover:rotate-45" />
          </a>
        </motion.div>

        {/* Disclaimer */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#e5ecdf] bg-[#f9fbf6] p-5">
          <FiCheckCircle className="mt-1 shrink-0 text-lg text-[#78a92c]" />

          <p className="text-xs leading-6 text-[#89958a]">
            * Indicative rates. Interest rates are linked to the RBI repo rate
            and may vary by bank, loan amount and applicant profile. Loan
            approval is at the sole discretion of the bank. Please confirm
            current interest rates, loan limits, collateral requirements and
            eligibility with the respective bank before applying.
          </p>
        </div>
      </div>
    </section>
  );
}
