import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowUp,
  FiArrowUpRight,
  FiMapPin,
  FiPhone,
  FiMail,
  FiMessageCircle,
  FiSun,
  FiInstagram,
  FiFacebook,
  FiLinkedin,
  FiYoutube,
  FiArrowRight,
  FiZap,
  FiCheck,
} from "react-icons/fi";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Solar Solutions", path: "/solutions" },
  { name: "PM Surya Ghar", path: "/pm-surya-ghar" },
  { name: "Our Projects", path: "/projects" },
  { name: "Contact Us", path: "/contact" },
];

const services = [
  "Residential Solar",
  "Commercial Solar",
  "Rooftop Solar Installation",
  "Solar Subsidy Assistance",
  "Solar Maintenance & AMC",
];

const socialLinks = [
  {
    icon: FiInstagram,
    name: "Instagram",
    url: "https://instagram.com/",
  },
  {
    icon: FiFacebook,
    name: "Facebook",
    url: "https://facebook.com/",
  },
  {
    icon: FiLinkedin,
    name: "LinkedIn",
    url: "https://linkedin.com/",
  },
  {
    icon: FiYoutube,
    name: "YouTube",
    url: "https://youtube.com/",
  },
];

const whatsappLink =
  "https://wa.me/919822869998?text=Hello%20Elight%20Energy%2C%20I%20want%20to%20know%20more%20about%20solar%20installation.";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden bg-[#041f17] text-white">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-lime-400/[0.07] blur-[150px]" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-emerald-400/[0.08] blur-[150px]" />

        <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:60px_60px]" />
      </div>

      {/* Premium CTA Section */}
      <div className="relative px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-lime-300/20 bg-gradient-to-br from-[#0b5138] via-[#073b2a] to-[#05291f] p-7 shadow-2xl shadow-black/20 sm:p-10 lg:p-14"
        >
          {/* CTA Glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-lime-400/15 blur-[100px]" />

          <div className="pointer-events-none absolute bottom-0 right-10 hidden text-white/[0.035] lg:block">
            <FiSun size={240} />
          </div>

          <div className="relative flex flex-col items-start justify-between gap-9 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-lime-300">
                <FiZap />
                Switch to clean energy
              </div>

              <h2 className="font-heading text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Your roof deserves
                <span className="block text-lime-300">a brighter future.</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
                Make the switch to solar with Elight Energy. Get expert
                guidance, a free site survey and a solution designed around your
                energy needs.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-semibold text-white/60">
                <span className="flex items-center gap-2">
                  <FiCheck className="text-lime-300" />
                  Free Site Survey
                </span>

                <span className="flex items-center gap-2">
                  <FiCheck className="text-lime-300" />
                  Expert Guidance
                </span>

                <span className="flex items-center gap-2">
                  <FiCheck className="text-lime-300" />
                  Solar Solutions
                </span>
              </div>
            </div>

            <motion.a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="group flex shrink-0 items-center gap-3 rounded-full bg-lime-400 px-7 py-4 font-bold text-[#062d20] shadow-xl shadow-lime-400/10 transition hover:bg-lime-300"
            >
              <FiMessageCircle className="text-xl" />
              Get Free Solar Quote
              <FiArrowUpRight className="text-lg transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Main Footer */}
      <motion.div
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.12,
            },
          },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 pb-16 pt-5 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:px-12"
      >
        {/* Brand */}
        <motion.div variants={fadeUp} transition={{ duration: 0.6 }}>
          <Link to="/" className="group mb-7 inline-flex items-center gap-3">
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-400 text-[#062d20] shadow-lg shadow-lime-400/10 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105">
              <FiSun className="text-3xl" />
              <div className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-2 border-[#041f17] bg-emerald-300" />
            </div>

            <div>
              <h3 className="font-heading text-2xl font-extrabold tracking-tight">
                Elight <span className="text-lime-300">Energy</span>
              </h3>

              <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-white/40">
                CLEAN ENERGY. BRIGHT FUTURE.
              </p>
            </div>
          </Link>

          <p className="max-w-sm text-sm leading-7 text-white/55">
            The Future is Solar Powered. We help homes and businesses embrace
            clean, affordable energy with reliable solar solutions and expert
            installation.
          </p>

          {/* Social Media */}
          <div className="mt-8">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-white/40">
              Follow Our Journey
            </p>

            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;

                return (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    whileHover={{ y: -5, scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/60 transition-colors hover:border-lime-400/40 hover:bg-lime-400 hover:text-[#062d20]"
                  >
                    <Icon className="text-lg" />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div variants={fadeUp} transition={{ duration: 0.6 }}>
          <h4 className="mb-7 flex items-center gap-3 font-heading text-lg font-bold">
            Quick Links
            <span className="h-px w-8 bg-lime-400/50" />
          </h4>

          <ul className="space-y-4">
            {quickLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="group flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-lime-300"
                >
                  <FiArrowRight className="text-lime-400 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />

                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    {link.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Services */}
        <motion.div variants={fadeUp} transition={{ duration: 0.6 }}>
          <h4 className="mb-7 flex items-center gap-3 font-heading text-lg font-bold">
            Our Services
            <span className="h-px w-8 bg-lime-400/50" />
          </h4>

          <ul className="space-y-4">
            {services.map((service) => (
              <li key={service}>
                <Link
                  to="/solutions"
                  className="group flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-lime-300"
                >
                  <FiArrowRight className="text-lime-400 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />

                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    {service}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <Link
            to="/solutions"
            className="mt-7 inline-flex items-center gap-2 text-xs font-bold text-lime-300 transition-colors hover:text-lime-200"
          >
            Explore All Solutions
            <FiArrowUpRight />
          </Link>
        </motion.div>

        {/* Contact */}
        <motion.div variants={fadeUp} transition={{ duration: 0.6 }}>
          <h4 className="mb-7 flex items-center gap-3 font-heading text-lg font-bold">
            Get In Touch
            <span className="h-px w-8 bg-lime-400/50" />
          </h4>

          <div className="space-y-5">
            {/* Address */}
            <a
              href="https://maps.google.com/?q=Elight+Energy+Sangamner+Maharashtra"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3"
            >
              <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-lime-400/10 bg-lime-400/[0.07] text-lime-300 transition-colors group-hover:bg-lime-400 group-hover:text-[#062d20]">
                <FiMapPin />
              </div>

              <p className="text-sm leading-6 text-white/55 transition-colors group-hover:text-white/80">
                Shevake Complex,
                <br />
                B.Ed. College Road,
                <br />
                Sangamner, Maharashtra
              </p>
            </a>

            {/* Phone 1 */}
            <a
              href="tel:9822869998"
              className="group flex items-center gap-3 text-sm text-white/55 transition-colors hover:text-lime-300"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-lime-400/10 bg-lime-400/[0.07] text-lime-300 transition-colors group-hover:bg-lime-400 group-hover:text-[#062d20]">
                <FiPhone />
              </div>

              <span>+91 98228 69998</span>
              <FiArrowUpRight className="ml-auto opacity-0 transition-opacity group-hover:opacity-100" />
            </a>

            {/* Phone 2 */}
            <a
              href="tel:9309129933"
              className="group flex items-center gap-3 text-sm text-white/55 transition-colors hover:text-lime-300"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-lime-400/10 bg-lime-400/[0.07] text-lime-300 transition-colors group-hover:bg-lime-400 group-hover:text-[#062d20]">
                <FiPhone />
              </div>

              <span>+91 93091 29933</span>
              <FiArrowUpRight className="ml-auto opacity-0 transition-opacity group-hover:opacity-100" />
            </a>

            {/* Email */}
            <a
              href="mailto:elighenergy1@gmail.com"
              className="group flex items-center gap-3 break-all text-sm text-white/55 transition-colors hover:text-lime-300"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-lime-400/10 bg-lime-400/[0.07] text-lime-300 transition-colors group-hover:bg-lime-400 group-hover:text-[#062d20]">
                <FiMail />
              </div>

              <span>elighenergy1@gmail.com</span>
              <FiArrowUpRight className="ml-auto shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
          </div>

          {/* Contact Buttons */}
          <div className="mt-7 flex flex-wrap gap-3">
            <motion.a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-5 py-3 text-xs font-bold text-[#062d20] transition hover:bg-lime-300"
            >
              <FiMessageCircle />
              WhatsApp
            </motion.a>

            <motion.a
              href="tel:9822869998"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-bold text-white/80 transition hover:border-lime-400 hover:text-lime-300"
            >
              <FiPhone />
              Call Now
            </motion.a>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Bar */}
      <div className="relative border-t border-white/[0.08] bg-black/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-6 sm:px-8 md:flex-row lg:px-12">
          <p className="text-center text-xs leading-6 text-white/35 md:text-left">
            © {new Date().getFullYear()} Elight Energy. All rights reserved.
          </p>

          <p className="text-center text-xs text-white/40">
            Designed & Developed by{" "}
            <a
              href="https://gtech-solutions.onrender.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-lime-300 transition-colors hover:text-lime-200"
            >
              GTech Solutions Pvt Ltd
            </a>
          </p>

          {/* Back To Top */}
          <motion.button
            onClick={scrollToTop}
            aria-label="Back to top"
            whileHover={{ y: -5, scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className="group flex h-11 w-11 items-center justify-center rounded-xl border border-lime-400/20 bg-lime-400/[0.07] text-lime-300 transition-colors hover:bg-lime-400 hover:text-[#062d20]"
          >
            <FiArrowUp className="text-xl transition-transform group-hover:-translate-y-1" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
