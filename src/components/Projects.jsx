// ============================================================
//  Projects.jsx — Project cards with hover lift & glow
// ============================================================
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { projects } from "../data/portfolioData";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.05, duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  }),
};

function ProjectCard({ project, index, inView }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      layout
      variants={fadeUp}
      custom={index}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -8, boxShadow: "0 24px 64px rgba(0,0,0,0.5), 0 0 40px rgba(0,212,255,0.15)" }}
      className="glass rounded-2xl overflow-hidden flex flex-col cursor-pointer group transition-all duration-300"
      style={{ border: "1px solid rgba(255,255,255,0.07)" }}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-gradient-to-br from-[rgba(0,212,255,0.1)] to-[rgba(139,92,246,0.1)]">
        {!imgError ? (
          <img
            src={project.image}
            alt={project.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-4xl">🖥️</span>
          </div>
        )}
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(5,8,16,0.7)] to-transparent" />

        {/* Featured badge */}
        {project.featured && (
          <div className="absolute top-3 left-3 featured-badge">⭐ Featured</div>
        )}

        {/* Period */}
        <div className="absolute bottom-3 right-3 text-xs px-2 py-1 rounded glass"
          style={{ color: "var(--text-secondary)" }}>
          {project.period}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="font-bold text-lg mb-2 group-hover:text-[#00d4ff] transition-colors duration-300"
          style={{ fontFamily: "Times New Roman, serif" }}>
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: "var(--text-secondary)", fontFamily: "Times New Roman, serif" }}>
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map((t) => (
            <span key={t} className="badge text-xs py-1 px-2">{t}</span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mt-auto">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="certificate-btn"
              style={{ fontSize: "1rem" }}
            >
              🌐 Live
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="certificate-btn"
              style={{ fontSize: "1rem" }}
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeTab, setActiveTab] = useState("All");

  const getProjectCategory = (project) => {
    const tech = project.tech.map(t => t.toLowerCase());
    if (tech.includes("python") || tech.includes("ai") || tech.includes("openai api") || tech.includes("machine learning") || tech.includes("streamlit")) {
      return "Python / AI";
    }
    if (tech.includes("php") || tech.includes("mysql") || tech.includes("mongodb") || tech.includes("firebase") || project.title.includes("Portal") || project.title.includes("Rental") || project.title.includes("AJIO")) {
      return "Full Stack / Backend";
    }
    return "Frontend";
  };

  const filteredProjects = projects.filter(proj => {
    if (activeTab === "All") return true;
    return getProjectCategory(proj) === activeTab;
  });

  return (
    <section id="projects" className="section-pad" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-12"
        >
          <h2 className="section-title gradient-text">My Projects</h2>
          <p className="section-sub mt-4">Real-world solutions I've built and deployed</p>
        </motion.div>

        {/* Project category filtering tabs */}
        <div className="tech-tabs">
          {["All", "Frontend", "Full Stack / Backend", "Python / AI"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`tech-tab ${activeTab === tab ? "active" : ""}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <motion.div 
          layout 
          className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj, i) => (
              <ProjectCard key={proj.title} project={proj} index={i} inView={inView} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
