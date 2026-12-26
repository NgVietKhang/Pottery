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
    # Cả phần bóng sát chân chậu phải khớp sau khi dựng lại góc chính diện.
    assert before==p.evaluate('paintCanvas.toDataURL()')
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


def pen(p):
    cdp = p.context.new_cdp_session(p)

    def resize(w,h,dpr):
        cdp.send('Emulation.setDeviceMetricsOverride',
                 dict(width=w,height=h,deviceScaleFactor=dpr,mobile=False))

    def drag(a,b):
        p.mouse.move(*point(p,*a))
        p.mouse.down()
        p.mouse.move(*point(p,*b))

    # Đi từ phím tới UV, rồi chạm lại giữa con trỏ đã chiếu lên lưới.
    for shape in ['round','tapered']:
        load(p,shape=shape,tool='leaf')
        ready(p)
        p.press('#paint','ArrowUp')
        for _ in range(8):
            p.keyboard.press('ArrowRight')
        p.keyboard.press('Shift+ArrowUp')
        p.keyboard.press('Space')
        cursor = p.locator('#cursor').bounding_box()
        center = [cursor[k]+cursor[n]/2 for k,n in [('x','width'),('y','height')]]
        p.mouse.click(*center)
        actions = draft(p)['actions']
        assert len(actions)==2 and actions[0]['paths']==[[2800,1710]],actions
        tapped = actions[1]['paths'][0]
        assert max(abs(a-b) for a,b in zip([2800,1710],tapped))<=1,tapped
        print(shape,'· nhấn phím [2800, 1710], chạm giữa con trỏ',tapped)
        p.click('#undo')
        p.click('#undo')
        tool(p,'broad')
        drag((6,200),(145,200))
        p.mouse.up()
        # Nét đi vào từ nền chỉ bắt đầu tại mẫu hợp lệ đầu tiên.
        assert len(draft(p)['actions'])==1 and not pixel(p,6,200)[3]
        p.click('#undo')
        for i,(r,g,b) in enumerate([(23,79,186),(0,140,128),(239,80,57),(255,180,0)]):
            p.locator('.swatch').nth(i).click()
            x = 125+50*i
            p.mouse.click(*point(p,x,126))
            u,v = draft(p)['actions'][-1]['paths'][0]
            assert pixel(p,u/10,v/10)==[r,g,b,255]
            red,green,blue,_ = screen_color(p,x,126)
            assert [blue>red+50,green>red+50,red>green+60,green>blue+70][i]
        tool(p,'erase')
        p.mouse.click(*point(p,225,126))
        assert not pixel(p,225,126)[3]
        p.click('#undo')
        assert pixel(p,225,126)[3]==255

    # Chỉ đổi mật độ, sau đó đổi hướng khi vẫn đang giữ chuột.
    tool(p,'fine')
    for w,h,dpr in [(390,844,3),(844,390,2)]:
        n = len(draft(p)['actions'])
        drag((162,199),(181,199))
        resize(w,h,dpr)
        p.mouse.move(*point(p,264,215))
        p.wait_for_function("n=>JSON.parse(localStorage['silicate.pottery']).actions.length===n+1",arg=n)
        p.wait_for_function("()=>paintCanvas.width>stage.clientWidth")
        saved = draft(p)
        p.mouse.up()
        assert draft(p)==saved and not pixel(p,264,215)[3]
        assert p.evaluate('paint.width===800 && paint.height===800')
        p.mouse.click(*point(p,200,245))
        assert len(draft(p)['actions'])==n+2
    resize(390,844,1)
    p.wait_for_function("()=>paintCanvas.width===390")
    drag((130,167),(160,167))
    p.evaluate('turnMode.click()')
    assert p.is_visible('#palette')
    p.evaluate("document.querySelector('#pottery .book').click()")
    p.wait_for_selector('#handbook[open]')
    saved = draft(p)
    p.mouse.up()
    p.keyboard.press('Escape')
    p.click('#turnMode')
    before = p.evaluate('paintCanvas.toDataURL()')
    drag((8,211),(263,211))
    p.mouse.up()
    assert before==p.evaluate('paintCanvas.toDataURL()')
    drag((130,167),(238,167))
    p.evaluate('drawMode.click()')
    assert p.is_hidden('#palette')
    p.mouse.up()
    assert before!=p.evaluate('paintCanvas.toDataURL()')
    p.click('#drawMode')
    assert draft(p)==saved
    print('Bốn màu, tẩy, hoàn tác, kéo từ nền, đổi DPR, xoay máy, mở sổ và đổi chế độ đạt')


