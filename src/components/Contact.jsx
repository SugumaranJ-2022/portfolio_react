// ============================================================
//  Contact.jsx — Contact section new structure
// ============================================================
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { personalInfo } from "../data/portfolioData";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
};

const contactCards = [
  {
    icon: "👩‍💻",
    label: "Name",
    value: "Sugumaran J",
    href: "",

  },
  {
    icon: "📱",
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
  },
  {
    icon: "💼",
    label: "LinkedIn",
    value: "linkedin.com/in/sugumaran-j",
    href: personalInfo.linkedin,
  },
  {
    icon: "🐙",
    label: "GitHub",
    value: "github.com/SugumaranJ-2022",
    href: personalInfo.github,
  },
  {
    icon: "📍",
    label: "Location",
    value: personalInfo.location,
    href: null,
  },
];

export function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [sent, setSent] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = form.subject || "Portfolio Contact";

    const body = `Name: ${form.name}
Email: ${form.email}

Message:
${form.message}`;

    const mailtoLink = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;

    setSent(true);

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" className="contact-section" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-14"
        >
          <h2 className="section-title gradient-text">Contact Me</h2>
          <div className="divider" />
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
              {contactCards.map((card, index) => (
                <div key={index} className="contact-info-item">
                  <div className="contact-info-icon">{card.icon}</div>

                  <div>
                    <h4>{card.label}</h4>

                    {card.href ? (
                      <a
                        href={card.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {card.value}
                      </a>
                    ) : (
                      <span>{card.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-buttons">
              <a
                href={`mailto:${personalInfo.email}`}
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

              <a href={`tel:${personalInfo.phone}`} className="contact-btn call">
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
              Have a question or want to work together? Send me a message
              directly.
            </p>

            <form onSubmit={handleSubmit} className="contact-form">
              <label>YOUR NAME</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
              />

              <label>EMAIL ADDRESS</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="john@company.com"
              />

              <label>SUBJECT</label>
              <input
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Job Opportunity / Collaboration"
              />

              <label>MESSAGE</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={6}
                placeholder="Tell me about the opportunity..."
              />

              <button type="submit">
                {sent ? "Message Sent!" : "Send Message ↗"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
//  Footer.jsx
// ============================================================
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-10 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #00d4ff, #8b5cf6)" }}>
              <span className="text-white font-bold text-sm">SJ</span>
            </div>
            <span className="font-bold gradient-text" style={{ fontFamily: "Times New Roman, serif" }}>Sugumaran J</span>
          </div>

          <p className="text-xs text-center" style={{ color: "var(--text-secondary)", fontFamily: "Times New Roman, serif" }}>
            © {year} Sugumaran J · Full Stack Developer · Made with ❤️ in Chennai
          </p>

          <div className="flex gap-4 text-sm" style={{ color: "var(--text-secondary)" }}>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"
              className="hover:text-[#00d4ff] transition-colors">GitHub</a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"
              className="hover:text-[#00d4ff] transition-colors">LinkedIn</a>
            <a href={`mailto:${personalInfo.email}`}
              className="hover:text-[#00d4ff] transition-colors">Email</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
