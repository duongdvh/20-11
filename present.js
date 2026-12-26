(() => {
  const gift = document.getElementById("present");
  const card = document.getElementById("card");
  const scrim = document.getElementById("modalScrim");
  const audio = document.getElementById("playAudio");
  const musicButton = document.getElementById("musicToggle");
  const closeButton = card.querySelector(".modal-close");

  document.getElementById("nametag").textContent = nameGirl || "Thầy Cô";
  document.querySelector(".modal-recipient span").textContent = nameGirl || "Thầy Cô";
  document.querySelector(".title-card").textContent = titleCard || "Tặng người lái đò";
  document.querySelector(".content-card").textContent = contentCard || "Cảm ơn thầy cô vì tất cả những điều tốt đẹp đã trao cho tụi em.";
  document.querySelector(".honey").src = giftImage || "images/nhagiaoVN.jpg";

  function openCard() {
    gift.classList.add("is-open");
    gift.setAttribute("aria-expanded", "true");
    document.getElementById("giftHint").textContent = "Bất ngờ đã mở — chúc thầy cô một ngày thật vui ✨";
    card.classList.add("card-show");
    card.setAttribute("aria-hidden", "false");
    scrim.classList.add("active");
    closeButton.focus({preventScroll:true});
  }
  function closeCard() {
    card.classList.remove("card-show");
    card.setAttribute("aria-hidden", "true");
    scrim.classList.remove("active");
    gift.classList.remove("is-open");
    gift.setAttribute("aria-expanded", "false");
    gift.focus({preventScroll:true});
  }
  gift.addEventListener("click", openCard);
  gift.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openCard(); }
  });
  document.getElementById("openCardText").addEventListener("click", openCard);
  closeButton.addEventListener("click", closeCard);
  scrim.addEventListener("click", closeCard);
  document.addEventListener("keydown", event => { if (event.key === "Escape" && card.classList.contains("card-show")) closeCard(); });

  musicButton.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        musicButton.classList.add("is-playing");
        musicButton.setAttribute("aria-label", "Tắt nhạc nền");
        musicButton.setAttribute("aria-pressed", "true");
        document.getElementById("musicLabel").textContent = "Đang phát";
      } catch (_) {
        document.getElementById("musicLabel").textContent = "Thử lại";
      }
    } else {
      audio.pause();
      musicButton.classList.remove("is-playing");
      musicButton.setAttribute("aria-label", "Bật nhạc nền");
      musicButton.setAttribute("aria-pressed", "false");
      document.getElementById("musicLabel").textContent = "Âm thanh";
    }
  });
  audio.addEventListener("ended", () => {
    musicButton.classList.remove("is-playing");
    musicButton.setAttribute("aria-label", "Bật nhạc nền");
    musicButton.setAttribute("aria-pressed", "false");
    document.getElementById("musicLabel").textContent = "Âm thanh";
  });
})();