def failure(p,lost):
    load(p,tool='broad')
    ready(p)
    if not lost:
        p.evaluate("""async ()=>{
          const {getRenderer}=await import('./scene.js');
          getRenderer('paintCanvas').render=()=>{throw Error('Lỗi vẽ thử')};
        }""")
    p.mouse.move(*point(p,156,203))
    p.mouse.down()
    if lost:
        p.evaluate("paintCanvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()")
    p.wait_for_selector('#paintMode')
    p.mouse.up()
    assert len(draft(p)['actions'])==1 and pixel(p,156,203)[3]
    assert p.is_hidden('#turnMode') and p.is_visible('#palette')
    p.mouse.click(*point(p,240,203))
    assert len(draft(p)['actions'])==2 and pixel(p,240,203)[3]
    p.click('#undo')
    assert not pixel(p,240,203)[3] and pixel(p,156,203)[3]
    step(p,'draw')
    print('Mất WebGL2' if lost else 'Lỗi kết xuất','giữa nét, vẽ tiếp và hoàn tác ở 2D đạt')


def glaze(p, shape, flat=False):
    # Một vệt san hô có khe tẩy ngay trên đường phản sáng.
    original = load(p, shape=shape, tool='broad', color=2)
    def wait():
        if flat:
            p.wait_for_selector('#paintMode')
        else:
            ready(p)
        p.evaluate("async()=>{await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame)}")

    def start(x,y,length):
        p.mouse.move(*point(p,x,y))
        p.mouse.down()
        p.mouse.move(*point(p,x,y-length))
        wait()

    wait()
    start(142,218,0)
    p.mouse.move(*point(p,248,218))
    p.mouse.up()
    tool(p,'erase')
    p.mouse.click(*point(p,178,218))
    actions = draft(p)['actions']
    p.press('#glaze','Enter')
    wait()
    ink = p.evaluate('paint.toDataURL()')
    saved = draft(p)
    assert saved['actions']==actions
    assert saved['step']=='glaze' and len(saved['actions'])==2
    if not flat:
        layout(p,ready)
        wait()
        dry = [screen_color(p,x,155) for x in (128,272)]
    # Cùng chiều dài nhưng chạm ở hai phía. Vùng đối diện phải còn mộc.
    for i,x in enumerate((128,272)):
        start(x,155,36)
        if flat:
            assert abs(p.evaluate('wetEdge.cx.baseVal.value')-x)<2
            assert p.evaluate('wetEdge.r.baseVal.value')>30
        else:
            wet = [screen_color(p,u,155) for u in (128,272)]
            assert wet[i]!=dry[i] and wet[1-i]==dry[1-i],(wet,dry)
        if i==0:
            p.mouse.up()  # Thiếu ngưỡng 38
        else:
            p.set_viewport_size(dict(width=844,height=390))
            wait()
            p.mouse.up()
            p.set_viewport_size(dict(width=390,height=844))
        wait()
        assert draft(p)==saved
        if not flat:
            assert [screen_color(p,u,155) for u in (128,272)]==dry
    start(150,205,97.5)
    p.evaluate("document.querySelector('#pottery .book').click()")
    p.wait_for_selector('#handbook[open]')
    p.mouse.up()
    p.keyboard.press('Escape')
    wait()
    assert draft(p)==saved
    start(150,205,97.5)
    for stage in ('glaze','preview'):
        step(p,stage)
        assert p.evaluate('paint.toDataURL()')==ink
        if not flat:
            red = screen_color(p,151,218)
            gap = screen_color(p,178,218)
            assert red[0]>red[1]+65 and gap[1]>red[1]+50,(red,gap)
        if stage=='glaze':
            p.mouse.up()
            wait()
    if not flat:
        full = p.evaluate('paintCanvas.toDataURL()')
        layout(p,ready)
    p.reload()
    wait()
    assert p.evaluate('paint.toDataURL()')==ink
    p.click('#edit')
    p.click('#glaze')
    p.press('#next','Space')
    wait()
    if not flat:
        assert full==p.evaluate('paintCanvas.toDataURL()')
    p.click('#next')
    step(p,'firing')
    kiln = draft(p)
    assert kiln['actions']==saved['actions'] and kiln['shape']==shape
    assert kiln['product']==original['product']
    print(shape,'·','2D' if flat else 'WebGL2','· điểm phủ, xoay máy, sổ, khe tẩy, tải lại và nhận chậu ở lò đạt')


def glaze_failure(p,lost):
    saved = load(p,'glaze',actions=[dict(tool='wave',color=0,paths=[[2000,1800]])])
    ready(p)
    p.mouse.move(*point(p,145,176))
    p.mouse.down()
    if lost:
        p.evaluate("paintCanvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()")
    else:
        p.evaluate("""async ()=>{
          const {getRenderer}=await import('./scene.js');
          getRenderer('paintCanvas').render=()=>{throw Error('Lỗi vuốt thử')};
        }""")
    p.mouse.move(*point(p,150,260))
    p.wait_for_selector('#paintMode')
    p.mouse.up()
    assert draft(p)==saved
    assert p.evaluate('wetEdge.r.baseVal.value===0')
    p.click('#next')
    step(p,'preview')
    assert draft(p)['actions']==saved['actions']
    print('Mất WebGL2' if lost else 'Lỗi kết xuất','giữa lần phủ, giữ nháp và tiếp tục bằng 2D đạt')


