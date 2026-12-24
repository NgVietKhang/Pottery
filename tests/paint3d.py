"""Vẽ trên lưới chậu, xoay, phủ men và lấy mẫu qua kính ở /Pottery/."""
import argparse
import json
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread

from playwright.sync_api import sync_playwright

from clay3d import layout
from journey import operate
from play import BUILD, ROOT, Handler, draft, pixel, point, step, tool


def ready(p):
    p.wait_for_function("""() => {
      const c = document.querySelector('#paintCanvas');
      return c && c.width>100 && c.getContext('webgl2') &&
        document.querySelectorAll('#paintCanvas,#glassCanvas,#kilnCanvas,#clayCanvas,#sillCanvas').length===1;
    }""")


def load(p, name='draw', **fields):
    state = json.loads((ROOT/'tests/phase2.json').read_text())
    state.update(step=name, actions=[])
    state.update(fields)
    p.evaluate("d=>localStorage.setItem('silicate.pottery',JSON.stringify(d))",state)
    p.reload()
    p.wait_for_selector(f'#pottery[data-step={name}]')
    return state


def screen_color(p, x, y):
    # Đọc trực tiếp điểm ảnh WebGL để kiểm tra lại vị trí trên chậu.
    return p.evaluate("""async ([x,y])=>{
      await new Promise(requestAnimationFrame);
      await new Promise(requestAnimationFrame);
      const box=pot.getBoundingClientRect(), r=paintCanvas.getBoundingClientRect();
      const c=document.createElement('canvas').getContext('2d');
      const u=(box.left-r.left+box.width*x/400)*paintCanvas.width/r.width;
      const v=(box.top-r.top+box.height*y/400)*paintCanvas.height/r.height;
      c.drawImage(paintCanvas,Math.floor(u),Math.floor(v),1,1,0,0,1,1);
      return Array.from(c.getImageData(0,0,1,1).data);
    }""", [x,y])


def draw(p):
    old = load(p)
    ready(p)
    layout(p, ready)
    p.click('#more')
    layout(p, ready)
    p.keyboard.press('Escape')
    # Hai đầu nằm trên thành ngoài, đoạn giữa đi qua miệng chậu.
    for xy in [(200,30),(200,48),(200,365),(16,168)]:
        p.mouse.click(*point(p,*xy))
    assert not draft(p)['actions']
    p.mouse.move(*point(p,52,49))
    p.mouse.down()
    p.mouse.move(*point(p,348,49))
    p.mouse.up()
    assert len(draft(p)['actions'][0]['paths'])==2
    assert pixel(p,200,49)[3]==0
    p.click('#undo')
    tool(p,'lotus')
    p.press('#paint','ArrowRight')
    p.keyboard.press('Enter')
    assert draft(p)['actions'][0]['paths']==[[2100,1830]]
    tool(p,'broad')
    p.mouse.move(*point(p,78,180))
    p.mouse.down()
    p.mouse.move(*point(p,130,180),steps=4)
    p.mouse.move(*point(p,0,180))
    p.mouse.move(*point(p,115,235))
    p.mouse.move(*point(p,251,235),steps=4)
    p.mouse.up()
    paths=draft(p)['actions'][-1]['paths']
    assert len(paths)==2 and paths[0][0]<840 and not pixel(p,115,208)[3]
    blue = screen_color(p,142,235)
    assert blue[2]>blue[0]+55, blue
    tool(p,'erase')
    p.mouse.click(*point(p,142,235))
    ivory = screen_color(p,142,235)
    assert ivory[0]>155 and ivory[1]>110 and ivory[2]<ivory[0], ivory
    actions=draft(p)['actions']
    assert [a['tool'] for a in actions]==['lotus','broad','erase']
    before=p.evaluate("paintCanvas.toDataURL()")
    p.press('#more','Enter')
    assert p.is_visible('#tools')
    p.press('#turnMode','Space')
    assert p.is_hidden('#tools') and p.get_attribute('#more','aria-expanded')=='false'
    assert p.is_hidden('#palette') and p.get_attribute('#paint','tabindex')=='-1'
    assert before!=p.evaluate("paintCanvas.toDataURL()")
    layout(p, ready)
    p.mouse.move(*point(p,110,160))
    p.mouse.down()
    p.mouse.move(*point(p,285,160))
    p.mouse.up()
    p.press('[aria-label="Xoay trái"]','Enter')
    p.click('#turnControls button:not([value])')
    p.click('#drawMode')
    assert draft(p)['actions']==actions and p.is_visible('#palette')
    assert screen_color(p,142,235)==ivory
    print('8 kích thước, chữ 100–200%, miệng, biên, dấu bằng phím, tẩy và xoay riêng đạt')

    p.click('#back')
    p.wait_for_selector('#clayCanvas')
    p.click('[data-shape=round]')
    p.click('#next')
    step(p,'draw')
    ready(p)
    p.reload()
    ready(p)
    assert draft(p)['actions']==actions and draft(p)['shape']=='round'
    p.click('#glaze')
    p.mouse.move(*point(p,160,100))
    p.mouse.down()
    p.mouse.move(*point(p,164,212))
    partial_coat=p.evaluate("async()=>{await new Promise(requestAnimationFrame);return paintCanvas.toDataURL()}")
    p.evaluate("window.dispatchEvent(new Event('blur'))")
    p.mouse.up()
    step(p,'glaze')
    assert partial_coat!=p.evaluate("async()=>{await new Promise(requestAnimationFrame);return paintCanvas.toDataURL()}")
    p.mouse.move(*point(p,160,100))
    p.mouse.down()
    p.mouse.move(*point(p,168,267))
    p.mouse.up()
    step(p,'preview')
    p.click('#edit')
    assert draft(p)['actions']==actions
    p.click('#glaze')
    p.press('#next','Enter')
    p.click('#next')
    p.wait_for_selector('#kilnCanvas')
    operate(p,'press')
    ready(p)
    assert draft(p)['product']==old['product']
    p.click('#next')
    step(p,'inspect')
    assert p.inner_text('.pigment')=='Hình vẽ dưới men'
    p.click('#next')
    p.reload()
    ready(p)
    assert draft(p)['product']==dict(shape='round',actions=actions,glazed=True,fired=True)
    print('Đổi dáng, ngắt vuốt men, sửa, phủ tự động, lò 3D, soi, lưu và mở lại đạt')


