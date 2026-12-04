import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiSun,
  FiArrowUpRight,
  FiArrowRight,
  FiMapPin,
  FiZap,
  FiHome,
  FiGrid,
  FiCheckCircle,
  FiLayers,
  FiTrendingUp,
} from "react-icons/fi";
import { FaLeaf } from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65 },
  },
};

const filters = ["All Projects", "Residential", "Commercial", "Industrial"];

const projects = [
  {
    id: 1,
    title: "Modern Residential Rooftop",
    category: "Residential",
    capacity: "3 kW",
    location: "Sangamner, Maharashtra",
    type: "RCC Terrace Installation",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=85",
    description:
      "A rooftop solar system designed to help a household reduce grid electricity consumption.",
  },
  {
    id: 2,
    title: "Premium Home Solar System",
    category: "Residential",
    capacity: "5 kW",
    location: "Maharashtra",
    type: "Elevated Rooftop Structure",
    image:
      "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1400&q=85",
    description:
      "A residential solar setup planned for a family's daily energy requirements.",
  },
  {
    id: 3,
    title: "Commercial Solar Installation",
    category: "Commercial",
    capacity: "10 kW",
    location: "Maharashtra",
    type: "Commercial Rooftop",
    image:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1400&q=85",
    description:
      "A commercial rooftop solar solution designed to offset daytime energy usage.",
  },
  {
    id: 4,
    title: "Industrial Solar Project",
    category: "Industrial",
    capacity: "25 kW",
    location: "Maharashtra",
    type: "Industrial Shed",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1400&q=85",
    description:
      "A scalable rooftop solar concept for industrial energy requirements.",
  },
  {
    id: 5,
    title: "Family Rooftop Solar",
    category: "Residential",
    capacity: "2 kW",
    location: "Sangamner, Maharashtra",
    type: "RCC Terrace Installation",
    image:
      "https://images.unsplash.com/photo-1521618755572-156ae0cdd74d?auto=format&fit=crop&w=1400&q=85",
    description:
      "A compact rooftop system for everyday household electricity needs.",
  },
  {
    id: 6,
    title: "Business Rooftop Energy",
    category: "Commercial",
    capacity: "15 kW",
    location: "Maharashtra",
    type: "Metal Shed Installation",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1400&q=85",
    description:
      "A commercial solar concept that makes productive use of available rooftop space.",
  },
];

