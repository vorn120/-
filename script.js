
// Enter website from welcome screen
function enterSite() {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("main-content").style.display = "block";

    // Show Intro page first
    showContent("intro");
}

// Show only one section at a time
function showContent(sectionId) {

    // Get all sections
    const sections = document.querySelectorAll("section");

    // Hide all sections
    sections.forEach(section => {
        section.classList.remove("active");
    });

    // Show selected section
    const selectedSection = document.getElementById(sectionId);

    if (selectedSection) {
        selectedSection.classList.add("active");
    }
}

