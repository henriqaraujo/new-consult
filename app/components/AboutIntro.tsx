/**
 * Introduz a origem e o posicionamento institucional da Consult com composicao integrada.
 */
export function AboutIntro() {
  return (
    <section id="a-consult" className="about-section section-padding" aria-labelledby="about-title">
      <div className="about-copy" data-about-sequence>
        <div className="about-brand-mask" data-about-title-mask>
          <h2 id="about-title" className="about-brand" data-about-title>
            Consult
          </h2>
        </div>

        <span className="about-title-mark" aria-hidden="true" data-about-item />

        <p className="about-impact" data-about-item>
          simplificamos a complexidade para transformar experi&ecirc;ncia em <strong>resultado.</strong>
        </p>

        <div className="about-text" data-about-item>
          <p>
            A Consult surgiu para oferecer servi&ccedil;os de qualidade. A Consult Solu&ccedil;&otilde;es
            Empresariais transforma os conhecimentos e experi&ecirc;ncias acumulados ao longo dos anos,
            nas mais diversas &aacute;reas, em valor para os clientes, por meio de profissionais
            multidisciplinares.
          </p>
          <p>
            Somos pessoas com alto desempenho que ajudam a simplificar a complexidade apresentando
            solu&ccedil;&otilde;es claras para o benef&iacute;cio de nossos clientes.
          </p>
        </div>
      </div>

      <div className="about-photo" data-about-image-reveal>
        <img
          src="/images/notebook.png"
          width="1179"
          height="1334"
          alt="Ambiente corporativo com notebook exibindo indicadores financeiros e relat&oacute;rios."
          loading="lazy"
          data-about-parallax-image
        />
      </div>
    </section>
  );
}
