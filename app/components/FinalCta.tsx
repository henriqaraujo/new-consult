import { finalCtaImage } from "@/app/data/site-content";

/**
 * Fecha a narrativa da página com imagem ampla e chamada para contato.
 */
export function FinalCta() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <img
        src={finalCtaImage.src}
        srcSet={finalCtaImage.srcSet}
        sizes="100vw"
        width={finalCtaImage.width}
        height={finalCtaImage.height}
        alt={finalCtaImage.alt}
        loading="lazy"
        data-parallax-image
      />
      <div className="final-cta__content" data-reveal>
        <h2 id="final-cta-title">Como podemos ajudar sua empresa?</h2>
        <a href="/contato">Entrar em contato →</a>
      </div>
    </section>
  );
}
