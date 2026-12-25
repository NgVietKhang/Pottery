"""Tạo một tệp độc lập để duyệt qua file://, giữ bản quyền Three.js."""
from pathlib import Path
from base64 import b64encode
import json
import sys

root = Path(__file__).resolve().parent
app = root.parents[1] / 'app'
vendor = app / 'vendor/three'
out = Path(sys.argv[1]) if len(sys.argv) > 1 else root.parents[2] / 'Xuong-Silicate-3D.html'


def uri(src, mime='text/javascript'):
    return f'data:{mime};base64,' + b64encode(src).decode()


def module(src):
    return uri(src.read_bytes().replace(b'"./three.core.min.js"', b'"three-core"')
               .replace(b"'./vendor/three/three.module.min.js'", b"'three'")
               .replace(b"'../../app/vendor/three/three.module.min.js'", b"'three'")
               .replace(b"'../../app/scene.js'", b"'scene'"))


imports = {'three-core': module(vendor / 'three.core.min.js'),
           'three': module(vendor / 'three.module.min.js'),
           'scene': module(app / 'scene.js'), 'model': module(root / 'mau.js')}
license_text = (vendor / 'LICENSE').read_text()
template = (root / 'index.html').read_text()
viewer = ((root / 'xem.js').read_text().replace('../../app/vendor/three/three.module.min.js', 'three')
          .replace("'./mau.js'", "'model'"))
for style in 'ABC':
    path = root / f'{style}.webp'
    if path.exists():
        viewer = viewer.replace(f'./{path.name}', uri(path.read_bytes(), 'image/webp'))
tags = (f'<!--\n{license_text}\n-->\n<script type="importmap">'
        + json.dumps({'imports': imports}) + '</script>\n'
        + f'<script type="module">\n{viewer}</script>')
out.write_text(template.replace('<script type="module" src="./xem.js"></script>', tags))
print(out)
