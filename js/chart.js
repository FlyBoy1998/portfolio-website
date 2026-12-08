export function renderPerformancesChart(projectData, lighthouseLabels) {
  const selectedProjectLighthouseScores = projectData.lightHouseScores;

  const performanceChart = document.getElementById("performance-chart");
  const accessibilityChart = document.getElementById("accessibility-chart");
  const bestPracticesChart = document.getElementById("best-practices-chart");
  const seoChart = document.getElementById("seo-chart");

  [performanceChart, accessibilityChart, bestPracticesChart, seoChart].forEach(
    (canvas, index) => {
      if (!canvas || !selectedProjectLighthouseScores) return;

      new Chart(canvas, {
        type: "doughnut",
        data: {
          datasets: [
            {
              data: [
                selectedProjectLighthouseScores[index],
                100 - selectedProjectLighthouseScores[index],
              ],
              backgroundColor: [
                lighthouseLabels[index].color,
                "rgba(255, 255, 255, 0.08)",
              ],
              borderWidth: 0,
              borderRadius:
                selectedProjectLighthouseScores[index] === 100 ? 0 : 10,
              spacing: 0,
            },
          ],
        },

        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "82%",

          plugins: {
            legend: {
              display: false,
            },

            tooltip: {
              enabled: false,
            },
          },
        },
      });
    },
  );
}
