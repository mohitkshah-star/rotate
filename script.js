const circle = document.getElementById("circle");

let isDragging = false;
let startAngle = 0;
let currentRotation = 0;
let lastAngle = 0;
let velocity = 0;
let animationFrame;

function getAngle(x, y) {
  const rect = circle.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  return Math.atan2(y - centerY, x - centerX) * (180 / Math.PI);
}

circle.addEventListener("mousedown", startDrag);
circle.addEventListener("touchstart", startDrag, { passive: true });

function startDrag(e) {
  isDragging = true;
  cancelAnimationFrame(animationFrame);

  const x = e.touches ? e.touches[0].clientX : e.clientX;
  const y = e.touches ? e.touches[0].clientY : e.clientY;
  startAngle = getAngle(x, y);
  lastAngle = startAngle;

  document.addEventListener("mousemove", onDrag);
  document.addEventListener("touchmove", onDrag, { passive: true });
  document.addEventListener("mouseup", stopDrag);
  document.addEventListener("touchend", stopDrag);
}

function onDrag(e) {
  if (!isDragging) return;
  const x = e.touches ? e.touches[0].clientX : e.clientX;
  const y = e.touches ? e.touches[0].clientY : e.clientY;

  const angle = getAngle(x, y);
  let delta = angle - lastAngle;

  // Handle wrap-around so rotation is smooth
  if (delta > 180) delta -= 360;
  else if (delta < -180) delta += 360;

  currentRotation += delta;
  circle.style.transform = `rotate(${currentRotation}deg)`;
  velocity = delta;
  lastAngle = angle;
}

function stopDrag() {
  isDragging = false;

  document.removeEventListener("mousemove", onDrag);
  document.removeEventListener("touchmove", onDrag);
  document.removeEventListener("mouseup", stopDrag);
  document.removeEventListener("touchend", stopDrag);

  applyMomentum();
}

function applyMomentum() {
  if (Math.abs(velocity) < 0.1) return;
  velocity *= 0.95; // friction
  currentRotation += velocity;
  circle.style.transform = `rotate(${currentRotation}deg)`;
  animationFrame = requestAnimationFrame(applyMomentum);
}
