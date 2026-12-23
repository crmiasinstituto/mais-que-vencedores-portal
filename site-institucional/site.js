{
  const $ = (id) => document.getElementById(id);

  // Menu no celular
  const menu = $('menu'), nav = $('nav');
  const abrir = (v) => { menu.setAttribute('aria-expanded', v); nav.classList.toggle('aberto', v); };
  menu.onclick = () => abrir(menu.getAttribute('aria-expanded') !== 'true');
  nav.onclick = (e) => { if (e.target.closest('a')) abrir(false); };

  // Agenda: esconde o que já passou (data de Brasília)
  const hoje = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date());
  document.querySelectorAll('#eventos li').forEach((li) => { li.hidden = li.dataset.fim < hoje; });

  // Depoimentos: o YouTube só carrega depois do clique
  const video = $('video'), quadro = video.querySelector('div');
  document.querySelectorAll('[data-v]').forEach((b) => {
    b.setAttribute('aria-label', 'Assistir: ' + b.nextElementSibling.textContent);
    b.onclick = () => {
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.v}?autoplay=1&rel=0`;
      f.allow = 'autoplay; encrypted-media; fullscreen';
      f.title = b.nextElementSibling.textContent;
      quadro.replaceChildren(f);
      video.showModal();
    };
  });
  $('fechar').onclick = () => video.close();
  video.onclick = (e) => { if (e.target === video) video.close(); };
  video.onclose = () => quadro.replaceChildren();

  // Contato: monta a mensagem no WhatsApp
  $('form').onsubmit = (e) => {
    e.preventDefault();
    const t = `Olá! Meu nome é ${$('nome').value.trim()}.\nAssunto: ${$('assunto').value}\n\n${$('msg').value.trim()}`;
    location.href = 'https://wa.me/5571992940000?text=' + encodeURIComponent(t);
  };

  $('ano').textContent = new Date().getFullYear();
}
