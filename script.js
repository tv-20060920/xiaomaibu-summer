const progressBar = document.querySelector("#progressBar");
const pageStatus = document.querySelector("#pageStatus");
const papers = [...document.querySelectorAll(".paper")];

function updateReadingProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  progressBar.style.width = `${Math.min(100, Math.max(0, progress * 100))}%`;
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    }
  },
  { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
);

for (const paper of papers) revealObserver.observe(paper);

const pageObserver = new IntersectionObserver(
  (entries) => {
    const visiblePages = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

    if (visiblePages[0]) {
      pageStatus.textContent = `第 ${visiblePages[0].target.dataset.page} / ${papers.length} 页`;
    }
  },
  { threshold: [0.15, 0.35, 0.6] },
);

for (const paper of papers) pageObserver.observe(paper);

window.addEventListener("scroll", updateReadingProgress, { passive: true });
window.addEventListener("resize", updateReadingProgress);
updateReadingProgress();
