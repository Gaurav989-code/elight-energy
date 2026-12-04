import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiSun,
  FiTarget,
  FiEye,
  FiHeart,
  FiShield,
  FiZap,
  FiTrendingDown,
  FiCheckCircle,
  FiArrowRight,
  FiMapPin,
} from "react-icons/fi";
import { FaLeaf } from "react-icons/fa";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const values = [
  {
    icon: FiShield,
    title: "Quality & Reliability",
    description:
      "Solar solutions designed around dependable performance, safety, and long-term value.",
  },
  {
    icon: FiHeart,
    title: "Customer First",
    description:
      "Personalized guidance and customer-focused support throughout your solar journey.",
  },
  {
    icon: FiZap,
    title: "Smart Innovation",
    description:
      "Modern solar technology and practical energy solutions for homes and businesses.",
  },
  {
    icon: FaLeaf,
    title: "Sustainable Future",
    description:
      "Helping customers embrace renewable energy and build a greener tomorrow.",
  },
];

const benefits = [
  "Personalized solar system recommendations",
  "Residential and commercial solar solutions",
  "Professional installation support",
  "PM Surya Ghar subsidy guidance for eligible households",
  "Site survey and rooftop assessment",
  "Customer support throughout the solar journey",
];

export default function About() {
  return (
    <div className="overflow-hidden bg-white pt-[78px] text-[#10251c]">
      {/* ================= HERO ================= */}
      <section className="relative  overflow-hidden bg-[#05291f] pb-16 pt-12 text-white sm:mt-8 sm:pb-20 sm:pt-16   lg:pb-24 lg:pt-16">
        <div className="absolute inset-0">
          <div className="absolute -right-40 -top-20 h-[500px] w-[500px] rounded-full bg-emerald-400/10 blur-[150px]" />
          <div className="absolute -bottom-40 -left-20 h-[450px] w-[450px] rounded-full bg-lime-400/10 blur-[150px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(163,230,53,0.08),transparent_35%)]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            {/* Left content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: { staggerChildren: 0.13 },
                },
              }}
            >
              <motion.div variants={fadeUp}>
                <span className="inline-flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-lime-300">
                  <FiSun />
                  About Elight Energy
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
              >
                Powering a
                <br />
                Brighter
                <span className="block bg-gradient-to-r from-lime-300 via-emerald-300 to-green-300 bg-clip-text text-transparent">
                  Tomorrow.
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-6 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8"
              >
                At Elight Energy, we believe the power to create a better energy
                future starts right at your rooftop. We help homes and
                businesses embrace solar energy through practical solutions,
                expert guidance, and a commitment to quality.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-8 flex flex-wrap gap-3"
              >
                <Link
                  to="/contact"
                  className="group flex items-center gap-3 rounded-full bg-lime-400 px-6 py-3.5 text-sm font-bold text-[#05291f] transition hover:bg-lime-300"
                >
                  Let's Go Solar
                  <FiArrowUpRight className="text-lg transition group-hover:rotate-45" />
                </Link>

                <Link
                  to="/solutions"
                  className="flex items-center gap-3 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold transition hover:border-lime-300/30 hover:bg-white/5"
                >
                  Explore Solutions
                  <FiArrowRight />
                </Link>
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
                  Subsidy Guidance
                </span>
              </motion.div>
            </motion.div>

            {/* Right image */}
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
                  alt="Solar panels generating renewable energy"
                  className="h-[350px] w-full object-cover sm:h-[460px] lg:h-[510px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#05291f]/90 via-[#05291f]/5 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-[#05291f]/75 p-4 backdrop-blur-xl sm:p-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lime-400 text-[#05291f]">
                      <FiSun className="text-2xl" />
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-lime-300">
                        Elight Energy
                      </p>
                      <h3 className="mt-1 text-lg font-bold sm:text-xl">
                        The Future is Solar Powered.
                      </h3>
                    </div>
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

        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-lime-400/40 to-transparent" />
      </section>

      {/* ================= OUR STORY ================= */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -left-5 -top-5 h-32 w-32 rounded-full bg-lime-300/30 blur-3xl" />

            <div className="relative overflow-hidden rounded-[30px]">
              <img
                src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1200&q=85"
                alt="Renewable energy technology"
                className="h-[400px] w-full object-cover sm:h-[480px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#05291f]/75 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/15 bg-[#05291f]/80 p-5 backdrop-blur-xl sm:bottom-8 sm:left-8 sm:right-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lime-400 text-[#05291f]">
                    <FiSun className="text-2xl" />
                  </div>

                  <div>
                    <h3 className="font-bold text-white">
                      Clean Energy. Smarter Living.
                    </h3>
                    <p className="mt-1 text-xs text-white/60">
                      Your rooftop. Your energy future.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              visible: { transition: { staggerChildren: 0.12 } },
            }}
          >
            <motion.span
              variants={fadeUp}
              className="text-xs font-bold uppercase tracking-[3px] text-emerald-700"
            >
              Our Story
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl"
            >
              A Better Energy Choice.
              <span className="text-emerald-700"> A Better Tomorrow.</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8"
            >
              Elight Energy is focused on making solar power more accessible,
              practical, and valuable for everyday customers. We understand that
              choosing a solar system is an important investment, and our goal
              is to make the process clear and convenient.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-4 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8"
            >
              From understanding your electricity consumption to assessing your
              rooftop and selecting a suitable system, we help you take the
              right steps toward clean energy. Our approach combines modern
              solar technology, thoughtful planning, and customer support.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-7 space-y-3">
              {[
                "Smarter energy for homes and businesses",
                "Guidance from planning to installation",
                "A cleaner and more sustainable future",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <FiCheckCircle className="mt-1 shrink-0 text-lg text-emerald-600" />
                  <span className="text-sm font-medium text-gray-700">
                    {item}
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#05291f] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-800"
              >
                Talk to Our Team
                <FiArrowUpRight />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ================= MISSION & VISION ================= */}
      <section className="bg-[#f3f8f3] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: { transition: { staggerChildren: 0.12 } },
            }}
            className="mb-14 text-center"
          >
            <motion.span
              variants={fadeUp}
              className="text-xs font-bold uppercase tracking-[3px] text-emerald-700"
            >
              What Drives Us
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-4 text-3xl font-extrabold sm:text-4xl lg:text-5xl"
            >
              Our Purpose.
              <span className="text-emerald-700"> Our Direction.</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base"
            >
              Every step we take is guided by our commitment to cleaner energy
              and a smarter way of powering everyday life.
            </motion.p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group relative overflow-hidden rounded-[28px] bg-[#05291f] p-8 text-white sm:p-10"
            >
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-lime-400/10 blur-3xl transition group-hover:bg-lime-400/20" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-400 text-[#05291f]">
                  <FiTarget className="text-2xl" />
                </div>

                <h3 className="mt-7 text-2xl font-bold sm:text-3xl">
                  Our Mission
                </h3>

                <p className="mt-5 text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
                  To make solar energy a smarter and more accessible choice by
                  delivering reliable solar solutions, thoughtful guidance, and
                  quality-focused installation support for homes and businesses.
                </p>

                <div className="mt-7 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-lime-300">
                  <FiSun />
                  Clean Energy for Everyone
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="group relative overflow-hidden rounded-[28px] border border-emerald-100 bg-white p-8 shadow-sm transition hover:shadow-xl sm:p-10"
            >
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-emerald-400/10 blur-3xl transition group-hover:bg-emerald-400/20" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800">
                  <FiEye className="text-2xl" />
                </div>

                <h3 className="mt-7 text-2xl font-bold sm:text-3xl">
                  Our Vision
                </h3>

                <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                  To contribute to a future where homes and businesses
                  increasingly rely on clean, renewable energy, creating a more
                  sustainable environment and smarter energy habits.
                </p>

                <div className="mt-7 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
                  <FaLeaf />A Greener Tomorrow
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= CORE VALUES ================= */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: { transition: { staggerChildren: 0.12 } },
            }}
            className="mb-14 max-w-2xl"
          >
            <motion.span
              variants={fadeUp}
              className="text-xs font-bold uppercase tracking-[3px] text-emerald-700"
            >
              Our Core Values
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl"
            >
              What Makes Us
              <span className="text-emerald-700"> Different.</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-5 text-sm leading-7 text-gray-600 sm:text-base"
            >
              The principles behind every solar solution we recommend and every
              customer relationship we build.
            </motion.p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: index * 0.1 }}
                  whileHover={{ y: -7 }}
                  className="group rounded-[24px] border border-gray-100 bg-white p-6 shadow-sm transition hover:border-emerald-100 hover:shadow-xl sm:p-7"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eaf6e8] text-emerald-800 transition group-hover:bg-lime-400 group-hover:text-[#05291f]">
                    <Icon className="text-2xl" />
                  </div>

                  <h3 className="mt-6 text-lg font-bold">{value.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {value.description}
                  </p>

                  <div className="mt-6 h-1 w-10 rounded-full bg-lime-400 transition-all group-hover:w-20" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= WHY SOLAR ================= */}
      <section className="relative overflow-hidden bg-[#05291f] py-20 text-white sm:py-24">
        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-emerald-400/10 blur-[140px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <span className="text-xs font-bold uppercase tracking-[3px] text-lime-300">
              Why Solar Energy?
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Let the Sun Work
              <span className="text-lime-300"> for You.</span>
            </h2>

            <p className="mt-6 text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
              Solar energy offers a smarter way to generate electricity. With a
              properly designed rooftop system, you can reduce dependence on
              conventional power and take control of your energy future.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                <FiTrendingDown className="text-2xl text-lime-300" />
                <h3 className="mt-4 font-bold">Lower Bills</h3>
                <p className="mt-2 text-xs leading-6 text-white/50">
                  Reduce your electricity expenses with rooftop solar.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                <FaLeaf className="text-2xl text-lime-300" />
                <h3 className="mt-4 font-bold">Clean Energy</h3>
                <p className="mt-2 text-xs leading-6 text-white/50">
                  Choose a renewable source of energy for your property.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-[32px] bg-lime-400/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-[28px] border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=85"
                alt="Renewable energy installation"
                className="h-[380px] w-full object-cover sm:h-[460px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#05291f]/90 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <span className="text-xs font-bold uppercase tracking-widest text-lime-300">
                  Make the Switch
                </span>

                <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                  Your Energy.
                  <br />
                  Your Choice.
                  <br />
                  Your Future.
                </h3>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= OUR COMMITMENT ================= */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs font-bold uppercase tracking-[3px] text-emerald-700">
                Our Commitment
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
                Your Solar Journey,
                <span className="text-emerald-700"> Made Simpler.</span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                We focus on helping you understand your options and move
                confidently toward solar adoption. Our goal is to make the
                transition convenient, transparent, and tailored to your needs.
              </p>

              <div className="mt-7 space-y-4">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <FiCheckCircle className="text-sm" />
                    </div>

                    <p className="text-sm font-medium text-gray-700">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="relative"
            >
              <div className="overflow-hidden rounded-[30px]">
                <img
                  src="https://images.unsplash.com/photo-1592833159157-7c578c0a7b8b?auto=format&fit=crop&w=1200&q=85"
                  alt="Solar rooftop installation"
                  className="h-[400px] w-full object-cover sm:h-[480px]"
                />
              </div>

              <div className="absolute -bottom-5 -left-3 max-w-[260px] rounded-2xl bg-lime-400 p-5 shadow-xl sm:-left-6">
                <p className="text-xs font-bold uppercase tracking-widest text-[#05291f]/60">
                  Elight Energy
                </p>
                <h3 className="mt-2 text-xl font-extrabold leading-tight text-[#05291f]">
                  The Future is Solar Powered.
                </h3>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-[#05291f] px-6 py-14 text-center text-white sm:px-12 sm:py-20"
        >
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-lime-400/15 blur-[100px]" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-400/15 blur-[100px]" />

          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-400 text-[#05291f]">
              <FiSun className="text-3xl" />
            </div>

            <h2 className="mt-6 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Ready to Make the
              <span className="text-lime-300"> Switch?</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
              Let's explore the right solar solution for your home or business.
              Connect with Elight Energy and take your first step toward a
              brighter energy future.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="flex items-center gap-3 rounded-full bg-lime-400 px-7 py-3.5 text-sm font-bold text-[#05291f] transition hover:bg-lime-300"
              >
                Get a Free Consultation
                <FiArrowUpRight className="text-lg" />
              </Link>

              <Link
                to="/solutions"
                className="flex items-center gap-3 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                View Solar Solutions
                <FiArrowRight />
              </Link>
            </div>

            <div className="mt-7 flex items-center justify-center gap-2 text-xs text-white/45">
              <FiMapPin className="text-lime-300" />
              Sangamner, Maharashtra
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
