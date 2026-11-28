// --- Lógica de los nombres ---
const nombres = {
  madrina: "MADRINA",
  maria: "MARÍA", // Cámbialo por el nombre real de tu madrina
  default: "MADRINA"
};

const params = new URLSearchParams(window.location.search);
const clave = params.get("para");
const nombre = nombres[clave] || nombres["default"];

document.querySelector("h3").textContent = `¡¡FELICIDADES, ${nombre}!!`;

// --- Lógica de los Confetis ---
const canvas = document.createElement("canvas");
document.body.appendChild(canvas);
const ctx = canvas.getContext("2d");

canvas.style.position = "fixed";
canvas.style.top = "0";
canvas.style.left = "0";
canvas.style.width = "100%";
canvas.style.height = "100%";
canvas.style.pointerEvents = "none"; 
canvas.style.zIndex = "9999";

let width = window.innerWidth;
let height = window.innerHeight;
canvas.width = width;
canvas.height = height;

const colors = ["#f44336", "#e91e63", "#9c27b0", "#2196f3", "#4caf50", "#ffeb3b", "#ff9800", "#fce4ec"];
const confetis = [];
const cantidadConfeti = 100; // Puedes subir o bajar este número

class Confeti {
  constructor() {
    this.x = Math.random() * width;
    this.y = Math.random() * height - height;
    this.size = Math.random() * 10 + 5;
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.speedY = Math.random() * 3 + 2;
    this.speedX = Math.random() * 2 - 1;
    this.rotation = Math.random() * 360;
    this.rotationSpeed = Math.random() * 2 - 1;
  }

  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    this.rotation += this.rotationSpeed;

    if (this.y > height) {
      this.y = -10;
      this.x = Math.random() * width;
    }
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation * Math.PI / 180);
    ctx.fillStyle = this.color;
    
    ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size / 2);
    
    ctx.restore();
  }
}

for (let i = 0; i < cantidadConfeti; i++) {
  confetis.push(new Confeti());
}

function animate() {
  ctx.clearRect(0, 0, width, height);
  confetis.forEach(confeti => {
    confeti.update();
    confeti.draw();
  });
  requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize", () => {
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width;
  canvas.height = height;
});