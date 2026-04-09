/**
 * Script for Erika Oliveira website
 * Handles dynamic background particles and interaction effects.
 */

document.addEventListener("DOMContentLoaded", () => {
  initParticles();
  initCardInteractions();
});

/**
 * Initializes background floating particles
 */
function initParticles() {
  const container = document.querySelector(".bg-particles");
  if (!container) return;

  const particleCount = 8;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");

    // Randomize properties for a natural look
    const size = Math.floor(Math.random() * 3) + 2; // 2px to 5px
    const left = Math.floor(Math.random() * 100);
    const duration = Math.floor(Math.random() * 8) + 8; // 8s to 16s
    const delay = Math.floor(Math.random() * 8);

    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${left}%`;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${delay}s`;

    container.appendChild(particle);
  }
}

/**
 * Adds subtle interactions to cards (optional cleanup/behavior)
 */
function initCardInteractions() {
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    card.addEventListener("touchstart", () => {
      card.classList.add("active");
    });

    card.addEventListener("touchend", () => {
      card.classList.remove("active");
    });
  });
}
