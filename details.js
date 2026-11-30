//Get the 'id' parameter
const params = new URLSearchParams(window.location.search);
const projectId = params.get("id");

// Look up the matching object
const project = projectData[projectId];

// Populate the HTML if the project data exists
if (project) {
    document.title = `${"project.title"}`;
    document.getElementById("project-title").textContent = project.title;
    document.getElementById("project-heroImage").src = project.heroImage;
    document.getElementById("project-details").textContent = project.details;
} else {
    // in case of invalid id
    document.getElementById("project-title").textContent = "Project Not Found";
}