"""Kiểm tra riêng lò 3D, dự phòng và mốc khôi phục trên bản dựng."""
import argparse
import json
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread

from playwright.sync_api import sync_playwright

from journey import operate, pottery_button
from play import BUILD, ROOT, Handler, draft, step


def load(p, **changes):
    saved = json.loads((ROOT/'tests/phase2.json').read_text())
    saved.update(step='firing')
    saved.update(changes)
    p.evaluate("d=>localStorage.setItem('silicate.pottery',JSON.stringify(d))", saved)
    p.reload()
    step(p, saved['step'])
    return saved


def heat(p, level):
    # Lò có thể chuyển từ warming sang ready giữa hai lượt gọi Playwright.
    # Đọc mức nhiệt và trạng thái nút trong cùng một lần chạy trên trang.
    status = p.wait_for_function("""level=>{
        const panel=document.querySelector('#kilnControls');
        if (panel?.dataset.heat===level && panel.getClientRects().length)
            return {enabled:document.querySelector('#kilnAction').matches(':enabled')};
    }""", arg=level).json_value()
    assert status['enabled'] == (level in ('ready', 'empty')), (level,status)


def visible(p, value):
    p.evaluate("""value=>{
        Object.defineProperty(document,'hidden',{configurable:true, value:!value});
        document.dispatchEvent(new Event('visibilitychange'));
    }""", value)


def interaction(p):
    old = load(p)
    p.wait_for_selector('#kilnCanvas')
    assert p.evaluate("kilnCanvas.getContext('webgl2') instanceof WebGL2RenderingContext")
    p.click('#moreAir')
    assert p.get_attribute('#heatTrack','aria-valuenow') == '0'
    p.click('#lessAir')
    p.wait_for_timeout(2150)
    heat(p, 'empty')
    p.click('#viewAngle')
    front = p.locator('#kilnCanvas').screenshot()
    p.click('#viewAngle')
    assert p.locator('#kilnCanvas').screenshot() != front

    # Chạm hai lần chỉ thêm một thanh củi.
    box = p.locator('#kilnCanvas').bounding_box()
    for _ in range(2):
        p.touchscreen.tap(box['x']+.83*box['width'], box['y']+.76*box['height'])
    heat(p,'weak')
    assert draft(p)['kiln'] == dict(phase='lit', air=0)
    p.reload()
    heat(p,'weak')
    p.wait_for_selector('#kilnCanvas')
    p.evaluate('moreAir.click(); moreAir.click(); kilnAction.click()')
    heat(p,'strong')
    assert 'Khép bớt' in p.inner_text('#kilnHint')
    # Chụp ngay khi xử lý phím. Trên máy chậm, tới lần đọc qua
    # Playwright tiếp theo có thể đã qua cả nhịp ổn định 1,5 giây.
    p.evaluate("""()=>lessAir.addEventListener('click',()=>{
        window.afterAir = [kilnControls.dataset.heat,kilnAction.disabled];
    },{once:true})""")
    p.press('#lessAir','Enter')
    assert p.evaluate('window.afterAir') == ['warming',True]
    heat(p,'ready')
    p.press('#moreAir','Space')
    heat(p,'strong')
    p.press('#lessAir','Space')
    heat(p,'ready')
    p.wait_for_timeout(2100)
    heat(p,'ready')
    saved = draft(p)
    assert saved['product'] == old['product'] and saved['actions'] == old['actions']

    p.click('#pottery .route')
    p.click('#presentHere')
    assert p.input_value('#jump') == 'glaze'
    assert p.is_visible('#pottery[data-step=firing]')
    assert p.inner_text('#heatLabel') == 'Chưa nhóm lửa'
    p.click('#kilnAction')
    p.click('#pauseShow')
    visible(p,False)
    visible(p,True)
    assert p.is_visible('#pottery[inert]')
    p.click('#exitShow')
    heat(p,'ready')
    assert draft(p) == saved

    p.wait_for_selector('#kilnCanvas')
    p.evaluate("kilnCanvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()")
    p.wait_for_selector('#kilnMode:text("2D")')
    assert not p.locator('#kilnCanvas').count()
    heat(p,'ready')
    p.click('#back')
    step(p, 'preview')
    assert 'kiln' not in draft(p)
    pottery_button(p,'Nung chậu').click()
    heat(p,'empty')
    p.wait_for_selector('#kilnCanvas')
    operate(p, 'press', wait=False)
    heat(p,'holding')
    assert p.is_disabled('#lessAir') and p.is_disabled('#moreAir')
    visible(p,False)
    p.wait_for_timeout(1400)
    # Mở hộp chọn xưởng ngay khi hiện lại tab. Tránh mất cả khoảng giữ
    # nhiệt trong lúc chờ Playwright gửi cú bấm tiếp theo trên máy chậm.
    resumed = p.evaluate("""()=>{
        Object.defineProperty(document,'hidden',{configurable:true,value:false});
        document.dispatchEvent(new Event('visibilitychange'));
        const state = [kilnControls.dataset.heat, kilnAction.disabled];
        document.querySelector('#pottery .route').click();
        return state;
    }""")
    assert resumed == ['holding', True]
    p.wait_for_selector('#routes[open]')
    p.wait_for_timeout(1200)
    heat(p,'holding')
    # Ghi nhận mốc đầu tiên ngay khi khôi phục. Trên máy chậm, đến khi
    # Playwright nhận được sự kiện load thì lò có thể đã nguội xong.
    p.add_init_script("""const restored = new MutationObserver(() => {
        const panel = document.querySelector('#kilnControls');
        if (!panel?.dataset.heat || !panel.getClientRects().length) return;
        window.firstHeat = [panel.dataset.heat, document.querySelector('#kilnAction').disabled];
        restored.disconnect();
    });
    restored.observe(document, {subtree:true, attributes:true, attributeFilter:['data-heat']});""")
    p.keyboard.press('Escape')
    heat(p,'cooling')
    p.reload()
    p.wait_for_function('()=>window.firstHeat')
    assert p.evaluate('firstHeat') == ['cooling', True]
    # Chờ cả thời gian nạp lại cảnh trên SwiftShader và 2,1 s nguội.
    # Kiểm tra riêng biên thời gian mô phỏng trong checkpoints.
    p.wait_for_selector('#pottery[data-step=fired]')
    assert draft(p)['product'] == old['product'] and draft(p)['actions'] == old['actions']
    assert 'kiln' not in draft(p)
    print('WebGL2, góc nhìn, chạm củi, quá gió, nháp, mẫu, mất WebGL, ẩn tab và tải lại đạt')


