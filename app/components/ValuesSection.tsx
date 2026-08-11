import { companyValues } from "@/app/data/site-content";

/**
 * Renderiza os valores em blocos editoriais alternados.
 */
export function ValuesSection() {
  return (
    <section id="valores" className="values-section" aria-label="Valores da Consult">
      <span className="values-background-word" aria-hidden="true">
        Consult
      </span>
      <div className="values-list">
        {companyValues.map((companyValue, valueIndex) => (
          <article
            className={`value-item ${valueIndex % 2 === 1 ? "value-item--right" : ""}`}
            key={companyValue.id}
            data-lateral-reveal={valueIndex % 2 === 1 ? "right" : "left"}
          >
            <div className="value-content">
              <div className="value-title-row">
                <span className="value-line" aria-hidden="true" data-lateral-line />
                <span className="value-index" data-lateral-item>
                  {companyValue.index}
                </span>
                <h3 data-lateral-item>
                  {companyValue.titlePrefix && `${companyValue.titlePrefix} `}
                  <strong>{companyValue.highlight}</strong>
                </h3>
              </div>
              <p data-lateral-item>{companyValue.description}</p>
            </div>

            <div className="value-illustration" data-lateral-visual>
              <img src={companyValue.image.src} alt={companyValue.image.alt} loading="lazy" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
