import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo, projects, techStack } from "../data/portfolioData";

function ParticleCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.4,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.1,
    }));

    let raf;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,212,255,${p.alpha})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      });

      raf = requestAnimationFrame(draw);
    };

    draw();

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="absolute inset-0 pointer-events-none opacity-40"
      style={{ zIndex: 1 }}
    />
  );
}

function useTyping(phrases, speed = 60, pause = 1800, erase = 40) {
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    if (!phrases?.length) return;

    let timeout;
    const current = phrases[idx];

    if (typing) {
      if (text.length < current.length) {
        timeout = setTimeout(
          () => setText(current.slice(0, text.length + 1)),
          speed
        );
      } else {
        timeout = setTimeout(() => setTyping(false), pause);
      }
    } else {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(text.slice(0, -1)), erase);
      } else {
        setTyping(true);
        setIdx((i) => (i + 1) % phrases.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [text, typing, idx, phrases, speed, pause, erase]);

  return text;
}

const socials = [
  {
    label: "Phone",
    href: "tel:+919361745535",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: personalInfo.github,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="var(--text-primary)" className="w-5 h-5">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: personalInfo.linkedin,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0077B5" className="w-5 h-5">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: personalInfo.whatsapp,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#25D366" className="w-5 h-5">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 2.698 1.483 4.582 1.485 5.535 0 10.03-4.494 10.033-10.029.002-2.68-1.038-5.198-2.93-7.093-1.892-1.893-4.393-2.933-7.078-2.934-5.544 0-10.04 4.494-10.042 10.029-.001 1.845.48 3.649 1.392 5.234l-.992 3.626 3.737-.98 1.3.79zm11.304-7.537c-.322-.162-1.905-.94-2.2-.1.047-.075-.403-.668-.696-.992-.206-.23-.413-.26-.735-.098-.322.161-.69.345-.98.675-.242.277-.484.55-.726.825-.668-.316-1.5-.724-2.148-1.373-.776-.777-1.127-1.427-1.396-1.872.247-.424.526-.884.776-1.282.13-.207.195-.414.098-.62-.097-.208-.415-1.002-.57-1.373-.15-.367-.315-.316-.435-.316h-.372c-.13 0-.34.048-.517.242-.18.194-.69.674-.69 1.644 0 .97.706 1.908.803 2.038.098.13 1.392 2.124 3.373 2.977.472.203.84.324 1.127.417.475.15.907.13 1.25.08.381-.057 1.173-.48 1.338-.942.162-.464.162-.862.113-.942-.049-.082-.18-.13-.502-.292z" />
      </svg>
    ),
  },
];

function AnimatedStat({ target, suffix = "", fallback }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (typeof target !== "number") return;
    let raf;
    const duration = 1200;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  if (typeof target !== "number") return fallback;
  return `${value}${suffix}`;
}

