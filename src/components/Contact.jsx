// ============================================================
//  Contact.jsx — API-powered contact form + copy helpers
// ============================================================
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { personalInfo } from "../data/portfolioData";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  }),
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_MESSAGE_LEN = 2000;
const CLEAN_PHONE = personalInfo.phone.replace(/\s+/g, "");

const contactCards = [
  {
    icon: "👨‍💻",
    label: "Name",
    value: personalInfo.name,
    href: null,
  },
  {
    icon: "✉️",
    label: "Email",
    value: personalInfo.email,
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}`,
    copyValue: personalInfo.email,
  },
  {
    icon: "📱",
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${CLEAN_PHONE}`,
    isPhone: true,
    copyValue: personalInfo.phone,
  },
  {
    icon: "💼",
    label: "LinkedIn",
    value: personalInfo.linkedin.replace("https://www.", "").replace("https://", ""),
    href: personalInfo.linkedin,
  },
  {
    icon: "🐙",
    label: "GitHub",
    value: personalInfo.github.replace("https://www.", "").replace("https://", ""),
    href: personalInfo.github,
  },
  {
    icon: "📍",
    label: "Location",
    value: personalInfo.location,
    href: null,
  },
];

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "", // anti-spam honeypot
};

export function Contact({ onNotify }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "", showMailtoFallback: false });
  const [copiedLabel, setCopiedLabel] = useState("");

  const notify = (message, type = "info") => {
    if (typeof onNotify === "function") {
      onNotify(message, type);
    }
  };

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedLabel(label);
      notify(`${label} copied to clipboard!`, "success");
      setTimeout(() => setCopiedLabel(""), 2000);
    } catch {
      notify(`Could not copy ${label.toLowerCase()}.`, "error");
    }
  };

  const handlePhoneClick = () => {
    const isDesktop = !window.matchMedia("(pointer: coarse)").matches && window.innerWidth >= 1024;
    if (isDesktop && navigator.clipboard) {
      navigator.clipboard.writeText(personalInfo.phone).catch(() => {});
      notify(`Phone number ${personalInfo.phone} copied!`, "info");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateClient = () => {
    const errors = {};
    if (form.name.trim().length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (form.message.trim().length < 10) {
      errors.message = "Please write at least 10 characters.";
    } else if (form.message.length > MAX_MESSAGE_LEN) {
      errors.message = `Message must be ${MAX_MESSAGE_LEN} characters or fewer.`;
    }
    return errors;
  };

  const buildMailtoHref = () => {
    const subject = form.subject.trim() || "Portfolio Contact";
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`;
    return `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validateClient();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus({
        type: "error",
        message: "Please fix the highlighted fields and try again.",
        showMailtoFallback: false,
      });
      return;
    }

    setStatus({ type: "loading", message: "", showMailtoFallback: false });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.ok) {
        if (data.errors) setFieldErrors(data.errors);
        const errorMsg = data.error || "Unable to send your message right now.";
        setStatus({
          type: "error",
          message: errorMsg,
          showMailtoFallback: true,
        });
        notify(errorMsg, "error");
        return;
      }

      if (data.mode === "web3forms-client" && data.accessKey) {
        const w3fRes = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: data.accessKey,
            subject: `[Portfolio] ${form.subject.trim() || "Portfolio Contact Inquiry"}`,
            from_name: form.name.trim(),
            name: form.name.trim(),
            email: form.email.trim(),
            message: form.message.trim(),
            replyto: form.email.trim(),
          }),
        });

        const w3fData = await w3fRes.json().catch(() => ({}));
        if (!w3fRes.ok || w3fData.success === false) {
          const w3fErr = w3fData.message || "Unable to deliver your message via Web3Forms.";
          setStatus({
            type: "error",
            message: w3fErr,
            showMailtoFallback: true,
          });
          notify(w3fErr, "error");
          return;
        }
      }

      const successMsg =
        data.message || "Message sent! Thanks for reaching out — I'll get back to you soon.";
      setStatus({ type: "success", message: successMsg, showMailtoFallback: false });
      setForm(INITIAL_FORM);
      setFieldErrors({});
      notify(
        data.mode === "local" ? "Message saved to local backend!" : "Message sent successfully!",
        "success"
      );
    } catch {
      const offlineMsg =
        "Email service is unreachable right now. Please try again or send directly via your email app below.";
      setStatus({
        type: "error",
        message: offlineMsg,
        showMailtoFallback: true,
      });
      notify("Could not reach email API.", "error");
    }
  };

  const isLoading = status.type === "loading";

  return (
    <section id="contact" className="contact-section" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-12 lg:mb-14"
        >
          <h2 className="section-title gradient-text">Contact Me</h2>
          <p className="section-sub mt-4">
            Have a project, opportunity, or collaboration in mind? I’d love to
            hear from you!
          </p>
        </motion.div>

        <div className="contact-wrapper">
          <motion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="contact-card"
          >
            <h3>Let’s Connect</h3>
            <p>I’m always open to discussing new opportunities.</p>

            <div className="contact-info-list">
              {contactCards.map((card) => (
                <div key={card.label} className="contact-info-item">
                  <div className="contact-info-icon">{card.icon}</div>

                  <div className="flex-1 min-w-0">
                    <h4>{card.label}</h4>

                    {card.href ? (
                      <a
                        href={card.href}
                        onClick={card.isPhone ? handlePhoneClick : undefined}
                        target={card.href.startsWith("http") ? "_blank" : undefined}
                        rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      >
                        {card.value}
                      </a>
                    ) : (
                      <span>{card.value}</span>
                    )}
                  </div>

                  {card.copyValue && (
                    <button
                      type="button"
                      onClick={() => handleCopy(card.label, card.copyValue)}
                      className="contact-copy-btn"
                      aria-label={`Copy ${card.label}`}
                    >
                      {copiedLabel === card.label ? "Copied ✓" : "Copy"}
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="contact-buttons">
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-btn gmail"
              >
                ✉️ Gmail
              </a>

              <a
                href={personalInfo.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-btn whatsapp"
              >
                <i className="fab fa-whatsapp"></i> WhatsApp
              </a>

              <a
                href={`tel:${CLEAN_PHONE}`}
                onClick={handlePhoneClick}
                className="contact-btn call"
              >
                📞 Call
              </a>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="contact-card"
          >
            <h3>Send a Message</h3>
            <p>
              Messages are delivered straight through my backend email API.
            </p>

            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              {/* Hidden anti-spam honeypot */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="contact-name">Your Name *</label>
                <input
                  id="contact-name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  aria-invalid={Boolean(fieldErrors.name)}
                />
                {fieldErrors.name && (
                  <p className="contact-field-error">{fieldErrors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email">E-Mail Address *</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="john@gmail.com"
                  aria-invalid={Boolean(fieldErrors.email)}
                />
                {fieldErrors.email && (
                  <p className="contact-field-error">{fieldErrors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Collaboration or Job Opportunity"
                  aria-invalid={Boolean(fieldErrors.subject)}
                />
                {fieldErrors.subject && (
                  <p className="contact-field-error">{fieldErrors.subject}</p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="contact-message">Message *</label>
                  <span className="contact-char-count">
                    {form.message.length}/{MAX_MESSAGE_LEN}
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  maxLength={MAX_MESSAGE_LEN}
                  rows={5}
                  placeholder="Tell me about your project or opportunity..."
                  aria-invalid={Boolean(fieldErrors.message)}
                />
                {fieldErrors.message && (
                  <p className="contact-field-error">{fieldErrors.message}</p>
                )}
              </div>

              {status.message && (
                <div
                  role={status.type === "error" ? "alert" : "status"}
                  className={`contact-status-banner ${
                    status.type === "success" ? "is-success" : "is-error"
                  }`}
                >
                  <p>{status.message}</p>
                  {status.showMailtoFallback && (
                    <a
                      href={buildMailtoHref()}
                      className="contact-fallback-link"
                    >
                      Open in Email App ↗
                    </a>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="contact-submit-btn"
              >
                {isLoading ? (
                  <>
                    <span className="btn-spinner" aria-hidden="true" />
                    Sending...
                  </>
                ) : status.type === "success" ? (
                  "✓ Message Sent — Send Another"
                ) : (
                  "Send Message ↗"
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
