import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { conferences } from "../data/portfolioData";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.65, ease: [0.16, 1, 0.3, 1] },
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

function AchievementCard({ item, index, inView }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      whileHover={{ y: -8, boxShadow: "0 24px 64px rgba(0,0,0,0.5), 0 0 40px rgba(0,212,255,0.15)" }}
      className="glass rounded-2xl overflow-hidden flex flex-col cursor-pointer group transition-all duration-300"
      style={{ border: "1px solid rgba(255,255,255,0.07)" }}
    >
      {/* Image Container */}
      <div className="relative h-44 overflow-hidden bg-gradient-to-br from-[rgba(0,212,255,0.1)] to-[rgba(139,92,246,0.1)]">
        {!imgError ? (
          <img
            src={item.image}
            alt={item.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-4xl">🏆</span>
          </div>
        )}
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(5,8,16,0.7)] to-transparent" />

        {/* Organization badge */}
        <div className="absolute top-3 left-3 featured-badge truncate max-w-[80%]">
          ⭐ {item.organization}
        </div>

        {/* Date badge */}
        <div
          className="absolute bottom-3 right-3 text-[10px] px-2 py-1 rounded glass font-semibold"
          style={{ color: "var(--text-secondary)" }}
        >
          {item.date}
        </div>
      </div>

      {/* Content Container */}
      <div className="flex flex-col flex-1 p-5">
        <h3
          className="font-bold text-lg mb-4 group-hover:text-[#00d4ff] transition-colors duration-300 leading-snug"
          style={{ fontFamily: "Times New Roman, serif" }}
        >
          {item.title}
        </h3>

        <ul
          className="space-y-2 mb-6 list-disc pl-5 text-sm flex-1 leading-relaxed"
          style={{ color: "var(--text-secondary)", fontFamily: "Times New Roman, serif" }}
        >
          {item.points.map((point) => (
            <li key={point} className="leading-relaxed">
              {point}
            </li>
          ))}
        </ul>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {item.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="certificate-btn"
              style={{ fontSize: "0.85rem", padding: "6px 12px" }}
            >
              🖼️ {link.label}
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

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

        {/* Achievements Grid (Matching Projects layout style) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
          {conferences.map((item, i) => (
            <AchievementCard key={item.title} item={item} index={i} inView={inView} />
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