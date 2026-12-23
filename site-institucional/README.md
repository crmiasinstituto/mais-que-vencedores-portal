# Site institucional do IAS Instituto

Site estático (HTML, CSS e JS, sem build), independente do portal + que Vencedores. O site oficial fica na Klickpages (Hotmart Pages), na raiz de `iasinstitute.com.br`; a cópia de teste é https://ias-instituto-site.netlify.app.

## Publicar

1. Edite `index.html`, `estilo.css` ou `site.js`.
2. Rode `python3 gerar-klickpages.py`. Ele cria `klickpages.html`, um bloco único com fotos e fontes embutidas. Não edite esse arquivo à mão.
3. Na Klickpages, cole todo o conteúdo no elemento HTML da página inicial e publique.

## Editar

- **Agenda:** em `index.html`, seção `#agenda`, copie um `<li>` e ajuste data, texto e link. `data-fim` é o último dia do evento; depois dele o item some sozinho.
- **WhatsApp:** o número aparece em `index.html` e em `site.js` (`5571992940000`).
- **Domínio:** as páginas de venda (como `/reprograme-se-10x-2027`) ficam em `iasinstitute.com.br` na Klickpages. Não aponte o DNS do domínio para outro servidor sem antes garantir que essas páginas continuem no ar.
