"""Kiểm tra cảnh 01, gián đoạn, nháp v1 và đường dự phòng trên bản build."""
import argparse
import json
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread

from playwright.sync_api import sync_playwright

from glass import glass, prepare, step
from lesson import stored
from play import BUILD, ROOT, Handler


def canvas(p):
    p.wait_for_function("""()=>{
        const c=document.querySelector('#glassCanvas');
        return c && c.width>100 && c.getContext('webgl2') && !document.querySelector('#scene svg');
    }""")


def zoom(p):
    issue = p.evaluate("""()=>{
      const doc=document.documentElement;
      for (const n of [125,150,200]) {
        doc.style.fontSize=n+'%';
        if (doc.scrollWidth>innerWidth) return [n,doc.scrollWidth];
        for (const b of document.querySelectorAll('#glassworks :is(button,h1,p,#temperature,#power)')) {
          const r=b.getBoundingClientRect();
          if (!r.width) continue;
          if (r.left<-.2 || r.right>innerWidth+.2 || b.scrollWidth>b.clientWidth+1 ||
              b.matches('button') && (r.width<48 || r.height<48)) return [n,b.outerHTML,r.toJSON()];
        }
      }
      doc.style.fontSize='';
    }""")
    assert not issue, (p.viewport_size,glass(p),issue)


def operate(p):
    canvas(p)
    zoom(p)
    stage = p.locator('#glassCanvas')
    before = stage.screenshot()
    for i,x in enumerate([.19,.5,.81]):
        rect = stage.bounding_box()
        p.touchscreen.tap(rect['x']+x*rect['width'],rect['y']+rect['height']*.72)
        assert glass(p)['items']==list(range(i+1))
    assert stage.screenshot()!=before
    p.press('[data-item="1"]','Space')
    assert glass(p)['items']==[0,2] and p.is_disabled('#continue')
    p.press('[data-item="1"]','Enter')
    p.press('#continue','Enter')
    step(p,'grind')
    p.reload()
    canvas(p)
    rect = stage.bounding_box()
    x,y = rect['x']+rect['width']/2,rect['y']+rect['height']*.42
    p.mouse.move(x,y)
    p.mouse.down()
    p.mouse.move(x,y+14)
    p.mouse.up()
    step(p,'grind')
    p.mouse.down()
    p.mouse.move(x,y+93,steps=4)
    p.mouse.up()
    step(p,'mix')
    p.click('#continue')
    step(p,'heat')
    zoom(p)
    # Dừng cùng lượt xử lý, trước khung vẽ đầu tiên.
    p.evaluate("""()=>{
      powerUp.click();
      document.querySelector('#glassworks .book').click();
    }""")
    p.wait_for_timeout(1520)
    assert glass(p)['thermal']=='changing' and p.is_disabled('#continue')
    p.keyboard.press('Escape')
    p.wait_for_selector('#bubble')
    p.reload()
    canvas(p)
    assert p.is_visible('#bubble') and p.is_enabled('#continue')
    p.click('#powerDown')
    assert 'thermal' not in glass(p) and p.is_hidden('#bubble') and p.is_disabled('#continue')
    p.click('#powerUp')
    p.wait_for_selector('#bubble')
    p.tap('#bubble')
    step(p,'gas')
    zoom(p)
    p.set_viewport_size(dict(width=568,height=320))
    zoom(p)
    p.click('#continue')
    step(p,'cool')
    assert p.is_disabled('#continue')
    zoom(p)
    p.evaluate("""()=>{
      powerDown.click();
      Object.defineProperty(document,'hidden',{value:true,configurable:true});
      document.dispatchEvent(new Event('visibilitychange'));
    }""")
    p.wait_for_timeout(1520)
    assert glass(p)['thermal']=='changing' and p.is_disabled('#continue')
    p.evaluate("delete document.hidden; document.dispatchEvent(new Event('visibilitychange'))")
    p.wait_for_selector('#continue:enabled')
    p.click('#powerUp')
    assert p.is_disabled('#continue') and 'Còn quá nóng' in p.inner_text('#lesson')
    p.evaluate("powerDown.click()")
    p.reload()
    canvas(p)
    p.wait_for_selector('#continue:enabled')
    assert '700–1.200 °C' in p.inner_text('#temperature')
    p.click('#continue')
    p.click('#continue')
    step(p,'blow')
    zoom(p)
    p.set_viewport_size(dict(width=320,height=568))
    zoom(p)
    p.focus('#blow')
    p.keyboard.down('Space')
    p.focus('[data-air="22"]')
    p.keyboard.up('Space')
    assert p.locator('meter').evaluate('m=>m.value')==0
    p.click('[data-air="22"]')
    zoom(p)
    front = stage.screenshot()
    p.press('#turnGlass','Enter')
    assert front!=stage.screenshot()
    p.click('#continue')
    zoom(p)
    assert glass(p)['product']==dict(air=22,finished=True)
    p.click('#again')
    step(p,'blow')
    print('Chạm khay, bỏ chọn, kéo cối, hai dải nhiệt, dừng, tải lại, xoay và chữ lớn đạt')


