document.addEventListener("DOMContentLoaded", () => {
  // 1. BACK TO TOP
  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 2. PHOTOS スライダー切り替え（使うかもしれないので）
  const photoImage = document.getElementById("photoImage");
  const nextPhotoBtn = document.getElementById("nextPhotoBtn");
  if (photoImage && nextPhotoBtn) {
    const photoUrls = [
      "https://images.unsplash.com/photo-1519508234439-4f23643125c1?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1000&q=80"
    ];
    let currentPhoto = 0;

    nextPhotoBtn.addEventListener("click", () => {
      currentPhoto = (currentPhoto + 1) % photoUrls.length;
      photoImage.src = photoUrls[currentPhoto];
    });
  }
});
