#!/usr/bin/env python3
"""Gera klickpages.html: o site inteiro em um bloco, para colar no elemento HTML da Klickpages."""
import base64, mimetypes, pathlib, re

raiz = pathlib.Path(__file__).parent
html, css, js = ((raiz / n).read_text() for n in ("index.html", "estilo.css", "site.js"))
mimetypes.add_type("image/webp", ".webp"); mimetypes.add_type("font/woff2", ".woff2")

def embutir(caminho):
    return f"data:{mimetypes.guess_type(caminho)[0]};base64," + base64.b64encode((raiz / caminho).read_bytes()).decode()

def linha(t):
    return re.sub(r"\s*\n\s*", " ", t).strip()

css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)

def restringir(css, id):
    """Limita o CSS a um bloco, para não conflitar com o resto da página da Klickpages."""
    def seletor(s):
        s = s.strip()
        if s == "html": return f"html:has({id})"
        if s in ("body", ":root"): return id
        return f"{id} {s}"
    css = re.sub(r"([^{}]+)\{", lambda m: m[0] if m[1].strip().startswith("@") else ",".join(map(seletor, m[1].split(","))) + "{", css)
    css = re.sub(r"url\((fonts/[^)]+)\)", lambda m: f'url("{embutir(m[1])}")', css)
    return f"{id}{{width:100%;text-align:left}}{id},{id} *::before,{id} *::after{{box-sizing:border-box}}" + linha(css)

def gravar(nome, saida):
    assert not re.search(r"(img|fonts)/", re.sub(r"base64,[A-Za-z0-9+/=]+|image/", "", saida)), "sobrou arquivo sem embutir"
    (raiz / nome).write_text(saida)
    print(f"{nome}: {len(saida.encode()) / 1024:.0f} KB")

def largura_total(id):
    """Tira as margens que a Klickpages põe em volta do bloco."""
    return (
        f"html:has({id}),html:has({id}) body,:has({id}){{margin-top:0!important;padding-top:0!important;border-top:0!important}}"
        f":has({id}){{max-width:none!important;padding-left:0!important;padding-right:0!important}}"
        f'[class*="ls-"]:has({id}){{width:100%!important;margin-left:0!important;margin-right:0!important;flex:1 1 auto!important;align-self:stretch!important}}'
    )

corpo = re.search(r"<body>(.*)</body>", html, re.S)[1]
corpo = re.sub(r"<script src=.*?</script>|<!--.*?-->", "", corpo, flags=re.S)
corpo = re.sub(r'src="(img/[^"]+)"', lambda m: f'src="{embutir(m[1])}"', corpo)
dados = re.search(r'<script type="application/ld\+json">.*?</script>', html, re.S)[0]
js = re.sub(r"/\*.*?\*/", "", js, flags=re.S)

gravar("klickpages.html", f'<style>{largura_total("#ias")}{restringir(css, "#ias")}</style>{linha(dados)}<div id="ias" lang="pt-BR">{linha(corpo)}</div><script>{linha(js)}</script>')

# Página /links: logo, agenda e atalhos
agenda = re.search(r'<section class="secao agenda".*?</section>', corpo, re.S)[0]
usadas = set(re.findall(r'[\w-]+', " ".join(re.findall(r'class="([^"]+)"', agenda))))
def serve(sel):
    return all(c in usadas for c in re.findall(r"\.([a-zA-Z][\w-]*)", sel)) and all(i == "eventos" for i in re.findall(r"#([a-zA-Z][\w-]*)", sel)) and sel.strip() not in ("html", "dialog", "dialog::backdrop", "dialog iframe")
def filtrar(m):
    if m[1].strip().startswith("@font-face"): return m[0]
    sel = [x for x in m[1].split(",") if serve(x)]
    return ",".join(sel) + "{" + m[2] + "}" if sel else ""
css_agenda = re.sub(r"([^{}]+)\{([^{}]*)\}", filtrar, css)
js_agenda = "(function () { var hoje = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date()); document.querySelectorAll('#ias-agenda #eventos li').forEach(function (li) { li.hidden = hoje > li.getAttribute('data-fim'); }); })();"
extra = (
    "#ias-agenda .barra{background:var(--preto);color:#fff}"
    "#ias-agenda .barra>div{max-width:1320px;margin:auto;padding:18px var(--lado);display:flex;flex-wrap:wrap;gap:6px 32px;align-items:center;justify-content:center}"
    "#ias-agenda .barra img{width:150px}"
    "#ias-agenda .secao{padding-block:clamp(36px,5vw,72px)}"
)
logo = re.search(r'<img src="data:[^"]+" alt="IAS Instituto"[^>]*>', corpo)[0]
site = "https://iasinstitute.com.br/"
topo = f'<header class="barra"><div><a href="{site}">{logo}</a></div></header>'
atalhos = [("Conhecer o IAS Instituto", site), ("WhatsApp", "https://wa.me/5571992940000"),
           ("Instagram", "https://www.instagram.com/isaac.santos.pnl/"), ("YouTube", "https://www.youtube.com/@IsaacSantosNLP-COACHING")]
rodape = '<footer class="barra"><div>' + "".join(f'<a class="link" href="{u}">{t}</a>' for t, u in atalhos) + "</div></footer>"
miolo = linha(agenda).replace(' id="agenda"', "").replace("<h2>Agenda</h2>", "<h1>Agenda</h1>")
gravar("klickpages-links.html", f'<style>{largura_total("#ias-agenda")}{restringir(css_agenda, "#ias-agenda")}{extra}</style><div id="ias-agenda" lang="pt-BR">{topo}{miolo}{rodape}</div><script>{js_agenda}</script>')
