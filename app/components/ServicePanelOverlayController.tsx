"use client";

import { useEffect } from "react";

const maximumOverlayOpacity = 0.22;
const desktopOverlayMediaQuery = "(min-width: 901px)";

/**
 * Calcula o top sticky necessario para paineis maiores que a viewport.
 */
function getPanelStickyTop(panel: HTMLElement, viewportHeight: number) {
  const panelHeight = panel.offsetHeight;

  if (panelHeight <= viewportHeight) {
    return 0;
  }

  return viewportHeight - panelHeight;
}

/**
 * Calcula o escurecimento progressivo do painel anterior durante a sobreposicao.
 */
export function ServicePanelOverlayController() {
  useEffect(() => {
    const mediaQueryList = window.matchMedia(desktopOverlayMediaQuery);
    let animationFrameId = 0;
    let isFrameScheduled = false;

    /**
     * Atualiza as variaveis CSS usadas pelo sticky e overlay dos paineis de servico.
     */
    function updatePanelLayoutVariables() {
      isFrameScheduled = false;

      const servicePanels = Array.from(document.querySelectorAll<HTMLElement>(".service-panel"));
      const viewportHeight = window.innerHeight;

      servicePanels.forEach((panel) => {
        panel.style.setProperty("--panel-overlay-opacity", "0");
        panel.style.setProperty("--panel-sticky-top", `${getPanelStickyTop(panel, viewportHeight)}px`);
      });

      if (!mediaQueryList.matches) {
        return;
      }

      servicePanels.forEach((panel, panelIndex) => {
        const nextPanel = servicePanels[panelIndex + 1];

        if (!nextPanel) {
          return;
        }

        const nextPanelTop = nextPanel.getBoundingClientRect().top;
        const overlapProgress = Math.min(Math.max((viewportHeight - nextPanelTop) / viewportHeight, 0), 1);
        const overlayOpacity = overlapProgress * maximumOverlayOpacity;

        panel.style.setProperty("--panel-overlay-opacity", overlayOpacity.toFixed(3));
      });
    }

    /**
     * Agenda o calculo do overlay para o proximo frame disponivel.
     */
    function schedulePanelOverlayUpdate() {
      if (isFrameScheduled) {
        return;
      }

      isFrameScheduled = true;
      animationFrameId = window.requestAnimationFrame(updatePanelLayoutVariables);
    }

    updatePanelLayoutVariables();
    window.addEventListener("scroll", schedulePanelOverlayUpdate, { passive: true });
    window.addEventListener("resize", schedulePanelOverlayUpdate);
    mediaQueryList.addEventListener("change", schedulePanelOverlayUpdate);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("scroll", schedulePanelOverlayUpdate);
      window.removeEventListener("resize", schedulePanelOverlayUpdate);
      mediaQueryList.removeEventListener("change", schedulePanelOverlayUpdate);
    };
  }, []);

  return null;
}
