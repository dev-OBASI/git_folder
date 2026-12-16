// ThePixel prototype interactions
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

function closeMenu() {
  navToggle.classList.remove("is-open");
  navLinks.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open navigation");
}

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.classList.toggle("is-open", !isOpen);
  navLinks.classList.toggle("is-open", !isOpen);
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// Demo portfolio data. Replace these concept entries with the client's real work.
const projects = [
  { id: 1, title: "Evergreen Identity", category: "branding", categoryLabel: "Brand identity", description: "A fresh visual direction for a modern lifestyle brand.", visual: "visual-brand", artwork: "EVERGREEN", index: "01" },
  { id: 2, title: "Culture in Colour", category: "campaign", categoryLabel: "Campaign design", description: "Expressive campaign artwork built to capture attention.", visual: "visual-campaign", artwork: "CULTURE", index: "02" },
  { id: 3, title: "Form & Function", category: "digital", categoryLabel: "Digital design", description: "A clean digital visual system for a forward-thinking service.", visual: "visual-digital", artwork: "FORM.", index: "03" },
  { id: 4, title: "Move With Purpose", category: "campaign", categoryLabel: "Motion & campaign", description: "A bold creative concept designed for movement and momentum.", visual: "visual-motion", artwork: "MOVE!", index: "04" }
];

const projectGrid = document.querySelector("#project-grid");
const filterButtons = document.querySelectorAll(".filter-button");

function renderProjects(filter = "all") {
  const visibleProjects = filter === "all"
    ? projects
    : projects.filter((project) => project.category === filter);

  projectGrid.replaceChildren();

  if (visibleProjects.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No projects in this category yet.";
    projectGrid.append(empty);
    return;
  }

  visibleProjects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const visual = document.createElement("div");
    visual.className = `project-visual ${project.visual}`;
    visual.setAttribute("aria-label", `Concept artwork for ${project.title}`);

    const artwork = document.createElement("div");
    artwork.className = "visual-label";
    artwork.textContent = project.artwork;

    const small = document.createElement("small");
    small.textContent = "THEPIXEL / CONCEPT";
    artwork.append(small);
    visual.append(artwork);

    const meta = document.createElement("div");
    meta.className = "project-meta";

    const info = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = project.title;
    const description = document.createElement("p");
    description.textContent = `${project.categoryLabel} · ${project.description}`;
    info.append(title, description);

    const index = document.createElement("span");
    index.className = "project-index";
    index.textContent = project.index;

    meta.append(info, index);
    card.append(visual, meta);
    projectGrid.append(card);
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderProjects(button.dataset.filter);
  });
});

renderProjects();

// Demo contact form: prepare an email rather than pretending to submit to a server.
const contactForm = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const subject = encodeURIComponent(`ThePixel enquiry — ${formData.get("service")}`);
  const body = encodeURIComponent(
    `Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\nService: ${formData.get("service")}\n\nProject details:\n${formData.get("message")}`
  );

  formNote.textContent = "Your email app should open with the enquiry prepared. This is a prototype, not a live form submission.";
  window.location.href = `mailto:hello@thepixel.example?subject=${subject}&body=${body}`;
});

document.querySelector("#year").textContent = new Date().getFullYear();
