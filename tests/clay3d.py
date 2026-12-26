"""Bản dựng dưới /Pottery/ · thao tác trên đất, bàn xoay và khôi phục."""
import argparse
import json
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread

from playwright.sync_api import sync_playwright

from journey import operate
from kiln import visible
from lesson import stored
from play import BUILD, ROOT, Handler, draft, point, step, tool


def canvas(p):
    p.wait_for_function("""()=>{
      const c=document.querySelector('#clayCanvas');
      if (!c || c.width<100 || !c.getContext('webgl2')) return false;
      const a=c.getBoundingClientRect(), b=stage.getBoundingClientRect();
      return Math.abs(a.width-b.width)<1 && Math.abs(a.height-b.height)<1 &&
        document.querySelectorAll('#clayCanvas,#kilnCanvas,#sillCanvas,#glassCanvas').length===1;
    }""")


def layout(p, check=canvas):
    for w,h in [(320,568),(360,800),(430,932),(568,320),(844,390),
                (1366,768),(1920,1080),(390,844)]:
        p.set_viewport_size(dict(width=w,height=h))
        check(p)
        issue = p.evaluate("""()=>{
          const root=document.documentElement;
          for (const zoom of [100,125,150,200]) {
            root.style.fontSize=zoom+'%';
            if (root.scrollWidth>innerWidth || zoom===100 && root.scrollHeight>innerHeight)
              return [zoom,root.scrollWidth,root.scrollHeight];
            for (const e of pottery.querySelectorAll('h1,button,#hint')) {
              const r=e.getBoundingClientRect();
              if (!r.width) continue;
              if (r.left<-.2 || r.right>innerWidth+.2 || e.scrollWidth>e.clientWidth+1 ||
                  e.matches('button') && (r.width<48 || r.height<48))
                return [zoom,e.outerHTML,r.toJSON()];
            }
          }
          root.style.fontSize='';
        }""")
        assert issue is None, (w,h,issue)


def reload(p, name):
    saved = draft(p)
    p.reload()
    step(p,name)
    canvas(p)
    assert draft(p)==saved


def press(p):
    p.press('#next','Enter')


