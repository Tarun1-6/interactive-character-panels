let x = 0, y = 0;

document.addEventListener("mousemove", (e) => {
  x += (e.clientX - x) * 0.15;
  y += (e.clientY - y) * 0.15;

  document.documentElement.style.setProperty("--x", `${x}px`);
  document.documentElement.style.setProperty("--y", `${y}px`);
});
