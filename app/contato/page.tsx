import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ContactForm } from "@/app/components/ContactForm";
import { ScrollAnimations } from "@/app/components/ScrollAnimations";
import { SiteFooter } from "@/app/components/SiteFooter";
import { SiteHeader } from "@/app/components/SiteHeader";
import { companyContact, socialLinks } from "@/app/data/site-content";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a Consult Assessoria para serviços contábeis, fiscais, trabalhistas e societários.",
};

const contactHighlights = [
  {
    title: "Atendimento",
    description: "rápido e humanizado",
    icon: "chat",
  },
  {
    title: "Sigilo e segurança",
    description: "das suas informações",
    icon: "shield",
  },
  {
    title: "Soluções que geram",
    description: "resultados reais",
    icon: "chart",
  },
] as const;

const contactChannels = [
  {
    title: "Endereço",
    icon: "pin",
    content: (
      <address>
        {companyContact.addressLines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </address>
    ),
  },
  {
    title: "Telefones",
    icon: "phone",
    content: companyContact.phones.map((phone) => (
      <a key={phone} href={`tel:${phone.replace(/\D/g, "")}`}>
        {phone}
      </a>
    )),
  },
  {
    title: "E-mail",
    icon: "mail",
    content: <a href={`mailto:${companyContact.email}`}>{companyContact.email}</a>,
  },
  {
    title: "Redes sociais",
    icon: "share",
    content: (
      <div className="contact-social-list">
        {socialLinks.map((socialLink) =>
          socialLink.url ? (
            <a key={socialLink.label} href={socialLink.url}>
              <span>{socialLink.label}</span>
              <span aria-hidden="true">→</span>
            </a>
          ) : (
            <span key={socialLink.label} aria-disabled="true">
              <span>{socialLink.label}</span>
              <span aria-hidden="true">→</span>
            </span>
          ),
        )}
      </div>
    ),
  },
] as const;

/**
 * Renderiza icones SVG de linha usados exclusivamente na pagina de contato.
 */
function ContactIcon({ name }: { name: string }) {
  const iconPaths: Record<string, ReactNode> = {
    chat: (
      <>
        <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />
        <path d="M8 9h8" />
        <path d="M8 13h5" />
      </>
    ),
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />,
    chart: (
      <>
        <path d="M4 20V10" />
        <path d="M10 20V4" />
        <path d="M16 20v-7" />
        <path d="M22 20V8" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.18 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.72c.12.96.34 1.9.66 2.8a2 2 0 0 1-.45 2.11L8 9.94a16 16 0 0 0 6 6l1.31-1.31a2 2 0 0 1 2.11-.45c.9.32 1.84.54 2.8.66A2 2 0 0 1 22 16.9Z" />
    ),
    mail: (
      <>
        <rect width="18" height="14" x="3" y="5" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    share: (
      <>
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="m8.6 10.5 6.8-4" />
        <path d="m8.6 13.5 6.8 4" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {iconPaths[name]}
    </svg>
  );
}

/**
 * Exibe formulario de contato e dados institucionais publicados da empresa.
 */
export default function ContactPage() {
  return (
    <>
      <ScrollAnimations />
      <SiteHeader />
      <main className="contact-page">
        <div className="contact-page__light-rays" aria-hidden="true" />
        <img className="contact-page__watermark" src="/logos/logo_pequeno.png" alt="" aria-hidden="true" />
        <section className="contact-layout contact-page__content" aria-labelledby="contact-title">
          <div className="contact-main-column">
            <div className="contact-intro" data-reveal>
              <p className="contact-kicker">Entre em contato</p>
              <h1 id="contact-title">
                Vamos conversar<span>.</span>
              </h1>
              <span className="contact-title-line" aria-hidden="true" />
              <p className="contact-intro__text">
                Estamos prontos para ajudar sua empresa a crescer com segurança, estratégia e soluções personalizadas.
              </p>
            </div>

            <div className="contact-highlights" data-stagger>
              {contactHighlights.map((highlight) => (
                <article className="contact-highlight" key={highlight.title} data-stagger-item>
                  <span className="contact-icon-circle">
                    <ContactIcon name={highlight.icon} />
                  </span>
                  <p>
                    <strong>{highlight.title}</strong>
                    <span>{highlight.description}</span>
                  </p>
                </article>
              ))}
            </div>

            <div className="contact-form-card" data-reveal>
              <ContactForm />
            </div>
          </div>

          <aside className="contact-details" data-stagger>
            <div className="contact-details__intro" data-stagger-item>
              <span className="contact-sidebar-line" aria-hidden="true" />
              <h2>Fale com a Consult</h2>
              <p>
                Escolha o <strong>melhor canal</strong> para você.
              </p>
            </div>

            {contactChannels.map((channel) => (
              <section className="contact-channel" key={channel.title} data-stagger-item>
                <span className="contact-icon-circle contact-icon-circle--large">
                  <ContactIcon name={channel.icon} />
                </span>
                <div>
                  <h3>{channel.title}</h3>
                  <div className="contact-channel__content">{channel.content}</div>
                </div>
              </section>
            ))}

          </aside>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
