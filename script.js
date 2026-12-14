document.addEventListener("DOMContentLoaded", () => {
  // 1. BACK TO TOP
  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 2. VIDEO PLAYER
  const videoBox = document.getElementById("meltingIceBox");
  if (videoBox) {
    videoBox.addEventListener("click", () => {
      const src = videoBox.dataset.video;
      videoBox.innerHTML = `
        <video
          src="${src}"
          controls
          autoplay
          playsinline
          style="width: 100%; height: 100%; object-fit: cover; display: block;"
        ></video>
      `;
    });
  }
});