def checkpoints(p):
    # Khóa đồng hồ của mô phỏng để quan sát cả các nhịp ngắn trên máy chậm.
    # Bài interaction bên trên vẫn chạy đủ thời gian thật, kể cả khi ẩn tab.
    p.add_init_script("window.ms=0; performance.now=()=>ms")
    old = load(p, shape='round')
    p.wait_for_selector('#kilnCanvas')

    def restore(label):
        heat(p,label)
        before = draft(p)
        p.reload()
        p.wait_for_selector('#kilnCanvas')
        heat(p,label)
        assert draft(p)==before
        assert before['actions']==old['actions'] and before['product']==old['product']
        assert '°C' not in p.inner_text('#kilnControls')
        assert p.evaluate("""()=>[lessAir,moreAir,kilnAction,viewAngle].every(b=>
            b.offsetWidth>=48 && b.offsetHeight>=48)""")

    def sample():
        # Chiếu điểm trên mặt trong viên gạch trái theo đúng camera đang dùng.
        return p.evaluate("""async ()=>{
          const {Vector3}=await import('./vendor/three/three.module.min.js');
          const {getRenderer}=await import('./scene.js');
          const renderer=getRenderer('kilnCanvas'), render=renderer.render;
          let pt, top, bottom;
          renderer.render=function(scene,camera){
            pt=new Vector3(-1.36,.91,1.21).project(camera);
            top=new Vector3(-.64,3.88,.45).project(camera);
            bottom=new Vector3(.81,2.89,1.48).project(camera);
            render.call(this,scene,camera);
          };
          viewAngle.click(); viewAngle.click();
          renderer.render=render;
          const ctx=document.createElement('canvas').getContext('2d');
          const {width:w,height:h}=kilnCanvas;
          ctx.canvas.width=w; ctx.canvas.height=h;
          ctx.drawImage(kilnCanvas,0,0);
          const wall=ctx.getImageData((1+pt.x)*w/2-1,(1-pt.y)*h/2-1,3,3).data;
          const red=wall.reduce((s,c,i)=>s+(i%4===0?c:0),0)/9;
          // Phần miệng và thân trên của chậu phải giữ nguyên.
          const rim=ctx.getImageData((1+top.x)*w/2,(1-top.y)*h/2,
                                     (bottom.x-top.x)*w/2,(top.y-bottom.y)*h/2);
          ctx.canvas.width=rim.width;
          ctx.canvas.height=rim.height;
          ctx.putImageData(rim,0,0);
          return [red,ctx.canvas.toDataURL()];
        }""")

    p.click('#moreAir')
    restore('empty')
    p.click('#lessAir')
    cold, rim = sample()
    p.press('#kilnAction','Space')
    restore('weak')
    weak, _ = sample()
    p.click('#moreAir')
    restore('warming')
    p.click('#moreAir')
    restore('strong')
    hot, strong_rim = sample()
    p.click('#lessAir')
    p.evaluate('ms+=649')
    heat(p,'warming')
    p.evaluate('ms+=1')
    restore('ready')
    ready, _ = sample()
    p.click('#kilnAction')
    restore('holding')
    p.evaluate('ms+=499')
    heat(p,'holding')
    p.evaluate('ms+=1')
    restore('cooling')
    p.evaluate('ms+=350')
    p.wait_for_function("()=>heatTrack.getAttribute('aria-valuenow')==='19'")
    cool, _ = sample()
    assert cold < cool < weak < ready < hot, (cold,cool,weak,ready,hot)
    assert rim == strong_rim
    p.evaluate('ms+=149')
    heat(p,'cooling')
    p.evaluate('ms+=1')
    step(p,'fired')
    assert draft(p)['product']==old['product']
    print('Tải lại từng nhịp, khóa giữ nhiệt, ánh hắt trên gạch và màu miệng chậu đạt')


