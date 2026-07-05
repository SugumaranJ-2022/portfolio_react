import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experience } from "../data/portfolioData";

const fadeUp = {
  hidden: { opacity: 0, x: -40 },
  visible: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="experience"
      className="section-pad"
      ref={ref}
      style={{
        background:
          "linear-gradient(to bottom, transparent, rgba(0,212,255,0.03), transparent)",
      }}
    >
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <h2 className="section-title gradient-text">
            Internship &amp; Experience
          </h2>
          <div className="divider" />
          <p className="section-sub mt-4">
            Real-world work experience from internships
          </p>
        </motion.div>

        <div className="relative pl-14">
          <div className="timeline-line" />

          {experience.map((exp, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              custom={i + 1}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="relative mb-10 last:mb-0"
            >
              <div
                className="absolute left-[-40px] top-5 w-5 h-5 rounded-full border-2 border-[#00d4ff] flex items-center justify-center"
                style={{
                  background: "var(--bg-primary)",
                  boxShadow: "0 0 12px rgba(0,212,255,0.5)",
                }}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: "#00d4ff" }}
                />
              </div>

              <div className="glass glass-hover p-6 rounded-2xl">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                  <div>
                    <h3
                      className="text-lg font-bold"
                      style={{ fontFamily: "Times New Roman, serif" }}
                    >
                      {exp.role}
                    </h3>

                    <p
                      className="gradient-text font-semibold"
                      style={{ fontFamily: "Times New Roman, serif" }}
                    >
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-col items-start sm:items-end gap-1">
                    <span className="badge">{exp.type}</span>
                    <span
                      className="text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {exp.duration}
                    </span>
                  </div>
                </div>

                <ul className="space-y-1.5 mb-4">
                  {exp.responsibilities.map((r, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-2 text-sm"
                      style={{
                        color: "var(--text-secondary)",
                        fontFamily: "Times New Roman, serif",
                      }}
                    >
                      <span className="mt-1 text-[#00d4ff] text-xs">▶</span>
                      {r}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mb-4">
                  {exp.skills.map((s) => (
                    <span key={s} className="badge text-xs">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-4 mt-5">

                  {exp.offerLetter && (
                    <a
                      href={exp.offerLetter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="custom-btn"
                    >
                      Offer Letter
                    </a>
                  )}

                  {exp.certificate && (
                    <a
                      href={exp.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="custom-btn"
                    >
                      View Certificate
                    </a>
                  )}

                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}