const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("open", !open);
});

const pills = document.querySelectorAll(".pill");
const cards = document.querySelectorAll(".product-card");

pills.forEach((pill) => {
  pill.addEventListener("click", () => {
    pills.forEach((item) => item.classList.remove("active"));
    pill.classList.add("active");
    const category = pill.dataset.category;

    cards.forEach((card) => {
      card.classList.toggle("hidden", category !== "todos" && card.dataset.category !== category);
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxClose = document.querySelector(".lightbox-close");
  const zoomIn = document.getElementById("zoom-in");
  const zoomOut = document.getElementById("zoom-out");
  const zoomLevel = document.getElementById("zoom-level");
  let zoom = 1;

  function setZoom(nextZoom) {
    zoom = Math.min(4, Math.max(1, nextZoom));
    lightboxImage.style.transform = `scale(${zoom})`;
    zoomLevel.textContent = `${Math.round(zoom * 100)}%`;
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    setZoom(1);
  }

  function openLightbox(imageContainer) {
    const background = getComputedStyle(imageContainer).backgroundImage;
    const match = background.match(/url\(["']?(.*?)["']?\)/);
    if (!match) return;

    lightboxImage.src = match[1];
    lightboxImage.alt = imageContainer.getAttribute("aria-label") || "Foto ampliada";
    setZoom(1);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  document.querySelectorAll(".zoomable").forEach((image) => {
    image.addEventListener("click", () => openLightbox(image));
    image.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(image);
      }
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox || event.target.classList.contains("lightbox-stage")) closeLightbox();
  });
  zoomIn.addEventListener("click", () => setZoom(zoom + 0.25));
  zoomOut.addEventListener("click", () => setZoom(zoom - 0.25));

  lightboxImage.addEventListener("dblclick", () => setZoom(zoom === 1 ? 2 : 1));
  lightbox.addEventListener("wheel", (event) => {
    if (lightbox.hidden) return;
    event.preventDefault();
    setZoom(zoom + (event.deltaY < 0 ? 0.25 : -0.25));
  }, { passive: false });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
});