def draw_failure(p):
    old = load(p)
    p.wait_for_selector('#kilnCanvas')
    p.click('#kilnAction')
    heat(p,'weak')
    p.evaluate("""async ()=>{
      const {getRenderer}=await import('./scene.js');
      const renderer=getRenderer('kilnCanvas'), render=renderer.render;
      renderer.render=()=>{
        renderer.render=render;
        throw Error('Lỗi thử khi mở gió');
      };
      moreAir.click(); moreAir.click();
    }""")
    p.wait_for_selector('#kilnMode:text("2D")')
    heat(p,'strong')
    assert not p.locator('#kilnCanvas').count() and p.is_visible('#fuel2d')
    assert draft(p)['kiln']==dict(phase='lit',air=2)
    assert p.get_attribute('#shutter2d','width')=='6'
    p.click('#lessAir')
    heat(p,'ready')
    assert p.get_attribute('#shutter2d','width')=='24'
    p.click('#kilnAction')
    step(p,'fired')
    assert draft(p)['product']==old['product'] and draft(p)['actions']==old['actions']
    print('Lỗi vẽ sau khi thêm củi, tiếp tục chỉnh gió, nung và nguội bằng 2D đạt')


def fallback(p):
    old = load(p, kiln={'phase':'ready','air':2})
    p.wait_for_selector('#kilnMode:text("2D")')
    heat(p,'empty')
    p.wait_for_timeout(2200)
    heat(p,'empty')
    assert not p.locator('#kilnCanvas').count()
    for w,h in [(320,568),(568,320),(390,844),(844,390),(1366,768)]:
        p.set_viewport_size(dict(width=w,height=h))
        for size in (100,125,150,200):
            width, height = p.evaluate("""size=>{
              const root=document.documentElement;
              root.style.fontSize=size+'%';
              return [root.scrollWidth,root.scrollHeight];
            }""",size)
            assert width == w and (size > 100 or height == h), (w,h,size,width,height)
    p.evaluate("document.documentElement.style.fontSize=''")
    p.locator('#wood2d').click()
    heat(p,'weak')
    p.click('#moreAir')
    heat(p,'ready')
    p.click('#kilnAction')
    step(p,'fired')
    assert draft(p)['product'] == old['product'] and draft(p)['actions'] == old['actions']
    print('Lò 2D, phần lò sai, phóng chữ, chạm củi và giảm chuyển động đạt')


def run(browser, url):
    for mode in ('3d','checkpoints','draw-error','no-gl','no-module'):
        p = browser.new_page(viewport=dict(width=390,height=844),has_touch=True,
                             reduced_motion='reduce' if mode != '3d' else 'no-preference')
        errors = []
        p.on('pageerror', lambda e: errors.append(str(e)))
        if mode == 'no-gl':
            p.add_init_script("""const get = HTMLCanvasElement.prototype.getContext;
              HTMLCanvasElement.prototype.getContext=function(name,...args) {
                return name==='webgl2' ? null : get.call(this,name,...args);
              }""")
        if mode == 'no-module':
            p.route('**/three.module.min.js',lambda route: route.abort())
        p.goto(url+'#gom')
        p.set_default_timeout(10000)
        if mode == '3d':
            interaction(p)
        elif mode == 'checkpoints':
            checkpoints(p)
        elif mode == 'draw-error':
            draw_failure(p)
        else:
            fallback(p)
        p.close()
        assert not errors, errors


if __name__ == '__main__':
    args = argparse.ArgumentParser()
    args.add_argument('--chromium')
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=BUILD)) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=args.parse_args().chromium)
            run(browser,f'http://127.0.0.1:{server.server_port}/Pottery/')
            browser.close()
        server.shutdown()