def work(p):
    canvas(p)
    layout(p)
    p.touchscreen.tap(*point(p,30,30))
    step(p,'water')
    p.mouse.move(*point(p,277,128))
    p.mouse.down()
    p.mouse.move(*point(p,181,70))
    p.evaluate("window.dispatchEvent(new Event('blur'))")
    p.mouse.up()
    step(p,'water')
    p.mouse.move(*point(p,277,128))
    p.mouse.down()
    p.mouse.move(*point(p,181,70),steps=4)
    p.mouse.up()
    step(p,'knead')
    p.touchscreen.tap(*point(p,175,221))
    assert draft(p)['kneads']==1
    reload(p,'knead')
    press(p)
    press(p)
    step(p,'clean')
    # Kéo từ chỗ trống không nhặt sạn. Nhặt đúng hạt giữa, rồi thử chạm lại.
    p.mouse.move(*point(p,15,15))
    p.mouse.down()
    p.mouse.move(*point(p,150,130))
    p.mouse.up()
    assert draft(p)['stones']==[0,1,2]
    for _ in range(2):
        p.touchscreen.tap(*point(p,210,271))
    assert draft(p)['stones']==[0,2]
    reload(p,'clean')
    p.set_viewport_size(dict(width=844,height=390))
    canvas(p)
    p.touchscreen.tap(*point(p,276,197))
    assert draft(p)['stones']==[0]
    press(p)
    step(p,'smooth')
    press(p)
    step(p,'shape')
    layout(p)
    # Dáng ở giữa lần kéo phải khác cả hai đầu.
    p.mouse.move(*point(p,255,180))
    p.mouse.down()
    images = []
    for x in (255,200,143):
        p.mouse.move(*point(p,x,180))
        p.evaluate('new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))')
        images.append(p.evaluate('clayCanvas.toDataURL()'))
        assert draft(p)['shape']=='tapered'
    assert len(set(images))==3
    p.mouse.up()
    assert draft(p)['shape']=='round'
    reload(p,'shape')
    front = p.evaluate('clayCanvas.toDataURL()')
    p.click('#viewAngle')
    assert front!=p.evaluate('clayCanvas.toDataURL()')
    p.mouse.move(*point(p,121,181))
    p.mouse.down()
    p.mouse.move(*point(p,280,181))
    p.evaluate("pot.releasePointerCapture(window.pointer)")
    p.mouse.move(1,1)
    p.mouse.up()
    assert draft(p)['shape']=='round'
    print('DPR 3, phóng chữ, ca, sạn, quay ngang, tải lại, kéo dần, mất con trỏ và góc nghiêng đạt')

    p.emulate_media(reduced_motion='no-preference')
    p.evaluate("next.click(); document.querySelector('#pottery .book').click()")
    assert p.input_value('#pageList')=='clay'
    p.wait_for_timeout(1500)
    step(p,'dry')
    assert 'Tua nhanh' in p.text_content('#pottery h1')
    p.keyboard.press('Escape')
    p.wait_for_selector('#handbook',state='hidden')
    step(p,'draw')
    assert not p.locator('#clayCanvas').count()
    tool(p,'lotus')
    p.press('#paint','Enter')
    art = draft(p)['actions']
    p.click('#back')
    canvas(p)
    p.press('[data-shape=tapered]','Space')
    reload(p,'shape')
    assert draft(p)['actions']==art and draft(p)['shape']=='tapered'
    p.evaluate("""()=>{
      next.click();
      Object.defineProperty(document,'hidden',{configurable:true,value:true});
      document.dispatchEvent(new Event('visibilitychange'));
    }""")
    p.wait_for_timeout(1500)
    step(p,'dry')
    visible(p,True)
    p.reload()
    step(p,'draw')
    assert draft(p)['actions']==art and draft(p)['shape']=='tapered'
    original = stored(p)
    p.set_viewport_size(dict(width=1366,height=768))
    p.click('#pottery .route')
    p.click('#presentHere')
    p.select_option('#jump','water')
    canvas(p)
    p.select_option('#jump','shape')
    canvas(p)
    p.evaluate('next.click(); pauseShow.click()')
    p.wait_for_timeout(1500)
    assert p.is_visible('#pottery[inert][data-step=dry]')
    p.click('#pauseShow')
    step(p,'draw')
    p.click('#exitShow')
    assert stored(p)==original
    print('Khô, mở sổ, đổi dáng, ẩn tab, tải lại, tạm dừng và thoát mẫu giữ nét đạt')


