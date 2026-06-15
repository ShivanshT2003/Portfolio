const progress = document.querySelector(".progress");
const floatingCards = document.querySelectorAll("[data-float]");

function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percentage = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = `${percentage}%`;
}

window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

window.addEventListener("pointermove", (event) => {
  const x = (event.clientX / window.innerWidth - 0.5) * 14;
  const y = (event.clientY / window.innerHeight - 0.5) * 14;

  floatingCards.forEach((card, index) => {
    const depth = index + 1;
    card.style.transform = `translate(${x / depth}px, ${y / depth}px)`;
  });
});
