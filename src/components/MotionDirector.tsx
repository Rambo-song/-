import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function MotionDirector() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 900px)",
      },
      ({ conditions }) => {
        if (!conditions?.motion) {
          gsap.set(".opening-curtain", { display: "none" });
          gsap.set(".reveal", { clearProps: "all" });
          return;
        }

        const context = gsap.context(() => {
          const opening = gsap.timeline({
            defaults: { ease: "expo.out" },
          });

          gsap.set(".opening-label", { autoAlpha: 0, y: 18 });
          gsap.set(".nav", { autoAlpha: 0, y: -34 });
          gsap.set(".hero-video", { scale: 1.13 });
          gsap.set(".hero-frame", { autoAlpha: 0, scale: 0.985 });
          gsap.set(".hero-kicker", { autoAlpha: 0, y: 26 });
          gsap.set(".hero h1", {
            clipPath: "inset(0 100% 0 0)",
            xPercent: -7,
            scaleX: 0.82,
            transformOrigin: "left center",
          });
          gsap.set(".hero-lead", { autoAlpha: 0, y: 34 });
          gsap.set(".hero-cta", { autoAlpha: 0, y: 28, scaleX: 0.86 });
          gsap.set(".hero-data > div", { autoAlpha: 0, y: 48 });
          gsap.set(".hero-bottom", { autoAlpha: 0, y: 22 });

          opening
            .to(".opening-label", {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
            })
            .to(".opening-label", {
              autoAlpha: 0,
              y: -12,
              duration: 0.42,
              ease: "power2.in",
            }, 0.8)
            .to(".opening-panel--left", {
              xPercent: -101,
              duration: 1.35,
              ease: "expo.inOut",
            }, 0.9)
            .to(".opening-panel--right", {
              xPercent: 101,
              duration: 1.35,
              ease: "expo.inOut",
            }, 0.9)
            .to(".hero-video", { scale: 1, duration: 2.35 }, 1.02)
            .to(".hero-frame", {
              autoAlpha: 1,
              scale: 1,
              duration: 1.25,
            }, 1.1)
            .to(".nav", {
              autoAlpha: 1,
              y: 0,
              duration: 1.15,
            }, 1.22)
            .to(".hero-kicker", {
              autoAlpha: 1,
              y: 0,
              duration: 1.05,
            }, 1.42)
            .to(".hero h1", {
              clipPath: "inset(0 0% 0 0)",
              xPercent: 0,
              scaleX: 1,
              duration: 1.65,
            }, 1.5)
            .to(".hero-lead", {
              autoAlpha: 1,
              y: 0,
              duration: 1.05,
            }, 1.88)
            .to(".hero-cta", {
              autoAlpha: 1,
              y: 0,
              scaleX: 1,
              duration: 1.05,
            }, 2.02)
            .to(".hero-data > div", {
              autoAlpha: 1,
              y: 0,
              duration: 1,
              stagger: 0.14,
            }, 2.12)
            .to(".hero-bottom", {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
            }, 2.3)
            .set(".opening-curtain", { display: "none" }, 2.38);

          gsap.utils
            .toArray<HTMLElement>(".section-label")
            .forEach((label) => {
              if (label.closest(".hero")) return;
              gsap.fromTo(
                label,
                { autoAlpha: 0, x: -70 },
                {
                  autoAlpha: 1,
                  x: 0,
                  duration: 1.15,
                  ease: "power4.out",
                  scrollTrigger: {
                    trigger: label,
                    start: "top 88%",
                    once: true,
                  },
                },
              );
            });

          gsap.utils
            .toArray<HTMLElement>(
              ".about h2, .section-head h2, .contact-section h2",
            )
            .forEach((heading) => {
              gsap.fromTo(
                heading,
                {
                  autoAlpha: 0,
                  clipPath: "inset(100% 0 0 0)",
                  yPercent: 42,
                  scaleX: 0.9,
                  transformOrigin: "left bottom",
                },
                {
                  autoAlpha: 1,
                  clipPath: "inset(0% 0 0 0)",
                  yPercent: 0,
                  scaleX: 1,
                  duration: 1.5,
                  ease: "expo.out",
                  scrollTrigger: {
                    trigger: heading,
                    start: "top 86%",
                    once: true,
                  },
                },
              );
            });

          gsap.fromTo(
            ".portrait-wrap",
            { clipPath: "inset(0 0 100% 0)", y: 80 },
            {
              clipPath: "inset(0 0 0% 0)",
              y: 0,
              duration: 1.55,
              ease: "expo.inOut",
              scrollTrigger: {
                trigger: ".about-layout",
                start: "top 82%",
                once: true,
              },
            },
          );
          gsap.fromTo(
            ".portrait-wrap img",
            { scale: 1.18, yPercent: -5 },
            {
              scale: 1.02,
              yPercent: 0,
              duration: 1.8,
              ease: "expo.out",
              scrollTrigger: {
                trigger: ".about-layout",
                start: "top 82%",
                once: true,
              },
            },
          );
          gsap.fromTo(
            ".about-copy .micro, .about-text > p, .contact-line > div",
            { autoAlpha: 0, y: 55 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 1.1,
              stagger: 0.13,
              ease: "power4.out",
              scrollTrigger: {
                trigger: ".about-copy",
                start: "top 74%",
                once: true,
              },
            },
          );

          const staggerGroups = [
            { trigger: ".stats", items: ".stats > div", y: 95, each: 0.14 },
            {
              trigger: ".timeline",
              items: ".experience-glow",
              y: 90,
              each: 0.2,
            },
            {
              trigger: ".strength-grid",
              items: ".strength-card",
              y: 110,
              each: 0.16,
            },
          ];
          staggerGroups.forEach(({ trigger, items, y, each }) => {
            gsap.fromTo(
              items,
              {
                autoAlpha: 0,
                y,
                clipPath: "inset(100% 0 0 0)",
              },
              {
                autoAlpha: 1,
                y: 0,
                clipPath: "inset(0% 0 0 0)",
                duration: 1.25,
                stagger: each,
                ease: "expo.out",
                scrollTrigger: {
                  trigger,
                  start: "top 84%",
                  once: true,
                },
              },
            );
          });

          gsap.utils
            .toArray<HTMLElement>(".project-card")
            .forEach((card) => {
              gsap.fromTo(
                card,
                {
                  autoAlpha: 0,
                  y: 130,
                  clipPath: "inset(0 0 100% 0)",
                  scale: 0.975,
                },
                {
                  autoAlpha: 1,
                  y: 0,
                  clipPath: "inset(0 0 0% 0)",
                  scale: 1,
                  duration: 1.55,
                  ease: "expo.inOut",
                  scrollTrigger: {
                    trigger: card,
                    start: "top 88%",
                    once: true,
                  },
                },
              );
              const image = card.querySelector<HTMLElement>(
                ":scope > img, .wechat-phone",
              );
              if (image) {
                gsap.fromTo(
                  image,
                  { scale: 1.1, yPercent: -4 },
                  {
                    scale: 1.02,
                    yPercent: 4,
                    ease: "none",
                    scrollTrigger: {
                      trigger: card,
                      start: "top bottom",
                      end: "bottom top",
                      scrub: 1.15,
                    },
                  },
                );
              }
              gsap.fromTo(
                card.querySelectorAll(
                  ".project-meta, .project-title > *, .wechat-project-copy > *",
                ),
                { autoAlpha: 0, y: 46 },
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 1,
                  stagger: 0.1,
                  ease: "power4.out",
                  scrollTrigger: {
                    trigger: card,
                    start: "top 72%",
                    once: true,
                  },
                },
              );
            });

          if (conditions.desktop) {
            gsap.to(".portrait-wrap img", {
              yPercent: 7,
              ease: "none",
              scrollTrigger: {
                trigger: ".about",
                start: "top bottom",
                end: "bottom top",
                scrub: 1.3,
              },
            });
          }

          gsap.fromTo(
            ".wechat-link, .contact-qr, .contact-footer",
            { autoAlpha: 0, y: 55 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 1.2,
              stagger: 0.18,
              ease: "power4.out",
              scrollTrigger: {
                trigger: ".contact-section",
                start: "top 54%",
                once: true,
              },
            },
          );

          gsap.delayedCall(0.5, () => ScrollTrigger.refresh());
        }, document.body);

        return () => context.revert();
      },
    );

    return () => mm.revert();
  }, []);

  return null;
}
