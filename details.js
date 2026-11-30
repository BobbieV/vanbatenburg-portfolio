//Get the 'id' parameter
const params = new URLSearchParams(window.location.search);
const projectId = params.get("id");

// Look up the matching object
const project = projectsData[projectId];

// Populate the HTML if the project data exists
if (project) {
    document.title = '${project.title' | Portfolio;
    document.getElementById("project-title").textContent = project.title;
    document.getElementById("project-image").src = project.heroImage;
    document.getElementById("project-details").textContent = project.details;
} else {
    // in case of invalid id
    document.getElementById("project-title").textContent = "Project Not Found";
}