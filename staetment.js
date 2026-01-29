

document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  // PARA CADA section-frase (si tienes más de una, todas funcionan)
  gsap.utils.toArray(".section-frase").forEach((section) => {
    const titles = [
      section.querySelector(".title-oben"),
      section.querySelector(".title-middle"),
      section.querySelector(".title-down"),
    ].filter(Boolean);

    if (!titles.length) return;

    gsap.set(titles, { y: 28, opacity: 0 });

    gsap.timeline({
      defaults: { duration: 0.6, ease: "power2.out" },
      scrollTrigger: {
        trigger: section,
        start: "top 40%",          // empieza más tarde (ajusta)
        end: "bottom 30%",
        toggleActions: "play reverse play reverse",
        // markers: true,
      }
    })
    .to(titles, { y: 0, opacity: 1, stagger: 0.18 });
  });

  ScrollTrigger.refresh();
});

