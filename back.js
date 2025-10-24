// Smooth scroll for navigation links
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    target.scrollIntoView({ behavior: "smooth" });
  });
});

// Form submission alert
document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name && message) {
    alert(`🎆 Thank you, ${name}!\nYour Diwali wish has been sent:\n"${message}"`);
    this.reset();
  } else {
    alert("Please fill out both fields before sending your wish.");
  }
});

// Light mode toggle (Diwali theme)
const toggleButton = document.createElement("button");
toggleButton.textContent = "🪔 Toggle Diwali Light Mode";
toggleButton.style.position = "fixed";
toggleButton.style.bottom = "20px";
toggleButton.style.right = "20px";
toggleButton.style.padding = "10px 15px";
toggleButton.style.background = "#ff6f00";
toggleButton.style.color = "white";
toggleButton.style.border = "none";
toggleButton.style.borderRadius = "5px";
toggleButton.style.cursor = "pointer";
document.body.appendChild(toggleButton);

let isLightMode = false;
toggleButton.addEventListener("click", () => {
  isLightMode = !isLightMode;
  document.body.style.background = isLightMode ? "#fffde7" : "#fff8e1";
  document.body.style.color = isLightMode ? "#000" : "#333";
  toggleButton.textContent = isLightMode ? "🌙 Switch to Default Mode" : "🪔 Toggle Diwali Light Mode";
});

// Optional: Background music toggle
const music = new Audio("https://www.bensound.com/bensound-music/bensound-happyrock.mp3");
music.loop = true;

const musicToggle = document.createElement("button");
musicToggle.textContent = "🔔 Play Diwali Music";
musicToggle.style.position = "fixed";
musicToggle.style.bottom = "60px";
musicToggle.style.right = "20px";
musicToggle.style.padding = "10px 15px";
musicToggle.style.background = "#ff8f00";
musicToggle.style.color = "white";
musicToggle.style.border = "none";
musicToggle.style.borderRadius = "5px";
musicToggle.style.cursor = "pointer";
document.body.appendChild(musicToggle);

let isPlaying = false;
musicToggle.addEventListener("click", () => {
  isPlaying ? music.pause() : music.play();
  isPlaying = !isPlaying;
  musicToggle.textContent = isPlaying ? "🔕 Pause Music" : "🔔 Play Diwali Music";
});