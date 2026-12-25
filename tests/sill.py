"""Kiểm tra bậu cửa sổ, chọn xưởng và khôi phục trên bản dựng dưới /Pottery/."""
import argparse
import json
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread

from playwright.sync_api import sync_playwright

from play import BUILD, ROOT, Handler
from journey import stored, jump, turn_sill

paths = ('thuy-tinh','gom','xi-mang')
roots = ('#glassworks','#pottery','#cement')


def home(p, flat=False):
    p.wait_for_selector('#start')
    if flat:
        p.wait_for_selector('#sillMode:text("2D")')
        p.wait_for_function("art.getContext('2d').getImageData(500,793,1,1).data[3]")
    else:
        p.wait_for_function("""()=>{
          const c=document.querySelector('#sillCanvas');
          return c && c.width>300 && c.getContext('webgl2');
        }""")


def states(p):
    p.press('.route:visible','Enter')
    buttons = p.locator('#destinations button')
    assert buttons.evaluate_all('b=>b.map(i=>i.dataset.route)') == list(paths)
    labels = buttons.locator('small').all_text_contents()
    p.keyboard.press('Escape')
    return labels


def slab_contact(p):
    # Dò thẳng xuống cảnh đã dựng. Bỏ qua bóng và nắng trong suốt trên mặt bàn.
    result = p.evaluate("""async()=>{
      const {Box3, Raycaster, Vector2, Vector3} = await import('./vendor/three/three.module.min.js');
      const {getRenderer} = await import('./scene.js');
      const renderer = getRenderer('sillCanvas'), render = renderer.render;
      let scene;
      renderer.render = function(s,c) {
        renderer.render = render;
        render.call(this,s,c);
        scene = s;
      };
      turnSill.click();
      turnSill.click();
      const bounds = obj => new Box3().setFromObject(obj,true);
      function below(x,y) {
        const ray = new Raycaster(new Vector3(x,y,0),new Vector3(0,-1,0));
        const hit = ray.intersectObjects(scene.children).find(h=>h.object.geometry.type!=='PlaneGeometry');
        let obj = hit.object;
        while (obj.parent!==scene) obj = obj.parent;
        return obj;
      }
      const base = below(0,1), table = below(0,.02), box = bounds(base);
      const gaps = [box.min.y-bounds(table).max.y];
      for (const x of [-1.4,1.18]) gaps.push(bounds(below(x,3)).min.y-box.max.y);

      const {attributes:{position,uv},index} = base.geometry;
      const vertices = Array.from({length:position.count},(_,i)=>new Vector3().fromBufferAttribute(position,i));
      const coords = vertices.map((_,i)=>new Vector2().fromBufferAttribute(uv,i));
      const extent = y => new Box3().setFromPoints(vertices.filter(v=>v.y===y)).max;
      const bottom = extent(box.min.y), top = extent(box.max.y);
      // Ba cạnh của từng tam giác phải có cùng tỉ lệ UV / độ dài thật,
      // kể cả ở chỗ chuyển tiếp mặt trên → cạnh vát → thành → chân.
      const ratios = [];
      for (let i=0; i<index.count; i+=3) {
        for (let j=0; j<3; j++) {
          const a = index.getX(i+j), b = index.getX(i+(j+1)%3);
          ratios.push(coords[a].distanceTo(coords[b])/vertices[a].distanceTo(vertices[b]));
        }
      }
      return {gaps, triangles:index.count/3, min:Math.min(...ratios), max:Math.max(...ratios),
              inset:['x','z'].every(k=>bottom[k]>0 && bottom[k]<top[k] && top[k]<box.max[k])};
    }""")
    assert result['inset'] and max(map(abs,result['gaps'])) < 1e-6, result
    assert 0 < result['min'] <= result['max'] < result['min']*1.0001, result
    print('Tiếp xúc bàn, lọ, chậu, chân lùi và tỉ lệ vân bệ đạt',result)


