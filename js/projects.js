import { projectsData } from "./constants/data.js";
import renderPerformancesChart from "./chart.js";

const projectsContainer = document.querySelector(".projects__container");

function renderProjectsMarkup() {
  projectsContainer.innerHTML = "";

  const markup = projectsData
    .map((project) => {
      return `
      <div class="projects__container--item d-flex flex-column rounded-5" data-project-id=${project.id}>
        <div
          class="projects__container--item--image rounded-4 overflow-hidden"
        >
          <img
            src="./assets/images/${project.image}"
            class="w-100 h-100 object-fit-cover"
            alt=""
          />
        </div>
        <h3 class="projects__container--item--heading m-0">
          ${project.title}
        </h3>
        <div
          class="projects__container--item--links d-flex align-items-center mt-2"
        >
          <a
            href="${project.links.liveVersion}"
            class="d-flex justify-content-center align-items-center rounded-5 fs-6 fw-bold"
            target="_blank"
            rel="noopener"
            ><i
              class="fa-solid fa-arrow-up-right-from-square"
              aria-hidden="true"
            ></i>
            <span>Live Version</span></a
          >
          <a
            href="${project.links.sourceCode}"
            class="d-flex justify-content-center align-items-center rounded-5 fs-6 fw-bold"
            target="_blank"
            rel="noopener"
            ><i class="fa-brands fa-github" aria-hidden="true"></i>
            <span>GitHub</span></a
          >
          <button
            class="project-details-button rounded-5 fs-6 fw-bold"
            aria-label="Project details modal"
            ><i class="fa-solid fa-circle-info" aria-hidden="true"></i
          ></button>
        </div>
      </div>
    `;
    })
    .join("");

  projectsContainer.insertAdjacentHTML("afterbegin", markup);
}

function renderModalTechnologiesMarkup(technologies) {
  const markup = technologies
    .map((technology) => {
      return `
      <div class="d-flex flex-column align-items-center">
        <img src="./assets/images/${technology.technologyIcon}" class="w-100" alt="${technology.technologyName} Icon">
        <p class="text-center m-0">${technology.technologyName}</p>
      </div>
    `;
    })
    .join("");

  return markup;
}

function renderProjectDetailsModalMarkup() {
  const projectDetailsModal = new bootstrap.Modal(
    document.getElementById("project-details-modal"),
  );
  const projectDetailsModalContent = document.querySelector(".modal-content");

  projectsContainer.addEventListener("click", (e) => {
    if (e.target.closest(".project-details-button")) {
      projectDetailsModalContent.innerHTML = "";
      console.log(e.target);

      const projectDetailsBtn = e.target;
      const projectId =
        +projectDetailsBtn.closest("[data-project-id]").dataset.projectId;
      const projectDisplayed = projectsData[projectId - 1];

      const markup = `
        <div class="modal-header">
            <h1 class="modal-title display-6" id="project-details-modal-label">
              ${projectDisplayed.title}
            </h1>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close modal"></button>
          </div>
          <div class="modal-body project-modal">
            <section class="project-modal__details">
              <h2 class="project-modal__details--title">Details</h2>
              <p class="project-modal__details--description m-0">
                ${projectDisplayed.description}
              </p>
            </section>
            <section class="project-modal__technologies">
              <h2 class="project-modal__technologies--title">
                Technologies Used
              </h2>
              <div class="project-modal__technologies--icons d-flex flex-wrap">
                ${renderModalTechnologiesMarkup(projectDisplayed.technologies)}
              </div>
            </section>
            <section class="project-modal__mockups">
              <h2>Multi Device Mockups</h2>
              <img src="./assets/images/${
                projectDisplayed.mockups
              }" class="object-fit-cover" alt="${
                projectDisplayed.title
              } multi device mockups">
            </section>
            <section class="project-modal__performances">
              <h2>Lighthouse Audit Summary</h2>
              <canvas id="performances-chart"></canvas>
            </section>
            <section class="project-modal__cta-links d-flex flex-column flex-sm-row">
              <a href="${
                projectDisplayed.links.liveVersion
              }" class="project-modal__cta-links--live-version text-center" target="_blank" rel="noopener">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Version
              </a>
              <a href="${
                projectDisplayed.links.sourceCode
              }" class="project-modal__cta-links--source-code text-center" target="_blank" rel="noopener">
                <i class="fa-brands fa-github"></i> Source Code
              </a>
            </section>
          </div>
      `;

      projectDetailsModalContent.insertAdjacentHTML("afterbegin", markup);
      renderPerformancesChart(projectDisplayed);
      projectDetailsModal.show();
    }
  });
}

renderProjectDetailsModalMarkup();
renderProjectsMarkup();
