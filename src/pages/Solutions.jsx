import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiArrowRight,
  FiSun,
  FiHome,
  FiBriefcase,
  FiLayers,
  FiTool,
  FiCheckCircle,
  FiZap,
  FiShield,
  FiTrendingDown,
  FiSettings,
  FiMapPin,
  FiActivity,
  FiAward,
  FiGrid,
  FiCpu,
  
  FiCompass,
  FiPhone,
} from "react-icons/fi";
import { FaLeaf } from "react-icons/fa";
import { LuCable } from "react-icons/lu";

import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const solarBrands = [
  {
    name: "Waaree Solar",
    color: "bg-blue-500",
    description: "High-efficiency solar modules",
  },
  {
    name: "Adani Solar",
    color: "bg-emerald-500",
    description: "Reliable solar technology",
  },
  {
    name: "Tata Solar",
    color: "bg-yellow-400",
    description: "Trusted solar solutions",
  },
  {
    name: "Vikram Solar",
    color: "bg-indigo-500",
    description: "Advanced solar technology",
  },
  {
    name: "Sudarshan Saur",
    color: "bg-orange-500",
    description: "Solar solutions available on request",
  },
];

const packages = [
  {
    capacity: "1 kW",
    type: "Essential",
    price: "₹75,000",
    subsidy: "Up to ₹30,000",
    area: "80–100 sq. ft.",
    units: "4–5 units/day",
    ideal: "Small home, lights and fans",
    color: "from-emerald-400 to-lime-300",
  },
  {
    capacity: "3 kW",
    type: "Popular Choice",
    price: "₹2,10,000",
    subsidy: "Up to ₹78,000",
    area: "240–300 sq. ft.",
    units: "12–15 units/day",
    ideal: "Medium home with AC and appliances",
    color: "from-lime-400 to-emerald-300",
    featured: true,
  },
  {
    capacity: "5 kW",
    type: "Family Plus",
    price: "₹3,10,000",
    subsidy: "Up to ₹78,000",
    area: "400–500 sq. ft.",
    units: "20–25 units/day",
    ideal: "Large home with multiple appliances",
    color: "from-emerald-400 to-teal-300",
  },
  {
    capacity: "10 kW",
    type: "Business Power",
    price: "₹5,20,000",
    subsidy: "Commercial subsidy rules apply",
    area: "800–1,000 sq. ft.",
    units: "40–50 units/day",
    ideal: "Small business, office or large property",
    color: "from-green-400 to-lime-300",
  },
];

const materials = [
  {
    icon: FiGrid,
    title: "Mounting Structure",
    brand: "Hot-Dip Galvanised Steel",
    description:
      "Rust-resistant HDGI mounting structures designed for rooftop installation, suitable wind-load planning, and long-term outdoor exposure.",
  },
  {
    icon: LuCable,
    title: "DC & AC Cables",
    brand: "Polycab / V-Guard",
    description:
      "UV-resistant solar DC cables and suitable copper AC cables selected for safe and efficient power transmission.",
  },
  {
    icon: FiCpu,
    title: "Solar Inverter",
    brand: "Polycab / Sungrow",
    description:
      "Efficient grid-tie inverter options with system monitoring capabilities to help track solar generation.",
  },
  {
    icon: FiSun,
    title: "Solar Panels",
    brand: "Waaree / Adani / Tata & More",
    description:
      "High-efficiency solar modules selected according to system capacity, availability, budget, and project requirements.",
  },
];

const installations = [
  {
    title: "Elevated Rooftop Structure",
    category: "Residential",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Industrial Shed Rooftop",
    category: "Industrial",
    image:
      "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "High-Rise GI Structure",
    category: "Terrace",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Commercial Metal Shed",
    category: "Commercial",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1000&q=85",
  },
];

const benefits = [
  {
    icon: FiTrendingDown,
    title: "Reduce Electricity Costs",
    description:
      "Generate your own electricity and reduce dependence on conventional grid power.",
  },
  {
    icon: FiShield,
    title: "Quality-Focused Solutions",
    description:
      "Suitable equipment and professional installation practices for dependable performance.",
  },
  {
    icon: FiSettings,
    title: "Customized System Design",
    description:
      "Plan your solar system around your property, roof space, and electricity consumption.",
  },
  {
    icon: FaLeaf,
    title: "Cleaner Energy",
    description:
      "Make a practical contribution toward renewable energy and a sustainable future.",
  },
];

