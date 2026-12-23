// ============================================================
//  Projects.jsx — Clean project cards + Detail Modal
// ============================================================
import { forwardRef, useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { projects } from "../data/portfolioData";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  }),
};

const CATEGORIES = ["All", "Frontend", "Full Stack / Backend", "Python / AI"];

function getProjectCategory(project) {
  const tech = project.tech.map((t) => t.toLowerCase());
  if (
    tech.includes("python") ||
    tech.includes("ai") ||
    tech.includes("openai api") ||
    tech.includes("machine learning") ||
    tech.includes("streamlit")
  ) {
    return "Python / AI";
  }
  if (
    tech.includes("php") ||
    tech.includes("mysql") ||
    tech.includes("mongodb") ||
    tech.includes("firebase") ||
    project.title.includes("Portal") ||
    project.title.includes("Rental") ||
    project.title.includes("AJIO")
  ) {
    return "Full Stack / Backend";
  }
  return "Frontend";
}

const ProjectCard = forwardRef(function ProjectCard({ project, index, inView, onOpen }, ref) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      ref={ref}
      layout
      variants={fadeUp}
      custom={index}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -8, boxShadow: "0 24px 64px rgba(0,0,0,0.45), 0 0 40px rgba(0,212,255,0.14)" }}
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(project);
        }
      }}
      className="glass rounded-2xl overflow-hidden flex flex-col cursor-pointer group transition-all duration-300 text-left"
      style={{ border: "1px solid rgba(255,255,255,0.07)" }}
    >
      {/* Image */}
      <div className="relative h-48 sm:h-44 overflow-hidden bg-gradient-to-br from-[rgba(0,212,255,0.1)] to-[rgba(139,92,246,0.1)]">
        {!imgError ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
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
        <div
          title={project.period}
          className="absolute bottom-3 right-3 text-xs px-2 py-1 rounded glass max-w-[calc(100%-24px)] truncate"
          style={{ color: "var(--text-secondary)" }}
        >
          {project.period}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <h3
          className="font-bold text-lg mb-2 group-hover:text-[#00d4ff] transition-colors duration-300"
          style={{ fontFamily: "Times New Roman, serif" }}
        >
          {project.title}
        </h3>
        <p
          className="text-sm leading-relaxed mb-4 flex-1 line-clamp-3"
          style={{ color: "var(--text-secondary)", fontFamily: "Times New Roman, serif" }}
        >
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.slice(0, 4).map((t) => (
            <span key={t} className="badge text-xs py-1 px-2">
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="badge text-xs py-1 px-2">+{project.tech.length - 4}</span>
          )}
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="certificate-btn flex-1 min-w-[88px] mt-0"
              style={{ fontSize: "0.9rem", marginTop: 0 }}
            >
              🌐 Live
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="certificate-btn flex-1 min-w-[88px] mt-0"
              style={{ fontSize: "0.9rem", marginTop: 0 }}
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
});

function ProjectModal({ project, onClose }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="project-modal-card"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="project-modal-close"
              aria-label="Close project details"
            >
              ✕
            </button>

            <div className="project-modal-media">
              {!imgError ? (
                <img
                  src={project.image}
                  alt={project.title}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-6xl">
                  🖥️
                </div>
              )}
              {project.featured && (
                <span className="absolute top-4 left-4 featured-badge">⭐ Featured</span>
              )}
            </div>

            <div className="project-modal-body">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="badge text-xs">{getProjectCategory(project)}</span>
                <span className="text-xs font-semibold" style={{ color: "var(--text-secondary)" }}>
                  📅 {project.period}
                </span>
              </div>

              <h3 id="project-modal-title" className="text-2xl font-bold mb-3" style={{ fontFamily: "Times New Roman, serif" }}>
                {project.title}
              </h3>

              <p className="text-sm sm:text-base leading-relaxed mb-5" style={{ color: "var(--text-secondary)" }}>
                {project.description}
              </p>

              <div className="mb-6">
                <h4 className="text-xs uppercase tracking-wider font-bold mb-2.5" style={{ color: "var(--text-secondary)" }}>
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="badge text-xs py-1 px-2.5">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="certificate-btn flex-1 min-w-[130px] mt-0"
                    style={{ marginTop: 0 }}
                  >
                    🌐 Live Demo ↗
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="certificate-btn flex-1 min-w-[130px] mt-0"
                    style={{ marginTop: 0 }}
                  >
                    View Source on GitHub
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeTab, setActiveTab] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = projects.filter(
    (proj) => activeTab === "All" || getProjectCategory(proj) === activeTab
  );

  return (
    <section id="projects" className="section-pad" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-10"
        >
          <h2 className="section-title gradient-text">My Projects</h2>
          <p className="section-sub mt-4">Real-world solutions I've built and deployed</p>
        </motion.div>

        {/* Clean project category tabs */}
        <div className="tech-tabs">
          {CATEGORIES.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`tech-tab ${activeTab === tab ? "active" : ""}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj, i) => (
              <ProjectCard
                key={proj.title}
                project={proj}
                index={i}
                inView={inView}
                onOpen={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
