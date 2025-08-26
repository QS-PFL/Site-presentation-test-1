<script>
// === 1. Animation des sections au scroll ===
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      section.classList.add("show");
    }
  });
});

// === 2. Halo qui suit la souris ===
document.addEventListener("mousemove", e => {
  document.body.style.setProperty('--x', e.clientX + "px");
  document.body.style.setProperty('--y', e.clientY + "px");
});

// === 3. Animation des albums au scroll ===
const albums = document.querySelectorAll(".album");
window.addEventListener("scroll", () => {
  albums.forEach(album => {
    const rect = album.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      album.classList.add("show");
    }
  });
});

// === 4. Progress bar scroll ===
const progressBar = document.createElement("div");
progressBar.id = "progress-bar";
document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const scrolled = (scrollTop / docHeight) * 100;
  progressBar.style.width = scrolled + "%";
});

// === 5. Matrix Rain ===
const canvas = document.getElementById("matrix");
if (canvas) {
  const ctx = canvas.getContext("2d");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const letters = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const fontSize = 16;
  let columns = Math.floor(canvas.width / fontSize);
  let drops = Array(columns).fill(1);

  function draw() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#D20103";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
      const text = letters[Math.floor(Math.random() * letters.length)];
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  setInterval(draw, 33);
}
</script>