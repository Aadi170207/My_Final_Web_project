const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const closeModal = document.getElementById("closeModal");

const projectData = {
  todo: {
    title: "To-Do App",
    desc: "A task management app using LocalStorage for data persistence."
  },
  product: {
    title: "Product Listing",
    desc: "API-based product listing with filtering and sorting features."
  },
  newProject: {
    title: "New Project",
    description: "Add Project",
    features: [],
    liveLink: "",
    codeLink: ""
 }
};

document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", e => {
    e.preventDefault();
    const project = card.dataset.project;

    modalTitle.textContent = projectData[project].title;
    modalDesc.textContent = projectData[project].desc;

    modal.classList.remove("hidden");
  });
});

closeModal.onclick = () => modal.classList.add("hidden");
modal.onclick = e => {
  if (e.target === modal) modal.classList.add("hidden");
};

window.addEventListener(
  "scroll",
  () => {},
  { passive: true }
);

const qs = selector => document.querySelector(selector);
const qsa = selector => document.querySelectorAll(selector);

if (qs("#projects")) {
  async function loadProducts() {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    const products = await res.json();

    console.log("Loaded products:", products);
  } catch (err) {
    console.error("API Error:", err);
  }
}
loadProducts();
if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("sw.js")
    .then(() => console.log("Service Worker Registered"))
    .catch(err => console.error("SW Error", err));
}

loadProducts();
  console.log("Projects section loaded safely.");
}