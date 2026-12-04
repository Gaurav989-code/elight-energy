import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { motion } from "framer-motion";

import MainLayout from "./components/layout/MainLayout";

// Lazy-loaded pages
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Solutions = lazy(() => import("./pages/Solutions"));
const Subsidy = lazy(() => import("./pages/Subsidy"));
const Projects = lazy(() => import("./pages/Projects"));
const Contact = lazy(() => import("./pages/Contact"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));

// Elight Energy Page Loader
function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center overflow-hidden bg-[#05291f]">
      <div className="relative flex flex-col items-center gap-6">
        {/* Animated Glow */}
        <div className="absolute -top-10 h-28 w-28 rounded-full bg-lime-400/20 blur-3xl" />

        {/* Spinner */}
        <div className="relative flex h-16 w-16 items-center justify-center">
          <div className="absolute inset-0 animate-spin rounded-full border-[3px] border-white/10 border-t-lime-400" />

          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-lime-400/10 text-lime-400"
          >
            <span className="text-xl font-black">E</span>
          </motion.div>
        </div>

        {/* Brand */}
        <div className="text-center">
          <p className="font-heading text-xl font-black tracking-tight text-white">
            Elight <span className="text-lime-400">Energy</span>
          </p>

          <p className="mt-2 font-body text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200/60">
            Loading your experience
          </p>
        </div>

        {/* Loading Dots */}
        <div className="flex items-center gap-2">
          {[0, 1, 2].map((dot) => (
            <motion.div
              key={dot}
              animate={{
                y: [0, -5, 0],
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: dot * 0.15,
              }}
              className="h-1.5 w-1.5 rounded-full bg-lime-400"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/pm-surya-ghar" element={<Subsidy />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
