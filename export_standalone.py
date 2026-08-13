#!/usr/bin/env python3
"""
Export standalone v3 — image blob URL optimization
Key improvement over v2:
  - All image data URIs stored once in IMG_DATA JS object in shell
  - Page HTML/CSS/JS templates use short placeholders: __KL0__, __KL1__, ...
  - At getBlobUrl() time, placeholders are replaced with blob: URLs (one regex pass)
  - Page blobs shrink from ~1.7 MB → ~0.2 MB → browser parse is 5-8x faster
"""

import os, sys, base64, re, io
from pathlib import Path

try:
    from PIL import Image
    HAS_PIL = True
except ImportError:
    HAS_PIL = False
    print("⚠ Pillow not found — images won't be compressed")

PREVIEW = Path("/Users/echo/Desktop/AICoding /知识大陆APP/.tophant/design-projects/f2598e57-d78a-442b-a358-4a2eb3b6589c/preview")
OUTPUT  = Path("/Users/echo/Desktop/知识大陆-种草笔记-v3.html")

# ─────────────────────────────────────────────
# 1. Collect & compress images → data URIs
# ─────────────────────────────────────────────

img_map = {}   # normalized key → data URI

def compress_to_data_uri(path: Path) -> str:
    ext = path.suffix.lower()
    if ext == '.svg':
        from urllib.parse import quote
        text = path.read_bytes().decode('utf-8', errors='replace')
        return "data:image/svg+xml," + quote(text)
    if not HAS_PIL:
        raw = path.read_bytes()
        mime = 'image/jpeg' if ext in ('.jpg', '.jpeg') else 'image/png'
        return f"data:{mime};base64," + base64.b64encode(raw).decode('ascii')
    try:
        img = Image.open(path)
        if img.mode in ('RGBA', 'P', 'LA'):
            if ext == '.png' and img.mode == 'RGBA':
                buf = io.BytesIO()
                img.save(buf, format='PNG', optimize=True)
                raw = buf.getvalue()
                if len(raw) > 80_000:
                    img2 = img.convert('RGB')
                    buf2 = io.BytesIO()
                    img2.save(buf2, format='JPEG', quality=70, optimize=True)
                    return "data:image/jpeg;base64," + base64.b64encode(buf2.getvalue()).decode('ascii')
                return "data:image/png;base64," + base64.b64encode(raw).decode('ascii')
            img = img.convert('RGB')
        else:
            img = img.convert('RGB')
        buf = io.BytesIO()
        img.save(buf, format='JPEG', quality=72, optimize=True)
        return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode('ascii')
    except Exception as e:
        print(f"  ⚠ compress failed for {path.name}: {e}")
        raw = path.read_bytes()
        mime = 'image/jpeg' if ext in ('.jpg', '.jpeg') else 'image/png'
        return f"data:{mime};base64," + base64.b64encode(raw).decode('ascii')

for subdir in ('assets', 'images'):
    d = PREVIEW / subdir
    if not d.exists():
        continue
    for f in sorted(d.iterdir()):
        if f.is_file() and f.suffix.lower() in ('.svg', '.png', '.jpg', '.jpeg', '.webp'):
            uri = compress_to_data_uri(f)
            for key in (f"./{subdir}/{f.name}", f"{subdir}/{f.name}", f.name):
                img_map[key] = uri

for fname in ('p4.jpg',):
    p = PREVIEW / fname
    if p.exists():
        img_map[f'./{fname}'] = compress_to_data_uri(p)
        img_map[fname] = img_map[f'./{fname}']

unique_count = len({v for v in img_map.values()})
print(f"✓ Collected {unique_count} unique image assets")

# ─────────────────────────────────────────────
# 2. Build placeholder maps
#    Each unique data URI → __KL<N>__
# ─────────────────────────────────────────────

_uri_to_ph: dict = {}   # data URI → '__KL0__'
ph_to_uri:  dict = {}   # '__KL0__' → data URI
key_to_ph:  dict = {}   # './assets/x.jpg' → '__KL0__'

def _get_ph(uri: str) -> str:
    if uri not in _uri_to_ph:
        ph = f"__KL{len(_uri_to_ph)}__"
        _uri_to_ph[uri] = ph
        ph_to_uri[ph] = uri
    return _uri_to_ph[uri]