export default function Hero({ theme }) {
  const typedText = useTyping(
    personalInfo.taglines || ["Building Modern Web Apps"]
  );

  const sectionBg = theme === "dark" ? "#050810" : "#f7fbff";

  const totalSkills = techStack.reduce((sum, group) => sum + group.skills.length, 0);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center overflow-hidden transition-all duration-700 pt-24 pb-10 sm:pt-28 lg:pt-24 lg:pb-12"
      style={{ backgroundColor: sectionBg }}
    >
      {/* Background Gradient Mesh */}
      <div
        className="absolute inset-0 transition-all duration-700 z-0"
        style={{
          background: theme === 'dark'
            ? 'radial-gradient(circle at 75% 30%, rgba(0,212,255,0.15) 0%, transparent 60%), radial-gradient(circle at 25% 75%, rgba(139,92,246,0.12) 0%, transparent 60%)'
            : 'radial-gradient(circle at 75% 30%, rgba(37,99,235,0.08) 0%, transparent 60%), radial-gradient(circle at 25% 75%, rgba(124,58,237,0.06) 0%, transparent 60%)'
        }}
      />

      {/* Particle Canvas */}
      <div className="absolute inset-0" style={{ zIndex: 1 }}>
        <ParticleCanvas />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="relative w-full overflow-hidden bg-transparent p-2 sm:p-6 lg:p-10">
          {/* Home Page Grid */}
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8 sm:gap-10 lg:gap-12 items-center">

            {/* LEFT Column */}
            <div className="flex flex-col justify-center items-center text-center lg:items-start lg:text-left z-10 max-w-2xl mx-auto lg:mx-0 order-2 lg:order-1">
              <div className="availability-pill mb-4">
                <span className="availability-dot" aria-hidden="true" />
                <span>Available for Opportunities</span>
              </div>

              <span className={`text-sm sm:text-base lg:text-lg font-semibold tracking-wider mb-2 ${theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'}`}>
                Hello, I'm
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black mb-3 tracking-tight leading-tight">
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                  {personalInfo.name}
                </span>
              </h1>

              <h2 className={`text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 tracking-wide ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
                {personalInfo.role}
              </h2>

              <div className={`text-base sm:text-lg lg:text-xl font-medium mb-4 sm:mb-6 h-8 flex items-center justify-center lg:justify-start ${theme === 'dark' ? 'text-cyan-300' : 'text-blue-700'}`}>
                <span>{typedText}</span>
                <span className="w-[2px] h-[1.1em] bg-current ml-1 animate-pulse" />
              </div>

              <p className={`text-sm sm:text-base mb-6 sm:mb-8 leading-relaxed ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
                {personalInfo.summary}
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 mb-6 w-full sm:w-auto">
                <a
                  href="#projects"
                  className="px-5 sm:px-6 py-2.5 rounded-full text-sm font-bold text-white shadow-lg bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 transform hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className={`px-5 sm:px-6 py-2.5 rounded-full text-sm font-bold border-2 transform hover:-translate-y-0.5 transition-all duration-200 backdrop-blur-md whitespace-nowrap ${theme === 'dark'
                    ? 'border-white/20 text-white bg-white/5 hover:bg-white/10 hover:border-white/40'
                    : 'border-blue-600/30 text-blue-600 bg-blue-600/5 hover:bg-blue-600/10 hover:border-blue-600/60'
                    }`}
                >
                  Contact Me
                </a>
              </div>

              {/* Socials */}
              <div className="flex justify-center lg:justify-start gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-200 ${theme === 'dark'
                      ? 'bg-slate-900/40 border-slate-700/50 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50'
                      : 'bg-white/60 border-slate-200 text-slate-700 hover:text-blue-600 hover:border-blue-600/50 shadow-sm'
                      }`}
                  >
                    <span className="text-lg">{s.icon}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* RIGHT Column (Profile Photo) */}
            <div className="flex justify-center items-center z-10 w-full order-1 lg:order-2 mb-2 lg:mb-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative flex justify-center items-center"
              >
                {/* Glow behind the photo */}
                <div className={`absolute -inset-4 sm:-inset-6 rounded-full blur-3xl opacity-30 animate-pulse transition-colors duration-700 ${theme === 'dark' ? 'bg-gradient-to-r from-cyan-400 to-purple-600' : 'bg-gradient-to-r from-blue-400 to-indigo-600'
                  }`} />

                {/* Pulsing ring decoration */}
                <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-600 opacity-20 blur-sm animate-pulse" />

                {/* Profile Image Wrapper */}
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className={`relative w-[200px] h-[200px] sm:w-[260px] sm:h-[260px] md:w-[290px] md:h-[290px] lg:w-[320px] lg:h-[320px] xl:w-[360px] xl:h-[360px] rounded-full overflow-hidden border-4 shadow-2xl transition-all duration-700 ${theme === 'dark'
                    ? 'border-slate-800/80 shadow-cyan-500/20'
                    : 'border-white shadow-blue-500/15'
                    }`}
                >
                  <img
                    src={personalInfo.photo}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                  />
                </motion.div>
              </motion.div>
            </div>

          </div>

          {/* Full-width Stats Section */}
          <div className="mt-8 pt-6 border-t border-slate-500/10 dark:border-slate-400/10 w-full z-10 relative">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
              {[
                { icon: "🚀", target: projects.length, suffix: "+", label: "Projects Completed" },
                { icon: "</>", target: totalSkills, suffix: "+", label: "Skills & Tools" },
                { icon: "👥", target: 100, suffix: "%", label: "Commitment" },
                { icon: "🎯", fallback: "24/7", label: "Learning" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-start md:justify-center gap-3 sm:gap-4 min-w-0">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-base sm:text-xl bg-blue-600/10 text-blue-600 dark:bg-cyan-500/10 dark:text-cyan-400 shrink-0 shadow-sm">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-lg sm:text-xl md:text-2xl font-black leading-none dark:text-white text-slate-900">
                      <AnimatedStat target={item.target} suffix={item.suffix} fallback={item.fallback} />
                    </h4>
                    <p className="text-[11px] sm:text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1.5 font-medium leading-tight">{item.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}