import Link from "next/link";
import { companyContact, navigationLinks, socialLinks } from "@/app/data/site-content";

/**
 * Exibe dados institucionais e navegação de fechamento do site.
 */
export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <Link className="footer-logo" href="/" aria-label="Página inicial da Consult">
          <span>Consult</span>
          <small>Soluções Empresariais</small>
        </Link>

        <nav className="footer-links" aria-label="Navegação do rodapé">
          {navigationLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <address className="footer-contact">
          {companyContact.addressLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
          {companyContact.phones.map((phone) => (
            <a key={phone} href={`tel:${phone.replace(/\D/g, "")}`}>
              {phone}
            </a>
          ))}
          <a href={`mailto:${companyContact.email}`}>{companyContact.email}</a>
        </address>

        <div className="footer-social" aria-label="Redes sociais">
          {socialLinks.map((socialLink) =>
            socialLink.url ? (
              <a key={socialLink.label} href={socialLink.url}>
                {socialLink.label}
              </a>
            ) : (
              <span key={socialLink.label} aria-disabled="true">
                {socialLink.label}
              </span>
            ),
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {currentYear} Consult Soluções Empresariais.</p>
        <a href="#top">Voltar ao topo ↑</a>
      </div>
    </footer>
  );
}
