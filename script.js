(() => {
  "use strict";

  const config = window.SITE_CONFIG || SITE_CONFIG;

  const byId = (id) => document.getElementById(id);
  const setText = (id, value) => {
    const element = byId(id);
    if (element) element.textContent = value;
  };

  function buildGallery() {
    const gallery = byId("gallery");
    if (!gallery) return;

    const tilts = ["-2deg", "1.5deg", "-1deg", "2.3deg", "-1.7deg", "1deg"];

    config.gallery.forEach((photo, index) => {
      const figure = document.createElement("figure");
      figure.className = "polaroid";
      figure.style.setProperty("--tilt", tilts[index % tilts.length]);

      const image = document.createElement("img");
      image.src = photo.image;
      image.alt = photo.caption || `Memory ${index + 1}`;
      image.loading = "lazy";

      const caption = document.createElement("figcaption");
      caption.textContent = photo.caption;

      figure.append(image, caption);
      gallery.appendChild(figure);
    });
  }

  function buildTimeline() {
    const timeline = byId("timeline");
    if (!timeline) return;

    config.timeline.forEach((moment) => {
      const item = document.createElement("article");
      item.className = "timeline-item";

      const date = document.createElement("p");
      date.className = "timeline-date";
      date.textContent = moment.date;

      const title = document.createElement("h3");
      title.textContent = moment.title;

      const text = document.createElement("p");
      text.textContent = moment.text;

      item.append(date, title, text);
      timeline.appendChild(item);
    });
  }

  function buildReasons() {
    const reasons = byId("reasons");
    if (!reasons) return;

    config.reasons.forEach((reasonText) => {
      const reason = document.createElement("p");
      reason.className = "reason";
      reason.textContent = reasonText;
      reasons.appendChild(reason);
    });
  }

  function buildLetter() {
    const note = byId("love-note");
    if (!note) return;

    config.loveNote.forEach((paragraphText) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = paragraphText;
      note.appendChild(paragraph);
    });
  }

  function createHeartBurst(originX, originY, amount = 24) {
    for (let i = 0; i < amount; i += 1) {
      const heart = document.createElement("span");
      heart.className = "burst-heart";
      heart.textContent = Math.random() > 0.35 ? "♥" : "♡";

      const angle = Math.random() * Math.PI * 2;
      const distance = 90 + Math.random() * 220;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance - 50;

      heart.style.setProperty("--x", `${originX}px`);
      heart.style.setProperty("--y", `${originY}px`);
      heart.style.setProperty("--dx", `${dx}px`);
      heart.style.setProperty("--dy", `${dy}px`);
      heart.style.setProperty("--spin", `${-180 + Math.random() * 360}deg`);
      heart.style.setProperty("--size", `${14 + Math.random() * 22}px`);
      heart.style.animationDelay = `${Math.random() * 0.12}s`;

      document.body.appendChild(heart);
      window.setTimeout(() => heart.remove(), 1700);
    }
  }

  function openLetter() {
    document.body.classList.remove("locked");
    document.body.classList.add("opened");
    createHeartBurst(window.innerWidth / 2, window.innerHeight / 2, 34);
  }

  function revealExtraLove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    createHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 38);
    setText("secret-message", config.secretMessage);
    event.currentTarget.textContent = "Love delivered ♥";
  }

  function initializeMusic() {
    const link = byId("music-link");
    if (!link || !config.musicUrl) return;
    link.href = config.musicUrl;
    link.classList.remove("hidden");
  }

  function initialize() {
    document.title = `For ${config.partnerName}, With Love`;

    setText("partner-name", config.partnerName);
    setText("postcard-name", config.partnerName);
    setText("postcard-from", config.yourName);
    setText("your-name", config.yourName);
    setText("anniversary-label", config.anniversaryLabel);
    setText("years-stat", config.yearsStat);
    setText("intro-line", config.introLine);
    setText("location-message", config.locationMessage);

    buildGallery();
    buildTimeline();
    buildReasons();
    buildLetter();
    initializeMusic();

    byId("open-letter")?.addEventListener("click", openLetter);
    byId("love-button")?.addEventListener("click", revealExtraLove);
  }

  document.addEventListener("DOMContentLoaded", initialize);
})();
