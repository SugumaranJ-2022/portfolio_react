import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { personalInfo } from "../data/portfolioData";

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
        ctx.fillStyle = `rgba(0, 212, 255, ${p.alpha})`;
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
    if (!phrases || phrases.length === 0) return;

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
    icon: "📞",
  },

  {
    label: "GitHub",
    href: personalInfo.github || "https://github.com/SugumaranJ-2022",
    icon: (
      <i className="fab fa-github"></i>
    ),
  },

  {
    label: "LinkedIn",
    href: personalInfo.linkedin || "https://www.linkedin.com",
    icon: (
      <i className="fab fa-linkedin"></i>
    ),
  },
  {
    label: "WhatsApp",
    href: personalInfo.whatsapp || "https://wa.me/919361745535",
    icon: (
      <i className="fab fa-whatsapp"></i>
    ),
  },
];
export default function Hero() {
  const typedText = useTyping(personalInfo.taglines || ["Building Modern Web Apps"]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-section"
    >
      <div
        className="floating-orb w-[500px] h-[500px] top-[-100px] right-[-150px]"
        style={{ background: "#8b5cf6" }}
      />

      <div
        className="floating-orb w-[400px] h-[400px] bottom-[-100px] left-[-120px]"
        style={{ background: "#00d4ff", animationDelay: "4s" }}
      />

      <ParticleCanvas />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-0 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="text-left"
          >
            <h1 className="hero-title">
              👋 Hello, I'm{" "}
              <span className="gradient-text">{personalInfo.name}</span>
            </h1>

            <p className="hero-role">{personalInfo.role}</p>

            <div className="hero-typing">
              {typedText}
              <span className="cursor-blink" />
            </div>

            <p className="hero-summary">{personalInfo.summary}</p>

            <div className="flex flex-wrap gap-4 mb-10">
              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary relative z-10"
              >
                Download Resume
              </a>
              <a href="#projects" className="btn-ghost">
                View Work ↓
              </a>

              <a href="#contact" className="btn-ghost">
                Get in Touch →
              </a>

            </div>
            <div className="flex items-center gap-4">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="social-circle"
                >
                  <span className="text-2xl">
                    {s.icon}
                  </span>
                </motion.a>
              ))}
            </div>


          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="hero-photo-frame p-5 rounded-[2rem]">
              <img
                src={personalInfo.photo}
                alt={personalInfo.name}
                className="w-[260px] md:w-[320px] h-[330px] md:h-[400px] object-cover rounded-[1.5rem] bg-white"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}