def navigate(p, url, flat):
    p.goto(url)
    home(p,flat)
    assert states(p) == ['Mẫu']*3 and p.inner_text('#start') == 'Vào xưởng'
    assert not p.evaluate('localStorage.length')
    if flat:
        box = p.locator('#art').bounding_box()
        points = [(box['x']+x*box['width'],box['y']+y*box['height'])
                  for x,y in [(.26,.52),(.70,.50),(.50,.86)]]
        views = [(False,points)]
    else:
        names = p.evaluate("performance.getEntriesByType('resource').map(r=>r.name.split('/').pop())")
        assert not set(names).intersection(['glass.js','cement.js','main.js','kiln-scene.js','factory.js','art.js'])
        slab_contact(p)
        # Chỉ so ảnh trong canvas, bỏ qua viền focus của nút đổi góc ở trên.
        before = p.evaluate('sillCanvas.toDataURL()')
        other = turn_sill(p,'Enter')
        assert before != p.evaluate('sillCanvas.toDataURL()')
        front = turn_sill(p,'Space')
        assert before == p.evaluate('sillCanvas.toDataURL()')
        frame = "async()=> (await import('./scene.js')).getRenderer('sillCanvas').info.render.frame"
        count = p.evaluate(frame)
        p.wait_for_timeout(950)
        assert p.evaluate(frame) == count
        # Thân lọ, thân chậu, cạnh bệ rồi hoa, lá và mặt bệ ở cả hai góc.
        views = [(False,front['bodies']),(False,front['details']),(True,other['details'])]
    for tilted,points in views:
        for i,(x,y) in enumerate(points):
            if tilted:
                p.tap('#turnSill')
            p.touchscreen.tap(x,y)
            p.wait_for_selector(roots[i])
            assert p.url == url+'#'+paths[i]
            assert not p.locator('#sillCanvas').count()
            p.go_back()
            home(p,flat)
    for i,path in enumerate(paths):
        p.press('.route:visible','Space')
        for _ in range(i):
            p.keyboard.press('Tab')
        assert p.evaluate('document.activeElement.dataset.route') == path
        p.keyboard.press('Enter')
        p.wait_for_selector(roots[i])
        assert p.url == url+'#'+path
    p.press('.route:visible','Enter')
    p.press('[data-route=goc-xanh]','Enter')
    p.wait_for_selector('#postcard:enabled:visible')
    assert p.inner_text('#review').count('Mẫu') == 3
    p.press('#home','Enter')
    home(p,flat)
    print('Chạm, lùi, phím, bốn hash và ba mẫu đạt', '2D' if flat else '3D')


def saved_targets(p, url, air):
    # Nháp cũ và lọ vừa lưu đều chọn theo vật đang thấy, không theo mẫu mặc định.
    initial = p.url
    assert initial in (url,url+"#")
    other = turn_sill(p,'Enter')
    front = turn_sill(p,'Space')
    for tilted,view in [(False,front),(True,other)]:
        if tilted:
            p.tap('#turnSill')
        for x,y in [view['shelf'],*view['tools']]:
            assert p.evaluate("([x,y])=>document.elementFromPoint(x,y)===sillCanvas",[x,y])
            p.mouse.move(x,y)
            assert p.evaluate("sillCanvas.style.cursor") != 'pointer'
            p.touchscreen.tap(x,y)
            assert p.url == initial, (p.url,initial)
        # Không chốt khi bắt đầu ở kệ, mất focus hoặc thả ngoài bậu.
        flower = view['details'][0]
        for start,end in [(view['shelf'],flower),(flower,flower),(flower,(5,5))]:
            p.mouse.move(*start)
            p.mouse.down()
            if start == end:
                p.evaluate("window.dispatchEvent(new Event('blur'))")
            p.mouse.move(*end)
            p.mouse.up()
            assert p.url == initial, (p.url,initial)
        for i,point in enumerate([*view['details'][:2],view['bodies'][2]]):
            if tilted and i:
                p.tap('#turnSill')
            p.touchscreen.tap(*point)
            p.wait_for_selector(roots[i])
            assert p.url == url+'#'+paths[i]
            p.go_back()
            home(p)
    assert stored(p,'glass')['product']['air'] == air
    print('Hoa, lá, mép bệ, kệ, bát và cọ ở hai góc đạt, mức hơi',air)


