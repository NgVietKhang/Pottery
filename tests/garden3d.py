"""Kiểm tra tệp tải, góc chụp và đường dự phòng trên bản dựng."""
import argparse
from functools import partial
from http.server import ThreadingHTTPServer
from io import BytesIO
import json
from pathlib import Path
from threading import Thread
import unicodedata

from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright

import journey
from play import Handler, ROOT, BUILD


def card(p, label, name=''):
    p.click('#postcard')
    data = journey.png(p, name)
    if args.photos:
        (args.photos / (label + '.png')).write_bytes(data)
    img = Image.open(BytesIO(data)).convert('RGB')
    assert img.size == (1080, 1350)
    p.keyboard.press('Escape')
    return img


def compare(a, b):
    # Bỏ qua sai số nhỏ ở viền khử răng cưa.
    return ImageChops.difference(a, b).convert('L').point(lambda v: 255 if v > 20 else 0).getbbox()


def check(browser, url):
    p = browser.new_page(viewport=dict(width=390,height=844), device_scale_factor=3,
                         has_touch=True, is_mobile=True, reduced_motion='reduce')
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.goto(url)
    journey.ready(p)
    p.wait_for_selector('#sillCanvas')
    journey.layouts(p)
    for w,h in [(320,568),(360,800),(390,844),(430,932),(568,320),(844,390),(1366,768),(1920,1080)]:
        p.set_viewport_size(dict(width=w,height=h))
        for size in (125,150,200):
            issue = p.evaluate("""size=>{
              const root=document.documentElement;
              root.style.fontSize=size+'%';
              for (const el of garden.querySelectorAll('button,h1,p')) {
                const r=el.getBoundingClientRect();
                if (r.width && (r.x<-.1 || r.right>innerWidth+.1 || el.scrollWidth>el.clientWidth+2 ||
                    r.height<48 && el.matches('button'))) return el.outerHTML;
              }
              if (root.scrollWidth>innerWidth) return root.scrollWidth;
            }""",size)
            assert not issue,(w,h,size,issue)
    p.evaluate("document.documentElement.style.fontSize=''")
    p.set_viewport_size(dict(width=390,height=844))
    assert p.inner_text('#review').count('Mẫu') == 3
    card(p,'mau')
    for i,path in enumerate(('thuy-tinh','gom','xi-mang')):
        p.locator('#review button').nth(i).press('Enter')
        p.click('#visit')
        p.wait_for_selector('main.workshop:visible')
        assert p.url.endswith('#'+path)
        p.go_back()
        journey.ready(p)
    print('Ba xưởng, mẫu, 8 kích thước, chữ lớn đạt')
    draft = json.loads((ROOT/'tests/phase3.json').read_text())
    pot = json.loads(draft['silicate.pottery'])
    actions = pot['product']['actions']
    actions.append(dict(tool='broad', color=2, paths=[[1260,2690,2750,2690]]))
    def load():
        draft['silicate.pottery'] = json.dumps(pot)
        p.evaluate('d=>Object.assign(localStorage,d)',draft)
        p.reload()
        journey.ready(p)
    load()
    plain = card(p,'net')
    actions.append(dict(tool='erase',color=0,paths=[[2000,2690]]))
    load()
    def products():
        return [journey.stored(p,key) for key in ('glass','pottery','cement')]
    saved = products()
    canvas = p.locator('#sillCanvas')
    front = canvas.screenshot()
    erased = card(p,'tay')
    assert canvas.screenshot() == front
    p.tap('#turnSill')
    assert p.get_attribute('#turnSill','aria-label') == 'Về góc chụp'
    side = canvas.screenshot()
    assert side != front
    tilted = card(p,'tay-nghieng')
    assert compare(erased,tilted) is None
    assert canvas.screenshot() == side and products() == saved
    region = compare(plain,erased)
    print('Vùng tẩy',region)
    x,y,u,v = region
    assert 10<u-x<50 and 10<v-y<50
    # Tìm nét trên thân chậu. Giữa vết tẩy lộ men ngà, hai bên vẫn có mực.
    left,top,right,bottom = 540,630,900,990
    assert left<x<u<right and top<y<v<bottom
    cx,cy = (x+u)//2,(y+v)//2
    for img,col in [(plain,cx),(erased,cx-(u-x)),(erased,cx+(u-x))]:
        r,g,b = img.getpixel((col,cy))
        assert r>g+70 and g>b
    r,g,b = erased.getpixel((cx,cy))
    assert r>g>b and g>110 and r-g<65
    red,_,blue = erased.crop((left,top,right,y)).split()
    assert sum(ImageChops.subtract(blue,red).histogram()[36:]) > 300
    p.press('#turnSill','Enter')
    name = 'Vườn nhỏ của Nguyễn Thị Ánh Tuyết – <&> "nắng"'
    named = card(p,'ten',name)
    assert compare(named, erased)[1] > 1100
    p.click('#postcard')
    p.fill('#signature',unicodedata.normalize('NFD','Bệ đá ở Huế'))
    assert p.input_value('#signature') == 'Bệ đá ở Huế'
    p.wait_for_selector('#download[href]')
    p.evaluate("() => { download.onclick=e=>e.preventDefault(); }")
    p.click('#download')
    if args.photos:
        p.screenshot(path=args.photos/'luu.png')
    with p.expect_popup() as popup:
        p.click('#openPhoto')
    other = popup.value
    other.wait_for_selector('img')
    assert other.evaluate('async()=>{const i=document.images[0];await i.decode();return [i.naturalWidth,i.naturalHeight]}') == [1080,1350]
    other.close()
    p.keyboard.press('Escape')
    pot['product']['shape'] = 'round'
    load()
    rounded = card(p,'tron')
    assert compare(erased,rounded)[0] > 475
    glass = json.loads(draft['silicate.glass'])
    glass['air'] = glass['product']['air'] = 32
    draft['silicate.glass'] = json.dumps(glass)
    load()
    thin = card(p,'thon')
    assert compare(rounded,thin)[2] < 520
    p.evaluate("sillCanvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()")
    p.wait_for_selector('#sillMode:text("2D")')
    journey.ready(p)
    card(p,'du-phong','Bệ đá ở Huế')
    assert not errors,errors
    p.route('**/sill.js',lambda r:r.abort())
    p.reload()
    journey.ready(p)
    assert not p.locator('#sillCanvas').count()
    card(p,'thieu-mo-dun')
    p.close()
    print('Nét, tẩy, tên, đổi góc, mở ảnh, thay từng món, mất WebGL và thiếu mô-đun đạt')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--chromium')
    parser.add_argument('--photos',type=Path)
    args = parser.parse_args()
    if args.photos:
        args.photos.mkdir(parents=True,exist_ok=True)
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=BUILD)) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever,daemon=True).start()
        with pw.chromium.launch(executable_path=args.chromium) as browser:
            check(browser,f'http://127.0.0.1:{server.server_port}/Pottery/#goc-xanh')
        server.shutdown()
