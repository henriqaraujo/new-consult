import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { ScrollAnimations } from "@/app/components/ScrollAnimations";
import { ServicePanelOverlayController } from "@/app/components/ServicePanelOverlayController";
import { SiteFooter } from "@/app/components/SiteFooter";
import { SiteHeader } from "@/app/components/SiteHeader";
import { services, type ServiceItem } from "@/app/data/site-content";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Conheça os serviços de consultoria contábil, auditoria, planejamento tributário, recursos humanos, reorganização societária e compensação de impostos da Consult.",
};

/**
 * Renderiza a abertura da pagina de servicos ocupando a primeira viewport.
 */
function ServicesPageHero() {
  return (
    <section className="services-page-hero" aria-labelledby="services-page-hero-title">
      <div className="services-page-hero__image" aria-hidden="true" />
      <div className="services-page-hero__overlay" aria-hidden="true" />

      <div className="services-page-hero__content">
        <div className="services-page-hero__kicker" data-reveal>
          <span>Servi&ccedil;os</span>
          <i aria-hidden="true" />
        </div>

        <h1 id="services-page-hero-title" data-reveal>
          Especialistas para
          <br />
          decis&otilde;es
          <br />
          empresariais
          <br />
          relevantes.
        </h1>

        <p data-reveal>
          Solu&ccedil;&otilde;es cont&aacute;beis e estrat&eacute;gicas para apoiar sua empresa em cada etapa de
          crescimento.
        </p>
      </div>
    </section>
  );
}

/**
 * Formata o indice do servico para exibicao editorial sem ponto final.
 */
function formatServicePanelIndex(serviceIndex: string) {
  return serviceIndex.replace(".", "").padStart(2, "0");
}

/**
 * Define as classes de layout de cada item de atuacao a partir dos dados.
 */
function getServiceActivityItemClassName(activity: ServiceItem["activitySections"][number]["items"][number]) {
  const classNames = [];

  if (activity.fullWidth) {
    classNames.push("service-panel__activity-item--full");
  }

  if (activity.preferredColumn === "left") {
    classNames.push("service-panel__activity-item--left");
  }

  if (activity.preferredColumn === "right") {
    classNames.push("service-panel__activity-item--right");
  }

  return classNames.length > 0 ? classNames.join(" ") : undefined;
}

/**
 * Verifica se a secao de atuacao precisa de colunas independentes.
 */
function hasPreferredActivityColumn(activitySection: ServiceItem["activitySections"][number]) {
  return activitySection.items.some((activity) => activity.preferredColumn);
}

/**
 * Retorna os itens que devem aparecer em uma coluna especifica.
 */
function getActivityItemsByColumn(
  activitySection: ServiceItem["activitySections"][number],
  preferredColumn: "left" | "right",
) {
  return activitySection.items.filter((activity) => {
    if (activity.preferredColumn) {
      return activity.preferredColumn === preferredColumn;
    }

    return preferredColumn === "left";
  });
}

/**
 * Renderiza um servico como painel editorial empilhado durante o scroll.
 */
function ServicePanel({ service, panelIndex }: { service: ServiceItem; panelIndex: number }) {
  const isMutedPanel = panelIndex % 2 === 1;
  const formattedServiceIndex = formatServicePanelIndex(service.index);
  const budgetSubject = `Orçamento - ${service.title}`;

  return (
    <article
      className={`service-panel ${isMutedPanel ? "service-panel--muted" : ""}`}
      id={service.slug}
      style={{ zIndex: panelIndex + 1, "--panel-overlay-opacity": 0 } as CSSProperties}
      data-stagger
    >
      <svg className="service-decoration" viewBox="0 0 320 700" preserveAspectRatio="none" aria-hidden="true">
        <circle cx="-150" cy="360" r="285" className="service-decoration__line" />
        <circle cx="-120" cy="690" r="390" className="service-decoration__line" />
      </svg>

      <aside className="service-panel__index" aria-label={`Serviço ${formattedServiceIndex}`} data-stagger-item>
        <strong>{formattedServiceIndex}</strong>
        <div className="service-panel__index-marker" aria-hidden="true">
          <i />
          <span>Serviço</span>
        </div>
      </aside>

      <figure className="service-panel__media" data-stagger-item>
        <img
          src={service.image.src}
          srcSet={service.image.srcSet}
          sizes="(min-width: 1200px) 30vw, (min-width: 760px) 42vw, 100vw"
          width={service.image.width}
          height={service.image.height}
          alt={service.image.alt}
          loading={panelIndex === 0 ? "eager" : "lazy"}
          data-parallax-image
        />
      </figure>

      <div className="service-panel__content">
        <div className="service-panel__intro">
          <div className="service-panel__label" data-stagger-item>
            <span>Serviço</span>
            <i aria-hidden="true" />
          </div>

          <h2 data-stagger-item>{service.title}</h2>
          <i className="service-panel__title-line" aria-hidden="true" data-stagger-item />
          <p data-stagger-item>{service.shortDescription}</p>
          <a className="service-panel__budget-link" href={`/contato?assunto=${encodeURIComponent(budgetSubject)}`} data-stagger-item>
            Fazer orçamento
          </a>
        </div>

        <div className="service-panel__about" data-stagger-item>
          <div className="service-panel__label">
            <span>Sobre o serviço</span>
            <i aria-hidden="true" />
          </div>

          {service.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="service-panel__divider" aria-hidden="true" data-stagger-item />

        <div className="service-panel__activities" data-stagger-item>
          <div className="service-panel__label">
            <span>Atuação</span>
            <i aria-hidden="true" />
          </div>

          {service.activitySections.map((activitySection, activitySectionIndex) => (
            <div className="service-panel__activity-section" key={`${service.id}-activity-section-${activitySectionIndex}`}>
              {activitySection.title ? <h3>{activitySection.title}</h3> : null}

              {hasPreferredActivityColumn(activitySection) ? (
                <div className="service-panel__activity-columns">
                  {(["left", "right"] as const).map((preferredColumn) => (
                    <ul key={preferredColumn}>
                      {getActivityItemsByColumn(activitySection, preferredColumn).map((activity) => (
                        <li className={getServiceActivityItemClassName(activity)} key={activity.text}>
                          <span aria-hidden="true" />
                          <p>{activity.text}</p>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              ) : (
                <ul>
                  {activitySection.items.map((activity) => (
                    <li className={getServiceActivityItemClassName(activity)} key={activity.text}>
                      <span aria-hidden="true" />
                      <p>{activity.text}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

      </div>
    </article>
  );
}

/**
 * Renderiza a pagina editorial com todos os servicos detalhados.
 */
export default function ServicesPage() {
  return (
    <>
      <ScrollAnimations />
      <ServicePanelOverlayController />
      <SiteHeader />
      <main className="services-page">
        <ServicesPageHero />

        <section className="services-stack" aria-label="Serviços detalhados">
          {services.map((service, panelIndex) => (
            <ServicePanel key={service.id} service={service} panelIndex={panelIndex} />
          ))}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
