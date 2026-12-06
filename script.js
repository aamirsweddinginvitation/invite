const openButton = document.getElementById("openInvitation");
const invitation = document.getElementById("invitation");
const cover = document.getElementById("cover");
const backgroundMusic = document.getElementById("backgroundMusic");
let invitationOpened = false;

function revealInvitation() {
  // This function is safe to call from either transitionend or the fallback timer.
  if (!cover || !invitation) return;
  cover.remove();
  document.body.classList.remove("invitation-opening");
  invitation.classList.remove("hidden");
  invitation.classList.add("revealed");
  window.scrollTo({ top: 0, behavior: "instant" });
}

if (openButton && invitation && cover) {
  openButton.addEventListener("click", () => {
    if (invitationOpened) return;
    invitationOpened = true;
    openButton.disabled = true;

    // Start audio directly from the visitor's click. Browsers may still reject
    // playback if the file path is wrong; the invitation itself will still open.
    if (backgroundMusic) {
      backgroundMusic.volume = 0.55;
      const playAttempt = backgroundMusic.play();
      if (playAttempt && typeof playAttempt.catch === "function") {
        playAttempt.catch((error) => {
          console.warn("Music did not start. Check assets/music.mp3 or music.mp3.", error);
        });
      }
    }

    invitation.classList.remove("hidden");
    document.body.classList.add("invitation-opening");

    // Force the browser to apply the initial state before starting the door turn.
    void cover.offsetWidth;
    requestAnimationFrame(() => cover.classList.add("opening"));

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      revealInvitation();
    };

    cover.addEventListener("transitionend", (event) => {
      if (event.target === cover && event.propertyName === "transform") finish();
    });

    // Fallback for browsers/devices that skip transitionend (e.g. reduced motion).
    window.setTimeout(finish, 1700);
  });
}

// Event time: 24 December 2026, 1:00 PM India Standard Time.
const nikahDate = new Date("2026-12-24T13:00:00+05:30").getTime();
const pad = n => String(n).padStart(2, "0");
function updateCountdown() {
  const countdown = document.getElementById("countdown");
  if (!countdown) return;
  const distance = nikahDate - Date.now();
  if (distance <= 0) {
    countdown.innerHTML = '<p class="countdown-note">The celebration has begun. Alhamdulillah!</p>';
    return;
  }
  document.getElementById("days").textContent = Math.floor(distance / 86400000);
  document.getElementById("hours").textContent = pad(Math.floor((distance % 86400000) / 3600000));
  document.getElementById("minutes").textContent = pad(Math.floor((distance % 3600000) / 60000));
  document.getElementById("seconds").textContent = pad(Math.floor((distance % 60000) / 1000));
}
updateCountdown();
setInterval(updateCountdown, 1000);
