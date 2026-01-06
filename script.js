window.onbeforeunload = function () {
  window.scrollTo(0, 0);
};

document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger, SplitText);

  // LENIS
  const lenis = new Lenis({
    smooth: true,
  });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  const textElements = document.querySelectorAll(".col-3 h2, .col-3 p");
  textElements.forEach((el) => {
    const split = new SplitText(el, {
      type: "lines",
      linesClass: "line",
    });

    split.lines.forEach((line) => {
      line.innerHTML = `<span>${line.textContent}</span>`;
    });
  });

  gsap.set(".col-3 .col-content-wrapper .line span", {
    y: "0%",
  });
  gsap.set(".col-3 .col-content-wrapper-2 .line span", {
    y: "-125%",
  });

  // Timeline
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".sticky-cols",
      start: "top top",
      end: "+=500%",
      pin: true,
      scrub: 1,
    },
  });

  // Step 1
  tl.to(".col-1", { opacity: 0, scale: 0.75 })
    .to(".col-2", { x: "0%" }, "<")
    .to(".col-3", { y: "0%" }, "<")
    .to(".col-img-1 img", { scale: 1.25 }, "<")
    .to(
      ".col-img-2",
      { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" },
      "<"
    )
    .to(".col-img-2 img", { scale: 1 }, "<");

  //Step 2
  tl.to(".col-2", { opacity: 0, scale: 0.75 })
    .to(".col-3", { x: "0%" }, "<")
    .to(".col-4", { y: "0%" }, "<")
    .to(".col-3 .col-content-wrapper .line span", { y: "-125%" }, "<")
    .to(".col-3 .col-content-wrapper-2 .line span", { y: "0%" }, "<0.2");
});
