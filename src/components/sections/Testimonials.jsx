import { motion } from "framer-motion";
import { FiStar, FiArrowUpRight, FiMessageCircle } from "react-icons/fi";

import { FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    name: "Rahul Deshmukh",
    location: "Sangamner",
    system: "Residential Solar",
    review:
      "The team made the entire solar installation process simple. From the initial consultation to installation, everything was well coordinated.",
  },
  {
    name: "Sanjay Jadhav",
    location: "Sangamner",
    system: "Commercial Solar",
    review:
      "We wanted a reliable solar solution for our business. The team helped us understand the system requirements and installation process.",
  },
  {
    name: "Prasad Pawar",
    location: "Sangamner",
    system: "Rooftop Solar",
    review:
      "The installation was professionally planned and completed. Solar energy is a great step towards reducing our electricity expenses.",
  },
  {
    name: "Nilesh Shinde",
    location: "Sangamner",
    system: "Residential Solar",
    review:
      "Excellent guidance throughout the solar installation process. The team explained everything clearly and helped us choose the right solar system for our home.",
  },
  {
    name: "Sachin Thorat",
    location: "Sangamner",
    system: "Residential Solar",
    review:
      "Very professional service and smooth installation. The team was helpful, responsive, and made the entire process stress-free.",
  },
  {
    name: "Amol Gaikwad",
    location: "Sangamner",
    system: "Commercial Solar",
    review:
      "We were looking for a good solar solution for our business. The team provided proper guidance and helped us understand the benefits of solar energy.",
  },
];

const whatsappLink =
  "https://wa.me/919822869998?text=Hello%20Elight%20Energy%2C%20I%20am%20interested%20in%20a%20solar%20installation.";

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-[#082d20] py-24 sm:py-28">
      {/* Background Glow */}
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-lime-400/10 blur-[120px]" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-emerald-400/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <div className="mx-auto mb-5 flex w-fit items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/10 px-4 py-2 text-sm font-semibold text-lime-300">
            <FiMessageCircle />
            Customer Experiences
          </div>

          <h2 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Built on Trust.
            <span className="block text-lime-400">Powered by Sunshine.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
            Every rooftop we transform is another step towards a cleaner, more
            energy-independent future.
          </p>
        </motion.div>

        {/* Review Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.15 }}
              whileHover={{ y: -8 }}
              className="group relative flex flex-col rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 backdrop-blur-xl transition-colors duration-300 hover:border-lime-400/40 hover:bg-white/[0.09] sm:p-8"
            >
              {/* Quote Icon */}
              <div className="mb-7 flex items-center justify-between">
                <div className="flex gap-1 text-lime-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FiStar key={star} className="fill-current" size={17} />
                  ))}
                </div>

                <FaQuoteLeft
                  size={32}
                  className="text-lime-400/30 transition-colors group-hover:text-lime-400/60"
                />
              </div>

              {/* Review */}
              <p className="flex-1 text-base leading-8 text-white/75">
                "{item.review}"
              </p>

              {/* Customer Info */}
              <div className="mt-8 border-t border-white/10 pt-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lime-400 text-lg font-bold text-green-950">
                    {item.name.charAt(0)}
                  </div>

                  <div>
                    <h3 className="font-heading font-bold text-white">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-sm text-white/45">
                      {item.location}
                    </p>
                  </div>
                </div>

                <div className="mt-5 inline-flex rounded-full border border-lime-400/20 bg-lime-400/10 px-4 py-2 text-xs font-semibold text-lime-300">
                  {item.system}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-col items-center justify-between gap-6 rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center sm:p-10 lg:flex-row lg:text-left"
        >
          <div>
            <h3 className="font-heading text-2xl font-bold text-white sm:text-3xl">
              Your solar journey starts here.
            </h3>

            <p className="mt-3 text-white/55">
              Join the transition to cleaner energy with Elight Energy.
            </p>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex shrink-0 items-center gap-3 rounded-full bg-lime-400 px-7 py-4 font-bold text-green-950 transition hover:bg-white"
          >
            Get Free Consultation
            <FiArrowUpRight className="transition-transform group-hover:rotate-45" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
