(function () {
 'use strict';
 var video = document.getElementById('video-destaque');
 var toggle = document.getElementById('video-toggle');
 var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 var status = document.getElementById('demo-status');
 function syncVideo() { toggle.textContent = video.paused ? 'Reproduzir destaque' : 'Pausar destaque'; toggle.setAttribute('aria-pressed', String(video.paused)); }
 if (reduced) video.pause();
 video.addEventListener('play', syncVideo); video.addEventListener('pause', syncVideo); syncVideo();
 toggle.addEventListener('click', function () { if (video.paused) video.play().catch(function () { status.textContent = 'O vídeo não pôde ser reproduzido neste navegador.'; }); else video.pause(); });
 document.querySelector('.demo-play').addEventListener('click', function () { status.textContent = 'Este é um estudo de interface. Não há serviço de streaming integrado.'; });
 if (window.jQuery && jQuery.fn.slick) jQuery('.vitrine-flex').slick({
  dots:false, arrows:true, infinite:false, speed:350, slidesToShow:6, slidesToScroll:1,
  autoplay:!reduced, autoplaySpeed:4500, pauseOnHover:true, pauseOnFocus:true,
  prevArrow:'<button type="button" class="carousel-arrow previous" aria-label="Voltar na vitrine">‹</button>',
  nextArrow:'<button type="button" class="carousel-arrow next" aria-label="Avançar na vitrine">›</button>',
  responsive:[{breakpoint:1000,settings:{slidesToShow:4}},{breakpoint:768,settings:{slidesToShow:3}},{breakpoint:480,settings:{slidesToShow:2}}]
 });
})();