for key, uri in img_map.items():
    key_to_ph[key] = _get_ph(uri)

print(f"✓ Created {len(ph_to_uri)} image placeholders")

# ─────────────────────────────────────────────
# 3. Replace functions (return placeholders)
# ─────────────────────────────────────────────

def replace_url_refs(text: str) -> str:
    """Replace ./assets/ and ./images/ src refs with placeholders."""
    def _sub(m):
        q, path, eq = m.group(1), m.group(2), m.group(3)
        for key in (path, path.lstrip('./'), path.replace('../', './'), path.split('/')[-1]):
            if key in key_to_ph:
                return q + key_to_ph[key] + eq
        return m.group(0)
    return re.sub(r'(["\'])(\.\.?/(?:assets|images)/[^"\']+)(["\'])', _sub, text)

def replace_css_urls(css: str) -> str:
    """Replace url(...) image refs in CSS with placeholders."""
    def _sub(m):
        url = m.group(1).strip('"\'')
        if url.startswith('data:') or url.startswith('__KL'):
            return m.group(0)
        for key in (url, url.lstrip('./'), url.replace('../', './'), url.split('/')[-1]):
            if key in key_to_ph:
                return f"url('{key_to_ph[key]}')"
        return m.group(0)
    return re.sub(r'url\(\s*([^)]+)\s*\)', _sub, css)

def fix_navigation_in_page(html: str) -> str:
    html = re.sub(
        r"""location\.protocol\s*===?\s*['"]blob:['"]\s*\?\s*window\.parent\.postMessage\(\s*\{[^}]*navigate\s*:\s*['"](\w[\w-]*)['"][^}]*\}\s*,\s*['"][*]['"]\s*\)\s*:\s*location\.href\s*=\s*['"][^'"]*['"]""",
        r"window.parent.postMessage({navigate:'\1'},'*')",
        html, flags=re.DOTALL
    )
    html = re.sub(
        r"""onclick\s*=\s*["']\s*location\.href\s*=\s*['"]\.\/([^'"]+)\.html['"]\s*["']""",
        r"""onclick="window.parent.postMessage({navigate:'\1'},'*')" """,
        html
    )
    html = re.sub(
        r"""location\.href\s*=\s*['"]\.\/([^'"]+)\.html['"]""",
        r"window.parent.postMessage({navigate:'\1'},'*')",
        html
    )
    html = re.sub(
        r"""if\s*\(\s*location\.protocol\s*===?\s*["']blob:["']\s*\)\s*\{[^}]*postMessage[^}]*navigate[^}]*['"](\w[\w-]*)['"][^}]*\}[^}]*else\s*\{[^}]*\}""",
        r"window.parent.postMessage({navigate:'\1'},'*');",
        html, flags=re.DOTALL
    )
    html = re.sub(r"""location\.protocol\s*===?\s*['"]blob:['"]\s*\?""", "true ?", html)
    html = re.sub(r"""location\.protocol\s*===?\s*['"]blob:['"]\b""",    "true",   html)
    return html

# ─────────────────────────────────────────────
# 4. Load CSS (with placeholder refs)
# ─────────────────────────────────────────────

css_files_order = ['kl-tokens', 'home', 'community', 'app', 'main']
css_contents = {}
for name in css_files_order:
    p = PREVIEW / 'styles' / f'{name}.css'
    css_contents[name] = replace_css_urls(p.read_text(encoding='utf-8')) if p.exists() else ''

css_contents['app'] += """
/* Standalone fix: scope canvas pseudo-elements to ranking page only */
.canvas::before, .canvas::after { display: none !important; }
.ranking-page .canvas::before, .ranking-page .canvas::after { display: block !important; }
"""
print("✓ CSS loaded")

# ─────────────────────────────────────────────
# 5. Load JS (with placeholder refs)
# ─────────────────────────────────────────────

js_contents = {}
for name in ('data', 'home', 'community', 'app'):
    p = PREVIEW / 'scripts' / f'{name}.js'
    if p.exists():
        js = replace_url_refs(p.read_text(encoding='utf-8'))
        js_contents[name] = js
    else:
        js_contents[name] = ''

