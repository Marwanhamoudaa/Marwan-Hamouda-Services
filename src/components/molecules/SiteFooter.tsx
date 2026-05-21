import { ContactChannelIcon } from "@/components/atoms/ContactChannelIcon";
import type { ContactConfig } from "@/lib/contact.config";

type Props = Pick<ContactConfig, "footer">;

export function SiteFooter({ footer }: Props) {
  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="site-footer-inner">
        <div className="site-footer-main">
          <div className="site-footer-brand">
            <a href="#home" className="footer-logo" aria-label="Marwan Hamouda — Home">
              <span className="footer-logo-mark">{footer.logoMark}</span>
              <span className="footer-logo-text">{footer.logoText}</span>
            </a>
            <p className="site-footer-tagline">{footer.tagline}</p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="site-footer-nav">
              {footer.navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <span className="site-footer-spacer" aria-hidden="true" />
        </div>

        <div className="site-footer-bottom">
          <ul className="site-footer-socials" aria-label="Social links">
            {footer.socialLinks.map((social) => (
              <li key={social.id}>
                <a
                  href={social.href}
                  className="site-footer-social-link"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ContactChannelIcon id={social.id} />
                </a>
              </li>
            ))}
          </ul>
          <p className="site-footer-copy">{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
