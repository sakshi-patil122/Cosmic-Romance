const quotes = [
  "He wasn’t real, but he felt true.",
  "The stars envied the way he loved.",
  "She broke him, yet he stayed.",
  "Fictional men live louder than reality."
];

let captionIndex = 0;
const captionElement = document.getElementById("caption");
const quoteCenter = document.getElementById("quoteCenter");
const starsContainer = document.getElementById("stars");
const floatingQuotes = document.getElementById("floatingQuotes");

// Cycle captions
function showCaption() {
  captionElement.textContent = quotes[captionIndex];
  captionIndex = (captionIndex + 1) % quotes.length;
}
setInterval(showCaption, 5000);
showCaption();

// Generate stars
for (let i = 0; i < 15; i++) {
  const star = document.createElement("div");
  star.className = "star";
  star.style.top = Math.random() * 100 + "%";
  star.style.left = Math.random() * 100 + "%";
  const quote = quotes[Math.floor(Math.random() * quotes.length)];
  star.setAttribute("data-quote", quote);

  star.addEventListener("mouseenter", () => {
    quoteCenter.textContent = `"${quote}"`;
    quoteCenter.style.opacity = 1;
  });
  star.addEventListener("mouseleave", () => {
    quoteCenter.style.opacity = 0;
  });

  starsContainer.appendChild(star);
}

// Floating quotes
quotes.forEach((q, i) => {
  const fq = document.createElement("div");
  fq.className = "floating-quote";
  fq.textContent = q;
  fq.style.top = (10 + i * 15) + "%";
  fq.style.animationDelay = (i * 6) + "s";
  floatingQuotes.appendChild(fq);
});

// Mood toggle
document.getElementById("toggleMood").addEventListener("click", () => {
  document.body.classList.toggle("twilight");
});

// Music toggle
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicToggle");
musicBtn.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    musicBtn.textContent = "Stop Music";
  } else {
    music.pause();
    musicBtn.textContent = "Start Music";
  }
});