def preparation(p):
    # Điều khiển đồng hồ hoạt cảnh, đọc lưới thật ngay sau mỗi lần vẽ.
    p.evaluate("localStorage.clear()")
    p.reload()
    canvas(p)
    p.emulate_media(reduced_motion='no-preference')
    p.evaluate("""async ()=>{
      const {getRenderer}=await import('./scene.js');
      const T=await import('./vendor/three/three.module.min.js');
      const renderer=getRenderer('clayCanvas'), render=renderer.render;
      window.ms=0;
      performance.now=()=>ms;
      renderer.render=function(scene,camera){
        render.call(this,scene,camera);
        const objects=[];
        scene.traverseVisible(obj=>{if(obj.isMesh) objects.push(obj)});
        const earth=objects.find(obj=>obj.geometry.type==='BufferGeometry');
        const {position}=earth.geometry.attributes;
        const heights=Array.from({length:position.count},(_,i)=>position.getY(i));
        const stones=objects.filter(obj=>obj.geometry.type==='DodecahedronGeometry');
        const box=clayCanvas.getBoundingClientRect();
        window.rocks=stones.map(obj=>{
          const pos=obj.position.clone().project(camera);
          return [box.x+(1+pos.x)*box.width/2,box.y+(1-pos.y)*box.height/2];
        });
        window.base=Math.min(...heights);
        window.peak=Math.max(...heights);
        const stream=objects.find(obj=>obj.geometry.type==='CylinderGeometry'
          && obj.geometry.parameters.radiusTop<.1);
        if (stream) {
          const top=stream.localToWorld(new T.Vector3(0,.5,0));
          const bottom=stream.localToWorld(new T.Vector3(0,-.5,0));
          const ray=new T.Raycaster(top,new T.Vector3(0,-1,0));
          const hit=ray.intersectObject(earth)[0];
          const wall=objects.find(obj=>obj.geometry.type==='LatheGeometry');
          const lip=wall.geometry.attributes.position;
          const distance=Array.from({length:lip.count},(_,i)=>
            wall.localToWorld(new T.Vector3().fromBufferAttribute(lip,i)).distanceTo(top));
          window.connected=!!hit && hit.point.y>=bottom.y && Math.min(...distance)<.05;
        }
      };
    }""")
    def tick(ms):
        p.evaluate("""t=>{window.ms=t;return new Promise(done=>
          requestAnimationFrame(()=>requestAnimationFrame(done)))}""",ms)
        assert p.evaluate('window.base')==0

    press(p)
    tick(425)
    assert p.evaluate('window.connected') and p.is_disabled('#viewAngle')
    tick(900)
    p.emulate_media(reduced_motion='reduce')
    press(p)
    tick(1000)
    before = draft(p)
    assert before['kneads']==1
    peak = p.evaluate('window.peak')
    for stop in ('tab','book','capture'):
        p.mouse.move(*point(p,150,189))
        p.mouse.down()
        p.mouse.move(*point(p,216,235))
        tick(1050)
        assert p.evaluate('window.peak')<peak and p.is_disabled('#viewAngle')
        if stop=='tab':
            visible(p,False)
            visible(p,True)
        elif stop=='book':
            p.evaluate("document.querySelector('#pottery .book').click()")
            p.keyboard.press('Escape')
            p.wait_for_selector('#handbook',state='hidden')
        else:
            p.evaluate("pot.releasePointerCapture(window.pointer)")
            p.mouse.move(1,1)
        p.mouse.up()
        assert draft(p)==before
    p.press('#viewAngle','Space')
    press(p)
    press(p)
    tick(1200)
    assert len(p.evaluate('rocks'))==3
    first = p.evaluate('rocks[0]')
    p.touchscreen.tap(*first)
    removed = draft(p)
    assert removed['stones']==[1,2]
    visible(p,False)
    visible(p,True)
    p.touchscreen.tap(*first)
    assert draft(p)==removed
    p.click('#back')
    for _ in range(4):
        press(p)
    assert draft(p)==removed
    tick(1300)
    p.evaluate("""async ()=>{
      const {getRenderer}=await import('./scene.js');
      getRenderer('clayCanvas').render=()=>{throw Error('Lỗi vẽ thử')};
    }""")
    p.click('#viewAngle')
    p.wait_for_selector('#clayMode')
    assert draft(p)==removed and p.is_visible('#pit0')
    p.touchscreen.tap(*point(p,275,189))
    assert draft(p)['stones']==[1] and p.is_visible('#pit2')
    press(p)
    step(p,'smooth')
    assert draft(p)['kneads']==3 and draft(p)['stones']==[]
    print('Miệng ca, điểm rơi, đáy, ngắt nhào, nhặt ở góc nghiêng, nút và lỗi vẽ muộn đạt')


def recover(p):
    saved = json.loads((ROOT/'tests/phase2.json').read_text())
    saved.update(step='clean',stones=[1,1,2],kneads=-3)
    p.evaluate("d=>localStorage.setItem('silicate.pottery',JSON.stringify(d))",saved)
    p.reload()
    canvas(p)
    p.press('#next','Space')
    assert draft(p)['stones']==[1,2] and draft(p)['kneads']==3
    assert draft(p)['product']==saved['product'] and draft(p)['actions']==saved['actions']
    p.evaluate("clayCanvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()")
    p.wait_for_selector('#clayMode')
    assert not p.locator('#clayCanvas').count()
    press(p)
    press(p)
    press(p)
    step(p,'shape')
    p.evaluate("()=>{Storage.prototype.setItem=()=>{throw new DOMException('QuotaExceededError')}}")
    p.click('[data-shape=round]')
    assert 'tab' in p.inner_text('#notice')
    press(p)
    step(p,'draw')
    p.click('#back')
    assert p.get_attribute('[data-shape=round]','aria-pressed')=='true'
    assert draft(p)['shape']=='tapered'
    print('Sạn hỏng, thành phẩm cũ, mất WebGL giữa bước và hết dung lượng đạt')


