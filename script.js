document.addEventListener("DOMContentLoaded", () => {
  // 1. 共通ボタンのデモ通知
  document.addEventListener("click", (e) => {
    const target = e.target.closest("[data-alert]");
    if (target) {
      if (target.tagName === "A") {
        e.preventDefault();
      }
      alert(target.getAttribute("data-alert"));
    }
  });

  // 2. BACK TO TOP
  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 3. オーディオプレイヤー動作（02:51 = 171秒）
  const playToggleBtn = document.getElementById("playToggleBtn");
  if (playToggleBtn) {
    const totalSeconds = 171;
    let currentSeconds = 0;
    let isPlaying = false;
    let timerId = null;

    const playIcon = document.getElementById("playIcon");
    const progressFill = document.getElementById("progressFill");
    const progressThumb = document.getElementById("progressThumb");
    const progressBar = document.getElementById("progressBar");
    const timeDisplay = document.getElementById("timeDisplay");

    const formatTime = (sec) => {
      const m = String(Math.floor(sec / 60)).padStart(2, "0");
      const s = String(Math.floor(sec % 60)).padStart(2, "0");
      return `${m}:${s}`;
    };

    const renderPlayer = () => {
      const pct = (currentSeconds / totalSeconds) * 100;
      progressFill.style.width = `${pct}%`;
      progressThumb.style.left = `${pct}%`;
      timeDisplay.textContent = `${formatTime(currentSeconds)} / 02:51`;

      if (isPlaying) {
        playIcon.innerHTML =
          '<rect x="7" y="5" width="3.5" height="14" /><rect x="13.5" y="5" width="3.5" height="14" />';
      } else {
        playIcon.innerHTML = '<polygon points="8,5 20,12 8,19" />';
      }
    };

    playToggleBtn.addEventListener("click", () => {
      isPlaying = !isPlaying;
      if (isPlaying) {
        timerId = setInterval(() => {
          currentSeconds += 1;
          if (currentSeconds >= totalSeconds) {
            currentSeconds = 0;
            isPlaying = false;
            clearInterval(timerId);
          }
          renderPlayer();
        }, 1000);
      } else {
        clearInterval(timerId);
      }
      renderPlayer();
    });

    progressBar.addEventListener("click", (e) => {
      const rect = progressBar.getBoundingClientRect();
      const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
      currentSeconds = Math.floor(ratio * totalSeconds);
      renderPlayer();
    });

    document.getElementById("prevTrackBtn")?.addEventListener("click", () => {
      currentSeconds = 0;
      renderPlayer();
    });

    document.getElementById("nextTrackBtn")?.addEventListener("click", () => {
      currentSeconds = 0;
      renderPlayer();
    });
  }

  // 4. PHOTOS スライダー切り替え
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

  // 5. TOUR DATES タブ切り替え
  const tabUpcoming = document.getElementById("tabUpcoming");
  const tabLocal = document.getElementById("tabLocal");
  const showsList = document.getElementById("showsList");

  if (tabUpcoming && tabLocal && showsList) {
    const upcomingHTML = showsList.innerHTML;
    const localHTML = `
      <div class="tour-row">
        <div class="tour-date"><strong>22</strong> <span>Nov</span></div>
        <div class="tour-venue">The Crocodile</div>
        <div class="tour-city">Seattle, WA</div>
        <div class="tour-cta"><button type="button" class="btn-notify" data-alert="11/22 Seattle, WA の通知登録が完了しました。">Notify Me</button></div>
      </div>
      <div class="tour-row">
        <div class="tour-date"><strong>24</strong> <span>Nov</span></div>
        <div class="tour-venue">Neumos</div>
        <div class="tour-city">Seattle, WA</div>
        <div class="tour-cta"><button type="button" class="btn-notify" data-alert="11/24 Seattle, WA の通知登録が完了しました。">Notify Me</button></div>
      </div>
    `;

    tabUpcoming.addEventListener("click", () => {
      tabUpcoming.classList.add("active");
      tabLocal.classList.remove("active");
      showsList.innerHTML = upcomingHTML;
    });

    tabLocal.addEventListener("click", () => {
      tabLocal.classList.add("active");
      tabUpcoming.classList.remove("active");
      showsList.innerHTML = localHTML;
    });
  }

  // 6. メーリングリスト送信
  const newsletterForm = document.getElementById("newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("emailInput").value.trim();
      document.getElementById("formStatus").textContent = `${email} をメーリングリストに登録しました。`;
      e.target.reset();
    });
  }
});
