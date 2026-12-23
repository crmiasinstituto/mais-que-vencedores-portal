# Site institucional do IAS Instituto

Site estático (HTML, CSS e JS, sem build), independente do portal + que Vencedores. O site oficial fica na Klickpages (Hotmart Pages), na raiz de `iasinstitute.com.br`; a cópia de teste é https://ias-instituto-site.netlify.app.

## Publicar

1. Edite `index.html`, `estilo.css` ou `site.js`.
2. Rode `python3 gerar-klickpages.py`. Ele cria `klickpages.html`, um bloco único com fotos e fontes embutidas. Também cria `klickpages-links.html`, a página `/links` (logo, agenda e atalhos). Não edite esses arquivos à mão.
3. Publique a pasta no Netlify e use o botão de https://ias-instituto-site.netlify.app/copiar.html para copiar o bloco.
4. Na Klickpages, substitua todo o conteúdo do elemento HTML da página inicial pelo bloco e publique. Não cole `index.html`: sem os arquivos ao lado, ele aparece sem estilo e sem fotos.

## Editar

- **Agenda:** em `index.html`, seção `#agenda`, copie um `<li>` e ajuste data, texto e link. `data-fim` é o último dia do evento; depois dele o item some sozinho.
- **WhatsApp:** o número aparece em `index.html` e em `site.js` (`5571992940000`).
- **Domínio:** as páginas de venda (como `/reprograme-se-10x-2027`) ficam em `iasinstitute.com.br` na Klickpages. Não aponte o DNS do domínio para outro servidor sem antes garantir que essas páginas continuem no ar.
