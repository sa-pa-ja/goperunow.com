// import "./css/output.css";

// partners logo
import { setPartnerLogo } from "./js/partners";
document.addEventListener("DOMContentLoaded", () => {
  setPartnerLogo();
});
// footer logo
import { setupLogo } from "./js/logo";
document.addEventListener("DOMContentLoaded", () => {
  setupLogo();
});

// import homeImage
import { setupWelcome } from "./js/home";
document.addEventListener("DOMContentLoaded", () => {
  setupWelcome();
});

// index.js - Main application entry point
import { initCarousel } from "./js/carousel";

document.addEventListener("DOMContentLoaded", function () {
  // Initialize the carousel when the DOM is fully loaded
  const carousel = initCarousel();

  // Additional application initialization code can go here
  console.log("Carousel initialized successfully!");
});

import { initCarousel as initCarouselPhotos } from "./js/carousel-photos";

document.addEventListener("DOMContentLoaded", function () {
  // Initialize the photo carousel when the DOM is fully loaded
  const photoCarousel = initCarouselPhotos();

  // Additional application initialization code can go here
  console.log("Photo carousel initialized successfully!");
});

// about us images
import { setupAboutUs } from "./js/aboutUs";

document.addEventListener("DOMContentLoaded", () => {
  setupAboutUs();
  console.log("About Us images set up successfully!");
});

// Import your function from faq.js
import { toggleFaq } from "./js/faq.js";

// Add event listeners after DOM is fully loaded
document.addEventListener("DOMContentLoaded", function () {
  // Get all FAQ items
  const faqItems = document.querySelectorAll(".faq-item");

  // Add click event to each FAQ item
  faqItems.forEach((item) => {
    item.addEventListener("click", function () {
      const faqId = this.getAttribute("data-faq-id");
      toggleFaq(faqId);
    });
  });

  console.log("FAQ event listeners added successfully!");
});

// Import the timeline functionality
import { initTimeline } from "./js/3-hours.js";

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  initTimeline();

  // Other initialization code can go here
  console.log("Timeline initialized successfully!");
});

// Import the timeline functionality from 4-hours.js
import { initFourHoursTimeline } from "./js/4-hours.js";

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  initTimeline();

  // Other initialization code can go here
  console.log("4-hour Timeline initialized successfully!");
});

// Import the timeline functionality from half-day.js
import { initHalfDayTimeline } from "./js/half-day.js";

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  initHalfDayTimeline();

  // Other initialization code can go here
  console.log("Half-day Timeline initialized successfully!");
});

// Import the timeline functionality from apu-katunki.js
import { initApuKatunkiTimeline } from "./js/apu-katunki.js";

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  initApuKatunkiTimeline();

  // Other initialization code can go here
  console.log("Apu Katunki Timeline initialized successfully!");
});

// Import the timeline functionality from yanaqocha-qeullaqocha.js
import { initYanaqochaTimeline } from "./js/yanaqocha-qeullaqocha.js";

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  initYanaqochaTimeline();

  // Other initialization code can go here
  console.log("Yanaqocha & Qeullaqocha Timeline initialized successfully!");
});

// Import the timeline functionality from sacred-valley.js
import { initSacredValleyTimeline } from "./js/yuchuy-qosqo.js";

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  initSacredValleyTimeline();

  // Other initialization code can go here
  console.log("Sacred Valley Timeline initialized successfully!");
});