def layers(p):
    # So với chính chậu trơn dưới cùng ánh sáng, kể cả phía sau ngoài góc xoay của bàn.
    for shape, edge in [('round', 310), ('tapered', 760)]:
        actions = [dict(tool=tool, color=color, shape=shape, paths=[path]) for tool,color,path in [
            ('lotus',0,[2000,1650]), ('wave',1,[2000,2700]),
            ('broad',3,[1200,740,2800,740]), ('broad',1,[edge,1870,edge+100,2200]),
            ('broad',2,[1220,2430,2780,2430]), ('erase',0,[2000,2430])]]
        state = load(p,shape=shape,actions=actions)
        ready(p)
        assert pixel(p,200,243)[3] == 0 and pixel(p,160,243)[3] == 255
        result = p.evaluate("""async data=>{
          const T=await import('./vendor/three/three.module.min.js');
          const {vessel,wheelVessel}=await import('./vessel.js');
          const {getRenderer,daylight,release}=await import('./scene.js');
          const scene=new T.Scene(), renderer=getRenderer('paintCanvas');
          daylight(scene);
          const camera=new T.OrthographicCamera(-1.5,1.5,1.5,-1.5,.1,20);
          camera.position.set(0,1.1,5);
          const target=new T.WebGLRenderTarget(320,320);
          const blank=vessel({...data,actions:[]}), fired=vessel(data), wheel=wheelVessel(data);
          const erased=vessel({...data,actions:[
            {tool:'broad',color:0,paths:[[2000,1800]]},
            {tool:'erase',color:0,paths:[[2000,1800]]}]});
          const sample=vessel();
          scene.add(blank,fired,erased,sample,wheel.pot);
          wheel.form(data.shape==='round'?0:1,1);
          const ink=paint.toDataURL();
          for(const pot of [wheel.pot,fired]){
            if(pot.material[0].map.image.toDataURL()!==ink || pot.material[1].map)
              throw Error('Sai lớp mực ở bàn xoay hoặc lò');
          }
          function photo(pot,angle=0){
            for(const obj of scene.children) if(obj.isMesh) obj.visible=obj===pot;
            pot.rotation.y=angle;
            renderer.render(scene,camera);
            const pixels=new Uint8Array(320*320*4);
            renderer.readRenderTargetPixels(target,0,0,320,320,pixels);
            return pixels;
          }
          function diff(pot,angle){
            const a=photo(blank,angle), b=photo(pot,angle);
            let count=0;
            for(let i=0;i<a.length;i+=4)
              if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>20) count++;
            return count;
          }
          renderer.setRenderTarget(target);
          try {
            return [diff(fired,0),diff(fired,Math.PI),diff(erased,0),
                    ...(data.shape==='tapered'?[diff(sample,0),diff(sample,Math.PI)]:[])];
          } finally {
            renderer.setRenderTarget(null);
            target.dispose();
            release(scene);
          }
        }""", state)
        assert result[0]>1000 and result[1:3]==[0,0], (shape,result)
        if shape=='tapered':
            assert result[3]>1000 and result[4]==0, result
        assert draft(p)['actions']==actions
        print(shape, '· số điểm khác chậu trơn ở mặt trước, sau, tẩy hết và mẫu', result)


