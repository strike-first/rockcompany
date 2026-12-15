document.addEventListener("DOMContentLoaded", () => {
  // 1. BACK TO TOP
  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }


    // 2. MUSIC PLAYER
  const tracks = [
    {
      title: "GERMANY HOUSE",
      artist: "BAD CHRISTCHAN",
      src: "audio/ドイツハウス.mp3" // 実際の曲ファイルパスに変更
    }
    // 2曲目以降を追加したい場合はカンマ区切りで増やす
  ];

  let currentIndex = 0;
  const audio = new Audio(tracks[currentIndex].src);

  const playToggleBtn = document.getElementById("playToggleBtn");
  const playIcon = document.getElementById("playIcon");
  const prevTrackBtn = document.getElementById("prevTrackBtn");
  const nextTrackBtn = document.getElementById("nextTrackBtn");
  const progressBar = document.getElementById("progressBar");
  const progressFill = document.getElementById("progressFill");
  const progressThumb = document.getElementById("progressThumb");
  const timeDisplay = document.getElementById("timeDisplay");

  const albumEl = document.querySelector(".song-album");
  const titleEl = document.querySelector(".song-title");
  const artistEl = document.querySelector(".song-artist");
  const albumCover = document.querySelector(".album-cover");

audio.addEventListener("play", () => {
  setPlayIcon(true);
  if (albumCover) albumCover.classList.add("is-playing");
});

audio.addEventListener("pause", () => {
  setPlayIcon(false);
  if (albumCover) albumCover.classList.remove("is-playing");
});

audio.addEventListener("ended", () => {
  setPlayIcon(false);
  if (albumCover) albumCover.classList.remove("is-playing");
  audio.currentTime = 0;
  if (progressFill) progressFill.style.width = "0%";
  if (progressThumb) progressThumb.style.left = "0%";
});


  function formatTime(sec) {
    if (!Number.isFinite(sec)) return "00:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function setPlayIcon(isPlaying) {
    if (!playIcon) return;
    if (isPlaying) {
      playIcon.innerHTML = `
        <rect x="6" y="5" width="4" height="14" />
        <rect x="14" y="5" width="4" height="14" />
      `;
    } else {
      playIcon.innerHTML = `<polygon points="8,5 20,12 8,19" />`;
    }
  }

  function loadTrack(index, autoPlay = false) {
    currentIndex = (index + tracks.length) % tracks.length;
    const track = tracks[currentIndex];
    audio.src = track.src;
    if (albumEl) albumEl.textContent = track.album;
    if (titleEl) titleEl.textContent = track.title;
    if (artistEl) artistEl.textContent = track.artist;
    if (progressFill) progressFill.style.width = "0%";
    if (progressThumb) progressThumb.style.left = "0%";
    if (timeDisplay) timeDisplay.textContent = "00:00 / 00:00";
    if (autoPlay) {
      audio.play().catch((err) => console.error("再生エラー:", err));
    }
  }

  loadTrack(0, false);

  audio.addEventListener("loadedmetadata", () => {
    if (timeDisplay) {
      timeDisplay.textContent = `00:00 / ${formatTime(audio.duration)}`;
    }
  });

  if (playToggleBtn) {
    playToggleBtn.addEventListener("click", () => {
      if (audio.paused) {
        audio.play().catch((err) => console.error("再生エラー:", err));
      } else {
        audio.pause();
      }
    });
  }

  if (prevTrackBtn) {
    prevTrackBtn.addEventListener("click", () => {
      loadTrack(currentIndex - 1, !audio.paused);
    });
  }

  if (nextTrackBtn) {
    nextTrackBtn.addEventListener("click", () => {
      loadTrack(currentIndex + 1, !audio.paused);
    });
  }

  audio.addEventListener("play", () => setPlayIcon(true));
  audio.addEventListener("pause", () => setPlayIcon(false));

  audio.addEventListener("ended", () => {
    if (tracks.length > 1) {
      loadTrack(currentIndex + 1, true);
    } else {
      setPlayIcon(false);
      audio.currentTime = 0;
      if (progressFill) progressFill.style.width = "0%";
      if (progressThumb) progressThumb.style.left = "0%";
    }
  });

  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    if (progressFill) progressFill.style.width = `${pct}%`;
    if (progressThumb) progressThumb.style.left = `${pct}%`;
    if (timeDisplay) {
      timeDisplay.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
    }
  });

  if (progressBar) {
    progressBar.addEventListener("click", (e) => {
      if (!audio.duration) return;
      const rect = progressBar.getBoundingClientRect();
      const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
      audio.currentTime = ratio * audio.duration;
    });
  }


    // 3. VIDEO PLAYER
  const videoBox = document.getElementById("rcmovie");
  if (videoBox) {
    let isStarted = false;

    videoBox.addEventListener("click", () => {
      const src = videoBox.dataset.video;
      if (!src) return;

      if (!isStarted) {
        isStarted = true;
        videoBox.innerHTML = `
          <video
            id="rcActiveVideo"
            src="${src}"
            controls
            playsinline
            style="width: 100%; height: 100%; object-fit: cover; display: block;"
          ></video>
        `;
        const vid = document.getElementById("rcActiveVideo");
        if (vid) {
          vid.play().catch((err) => console.error("動画再生エラー:", err));
        }
      }
    });
  }
