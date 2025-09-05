import apuKatunki from "../assets/img/go-peru-now-apu-katunki-horseback-expedition-pause-sacred-andean-journey-2025.jpg";
import huchuyQosqo from "../assets/img/go-peru-now-chuspiyoq-white-horses-picaflor-cocoliso-sacred-andean-spot-2025.jpg";

export function setupAboutUs() {
  const aboutUsImages = [
    {
      id: "aboutUs01",
      src: apuKatunki,
      alt: "Apu Katunki Horseback Expedition",
    },
    {
      id: "aboutUs02",
      src: huchuyQosqo,
      alt: "Huchuy Qosqo Sacred Andean Spot",
    },
  ];
  aboutUsImages.forEach((image) => {
    const aboutUsImage = document.getElementById(image.id);
    if (aboutUsImage) {
      aboutUsImage.src = image.src;
      aboutUsImage.alt = image.alt;
      aboutUsImage.loading = "lazy";
    }
  });
}
