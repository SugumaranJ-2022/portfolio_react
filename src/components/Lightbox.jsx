import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function isImageAssetUrl(url = "") {
  return /\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i.test(String(url));
}

export default function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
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
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title || "Image preview"}
          className="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="lightbox-card"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-header">
              <span className="lightbox-title">{item.title || "Preview"}</span>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={item.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lightbox-open-link"
                >
                  Open ↗
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  className="lightbox-close-btn"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="lightbox-media">
              <img src={item.src} alt={item.title || "Preview"} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
