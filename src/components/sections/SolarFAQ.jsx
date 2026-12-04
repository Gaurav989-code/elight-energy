import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowUpRight,
  FiChevronDown,
  FiMessageCircle,
  FiSun,
} from "react-icons/fi";

const faqs = [
  {
    question: "How much does a solar panel system cost in Sangamner?",
    answer:
      "A residential solar system typically costs between ₹75,000 to ₹5,20,000 depending on capacity (1kW–10kW). Government subsidies under PM Surya Ghar Yojana can significantly reduce the eligible system cost. The final price depends on system size, equipment, installation, and subsidy eligibility.",
  },
  {
    question: "What is the payback period for solar panels?",
    answer:
      "Most residential solar systems can have an estimated payback period of around 4–6 years, depending on installation cost, electricity consumption, tariff, and actual solar generation. After the payback period, you can continue benefiting from reduced electricity bills throughout the system's operating life.",
  },
  {
    question:
      "Which solar panel brand is best – Waaree, Adani, Tata or Vikram?",
    answer:
      "We work with leading Indian brands like Waaree, Adani, Tata, Sudarshan Saur and Vikram Solar. Waaree is known for high efficiency, Adani for reliability and scale, Tata for premium build quality, and Vikram for value. Our experts help you choose based on your budget and requirements.",
  },
  {
    question: "Is my rooftop suitable for solar installation?",
    answer:
      "Most rooftops can be suitable for solar installation. We assess available roof space, sunlight exposure, shadow-free areas, roof structure, and your electricity consumption. Elight Energy offers a free site survey to evaluate your rooftop and recommend a suitable system.",
  },
  {
    question: "What government subsidies are available for solar in Sangamner?",
    answer:
      "Under the PM Surya Ghar Muft Bijli Yojana, eligible residential households can receive central financial assistance of up to ₹78,000 for qualifying rooftop solar systems. Subsidy depends on eligibility, approved system capacity, and scheme rules. MSEDCL net metering may also allow eligible consumers to export surplus electricity to the grid.",
  },
  {
    question: "How long does solar panel installation take?",
    answer:
      "A typical residential installation may take around 1–3 days once the site is ready. The overall process, including site survey, system design, approvals, installation, and grid connection, can take approximately 2–4 weeks depending on documentation and utility timelines.",
  },
  {
    question: "Do solar panels work during monsoon or cloudy days?",
    answer:
      "Yes! Solar panels generate electricity even on cloudy days, although output is generally lower than in direct sunlight. The actual generation depends on cloud cover, weather, panel orientation, and system design. A properly designed system can generate useful power throughout the year.",
  },
  {
    question: "What maintenance do solar panels require?",
    answer:
      "Solar panels require relatively little maintenance. Periodic cleaning is important to remove dust, dirt, and bird droppings. Cleaning frequency depends on local conditions. We also offer Annual Maintenance Contracts (AMC) for ongoing system inspection, maintenance, and support.",
  },
];

const whatsappLink =
  "https://wa.me/919822869998?text=Hello%20Elight%20Energy%2C%20I%20have%20a%20question%20about%20solar%20installation.";

export default function SolarFAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative overflow-hidden bg-[#f6f9f2] py-24 sm:py-28">
      {/* Background Decor */}
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-lime-200/40 blur-[120px]" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-emerald-100/60 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:sticky lg:top-32 lg:self-start"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-200 bg-lime-100/70 px-4 py-2 text-sm font-semibold text-green-900">
              <FiSun className="text-lime-700" />
              Solar Knowledge Center
            </div>

            <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-green-950 sm:text-5xl lg:text-6xl">
              Got Questions?
              <span className="mt-2 block text-lime-600">
                We've Got Answers.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-8 text-gray-600 sm:text-lg">
              Everything you need to know about rooftop solar, installation,
              subsidies, savings, and maintenance in Sangamner.
            </p>

            {/* Help Card */}
            <div className="mt-10 overflow-hidden rounded-[2rem] bg-[#082d20] p-7 sm:p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-400 text-green-950">
                <FiMessageCircle size={26} />
              </div>

              <h3 className="font-heading text-2xl font-bold text-white">
                Still have questions?
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/60">
                Talk to our solar experts and get guidance for your home or
                business.
              </p>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-7 inline-flex items-center gap-3 rounded-full bg-lime-400 px-6 py-4 font-bold text-green-950 transition hover:bg-white"
              >
                Ask on WhatsApp
                <FiArrowUpRight className="transition-transform group-hover:rotate-45" />
              </a>
            </div>
          </motion.div>

          {/* FAQ Accordion */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            {faqs.map((faq, index) => {
              const isActive = activeIndex === index;

              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isActive
                      ? "border-lime-300 bg-white shadow-[0_15px_45px_rgba(8,45,32,0.07)]"
                      : "border-gray-200/80 bg-white/70 hover:border-lime-300"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(isActive ? -1 : index)}
                    aria-expanded={isActive}
                    className="flex w-full items-center justify-between gap-5 p-6 text-left sm:p-7"
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors ${
                          isActive
                            ? "bg-lime-400 text-green-950"
                            : "bg-green-50 text-green-900"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <h3
                        className={`pt-1 font-heading text-base font-bold leading-7 sm:text-lg ${
                          isActive ? "text-green-950" : "text-gray-800"
                        }`}
                      >
                        {faq.question}
                      </h3>
                    </div>

                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isActive
                          ? "rotate-180 bg-lime-400 text-green-950"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      <FiChevronDown size={20} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.3,
                          ease: "easeInOut",
                        }}
                      >
                        <div className="px-6 pb-7 pl-[4.5rem] sm:px-7 sm:pb-8 sm:pl-[5.5rem]">
                          <div className="h-px w-full bg-gray-100" />

                          <p className="pt-5 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
