import { Github, Linkedin, Twitter, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <span className="footer__logo">
            DEV<span>.</span>
          </span>

          <p className="footer__copy">
            © {new Date().getFullYear()} — Built with Next.js & Django
          </p>

          <div className="footer__links">
            {[
              { icon: Github,   href: "https://github.com",   label: "GitHub" },
              { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
              { icon: Twitter,  href: "https://twitter.com",  label: "Twitter" },
              { icon: Mail,     href: "mailto:your@email.com",label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__link"
                aria-label={label}
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
