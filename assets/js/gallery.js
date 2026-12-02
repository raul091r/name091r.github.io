// Each project gallery shows one image at a time and wraps at either end.
document.querySelectorAll("[data-gallery]").forEach((gallery) => {
  const images = Array.from(gallery.querySelectorAll(".gallery-image"));
  const count = gallery.querySelector(".gallery-count");
  const previous = gallery.querySelector("[data-gallery-prev]");
  const next = gallery.querySelector("[data-gallery-next]");

  if (images.length < 2 || !count || !previous || !next) {
    return;
  }

  let currentIndex = images.findIndex((image) => !image.hidden);
  if (currentIndex < 0) {
    currentIndex = 0;
  }

  const showImage = (index) => {
    currentIndex = (index + images.length) % images.length;
    images.forEach((image, imageIndex) => {
      image.hidden = imageIndex !== currentIndex;
    });
    count.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;
  };

  previous.addEventListener("click", () => showImage(currentIndex - 1));
  next.addEventListener("click", () => showImage(currentIndex + 1));
  showImage(currentIndex);
});
