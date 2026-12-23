// ============================================================
//  Footer.jsx
// ============================================================
import { personalInfo } from "../data/portfolioData";

export function Footer({ onNotify }) {
  const year = new Date().getFullYear();
  const cleanPhone = personalInfo.phone.replace(/\s+/g, "");

  const handlePhoneClick = () => {
    const isDesktop = !window.matchMedia("(pointer: coarse)").matches && window.innerWidth >= 1024;
    if (isDesktop && navigator.clipboard) {
      navigator.clipboard.writeText(personalInfo.phone).catch(() => {});
      onNotify?.(`Phone number ${personalInfo.phone} copied!`, "info");
    }
  };

  const socials = [
    {
      label: "Phone",
      href: `tel:${cleanPhone}`,
      isPhone: true,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      ),
    },
    {
      label: "GitHub",
      href: personalInfo.github,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="var(--text-primary)" className="w-5 h-5">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: personalInfo.linkedin,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0077B5" className="w-5 h-5">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      ),
    },
    {
      label: "Email",
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}`,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#EA4335" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
    },
    {
      label: "WhatsApp",
      href: personalInfo.whatsapp,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#25D366" className="w-5 h-5">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 2.698 1.483 4.582 1.485 5.535 0 10.03-4.494 10.033-10.029.002-2.68-1.038-5.198-2.93-7.093-1.892-1.893-4.393-2.933-7.078-2.934-5.544 0-10.04 4.494-10.042 10.029-.001 1.845.48 3.649 1.392 5.234l-.992 3.626 3.737-.98 1.3.79zm11.304-7.537c-.322-.162-1.905-.94-2.2-.1.047-.075-.403-.668-.696-.992-.206-.23-.413-.26-.735-.098-.322.161-.69.345-.98.675-.242.277-.484.55-.726.825-.668-.316-1.5-.724-2.148-1.373-.776-.777-1.127-1.427-1.396-1.872.247-.424.526-.884.776-1.282.13-.207.195-.414.098-.62-.097-.208-.415-1.002-.57-1.373-.15-.367-.315-.316-.435-.316h-.372c-.13 0-.34.048-.517.242-.18.194-.69.674-.69 1.644 0 .97.706 1.908.803 2.038.098.13 1.392 2.124 3.373 2.977.472.203.84.324 1.127.417.475.15.907.13 1.25.08.381-.057 1.173-.48 1.338-.942.162-.464.162-.862.113-.942-.049-.082-.18-.13-.502-.292z"/>
        </svg>
      ),
    },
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
              onClick={s.isPhone ? handlePhoneClick : undefined}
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
        onClick={() => {
          const currentHash = window.location.hash || "#home";
          if (currentHash !== "#home") {
            window.history.pushState({ section: "#home" }, "", window.location.pathname);
          }
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        aria-label="Back to top"
      >
        ↑
      </button>
    </footer>
  );
}