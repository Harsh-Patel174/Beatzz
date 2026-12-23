(() => {
  const heroImage = document.getElementById("heroPhoneImage");
  const switchButtons = document.querySelectorAll(".switch-pill");
  const toastEl = document.getElementById("toast");
  const downloadTriggers = document.querySelectorAll(".js-download-trigger");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const shotCards = document.querySelectorAll("[data-lightbox]");

  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  // Interactive phone screen switcher in hero
  switchButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextSrc = btn.getAttribute("data-src");
      const nextAlt = btn.getAttribute("data-alt");
      if (!heroImage || !nextSrc) return;

      switchButtons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");

      heroImage.style.opacity = "0.35";
      heroImage.src = nextSrc;
      heroImage.alt = nextAlt || "Beatzz app screenshot";
      heroImage.onload = () => {
        heroImage.style.opacity = "1";
      };
    });
  });

  // Lightbox for full screenshot inspection
  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || "Beatzz screenshot";
    lightboxCaption.textContent = caption || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  shotCards.forEach((card) => {
    card.addEventListener("click", () => {
      openLightbox(
        card.getAttribute("data-lightbox"),
        card.getAttribute("data-caption")
      );
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });

  // Download feedback toast
  downloadTriggers.forEach((link) => {
    link.addEventListener("click", () => {
      showToast("Downloading Beatzz.apk (27.41 MB)...");
    });
  });
})();
