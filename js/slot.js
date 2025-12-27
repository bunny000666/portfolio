const symbols = ["☠️", "⚓", "🏴‍☠️", "💰"];
let spinning = false;

document.addEventListener("click", (e) => {
  if (!e.target.classList.contains("slot-spin-btn")) return;
  if (spinning) return;

  spinning = true;
  e.target.disabled = true;

  const reels = e.target
    .closest(".game-card")
    .querySelectorAll(".reel");

  let spinsLeft = reels.length;

  reels.forEach((reel, index) => {
    let count = 0;
    const interval = setInterval(() => {
      reel.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];
      count++;

      if (count > 10 + index * 5) {
        clearInterval(interval);
        spinsLeft--;

        if (spinsLeft === 0) {
          spinning = false;
          e.target.disabled = false;
        }
      }
    }, 100);
  });
});
// Hyper-casual car movement (stable version)
window.addEventListener("load", () => {
    const car = document.getElementById("car");
    if (!car) return;
  
    let lanePositions = [40, 110, 180]; // left, center, right
    let currentLane = 1;
  
    document.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        currentLane = Math.max(0, currentLane - 1);
      }
  
      if (e.key === "ArrowRight") {
        currentLane = Math.min(lanePositions.length - 1, currentLane + 1);
      }
  
      car.style.left = lanePositions[currentLane] + "px";
    });
  });
// Children interactive paint demo (click + drag)
window.addEventListener("load", () => {
    const board = document.getElementById("kidsBoard");
    if (!board) return;
  
    let isDrawing = false;
  
    const colors = ["#f43f5e", "#22c55e", "#3b82f6", "#facc15", "#a855f7"];
  
    function paintDot(x, y) {
      const dot = document.createElement("div");
  
      const color = colors[Math.floor(Math.random() * colors.length)];
  
      dot.style.width = "16px";
      dot.style.height = "16px";
      dot.style.borderRadius = "50%";
      dot.style.background = color;
      dot.style.position = "absolute";
  
      const rect = board.getBoundingClientRect();
      dot.style.left = x - rect.left - 8 + "px";
      dot.style.top = y - rect.top - 8 + "px";
  
      board.appendChild(dot);
    }
  
    board.addEventListener("mousedown", (e) => {
      isDrawing = true;
      paintDot(e.clientX, e.clientY);
    });
  
    board.addEventListener("mousemove", (e) => {
      if (!isDrawing) return;
      paintDot(e.clientX, e.clientY);
    });
  
    document.addEventListener("mouseup", () => {
      isDrawing = false;
    });
  });
  
