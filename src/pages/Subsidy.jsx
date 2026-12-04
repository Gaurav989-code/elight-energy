import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiSun,
  FiArrowUpRight,
  FiArrowRight,
  FiCheckCircle,
  FiHome,
  FiZap,
  FiCreditCard,
  FiFileText,
  FiShield,
  FiHelpCircle,
  FiChevronDown,
  FiExternalLink,
  FiUsers,
  FiGrid,
} from "react-icons/fi";
import { FaLeaf } from "react-icons/fa";
import { FaIndianRupeeSign } from "react-icons/fa6";


const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65 },
  },
};

const subsidyData = [
  { kw: 1, amount: 30000 },
  { kw: 2, amount: 60000 },
  { kw: 3, amount: 78000 },
  { kw: 4, amount: 78000 },
  { kw: 5, amount: 78000 },
  { kw: 6, amount: 78000 },
  { kw: 7, amount: 78000 },
  { kw: 8, amount: 78000 },
  { kw: 9, amount: 78000 },
  { kw: 10, amount: 78000 },
];

const eligibility = [
  {
    icon: FiHome,
    title: "Residential Household",
    desc: "The scheme supports eligible residential electricity consumers installing rooftop solar.",
  },
  {
    icon: FiZap,
    title: "Grid-Connected Electricity",
    desc: "You should have an active electricity connection with your local DISCOM.",
  },
  {
    icon: FiGrid,
    title: "Suitable Rooftop",
    desc: "Your roof should have suitable space and structural conditions for solar installation.",
  },
  {
    icon: FiShield,
    title: "Eligible Solar System",
    desc: "Use scheme-compliant equipment and an eligible registered vendor as required by the portal.",
  },
];

const steps = [
  {
    number: "01",
    title: "Register on the Portal",
    desc: "Visit the PM Surya Ghar National Portal and register using your mobile number and electricity consumer details.",
  },
  {
    number: "02",
    title: "Submit Solar Application",
    desc: "Enter your state, DISCOM and consumer number, then submit the rooftop solar application.",
  },
  {
    number: "03",
    title: "Choose a Solar Vendor",
    desc: "Select an appropriate registered vendor and complete the installation after the required approval.",
  },
  {
    number: "04",
    title: "Net Meter & Inspection",
    desc: "Submit installation details, apply for the net meter and complete DISCOM inspection and commissioning.",
  },
  {
    number: "05",
    title: "Receive Your Subsidy",
    desc: "Submit the required bank details and documents on the portal. Approved subsidy is transferred according to scheme procedures.",
  },
];

const documents = [
  "Electricity consumer number and latest bill",
  "Registered mobile number",
  "Applicant identity details",
  "Bank account details",
  "Cancelled cheque or bank proof, as required",
  "Installation and commissioning details",
];