const services = [
  {
    icon: FiHome,
    number: "01",
    title: "Residential Solar",
    subtitle: "Power your home with the sun.",
    description:
      "Generate clean electricity right from your rooftop. Our residential solutions help homeowners reduce grid dependence and make smarter use of their roof space.",
    image:
      "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1200&q=85",
    features: [
      "Customized rooftop system design",
      "Electricity bill reduction potential",
      "PM Surya Ghar subsidy guidance",
      "Professional installation support",
    ],
  },
  {
    icon: FiBriefcase,
    number: "02",
    title: "Commercial Solar",
    subtitle: "Smart energy for your business.",
    description:
      "Help offices, shops, commercial buildings, and businesses meet their electricity needs with solar systems designed around their consumption.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    features: [
      "Business energy assessment",
      "Customized solar capacity planning",
      "Commercial rooftop installations",
      "Project consultation and support",
    ],
  },
  {
    icon: FiLayers,
    number: "03",
    title: "Rooftop Installation",
    subtitle: "Make your rooftop work for you.",
    description:
      "Turn unused roof space into a clean energy source with carefully planned panel placement and professional installation.",
    image:
      "https://images.unsplash.com/photo-1592833159157-7c578c0a7b8b?auto=format&fit=crop&w=1200&q=85",
    features: [
      "Rooftop site survey",
      "Panel layout planning",
      "Installation and system setup",
      "Safety-focused execution",
    ],
  },
  {
    icon: FiTool,
    number: "04",
    title: "Solar Consultation",
    subtitle: "The right solar choice starts here.",
    description:
      "Get guidance on system capacity, rooftop suitability, electricity consumption, equipment options, and the solar installation process.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=85",
    features: [
      "Electricity bill assessment",
      "Solar capacity recommendations",
      "Site survey and consultation",
      "Project proposal and guidance",
    ],
  },
];

