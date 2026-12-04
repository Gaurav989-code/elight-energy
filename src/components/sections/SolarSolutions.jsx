import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiHome,
  FiSun,
  FiZap,
  FiCheckCircle,
} from "react-icons/fi";

const solutions = [
  {
    number: "01",
    title: "Residential Solar",
    subtitle: "Power your home",
    description:
      "Generate your own clean electricity, reduce monthly bills, and enjoy long-term energy independence.",
    icon: FiHome,
    image:
      "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=900&q=85",
    features: [
      "Lower electricity bills",
      "Subsidy assistance",
      "Reliable installation",
    ],
  },
  {
    number: "02",
    title: "Commercial Solar",
    subtitle: "Power your business",
    description:
      "Smart rooftop solar solutions designed to reduce operating costs and improve your business energy efficiency.",
    icon: FiZap,
    image:
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=900&q=85",
    features: [
      "Reduce business expenses",
      "Custom system design",
      "Long-term savings",
    ],
  },
  {
    number: "03",
    title: "Solar Projects",
    subtitle: "Clean energy at scale",
    description:
      "Efficient solar power systems planned around your energy needs, property, and long-term sustainability goals.",
    icon: FiSun,
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=85",
    features: [
      "Expert consultation",
      "Quality components",
      "Professional execution",
    ],
  },
];

export default function SolarSolutions() {
  return (
    <section className="relative overflow-hidden bg-[#f7faf5] px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#d7f76a]/20 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d9e8cd] bg-white px-4 py-2 text-sm font-semibold text-[#24733d]">
              <FiSun className="text-[#83b72a]" />
              Solar Solutions
            </div>

            <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-[#143c28] sm:text-5xl lg:text-6xl">
              Clean Energy.
              <br />
              <span className="text-[#78a92c]">Smarter Living.</span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-[#627365] sm:text-lg">
              Discover solar solutions built around your needs. From your home
              rooftop to your business, we help you make the switch to clean,
              reliable energy.
            </p>
          </div>

          <Link
            to="/solutions"
            className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#174b2e] px-6 py-4 font-semibold text-white transition-all duration-300 hover:bg-[#276a3e]"
          >
            Explore All Solutions
            <FiArrowUpRight className="transition-transform duration-300 group-hover:rotate-45" />
          </Link>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;

            return (
              <motion.article
                key={solution.number}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: index * 0.12 }}
                whileHover={{ y: -8 }}
                className="group overflow-hidden rounded-[28px] border border-[#e4ebdf] bg-white shadow-[0_12px_40px_rgba(25,65,35,0.04)] transition-shadow duration-300 hover:shadow-[0_25px_60px_rgba(25,65,35,0.12)]"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={solution.image}
                    alt={solution.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#123b27]/70 via-transparent to-transparent" />

                  <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-bold tracking-widest text-[#174b2e] backdrop-blur-md">
                    SOLUTION {solution.number}
                  </span>

                  <div className="absolute bottom-5 left-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c9f36b] text-xl text-[#174b2e] shadow-lg">
                    <Icon />
                  </div>
                </div>

                <div className="p-7">
                  <p className="mb-2 text-sm font-semibold text-[#7fa832]">
                    {solution.subtitle}
                  </p>

                  <h3 className="font-heading text-2xl font-bold text-[#173e29]">
                    {solution.title}
                  </h3>

                  <p className="mt-4 min-h-[90px] text-sm leading-7 text-[#68776a]">
                    {solution.description}
                  </p>

                  <div className="my-6 space-y-3">
                    {solution.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3 text-sm text-[#405b48]"
                      >
                        <FiCheckCircle className="shrink-0 text-[#83b72a]" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/contact"
                    className="group/link flex items-center justify-between border-t border-[#edf1e8] pt-5 font-semibold text-[#174b2e]"
                  >
                    Get a Solar Quote
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#edf6e5] transition-all duration-300 group-hover/link:bg-[#c9f36b]">
                      <FiArrowUpRight className="transition-transform duration-300 group-hover/link:rotate-45" />
                    </span>
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex flex-col items-center justify-between gap-5 rounded-3xl bg-[#174b2e] px-7 py-8 sm:flex-row sm:px-10"
        >
          <div>
            <h3 className="font-heading text-2xl font-bold text-white sm:text-3xl">
              Ready to switch to solar?
            </h3>
            <p className="mt-2 text-sm text-white/70">
              Let's find the right solar solution for your property.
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
