// ============================================================
//  Footer.jsx
// ============================================================
import { personalInfo } from "../data/portfolioData";

export function Footer() {
  const year = new Date().getFullYear();

  const socials = [
    { label: "Phone", href: `tel:${personalInfo.phone}`, icon: <i className="fas fa-phone"></i> },
    { label: "GitHub", href: personalInfo.github, icon: <i className="fab fa-github"></i> },
    { label: "LinkedIn", href: personalInfo.linkedin, icon: <i className="fab fa-linkedin"></i> },
    { label: "Email", href: `mailto:${personalInfo.email}`, icon: <i className="fas fa-envelope"></i> },
    { label: "WhatsApp", href: personalInfo.whatsapp, icon: <i className="fab fa-whatsapp"></i> },
  ];

  return (
    <footer className="footer-section">
      <div className="footer-container">
        <p className="footer-copy">
          <b>©</b> {year} <span>Sugumaran J</span> | Full Stack Developer 🖥️ | All rights reserved | Made with ❤️ in Chennai.
        </p>

        <div className="footer-socials">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href?.startsWith("http") ? "_blank" : "_self"}
              rel="noopener noreferrer"
              aria-label={s.label}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      <button
        className="footer-top-btn"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        ↑
      </button>
    </footer>
  );
}