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

# CSS: tudo fica restrito a #ias, para não conflitar com o da Klickpages
def seletor(s):
    s = s.strip()
    if s == "html": return "html:has(#ias)"
    if s in ("body", ":root"): return "#ias"
    return "#ias " + s

css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
css = re.sub(r"([^{}]+)\{", lambda m: m[0] if m[1].strip().startswith("@") else ",".join(map(seletor, m[1].split(","))) + "{", css)
css = re.sub(r"url\((fonts/[^)]+)\)", lambda m: f'url("{embutir(m[1])}")', css)
base = (
    "html:has(#ias),html:has(#ias) body,:has(#ias){margin-top:0!important;padding-top:0!important;border-top:0!important}"
    ":has(#ias){max-width:none!important;padding-left:0!important;padding-right:0!important}"
    '[class*="ls-"]:has(#ias){width:100%!important;margin-left:0!important;margin-right:0!important;flex:1 1 auto!important;align-self:stretch!important}'
    "#ias{width:100%;text-align:left}#ias,#ias *::before,#ias *::after{box-sizing:border-box}"
)

corpo = re.search(r"<body>(.*)</body>", html, re.S)[1]
corpo = re.sub(r"<script src=.*?</script>|<!--.*?-->", "", corpo, flags=re.S)
corpo = re.sub(r'src="(img/[^"]+)"', lambda m: f'src="{embutir(m[1])}"', corpo)
dados = re.search(r'<script type="application/ld\+json">.*?</script>', html, re.S)[0]
js = re.sub(r"/\*.*?\*/", "", js, flags=re.S)

saida = f'<style>{base}{linha(css)}</style>{linha(dados)}<div id="ias" lang="pt-BR">{linha(corpo)}</div><script>{linha(js)}</script>'
assert "img/" not in re.sub(r"base64,[A-Za-z0-9+/=]+", "", saida), "sobrou imagem sem embutir"
(raiz / "klickpages.html").write_text(saida)
print(f"klickpages.html: {len(saida.encode()) / 1024:.0f} KB")
