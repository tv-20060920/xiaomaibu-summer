const progressBar = document.querySelector("#progressBar");
const papers = [...document.querySelectorAll(".paper")];
const manuscripts = [...document.querySelectorAll(".manuscript")];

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

for (const manuscript of manuscripts) {
  const chapterPapers = [...manuscript.querySelectorAll(".paper")];
  const pageStatus = document.querySelector(`#${manuscript.dataset.status}`);
  const visibility = new Map(chapterPapers.map((paper) => [paper, 0]));

  const pageObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        visibility.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0);
      }

      const currentPage = [...visibility.entries()].sort(
        (a, b) => b[1] - a[1],
      )[0];

      if (currentPage?.[1] > 0) {
        pageStatus.textContent = `第 ${currentPage[0].dataset.page} / ${chapterPapers.length} 页`;
      }
    },
    { threshold: [0.15, 0.35, 0.6] },
  );

  for (const paper of chapterPapers) pageObserver.observe(paper);
}

window.addEventListener("scroll", updateReadingProgress, { passive: true });
window.addEventListener("resize", updateReadingProgress);
updateReadingProgress();
