import { services } from "@/app/data/site-content";

const servicesShowcaseImage = {
  src: "/images/arvore_servicos.png",
  srcSet: "/images/arvore_servicos.png 1536w",
  width: 1536,
  height: 1024,
  alt: "Arte visual dos servicos da Consult com areas de atuacao ao redor do logo.",
};

const serviceIconBySlug: Record<string, string> = {
  "consultoria-contabil-e-auditoria": "/icons/consultoria contabil.png",
  "planejamento-tributario-e-fiscal": "/icons/planejamento.png",
  "recursos-humanos": "/icons/rh.png",
  "abertura-e-encerramento-de-empresas": "/icons/abertura_e_encerramento.png",
  "compensacao-de-impostos": "/icons/imposto.png",
};

/**
 * Apresenta os serviços em uma composição editorial com imagem sticky e lista vertical.
 */
export function ServicesShowcase() {
  return (
    <section id="servicos" className="services-showcase" aria-labelledby="services-title">
      <div className="services-sticky-heading">
        <h2 id="services-title">Serviços</h2>
        <p>
          Soluções estratégicas para apoiar empresas em decisões contábeis, fiscais, trabalhistas e
          societárias.
        </p>
        <figure className="services-sticky-visual">
          <img
            src={servicesShowcaseImage.src}
            srcSet={servicesShowcaseImage.srcSet}
            sizes="(min-width: 900px) 34vw, 100vw"
            width={servicesShowcaseImage.width}
            height={servicesShowcaseImage.height}
            alt={servicesShowcaseImage.alt}
            loading="lazy"
            data-parallax-image
          />
        </figure>
      </div>

      <div className="services-editorial-list">
        {services.map((service) => (
          <article className="service-editorial-item" key={service.id} data-stagger>
            <div className="service-title-row">
              <img
                className="service-title-icon"
                src={serviceIconBySlug[service.slug]}
                width="56"
                height="56"
                alt=""
                aria-hidden="true"
                data-stagger-item
              />
              <h3 data-stagger-item>{service.title}</h3>
            </div>
            <div className="service-editorial-copy">
              {service.description.map((paragraph) => (
                <p key={paragraph} data-stagger-item>
                  {paragraph}
                </p>
              ))}
            </div>
            <a className="service-detail-link" href={`/servicos#${service.slug}`} data-stagger-item>
              Mais detalhes &rarr;
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
