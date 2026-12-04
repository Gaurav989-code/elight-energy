import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiLock,
  FiEye,
  FiZap,
  FiEyeOff,
  FiArrowUpRight,
  FiSun,
  FiShield,
  FiArrowLeft,
  FiCheckCircle,
} from "react-icons/fi";
import { Link } from "react-router-dom";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    terms: false,
  });

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password.length < 8) {
      alert("Password must be at least 8 characters long.");
      return;
    }

    if (!formData.terms) {
      alert("Please accept the Terms and Conditions.");
      return;
    }

    alert("Registration UI is ready. Backend registration is coming soon.");
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-100";

  const passwordClass =
    "w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-12 text-sm outline-none transition focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-100";

  const labelClass = "mb-2 block text-sm font-bold text-gray-700";

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f5f8f3] px-4 pb-12 pt-28 sm:px-6 lg:pt-36">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-lime-200/30 blur-3xl" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl" />

        <div className="absolute right-[15%] top-[15%] hidden text-lime-500/20 lg:block">
          <FiSun size={120} />
        </div>
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="hidden lg:block"
        >
          <Link
            to="/"
            className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 transition hover:text-lime-600"
          >
            <FiArrowLeft />
            Back to Home
          </Link>

          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#073d2c] text-lime-400 shadow-xl shadow-emerald-900/20">
              <FiSun size={34} />
            </div>

            <div>
              <h2 className="text-3xl font-black tracking-tight text-[#073d2c]">
                Elight Energy
              </h2>
              <p className="text-sm font-medium text-gray-500">
                The Future is Solar Powered
              </p>
            </div>
          </div>

          <h1 className="max-w-xl text-5xl font-black leading-tight text-[#073d2c] xl:text-6xl">
            Join Our
            <span className="block text-emerald-600">Solar Community.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
            Create your Elight Energy account to stay connected with your solar
            installation, enquiries and clean energy services.
          </p>

          <div className="mt-10 space-y-5">
            {[
              {
                icon: FiShield,
                title: "Your Account",
                text: "Manage your details from one place.",
              },
              {
                icon: FiZap,
                title: "Solar Updates",
                text: "Stay informed about your solar project.",
              },
              {
                icon: FiCheckCircle,
                title: "Expert Assistance",
                text: "Get support from our solar team.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.15 }}
                className="flex items-center gap-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
                  <item.icon size={22} />
                </div>

                <div>
                  <h3 className="font-bold text-[#073d2c]">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Registration Card */}
        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="mx-auto w-full max-w-md"
        >
          {/* Mobile Brand */}
          <div className="mb-7 text-center lg:hidden">
            <Link
              to="/"
              className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-800"
            >
              <FiArrowLeft />
              Back to Home
            </Link>

            <div className="flex items-center justify-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#073d2c] text-lime-400">
                <FiSun size={26} />
              </div>

              <div className="text-left">
                <h2 className="text-xl font-black text-[#073d2c]">
                  Elight Energy
                </h2>
                <p className="text-xs text-gray-500">
                  The Future is Solar Powered
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-green-100 bg-white p-7 shadow-2xl shadow-emerald-950/10 sm:p-9">
            {/* Heading */}
            <div className="mb-7">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-100 text-emerald-800">
                <FiUser size={26} />
              </div>

              <h2 className="text-3xl font-black tracking-tight text-[#073d2c]">
                Create Account
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Join Elight Energy and start your solar journey.
              </p>
            </div>

            {/* Register Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label htmlFor="name" className={labelClass}>
                  Full Name
                </label>

                <div className="relative">
                  <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className={labelClass}>
                  Email Address
                </label>

                <div className="relative">
                  <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Mobile */}
              <div>
                <label htmlFor="phone" className={labelClass}>
                  Mobile Number
                </label>

                <div className="relative">
                  <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    pattern="[6-9][0-9]{9}"
                    maxLength={10}
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className={labelClass}>
                  Password
                </label>

                <div className="relative">
                  <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    className={passwordClass}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-emerald-700"
                  >
                    {showPassword ? (
                      <FiEyeOff size={19} />
                    ) : (
                      <FiEye size={19} />
                    )}
                  </button>
                </div>

                <p className="mt-1.5 text-[11px] text-gray-400">
                  Minimum 8 characters
                </p>
              </div>

              {/* Terms */}
              <div className="pt-1">
                <label className="flex cursor-pointer items-start gap-3 text-xs leading-5 text-gray-600">
                  <input
                    type="checkbox"
                    name="terms"
                    required
                    checked={formData.terms}
                    onChange={handleChange}
                    className="mt-1 h-4 w-4 shrink-0 accent-emerald-700"
                  />

                  <span>
                    I agree to the{" "}
                    <Link
                      to="/terms"
                      className="font-bold text-emerald-700 hover:underline"
                    >
                      Terms and Conditions
                    </Link>{" "}
                    and{" "}
                    <Link
                      to="/privacy"
                      className="font-bold text-emerald-700 hover:underline"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
              </div>

              {/* Submit */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#073d2c] py-4 text-sm font-bold text-white shadow-lg shadow-emerald-950/15 transition hover:bg-[#0d5b40]"
              >
                Create Account
                <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </motion.button>
            </form>

            {/* Login Link */}
            <div className="mt-7 text-center text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-emerald-700 transition hover:text-lime-600"
              >
                Sign In
              </Link>
            </div>

            {/* Backend Notice */}
            <div className="mt-6 rounded-xl border border-lime-200 bg-lime-50 px-4 py-3 text-center">
              <p className="text-xs font-semibold text-emerald-800">
                Registration will be available soon.
              </p>
              <p className="mt-1 text-[11px] text-gray-500">
                Account creation is not connected to a backend yet.
              </p>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-400">
              <FiShield className="text-emerald-600" />
              Secure Account Portal
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-gray-400">
            © {new Date().getFullYear()} Elight Energy. All rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
