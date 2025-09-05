import welcome from "../assets/img/go-peru-now-huayraqpunku-viewpoint-tourist-mountain-connection-cusco-2025.jpg";

export function setupWelcome() {
  const welcomeSection = document.getElementById("welcome-image");
  if (welcomeSection) {
    welcomeSection.src = welcome;
    welcomeSection.alt =
      "Welcome to Go Peru Now - Your Gateway to Peruvian Adventures";
    welcomeSection.title = "Discover Peru with Us";
    welcomeSection.loading = "lazy";
  }
}
