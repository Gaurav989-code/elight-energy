import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiClipboard,
  FiMap,
  FiTool,
  FiZap,
  FiDollarSign,
  FiArrowUpRight,
} from "react-icons/fi";

const steps = [
  {
    number: "01",
    icon: FiClipboard,
    title: "Free Consultation",
    description:
      "Share your bill and requirement – we suggest the right system size.",
    color: "#c9f36b",
  },
  {
    number: "02",
    icon: FiMap,
    title: "Site Survey & Design",
    description:
      "Our engineer visits your rooftop and designs a shadow-free layout.",
    color: "#a5e6bd",
  },
  {
    number: "03",
    icon: FiTool,
    title: "Installation",
    description:
      "Certified team installs panels, inverter and wiring in 1–3 days.",
    color: "#c9f36b",
  },
  {
    number: "04",
    icon: FiZap,
    title: "Net Metering",
    description: "We handle MSEDCL net-meter application and grid connection.",
    color: "#a5e6bd",
  },
  {
    number: "05",
    icon: FiDollarSign,
    title: "Subsidy in Your Account",
    description:
      "We file your PM Surya Ghar claim – subsidy is credited directly to you.",
    color: "#c9f36b",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#c9f36b]/15 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-[#a5e6bd]/20 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dce9d2] bg-[#f5faef] px-4 py-2 text-sm font-semibold text-[#347343]">
            <FiZap className="text-[#85b932]" />
            Simple. Smart. Solar.
          </div>

          <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-[#143c28] sm:text-5xl lg:text-6xl">
            How It <span className="text-[#78a92c]">Works</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-[#68776a] sm:text-lg">
            From enquiry to free electricity in 5 simple steps
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Desktop Connecting Line */}
          <div className="absolute left-[10%] right-[10%] top-[44px] hidden h-[2px] bg-[#e1ead8] lg:block" />

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                  }}
                  className="group relative flex flex-col items-center text-center"
                >
                  {/* Icon Circle */}
                  <div className="relative z-10 mb-7 flex h-[88px] w-[88px] items-center justify-center rounded-full border-[6px] border-white bg-[#174b2e] shadow-[0_0_0_1px_#dce9d2] transition-all duration-500 group-hover:scale-110 group-hover:bg-[#c9f36b] group-hover:text-[#174b2e]">
                    <Icon className="text-3xl text-[#c9f36b] transition-colors duration-300 group-hover:text-[#174b2e]" />
                  </div>

                  {/* Number */}
                  <div className="mb-4 rounded-full bg-[#edf6e5] px-4 py-1.5 text-xs font-bold tracking-widest text-[#347343]">
                    STEP {step.number}
                  </div>

                  {/* Card Content */}
                  <div className="w-full rounded-[24px] border border-[#e7eee1] bg-[#fbfcf9] p-6 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#c9f36b] group-hover:bg-white group-hover:shadow-[0_20px_40px_rgba(30,75,40,0.08)]">
                    <h3 className="font-heading text-xl font-bold leading-snug text-[#173e29]">
                      {step.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#68776a]">
                      {step.description}
                    </p>

                    <div
                      className="mx-auto mt-6 h-1 w-10 rounded-full transition-all duration-500 group-hover:w-16"
                      style={{ backgroundColor: step.color }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-col items-center justify-between gap-6 rounded-[28px] bg-[#103b27] p-8 sm:flex-row sm:px-10 sm:py-9"
        >
          <div>
            <p className="mb-2 text-sm font-semibold text-[#c9f36b]">
              Your Solar Journey Begins Here
            </p>

            <h3 className="font-heading text-2xl font-bold text-white sm:text-3xl">
              Ready to power your home with solar?
            </h3>

            <p className="mt-3 text-sm leading-6 text-white/60">
              Take the first step with a free consultation.
            </p>
          </div>

          <Link
            to="/contact"
            className="group flex shrink-0 items-center gap-3 rounded-full bg-[#c9f36b] px-6 py-4 font-bold text-[#174b2e] transition-all duration-300 hover:bg-white"
          >
            Get Started
            <FiArrowUpRight className="transition-transform duration-300 group-hover:rotate-45" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
