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


def probe(p, fail=False):
    # Ghi nhận camera đang xem, cài đích khác null và bắt đúng lần vẽ ảnh.
    p.evaluate("""async fail=>{
      const r=(await import('./scene.js')).getRenderer('sillCanvas');
      const {Vector3,WebGLCubeRenderTarget}=await import('./vendor/three/three.module.min.js');
      const render=r.render, read=r.readRenderTargetPixels;
      let current, view, disposed=false, sameScene=false;
      r.render=function(scene,camera){
        render.call(this,scene,camera);
        if (!this.getRenderTarget()) { current=scene; view=camera; return; }
        const target=this.getRenderTarget();
        target.addEventListener('dispose',()=>disposed=true);
        const pot=scene.children.find(o=>o.geometry?.type==='LatheGeometry' && o.material[0]?.map);
        // Chiếu vị trí tẩy (2000,2690) từ UV ở đường kinh tuyến chính giữa.
        const {uv,position}=pot.geometry.attributes;
        const v=1-2690/4000;
        for(let j=1;j<uv.count;j++){
          if (uv.getX(j)!==.5 || uv.getX(j-1)!==.5 || uv.getY(j-1)>v || uv.getY(j)<v) continue;
          const t=(v-uv.getY(j-1))/(uv.getY(j)-uv.getY(j-1));
          const pos=new Vector3().fromBufferAttribute(position,j-1).lerp(
            new Vector3().fromBufferAttribute(position,j),t);
          const q=pot.localToWorld(pos).project(camera);
          window.erasure=[540*(1+q.x),675*(1-q.y)];
          break;
        }
        sameScene=scene===current && view!==camera && camera.aspect===.8 &&
          target.width===1080 && target.height===1350;
      };
      turnSill.click();
      turnSill.click();
      const snapshot=()=>JSON.stringify([view.matrixWorld.elements,view.projectionMatrix.elements,
        current.getObjectByName('shelf').visible]);
      const before=snapshot(), previous=new WebGLCubeRenderTarget(8);
      r.setRenderTarget(previous,3);
      if(fail) r.readRenderTargetPixels=()=>{throw Error('Lỗi đọc thử')};
      window.finishProbe=()=>{
        const ok=sameScene && disposed && r.getRenderTarget()===previous &&
          r.getActiveCubeFace()===3 && before===snapshot();
        r.render=render;
        r.readRenderTargetPixels=read;
        r.setRenderTarget(null);
        previous.dispose();
        return ok;
      };
    }""",fail)


def ink(projected, plain, erased):
    region = compare(plain,erased)
    px,py = projected
    print('Vùng tẩy', region, 'tâm chiếu', round(px,1), round(py,1))
    x,y,u,v = region
    assert 10<u-x<50 and 10<v-y<50
    # Tìm nét trên thân chậu. Giữa vết tẩy lộ men ngà, hai bên vẫn có mực.
    left,top,right,bottom = 540,630,900,990
    assert left<x<u<right and top<y<v<bottom
    # Vùng khác biệt chỉ gồm phần tẩy trùng nét, có thể lệch tâm.
    cx,cy = round(px),round(py)
    assert x+3<cx<u-3 and y+3<cy<v-3
    for img,col in [(plain,cx),(erased,cx-(u-x)),(erased,cx+(u-x))]:
        r,g,b = img.getpixel((col,cy))
        assert r>g+70 and g>b
    r,g,b = erased.getpixel((cx,cy))
    assert r>g>b and g>110 and r-g<65
    red,_,blue = erased.crop((left,top,right,y)).split()
    assert sum(ImageChops.subtract(blue,red).histogram()[36:]) > 300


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
    probe(p)
    erased = card(p,'tay')
    assert p.evaluate('finishProbe()')
    ink(p.evaluate('erasure'),plain,erased)
    assert canvas.screenshot() == front
    p.tap('#turnSill')
    assert p.get_attribute('#turnSill','aria-label') == 'Về góc ban đầu'
    side = canvas.screenshot()
    assert side != front
    tilted = card(p,'tay-nghieng')
    assert compare(erased,tilted) is None
    assert canvas.screenshot() == side and products() == saved
    p.press('#turnSill','Enter')
    name = 'Vườn nhỏ của Nguyễn Thị Ánh Tuyết – <&> "nắng"'
    named = card(p,'ten',name)
    x,y,u,v = compare(named,erased)
    assert 48 < x < u < 1032 and 1144 < y < v < 1350
    assert compare(card(p,'trang','   '),erased) is None
    special = card(p,'ky-tu','Đỗ Ủy · <b>& "Mộc"')
    assert compare(named,special)[1] > 1144 and not p.locator('#card b').count()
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
    probe(p)
    rounded = card(p,'tron')
    assert p.evaluate('finishProbe()')
    projected = p.evaluate('erasure')
    erase = actions.pop()
    load()
    ink(projected,card(p,'tron-net'),rounded)
    actions.append(erase)
    assert compare(erased,rounded)[0] > 475
    glass = json.loads(draft['silicate.glass'])
    glass['air'] = glass['product']['air'] = 32
    draft['silicate.glass'] = json.dumps(glass)
    load()
    thin = card(p,'thon')
    # Bóng chân lọ trải sang phải trên bệ. Phần mực và thân chậu giữ nguyên.
    x,y,u,v = compare(rounded,thin)
    assert x<300 and u<540 and v<950
    assert compare(rounded.crop((515,540,920,840)),thin.crop((515,540,920,840))) is None
    probe(p,fail=True)
    p.click('#postcard')
    p.wait_for_selector('#download[href]')
    assert 'Ảnh 2D' in p.inner_text('#saveHint')
    assert p.evaluate('finishProbe()')
    with p.expect_download() as download:
        p.click('#download')
    fallback = Image.open(download.value.path()).convert('RGB')
    p.keyboard.press('Escape')
    assert compare(card(p,'chup-lai'),thin) is None
    p.evaluate("sillCanvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()")
    p.wait_for_selector('#sillMode:text("2D")')
    journey.ready(p)
    # Sau khi mất GPU, khử răng cưa của chữ có thể khác. So toàn khung tranh.
    def check_flat(label):
        image = card(p,label)
        frame = (32,174,1048,1144)
        assert compare(image.crop(frame),fallback.crop(frame)) is None
    check_flat('du-phong')
    p.reload()
    journey.ready(p)
    p.evaluate("""async()=>{
      const r=(await import('./scene.js')).getRenderer('sillCanvas'), render=r.render;
      r.render=function(){r.render=render;throw Error('Lỗi vẽ thử')};
      turnSill.click();
    }""")
    p.wait_for_selector('#sillMode:text("2D")')
    journey.ready(p)
    check_flat('loi-ve')
    assert not errors,errors
    p.route('**/sill.js',lambda r:r.abort())
    p.reload()
    journey.ready(p)
    assert not p.locator('#sillCanvas').count()
    check_flat('thieu-mo-dun')
    assert products()[1]['product']['actions'] == actions
    assert not errors,errors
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
