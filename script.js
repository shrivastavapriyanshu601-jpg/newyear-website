// PAGE SWITCH
document.getElementById("enterBtn").onclick = () => {
  document.getElementById("home").style.display = "none";
  document.getElementById("main").classList.remove("hidden");
};

// FIREWORKS
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = innerWidth;
canvas.height = innerHeight;

function firework() {
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height / 2;
  const r = Math.random() * 3 + 2;

  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = `hsl(${Math.random() * 360},100%,60%)`;
  ctx.fill();
}

setInterval(() => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < 50; i++) firework();
}, 800);

// PROMISE INTERACTION
function savePromise() {
  const text = document.getElementById("promise").value;
  document.getElementById("output").innerText =
    text ? `✨ Your 2026 promise: ${text}` : "Write something first 💭";
}