def inspect(p):
    for shape in ('tapered','round'):
        load(p,shape=shape,tool='broad',color=2)
        ready(p)
        p.touchscreen.tap(*point(p,196,152))
        p.tap('.swatch[aria-label="Ngọc"]')
        p.touchscreen.tap(*point(p,254,220))
        saved=draft(p)
        load(p,'fired',shape=shape,actions=saved['actions'])
        ready(p)
        p.touchscreen.tap(*point(p,196,152))
        step(p,'inspect')
        assert p.inner_text('.pigment')=='Hình vẽ dưới men'
        coral=p.eval_on_selector('.pigment',"e=>getComputedStyle(e).getPropertyValue('--sample')")
        p.touchscreen.tap(*point(p,254,220))
        teal=p.eval_on_selector('.pigment',"e=>getComputedStyle(e).getPropertyValue('--sample')")
        assert teal!=coral and 'transparent' not in (teal,coral)
        focus=draft(p)['spot']
        assert max(abs(a-b) for a,b in zip(focus,saved['actions'][1]['paths'][0]))<=2
        p.reload()
        ready(p)
        assert draft(p)['spot']==focus and p.inner_text('.pigment')=='Hình vẽ dưới men'
        p.press('#paint','ArrowLeft')
        p.keyboard.press('Enter')
        assert p.inner_text('.pigment')=='Không có nét' and draft(p)['spot']==[1900,1830]
        p.evaluate("paintCanvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()")
        p.wait_for_selector('#paintMode')
        assert p.is_visible('#lens') and not p.locator('#paintCanvas').count()
        p.click('#next')
        assert draft(p)['product']['actions']==saved['actions']
    print('DPR 3, chạm soi đúng hai màu, chỗ trống, tải lại và mất WebGL ở hai dáng đạt')


def flat(p):
    load(p)
    p.wait_for_selector('#paintMode')
    assert p.is_hidden('#turnMode')
    p.press('#paint','Enter')
    assert pixel(p,200,183)[3]==255
    p.click('#undo')
    p.click('#glaze')
    p.click('#next')
    p.click('#next')
    operate(p)
    p.click('#next')
    assert p.inner_text('.pigment')=='Hình vẽ mẫu'
    p.click('#next')
    assert draft(p)['product']['actions']==[]


def run(browser,url):
    for mode in ['draw','inspect','no-gl','no-module']:
        mobile = mode=='inspect'
        p=browser.new_page(viewport=dict(width=390,height=844),has_touch=mobile,is_mobile=mobile,
                           device_scale_factor=3 if mobile else 1,reduced_motion='reduce')
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.set_default_timeout(15000)
        if mode=='no-gl':
            p.add_init_script("""const get=HTMLCanvasElement.prototype.getContext;
              HTMLCanvasElement.prototype.getContext=function(name,...args){
                return name==='webgl2'?null:get.call(this,name,...args);
              }""")
        if mode=='no-module':
            p.route('**/paint-scene.js',lambda r:r.abort())
        p.goto(url+'#gom')
        if mode=='draw':
            draw(p)
        elif mode=='inspect':
            inspect(p)
        else:
            flat(p)
            print(mode,'· chậu trơn và mẫu riêng trong kính đạt')
        p.close()
        assert not errors,errors


if __name__=='__main__':
    args=argparse.ArgumentParser()
    args.add_argument('--chromium')
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=BUILD)) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=args.parse_args().chromium)
            run(browser,f'http://127.0.0.1:{server.server_port}/Pottery/')
            browser.close()
        server.shutdown()
