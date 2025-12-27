fetch("partials/hero.html?v=" + Date.now())
  .then(res => res.text())
  .then(html => {
    document.getElementById("hero").innerHTML = html;
  });

fetch("partials/featured-games.html?v=" + Date.now())
  .then(res => res.text())
  .then(html => {
    document.getElementById("featured-games").innerHTML = html;
  });
// Hero mouse-follow glow
window.addEventListener("load", () => {
    const hero = document.querySelector(".hero");
    const glow = document.getElementById("heroGlow");
  
    if (!hero || !glow) return;
  
    hero.addEventListener("mousemove", (e) => {
      const rect = hero.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
  
      glow.style.transform = `translate(${x - 210}px, ${y - 210}px)`;
    });
  
    hero.addEventListener("mouseleave", () => {
      glow.style.transform = "translate(-50%, -50%)";
    });
  });
  // Scroll indicator click
window.addEventListener("load", () => {
    const indicator = document.querySelector(".scroll-indicator");
    const target = document.getElementById("featured-games");
  
    if (!indicator || !target) return;
  
    indicator.addEventListener("click", () => {
      target.scrollIntoView({ behavior: "smooth" });
    });
  });
  