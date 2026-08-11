"use client";

import { useEffect, useState } from "react";
import type { ServiceItem } from "@/app/data/site-content";

type ServiceNavigationItem = Pick<ServiceItem, "slug" | "index" | "title">;

interface ServicesDetailNavigationProps {
  services: ServiceNavigationItem[];
}

/**
 * Observa as seções de serviço e destaca o item ativo no menu lateral.
 */
export function ServicesDetailNavigation({ services }: ServicesDetailNavigationProps) {
  const [activeServiceSlug, setActiveServiceSlug] = useState(services[0]?.slug ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);

        if (visibleEntry) {
          setActiveServiceSlug(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: 0,
      },
    );

    services.forEach((service) => {
      const serviceSection = document.getElementById(service.slug);

      if (serviceSection) {
        observer.observe(serviceSection);
      }
    });

    return () => observer.disconnect();
  }, [services]);

  return (
    <nav className="services-detail-nav" aria-label="Serviços detalhados">
      {services.map((service) => (
        <a
          className={activeServiceSlug === service.slug ? "is-active" : ""}
          href={`#${service.slug}`}
          key={service.slug}
        >
          <span>{service.index}</span>
          {service.title}
        </a>
      ))}
    </nav>
  );
}
