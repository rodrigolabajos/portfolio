// Año actual en el pie de página
document.getElementById('year').textContent = new Date().getFullYear();

// Si el usuario prefiere menos movimiento, la furgoneta se queda quieta en la parada "Ahora"
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const van = document.getElementById('van');
  van.querySelector('animateMotion').remove();
  van.setAttribute('cx', 320);
  van.setAttribute('cy', 240);
  van.setAttribute('r', 5);
}
