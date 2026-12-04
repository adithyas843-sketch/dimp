import base64, json, mimetypes, re
from pathlib import Path
import streamlit as st
import streamlit.components.v1 as components

st.set_page_config(page_title="Dimple's Birthday Surprise", page_icon="💗", layout="wide")
ROOT = Path(__file__).parent / "website"

@st.cache_data(show_spinner="Preparing the birthday surprise…")
def build_page():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    css = (ROOT / "style.css").read_text(encoding="utf-8")
    js = (ROOT / "script.js").read_text(encoding="utf-8")
    memories = json.loads((ROOT / "memories.json").read_text(encoding="utf-8"))

    def data_uri(path):
        mime = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
        return "data:" + mime + ";base64," + base64.b64encode(path.read_bytes()).decode("ascii")

    assets = {}
    for path in ROOT.rglob("*"):
        if path.is_file() and path.name not in {"index.html", "style.css", "script.js", "README.txt", "memories.json"}:
            rel = path.relative_to(ROOT).as_posix()
            assets[rel] = data_uri(path)

    # Embed font and any local CSS media.
    for rel, uri in assets.items():
        css = css.replace("url('" + rel + "')", "url('" + uri + "')")
        css = css.replace('url("' + rel + '")', 'url("' + uri + '")')
        css = css.replace("url(" + rel + ")", "url(" + uri + ")")

    # Replace fetch() with the bundled memories data.
    js = js.replace(
        "fetch('memories.json').then(r=>r.json())",
        "Promise.resolve({json:()=>Promise.resolve(MEMORIES_DATA)})"
    )
    js = js.replace("url='images/'+encodeURIComponent(m.file)", "url=ASSET_MAP['images/'+m.file]")
    js = js.replace("cake.src=`images/cake-frame-${n}.webp`", "cake.src=ASSET_MAP[`images/cake-frame-${n}.webp`]")
    js = js.replace("cake.src='images/cake-whole.webp'", "cake.src=ASSET_MAP['images/cake-whole.webp']")

    # Inline stylesheet and scripts.
    html = re.sub(r'<link[^>]+href="style\.css"[^>]*>', '<style>' + css + '</style>', html)
    html = html.replace('<script src="script.js"></script>', '')
    for name in ["birthday.mp3", "memories-remix.mp3", "balloon-release.mp4"]:
        html = html.replace('src="' + name + '"', 'src="' + assets[name] + '"')
    for rel, uri in assets.items():
        html = html.replace('src="' + rel + '"', 'src="' + uri + '"')

    payload = (
        "<script>const MEMORIES_DATA=" + json.dumps(memories, ensure_ascii=False) +
        ";const ASSET_MAP=" + json.dumps(assets) + ";</script>"
        "<script>" + js + "</script>"
    )
    return html.replace("</body>", payload + "</body>")

st.markdown(
    "<style>#MainMenu,footer,header{visibility:hidden}.block-container{padding:0!important;max-width:100%!important}[data-testid='stAppViewContainer']{background:#fff8f3}</style>",
    unsafe_allow_html=True
)
try:
    components.html(build_page(), height=940, scrolling=True)
except Exception as exc:
    st.error("The birthday experience could not be loaded.")
    st.exception(exc)
