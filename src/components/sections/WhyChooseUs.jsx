import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiAward,
  FiFileText,
  FiTool,
  FiHome,
  FiSettings,
  FiSun,
  FiShield,
} from "react-icons/fi";

import { FaLeaf } from "react-icons/fa";


const benefits = [
  {
    number: "01",
    icon: FiAward,
    title: "Top Brands",
    description:
      "We work with India's leading solar brands — Waaree, Adani, Tata, Sudarshan Saur, Vikram Solar & more — with full manufacturer warranty.",
    color: "bg-[#e5f5d1]",
  },
  {
    number: "02",
    icon: FiFileText,
    title: "Subsidy Assistance",
    description:
      "We handle all government subsidy paperwork under PM Surya Ghar Yojana — saving you up to ₹78,000.",
    color: "bg-[#e3f1ff]",
  },
  {
    number: "03",
    icon: FiTool,
    title: "Expert Installation",
    description:
      "Our experienced solar team ensures safe, efficient, and clean installation.",
    color: "bg-[#fff0d7]",
  },
  {
    number: "04",
    icon: FiHome,
    title: "Free Site Survey",
    description:
      "Our experts visit your site, assess rooftop potential, and provide a detailed proposal at no cost.",
    color: "bg-[#e8e4ff]",
  },
  {
    number: "05",
    icon: FaLeaf,
    title: "Eco Friendly",
    description:
      "Every installation helps reduce carbon footprint. Join 100+ Sangamaner families going green with us.",
    color: "bg-[#dff5e7]",
  },
  {
    number: "06",
    icon: FiSettings,
    title: "AMC Support",
    description:
      "Annual Maintenance Contracts available for worry-free operation of your solar system for years.",
    color: "bg-[#ffe5e5]",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-[#103b27] px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#8acb35]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[#20a466]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-[#c9f36b] backdrop-blur-md">
            <FiSun />
            Why Elight Energy
          </div>

          <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            More Than Solar.
            <br />
            <span className="text-[#c9f36b]">A Brighter Future.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
            From premium solar brands and expert installation to subsidy
            assistance and long-term support, we make your solar journey simple,
            reliable, and rewarding.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.article
                key={benefit.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.045] p-7 transition-all duration-300 hover:border-[#c9f36b]/30 hover:bg-white/[0.08] sm:p-8"
              >
                {/* Card Number */}
                <div className="absolute right-7 top-7 font-heading text-5xl font-bold text-white/[0.045] transition-colors duration-300 group-hover:text-[#c9f36b]/10">
                  {benefit.number}
                </div>

                {/* Icon */}
                <div
                  className={`mb-7 flex h-14 w-14 items-center justify-center rounded-2xl ${benefit.color} text-2xl text-[#174b2e] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
                >
                  <Icon />
                </div>

                {/* Content */}
                <h3 className="font-heading text-xl font-bold text-white sm:text-2xl">
                  {benefit.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/60 sm:text-base">
                  {benefit.description}
                </p>

                {/* Bottom Accent */}
                <div className="mt-7 h-1 w-12 rounded-full bg-[#c9f36b]/40 transition-all duration-500 group-hover:w-20 group-hover:bg-[#c9f36b]" />
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col items-center justify-between gap-6 rounded-[28px] border border-white/10 bg-white/[0.04] p-7 sm:flex-row sm:p-10"
        >
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#c9f36b]">
              <FiShield />
              Your Solar Journey Starts Here
            </div>

            <h3 className="font-heading text-2xl font-bold text-white sm:text-3xl">
              Ready to make the switch?
            </h3>

            <p className="mt-3 text-sm leading-6 text-white/60 sm:text-base">
              Get a free site survey and discover your rooftop solar potential.
            </p>
          </div>

          <Link
            to="/contact"
            className="group flex shrink-0 items-center gap-3 rounded-full bg-[#c9f36b] px-6 py-4 font-bold text-[#174b2e] transition-all duration-300 hover:bg-white"
          >
            Get Free Consultation
            <FiArrowUpRight className="transition-transform duration-300 group-hover:rotate-45" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
