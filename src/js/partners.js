import airbnb from "../assets/img/partners/airbnb-go-peru-now.png";
import getyourguide from "../assets/img/partners/getyourguide-go-peru-now.jpg";
import guruwalk from "../assets/img/partners/guruwalk-go-peru-now.png";
// import tripadvisor from "../assets/img/partners/tripadvisor-go-peru-now.png";
import tripaneer from "../assets/img/partners/tripaneer-go-peru-now.png";
import viator from "../assets/img/partners/viator-go-peru-now.png";

export function setPartnerLogo() {
  const partners = [
    { id: "gw", src: guruwalk },
    { id: "gyg", src: getyourguide },
    { id: "anb", src: airbnb },
    { id: "vi", src: viator },
    { id: "tripaneer", src: tripaneer },
    // { id: "tripadvisor", src: tripadvisor },
  ];
  partners.forEach((partner) => {
    const el = document.getElementById(partner.id);
    if (el) {
      el.src = partner.src;
      el.alt = "Go Peru Now - Peruvian Adventure Tours";
      el.title = "Machu Picchu Tour Specialists";
      el.loading = "lazy";
      el.width = 35;
      el.height = 35;
    }
  });
}
