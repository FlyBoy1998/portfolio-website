const page = document.body.dataset.page;
const hamburgerBtn = document.getElementById("hamburger-btn");
const mobileNav = document.getElementById("mobile-nav");
const mobileNavCloseBtn = document.querySelector(".mobile-nav__close-btn");
const mobileNavLinks = document.querySelectorAll(".mobile-nav__links--link");

function addFadeLeftAnimation() {
  let animationDelay = 0.2;

  mobileNavLinks.forEach((link) => {
    link.classList.add("fade-left");
    link.style.animation = `fadeLeft 0.6s ease-out ${animationDelay}s 1 normal forwards running`;
    animationDelay += 0.2;
  });
}

function removeFadeLeftAnimation() {
  mobileNavLinks.forEach((link) => (link.style.animation = ""));
}

function displayMobileNav() {
  hamburgerBtn.setAttribute("aria-expanded", true);
  mobileNav.classList.add("active");
  addFadeLeftAnimation();
}

function hideMobileNav() {
  hamburgerBtn.setAttribute("aria-expanded", false);
  mobileNav.classList.remove("active");
  removeFadeLeftAnimation();
}

function setTippyProps(element, theme, content) {
  tippy(element, {
    content,
    placement: "bottom",
    animation: "shift-toward",
    theme,
  });
}

function setTippyTooltips() {
  if (page === "homepage") {
    const githubLink = document.querySelector(".hero__cta-buttons--github");
    const linkedInLink = document.querySelector(
      ".hero__cta-buttons--linked-in",
    );
    setTippyProps(githubLink, "primary", "GitHub");
    setTippyProps(linkedInLink, "primary", "LinkedIn");
  }

  if (page === "resume") {
    const skillsDetailsBtn = document.querySelector(
      ".scroller__skills-details-btn",
    );
    setTippyProps(skillsDetailsBtn, "secondary", "Skills Details");
  }

  if (page === "projects") {
    const projectsContainer = document.querySelector(".projects-container");
    projectsContainer.addEventListener("mouseover", (e) => {
      if (e.target.classList.contains("project__details--cta--live-version")) {
        const liveVersionLink = e.target;
        setTippyProps(liveVersionLink, "primary", "Live Version");
      }
      if (e.target.classList.contains("project__details--cta--source-code")) {
        const sourceCodeLink = e.target;
        setTippyProps(sourceCodeLink, "primary", "Source Code");
      }
      if (e.target.classList.contains("project__details--cta--info")) {
        const sourceCodeLink = e.target;
        setTippyProps(sourceCodeLink, "primary", "Project Info");
      }
    });
  }
}

hamburgerBtn.addEventListener("click", displayMobileNav);
mobileNavCloseBtn.addEventListener("click", hideMobileNav);
setTippyTooltips();
