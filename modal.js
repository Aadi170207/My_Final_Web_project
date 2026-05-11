const modal = document.getElementById("projectModal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModal");

const projectCards = document.querySelectorAll(".project-card[data-project]");

const projectDetails = {
  todo: {
    title: "To-Do App",
    description:
      "A task management application built using HTML, CSS, and JavaScript. Tasks are saved using LocalStorage so data persists even after refresh.",
    features: [
      "Add & delete tasks",
      "LocalStorage support",
      "Responsive UI",
      "Clean and simple design"
    ],
    liveLink: "#",
    codeLink: "#"
  },

  portfolio: {
    title: "Portfolio Website",
    description:
      "A responsive multi-page portfolio website showcasing projects and skills, built with modern CSS and JavaScript.",
    features: [
      "Multi-page navigation",
      "Responsive design",
      "Project previews with modal",
      "Clean UI/UX"
    ],
    liveLink: "#",
    codeLink: "#"
  }
};

projectCards.forEach(card => {
  card.addEventListener("click", (e) => {
    e.preventDefault();

    const projectKey = card.dataset.project;
    const project = projectDetails[projectKey];

    if (!project) return;

    modalBody.innerHTML = `
      <h2>${project.title}</h2>
      <p>${project.description}</p>

      <h4>Features</h4>
      <ul>
        ${project.features.map(feature => `<li>${feature}</li>`).join("")}
      </ul>

      <div class="modal-actions">
        <a href="${project.liveLink}" target="_blank" class="btn">Live Demo</a>
        <a href="${project.codeLink}" target="_blank" class="btn outline">Source Code</a>
      </div>
    `;

    modal.classList.remove("hidden");
  });
});

closeModalBtn.addEventListener("click", closeModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

function closeModal() {
  modal.classList.add("hidden");
}