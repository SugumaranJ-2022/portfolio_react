// ============================================================
//  App.jsx — Root component with page-load animation + layout
// ============================================================
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback, useRef } from "react";

import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import Toast from "./components/Toast";
import Lightbox from "./components/Lightbox";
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
    const t = setTimeout(onDone, 2000);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050810]"
    >
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-xs uppercase tracking-[0.3em] text-slate-400 font-bold mb-2"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        Welcome To My Portfolio
      </motion.p>
      
      <motion.h1
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-4xl lg:text-5xl font-black mb-6 tracking-wide bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        SUGUMARAN J
      </motion.h1>

      <div className="w-48 h-1 bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
          className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
        />
      </div>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");
  const [toast, setToast] = useState(null);
  const [lightboxItem, setLightboxItem] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Scroll to hash section after splash loader finishes (direct link like /#projects)
  useEffect(() => {
    if (loading) return;
    const hash = window.location.hash;
    if (!hash) return;
    const timer = setTimeout(() => {
      const target = document.querySelector(hash);
      if (target) {
        const y =
          hash === "#home"
            ? 0
            : Math.max(0, target.getBoundingClientRect().top + window.pageYOffset - 90);
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 120);
    return () => clearTimeout(timer);
  }, [loading]);

  const showToast = useCallback((message, type = "info") => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message, type, id: Date.now() });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3500);
  }, []);

  const toggleTheme = () => setTheme((current) => (current === "dark" ? "light" : "dark"));

  return (
    <div className="relative min-h-screen overflow-x-clip" style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}>
      {/* Floating global background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
        <div className="absolute top-1/4 left-1/4 w-[320px] h-[320px] sm:w-[600px] sm:h-[600px] rounded-full opacity-[0.04]"
          style={{ background: "#8b5cf6", filter: "blur(120px)" }} />
        <div className="absolute bottom-1/4 right-1/4 w-[280px] h-[280px] sm:w-[500px] sm:h-[500px] rounded-full opacity-[0.04]"
          style={{ background: "#00d4ff", filter: "blur(100px)" }} />
      </div>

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
          <ScrollProgress />
          <Navbar theme={theme} toggleTheme={toggleTheme} />
          <main>
            <Hero theme={theme} />
            <About />
            <Skills />
            <Projects />
            <Experience onPreviewImage={setLightboxItem} />
            <Education onPreviewImage={setLightboxItem} />
            <Certifications onPreviewImage={setLightboxItem} />
            <Achievements onPreviewImage={setLightboxItem} />
            <Contact onNotify={showToast} />
          </main>
          <Footer onNotify={showToast} />
          <Toast toast={toast} onClose={() => setToast(null)} />
          <Lightbox
            item={lightboxItem}
            onClose={() => setLightboxItem(null)}
          />
        </motion.div>
      )}
    </div>
  );
}
