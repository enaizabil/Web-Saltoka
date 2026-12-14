// Menú desplegable en móvil. Sin JavaScript el menú queda siempre visible.
document.documentElement.classList.add('js');

// Avisos temporales: se ocultan solos desde la fecha de data-hasta (AAAA-MM-DD, hora local del visitante).
document.addEventListener('DOMContentLoaded', function () {
  var hoy = new Date();
  document.querySelectorAll('[data-hasta]').forEach(function (aviso) {
    var f = aviso.getAttribute('data-hasta').split('-');
    if (hoy >= new Date(+f[0], +f[1] - 1, +f[2])) aviso.hidden = true;
  });
});

document.addEventListener('DOMContentLoaded', function () {
  var boton = document.querySelector('.nav-toggle');
  var menu = document.getElementById('menu');
  if (!boton || !menu) return;

  boton.addEventListener('click', function () {
    var abierto = menu.classList.toggle('open');
    boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
  });

  // Vídeos: YouTube solo se carga cuando se pulsa el botón de reproducir.
  document.querySelectorAll('[data-video]').forEach(function (enlace) {
    enlace.addEventListener('click', function (e) {
      e.preventDefault();
      var marco = document.createElement('iframe');
      marco.src = 'https://www.youtube-nocookie.com/embed/' + enlace.getAttribute('data-video') + '?autoplay=1';
      marco.title = enlace.getAttribute('aria-label') || 'YouTube';
      marco.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      marco.allowFullscreen = true;
      enlace.replaceWith(marco);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      menu.classList.remove('open');
      boton.setAttribute('aria-expanded', 'false');
      boton.focus();
    }
  });
});
