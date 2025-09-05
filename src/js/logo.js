import goperunow from "../assets/img/go-peru-now.png";

export function setupLogo() {
  const logo = document.getElementById("gpn");
  if (logo) {
    logo.src = goperunow;
    logo.alt = "Go Peru Now - Peruvian Adventure Tours";
    logo.title = "Machu Picchu Tour Specialists";
    logo.loading = "lazy";
    // logo.height = 70;
    // logo.width = 70;
  }
}
