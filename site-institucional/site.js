/* O gerador junta este arquivo em uma linha só: use apenas comentários de bloco e ponto e vírgula no fim. */
(function () {
  var $ = function (id) { return document.getElementById(id); };

  /* Menu no celular */
  var menu = $('menu'), nav = $('nav');
  var abrir = function (v) { menu.setAttribute('aria-expanded', v); nav.classList.toggle('aberto', v); };
  menu.onclick = function () { abrir(menu.getAttribute('aria-expanded') !== 'true'); };
  nav.onclick = function (e) { if (e.target.closest('a')) { abrir(false); } };

  /* Agenda: esconde o que já passou (data de Brasília) */
  var hoje = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date());
  document.querySelectorAll('#eventos li').forEach(function (li) { li.hidden = hoje > li.getAttribute('data-fim'); });

  /* Depoimentos: o YouTube só carrega depois do clique */
  var video = $('video'), quadro = video.querySelector('div');
  document.querySelectorAll('[data-v]').forEach(function (b) {
    var titulo = b.nextElementSibling.textContent;
    b.setAttribute('aria-label', 'Assistir: ' + titulo);
    b.onclick = function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + b.getAttribute('data-v') + '?autoplay=1&rel=0';
      f.allow = 'autoplay; encrypted-media; fullscreen';
      f.title = titulo;
      quadro.replaceChildren(f);
      video.showModal();
    };
  });
  $('fechar').onclick = function () { video.close(); };
  video.onclick = function (e) { if (e.target === video) { video.close(); } };
  video.onclose = function () { quadro.replaceChildren(); };

  /* Contato: monta a mensagem no WhatsApp */
  $('form').onsubmit = function (e) {
    e.preventDefault();
    e.stopPropagation();
    var t = 'Olá! Meu nome é ' + $('nome').value.trim() + '.\nAssunto: ' + $('assunto').value + '\n\n' + $('msg').value.trim();
    location.href = 'https://wa.me/5571992940000?text=' + encodeURIComponent(t);
  };

  $('ano').textContent = new Date().getFullYear();
})();