def recover(p, url):
    p.evaluate("""items=>{localStorage.clear(); Object.assign(localStorage,items)}""",
               json.loads((ROOT/'tests/phase3.json').read_text()))
    p.reload()
    home(p)
    assert states(p) == ['Đã lưu','Đã lưu','Mẫu']
    saved_targets(p,url,92)
    before = p.locator('#sillCanvas').screenshot()
    jump(p,'thuy-tinh')
    p.click('#again')
    p.click('[data-air="22"]')
    jump(p,'')
    home(p)
    assert states(p)[0] == 'Đang làm · Giữ món cũ'
    assert stored(p,'glass')['product']['air'] == 92
    assert p.locator('#sillCanvas').screenshot() == before
    p.click('#start')
    p.wait_for_selector('#glassworks[data-step=review]')
    p.click('#continue')
    jump(p,'')
    home(p)
    assert states(p)[0] == 'Đã lưu' and stored(p,'glass')['product']['air'] == 22
    assert p.locator('#sillCanvas').screenshot() != before
    saved_targets(p,url,22)
    p.set_viewport_size(dict(width=320,height=568))
    assert turn_sill(p,'Enter')['shelf'] is None
    p.set_viewport_size(dict(width=390,height=844))
    assert turn_sill(p,'Space')['shelf']
    old = json.loads((ROOT/'tests/phase2.json').read_text())
    p.evaluate("""pot=>{
      localStorage.clear(); localStorage.setItem('silicate.pottery',JSON.stringify(pot));
      localStorage.setItem('silicate.cement','{');
    }""",old)
    p.reload()
    home(p)
    assert states(p) == ['Mẫu','Đang làm · Giữ món cũ','Mẫu']
    p.press('#start','Enter')
    p.wait_for_selector('#pottery[data-step=draw]')
    assert stored(p,'pottery') == old
    p.reload()
    p.wait_for_selector('#pottery[data-step=draw]')
    assert stored(p,'pottery') == old
    jump(p,'')
    home(p)
    p.evaluate("sillCanvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()")
    home(p,True)
    assert not p.locator('#sillCanvas').count()
    p.click('#start')
    p.wait_for_selector('#pottery[data-step=draw]')
    assert stored(p,'pottery') == old
    print('Lọ thon và tròn, giữ món cũ, nháp v2, dữ liệu hỏng và mất WebGL2 đạt')


def large_type(p, url):
    # Cho phép cuộn dọc. Nút không bị cắt ở mép cột hoặc khuất dưới cảnh.
    for path, selector in zip(('', *paths), ('#start', *roots)):
        p.goto(url+'#'+path)
        p.wait_for_selector(selector)
        for w,h in [(320,568),(390,844),(568,320),(844,390),(1366,768)]:
            p.set_viewport_size(dict(width=w,height=h))
            for percent in (125,150,200):
                issue = p.evaluate("""size=>{
                  const root = document.documentElement;
                  root.style.fontSize = size+'%';
                  const m = document.querySelector('main:not([hidden])');
                  for (const el of m.querySelectorAll('button,h1,p,input')) {
                    const r = el.getBoundingClientRect();
                    if (!r.width) continue;
                    if (r.x<-.1 || r.right>innerWidth+.1 || el.scrollWidth>el.clientWidth+2 ||
                        (getComputedStyle(m).overflow==='clip' && r.bottom>m.getBoundingClientRect().bottom+.5))
                      return el.id || el.outerHTML;
                  }
                  if (root.scrollWidth>innerWidth) return root.scrollWidth;
                }""", percent)
                assert not issue,(path,w,h,percent,issue)
        p.evaluate("document.documentElement.style.fontSize=''")
    print('Chữ 125–200% ở năm kích thước đạt')


def run(browser, url):
    for mode in ('3d','no-gl','no-module'):
        p = browser.new_page(viewport=dict(width=390,height=844), device_scale_factor=2,
                             has_touch=True, is_mobile=True, reduced_motion='reduce')
        errors = []
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.set_default_timeout(12000)
        if mode == 'no-gl':
            p.add_init_script("""const get=HTMLCanvasElement.prototype.getContext;
              HTMLCanvasElement.prototype.getContext=function(name,...args) {
                return name==='webgl2' ? null : get.call(this,name,...args);
              }""")
        if mode == 'no-module':
            p.route('**/three.module.min.js',lambda route: route.abort())
        navigate(p,url,mode!='3d')
        if mode == '3d':
            recover(p,url)
            large_type(p,url)
        p.close()
        assert not errors, errors


if __name__ == '__main__':
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('--chromium')
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=BUILD)) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=args.parse_args().chromium)
            run(browser,f'http://127.0.0.1:{server.server_port}/Pottery/')
            browser.close()
        server.shutdown()
