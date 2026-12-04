import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiZap,
  FiSun,
  FiShield,
  FiCheckCircle,
} from "react-icons/fi";

const whatsappLink =
  "https://wa.me/919822869998?text=Hello%20Elight%20Energy%2C%20I%20want%20a%20free%20solar%20consultation.";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#061f17] py-24 sm:py-32">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2000&q=90"
          alt="Solar panels generating clean energy"
          className="h-full w-full object-cover"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#041c14]/95 via-[#062d20]/85 to-[#062d20]/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#041c14] via-transparent to-[#041c14]/40" />
      </div>

      {/* Animated Glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-lime-400/20 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-lime-400/25 bg-lime-400/10 px-5 py-3 text-sm font-semibold text-lime-300 backdrop-blur-md">
              <motion.span
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <FiSun size={18} />
              </motion.span>
              Start Your Solar Journey Today
            </div>

            {/* Heading */}
            <h2 className="max-w-4xl font-heading text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-7xl">
              Your Future Is Bright.
              <span className="mt-3 block text-lime-400">Make It Solar.</span>
            </h2>

            {/* Description */}
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/65 sm:text-lg sm:leading-9">
              Turn your rooftop into a clean energy powerhouse. Get expert
              guidance, a free site survey, and a solar solution designed around
              your home or business with Elight Energy.
            </p>

            {/* Benefits */}
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4">
              {[
                "Free Site Survey",
                "Subsidy Guidance",
                "Expert Installation",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm font-medium text-white/80"
                >
                  <FiCheckCircle className="text-lime-400" size={18} />
                  {item}
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-3 rounded-full bg-lime-400 px-8 py-5 font-bold text-green-950 shadow-[0_0_40px_rgba(163,230,53,0.2)] transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_0_50px_rgba(255,255,255,0.15)]"
              >
                Get Free Solar Quote
                <FiArrowUpRight
                  size={20}
                  className="transition-transform group-hover:rotate-45"
                />
              </a>

              <a
                href="tel:9822869998"
                className="flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/5 px-8 py-5 font-semibold text-white backdrop-blur-md transition hover:border-lime-400/50 hover:bg-white/10"
              >
                <FiZap className="text-lime-400" />
                Call Our Experts
              </a>
            </div>

            <p className="mt-6 text-sm text-white/40">
              Elight Energy · Sangamner, Maharashtra
            </p>
          </motion.div>

          {/* Floating Feature Cards */}
          <div className="relative mx-auto flex min-h-[400px] w-full max-w-md items-center justify-center">
            {/* Main Circle */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute h-[320px] w-[320px] rounded-full border border-lime-400/20 sm:h-[390px] sm:w-[390px]"
            >
              <div className="absolute -left-2 top-1/2 h-4 w-4 rounded-full bg-lime-400 shadow-[0_0_25px_rgba(163,230,53,0.8)]" />
              <div className="absolute -right-2 top-1/4 h-3 w-3 rounded-full bg-emerald-300 shadow-[0_0_25px_rgba(110,231,183,0.8)]" />
            </motion.div>

            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                duration: 45,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute h-[260px] w-[260px] rounded-full border border-white/10 sm:h-[320px] sm:w-[320px]"
            />

            {/* Center Icon */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10 flex h-36 w-36 items-center justify-center rounded-[2.5rem] border border-lime-400/30 bg-gradient-to-br from-lime-400 to-emerald-500 text-green-950 shadow-[0_0_90px_rgba(163,230,53,0.25)] sm:h-44 sm:w-44"
            >
              <FiSun size={75} strokeWidth={1.4} />
            </motion.div>

            {/* Floating Card 1 */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute left-0 top-8 z-20 rounded-2xl border border-white/15 bg-[#0c3527]/90 p-5 shadow-2xl backdrop-blur-xl sm:-left-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime-400/15 text-lime-400">
                  <FiShield size={22} />
                </div>

                <div>
                  <p className="text-sm font-bold text-white">
                    Trusted Solutions
                  </p>
                  <p className="mt-1 text-xs text-white/45">
                    Quality solar systems
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Floating Card 2 */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-8 right-0 z-20 rounded-2xl border border-white/15 bg-[#0c3527]/90 p-5 shadow-2xl backdrop-blur-xl sm:-right-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime-400/15 text-lime-400">
                  <FiZap size={22} />
                </div>

                <div>
                  <p className="text-sm font-bold text-white">Clean Energy</p>
                  <p className="mt-1 text-xs text-white/45">
                    A brighter tomorrow
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