js_contents['app'] = js_contents['app'].replace(
    'location.href = "./" + page + ".html";',
    '/* standalone: postMessage handles navigation */'
)
js_contents['home'] = js_contents['home'].replace(
    'getElementById("enterRanking")',
    'getElementById("enterRankingFull")'
)
for name in js_contents:
    js_contents[name] = re.sub(r"""location\.protocol\s*===?\s*['"]blob:['"]\s*\?""", "true ?", js_contents[name])
    js_contents[name] = re.sub(r"""location\.protocol\s*===?\s*['"]blob:['"]\b""",    "true",   js_contents[name])
    # Blob URLs respect loading="lazy" (unlike inline data URIs which decode synchronously).
    # Force eager loading so all images appear immediately in the prototype.
    js_contents[name] = js_contents[name].replace('loading="lazy"', 'loading="eager"')
    js_contents[name] = js_contents[name].replace("loading='lazy'", "loading='eager'")

# Also patch HTML pages for any lazy imgs in static markup
def patch_lazy(html: str) -> str:
    return html.replace('loading="lazy"', 'loading="eager"').replace("loading='lazy'", "loading='eager'")

print("✓ JS loaded")

# ─────────────────────────────────────────────
# 6. Build page HTML templates (lightweight — no data URIs)
# ─────────────────────────────────────────────

PAGE_FILES = {
    'index':             PREVIEW / 'index.html',
    'hot-discuss':       PREVIEW / 'hot-discuss.html',
    'ranking':           PREVIEW / 'ranking.html',
    'compose-note':      PREVIEW / 'compose-note.html',
    'compose-telegraph': PREVIEW / 'compose-telegraph.html',
}
PAGE_DEPS = {
    'index':             {'css': ['kl-tokens', 'home', 'community'], 'js': ['data', 'home', 'community']},
    'hot-discuss':       {'css': ['kl-tokens', 'home'],              'js': []},
    'ranking':           {'css': ['kl-tokens', 'app'],               'js': ['data', 'app']},
    'compose-note':      {'css': ['kl-tokens'],                      'js': []},
    'compose-telegraph': {'css': ['kl-tokens'],                      'js': []},
}

def extract_between(html, open_tag, close_tag):
    s = html.find(open_tag); e = html.find(close_tag)
    if s == -1 or e == -1: return ''
    return html[s + len(open_tag):e].strip()

def extract_head_styles(html):
    head_end = html.find('</head>')
    head = html[:head_end] if head_end > 0 else html
    return '\n'.join(m.group(1).strip() for m in re.finditer(r'<style[^>]*>(.*?)</style>', head, re.DOTALL))

def build_page_html(name, raw_html, css_names, js_names):
    font_links = re.findall(r'<link[^>]+fonts\.(?:googleapis|gstatic)[^>]+/?>', raw_html)
    body_content = extract_between(raw_html, '<body>', '</body>')
    if not body_content:
        m = re.search(r'<body[^>]*>(.*)</body>', raw_html, re.DOTALL)
        body_content = m.group(1).strip() if m else raw_html

    page_styles = extract_head_styles(raw_html)
    body_content = replace_url_refs(body_content)
    body_content = replace_css_urls(body_content)
    body_content = patch_lazy(body_content)
    body_content = re.sub(r'<script\s[^>]*src=["\'][^"\']*["\'][^>]*>\s*</script>', '', body_content)
    body_content = fix_navigation_in_page(body_content)
    body_content = re.sub(
        r'<div[^>]+class=["\']tweaks-panel["\'][^>]*>.*?</div>\s*(?=<script|</body)',
        '', body_content, flags=re.DOTALL
    )
    body_content = re.sub(
        r'<script[^>]*>\s*\(function\(\)\s*\{[^}]*tweaksPanel[^}]*\}[^}]*\}\)\(\);\s*</script>',
        '', body_content, flags=re.DOTALL
    )

    combined_css = ''.join(
        f'\n/* ===== {n}.css ===== */\n{css_contents[n]}'
        for n in css_names if css_contents.get(n)
    )
    combined_js = ''.join(
        f'\n/* ===== {n}.js ===== */\n{js_contents[n]}'
        for n in js_names if js_contents.get(n)
    )

    fonts_html = '\n'.join(font_links) if font_links else (
        '<link rel="preconnect" href="https://fonts.googleapis.com" />\n'
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />\n'
        '<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600;700;900&family=Barlow:wght@400;600;700&display=swap" rel="stylesheet" />'
    )
    page_styles_block = f'<style>\n{page_styles}\n</style>' if page_styles else ''

    return f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  {fonts_html}
  <style>
{combined_css}
  </style>
  {page_styles_block}