const faqs = [
  {
    q: "How much subsidy can I get under PM Surya Ghar?",
    a: "At the standard central subsidy rates, eligible residential systems receive ₹30,000 for 1 kW, ₹60,000 for 2 kW and up to ₹78,000 for 3 kW or higher. The final amount depends on scheme rules, benchmark costs and approval.",
  },
  {
    q: "Can commercial properties get this subsidy?",
    a: "Central Financial Assistance under PM Surya Ghar is intended for eligible residential consumers. Commercial and industrial installations generally do not receive this residential subsidy.",
  },
  {
    q: "Will I get free electricity every month?",
    a: "The scheme aims to help households generate electricity and reduce bills, with a target benefit of up to 300 units per month. Actual savings and electricity bills depend on your solar generation, consumption, grid rules and billing arrangement.",
  },
  {
    q: "Do I need to apply before installing solar?",
    a: "Follow the National Portal application process and obtain the required approvals before proceeding with installation. The portal provides the official application and vendor selection workflow.",
  },
  {
    q: "How long does subsidy processing take?",
    a: "Processing time depends on complete documentation, commissioning, DISCOM inspection, portal verification and current government procedures. Elight Energy can help you understand the process, but cannot guarantee an approval date.",
  },
  {
    q: "Can Elight Energy help with the application?",
    a: "Yes. Our team can help explain system sizing, installation, documentation and the subsidy application process. Final eligibility and approval remain with the government and DISCOM authorities.",
  },
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function Subsidy() {
  const [capacity, setCapacity] = useState(3);
  const [openFaq, setOpenFaq] = useState(0);

  const subsidy =
    subsidyData.find((item) => item.kw === Number(capacity))?.amount || 78000;

  return (
    <div className="overflow-hidden bg-white pt-[28px] text-[#10251c]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#05291f] pt-26 pb-14 text-white sm:pt-34 sm:pb-20 lg:pt-44 lg:pb-24">
        <div className="absolute inset-0">
          <div className="absolute -right-40 -top-32 h-[500px] w-[500px] rounded-full bg-emerald-400/10 blur-[150px]" />
          <div className="absolute -bottom-32 -left-20 h-[400px] w-[400px] rounded-full bg-lime-400/10 blur-[130px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(163,230,53,0.08),transparent_40%)]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.12 } },
              }}
            >
              <motion.span
                variants={fadeUp}
                className="inline-flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-lime-300"
              >
                <FiSun />
                PM Surya Ghar Yojana
              </motion.span>

              <motion.h1
                variants={fadeUp}
                className="mt-7 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
              >
                Make Solar
                <span className="mt-2 block bg-gradient-to-r from-lime-300 via-emerald-300 to-green-300 bg-clip-text text-transparent">
                  More Affordable.
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-6 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8"
              >
                Explore the PM Surya Ghar rooftop solar subsidy and discover how
                eligible households can receive government assistance while
                moving toward cleaner, more affordable electricity.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-8 flex flex-wrap gap-3"
              >
                <a
                  href="https://pmsuryaghar.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-full bg-lime-400 px-6 py-3.5 text-sm font-bold text-[#05291f] transition hover:bg-lime-300"
                >
                  Apply on Official Portal
                  <FiExternalLink className="text-lg" />
                </a>

                <Link
                  to="/contact"
                  className="flex items-center gap-3 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold transition hover:bg-white/5"
                >
                  Get Expert Guidance
                  <FiArrowRight />
                </Link>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="mt-8 flex flex-wrap gap-5 border-t border-white/10 pt-6 text-xs text-white/60 sm:text-sm"
              >
                <span className="flex items-center gap-2">
                  <FiCheckCircle className="text-lime-400" />
                  Subsidy Guidance
                </span>
                <span className="flex items-center gap-2">
                  <FiCheckCircle className="text-lime-400" />
                  Residential Rooftop Solar
                </span>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 35, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-5 rounded-[35px] bg-lime-400/10 blur-2xl" />

              <div className="relative overflow-hidden rounded-[28px] border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=85"
                  alt="Rooftop solar panels under the sun"
                  className="h-[350px] w-full object-cover sm:h-[460px] lg:h-[500px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#05291f]/95 via-[#05291f]/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <div className="rounded-2xl border border-white/15 bg-[#05291f]/80 p-5 backdrop-blur-xl">
                    <p className="text-xs font-bold uppercase tracking-widest text-lime-300">
                      Government Support
                    </p>
                    <h3 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                      Up to ₹78,000
                    </h3>
                    <p className="mt-2 text-sm text-white/60">
                      Central subsidy for eligible residential rooftop solar
                      systems of 3 kW and above.
                    </p>
                  </div>
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 3, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -right-3 top-8 hidden rounded-2xl bg-lime-400 p-4 text-[#05291f] shadow-xl sm:block lg:-right-6"
              >
                <FaLeaf className="text-3xl" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SUBSIDY HIGHLIGHTS */}
      <section className="relative bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-green-800">
              <FaIndianRupeeSign className="text-lime-600" />
              Central Financial Assistance
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Government Support for
              <span className="block text-green-700">Your Solar Journey.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base sm:leading-8">
              Under PM Surya Ghar: Muft Bijli Yojana, eligible residential
              consumers can receive subsidy support based on their rooftop solar
              system capacity.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {[
              {
                kw: "1 kW",
                amount: "₹30,000",
                text: "Central subsidy support",
              },
              {
                kw: "2 kW",
                amount: "₹60,000",
                text: "Central subsidy support",
              },
              {
                kw: "3 kW & Above",
                amount: "₹78,000",
                text: "Maximum standard central subsidy",
              },
            ].map((item, index) => (
              <motion.div
                key={item.kw}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`rounded-3xl border p-7 sm:p-8 ${
                  index === 2
                    ? "border-green-800 bg-[#05291f] text-white"
                    : "border-green-100 bg-[#f7faf7]"
                }`}
              >
                <p
                  className={`text-sm font-bold ${
                    index === 2 ? "text-lime-300" : "text-green-800"
                  }`}
                >
                  {item.kw}
                </p>
                <h3 className="mt-5 text-3xl font-extrabold sm:text-4xl">
                  {item.amount}
                </h3>
                <p
                  className={`mt-3 text-sm ${
                    index === 2 ? "text-white/60" : "text-gray-500"
                  }`}
                >
                  {item.text}
                </p>
                <div className="mt-6 flex items-center gap-2 text-xs font-semibold">
                  <FiCheckCircle
                    className={index === 2 ? "text-lime-300" : "text-green-600"}
                  />
                  Subject to scheme eligibility
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CALCULATOR */}
      <section className="relative overflow-hidden bg-[#f5f8f4] py-16 sm:py-20 lg:py-24">
        <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-lime-300/20 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-xs font-bold uppercase tracking-widest text-green-800">
                <FiCreditCard />
                Subsidy Calculator
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Estimate Your
                <span className="block text-green-700">Solar Subsidy.</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-gray-500 sm:text-base sm:leading-8">
                Choose your proposed residential solar capacity to see the
                standard central subsidy amount. Final eligibility and
                assistance are confirmed through the official scheme.
              </p>

              <div className="mt-8 space-y-4">
                <label className="text-sm font-bold text-[#10251c]">
                  Select System Capacity
                </label>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                  {[1, 2, 3, 4, 5, 10].map((kw) => (
                    <button
                      key={kw}
                      onClick={() => setCapacity(kw)}
                      className={`rounded-xl border px-4 py-3 text-sm font-bold transition ${
                        capacity === kw
                          ? "border-green-800 bg-[#05291f] text-lime-300 shadow-lg"
                          : "border-green-100 bg-white text-gray-600 hover:border-green-400"
                      }`}
                    >
                      {kw} kW
                    </button>
                  ))}
                </div>

                <div className="pt-3">
                  <input
                    type="range"
                    min="1"
                    max="10"
                    step="1"
                    value={capacity}
                    onChange={(e) => setCapacity(Number(e.target.value))}
                    className="w-full cursor-pointer accent-green-800"
                  />
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>1 kW</span>
                    <span>10 kW</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
                <p className="text-sm font-semibold text-gray-500">
                  Estimated Standard Central Subsidy
                </p>

                <div className="mt-3 flex flex-wrap items-end gap-3">
                  <h3 className="text-4xl font-extrabold text-green-800 sm:text-5xl">
                    {formatCurrency(subsidy)}
                  </h3>
                  <span className="mb-2 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                    {capacity} kW system
                  </span>
                </div>

                <p className="mt-4 text-xs leading-6 text-gray-400">
                  This is an indicative subsidy estimate, not a guarantee of
                  approval or payment.
                </p>

                <Link
                  to="/contact"
                  className="mt-6 inline-flex items-center gap-3 rounded-full bg-lime-400 px-6 py-3.5 text-sm font-bold text-[#05291f] transition hover:bg-lime-300"
                >
                  Check My Eligibility
                  <FiArrowUpRight />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="absolute -inset-4 rounded-[35px] bg-green-200/30 blur-2xl" />

              <div className="relative overflow-hidden rounded-[28px] bg-[#05291f] p-7 text-white sm:p-10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-lime-300">
                      Your Solar Advantage
                    </p>
                    <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                      Go Solar.
                      <br />
                      Save Smarter.
                    </h3>
                  </div>

                  <div className="rounded-2xl bg-lime-400 p-4 text-[#05291f]">
                    <FiSun className="text-3xl" />
                  </div>
                </div>

                <div className="mt-10 space-y-5">
                  {[
                    "Lower electricity bills through solar generation",
                    "Generate clean energy from your rooftop",
                    "Potential long-term energy cost savings",
                    "Government subsidy support for eligible homes",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 border-b border-white/10 pb-5"
                    >
                      <FiCheckCircle className="mt-1 shrink-0 text-lime-300" />
                      <p className="text-sm leading-6 text-white/75">{item}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl border border-lime-300/15 bg-lime-300/10 p-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-lime-300">
                    Elight Energy
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    We help you understand the scheme, select a suitable solar
                    system and navigate the application process.
                  </p>
                </div>

                <FaLeaf className="absolute -bottom-6 -right-5 rotate-12 text-8xl text-white/[0.03]" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ELIGIBILITY */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-green-800">
              <FiUsers />
              Eligibility
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Is Your Home
              <span className="text-green-700"> Eligible for Solar?</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base sm:leading-8">
              Here are some of the key conditions to check before applying under
              the PM Surya Ghar scheme.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {eligibility.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group rounded-3xl border border-green-100 bg-[#f8faf7] p-6 transition hover:-translate-y-2 hover:border-green-300 hover:bg-white hover:shadow-xl hover:shadow-green-900/5"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-800 transition group-hover:bg-lime-300">
                    <Icon className="text-2xl" />
                  </div>

                  <h3 className="mt-6 text-lg font-extrabold">{item.title}</h3>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <p className="mt-8 text-xs leading-6 text-gray-400">
            Eligibility depends on the latest scheme rules, DISCOM requirements,
            applicant details and portal verification.
          </p>
        </div>
      </section>

      {/* APPLICATION PROCESS */}
      <section className="relative overflow-hidden bg-[#05291f] py-16 text-white sm:py-20 lg:py-24">
        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-lime-300/10 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-lime-300">
              <FiFileText />
              Application Process
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Your Path to
              <span className="block text-lime-300">Subsidy Support.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
              Follow the official process from application and installation to
              inspection and subsidy claim.
            </p>
          </motion.div>

          <div className="relative mx-auto mt-14 max-w-4xl">
            <div className="absolute bottom-8 left-7 top-8 hidden w-px bg-gradient-to-b from-lime-300/70 via-green-400/30 to-transparent sm:block" />

            <div className="space-y-5">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="relative flex gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm transition hover:border-lime-300/30 sm:gap-7 sm:p-7"
                >
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-lime-400 text-lg font-extrabold text-[#05291f]">
                    {step.number}
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold sm:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-white/60">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <a
              href="https://pmsuryaghar.gov.in/"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-lime-400 px-6 py-3.5 text-sm font-bold text-[#05291f] transition hover:bg-lime-300"
            >
              Start Your Application
              <FiExternalLink />
            </a>
          </div>
        </div>
      </section>

      {/* DOCUMENTS */}
      <section className="bg-[#f5f8f4] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-xs font-bold uppercase tracking-widest text-green-800">
                <FiFileText />
                Documents Checklist
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Get Ready for
                <span className="block text-green-700">
                  Your Solar Application.
                </span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base sm:leading-8">
                Keep your basic consumer and bank details handy. The portal or
                DISCOM may request additional information depending on your
                application.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-green-100 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="space-y-4">
                {documents.map((doc) => (
                  <div key={doc} className="flex items-start gap-3">
                    <FiCheckCircle className="mt-1 shrink-0 text-green-700" />
                    <p className="text-sm leading-6 text-gray-600">{doc}</p>
                  </div>
                ))}
              </div>

              <Link
                to="/contact"
                className="mt-8 flex items-center justify-center gap-3 rounded-full bg-[#05291f] px-6 py-4 text-sm font-bold text-white transition hover:bg-green-800"
              >
                Get Application Assistance
                <FiArrowUpRight />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-green-800">
                <FiHelpCircle />
                Common Questions
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Solar Subsidy
                <span className="block text-green-700">FAQs.</span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-gray-500">
                Have questions about eligibility, subsidy or the application
                process? Here are some helpful answers.
              </p>

              <Link
                to="/contact"
                className="mt-7 inline-flex items-center gap-3 rounded-full bg-lime-400 px-6 py-3.5 text-sm font-bold text-[#05291f] transition hover:bg-lime-300"
              >
                Ask Our Solar Experts
                <FiArrowUpRight />
              </Link>
            </motion.div>

            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <motion.div
                  key={faq.q}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="overflow-hidden rounded-2xl border border-green-100 bg-[#f9fbf8]"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                  >
                    <span className="text-sm font-bold leading-6 text-[#10251c] sm:text-base">
                      {faq.q}
                    </span>

                    <FiChevronDown
                      className={`shrink-0 text-xl text-green-800 transition-transform ${
                        openFaq === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      openFaq === index
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-7 text-gray-500 sm:px-6 sm:pb-6">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#05291f] py-16 text-white sm:py-20 lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(163,230,53,0.12),transparent_35%)]" />

        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="grid items-center gap-10 lg:grid-cols-[1fr_auto]"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-lime-300">
                <FaLeaf />
                Start Your Solar Journey
              </span>

              <h2 className="mt-6 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-6xl">
                Your Roof Can Do
                <span className="block text-lime-300">So Much More.</span>
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
                Let Elight Energy help you explore rooftop solar, understand
                subsidy eligibility and plan a system that fits your home.
              </p>

              <div className="mt-7 flex flex-wrap gap-4 text-xs text-white/60 sm:text-sm">
                <span className="flex items-center gap-2">
                  <FiCheckCircle className="text-lime-300" />
                  Free Site Survey
                </span>
                <span className="flex items-center gap-2">
                  <FiCheckCircle className="text-lime-300" />
                  Expert Guidance
                </span>
                <span className="flex items-center gap-2">
                  <FiCheckCircle className="text-lime-300" />
                  Installation Support
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                to="/contact"
                className="group flex items-center justify-center gap-3 rounded-full bg-lime-400 px-7 py-4 text-sm font-bold text-[#05291f] transition hover:bg-lime-300"
              >
                Get Free Solar Quote
                <FiArrowUpRight className="text-lg transition group-hover:rotate-45" />
              </Link>

              <a
                href="https://wa.me/919822869998?text=Hello%20Elight%20Energy%2C%20I%20want%20to%20know%20about%20PM%20Surya%20Ghar%20solar%20subsidy."
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-3 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold transition hover:bg-white/5"
              >
                WhatsApp Us
                <FiArrowRight />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
