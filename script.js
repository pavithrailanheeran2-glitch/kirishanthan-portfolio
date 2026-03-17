/* 🔥 PARTICLE CANVAS */
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

/* 🔥 RESPONSIVE CANVAS */
function resizeCanvas(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

/* 🔥 PARTICLES */
let particles = [];

for(let i=0;i<100;i++){
  particles.push({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    size: 2,
    speedX: Math.random()-0.5,
    speedY: Math.random()-0.5
  });
}

/* 🔥 ANIMATION */
function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  /* 🎨 COLOR CHANGE BASED ON THEME */
  let color = getComputedStyle(document.body)
              .getPropertyValue('--accent').trim();

  particles.forEach(p=>{
    p.x += p.speedX;
    p.y += p.speedY;

    /* 🔁 RE-ENTER SCREEN */
    if(p.x < 0) p.x = canvas.width;
    if(p.x > canvas.width) p.x = 0;
    if(p.y < 0) p.y = canvas.height;
    if(p.y > canvas.height) p.y = 0;

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
    ctx.fill();
  });

  requestAnimationFrame(animate);
}

animate();

/* 🔥 LIGHT / DARK MODE TOGGLE */
function toggleTheme() {
  document.body.classList.toggle("light-mode");

  let btn = document.querySelector(".btn");

  if(document.body.classList.contains("light-mode")){
    btn.innerHTML = "☀️";
    localStorage.setItem("theme", "light");
  } else {
    btn.innerHTML = "🌙";
    localStorage.setItem("theme", "dark");
  }
}

/* 🔥 LOAD SAVED THEME */
window.onload = function() {
  if(localStorage.getItem("theme") === "light"){
    document.body.classList.add("light-mode");
    document.querySelector(".btn").innerHTML = "☀️";
  }
};