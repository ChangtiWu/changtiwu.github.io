const publicationFilter = document.querySelector(".publication-filter");
const publicationList = document.getElementById("publication-list");
const filterButtons = publicationFilter.querySelectorAll("button[data-filter]");
const additionalPapers = publicationList.querySelectorAll(".paper:not([data-highlight])");

function setPublicationFilter(filter) {
  publicationList.dataset.view = filter;

  for (const button of filterButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  }

  for (const paper of additionalPapers) {
    paper.hidden = filter === "highlights";
  }
}

function revealLinkedPublication() {
  const linkedId = window.location.hash.slice(1);
  const linkedPaper = document.getElementById(linkedId);

  if (linkedPaper?.matches(".paper") && linkedPaper.hidden) {
    setPublicationFilter("all");
    linkedPaper.scrollIntoView();
  }
}

for (const button of filterButtons) {
  button.addEventListener("click", () => setPublicationFilter(button.dataset.filter));
}

setPublicationFilter("highlights");
revealLinkedPublication();
window.addEventListener("hashchange", revealLinkedPublication);
publicationFilter.hidden = false;
