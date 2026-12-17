import { lighthouseLabels, projectsData } from "./constants/data.js";
import { renderPerformancesChart } from "./chart.js";

import { Dialog } from "./bootstrap.bundle.min.js";
import { getPaginationPages, pagination } from "./utils/pagination.js";

const projectsContainer = document.querySelector(".projects__container");
const paginationContainer = document.querySelector(".pagination");
const paginationPageButtons = document.querySelector(
  ".pagination__page-buttons",
);

let currentPage = 1;

function renderProjectsMarkup() {
  projectsContainer.innerHTML = "";
  const { currentData } = pagination(currentPage, projectsData);

  const markup = currentData
    .map((project) => {
      return `
      <div class="projects__container--item d-flex flex-column rounded-9" data-project-id=${project.id}>
        <div
          class="projects__container--item--image rounded-8 overflow-hidden"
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
            class="d-flex justify-content-center align-items-center rounded-9 fs-md fw-bold"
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
            class="d-flex justify-content-center align-items-center rounded-9 fs-md fw-bold"
            target="_blank"
            rel="noopener"
            ><i class="fa-brands fa-github" aria-hidden="true"></i>
            <span>GitHub</span></a
          >
          <button
            class="project-details-button rounded-9 fs-md fw-bold"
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

function setCurrentPage(selectedPage) {
  currentPage = selectedPage;
  renderPaginationMarkup();
  renderProjectsMarkup();
}

export function renderPaginationMarkup() {
  paginationPageButtons.innerHTML = "";

  const { totalPages } = pagination(currentPage, projectsData);
  const pages = getPaginationPages(totalPages, currentPage);

  const markup = pages
    .map((page) => {
      if (page === "...") {
        return `<span class='pagination__page-buttons--dots fw-bold'>...</span>`;
      }

      return `<button type='button' class='pagination__page-buttons--button fs-md fw-bold ${page === currentPage ? "active" : ""}' data-page=${page}>${page}</button>`;
    })
    .join("");

  paginationPageButtons.insertAdjacentHTML("afterbegin", markup);
}

function handlePageChange(e) {
  const button = e.target.closest("[data-page]");

  if (!button) return;

  setCurrentPage(Number(button.dataset.page));
}

function renderModalTechnologiesMarkup(technologies) {
  const markup = technologies
    .map((technology) => {
      return `
      <div class="d-flex flex-column align-items-center">
        <img src="./assets/images/${technology.technologyIcon}" class="w-100" alt="${technology.technologyName} Icon">
        <p class="text-center m-0 fs-md">${technology.technologyName}</p>
      </div>
    `;
    })
    .join("");

  return markup;
}

function renderProjectDetailsModalMarkup() {
  const projectDetailsDialog = new Dialog("#project-details-dialog");
  const projectDetailsModalContent = document.querySelector(".dialog-content");

  projectsContainer.addEventListener("click", (e) => {
    if (e.target.closest(".project-details-button")) {
      projectDetailsModalContent.innerHTML = "";

      const projectDetailsBtn = e.target;
      const projectId = Number(
        projectDetailsBtn.closest("[data-project-id]").dataset.projectId,
      );
      const selectedProject = projectsData.find(
        (project) => project.id === projectId,
      );

      const markup = `
          <div class="dialog-header d-flex justify-content-between align-items-center ">
            <h1 class="dialog-title fs-4xl" id="project-details-dialog-label">
              ${selectedProject.title}
            </h1>
            <button type="button" class="btn-close" data-bs-dismiss="dialog" aria-label="Close dialog"></button>
          </div>
          <div class="dialog-body">
            <section class="dialog-body__details">
              <h2 class="dialog-body__details--title mb-4">Details</h2>
              <p class="dialog-body__details--description m-0">
                ${selectedProject.description}
              </p>
            </section>
            <section class="dialog-body__technologies">
              <h2 class="dialog-body__technologies--title mb-4">
                Technologies Used
              </h2>
              <div class="dialog-body__technologies--icons d-flex flex-wrap">
                ${renderModalTechnologiesMarkup(selectedProject.technologies)}
              </div>
            </section>
            <section class="dialog-body__mockups d-flex flex-column">
              <h2 class='mb-4'>Multi Device Mockups</h2>
              <div class='w-100'>
                <img src="./assets/images/${
                  selectedProject.mockups
                }" class="w-100 h-100 object-fit-cover" alt="${
                  selectedProject.title
                } multi device mockups">
              </div>
            </section>
            <section class="dialog-body__performances">
              <h2 class='mb-4'>Lighthouse Audit Summary</h2>
              <div class='lighthouse'>
                <div class='lighthouse__item'>
                  <div class='lighthouse__chart position-relative d-flex align-items-center'>
                    <canvas id='performance-chart'></canvas>
                    <span class='lighthouse__score position-absolute d-flex justify-content-center align-items-center'>${selectedProject.lightHouseScores[0]}</span>
                  </div>
                  <h3 class='d-flex flex-column align-items-center mt-4 text-center fs-lg fw-bold'><i class="fa-solid fa-bolt-lightning" aria-hidden='true'></i> <span>Performance</span></h3>
                </div>
                <div class='lighthouse__item'>
                  <div class='lighthouse__chart position-relative d-flex align-items-center'>
                    <canvas id='accessibility-chart'></canvas>
                    <span class='lighthouse__score position-absolute d-flex justify-content-center align-items-center'>${selectedProject.lightHouseScores[1]}</span>
                  </div>
                  <h3 class='d-flex flex-column align-items-center mt-4 text-center fs-lg fw-bold'><i class="fa-solid fa-person" aria-hidden='true'></i> <span>Accessibility</span></h3>
                </div>
                <div class='lighthouse__item'>
                  <div class='lighthouse__chart position-relative d-flex align-items-center'>
                    <canvas id='best-practices-chart'></canvas>
                    <span class='lighthouse__score position-absolute d-flex justify-content-center align-items-center'>${selectedProject.lightHouseScores[2]}</span>
                  </div>
                  <h3 class='d-flex flex-column align-items-center mt-4 text-center fs-lg fw-bold'><i class="fa-solid fa-gauge-high" aria-hidden='true'></i> <span>Best Practices</span></h3>
                </div>
                <div class='lighthouse__item'>
                  <div class='lighthouse__chart position-relative d-flex align-items-center'>
                    <canvas id='seo-chart'></canvas>
                    <span class='lighthouse__score position-absolute d-flex justify-content-center align-items-center'>${selectedProject.lightHouseScores[3]}</span>
                  </div>
                  <h3 class='d-flex flex-column align-items-center mt-4 text-center fs-lg fw-bold'><i class="fa-solid fa-magnifying-glass" aria-hidden='true'></i> <span>SEO</span></h3>
                </div>
              </div>
            </section>
            <section class="dialog-body__cta-links d-flex flex-column sm:flex-row">
              <a href="${
                selectedProject.links.liveVersion
              }" class="dialog-body__cta-links--live-version text-center" target="_blank" rel="noopener">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Version
              </a>
              <a href="${
                selectedProject.links.sourceCode
              }" class="dialog-body__cta-links--source-code text-center" target="_blank" rel="noopener">
                <i class="fa-brands fa-github"></i> Source Code
              </a>
            </section>
          </div>
      `;

      projectDetailsModalContent.insertAdjacentHTML("afterbegin", markup);
      renderPerformancesChart(selectedProject, lighthouseLabels);
      projectDetailsDialog.show();
    }
  });
}

paginationContainer.addEventListener("click", handlePageChange);

renderProjectDetailsModalMarkup();
renderProjectsMarkup();
renderPaginationMarkup();
