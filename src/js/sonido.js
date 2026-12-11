const elementos = document.querySelectorAll('.sonido');
const sonidoHover = new Audio('media/audio/Menu.mp3');

elementos.forEach(elemento => {
    elemento.addEventListener('mouseenter', () => {

      sonidoHover.currentTime = 0; 
      
      sonidoHover.play().catch(error => {
        console.log("El navegador bloqueó el sonido hasta que el usuario interactúe con la página.");
      });
    });
});