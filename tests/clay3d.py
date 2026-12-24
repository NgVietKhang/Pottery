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
        else:
            fallback(p)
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
