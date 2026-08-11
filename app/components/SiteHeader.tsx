"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { navigationLinks } from "@/app/data/site-content";

const fullscreenMenuId = "site-fullscreen-navigation";
const homeSectionIds = ["a-consult", "valores", "servicos"];
const blueLogoPath = "/logos/logo_azul.png";
const whiteLogoPath = "/logos/logo_branco.png";
const focusableSelector = "a[href], button:not([disabled])";

/**
 * Controla navegacao fixa, menu fullscreen e destaque da pagina/secao atual.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const wasMenuOpenRef = useRef(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHomeDarkSectionHeader, setIsHomeDarkSectionHeader] = useState(false);
  const [isServicesHeroSectionHeader, setIsServicesHeroSectionHeader] = useState(false);
  const [activeHomeSectionId, setActiveHomeSectionId] = useState(homeSectionIds[0]);
  const isServicesHeroHeader = pathname.startsWith("/servicos") && isServicesHeroSectionHeader && !isMenuOpen;
  const shouldUseWhiteLogo = isServicesHeroHeader || (pathname === "/" && isHomeDarkSectionHeader && !isMenuOpen);
  const headerLogoPath = shouldUseWhiteLogo ? whiteLogoPath : blueLogoPath;
  const headerLogoAlt = shouldUseWhiteLogo ? "Consult Assessoria em branco" : "Consult Assessoria em azul";
  const headerLogoVariantClass = shouldUseWhiteLogo ? "site-logo__image--white" : "site-logo__image--blue";

  /**
   * Retorna a posição vertical usada para verificar qual seção está abaixo do header.
   */
  const getHeaderMiddlePosition = useCallback(() => {
    return Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-height")) / 2;
  }, []);

  /**
   * Verifica se a linha central do header está sobre o CTA final ou rodapé da home.
   */
  const isHeaderOverHomeDarkSection = useCallback(() => {
    if (pathname !== "/") {
      return false;
    }

    const darkSectionElements = Array.from(document.querySelectorAll<HTMLElement>(".final-cta, .site-footer"));
    const headerMiddlePosition = getHeaderMiddlePosition();

    return darkSectionElements.some((sectionElement) => {
      const sectionBounds = sectionElement.getBoundingClientRect();

      return sectionBounds.top <= headerMiddlePosition && sectionBounds.bottom >= headerMiddlePosition;
    });
  }, [getHeaderMiddlePosition, pathname]);

  /**
   * Verifica se a linha central do header ainda está sobre o hero da página de serviços.
   */
  const isHeaderOverServicesHero = useCallback(() => {
    if (!pathname.startsWith("/servicos")) {
      return false;
    }

    const servicesHeroElement = document.querySelector<HTMLElement>(".services-page-hero");

    if (!servicesHeroElement) {
      return false;
    }

    const heroBounds = servicesHeroElement.getBoundingClientRect();
    const headerMiddlePosition = getHeaderMiddlePosition();

    return heroBounds.top <= headerMiddlePosition && heroBounds.bottom >= headerMiddlePosition;
  }, [getHeaderMiddlePosition, pathname]);

  useEffect(() => {
    /**
     * Atualiza a aparência do header conforme a rolagem e a área escura da home.
     */
    function updateHeaderState() {
      setIsScrolled(window.scrollY > 24);
      setIsHomeDarkSectionHeader(isHeaderOverHomeDarkSection());
      setIsServicesHeroSectionHeader(isHeaderOverServicesHero());
    }

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
    window.addEventListener("resize", updateHeaderState);

    return () => {
      window.removeEventListener("scroll", updateHeaderState);
      window.removeEventListener("resize", updateHeaderState);
    };
  }, [isHeaderOverHomeDarkSection, isHeaderOverServicesHero]);

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((firstEntry, secondEntry) => secondEntry.intersectionRatio - firstEntry.intersectionRatio)[0];

        if (visibleEntry) {
          setActiveHomeSectionId(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.15, 0.35, 0.6],
      },
    );

    homeSectionIds.forEach((sectionId) => {
      const sectionElement = document.getElementById(sectionId);

      if (sectionElement) {
        sectionObserver.observe(sectionElement);
      }
    });

    return () => sectionObserver.disconnect();
  }, [pathname]);

  useEffect(() => {
    closeMenu();
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("body--menu-open", isMenuOpen);

    if (isMenuOpen) {
      menuPanelRef.current?.focus();
    } else if (wasMenuOpenRef.current) {
      menuButtonRef.current?.focus();
    }

    wasMenuOpenRef.current = isMenuOpen;

    return () => document.body.classList.remove("body--menu-open");
  }, [isMenuOpen]);

  useEffect(() => {
    /**
     * Fecha o menu pelo ESC e mantem o foco dentro da navegacao aberta.
     */
    function handleMenuKeyboard(event: KeyboardEvent) {
      if (!isMenuOpen) {
        return;
      }

      if (event.key === "Escape") {
        closeMenu();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusableElements = Array.from(
        menuPanelRef.current?.querySelectorAll<HTMLElement>(focusableSelector) ?? [],
      );
      const firstFocusableElement = focusableElements[0];
      const lastFocusableElement = focusableElements[focusableElements.length - 1];

      if (!firstFocusableElement || !lastFocusableElement) {
        return;
      }

      if (event.shiftKey && document.activeElement === firstFocusableElement) {
        event.preventDefault();
        lastFocusableElement.focus();
      }

      if (!event.shiftKey && document.activeElement === lastFocusableElement) {
        event.preventDefault();
        firstFocusableElement.focus();
      }
    }

    document.addEventListener("keydown", handleMenuKeyboard);

    return () => document.removeEventListener("keydown", handleMenuKeyboard);
  }, [isMenuOpen]);

  /**
   * Abre o menu fullscreen.
   */
  function openMenu() {
    setIsMenuOpen(true);
  }

  /**
   * Fecha o menu fullscreen.
   */
  function closeMenu() {
    setIsMenuOpen(false);
  }

  /**
   * Alterna entre os estados aberto e fechado do menu.
   */
  function toggleMenu() {
    if (isMenuOpen) {
      closeMenu();
      return;
    }

    openMenu();
  }

  /**
   * Identifica se o link corresponde a rota atual ou a secao visivel da home.
   */
  function isNavigationLinkActive(linkHref: string) {
    if (pathname === "/contato") {
      return linkHref === "/contato";
    }

    if (pathname.startsWith("/servicos")) {
      return linkHref === "/servicos";
    }

    if (pathname === "/") {
      return linkHref === `/#${activeHomeSectionId}`;
    }

    return false;
  }

  return (
    <header
      className={`site-header ${isScrolled ? "site-header--scrolled" : ""} ${
        isServicesHeroHeader ? "site-header--services-hero" : ""
      } ${
        shouldUseWhiteLogo ? "site-header--dark-section" : ""
      }`}
    >
      <Link className="site-logo" href="/" aria-label="Página inicial da Consult">
        <img
          className={`site-logo__image ${headerLogoVariantClass}`}
          src={headerLogoPath}
          width="379"
          height="132"
          alt={headerLogoAlt}
        />
      </Link>

      <button
        ref={menuButtonRef}
        className={`menu-toggle ${isMenuOpen ? "menu-toggle--open" : ""}`}
        type="button"
        aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={isMenuOpen}
        aria-controls={fullscreenMenuId}
        onClick={toggleMenu}
      >
        <span />
        <span />
      </button>

      <div
        ref={menuPanelRef}
        id={fullscreenMenuId}
        className={`fullscreen-menu ${isMenuOpen ? "fullscreen-menu--open" : ""}`}
        aria-hidden={!isMenuOpen}
        tabIndex={isMenuOpen ? 0 : -1}
      >
        <div className="fullscreen-menu__top">
          <Link
            className="site-logo"
            href="/"
            aria-label="Página inicial da Consult"
            tabIndex={isMenuOpen ? 0 : -1}
            onClick={closeMenu}
          >
            <img
              className="site-logo__image site-logo__image--blue"
              src={blueLogoPath}
              width="333"
              height="100"
              alt="Consult Assessoria em azul"
            />
          </Link>
        </div>

        <nav className="fullscreen-menu__nav" aria-label="Navegação principal">
          {navigationLinks.map((link) => {
            const isActive = isNavigationLinkActive(link.href);

            return (
              <a
                aria-current={isActive ? "page" : undefined}
                className={isActive ? "nav-link--active" : ""}
                key={link.href}
                href={link.href}
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={closeMenu}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
