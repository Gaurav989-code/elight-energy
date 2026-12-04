import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiArrowRight,
  FiMapPin,
  FiPhone,
  FiMail,
  FiMessageCircle,
  FiClock,
  FiSun,
  FiCheckCircle,
  FiSend,
  FiZap,
} from "react-icons/fi";
import { FaLeaf } from "react-icons/fa";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65 },
  },
};

const contactDetails = [
  {
    icon: FiPhone,
    title: "Call Our Solar Experts",
    detail: "9822869998",
    secondDetail: "9309129933",
    description: "Speak with us about your solar requirements.",
    link: "tel:9822869998",
    action: "Call Now",
  },
  {
    icon: FiMail,
    title: "Email Us",
    detail: "elighenergy1@gmail.com",
    description: "Send your questions or project enquiries.",
    link: "mailto:elighenergy1@gmail.com",
    action: "Send Email",
  },
  {
    icon: FiMapPin,
    title: "Visit Our Office",
    detail: "Shevake Complex",
    secondDetail: "B.Ed. College Road, Sangamner",
    description: "Connect with Elight Energy in Sangamner.",
    link: "https://www.google.com/maps/search/?api=1&query=Shevake+Complex+B.Ed.+College+Road+Sangamner",
    action: "View Location",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "Sangamner",
    property: "Residential",
    bill: "",
    capacity: "Not Sure",
    message: "",
  });

  const [error, setError] = useState("");

  const updateForm = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[6-9][0-9]{9}$/.test(form.phone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!form.bill) {
      setError("Please select your monthly electricity bill.");
      return;
    }

    setError("");

    const message = `
Hello Elight Energy! I want a solar quotation.

Name: ${form.name}
Mobile: ${form.phone}
City: ${form.city}
Property Type: ${form.property}
Monthly Electricity Bill: ${form.bill}
Required Capacity: ${form.capacity}
Message: ${form.message || "I would like to discuss a solar installation."}

Please contact me regarding my solar project.
`;

    const whatsappUrl = `https://wa.me/919822869998?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const inputClass =
    "w-full rounded-xl border border-green-100 bg-[#f8faf7] px-4 py-3.5 text-sm text-[#10251c] outline-none transition placeholder:text-gray-400 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-100";

  const labelClass = "mb-2 block text-xs font-bold text-gray-700";

  return (
    <div className="overflow-hidden bg-white pt-[28px] text-[#10251c]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#05291f] pt-24 pb-14 text-white sm:pt-34 sm:pb-20 lg:pt-38 lg:pb-24">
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
                <FiMessageCircle />
                Contact Elight Energy
              </motion.span>

              <motion.h1
                variants={fadeUp}
                className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
              >
                Let's Talk Solar.
                <span className="mt-2 block bg-gradient-to-r from-lime-300 via-emerald-300 to-green-300 bg-clip-text text-transparent">
                  Let's Power Tomorrow.
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-6 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8"
              >
                Ready to make your rooftop work for you? Get in touch with
                Elight Energy for expert guidance, a free site survey and a
                solar solution designed around your electricity needs.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-8 flex flex-wrap gap-3"
              >
                <a
                  href="https://wa.me/919822869998?text=Hello%20Elight%20Energy%2C%20I%20want%20a%20free%20solar%20consultation."
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-full bg-lime-400 px-6 py-3.5 text-sm font-bold text-[#05291f] transition hover:bg-lime-300"
                >
                  WhatsApp Us
                  <FiArrowUpRight className="text-lg transition group-hover:rotate-45" />
                </a>

                <a
                  href="tel:9822869998"
                  className="flex items-center gap-3 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold transition hover:bg-white/5"
                >
                  Call Our Experts
                  <FiPhone />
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
                  src="https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1400&q=85"
                  alt="Solar panels on a rooftop"
                  className="h-[350px] w-full object-cover sm:h-[460px] lg:h-[500px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#05291f]/90 via-[#05291f]/5 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <div className="rounded-2xl border border-white/15 bg-[#05291f]/75 p-5 backdrop-blur-xl">
                    <p className="text-xs font-bold uppercase tracking-widest text-lime-300">
                      Elight Energy
                    </p>
                    <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                      Your Solar Journey Starts Here.
                    </h3>
                    <p className="mt-2 text-sm text-white/60">
                      The Future is Solar Powered.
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

      {/* CONTACT CARDS */}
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
              <FiSun />
              Get In Touch
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              We're Here to Help
              <span className="block text-green-700">You Go Solar.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base sm:leading-8">
              Have questions about solar panels, installation, subsidy or system
              capacity? Our team is ready to guide you.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {contactDetails.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group rounded-3xl border border-green-100 bg-[#f8faf7] p-7 transition hover:-translate-y-2 hover:bg-white hover:shadow-xl hover:shadow-green-900/5 sm:p-8"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-800 transition group-hover:bg-lime-300">
                    <Icon className="text-2xl" />
                  </div>

                  <h3 className="mt-6 text-xl font-extrabold">{item.title}</h3>

                  <p className="mt-3 font-semibold text-green-800">
                    {item.detail}
                  </p>

                  {item.secondDetail && (
                    <p className="mt-1 text-sm font-medium text-green-800">
                      {item.secondDetail}
                    </p>
                  )}

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    {item.description}
                  </p>

                  <a
                    href={item.link}
                    target={item.link.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.link.startsWith("http") ? "noreferrer" : undefined
                    }
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-green-800 transition hover:text-lime-700"
                  >
                    {item.action}
                    <FiArrowUpRight />
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section className="relative overflow-hidden bg-[#f5f8f4] py-16 sm:py-20 lg:py-24">
        <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-lime-300/20 blur-[130px]" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-emerald-300/20 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-xs font-bold uppercase tracking-widest text-green-800">
                <FiZap />
                Solar Enquiry
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Tell Us About
                <span className="block text-green-700">Your Solar Needs.</span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base sm:leading-8">
                Share a few details about your property and electricity usage.
                We'll help you explore a suitable solar system.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  "Personalised solar system guidance",
                  "Free rooftop assessment",
                  "Panel and inverter options",
                  "Subsidy and net metering assistance",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <FiCheckCircle className="mt-1 shrink-0 text-green-700" />
                    <p className="text-sm leading-6 text-gray-600">{item}</p>
                  </div>
                ))}
              </div>

              <div className="mt-9 rounded-2xl border border-green-100 bg-white p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-800">
                    <FiClock className="text-xl" />
                  </div>
                  <div>
                    <p className="font-bold">Need quick assistance?</p>
                    <p className="mt-1 text-xs text-gray-500">
                      Call our solar team directly.
                    </p>
                  </div>
                </div>

                <a
                  href="tel:9822869998"
                  className="mt-4 flex items-center justify-between rounded-xl bg-[#05291f] px-5 py-4 text-sm font-bold text-white transition hover:bg-green-800"
                >
                  9822869998
                  <FiPhone className="text-lime-300" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="rounded-[28px] border border-green-100 bg-white p-5 shadow-xl shadow-green-900/5 sm:p-8 lg:p-10"
            >
              <div className="mb-8">
                <p className="text-xs font-bold uppercase tracking-widest text-green-700">
                  Free Solar Consultation
                </p>
                <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                  Get Your Solar Quote
                </h3>
                <p className="mt-3 text-sm leading-6 text-gray-500">
                  Fill in your details and continue directly to WhatsApp.
                </p>
              </div>

              <form onSubmit={submitForm} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Full Name *</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={updateForm}
                      placeholder="Enter your name"
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Mobile Number *</label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={updateForm}
                      placeholder="10-digit mobile number"
                      type="tel"
                      maxLength={10}
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>City / Location</label>
                    <input
                      name="city"
                      value={form.city}
                      onChange={updateForm}
                      placeholder="Your city"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Property Type *</label>
                    <select
                      name="property"
                      value={form.property}
                      onChange={updateForm}
                      className={inputClass}
                    >
                      <option>Residential</option>
                      <option>Commercial</option>
                      <option>Industrial</option>
                      <option>Housing Society</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>
                      Monthly Electricity Bill *
                    </label>
                    <select
                      name="bill"
                      value={form.bill}
                      onChange={updateForm}
                      className={inputClass}
                      required
                    >
                      <option value="">Select monthly bill</option>
                      <option>Below ₹1,500</option>
                      <option>₹1,500 – ₹2,500</option>
                      <option>₹2,500 – ₹4,000</option>
                      <option>₹4,000 – ₹8,000</option>
                      <option>Above ₹8,000</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Solar Capacity</label>
                    <select
                      name="capacity"
                      value={form.capacity}
                      onChange={updateForm}
                      className={inputClass}
                    >
                      <option>Not Sure</option>
                      <option>1 kW</option>
                      <option>2 kW</option>
                      <option>3 kW</option>
                      <option>4 kW</option>
                      <option>5 kW</option>
                      <option>6 kW</option>
                      <option>7 kW</option>
                      <option>8 kW</option>
                      <option>10 kW</option>
                      <option>Above 10 kW</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Additional Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={updateForm}
                    placeholder="Tell us about your rooftop or solar requirements..."
                    rows={4}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {error && (
                  <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#05291f] px-6 py-4 text-sm font-bold text-white transition hover:bg-green-800"
                >
                  Send Enquiry on WhatsApp
                  <FiSend className="text-lg text-lime-300 transition group-hover:translate-x-1" />
                </button>

                <p className="text-center text-xs leading-5 text-gray-400">
                  Your enquiry will open WhatsApp with your details filled in.
                  You can review and send the message yourself.
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* LOCATION */}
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
              <FiMapPin />
              Find Us
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Visit Elight Energy
              <span className="block text-green-700">In Sangamner.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base sm:leading-8">
              Connect with our team to discuss your solar installation, rooftop
              assessment and energy requirements.
            </p>
          </motion.div>

          <div className="mt-12 grid overflow-hidden rounded-[28px] border border-green-100 bg-[#f8faf7] lg:grid-cols-[0.75fr_1.25fr]">
            <div className="flex flex-col justify-center p-7 sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-800">
                <FiMapPin className="text-2xl" />
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-widest text-green-700">
                Our Office
              </p>

              <h3 className="mt-3 text-2xl font-extrabold">Elight Energy</h3>

              <p className="mt-4 text-sm leading-7 text-gray-500">
                Shevake Complex,
                <br />
                B.Ed. College Road,
                <br />
                Sangamner, Maharashtra.
              </p>

              <div className="mt-7 space-y-4">
                <a
                  href="tel:9822869998"
                  className="flex items-center gap-3 text-sm font-semibold text-green-800 hover:text-green-600"
                >
                  <FiPhone />
                  9822869998
                </a>

                <a
                  href="mailto:elighenergy1@gmail.com"
                  className="flex items-center gap-3 text-sm font-semibold text-green-800 hover:text-green-600"
                >
                  <FiMail />
                  elighenergy1@gmail.com
                </a>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Shevake+Complex+B.Ed.+College+Road+Sangamner"
                target="_blank"
                rel="noreferrer"
                className="group mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-[#05291f] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-green-800"
              >
                Get Directions
                <FiArrowUpRight className="text-lg transition group-hover:rotate-45" />
              </a>
            </div>

            <div className="min-h-[350px] lg:min-h-[500px]">
              <iframe
                title="Elight Energy Sangamner Office Map"
                src="https://maps.google.com/maps?q=Shevake%20Complex%20B.Ed.%20College%20Road%20Sangamner&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="h-full min-h-[350px] w-full border-0 lg:min-h-[500px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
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
                Start Your Solar Journey
              </span>

              <h2 className="mt-6 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-6xl">
                Your Future Is Bright.
                <span className="block text-lime-300">Make It Solar.</span>
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
                Get in touch today and take the first step toward a cleaner,
                smarter energy future.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href="https://wa.me/919822869998?text=Hello%20Elight%20Energy%2C%20I%20want%20a%20free%20solar%20quote."
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-center gap-3 rounded-full bg-lime-400 px-7 py-4 text-sm font-bold text-[#05291f] transition hover:bg-lime-300"
              >
                Get Free Solar Quote
                <FiArrowUpRight className="text-lg transition group-hover:rotate-45" />
              </a>

              <Link
                to="/solutions"
                className="flex items-center justify-center gap-3 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold transition hover:bg-white/5"
              >
                Explore Solar Solutions
                <FiArrowRight />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
