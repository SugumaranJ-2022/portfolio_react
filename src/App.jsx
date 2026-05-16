// ============================================================
//  App.jsx — Root component with page-load animation + layout
// ============================================================
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { About } from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import { Education } from "./components/Education";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

// ── Loader splash ────────────────────────────────────────
function Loader({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1800);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{ background: "#050810" }}
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
        style={{ background: "linear-gradient(135deg, #00d4ff, #8b5cf6)" }}
      >
        <span className="text-white font-black text-2xl" style={{ fontFamily: "Times New Roman, serif" }}>SJ</span>
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="gradient-text text-lg font-bold"
        style={{ fontFamily: "Times New Roman, serif" }}
      >
        Sugumaran J
      </motion.p>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 160 }}
        transition={{ delay: 0.6, duration: 1 }}
        className="h-0.5 mt-4 rounded-full"
        style={{ background: "linear-gradient(90deg, #00d4ff, #8b5cf6)" }}
      />
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((current) => (current === "dark" ? "light" : "dark"));

  return (
    <div className="relative min-h-screen" style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}>
      {/* Floating global background orbs */}
      <div className="fixed top-1/4 left-1/4 w-[600px] h-[600px] rounded-full pointer-events-none opacity-[0.04]"
        style={{ background: "#8b5cf6", filter: "blur(120px)", zIndex: 0 }} />
      <div className="fixed bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full pointer-events-none opacity-[0.04]"
        style={{ background: "#00d4ff", filter: "blur(100px)", zIndex: 0 }} />

      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" onDone={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative z-10"
        >
          <Navbar theme={theme} toggleTheme={toggleTheme} />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <Certifications />
            <Achievements />
            <Contact />
          </main>
          <Footer />
        </motion.div>
      )}
    </div>
  );
}
