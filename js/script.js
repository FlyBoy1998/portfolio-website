const page = document.body.dataset.page;
const hamburgerBtn = document.getElementById("hamburger-btn");
const mobileNav = document.getElementById("mobile-nav");
const mobileNavCloseBtn = document.querySelector(".mobile-nav__close-btn");
const mobileNavListItems = document.querySelectorAll(".mobile-nav__links li");
const mobileNavLinks = document.querySelectorAll(".mobile-nav__links--link");

function addFadeLeftAnimation() {
  let animationDelay = 0.2;

  mobileNavListItems.forEach((link) => {
    link.classList.add("fade-left");
    link.style.animation = `fadeLeft 0.6s ease-out ${animationDelay}s 1 normal forwards running`;
    animationDelay += 0.2;
  });
}

function removeFadeLeftAnimation() {
  mobileNavListItems.forEach((link) => (link.style.animation = ""));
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

function setTippyProps({ element, theme = "primary", content }) {
  tippy(element, {
    content,
    placement: "bottom",
    animation: "shift-toward",
    theme,
  });
}

function setTippyTooltips() {
  const githubLink = document.querySelector(".hero__cta-buttons--github");
  const linkedInLink = document.querySelector(".hero__cta-buttons--linked-in");
  setTippyProps({ element: githubLink, content: "GitHub" });
  setTippyProps({ element: linkedInLink, content: "LinkedIn" });
}

mobileNavLinks.forEach((link) => link.addEventListener("click", hideMobileNav));

hamburgerBtn.addEventListener("click", displayMobileNav);
mobileNavCloseBtn.addEventListener("click", hideMobileNav);
setTippyTooltips();
