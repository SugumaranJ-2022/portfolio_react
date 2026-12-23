import { AnimatePresence, motion } from "framer-motion";

const iconMap = {
  success: "✓",
  error: "!",
  info: "i",
};

export default function Toast({ toast, onClose }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className={`portfolio-toast toast-${toast.type || "info"}`}
        >
          <span className="toast-badge" aria-hidden="true">
            {iconMap[toast.type] || iconMap.info}
          </span>
          <span className="toast-text">{toast.message}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Dismiss notification"
            className="toast-close"
          >
            ✕
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
