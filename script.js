const unlockBtn = document.getElementById("unlockBtn");

unlockBtn.addEventListener("click", () => {
  // 🎉 Confetti
  confetti({
    particleCount: 250,
    spread: 120,
    origin: { y: 0.6 }
  });

  // 🧹 Remove game overlay
  document.getElementById("gameOverlay").remove();

  // 🔓 Show birthday site
  document.getElementById("birthdayContent").classList.remove("hidden");

  // 🎥 FORCE video to play with sound (CRITICAL FIX)
  const video = document.getElementById("bgVideo");

  video.muted = false;
  video.volume = 0.8;

  const playPromise = video.play();
  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        console.log("Video playing with sound ✅");
      })
      .catch(err => {
        console.warn("Autoplay blocked, waiting for tap", err);
      });
  }
});

/* ================= CARD FLIP ================= */

function flipCard(card) {
  card.classList.toggle("flipped");

  confetti({
    particleCount: 100,
    spread: 80,
    origin: { y: 0.6 }
  });
}

/* ================= SOUND BUTTON (BACKUP) ================= */

function enableSound() {
  const video = document.getElementById("bgVideo");
  video.muted = false;
  video.volume = 0.8;

  video.play().catch(() => {
    console.log("Waiting for user interaction to play video");
  });

  document.getElementById("soundBtn").style.display = "none";
}
