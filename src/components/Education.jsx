// ============================================================
//  Education.jsx
// ============================================================
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { education } from "../data/portfolioData";
import { isImageAssetUrl } from "./Lightbox";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export function Education({ onPreviewImage }) {
  const ref = useRef(null);

  const inView = useInView(ref, {
    once: true,
    margin: "-80px",
  });

  return (
    <section id="education" className="section-pad" ref={ref}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="section-title gradient-text">
            Education
          </h2>

          <p className="section-sub mt-4">
            Academic background and qualifications
          </p>
        </motion.div>

        {/* Education Cards */}
        <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              custom={i + 1}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="glass glass-hover p-5 sm:p-6 rounded-2xl relative overflow-hidden flex flex-col"
            >

              {/* Accent Corner */}
              <div
                className="absolute top-0 right-0 w-16 h-16 opacity-10 rounded-bl-full"
                style={{
                  background:
                    "linear-gradient(135deg, #00d4ff, #00fc32)",
                }}
              />

              {/* Top Section */}
              <div className="flex justify-between items-start mb-3">
                {/* Education Icon */}
                <span className="text-2xl">
                  {edu.degree.includes("MCA") || edu.degree.includes("BCA")
                    ? "🎓"
                    : "📚"}
                </span>


                {/* Current Badge */}
                {edu.status === "current" && (
                  <span
                    className="badge text-xs whitespace-nowrap shrink-0"
                    style={{
                      background: "rgba(0,212,255,0.15)",
                      borderColor: "#081e22",
                    }}
                  >
                    Currently Pursuing
                  </span>
                )}
              </div>

              {/* Degree */}
              <h3
                className="font-bold text-base mb-1"
                style={{
                  fontFamily: "Times New Roman, serif",
                }}
              >
                {edu.degree}
              </h3>
              <p
                className="gradient-text text-sm font-semibold mb-1"
                style={{
                  fontFamily: "Times New Roman, serif",
                }}
              >
                {edu.institution}
              </p>

              {/* Location */}
              <p
                className="text-xs mb-3"
                style={{
                  color: "var(--text-secondary)",
                }}
              >
                {edu.location}
              </p>

              {/* Score & Year */}
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="font-bold text-lg gradient-text-gold">
                  {edu.score}
                </span>

                <span
                  className="text-xs"
                  style={{
                    color: "var(--text-secondary)",
                  }}
                >
                  {edu.year}
                </span>
              </div>
              {/* Certificate Button */}
              {edu.certificate &&
                (isImageAssetUrl(edu.certificate) && onPreviewImage ? (
                  <button
                    type="button"
                    onClick={() =>
                      onPreviewImage({ src: edu.certificate, title: edu.degree })
                    }
                    className="custom-btn mt-auto self-start"
                    style={{ border: "none", cursor: "pointer" }}
                  >
                    Preview Certificate
                  </button>
                ) : (
                  <a
                    href={edu.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="custom-btn mt-auto self-start"
                  >
                    View Certificate
                  </a>
                ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}