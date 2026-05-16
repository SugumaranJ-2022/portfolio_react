import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { conferences } from "../data/portfolioData";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
};

const achievementHighlights = [
  {
    icon: "🚀",
    title: "8+ Full Stack Applications Deployed",
    desc: "Built and shipped production-grade apps across e-commerce, AI platforms, portals, and management systems.",
  },
  {
    icon: "🤖",
    title: "AI Platform Development",
    desc: "Developed AI-powered platforms using OpenAI APIs and Claude, integrating multi-model routing to automate tasks by ~50%.",
  },
  {
    icon: "⚡",
    title: "Performance Optimization Expert",
    desc: "Consistently improved application performance and reduced load times across all internship and personal projects.",
  },
];

export default function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="achievements" className="section-pad" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-14"
        >
          <h2 className="section-title gradient-text">
            Conferences & Achievements
          </h2>
          <div className="divider" />
          <p className="section-sub mt-4">
            Academic events, certificates, research and learning milestones
          </p>
        </motion.div>

        {/* OLD CONFERENCE SECTION */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {conferences.map((item, i) => (
            <motion.article
              key={item.title}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="glass overflow-hidden rounded-2xl"
              whileHover={{
                y: -6,
                boxShadow: "0 24px 70px rgba(0,0,0,0.18)",
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-52 object-cover"
              />

              <div className="p-6">
                <span className="badge mb-4">{item.date}</span>

                <h3
                  className="text-xl font-black mb-4"
                  style={{ color: "var(--text-primary)" }}
                >
                  {item.title}
                </h3>

                <span className="badge mb-4">{item.organization}</span>

                <ul
                  className="space-y-3 mt-2 mb-6 list-disc pl-5"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {item.points.map((point) => (
                    <li key={point} className="leading-relaxed">
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3">
                  {item.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost py-2 px-4 text-sm"
                    >
                      🖼️ {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* NEW ACHIEVEMENT HIGHLIGHT CARDS */}
        <div className="achievement-highlight-grid">
          {achievementHighlights.map((item, i) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              custom={i + 3}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="achievement-highlight-card"
            >
              <div className="achievement-highlight-icon">{item.icon}</div>

              <div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}