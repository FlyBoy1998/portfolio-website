import { skills } from "./constants/data.js";

const resumeSubtextHighlight = document.querySelector(
  ".resume__intro--subtext--highlight",
);
const tabButtons = document.querySelectorAll(
  ".resume__skills--tab-buttons button",
);
const tabContent = document.querySelectorAll(".tab-content__tab");
const skillsTabIcons = document.querySelector(".resume__skills--tabs");

const typed = new Typed(resumeSubtextHighlight, {
  strings: [
    "dedicated worker.",
    "reliable teammate.",
    "focused problem-solver.",
    "detail-oriented developer.",
  ],
  startDelay: 1000,
  typeSpeed: 60,
  backSpeed: 25,
  backDelay: 1400,
  showCursor: true,
  loop: true,
  loopCount: Infinity,
});

function renderSkills(category = "all-skills") {
  skillsTabIcons.innerHTML = "";

  const filteredSkills =
    category === "all-skills"
      ? skills
      : skills.filter((skill) => skill.category === category);
  const markup = filteredSkills
    .map((skill) => {
      return `
      <div class="skill d-flex flex-column justify-content-center align-items-center">
        <div class="skill__icon-wrapper rounded-3">
          <img
            src=${skill.imageSrc}
            class="w-100 h-100 object-fit-cover"
            alt="${skill.name} Icon"
          />
        </div>
        <p class="skill__name fs-6">${skill.name}</p>
      </div>`;
    })
    .join("");

  skillsTabIcons.insertAdjacentHTML("afterbegin", markup);
}

function selectResumeTab() {
  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const buttonTab = button.dataset.skillsTabButton;
      renderSkills(buttonTab);

      tabButtons.forEach((tabBtn) => {
        tabBtn.classList.remove("active");
      });
      button.classList.add("active");

      tabContent.forEach((tab) => {
        tab.classList.remove("active");
        document.getElementById(buttonTab).classList.add("active");
      });
    });
  });
}

selectResumeTab();
renderSkills();
