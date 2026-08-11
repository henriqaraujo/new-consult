"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const motionEase = "power3.out";
const revealDuration = 1.25;
const staggerDuration = 1.12;
const lateralTextDuration = 1.28;
const lateralLineDuration = 1.08;
const lateralVisualDuration = 1.24;
const aboutTitleDuration = 1.36;
const aboutTextDuration = 1.12;
const aboutImageDuration = 1.32;
const subtleStagger = 0.1;

/**
 * Registra animações de entrada, parallax e transições vinculadas ao scroll.
 */
export function ScrollAnimations() {
  useEffect(() => {
    const shouldReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobileViewport = window.matchMedia("(max-width: 900px)").matches;

    if (shouldReduceMotion) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const animationContext = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: isMobileViewport ? 22 : 56 },
          {
            autoAlpha: 1,
            y: 0,
            duration: isMobileViewport ? 0.85 : revealDuration,
            ease: motionEase,
            scrollTrigger: {
              trigger: element,
              start: "top 82%",
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((container) => {
        const staggerItems = container.querySelectorAll("[data-stagger-item]");

        gsap.fromTo(
          staggerItems,
          { autoAlpha: 0, y: isMobileViewport ? 20 : 42 },
          {
            autoAlpha: 1,
            y: 0,
            duration: isMobileViewport ? 0.85 : staggerDuration,
            ease: motionEase,
            stagger: subtleStagger,
            scrollTrigger: {
              trigger: container,
              start: "top 78%",
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-lateral-reveal]").forEach((container) => {
        const lateralItems = container.querySelectorAll("[data-lateral-item]");
        const lateralLine = container.querySelector("[data-lateral-line]");
        const lateralVisual = container.querySelector("[data-lateral-visual]");
        const revealDirection = container.dataset.lateralReveal;
        const lateralDistance = isMobileViewport ? 18 : 40;
        const initialX = revealDirection === "right" ? lateralDistance : -lateralDistance;
        const initialVisualX = revealDirection === "right" ? -lateralDistance : lateralDistance;
        const lineTransformOrigin = revealDirection === "right" ? "right center" : "left center";
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: "top 82%",
            once: true,
          },
        });

        if (lateralLine) {
          timeline.fromTo(
            lateralLine,
            { scaleX: 0, transformOrigin: lineTransformOrigin },
            { scaleX: 1, duration: lateralLineDuration, ease: motionEase },
            0,
          );
        }

        timeline.fromTo(
          lateralItems,
          { autoAlpha: 0, x: initialX },
          {
            autoAlpha: 1,
            x: 0,
            duration: isMobileViewport ? 0.9 : lateralTextDuration,
            ease: motionEase,
            stagger: subtleStagger,
          },
          0.04,
        );

        if (lateralVisual) {
          timeline.fromTo(
            lateralVisual,
            { autoAlpha: 0, x: initialVisualX, y: 10 },
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              duration: isMobileViewport ? 0.9 : lateralVisualDuration,
              ease: motionEase,
            },
            0.14,
          );
        }
      });

      gsap.utils.toArray<HTMLElement>("[data-about-sequence]").forEach((container) => {
        const aboutItems = container.querySelectorAll("[data-about-item]");
        const titleElement = container.querySelector("[data-about-title]");

        if (titleElement) {
          gsap.fromTo(
            titleElement,
            { yPercent: 108 },
            {
              yPercent: 0,
              duration: aboutTitleDuration,
              ease: motionEase,
              scrollTrigger: {
                trigger: container,
                start: "top 76%",
              },
            },
          );
        }

        gsap.fromTo(
          aboutItems,
          { autoAlpha: 0, y: isMobileViewport ? 20 : 30 },
          {
            autoAlpha: 1,
            y: 0,
            duration: isMobileViewport ? 0.85 : aboutTextDuration,
            ease: motionEase,
            stagger: subtleStagger,
            scrollTrigger: {
              trigger: container,
              start: "top 78%",
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-about-image-reveal]").forEach((imageWrapper) => {
        const image = imageWrapper.querySelector("img");

        if (!image) {
          return;
        }

        gsap.fromTo(
          imageWrapper,
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            duration: aboutImageDuration,
            ease: motionEase,
            scrollTrigger: {
              trigger: imageWrapper,
              start: "top 78%",
            },
          },
        );

        gsap.fromTo(
          image,
          { scale: 1.03, yPercent: 1 },
          {
            scale: 1,
            yPercent: 0,
            duration: aboutImageDuration,
            ease: motionEase,
            scrollTrigger: {
              trigger: imageWrapper,
              start: "top 78%",
            },
          },
        );

        if (!isMobileViewport) {
          gsap.to(image, {
            yPercent: -4,
            ease: "none",
            scrollTrigger: {
              trigger: imageWrapper,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9,
            },
          });
        }
      });

      if (!isMobileViewport) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: ".hero-section",
              start: "top top",
              end: "bottom top",
              scrub: 0.85,
            },
          })
          .to(".hero-media", { scale: 1.04, yPercent: 5, ease: "none" }, 0)
          .to(".hero-title", { autoAlpha: 0, yPercent: -12, ease: "none" }, 0)
          .to(".hero-copy", { autoAlpha: 0, yPercent: -8, ease: "none" }, 0);
      }

      gsap.utils.toArray<HTMLElement>("[data-parallax-image]").forEach((image) => {
        if (isMobileViewport) {
          return;
        }

        gsap.to(image, {
          yPercent: -8,
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: image.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      });
    });

    return () => animationContext.revert();
  }, []);

  return null;
}