def fallback(p):
    p.wait_for_selector('#clayMode')
    p.dblclick('#next')
    assert draft(p)['kneads']==0
    for _ in range(7):
        press(p)
    step(p,'shape')
    assert not p.locator('#clayCanvas').count()
    p.press('[data-shape=round]','Enter')
    press(p)
    step(p,'draw')
    p.press('#paint','Enter')
    p.click('#glaze')
    press(p)
    press(p)
    operate(p,'press')
    press(p)
    press(p)
    step(p,'done')
    product = draft(p)['product']
    assert product['shape']=='round' and product['actions']==draft(p)['actions']
    p.press('#toCement','Enter')
    p.wait_for_selector('#cement[data-step=ratio]')
    assert draft(p)['product']==product


def wheel(p, webgl):
    # Cùng bộ nét, tẩy và thành phẩm đã lưu cho cả hai đường hiển thị.
    old = json.loads(json.loads((ROOT/'tests/phase3.json').read_text())['silicate.pottery'])
    old.update(step='shape')
    old['actions'].append(dict(tool='erase',color=0,paths=[[1500,1560]]))
    p.evaluate("d=>localStorage.setItem('silicate.pottery',JSON.stringify(d))",old)
    p.reload()
    p.wait_for_selector('#clayCanvas' if webgl else '#clayMode')
    if webgl:
        canvas(p)
    # Chạm nền, hủy kéo qua blur, thả ngoài chậu, đổi lại bằng phím.
    if webgl:
        p.mouse.move(*point(p,375,12))
        p.mouse.down()
        p.mouse.move(*point(p,170,170))
        p.mouse.up()
        assert draft(p)==old
    for cancel in (True,False):
        p.mouse.move(*point(p,190,190))
        p.mouse.down()
        p.mouse.move(1,1)
        if cancel:
            p.evaluate("window.dispatchEvent(new Event('blur'))")
        p.mouse.up()
        assert draft(p)==(old if cancel else dict(old,shape='round'))
    p.press('[data-shape=tapered]','Enter')
    assert draft(p)==old
    ink = p.evaluate('paint.toDataURL()')
    if webgl:
        # Đo khung bao sau phép chiếu và vật liệu của chính lưới nhận mực.
        p.evaluate("""async ()=>{
          const {getRenderer}=await import('./scene.js');
          const T=await import('./vendor/three/three.module.min.js');
          const renderer=getRenderer('clayCanvas'), draw=renderer.render;
          renderer.render=function(scene,camera){
            draw.call(this,scene,camera);
            scene.traverseVisible(obj=>{
              if (!obj.isMesh || !Array.isArray(obj.material) || !obj.material[0].map) return;
              const p=obj.geometry.attributes.position, v=new T.Vector3(), bounds=new T.Box3();
              let base=Infinity;
              for(let i=0;i<p.count;i++){
                obj.localToWorld(v.fromBufferAttribute(p,i));
                base=Math.min(base,v.y);
                bounds.expandByPoint(v.project(camera));
              }
              const r=this.domElement.getBoundingClientRect();
              window.bodyBox=[r.x+(1+bounds.min.x)*r.width/2,r.y+(1-bounds.max.y)*r.height/2,
                r.x+(1+bounds.max.x)*r.width/2,r.y+(1-bounds.min.y)*r.height/2];
              window.measured=this.domElement.id;
              window.gloss=obj.material[0].shininess;
              window.foot=base;
            });
          }
        }""")
    p.emulate_media(reduced_motion='no-preference')
    p.clock.install(time='2026-01-01T12:00:00Z')
    p.clock.pause_at('2026-01-01T12:00:02Z')
    if webgl:
        p.evaluate("viewAngle.click()")
    p.evaluate("next.click()")
    p.clock.fast_forward(400)
    assert 'Tua nhanh' in p.inner_text('#pottery h1')
    progress = "parseFloat(getComputedStyle(wetClay).opacity)"
    damp = p.evaluate(progress)
    assert .5<damp<.8
    if webgl:
        assert 9<p.evaluate('gloss')<36
    else:
        assert p.is_visible('#paint')
    p.evaluate("document.querySelector('#pottery .book').click()")
    p.clock.fast_forward(2500)
    assert draft(p)==dict(old,step='dry') and p.evaluate(progress)==damp
    p.evaluate("""()=>new Promise(done=>{
      handbook.addEventListener('close',()=>done(),{once:true});
      handbook.close();
    })""")
    p.clock.fast_forward(850)
    assert draft(p)['step']=='dry' and p.evaluate(progress)==0
    if webgl:
        assert p.evaluate('measured')=='clayCanvas'
        assert p.evaluate('gloss')==9 and abs(p.evaluate('foot')-.524)<1e-6
    box = 'bodyBox' if webgl else '[pot.offsetWidth,pot.getBoundingClientRect().y]'
    before = p.evaluate(box)
    p.clock.fast_forward(100)
    p.clock.resume()
    step(p,'draw')
    p.wait_for_selector('#paintCanvas' if webgl else '#paintMode')
    if webgl:
        p.wait_for_function("measured==='paintCanvas'")
    after = p.evaluate(box)
    assert max(abs(a-b) for a,b in zip(before,after))<1, (before,after)
    assert draft(p)==dict(old,step='draw') and p.evaluate('paint.toDataURL()')==ink
    print('WebGL2' if webgl else '2D','· kéo, hủy, thả ngoài, phím, tẩy, dừng đúng nhịp khô và khung vẽ đạt')


