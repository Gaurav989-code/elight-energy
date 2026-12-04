import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiUser,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowUpRight,
  FiSun,
  FiShield,
  FiZap,
  FiArrowLeft,
  FiMail,
} from "react-icons/fi";
import { Link } from "react-router-dom";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Login backend is coming soon. Authentication is not connected yet.");
  };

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

          {/* Brand */}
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

          {/* Hero Text */}
          <h1 className="max-w-xl text-5xl font-black leading-tight text-[#073d2c] xl:text-6xl">
            Powering Your
            <span className="block text-emerald-600">Solar Journey.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
            Access your Elight Energy account to manage your solar enquiries,
            installation updates, services and more.
          </p>

          {/* Benefits */}
          <div className="mt-10 space-y-5">
            {[
              {
                icon: FiShield,
                title: "Secure Account Access",
                text: "Your account information stays protected.",
              },
              {
                icon: FiZap,
                title: "Solar Project Updates",
                text: "Stay connected with your solar journey.",
              },
              {
                icon: FiSun,
                title: "Clean Energy Support",
                text: "Get assistance from the Elight Energy team.",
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

        {/* Login Card */}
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

          {/* Card */}
          <div className="rounded-[2rem] border border-green-100 bg-white p-7 shadow-2xl shadow-emerald-950/10 sm:p-10">
            {/* Heading */}
            <div className="mb-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-100 text-emerald-800">
                <FiUser size={26} />
              </div>

              <h2 className="text-3xl font-black tracking-tight text-[#073d2c]">
                Welcome Back
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Sign in to access your Elight Energy account.
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email / Mobile */}
              <div>
                <label
                  htmlFor="loginId"
                  className="mb-2 block text-sm font-bold text-gray-700"
                >
                  Email or Mobile Number
                </label>

                <div className="relative">
                  <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    id="loginId"
                    type="text"
                    required
                    autoComplete="username"
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    placeholder="Enter email or mobile number"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-100"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-bold text-gray-700"
                >
                  Password
                </label>

                <div className="relative">
                  <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-12 text-sm outline-none transition focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-100"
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
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 accent-emerald-700"
                  />
                  Remember me
                </label>

                <span className="cursor-not-allowed text-xs font-medium text-gray-400">
                  Forgot password?
                </span>
              </div>

              {/* Submit */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#073d2c] py-4 text-sm font-bold text-white shadow-lg shadow-emerald-950/15 transition hover:bg-[#0d5b40]"
              >
                Sign In
                <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </motion.button>
            </form>

            {/* Register Link */}
            <div className="mt-7 text-center text-sm text-gray-500">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-bold text-emerald-700 transition hover:text-lime-600"
              >
                Create Account
              </Link>
            </div>

            {/* Backend Notice */}
            <div className="mt-7 rounded-xl border border-lime-200 bg-lime-50 px-4 py-3 text-center">
              <p className="text-xs font-semibold text-emerald-800">
                Account access will be available soon.
              </p>

              <p className="mt-1 text-[11px] text-gray-500">
                Login services are currently under development.
              </p>
            </div>

            {/* Security */}
            <div className="mt-7 flex items-center justify-center gap-2 text-xs text-gray-400">
              <FiShield className="text-emerald-600" />
              Secure Account Portal
            </div>
          </div>

          {/* Footer */}
          <p className="mt-6 text-center text-xs text-gray-400">
            © {new Date().getFullYear()} Elight Energy. All rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