export default function Solutions() {
  return (
    <div className="overflow-hidden bg-white pt-[28px] text-[#10251c] ">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#05291f] pt-24 pb-14 text-white sm:pt-34 sm:pb-20 lg:pt-44 lg:pb-24">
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
                visible: { transition: { staggerChildren: 0.13 } },
              }}
            >
              <motion.span
                variants={fadeUp}
                className="inline-flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-lime-300"
              >
                <FiSun />
                Our Solar Solutions
              </motion.span>

              <motion.h1
                variants={fadeUp}
                className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
              >
                Solar Solutions.
                <span className="mt-2 block bg-gradient-to-r from-lime-300 via-emerald-300 to-green-300 bg-clip-text text-transparent">
                  Smarter Living.
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-6 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8"
              >
                From homes to businesses, Elight Energy helps you discover
                practical solar solutions designed around your energy needs.
                Make your rooftop work harder and move toward a brighter,
                cleaner energy future.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-8 flex flex-wrap gap-3"
              >
                <Link
                  to="/contact"
                  className="group flex items-center gap-3 rounded-full bg-lime-400 px-6 py-3.5 text-sm font-bold text-[#05291f] transition hover:bg-lime-300"
                >
                  Get a Free Quote
                  <FiArrowUpRight className="text-lg transition group-hover:rotate-45" />
                </Link>

                <a
                  href="#solar-products"
                  className="flex items-center gap-3 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold transition hover:bg-white/5"
                >
                  Explore Products
                  <FiArrowRight />
                </a>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="mt-8 flex flex-wrap gap-5 border-t border-white/10 pt-6 text-xs text-white/60 sm:text-sm"
              >
                <span className="flex items-center gap-2">
                  <FiCheckCircle className="text-lime-400" />
                  Free Site Survey
                </span>
                <span className="flex items-center gap-2">
                  <FiCheckCircle className="text-lime-400" />
                  Expert Guidance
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
                  alt="Solar panel installation"
                  className="h-[350px] w-full object-cover sm:h-[460px] lg:h-[500px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#05291f]/90 via-[#05291f]/5 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <div className="rounded-2xl border border-white/15 bg-[#05291f]/75 p-5 backdrop-blur-xl">
                    <p className="text-xs font-bold uppercase tracking-widest text-lime-300">
                      Elight Energy
                    </p>
                    <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                      The Future is Solar Powered.
                    </h3>
                    <p className="mt-2 text-sm text-white/60">
                      Clean energy solutions for a brighter tomorrow.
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

      {/* SOLAR SERVICES */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-14 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[3px] text-emerald-700">
              What We Offer
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Solar Solutions for
              <span className="text-emerald-700"> Every Roof.</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
              Explore solar systems for homes, commercial buildings, and rooftop
              installations with consultation and installation support.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="group overflow-hidden rounded-[28px] border border-gray-100 bg-white shadow-sm transition hover:border-emerald-100 hover:shadow-xl"
                >
                  <div className="relative h-[240px] overflow-hidden sm:h-[280px]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05291f]/80 via-transparent to-transparent" />
                    <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-[#05291f]/70 px-4 py-2 text-xs font-bold text-white backdrop-blur-lg">
                      SOLUTION {service.number}
                    </span>
                    <div className="absolute bottom-5 left-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-400 text-[#05291f] shadow-lg">
                      <Icon className="text-2xl" />
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <h3 className="text-2xl font-extrabold sm:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-gray-600">
                      {service.description}
                    </p>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {service.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-start gap-2 text-xs leading-6 text-gray-600 sm:text-sm"
                        >
                          <FiCheckCircle className="mt-1 shrink-0 text-emerald-600" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <Link
                      to="/contact"
                      className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#05291f] px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-800"
                    >
                      Get a Free Consultation
                      <FiArrowUpRight className="text-lg" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SOLAR BRANDS */}
      <section
        id="solar-products"
        className="scroll-mt-28 bg-[#f3f8f3] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-emerald-700">
              Trusted Manufacturers
            </span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Our Solar
              <span className="text-emerald-700"> Products.</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
              Solar panels from India's leading brands — Waaree, Adani, Tata,
              Sudarshan Saur, Vikram Solar, and more. Products are supplied with
              applicable manufacturer warranty and professional installation.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {solarBrands.map((brand, index) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition hover:shadow-lg"
              >
                <div
                  className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl ${brand.color} text-white`}
                >
                  <FiSun className="text-2xl" />
                </div>
                <h3 className="mt-5 text-lg font-bold">{brand.name}</h3>
                <p className="mt-2 text-xs leading-6 text-gray-500">
                  {brand.description}
                </p>
              </motion.div>
            ))}
          </div>

          <p className="mt-8 text-center text-xs leading-6 text-gray-500">
            All panels come with applicable manufacturer warranty. Sudarshan
            Saur, Vikram Solar, and other brands are available on request. Brand
            availability depends on project requirements.
          </p>
        </div>
      </section>

      {/* FEATURED WAAREE PRODUCT */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="relative"
            >
              <div className="absolute -inset-5 rounded-[35px] bg-emerald-100 blur-2xl" />
              <div className="relative overflow-hidden rounded-[28px]">
                <img
                  src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1400&q=85"
                  alt="Solar panels in a solar installation"
                  className="h-[350px] w-full object-cover sm:h-[480px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05291f]/75 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/15 bg-[#05291f]/80 p-5 text-white backdrop-blur-xl">
                  <p className="text-xs font-bold uppercase tracking-widest text-lime-300">
                    Featured Solar Brand
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold">Waaree Solar</h3>
                  <p className="mt-2 text-sm text-white/60">
                    Solar modules for residential and commercial installations.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-emerald-800">
                <FiAward />
                Featured Manufacturer
              </span>

              <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
                Waaree
                <span className="text-emerald-700"> Solar.</span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                Waaree Energies is a major Indian solar manufacturer known for
                its solar module technology and large-scale manufacturing.
                Available product specifications vary by module series.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  {
                    icon: FiCpu,
                    label: "Technology",
                    value: "TOPCon & Mono PERC",
                  },
                  {
                    icon: FiZap,
                    label: "Power Range",
                    value: "540–590 Wp*",
                  },
                  {
                    icon: FiActivity,
                    label: "Efficiency",
                    value: "Up to 22.8%*",
                  },
                  {
                    icon: FiShield,
                    label: "Warranty",
                    value: "Product & performance",
                  },
                  {
                    icon: FiCheckCircle,
                    label: "Certification",
                    value: "Check model-specific DCR / ALMM",
                  },
                  {
                    icon: FiSun,
                    label: "Durability",
                    value: "Designed for outdoor conditions",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-gray-100 bg-[#f8faf8] p-4 sm:p-5"
                    >
                      <Icon className="text-xl text-emerald-700" />
                      <p className="mt-3 text-xs font-semibold text-gray-500">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm font-bold text-[#10251c]">
                        {item.value}
                      </p>
                    </div>
                  );
                })}
              </div>

              <p className="mt-5 text-xs leading-6 text-gray-500">
                *Power, efficiency, certification, and warranty details depend
                on the selected module model. Please verify the current
                manufacturer's datasheet and applicable scheme requirements
                before purchase.
              </p>

              <Link
                to="/contact"
                className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#05291f] px-7 py-4 text-sm font-bold text-white transition hover:bg-emerald-800"
              >
                Get a Free Quote
                <FiArrowUpRight className="text-lg transition group-hover:rotate-45" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SYSTEM PACKAGES */}
      <section className="bg-[#05291f] py-20 text-white sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-lime-300">
              Solar Packages
            </span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Complete System
              <span className="text-lime-300"> Packages.</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
              Turnkey solar solutions including panels, inverter, mounting
              structure, wiring, and installation. Choose a starting capacity
              and get a customized project proposal.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {packages.map((item, index) => (
              <motion.div
                key={item.capacity}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.55 }}
                whileHover={{ y: -7 }}
                className={`relative overflow-hidden rounded-[26px] border p-6 transition hover:shadow-2xl ${
                  item.featured
                    ? "border-lime-300/50 bg-white text-[#10251c]"
                    : "border-white/10 bg-white/[0.05] text-white"
                }`}
              >
                {item.featured && (
                  <span className="absolute right-4 top-4 rounded-full bg-lime-400 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#05291f]">
                    Popular
                  </span>
                )}

                <p
                  className={`text-xs font-bold uppercase tracking-widest ${
                    item.featured ? "text-emerald-700" : "text-lime-300"
                  }`}
                >
                  {item.type}
                </p>

                <h3 className="mt-3 text-4xl font-extrabold">
                  {item.capacity}
                </h3>

                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Starting Package Price
                </p>

                <p className="mt-2 text-3xl font-extrabold">{item.price}</p>

                <div
                  className={`mt-4 rounded-xl p-3 text-xs font-bold ${
                    item.featured
                      ? "bg-lime-100 text-emerald-900"
                      : "bg-lime-300/10 text-lime-300"
                  }`}
                >
                  Subsidy: {item.subsidy}
                </div>

                <div
                  className={`mt-6 space-y-4 border-t pt-6 text-sm ${
                    item.featured
                      ? "border-gray-100 text-gray-600"
                      : "border-white/10 text-white/70"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <FiGrid className="mt-0.5 shrink-0 text-emerald-500" />
                    <span>Area: approx. {item.area}</span>
                  </div>

                  <div className="flex items-start gap-3">
                    <FiZap className="mt-0.5 shrink-0 text-lime-500" />
                    <span>Generates: {item.units}</span>
                  </div>

                  <div className="flex items-start gap-3">
                    <FiHome className="mt-0.5 shrink-0 text-emerald-500" />
                    <span>Ideal for: {item.ideal}</span>
                  </div>
                </div>

                <Link
                  to="/contact"
                  className={`mt-7 flex w-full items-center justify-center gap-3 rounded-full py-3.5 text-sm font-bold transition ${
                    item.featured
                      ? "bg-[#05291f] text-white hover:bg-emerald-800"
                      : "bg-lime-400 text-[#05291f] hover:bg-lime-300"
                  }`}
                >
                  Enquire Now
                  <FiArrowUpRight />
                </Link>
              </motion.div>
            ))}
          </div>

          <p className="mt-8 text-center text-xs leading-6 text-white/45">
            Prices are indicative. Final pricing depends on site conditions,
            system configuration, brand selection, and installation
            requirements. Subsidy is subject to current government scheme
            eligibility, approved capacity, and availability. Commercial systems
            may have different subsidy rules.
          </p>
        </div>
      </section>

      {/* QUALITY MATERIALS */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-14 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[3px] text-emerald-700">
              Quality Components
            </span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Quality Materials
              <span className="text-emerald-700"> We Use.</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
              Every solar system is planned with suitable components selected
              for performance, safety, and long-term use.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {materials.map((material, index) => {
              const Icon = material.icon;

              return (
                <motion.div
                  key={material.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="flex gap-5 rounded-[25px] border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-lg sm:p-8"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-lime-100 text-emerald-900">
                    <Icon className="text-2xl" />
                  </div>

                  <div>
                    <h3 className="text-xl font-extrabold">{material.title}</h3>
                    <p className="mt-2 text-sm font-bold text-emerald-700">
                      {material.brand}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {material.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INSTALLATION GALLERY */}
      <section className="bg-[#f3f8f3] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[3px] text-emerald-700">
                Solar Installations
              </span>
              <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
                Our Recent
                <span className="text-emerald-700"> Installations.</span>
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                Explore different rooftop and commercial solar installation
                styles to understand the possibilities for your property.
              </p>
            </div>

            <Link
              to="/projects"
              className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#05291f] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-800"
            >
              Explore Projects
              <FiArrowUpRight className="text-lg transition group-hover:rotate-45" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {installations.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="group overflow-hidden rounded-[25px] bg-white shadow-sm transition hover:shadow-xl"
              >
                <div className="relative h-[250px] overflow-hidden">
                  <img
                    src={project.image}
                    alt={`${project.title} solar installation`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05291f]/80 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-lime-400 px-3 py-1.5 text-xs font-bold text-[#05291f]">
                    {project.category}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-extrabold">{project.title}</h3>
                  <p className="mt-2 text-xs text-gray-500">
                    Solar installation concept
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="mt-8 text-center text-xs leading-6 text-gray-500">
            Gallery images are illustrative stock photography. Replace these
            with actual Elight Energy installation photos before publishing them
            as completed company projects.
          </p>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-14 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[3px] text-emerald-700">
              Why Choose Solar?
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              A Smarter Way to
              <span className="text-emerald-700"> Power Your Life.</span>
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: index * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="group rounded-[24px] border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-xl sm:p-7"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eaf6e8] text-emerald-800 transition group-hover:bg-lime-400 group-hover:text-[#05291f]">
                    <Icon className="text-2xl" />
                  </div>

                  <h3 className="mt-6 text-lg font-bold">{benefit.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {benefit.description}
                  </p>
                  <div className="mt-6 h-1 w-10 rounded-full bg-lime-400 transition-all group-hover:w-20" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-[#05291f] px-6 py-14 text-white sm:px-12 sm:py-20"
        >
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-lime-400/20 blur-[100px]" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-400/15 blur-[100px]" />

          <div className="relative mx-auto max-w-3xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-400 text-[#05291f]">
              <FiZap className="text-3xl" />
            </div>

            <h2 className="mt-6 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Not Sure Which System
              <span className="text-lime-300"> to Choose?</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
              Our solar experts can assess your energy needs and help recommend
              a suitable system for your home or business. Get guidance on
              capacity, equipment, rooftop suitability, and project pricing.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="flex items-center gap-3 rounded-full bg-lime-400 px-7 py-3.5 text-sm font-bold text-[#05291f] transition hover:bg-lime-300"
              >
                Get a Free Quote
                <FiArrowUpRight className="text-lg" />
              </Link>

              <a
                href="https://wa.me/919822869998"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/5"
              >
                WhatsApp Us
                <FiArrowRight />
              </a>

              <a
                href="tel:9822869998"
                className="flex items-center gap-3 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/5"
              >
                Call Us
                <FiPhone />
              </a>
            </div>

            <div className="mt-7 flex items-center justify-center gap-2 text-xs text-white/50">
              <FiMapPin className="text-lime-300" />
              Sangamner, Maharashtra
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
