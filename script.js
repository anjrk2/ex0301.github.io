const GALLERY_SIZE = 18;

const galleryEl = document.getElementById("gallery");
const shuffleButton = document.getElementById("shuffleButton");
const lightboxEl = document.getElementById("lightbox");
const lightboxImageEl = document.getElementById("lightboxImage");
const lightboxCloseEl = document.getElementById("lightboxClose");

function makeRandomImageUrl(index) {
  const seed = `${Date.now()}-${index}-${Math.random().toString(16).slice(2)}`;
  return `https://picsum.photos/200?random=${encodeURIComponent(seed)}`;
}

function createFrame(index) {
  const frame = document.createElement("article");
  frame.className = "frame";
  frame.setAttribute("tabindex", "0");
  frame.setAttribute("role", "button");
  frame.setAttribute("aria-label", `작품 ${index + 1} 확대 보기`);

  const frameInner = document.createElement("div");
  frameInner.className = "frame-inner";

  const img = document.createElement("img");
  img.loading = "lazy";
  img.alt = `랜덤 작품 ${index + 1}`;
  img.src = makeRandomImageUrl(index);

  const caption = document.createElement("div");
  caption.className = "frame-caption";
  caption.innerHTML = `<span>Piece ${String(index + 1).padStart(2, "0")}</span><span>200 × 200 px</span>`;

  frameInner.appendChild(img);
  frame.appendChild(frameInner);
  frame.appendChild(caption);

  frame.addEventListener("click", () => openLightbox(img.src, img.alt));
  frame.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(img.src, img.alt);
    }
  });

  return frame;
}

function renderGallery() {
  if (!galleryEl) return;
  galleryEl.innerHTML = "";
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < GALLERY_SIZE; i += 1) {
    fragment.appendChild(createFrame(i));
  }
  galleryEl.appendChild(fragment);
}

function openLightbox(src, alt) {
  if (!lightboxEl || !lightboxImageEl) return;
  lightboxImageEl.src = src.replace("200?", "600?");
  lightboxImageEl.alt = alt;
  lightboxEl.classList.remove("hidden");
}

function closeLightbox() {
  if (!lightboxEl || !lightboxImageEl) return;
  lightboxEl.classList.add("hidden");
  lightboxImageEl.src = "";
}

if (shuffleButton) {
  shuffleButton.addEventListener("click", () => {
    renderGallery();
  });
}

if (lightboxEl) {
  lightboxEl.addEventListener("click", (event) => {
    if (event.target === lightboxEl || event.target.classList.contains("lightbox-backdrop")) {
      closeLightbox();
    }
  });
}

if (lightboxCloseEl) {
  lightboxCloseEl.addEventListener("click", closeLightbox);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
  }
});

renderGallery();