def recover(p):
    saved = json.loads((ROOT/'tests/phase3.json').read_text())
    old = json.loads(saved['silicate.glass'])
    old.update(step='heat',air=0,thermal={'ready':True})
    saved['silicate.glass'] = json.dumps(old)
    saved['silicate.cement'] = p.evaluate("""async ()=>{
      const {blank}=await import('./cement-draft.js');
      return JSON.stringify({...blank(),product:{cast:true,pattern:1}});
    }""")
    p.evaluate("s=>Object.assign(localStorage,s)",saved)
    p.reload()
    canvas(p)
    assert p.is_disabled('#continue')
    p.click('#powerUp')
    p.wait_for_selector('#bubble')
    p.evaluate("glassCanvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()")
    p.wait_for_selector('#glassMode:text("2D")')
    assert not p.locator('#glassCanvas').count() and p.is_visible('#bubble')
    p.click('#bubble')
    p.click('#continue')
    p.click('#powerDown')
    p.click('#continue')
    p.click('#continue')
    p.click('[data-air="22"]')
    assert glass(p)['product']==old['product']
    p.set_viewport_size(dict(width=1366,height=768))
    p.click('#glassworks .route')
    p.click('#presentHere')
    p.select_option('#jump','heat')
    p.evaluate('powerUp.click(); pauseShow.click()')
    p.wait_for_timeout(1550)
    assert p.is_disabled('#continue')
    p.click('#pauseShow')
    p.wait_for_selector('#bubble')
    p.select_option('#jump','blow')
    p.focus('#blow')
    p.keyboard.down('Space')
    p.evaluate('pauseShow.click()')
    p.keyboard.up('Space')
    assert p.locator('meter').evaluate('m=>m.value')==0
    p.click('#exitShow')
    step(p,'review')
    canvas(p)
    assert glass(p)['air']==22 and glass(p)['product']==old['product']
    p.click('#continue')
    assert glass(p)['product']['air']==22
    p.click('#continue')
    p.wait_for_selector('#pottery')
    for key in ['silicate.cement','silicate.pottery']:
        assert stored(p)[key]==saved[key]
    old['items']=[2,2,1]
    p.evaluate("""v=>{
      localStorage.setItem('silicate.glass',JSON.stringify(v));
      history.replaceState(null,'','#thuy-tinh');
    }""",old)
    p.reload()
    step(p,'select')
    p.click('[data-item="1"]')
    assert glass(p)['product']==old['product']
    print('Lỗi cục bộ trong nháp v1, mất WebGL, mẫu tạm dừng và giữ ba sản phẩm đạt')


def check(browser,url):
    for mode in ['3d','no-gl','no-module']:
        p = browser.new_page(viewport=dict(width=390,height=844), has_touch=True, is_mobile=True,
                             device_scale_factor=3, reduced_motion='no-preference' if mode=='3d' else 'reduce')
        errors = []
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.set_default_timeout(14000)
        if mode=='no-gl':
            p.add_init_script("""const get=HTMLCanvasElement.prototype.getContext;
              HTMLCanvasElement.prototype.getContext=function(name,...args) {
                return name==='webgl2' ? null : get.call(this,name,...args);
              }""")
        elif mode=='no-module':
            p.route('**/glass-scene.js',lambda r:r.abort())
        p.goto(url+'#thuy-tinh')
        if mode=='3d':
            operate(p)
            recover(p)
        else:
            p.wait_for_selector('#glassMode:text("2D")')
            prepare(p)
            p.click('[data-air="92"]')
            p.evaluate("""() => {Storage.prototype.setItem=()=>{throw new DOMException('QuotaExceededError')}}""")
            p.click('#continue')
            assert 'tab' in p.inner_text('#lesson') and p.is_visible('#vase')
            assert not p.locator('#glassCanvas').count()
            print('Hoàn thiện lọ ở 2D khi chặn',mode,'và hết dung lượng đạt')
        p.close()
        assert not errors,errors


if __name__=='__main__':
    args = argparse.ArgumentParser()
    args.add_argument('--chromium')
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=BUILD)) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=args.parse_args().chromium)
            check(browser,f'http://127.0.0.1:{server.server_port}/Pottery/')
            browser.close()
        server.shutdown()
