// ============================================================
//  About.jsx — Professional summary with cards, stats, buttons
// ============================================================
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { personalInfo } from "../data/portfolioData";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
};

const highlights = [
  {
    icon: "🌐",
    title: "Web Development",
    desc: "Crafting modern, responsive web apps with clean, semantic UI.",
  },
  {
    icon: "⚙️",
    title: "Full Stack Skills",
    desc: "React.js on the front, Flask/PHP on the back, MySQL & MongoDB for data.",
  },
  {
    icon: "🤖",
    title: "AI Integration",
    desc: "Building AI-powered platforms using OpenAI API and Gemini AI.",
  },
  {
    icon: "📈",
    title: "Continuous Growth",
    desc: "Always learning — from internships, certs, and real project challenges.",
  },
];


export function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="about-section" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <h2 className="section-title gradient-text">About Me</h2>
          <div className="divider" />
          <p className="section-sub mt-4">Who I am and what drives me</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <div className="about-main-card">
              <h3>
                Full Stack Developer &{" "}
                <span className="gradient-text">Creative Tech Enthusiast</span>
              </h3>

              <p>
                Hello! I'm{" "}
                <strong style={{ color: "var(--text-primary)" }}>
                  Sugumaran J
                </strong>
                , a passionate Junior Full Stack Developer based in Chennai. I
                specialize in building modern, responsive, and user-friendly web
                applications that solve real problems through clean design and
                efficient code.
              </p>

              <p>
                I've shipped 10+ projects — from AI-powered chat platforms to
                e-commerce systems and code analysis tools — across three
                internships and academic programs. I thrive at the intersection
                of frontend polish and backend robustness.
              </p>

              <div className="about-badges">
                {[
                  "Html5",
                  "CSS3",
                  "JavaScript",
                  "React.js",
                  "Python",
                  "Flask",
                  "MySQL",
                  "MongoDB",
                  "REST APIs",
                ].map((s) => (
                  <span key={s} className="badge">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="about-highlight-grid">
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i + 2}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                className="about-highlight-card"
              >
                <div className="about-highlight-icon">{h.icon}</div>
                <h4>{h.title}</h4>
                <p>{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
        <motion.div
          variants={fadeUp}
          custom={7}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="about-mini-stats"
        >
          {[
            { icon: "🚀", number: "10+", label: "Projects Completed" },
            { icon: "</>", number: "5+", label: "Technologies" },
            { icon: "👥", number: "100%", label: "Commitment" },
            { icon: "🎯", number: "24/7", label: "Learning" },
          ].map((item, i) => (
            <div key={i} className="about-mini-stat">
              <div className="about-mini-icon">{item.icon}</div>
              <div>
                <h3>{item.number}</h3>
                <p>{item.label}</p>
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          custom={8}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="about-action-buttons"
        >
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="about-btn primary"
          >
            <i className="fab fa-linkedin"></i> LinkedIn
          </a>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="about-btn secondary"
          >
            <i className="fab fa-github"></i> GitHub
          </a>

          <a href="#contact" className="about-btn primary">
            ✉️ Hire Me
          </a>
        </motion.div>
      </div>
    </section>
  );
}