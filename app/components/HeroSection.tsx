import { heroImage } from "@/app/data/site-content";

/**
 * Apresenta a primeira dobra com fotografia editorial em movimento e mensagem institucional.
 */
export function HeroSection() {
  return (
    <section id="top" className="hero-section" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        <img
          src={heroImage.src}
          srcSet={heroImage.srcSet}
          sizes="100vw"
          width={heroImage.width}
          height={heroImage.height}
          alt=""
          fetchPriority="high"
        />
      </div>

      <div className="hero-overlay" />

      <div className="hero-content">
        <h1 id="hero-title" className="hero-title">
          Consult
          <span>Assessoria</span>
        </h1>
      </div>

      <a className="scroll-indicator hero-copy" href="#a-consult">
        Explore ↓
      </a>
    </section>
  );
}
