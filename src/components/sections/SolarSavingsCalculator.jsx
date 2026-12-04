import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiHome,
  FiUsers,
  FiSun,
  FiZap,
  FiTrendingDown,
  FiClock,
  FiArrowUpRight,
  FiInfo,
} from "react-icons/fi";
import { FaBuilding } from "react-icons/fa";
import { FaIndianRupeeSign } from "react-icons/fa6";



const propertyTypes = [
  { id: "residential", label: "Residential", icon: FiHome },
  { id: "commercial", label: "Commercial", icon: FaBuilding },
  { id: "society", label: "Society", icon: FiUsers },
];

const formatCurrency = (value) =>
  `₹${Math.round(Math.max(0, value)).toLocaleString("en-IN")}`;

export default function SolarSavingsCalculator() {
  const [propertyType, setPropertyType] = useState("residential");
  const [monthlyBill, setMonthlyBill] = useState(3000);

  const estimate = useMemo(() => {
    const monthlyUnits = monthlyBill / 9;
    const systemSize = Math.max(1, Math.ceil(monthlyUnits / 90));

    const monthlyGeneration = systemSize * 90;
    const estimatedSavings = Math.min(monthlyBill, monthlyGeneration * 9);

    const installationCost = systemSize * 65000;

    let subsidy = 0;

    if (propertyType === "residential") {
      subsidy =
        Math.min(systemSize, 2) * 30000 +
        Math.min(Math.max(systemSize - 2, 0), 1) * 18000;

      subsidy = Math.min(subsidy, 78000);
    }

    const netCost = Math.max(0, installationCost - subsidy);

    const annualSavings = estimatedSavings * 12;

    const paybackPeriod = annualSavings > 0 ? netCost / annualSavings : 0;

    const lifetimeSavings = estimatedSavings * 12 * 25 - netCost;

    return {
      systemSize,
      subsidy,
      installationCost,
      netCost,
      estimatedSavings,
      paybackPeriod,
      lifetimeSavings,
    };
  }, [monthlyBill, propertyType]);

  const results = [
    {
      label: "Recommended System",
      value: `${estimate.systemSize} kW`,
      icon: FiSun,
      description: "Estimated rooftop solar capacity",
      color: "bg-[#e5f5d1]",
      iconColor: "text-[#347343]",
    },
    {
      label: "Govt. Subsidy",
      value: formatCurrency(estimate.subsidy),
      icon: FaIndianRupeeSign,
      description: "Potential subsidy for eligible homes",
      color: "bg-[#e3f1ff]",
      iconColor: "text-[#2871a5]",
    },
    {
      label: "Net Cost After Subsidy",
      value: formatCurrency(estimate.netCost),
      icon: FiZap,
      description: "Estimated system cost after subsidy",
      color: "bg-[#fff0d7]",
      iconColor: "text-[#a56a18]",
    },
    {
      label: "Monthly Savings",
      value: formatCurrency(estimate.estimatedSavings),
      icon: FiTrendingDown,
      description: "Estimated monthly bill savings",
      color: "bg-[#dff5e7]",
      iconColor: "text-[#347343]",
    },
    {
      label: "Payback Period",
      value: `${estimate.paybackPeriod.toFixed(1)} years`,
      icon: FiClock,
      description: "Estimated investment recovery time",
      color: "bg-[#e8e4ff]",
      iconColor: "text-[#6855b4]",
    },
    {
      label: "25-Year Savings",
      value: formatCurrency(estimate.lifetimeSavings),
      icon: FaIndianRupeeSign,
      description: "Estimated savings minus system cost",
      color: "bg-[#ffe5e5]",
      iconColor: "text-[#b44b4b]",
    },
  ];

  return (
    <section
      id="solar-calculator"
      className="relative overflow-hidden bg-[#f4f8ef] px-5 py-20 sm:px-8 lg:px-16 lg:py-28"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#c9f36b]/20 blur-[110px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-[#a5e6bd]/20 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dce9d2] bg-white px-4 py-2 text-sm font-semibold text-[#347343]">
            <FiSun className="text-[#85b932]" />
            Smart Solar Investment
          </div>

          <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-[#143c28] sm:text-5xl lg:text-6xl">
            Solar Savings
            <br />
            <span className="text-[#78a92c]">Calculator</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-[#68776a] sm:text-lg">
            See how much you could save with rooftop solar and PM Surya Ghar
            subsidy assistance.
          </p>
        </motion.div>

        {/* Calculator */}
        <div className="grid overflow-hidden rounded-[32px] bg-white shadow-[0_25px_80px_rgba(25,65,35,0.08)] lg:grid-cols-[0.85fr_1.15fr]">
          {/* Input Panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#103b27] p-7 sm:p-10 lg:p-12"
          >
            <div className="mb-8">
              <p className="text-sm font-semibold text-[#c9f36b]">
                Your Solar Estimate
              </p>

              <h3 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
                Tell us about your property
              </h3>

              <p className="mt-3 text-sm leading-6 text-white/55">
                Adjust the details below to see your estimated solar savings.
              </p>
            </div>

            {/* Property Type */}
            <label className="mb-4 block text-sm font-semibold text-white">
              Property Type *
            </label>

            <div className="mb-10 grid grid-cols-3 gap-2">
              {propertyTypes.map((property) => {
                const Icon = property.icon;
                const active = propertyType === property.id;

                return (
                  <button
                    key={property.id}
                    type="button"
                    onClick={() => setPropertyType(property.id)}
                    className={`flex flex-col items-center gap-3 rounded-2xl border px-2 py-4 text-center transition-all duration-300 ${
                      active
                        ? "border-[#c9f36b] bg-[#c9f36b] text-[#174b2e]"
                        : "border-white/10 bg-white/5 text-white/65 hover:border-white/30 hover:bg-white/10"
                    }`}
                  >
                    <Icon className="text-xl" />
                    <span className="text-xs font-semibold sm:text-sm">
                      {property.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Electricity Bill */}
            <div className="mb-5 flex items-center justify-between gap-3">
              <label className="text-sm font-semibold text-white">
                Average Monthly Electricity Bill
              </label>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm text-white/55">Monthly bill</span>

                <span className="font-heading text-3xl font-bold text-[#c9f36b]">
                  {formatCurrency(monthlyBill)}
                </span>
              </div>

              <input
                type="range"
                min="500"
                max="20000"
                step="500"
                value={monthlyBill}
                onChange={(event) => setMonthlyBill(Number(event.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-[#c9f36b]"
                aria-label="Average monthly electricity bill"
              />

              <div className="mt-4 flex justify-between text-xs text-white/40">
                <span>₹500</span>
                <span>₹20,000</span>
              </div>
            </div>

            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
              <FiInfo className="mt-1 shrink-0 text-lg text-[#c9f36b]" />

              <p className="text-xs leading-6 text-white/55">
                This calculator provides an indicative estimate. Final system
                size and pricing depend on electricity usage and site survey.
              </p>
            </div>

            <Link
              to="/contact"
              className="group mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-[#c9f36b] px-6 py-4 font-bold text-[#174b2e] transition-all duration-300 hover:bg-white"
            >
              Get Free Site Survey
              <FiArrowUpRight className="transition-transform duration-300 group-hover:rotate-45" />
            </Link>
          </motion.div>

          {/* Results Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-7 sm:p-10 lg:p-12"
          >
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#78a92c]">
                  Your Estimated Results
                </p>

                <h3 className="mt-2 font-heading text-2xl font-bold text-[#173e29] sm:text-3xl">
                  Your Solar Savings
                </h3>
              </div>

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#edf6e5] text-2xl text-[#347343]">
                <FiZap />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {results.map((result, index) => {
                const Icon = result.icon;

                return (
                  <motion.div
                    key={result.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.07 }}
                    className="rounded-2xl border border-[#e7eee1] bg-[#fbfcf9] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#c9f36b] hover:shadow-lg"
                  >
                    <div
                      className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${result.color} ${result.iconColor} text-xl`}
                    >
                      <Icon />
                    </div>

                    <p className="text-xs font-semibold text-[#718071] sm:text-sm">
                      {result.label}
                    </p>

                    <h4 className="mt-2 font-heading text-2xl font-bold text-[#173e29] sm:text-3xl">
                      {result.value}
                    </h4>

                    <p className="mt-2 text-xs leading-5 text-[#89958a]">
                      {result.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Estimated Savings Banner */}
            <div className="mt-6 rounded-2xl bg-[#edf6e5] p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#c9f36b] text-xl text-[#174b2e]">
                  <FiTrendingDown />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#347343]">
                    Estimated Yearly Savings
                  </p>

                  <h4 className="font-heading text-2xl font-bold text-[#173e29]">
                    {formatCurrency(estimate.estimatedSavings * 12)}
                  </h4>
                </div>
              </div>
            </div>

            <p className="mt-6 text-xs leading-6 text-[#89958a]">
              * Indicative estimate based on ₹9/unit tariff and 90
              units/kW/month generation in Pune. Final price depends on brand,
              rooftop and site survey.
            </p>

            <p className="mt-3 text-xs leading-6 text-[#89958a]">
              ⚠️ Prices shown are tentative and may increase or decrease after
              our free site visit, depending on roof type, structure height,
              cable length and brand selected.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
