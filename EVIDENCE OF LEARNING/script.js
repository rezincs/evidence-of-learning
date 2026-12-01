// Placeholder shown until you add your own photos to the images/ folder
function placeholder(label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#013D5A22"/><text x="400" y="300" fill="#013D5A" font-family="Helvetica,Arial" font-size="28" text-anchor="middle">Add photo: ${label}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const images = document.querySelectorAll("figure img");
images.forEach(img => {
  img.tabIndex = 0;
  const useFallback = () => { img.src = placeholder(img.alt); };
  img.addEventListener("error", useFallback, { once: true });
  if (img.complete && img.naturalWidth === 0) useFallback(); // catches images that failed before this script ran
});

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  });
}, { threshold: 0.2 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Progress bar
const bar = document.getElementById("progress");
addEventListener("scroll", () => {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
}, { passive: true });

// Lightbox
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector("img");

function openLB(img) {
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lb.classList.add("open");
  lb.setAttribute("aria-hidden", "false");
}
function closeLB() {
  lb.classList.remove("open");
  lb.setAttribute("aria-hidden", "true");
}

images.forEach(img => {
  img.addEventListener("click", () => openLB(img));
  img.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLB(img); }
  });
});
lb.addEventListener("click", closeLB);
addEventListener("keydown", e => { if (e.key === "Escape") closeLB(); });
