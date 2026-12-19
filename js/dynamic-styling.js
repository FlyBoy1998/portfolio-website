const navbar = document.querySelector(".navbar");
const navbarHeight = navbar.getBoundingClientRect().height;
const sections = document.querySelectorAll(
  "#home-section, #resume-section, #projects-section, #contact-section",
);
const navLinks = document.querySelectorAll(
  ".navbar__links--link, .mobile-nav__links--link",
);

function isMobileViewport() {
  return window.matchMedia("(max-width: 992px) and (pointer: coarse)").matches;
}

function isLandscape() {
  return window.matchMedia("(orientation: landscape)").matches;
}

function setHeaderPadding() {
  const header = document.querySelector("header");

  if (isMobileViewport() && isLandscape()) {
    header.style.paddingTop = `${navbarHeight}px`;
    header.style.paddingBottom = `${navbarHeight}px`;
  } else {
    header.style.paddingTop = "0px";
    header.style.paddingBottom = "0px";
  }
}

function navbarScrollStyling() {
  if (window.scrollY > 0) {
    navbar.classList.add("navbar-scroll");
  } else {
    navbar.classList.remove("navbar-scroll");
  }
}

function setSectionsPadding() {
  sections.forEach((section) => {
    section.style.paddingTop = `${navbarHeight}px`;
    section.style.paddingBottom = `${navbarHeight}px`;
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    const visibleSections = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

    if (!visibleSections.length) return;

    const activeSectionId = visibleSections[0].target.id;

    navLinks.forEach((navLink) => {
      const targetId = navLink.getAttribute("href").slice(1);

      navLink.classList.toggle("active", activeSectionId === targetId);
    });
  },
  {
    root: null,
    rootMargin: `-${navbar.offsetHeight}px 0px -20% 0px`,
    threshold: [0, 0.25, 0.5, 0.75, 1],
  },
);

sections.forEach((section) => observer.observe(section));

["DOMContentLoaded", "resize", "orientationchange"].forEach((event) =>
  window.addEventListener(event, setHeaderPadding),
);
window.addEventListener("scroll", navbarScrollStyling);
setSectionsPadding();
