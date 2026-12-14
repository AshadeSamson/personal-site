function initializeCarousel() {
  let e = document.querySelector(".projects-container"),
    l = EmblaCarousel(e, { loop: !0 }),
    t = document.querySelector(".project-view"),
    n = t.querySelector(".prev"),
    i = t.querySelector(".next");
  (n.addEventListener("click", l.scrollPrev, !1),
    i.addEventListener("click", l.scrollNext, !1));
}
const scrollElements = document.querySelectorAll(".js-scroll"),
  elementInView = (e, l = 1) => {
    let t = e.getBoundingClientRect().top;
    return (
      t <= (window.innerHeight || document.documentElement.clientHeight) / l
    );
  },
  elementOutofView = (e) => {
    let l = e.getBoundingClientRect().top;
    return l > (window.innerHeight || document.documentElement.clientHeight);
  },
  displayScrollElement = (e) => {
    e.classList.add("scrolled");
  },
  hideScrollElement = (e) => {
    e.classList.remove("scrolled");
  },
  handleScrollAnimation = () => {
    scrollElements.forEach((e) => {
      elementInView(e, 1.25) && displayScrollElement(e);
    });
  };
let scrollTicking = !1;
(window.addEventListener("scroll", () => {
  scrollTicking ||
    (window.requestAnimationFrame(() => {
      (handleScrollAnimation(), (scrollTicking = !1));
    }),
    (scrollTicking = !0));
}),
  handleScrollAnimation());
