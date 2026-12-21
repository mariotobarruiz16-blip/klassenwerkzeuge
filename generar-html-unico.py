"""Genera un único archivo HTML autónomo del Asistente de profesor para compartir.

Mete calm.css y los .js dentro de cada página, y las páginas internas (herramientas,
Sachunterricht, Bingo) dentro de index.html. Los iframes que pedían «x.html» reciben
ahora el contenido con srcdoc (misma procedencia, así localStorage sigue compartido).

Uso:  python generar-html-unico.py
Salida: Compartir/Asistente de profesor.html
Las fuentes de Google se descargan una vez a fuentes/ y se incrustan (funciona sin internet).
"""
import base64
import json
import pathlib
import re
import urllib.request

AQUI = pathlib.Path(__file__).resolve().parent
SALIDA = AQUI / "Compartir" / "Asistente de profesor.html"

PAGINAS = [
    "einmaleins.html", "karteikarten.html", "gluecksrad.html", "uhr.html", "timer.html",
    "wuerfel.html", "werken.html", "kunst.html", "sachunterricht.html",
    "bingo.html", "mathe-bingo.html",
]


def leer(nombre: str) -> str:
    return (AQUI / nombre).read_text(encoding="utf-8-sig")


FUENTES_CSS = [
    "https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@300;400;500;600&display=swap",
    "https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=Nunito:wght@500;700;800&display=swap",
]
CACHE = AQUI / "fuentes"  # copia local: tras la primera vez se genera sin internet
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36"
MARCA = "/*KW-FUENTES*/"


def descargar(url: str, archivo: str) -> bytes:
    ruta = CACHE / archivo
    if not ruta.exists():
        CACHE.mkdir(exist_ok=True)
        with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA})) as r:
            ruta.write_bytes(r.read())
    return ruta.read_bytes()


def fuentes() -> str:
    """@font-face con las fuentes (subconjunto latin, con äöüß y €) como data: URI."""
    grupos = {}
    for i, url in enumerate(FUENTES_CSS):
        css = descargar(url, f"fuentes{i}.css").decode("utf-8")
        for sub, bloque in re.findall(r"/\* ([\w-]+) \*/\s*@font-face\s*\{(.*?)\}", css, re.S):
            if sub != "latin":
                continue
            fam = re.search(r"font-family:\s*'([^']+)'", bloque).group(1)
            est = re.search(r"font-style:\s*(\w+)", bloque).group(1)
            peso = int(re.search(r"font-weight:\s*(\d+)", bloque).group(1))
            woff = re.search(r"url\((https://[^)]+\.woff2)\)", bloque).group(1)
            g = grupos.setdefault((fam, est, woff), [peso, peso])
            g[0], g[1] = min(g[0], peso), max(g[1], peso)
    out = []
    for (fam, est, woff), (p0, p1) in grupos.items():
        datos = base64.b64encode(descargar(woff, woff.rsplit("/", 1)[1])).decode()
        out.append(f"@font-face{{font-family:'{fam}';font-style:{est};font-weight:{p0} {p1};font-display:swap;"
                   f"src:url(data:font/woff2;base64,{datos}) format('woff2')}}")
    return "\n".join(out)


def incrustar(html: str) -> str:
    css = re.sub(r'@import url\("https://fonts\.googleapis\.com[^"]*"\);', MARCA, leer("calm.css"))
    if MARCA not in css:
        raise SystemExit("calm.css ha cambiado: no encuentro el @import de Google Fonts")
    html = html.replace('<link rel="stylesheet" href="calm.css">', "<style>\n" + css + "\n</style>")
    # Fuentes de Google de sachunterricht.html: ya van en las fuentes incrustadas
    html = re.sub(r'<link rel="preconnect" href="https://fonts\.g[^>]*>|<link href="https://fonts\.googleapis\.com[^>]*>', "", html)

    def js(m: re.Match) -> str:
        codigo = leer(m.group(1))
        if "</script" in codigo.lower():
            raise SystemExit(f"{m.group(1)} contiene </script: no se puede incrustar")
        return "<script>\n" + codigo + "\n</script>"

    html = re.sub(r'<script src="([\w.-]+\.js)"></script>', js, html)
    restos = re.findall(r'(?:src|href)="(?!https?:|#|data:)[^"]+\.(?:js|css|html)"', html)
    if restos:
        raise SystemExit(f"Quedan referencias a archivos locales: {restos}")
    if "fonts.googleapis" in html or "fonts.gstatic" in html:
        raise SystemExit("Quedan fuentes de Google sin incrustar")
    return html


def main() -> None:
    paginas = {p: incrustar(leer(p)) for p in PAGINAS}
    # Las fuentes van una sola vez; el puente las pone en cada página al abrirla
    paginas["_fuentes"] = fuentes()
    datos = json.dumps(paginas, ensure_ascii=False).replace("</", "<\\/")
    puente = (
        '<script id="kw-paginas" type="application/json">' + datos + "</script>\n"
        "<script>/* Versión de un solo archivo: las páginas internas y las fuentes van incrustadas */\n"
        "(function(){const P=JSON.parse(document.getElementById('kw-paginas').textContent),"
        "o=Element.prototype.setAttribute,s=document.createElement('style');\n"
        "s.textContent=P._fuentes;document.head.appendChild(s);\n"
        "Element.prototype.setAttribute=function(n,v){if(this.tagName==='IFRAME'&&n==='src'&&P[v]&&v!=='_fuentes')"
        f"o.call(this,'srcdoc',P[v].split('{MARCA}').join(P._fuentes));return o.call(this,n,v)}};}})();\n</script>\n"
    )
    index = incrustar(leer("index.html"))
    if 'name="claude:search"' not in index:
        index = re.sub(r"(</title>)", r'\1\n<meta name="claude:search" content="Klassenwerkzeuge für die Volksschule (3. und 4. Klasse): '
                       r'Arbeitsblätter für Mathe, Deutsch und Englisch erstellen und drucken, Sachunterricht, Werken und Kunst. '
                       r'Dazu Hilfsmittel für den Unterricht wie Timer, Lärmampel, Glücksrad, Würfel und Uhrzeit sowie Spiele wie Bingo, '
                       r'Einmaleins und Karteikarten. Ruhiges grün-elfenbeinfarbenes Design.">', index, count=1)
    # El puente debe ir antes de cualquier script de la página
    pos = index.find("<script")
    index = index[:pos] + puente + index[pos:]
    SALIDA.parent.mkdir(exist_ok=True)
    SALIDA.write_text(index, encoding="utf-8")
    print(f"{SALIDA}  ({SALIDA.stat().st_size / 1024 / 1024:.1f} MB)")


if __name__ == "__main__":
    main()