</head>
<body>
{body_content}
<script>
{combined_js}
</script>
</body>
</html>"""

def preprocess_ranking(html):
    return html.replace('<div class="stage">', '<div class="stage ranking-page">', 1)

raw_pages = {name: (PREVIEW / (name + '.html')).read_text(encoding='utf-8') for name in PAGE_FILES}
page_htmls = {}
for name, raw in raw_pages.items():
    if name == 'ranking':
        raw = preprocess_ranking(raw)
    page_htmls[name] = build_page_html(name, raw, PAGE_DEPS[name]['css'], PAGE_DEPS[name]['js'])

print("✓ All pages built")

# Size report
for name, html in page_htmls.items():
    ph_count = len(re.findall(r'__KL\d+__', html))
    remaining = re.findall(r'["\']\.\/(?:images|assets)/[^"\']+["\']', html)
    print(f"  [{name}] {len(html)//1024}KB  placeholders={ph_count}  unresolved={len(remaining)}")

# ─────────────────────────────────────────────
# 7. Escape for JS template literal
# ─────────────────────────────────────────────

def escape_for_js_template_literal(s: str) -> str:
    s = s.replace('\\', '\\\\')
    s = s.replace('`', '\\`')
    s = s.replace('${', '\\${')
    s = s.replace('</script>', '<\\/script>')
    s = s.replace('</Script>', '<\\/Script>')
    return s

pages_js = {name: escape_for_js_template_literal(html) for name, html in page_htmls.items()}

# ─────────────────────────────────────────────
# 8. Build IMG_DATA JS (escaped for JS string)
# ─────────────────────────────────────────────

def escape_for_js_string(s: str) -> str:
    """Escape a value for use inside a JS double-quoted string."""
    s = s.replace('\\', '\\\\')
    s = s.replace('"', '\\"')
    return s

img_data_entries = []
for ph, uri in sorted(ph_to_uri.items(), key=lambda x: int(x[0][4:-2])):
    img_data_entries.append(f'  "{ph}":"{escape_for_js_string(uri)}"')

img_data_js = 'var IMG_DATA={\n' + ',\n'.join(img_data_entries) + '\n};'

print(f"✓ IMG_DATA built ({len(ph_to_uri)} entries, {len(img_data_js)//1024}KB)")

# ─────────────────────────────────────────────
# 9. Build shell HTML
# ─────────────────────────────────────────────

shell_html = """<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>知识大陆 · 种草笔记</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600;700;900&family=Barlow:wght@400;600;700&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { height: 100%; overflow: hidden; background: #C8CAD6; font-family: 'Noto Sans SC', sans-serif; }
    #stage { position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; }
    #phone-frame {
      width: 750px; height: 1624px; border-radius: 60px; overflow: hidden;
      box-shadow: 0 48px 120px -32px rgba(0,0,0,.55), 0 0 0 1px rgba(0,0,0,.08);
      transform-origin: center center; flex-shrink: 0; position: relative; background: #f5f6fa;
    }
    #page-iframe { width: 750px; height: 1624px; border: none; display: block; position: absolute; inset: 0; }
    #loading {
      position: absolute; inset: 0; background: #f5f6fa;
      display: flex; align-items: center; justify-content: center;
      z-index: 10; opacity: 0; pointer-events: none; transition: opacity .15s;
    }
    #loading.show { opacity: 1; pointer-events: all; }
    .loading-dot {
      width: 10px; height: 10px; border-radius: 50%; background: #2F6FEB; margin: 0 4px;
      animation: ld .9s infinite ease-in-out both;
    }
    .loading-dot:nth-child(2) { animation-delay: .15s; }
    .loading-dot:nth-child(3) { animation-delay: .3s; }
    @keyframes ld { 0%,80%,100%{transform:scale(0)} 40%{transform:scale(1)} }
    #tweaks { position: fixed; bottom: 24px; right: 24px; z-index: 100; display: flex; flex-direction: column; align-items: flex-end; gap: 8px; }
    #tweaks-toggle {
      background: #fff; border: 1px solid #E5E5E5; border-radius: 20px;
      padding: 10px 20px; font-size: 14px; font-weight: 600; color: #111;
      cursor: pointer; box-shadow: 0 4px 16px rgba(0,0,0,.12); white-space: nowrap;
    }
    #tweaks-options {
      display: none; flex-direction: column; gap: 4px;
      background: #fff; border: 1px solid #E5E5E5; border-radius: 14px;
      padding: 8px; box-shadow: 0 8px 28px rgba(0,0,0,.12); min-width: 120px;
    }
    #tweaks.is-open #tweaks-options { display: flex; }
    .tweaks-opt { border: none; background: transparent; padding: 10px 16px; border-radius: 10px; font-size: 14px; font-weight: 500; color: #3D4047; cursor: pointer; text-align: left; }
    .tweaks-opt:hover { background: #F5F6FA; }
    .tweaks-opt.active { background: #2F6FEB; color: #fff; font-weight: 600; }
  </style>
</head>
<body>
<div id="stage">
  <div id="phone-frame">
    <iframe id="page-iframe"></iframe>
    <div id="loading">
      <div class="loading-dot"></div>
      <div class="loading-dot"></div>
      <div class="loading-dot"></div>
    </div>
  </div>
</div>
<div id="tweaks">
  <div id="tweaks-options">
    <button class="tweaks-opt active" data-scheme="1">方案一</button>
    <button class="tweaks-opt" data-scheme="2">方案二</button>
  </div>
  <button id="tweaks-toggle">切换方案</button>
</div>
<script>
(function() {

  // ── Image data: placeholder → data URI ───────────────────────
"""

shell_html += img_data_js

shell_html += """

  // ── Create image blob URLs once at startup ────────────────────
  // Replaces large base64 strings in page blobs with short blob: URLs.
  // Browser parses 200 KB of HTML instead of 1.7 MB → 5-8x faster.
  var imgBlobUrls = {};
  (function() {
    var keys = Object.keys(IMG_DATA);
    for (var i = 0; i < keys.length; i++) {
      var ph  = keys[i];
      var uri = IMG_DATA[ph];
      try {
        var mime, content, blob;
        if (uri.indexOf('data:image/svg+xml,') === 0) {
          content = decodeURIComponent(uri.slice('data:image/svg+xml,'.length));
          blob = new Blob([content], {type: 'image/svg+xml'});
        } else {
          var comma = uri.indexOf(',');
          mime = uri.slice(5, uri.indexOf(';'));
          var b64 = uri.slice(comma + 1);
          var bin = atob(b64);
          var bytes = new Uint8Array(bin.length);
          for (var j = 0; j < bin.length; j++) bytes[j] = bin.charCodeAt(j);
          blob = new Blob([bytes], {type: mime});
        }
        imgBlobUrls[ph] = URL.createObjectURL(blob);
      } catch(e) {
        imgBlobUrls[ph] = uri;  // fallback: use data URI directly
      }
    }
  })();

  // ── Page templates (body+css+js, images as __KLn__ placeholders) ──
  var PAGES = {
"""

page_entries = [f'    "{name}": `{escaped}`' for name, escaped in pages_js.items()]
shell_html += ',\n'.join(page_entries)

shell_html += """
  };

  // ── State ─────────────────────────────────────────────────────
  var currentPage   = localStorage.getItem('kl-page')   || 'index';
  var currentScheme = localStorage.getItem('kl-scheme')  || '1';
  var iframe  = document.getElementById('page-iframe');
  var loading = document.getElementById('loading');
  var blobCache = {};  // pageName+'_s'+scheme → blob URL

  // ── Apply scheme-2 class to <html> tag ───────────────────────
  function applyScheme(html, scheme) {
    if (scheme === '2') {
      return html.replace(/(<html\b[^>]*)(>)/, '$1 class="scheme-2"$2');
    }
    return html.replace(/(<html\b[^>]*)\s+class="scheme-2"([^>]*>)/, '$1$2');
  }

  // ── Replace __KLn__ placeholders with image blob URLs ─────────
  var PH_RE = /__KL\d+__/g;
  function replacePlaceholders(html) {
    return html.replace(PH_RE, function(ph) {
      return imgBlobUrls[ph] || IMG_DATA[ph] || ph;
    });
  }

  // ── Build (or retrieve cached) page blob URL ──────────────────
  function getBlobUrl(pageName, scheme) {
    var key = pageName + '_s' + scheme;
    if (!blobCache[key]) {
      var tpl = PAGES[pageName];
      if (!tpl) return null;
      var html = applyScheme(tpl, scheme);
      html = replacePlaceholders(html);   // ← swap placeholders → blob URLs
      var blob = new Blob([html], {type: 'text/html;charset=utf-8'});
      blobCache[key] = URL.createObjectURL(blob);
    }
    return blobCache[key];
  }

  // ── Scale phone frame to viewport ────────────────────────────
  function fitFrame() {
    var MARGIN = 40;
    var vw = window.innerWidth  - MARGIN * 2;
    var vh = window.innerHeight - MARGIN * 2;
    var scale = Math.min(vw / 750, vh / 1624, 1);
    document.getElementById('phone-frame').style.transform = 'scale(' + scale + ')';
  }
  fitFrame();
  window.addEventListener('resize', fitFrame);

  // ── Navigate ─────────────────────────────────────────────────
  function navigate(pageName) {
    if (!PAGES[pageName]) return;
    currentPage = pageName;
    localStorage.setItem('kl-page', pageName);
    var url = getBlobUrl(pageName, currentScheme);
    loading.classList.add('show');
    iframe.src = url;
    iframe.onload = function() { loading.classList.remove('show'); };
  }

  // ── Preload all pages in background ──────────────────────────
  function preloadAll() {
    Object.keys(PAGES).forEach(function(name) { getBlobUrl(name, currentScheme); });
  }

  // ── Message listener (iframe → shell navigation) ──────────────
  window.addEventListener('message', function(e) {
    if (e.data && e.data.navigate) navigate(e.data.navigate);
  });

  // ── Scheme switcher ───────────────────────────────────────────
  var tweaksEl  = document.getElementById('tweaks');
  var toggleBtn = document.getElementById('tweaks-toggle');
  var opts      = document.querySelectorAll('.tweaks-opt');

  opts.forEach(function(o) { o.classList.toggle('active', o.dataset.scheme === currentScheme); });

  toggleBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    tweaksEl.classList.toggle('is-open');
  });
  document.addEventListener('click', function(e) {
    if (!tweaksEl.contains(e.target)) tweaksEl.classList.remove('is-open');
  });
  opts.forEach(function(o) {
    o.addEventListener('click', function(e) {
      e.stopPropagation();
      currentScheme = o.dataset.scheme;
      localStorage.setItem('kl-scheme', currentScheme);
      opts.forEach(function(x) { x.classList.remove('active'); });
      o.classList.add('active');
      tweaksEl.classList.remove('is-open');
      blobCache = {};   // clear cache; image blobs remain valid
      navigate(currentPage);
    });
  });

  // ── Initial load ─────────────────────────────────────────────
  navigate(currentPage);
  setTimeout(preloadAll, 200);   // preload remaining pages quickly

})();
</script>
</body>
</html>"""

# ─────────────────────────────────────────────
# 10. Write output
# ─────────────────────────────────────────────

OUTPUT.write_text(shell_html, encoding='utf-8')
size_mb = OUTPUT.stat().st_size / (1024 * 1024)
print(f"\n✅ Written: {OUTPUT}")
print(f"   Size: {size_mb:.2f} MB")

# ─────────────────────────────────────────────
# 11. Sanity checks
# ─────────────────────────────────────────────

print("\n── Verification ──────────────────────────────")
for name in PAGE_FILES:
    assert f'"{name}":' in shell_html, f"MISSING page: {name}"
print("✓ All 5 pages embedded")

for name, html in page_htmls.items():
    leftover_uris = len(re.findall(r'data:image/[a-z+]+;base64,', html))
    leftover_paths = re.findall(r'["\']\.\/(?:images|assets)/[^"\']+["\']', html)
    print(f"  [{name}] {len(html)//1024}KB  leftover-data-uris={leftover_uris}  unresolved-paths={len(leftover_paths)}")
    for p in leftover_paths[:2]: print(f"    ⚠ {p}")

ph_in_output = len(re.findall(r'__KL\d+__', shell_html))
print(f"\n  Placeholders in final file: {ph_in_output}  (should be >0 inside PAGES, 0 outside)")
print("✓ Done — open in any browser, no server needed")
