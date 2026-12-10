const projectCards = document.querySelectorAll(".card[id]");

projectCards.forEach((card) => {
    const projectId = card.id;
    const project = projectData[projectId];

    // Look for elements INSIDE this specific card using classes, not duplicate IDs
    const titleEl = card.querySelector(".work-card-title");
    const imageEl = card.querySelector(".card-img-top");
    const detailsEl = card.querySelector(".card-text");

    if (project) {
        if (titleEl) titleEl.textContent = project.title;
        if (imageEl) imageEl.src = project.heroImage;
        if (detailsEl) detailsEl.textContent = project.details;
    } else {
        if (titleEl) titleEl.textContent = "Project Not Found";
        if (detailsEl) detailsEl.textContent = "Details Not Found";
    }
});