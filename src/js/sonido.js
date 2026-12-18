const elementos = document.querySelectorAll('.sonido');
const sonidoHover = new Audio();
let usarMp3 = false;

sonidoHover.src = 'media/audio/Menu.ogg';

sonidoHover.addEventListener('error', () => {
  if (usarMp3) return;

  usarMp3 = true;
  sonidoHover.src = 'media/audio/Menu.mp3';
  sonidoHover.load();
});


elementos.forEach(elemento => {
    elemento.addEventListener('mouseenter', () => {

      sonidoHover.currentTime = 0; 
      
      sonidoHover.play().catch(error => {
        console.log("El navegador bloqueó el sonido hasta que el usuario interactúe con la página.");
      });
    });
});