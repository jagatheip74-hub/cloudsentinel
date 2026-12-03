// Demo-only metric animation. Replace this with API data from the backend when ready.
const randomize = (base, spread) => Math.max(5, Math.min(95, base + Math.round((Math.random() - 0.5) * spread)));
function updateDemoMetrics() {
  const cpu = randomize(34, 12);
  const memory = randomize(62, 8);
  const cpuText = document.getElementById('cpu');
  const memoryText = document.getElementById('memory');
  if (!cpuText || !memoryText) return;
  cpuText.textContent = `${cpu}%`;
  memoryText.textContent = `${memory}%`;
  document.getElementById('cpu-bar').style.width = `${cpu}%`;
  document.getElementById('memory-bar').style.width = `${memory}%`;
}
setInterval(updateDemoMetrics, 5000);
