import { TRANSITION_API } from "../config";

const motion = matchMedia("(prefers-reduced-motion: no-preference)");
const mobile = matchMedia("(max-width: 959px)");
let cleanup: (() => void) | undefined;

function init() {
  cleanup?.();
  const nav = document.querySelector<HTMLElement>(".navigation");
  const links = document.querySelectorAll<HTMLElement>("[data-section]");
  const switches = document.querySelectorAll<HTMLAnchorElement>(".language-switch");
  const back = document.querySelector<HTMLButtonElement>(".back-top")!;
  const sections = document.querySelectorAll<HTMLElement>("#about, #experience, #skills");
  let current: string | undefined;

  function update() {
    back.hidden = window.scrollY < 480;
    if (!nav) return;
    let active = nav.dataset.page;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= innerHeight * .32) {
        active = section.id;
      }
    }
    if (active === current) return;
    current = active;
    const parent = mobile.matches && (active === "skills" || active === "about");
    for (const link of links) {
      if (link.dataset.section === (parent ? nav.dataset.page : active)) {
        link.setAttribute("aria-current", parent || active === nav.dataset.page ? "page" : "location");
      } else link.removeAttribute("aria-current");
    }
  }

  function syncHash() {
    // Only carry over anchors that exist in both translations.
    const hash = location.hash;
    for (const link of switches) {
      link.hash = Array.from(sections).some(section => '#' + section.id === hash) ? hash : "";
    }
    update();
  }

  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (isIntersecting) {
        target.classList.remove("waiting");
        observer.unobserve(target);
      }
    }
  }, { rootMargin: "0px 0px 40px" });
  if (motion.matches) {
    for (const element of document.querySelectorAll("[data-reveal]")) {
      if (element.getBoundingClientRect().top > innerHeight) {
        element.classList.add("waiting");
        observer.observe(element);
      }
    }
  }

  back.onclick = () => {
    window.scrollTo({ top: 0, behavior: motion.matches ? "smooth" : "instant" });
    document.querySelector<HTMLElement>("#main")?.focus({ preventScroll: true });
    if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
    syncHash();
  };
  const onResize = () => { current = undefined; update(); };
  syncHash();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", onResize);
  window.addEventListener("hashchange", syncHash);
  cleanup = () => {
    observer.disconnect();
    window.removeEventListener("scroll", update);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("hashchange", syncHash);
  };
}

if (TRANSITION_API) document.addEventListener("astro:page-load", init);
else init();