def wheel_failure(p, lost):
    saved = json.loads((ROOT/'tests/phase2.json').read_text())
    saved.update(step='shape')
    p.evaluate("d=>localStorage.setItem('silicate.pottery',JSON.stringify(d))",saved)
    p.reload()
    canvas(p)
    p.mouse.move(*point(p,210,170))
    p.mouse.down()
    if lost:
        p.evaluate("clayCanvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()")
    else:
        p.evaluate("""async ()=>{
          const {getRenderer}=await import('./scene.js');
          getRenderer('clayCanvas').render=()=>{throw Error('Lỗi bàn xoay thử')};
        }""")
    p.mouse.move(*point(p,110,170))
    p.wait_for_selector('#clayMode')
    p.mouse.up()
    assert draft(p)==saved
    p.press('[data-shape=round]','Space')
    press(p)
    step(p,'draw')
    assert draft(p)==dict(saved,step='draw',shape='round')


def run(browser,url):
    for mode in ['3d','no-gl','no-module']:
        p = browser.new_page(viewport=dict(width=390,height=844),device_scale_factor=3,
                             has_touch=True,is_mobile=True,reduced_motion='reduce')
        errors = []
        p.set_default_timeout(15000)
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
        p.add_init_script("addEventListener('pointerdown',e=>window.pointer=e.pointerId)")
        if mode=='no-gl':
            p.add_init_script("""const get=HTMLCanvasElement.prototype.getContext;
              HTMLCanvasElement.prototype.getContext=function(name,...args){
                return name==='webgl2' ? null : get.call(this,name,...args);
              }""")
        if mode=='no-module':
            p.route('**/clay-scene.js',lambda route:route.abort())
        p.goto(url+'#gom')
        if mode=='3d':
            work(p)
            recover(p)
            preparation(p)
            wheel_failure(p,True)
            wheel_failure(p,False)
            wheel(p,True)
        else:
            fallback(p)
            if mode=='no-gl':
                p.goto(url+'#gom')
                wheel(p,False)
            print(mode,'· dự phòng đến lưu chậu và xi măng đạt')
        assert not errors, errors
        p.close()


if __name__=='__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--chromium')
    opts = parser.parse_args()
    with ThreadingHTTPServer(('127.0.0.1',0), partial(Handler,directory=BUILD)) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=opts.chromium)
            run(browser,f'http://127.0.0.1:{server.server_port}/Pottery/')
            browser.close()
        server.shutdown()
