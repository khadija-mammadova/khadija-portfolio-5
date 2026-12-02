document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "✕" : "☰";
    });

    navigation.addEventListener("click", event => {
      if (event.target.matches("a")) {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
      }
    });
  }

  const lightbox = document.querySelector(".lightbox");
  if (lightbox) {
    const lightboxImage = lightbox.querySelector(".lightbox-image");
    const closeButton = lightbox.querySelector(".lightbox-close");

    document.querySelectorAll(".gallery-open-button").forEach(button => {
      button.addEventListener("click", () => {
        const image = button.querySelector("img");
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightboxImage.hidden = false;
        lightbox.showModal();
      });
    });

    closeButton.addEventListener("click", () => lightbox.close());
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && lightbox.open) lightbox.close();
    });
    lightbox.addEventListener("click", event => {
      if (event.target === lightbox) lightbox.close();
    });
  }
});
