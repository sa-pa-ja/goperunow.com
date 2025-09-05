import carouselOne from "../assets/img/go-peru-now-cusco-horses-feeding-rain-season-rural-life-2025.jpg";
import carouselTwo from "../assets/img/go-peru-now-cusco-horseback-tour-gratitude-moment-tourist-andes-2025.jpg";
import carouselThree from "../assets/img/go-peru-now-cusco-huchuy-qosqo-llamas-trail-heritage-2025.jpg";

export function initCarousel() {
  const carouselImages = [
    { id: "slide1-image", src: carouselOne },
    { id: "slide2-image", src: carouselTwo },
    { id: "slide3-image", src: carouselThree },
  ];

  carouselImages.forEach((image) => {
    const imgElement = document.getElementById(image.id);
    if (imgElement) {
      imgElement.src = image.src;
      imgElement.alt = "Go Peru Now - Peruvian Adventure Tours";
      imgElement.loading = "lazy";
    }
  });
}