const highlights = [
  {
    icon: FiHome,
    title: "Residential Solar",
    value: "For Every Home",
    desc: "Solar systems tailored to household energy requirements and available rooftop space.",
  },
  {
    icon: FiGrid,
    title: "Commercial Solar",
    value: "For Every Business",
    desc: "Energy solutions designed to help businesses manage electricity consumption.",
  },
  {
    icon: FiLayers,
    title: "Industrial Solar",
    value: "Scalable Solutions",
    desc: "Solar planning for industrial rooftops, sheds and larger energy needs.",
  },
  {
    icon: FiTrendingUp,
    title: "Long-Term Value",
    value: "Built for Performance",
    desc: "Quality components and professional installation for dependable solar generation.",
  },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All Projects");

  const filteredProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <div className="overflow-hidden bg-white pt-[38px] text-[#10251c]">
      {/* HERO SECTION */}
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
                visible: { transition: { staggerChildren: 0.13 } },
              }}
            >
              <motion.span
                variants={fadeUp}
                className="inline-flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-lime-300"
              >
                <FiSun />
                Our Solar Projects
              </motion.span>

              <motion.h1
                variants={fadeUp}
                className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
              >
                Real Projects.
                <span className="mt-2 block bg-gradient-to-r from-lime-300 via-emerald-300 to-green-300 bg-clip-text text-transparent">
                  Brighter Futures.
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-6 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8"
              >
                Explore solar installation concepts for homes, businesses and
                industrial spaces. Elight Energy delivers practical solar
                solutions designed around your energy requirements.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-8 flex flex-wrap gap-3"
              >
                <Link
                  to="/contact"
                  className="group flex items-center gap-3 rounded-full bg-lime-400 px-6 py-3.5 text-sm font-bold text-[#05291f] transition hover:bg-lime-300"
                >
                  Start Your Solar Project
                  <FiArrowUpRight className="text-lg transition group-hover:rotate-45" />
                </Link>

                <a
                  href="#project-gallery"
                  className="flex items-center gap-3 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold transition hover:bg-white/5"
                >
                  Explore Projects
                  <FiArrowRight />
                </a>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="mt-8 flex flex-wrap gap-5 border-t border-white/10 pt-6 text-xs text-white/60 sm:text-sm"
              >
                <span className="flex items-center gap-2">
                  <FiCheckCircle className="text-lime-400" />
                  Residential & Commercial
                </span>
                <span className="flex items-center gap-2">
                  <FiCheckCircle className="text-lime-400" />
                  Expert Installation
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
                      Powering a Brighter Tomorrow.
                    </h3>
                    <p className="mt-2 text-sm text-white/60">
                      Clean energy solutions for homes and businesses.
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

      {/* PROJECT HIGHLIGHTS */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-green-800">
              <FiZap />
              Solar for Every Need
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Solar That Works
              <span className="block text-green-700">For Your Space.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base sm:leading-8">
              From a compact residential rooftop to a large industrial
              installation, our solutions are planned around the way you use
              electricity.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group rounded-3xl border border-green-100 bg-[#f7faf7] p-6 transition hover:-translate-y-2 hover:bg-white hover:shadow-xl hover:shadow-green-900/5"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-800 transition group-hover:bg-lime-300">
                    <Icon className="text-2xl" />
                  </div>

                  <p className="mt-6 text-xs font-bold uppercase tracking-wider text-green-700">
                    {item.title}
                  </p>

                  <h3 className="mt-2 text-xl font-extrabold">{item.value}</h3>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJECT GALLERY */}
      <section
        id="project-gallery"
        className="relative overflow-hidden bg-[#f5f8f4] py-16 sm:py-20 lg:py-24"
      >
        <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-lime-300/20 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-xs font-bold uppercase tracking-widest text-green-800">
                <FiLayers />
                Project Gallery
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Solar Installations.
                <span className="block text-green-700">
                  Different Spaces. One Future.
                </span>
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base sm:leading-8">
                Explore a range of solar installation types and discover
                possibilities for your property.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-3 text-xs font-bold transition sm:px-5 sm:text-sm ${
                    activeFilter === filter
                      ? "bg-[#05291f] text-lime-300 shadow-lg"
                      : "border border-green-100 bg-white text-gray-600 hover:border-green-300 hover:text-green-800"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            layout
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 25, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  className="group overflow-hidden rounded-3xl border border-green-100 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl hover:shadow-green-900/10"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-[250px] w-full object-cover transition duration-700 group-hover:scale-110 sm:h-[280px]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#05291f]/80 via-transparent to-transparent opacity-80" />

                    <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-[#05291f]/80 px-4 py-2 text-xs font-bold text-lime-300 backdrop-blur-md">
                      {project.category}
                    </span>

                    <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-lime-400 px-4 py-2 text-sm font-extrabold text-[#05291f]">
                      <FiZap />
                      {project.capacity}
                    </div>

                    <div className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-green-900 transition group-hover:rotate-45 group-hover:bg-lime-300">
                      <FiArrowUpRight className="text-lg" />
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex items-center gap-2 text-xs font-semibold text-gray-400">
                      <FiMapPin className="text-green-700" />
                      {project.location}
                    </div>

                    <h3 className="mt-3 text-xl font-extrabold tracking-tight">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      {project.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-green-50 pt-5">
                      <span className="text-xs font-semibold text-green-800">
                        {project.type}
                      </span>

                      <Link
                        to="/contact"
                        className="flex items-center gap-2 text-xs font-bold text-green-800 transition hover:text-lime-600"
                      >
                        Enquire
                        <FiArrowRight />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="mt-12 rounded-3xl border border-green-100 bg-white p-10 text-center">
              <p className="text-gray-500">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* QUALITY SECTION */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="absolute -inset-4 rounded-[35px] bg-green-200/30 blur-2xl" />

              <div className="relative overflow-hidden rounded-[28px]">
                <img
                  src="https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1400&q=85"
                  alt="Solar panels on a rooftop"
                  className="h-[350px] w-full object-cover sm:h-[470px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#05291f]/75 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/15 bg-[#05291f]/75 p-5 text-white backdrop-blur-xl sm:bottom-8 sm:left-8 sm:right-8">
                  <p className="text-xs font-bold uppercase tracking-widest text-lime-300">
                    Elight Energy
                  </p>
                  <h3 className="mt-2 text-xl font-extrabold sm:text-2xl">
                    Quality Materials. Professional Installation.
                  </h3>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-green-800">
                <FiCheckCircle />
                Built for Reliability
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Every Detail
                <span className="block text-green-700">Matters.</span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base sm:leading-8">
                A solar installation is more than panels. System design,
                mounting structure, cables, inverter selection and professional
                installation all play a role in long-term performance.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  "Quality solar panels from trusted manufacturers",
                  "Durable mounting structures suited to your roof",
                  "Reliable inverter and electrical components",
                  "Professional installation and system testing",
                  "Guidance with net metering and subsidy procedures",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <FiCheckCircle className="mt-1 shrink-0 text-green-700" />
                    <p className="text-sm leading-6 text-gray-600">{item}</p>
                  </div>
                ))}
              </div>

              <Link
                to="/solutions"
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#05291f] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-green-800"
              >
                Explore Solar Solutions
                <FiArrowUpRight className="text-lg transition group-hover:rotate-45" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#05291f] pt-6 pb-14 text-white sm:pt-8 sm:pb-20 lg:pt-10 lg:pb-24">
        <div className="absolute inset-0">
          <div className="absolute -right-40 -top-32 h-[500px] w-[500px] rounded-full bg-emerald-400/10 blur-[150px]" />
          <div className="absolute -bottom-32 -left-20 h-[400px] w-[400px] rounded-full bg-lime-400/10 blur-[130px]" />
        </div>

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
                Let's Build Your Solar Project
              </span>

              <h2 className="mt-6 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-6xl">
                Your Roof.
                <span className="block text-lime-300">
                  Your Power. Your Future.
                </span>
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
                Talk to Elight Energy about your rooftop, electricity
                requirements and the right solar system for your property.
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
                  Custom Solar Planning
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
                href="https://wa.me/919822869998?text=Hello%20Elight%20Energy%2C%20I%20want%20to%20discuss%20a%20solar%20project."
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
