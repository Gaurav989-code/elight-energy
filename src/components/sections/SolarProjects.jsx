import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight, FiZap, FiMapPin } from "react-icons/fi";
import { Link } from "react-router-dom";

const projects = [
  {
    id: 1,
    title: "Modern Residential Rooftop",
    category: "Residential",
    capacity: "5 kW System",
    location: "Maharashtra",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 2,
    title: "Commercial Solar Installation",
    category: "Commercial",
    capacity: "25 kW System",
    location: "Maharashtra",
    image:
      "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 3,
    title: "Residential Green Energy",
    category: "Residential",
    capacity: "3 kW System",
    location: "Maharashtra",
    image:
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 4,
    title: "Large Scale Solar Project",
    category: "Industrial",
    capacity: "100 kW System",
    location: "Maharashtra",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1200&q=85",
  },
];

const categories = ["All Projects", "Residential", "Commercial", "Industrial"];

export default function SolarProjects() {
  const [activeCategory, setActiveCategory] = useState("All Projects");

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-28">
      <div className="absolute -left-40 top-40 h-96 w-96 rounded-full bg-lime-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-200 bg-lime-50 px-4 py-2 text-sm font-semibold text-green-800">
              <FiZap className="text-lime-600" />
              Our Solar Installations
            </div>

            <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-green-950 sm:text-5xl lg:text-6xl">
              Real Projects.
              <span className="block text-lime-600">Real Clean Energy.</span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
              Explore solar installations designed to help homes and businesses
              move towards a cleaner, smarter energy future.
            </p>
          </div>

          <Link
            to="/projects"
            className="group inline-flex w-fit items-center gap-3 rounded-full bg-green-950 px-6 py-4 font-semibold text-white transition hover:bg-lime-500 hover:text-green-950"
          >
            View All Projects
            <FiArrowUpRight className="transition-transform group-hover:rotate-45" />
          </Link>
        </motion.div>

        {/* Category Filter */}
        <div className="mb-10 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? "bg-green-950 text-white shadow-lg"
                  : "border border-gray-200 bg-white text-gray-600 hover:border-lime-400 hover:text-green-900"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group relative h-[360px] overflow-hidden rounded-[2rem] bg-green-950 sm:h-[430px]"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-green-950 via-green-950/25 to-transparent" />

                {/* Category */}
                <div className="absolute left-6 top-6 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                  {project.category}
                </div>

                {/* Arrow */}
                <div className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full bg-lime-400 text-green-950 transition-transform duration-300 group-hover:rotate-45">
                  <FiArrowUpRight size={22} />
                </div>

                {/* Project Info */}
                <div className="absolute bottom-0 left-0 w-full p-7 sm:p-9">
                  <div className="mb-4 flex flex-wrap gap-4 text-sm text-white/80">
                    <span className="flex items-center gap-2">
                      <FiZap className="text-lime-400" />
                      {project.capacity}
                    </span>

                    <span className="flex items-center gap-2">
                      <FiMapPin className="text-lime-400" />
                      {project.location}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                    {project.title}
                  </h3>

                  <div className="mt-5 h-1 w-14 rounded-full bg-lime-400 transition-all duration-300 group-hover:w-24" />
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 rounded-[2rem] bg-green-950 p-8 sm:p-12"
        >
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-lime-400">
                Your Roof Can Be Next
              </p>

              <h3 className="max-w-2xl font-heading text-3xl font-bold text-white sm:text-4xl">
                Ready to start your own solar project?
              </h3>

              <p className="mt-4 text-white/70">
                Get a free consultation and discover your rooftop's solar
                potential.
              </p>
            </div>

            <Link
              to="/contact"
              className="group flex shrink-0 items-center gap-3 rounded-full bg-lime-400 px-7 py-4 font-bold text-green-950 transition hover:bg-white"
            >
              Get Free Quote
              <FiArrowUpRight className="transition-transform group-hover:rotate-45" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
