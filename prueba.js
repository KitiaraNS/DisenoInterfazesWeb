const audio = document.getElementById('miAudio'); // Buscamos el audio en el DOM
const msg = document.getElementById('mensaje');   // Buscamos el párrafo de estado
const ctx = document.getElementById('lienzo').getContext('2d'); // Pincel del canvas
audio.addEventListener('play', () => { // Timbre: el usuario pulsa Play
  msg.textContent = 'Reproduciendo audio...';
  ctx.fillStyle = '#16a34a';           // Color verde
  ctx.fillRect(10, 10, 180, 20);       // Dibujamos la barra
});
audio.addEventListener('pause', () => { // Timbre: el usuario pulsa Pausa
  msg.textContent = 'Audio en pausa.';
  ctx.clearRect(0, 0, 200, 40);        // Borramos toda la pizarra
});