def section(p, flat=False):
    # Nhát tẩy cắt đôi nét san hô ngay giữa thân. Tự soi phải bỏ qua khe này.
    line = dict(tool='broad',color=2,paths=[[1300,1830,2700,1830]])
    erase = dict(tool='erase',color=0,paths=[[2000,1830]])
    saved = load(p,'fired',actions=[line,erase])
    check = (lambda p:p.wait_for_selector('#paintMode')) if flat else ready
    check(p)
    assert p.is_hidden('#section')
    p.press('#next','Enter')
    step(p,'inspect')
    assert p.inner_text('#section figcaption')=='Hình phóng đại, không theo tỉ lệ.'
    assert p.inner_text('.pigment')=='Hình vẽ dưới men' and p.is_hidden('#example')
    assert draft(p)['product']==saved['product']
    assert p.is_visible('#turnSlice')!=flat
    layout(p,check)
    check(p)
    if not flat:
        p.evaluate("""async()=>{
          const r=(await import('./scene.js')).getRenderer('paintCanvas'), gl=r.getContext();
          window.restored=()=>r.getRenderTarget()===null &&
            String(gl.getParameter(gl.VIEWPORT))===String([0,0,paintCanvas.width,paintCanvas.height]) &&
            !gl.isEnabled(gl.SCISSOR_TEST);
          window.sectionPixels=()=>slice.querySelector('canvas').toDataURL();
          window.coral=()=>{
            const bytes=slice.querySelector('canvas').getContext('2d').getImageData(0,0,360,216).data;
            let count=0;
            for(let i=0;i<bytes.length;i+=4)
              if(Math.abs(bytes[i]-239)<4 && Math.abs(bytes[i+1]-80)<4 && Math.abs(bytes[i+2]-57)<4) count++;
            return count;
          };
        }""")
        p.wait_for_function('()=>paintCanvas.width===stage.clientWidth && restored()')
        assert p.evaluate('coral()')>2000
        first = p.evaluate('sectionPixels()')
        pot = p.evaluate('paintCanvas.toDataURL()')
        p.press('#turnSlice','Enter')
        assert p.evaluate('sectionPixels()')!=first and p.evaluate('restored()')
        assert p.evaluate('paintCanvas.toDataURL()')==pot
    p.press('#paint','Space')
    assert draft(p)['spot']==[2000,1830]
    assert p.inner_text('.pigment')=='Không có nét'
    if not flat:
        assert p.evaluate('coral()===0 && restored()')
    p.reload()
    check(p)
    assert p.inner_text('.pigment')=='Không có nét'
    # Đang soi thử mà nhả ngoài, mất focus hay mở sổ thì trở lại chỗ tẩy.
    for cancel in ('outside','blur','book'):
        p.mouse.move(*point(p,150,183))
        p.mouse.down()
        assert p.inner_text('.pigment')=='Hình vẽ dưới men'
        if cancel=='outside':
            p.mouse.move(1,1)
        if cancel=='blur':
            p.evaluate("window.dispatchEvent(new Event('blur'))")
        if cancel=='book':
            p.evaluate("pottery.querySelector('.book').click()")
            p.wait_for_selector('#handbook[open]')
            p.keyboard.press('Escape')
        p.mouse.up()
        assert draft(p)['spot']==[2000,1830] and p.inner_text('.pigment')=='Không có nét'
    p.mouse.click(*point(p,150,183))
    assert p.inner_text('.pigment')=='Hình vẽ dưới men'
    if not flat:
        p.evaluate("""async()=>{
          const r=(await import('./scene.js')).getRenderer('paintCanvas');
          const render=r.render;
          r.render=function(...args){
            if(this.getRenderTarget()) throw Error('Lỗi vẽ lát cắt');
            return render.apply(this,args);
          };
        }""")
        # Lỗi ở lần xem thử khi vừa nhấn. Đổi phép chiếu phải hủy cử chỉ dở.
        before = draft(p)
        p.mouse.click(*point(p,200,245))
        p.wait_for_selector('#paintMode')
        assert draft(p)==before and p.inner_text('.pigment')=='Hình vẽ dưới men'
    p.mouse.click(*point(p,200,245))
    assert p.inner_text('.pigment')=='Không có nét' and p.is_hidden('#turnSlice')
    assert draft(p)['product']==saved['product'] and draft(p)['step']=='inspect'
    p.mouse.click(*point(p,150,183))
    assert p.inner_text('.pigment')=='Hình vẽ dưới men'
    p.press('#next','Enter')
    step(p,'done')
    assert draft(p)['product']['actions']==[line,erase] and p.is_hidden('#section')

    # Tẩy hết cũng là chậu trơn. Mẫu tự động không lọt vào bài làm.
    dot = dict(tool='fine',color=1,paths=[[2000,1830]])
    load(p,'fired',actions=[dot,erase])
    check(p)
    p.click('#next')
    assert p.inner_text('#example')=='Mẫu' and p.is_visible('#example')
    p.press('#paint','Enter')
    assert p.is_hidden('#example') and p.inner_text('.pigment')=='Không có nét'
    p.click('#next')
    assert draft(p)['product']['actions']==[dot,erase]
    print('Lát cắt, phím, ngắt kéo, khe tẩy và mẫu riêng đạt', '2D' if flat else '3D → 2D')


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
    for mode in ['section','glaze','pen','draw','inspect','no-gl','no-module']:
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
        if mode=='section':
            section(p)
        elif mode=='glaze':
            glaze(p,'round')
            glaze(p,'tapered')
            glaze_failure(p,True)
            glaze_failure(p,False)
        elif mode=='pen':
            pen(p)
            failure(p,True)
            failure(p,False)
        elif mode=='draw':
            draw(p)
            layers(p)
        elif mode=='inspect':
            inspect(p)
        else:
            glaze(p,'tapered',True)
            flat(p)
            section(p,True)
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
