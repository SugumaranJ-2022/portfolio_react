import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experience } from "../data/portfolioData";
import { isImageAssetUrl } from "./Lightbox";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const getCompanyIcon = (company) => {
  if (company.includes("Cruvels")) return "🤖";
  if (company.includes("IndiWebPros")) return "🌐";
  if (company.includes("AICTE")) return "🎓";
  if (company.includes("Sysslan")) return "💻";
  if (company.includes("Oasis")) return "🌴";
  return "🏢";
};

export default function Experience({ onPreviewImage }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="experience"
      className="section-pad relative overflow-hidden"
      ref={ref}
      style={{
        background:
          "linear-gradient(to bottom, transparent, rgba(0,212,255,0.02), transparent)",
      }}
    >
      {/* Decorative background glows */}
      <div className="absolute top-1/3 left-1/4 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <h2 className="section-title gradient-text">
            Internship &amp; Experience
          </h2>
          <p className="section-sub mt-4">
            Real-world work experience and professional contributions
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative pl-11 sm:pl-12 md:pl-16">
          
          {/* Main glowing timeline track */}
          <div className="absolute left-[15px] md:left-[19px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#00d4ff] via-[#2563eb]/50 to-transparent opacity-40" />

          {experience.map((exp, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="relative mb-10 md:mb-12 last:mb-0"
            >
              {/* Timeline Icon Node */}
              <div
                className="absolute left-[-44px] sm:left-[-48px] md:left-[-64px] top-2 w-8 h-8 md:w-10 md:h-10 rounded-full border border-cyan-500/30 flex items-center justify-center text-sm md:text-base z-10"
                style={{
                  background: "var(--bg-secondary)",
                  boxShadow: "0 0 12px rgba(0,212,255,0.15)",
                }}
              >
                {getCompanyIcon(exp.company)}
              </div>

              {/* Experience Card */}
              <div className="glass p-5 sm:p-6 md:p-8 rounded-2xl border border-white/5 relative overflow-hidden transition-all duration-300 hover:border-cyan-500/20 hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)]">
                {/* Accent glow on top border */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#00d4ff]/20 to-transparent" />

                {/* Card Content - Full-Width Flow */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 md:gap-4 mb-5 md:mb-6">
                  <div className="min-w-0">
                    <h3 className="text-xl sm:text-2xl font-bold leading-tight break-words" style={{ color: "var(--text-primary)", fontFamily: "Times New Roman, serif" }}>
                      {exp.role}
                    </h3>
                    <p className="text-base sm:text-lg font-semibold gradient-text mt-1 break-words" style={{ fontFamily: "Times New Roman, serif" }}>
                      @{exp.company}
                    </p>
                  </div>

                  <div className="flex flex-col md:items-end gap-2 shrink-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="badge">{exp.type}</span>
                      {exp.status && (
                        <span className="badge text-[10px] py-0.5 px-2.5 flex items-center gap-1.5" style={{
                          background: "rgba(16, 185, 129, 0.1)",
                          borderColor: "rgba(16, 185, 129, 0.2)",
                          color: "#10b981"
                        }}>
                          <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
                          {exp.status}
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                      📅 {exp.duration}
                    </span>
                    {exp.joiningDate && (
                      <span className="text-[11px]" style={{ color: "var(--text-secondary)", opacity: 0.8 }}>
                        Joined: {exp.joiningDate}
                      </span>
                    )}
                  </div>
                </div>

                {/* Assigned Project Callout (if present) */}
                {exp.project && (
                  <div className="mb-6 p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/10 flex items-start gap-3">
                    <span className="text-xl mt-0.5 animate-bounce">📂</span>
                    <div>
                      <span className="text-[10px] text-[#00d4ff] font-bold uppercase tracking-wider block">Assigned Project</span>
                      <h4 className="text-sm font-semibold mt-0.5" style={{ color: "var(--text-primary)", fontFamily: "Times New Roman, serif" }}>
                        {exp.project}
                      </h4>
                    </div>
                  </div>
                )}

                {/* Key Responsibilities */}
                <div className="mb-6">
                  <h4 className="text-[10px] uppercase tracking-wider font-bold mb-3" style={{ color: "var(--text-secondary)" }}>Key Responsibilities</h4>
                  <ul className="space-y-3">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                        <span className="text-[#00d4ff] mt-1 shrink-0 text-xs">⚡</span>
                        <span style={{ fontFamily: "Times New Roman, serif" }}>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills */}
                <div className="mb-6">
                  <h4 className="text-[10px] uppercase tracking-wider font-bold mb-3" style={{ color: "var(--text-secondary)" }}>Skills &amp; Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span key={skill} className="badge text-xs py-1 px-2.5">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Document Attachments */}
                {(exp.offerLetter || exp.nda || exp.certificate) && (
                  <div className="border-t border-white/5 pt-5 mt-6 flex flex-wrap gap-3">
                    {exp.offerLetter &&
                      (isImageAssetUrl(exp.offerLetter) && onPreviewImage ? (
                        <button
                          type="button"
                          onClick={() =>
                            onPreviewImage({
                              src: exp.offerLetter,
                              title: `${exp.company} — Offer Letter`,
                            })
                          }
                          className="custom-btn text-xs py-2 px-4 flex items-center gap-1.5"
                          style={{ border: "none", cursor: "pointer" }}
                        >
                          <span>📄</span> Offer Letter
                        </button>
                      ) : (
                        <a
                          href={exp.offerLetter}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="custom-btn text-xs py-2 px-4 flex items-center gap-1.5"
                        >
                          <span>📄</span> Offer Letter
                        </a>
                      ))}
                    {exp.nda && (
                      <a
                        href={exp.nda}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="custom-btn text-xs py-2 px-4 flex items-center gap-1.5"
                      >
                        <span>🔒</span> NDA
                      </a>
                    )}
                    {exp.certificate &&
                      (isImageAssetUrl(exp.certificate) && onPreviewImage ? (
                        <button
                          type="button"
                          onClick={() =>
                            onPreviewImage({
                              src: exp.certificate,
                              title: `${exp.company} — Certificate`,
                            })
                          }
                          className="custom-btn text-xs py-2 px-4 flex items-center gap-1.5"
                          style={{ border: "none", cursor: "pointer" }}
                        >
                          <span>🏆</span> Certificate
                        </button>
                      ) : (
                        <a
                          href={exp.certificate}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="custom-btn text-xs py-2 px-4 flex items-center gap-1.5"
                        >
                          <span>🏆</span> Certificate
                        </a>
                      ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}