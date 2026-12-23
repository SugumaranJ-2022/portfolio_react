// ============================================================
//  Certifications.jsx
// ============================================================
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { certifications } from "../data/portfolioData";
import { isImageAssetUrl } from "./Lightbox";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Certifications({ onPreviewImage }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="certifications" className="section-pad" ref={ref}
      style={{ background: "linear-gradient(to bottom, transparent, rgba(139,92,246,0.04), transparent)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"}
          className="text-center mb-12 lg:mb-16">
          <h2 className="section-title gradient-text">Certifications</h2>
          <p className="section-sub mt-4">Verified credentials and professional certificates</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              whileHover={{ y: -6, boxShadow: "0 16px 48px rgba(0,0,0,0.4), 0 0 24px rgba(139,92,246,0.2)" }}
              className="glass p-5 rounded-2xl flex flex-col gap-3 transition-all duration-300"
              style={{ border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div className="text-2xl">📜</div>
              <div>
                <h4 className="font-bold text-lg leading-snug mb-2" style={{ fontFamily: "Times New Roman, serif" }}>
                  {cert.name}
                </h4>
                <p className="text-sm" style={{ color: "#ec0101" }}>{cert.org}</p>
                <p className="text-sm mt-2" style={{ color: "var(--text-secondary)" }}>{cert.year}</p>
              </div>
              {cert.link &&
                (isImageAssetUrl(cert.link) && onPreviewImage ? (
                  <button
                    type="button"
                    onClick={() => onPreviewImage({ src: cert.link, title: cert.name })}
                    className="certificate-btn mt-auto w-full"
                    style={{ border: "none", cursor: "pointer" }}
                  >
                    Preview Certificate
                  </button>
                ) : (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="certificate-btn mt-auto w-full"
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
