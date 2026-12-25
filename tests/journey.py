"""Chạy trọn hành trình, kiểm tra ảnh tải xuống và nhảy giữa các xưởng."""
import base64
import struct

import cement
import glass


def stored(p, key):
    return p.evaluate("key=>JSON.parse(localStorage.getItem('silicate.'+key))", key)


def jump(p, path):
    p.locator('.route:visible').click()
    p.click(f'#routes [data-route="{path}"]')


def ready(p):
    p.wait_for_selector('#postcard:enabled:visible')


def layouts(p):
    for w, h in [(320,568), (360,800), (430,932), (568,320), (844,390),
                 (1366,768), (1920,1080), (390,844)]:
        p.set_viewport_size(dict(width=w, height=h))
        p.evaluate('document.fonts.ready')
        issue = p.evaluate("""() => {
          for (const b of document.querySelectorAll('#garden :is(button, h1, p, canvas)')) {
            const r = b.getBoundingClientRect();
            if (r.width && ((b.matches('button') && (r.width<48 || r.height<48)) ||
                r.left<-.1 || r.right>innerWidth+.1 || r.top<0 || r.bottom>innerHeight ||
                b.scrollWidth>b.clientWidth+1)) return [b.outerHTML,r.toJSON()];
          }
          const root = document.documentElement;
          if (root.scrollWidth>innerWidth || root.scrollHeight>innerHeight)
            return [root.scrollWidth,root.scrollHeight];
          return null;
        }""")
        assert not issue, (w,h,issue)


def draw(p, redo=False):
    p.wait_for_selector('#pottery[data-step=water]')
    for _ in range(8):
        p.click('#next')
    p.click('[data-shape=round]' if redo else '[data-shape=tapered]')
    p.click('#next')
    p.wait_for_selector('#pottery[data-step=draw]')
    p.wait_for_selector('#paintCanvas, #paintMode:visible')
    box = p.locator('#paint').bounding_box()
    def point(x,y):
        return box['x']+box['width']*x/400, box['y']+box['height']*y/400
    def tool(name):
        p.click('#more')
        p.click(f'[data-tool={name}]')
    tool('broad')
    p.click('[aria-label="Ngọc"]' if redo else '[aria-label="San hô"]')
    p.mouse.move(*point(48,254))
    p.mouse.down()
    for x,y in [(120,255),(165,276),(210,251),(245,271),(306,247)]:
        p.mouse.move(*point(x,y), steps=6)
    p.mouse.up()
    tool('erase')
    p.mouse.click(*point(165,276))
    tool('leaf' if redo else 'lotus')
    p.click('[aria-label="Lam"]')
    p.mouse.click(*point(200,162))
    tool('wave')
    p.mouse.click(*point(196,72))


def pottery_button(p, label):
    return p.locator('#pottery').get_by_role('button', name=label, exact=True)


def operate(p, method='click', wait=True):
    p.wait_for_selector('#pottery[data-step=firing]')
    for label in ['Thêm củi', 'Tăng gió', 'Giữ nhiệt']:
        button = pottery_button(p, label)
        if label == 'Giữ nhiệt':
            p.wait_for_selector('#kilnControls[data-heat=ready]')
        if method == 'press':
            button.press('Enter')
        elif method == 'tap':
            button.tap()
        else:
            button.click()
    if wait:
        p.wait_for_selector('#pottery[data-step=fired]')


def fire(p):
    for label in ['Tráng men','Phủ tự động','Nung chậu']:
        pottery_button(p, label).click()
    operate(p)
    pottery_button(p, 'Soi tự động').click()
    pottery_button(p, 'Lưu cho góc xanh').click()
    p.wait_for_selector('#pottery[data-step=done]')


def png(p, name):
    p.fill('#signature',name)
    p.wait_for_selector('#download[href]')
    assert p.input_value('#signature') == name[:40]
    assert p.locator('#picture').evaluate('async i=>{await i.decode(); return i.naturalWidth}') == 1080
    with p.expect_download() as download:
        p.click('#download')
    data = download.value.path().read_bytes()
    assert data[:8] == b'\x89PNG\r\n\x1a\n' and struct.unpack('>II', data[16:24]) == (1080,1350)
    if p.is_visible('#sillCanvas'):
        # Kiểm tra màu thân lọ, nền sứ và chân bệ trên tệp giải mã, độc lập DPR.
        assert p.evaluate("""async src=>{
          const img=new Image();
          img.src='data:image/png;base64,'+src;
          await img.decode();
          const c=document.createElement('canvas');
          c.width=540; c.height=675;
          const ctx=c.getContext('2d');
          ctx.drawImage(img,0,0,540,675);
          // Dấu sen, sóng và nét tự do có thể phủ đúng một điểm lấy mẫu.
          function count(x,y,w,h,test){
            const data=ctx.getImageData(x,y,w,h).data;
            let n=0;
            for(let i=0;i<data.length;i+=4) if(test(data[i],data[i+1],data[i+2])) n++;
            return n;
          }
          const glass=count(110,370,100,80,(r,g,b)=>g>r+15 && b>r+15);
          const clay=count(315,350,95,110,(r,g,b)=>r>b+15 && r>150);
          const stone=count(85,510,350,25,(r,g,b)=>r>b && r<245 && r-b<100);
          return glass>1800 && clay>3000 && stone>6000;
        }""", base64.b64encode(data).decode())
        return data
    # Giải mã tệp vừa tải, đối chiếu mọi điểm đục của tranh với ảnh tại vị trí ghép.
    diff = p.evaluate("""async src=>{
      const img=new Image();
      img.src='data:image/png;base64,'+src;
      await img.decode();
      const c=document.createElement('canvas');
      c.width=1080; c.height=910;
      const ctx=c.getContext('2d');
      ctx.drawImage(img,0,-240);
      const pixels=ctx.getImageData(0,0,1080,910).data;
      const art=document.querySelector('#art').getContext('2d').getImageData(0,0,1080,910).data;
      let changes=0, count=0;
      for(let i=0;i<art.length;i+=4) if(art[i+3]===255){
        count++;
        if(Math.abs(art[i]-pixels[i])+Math.abs(art[i+1]-pixels[i+1])+Math.abs(art[i+2]-pixels[i+2])>4) changes++;
      }
      return [count,changes];
    }""", base64.b64encode(data).decode())
    assert diff[0] > 300000 and diff[1] == 0, diff
    return data


def mouse(p):
    p.wait_for_selector('#start')
    assert 'Ba món mẫu' in p.inner_text('#progress')
    layouts(p)
    p.click('#start')
    glass.prepare(p)
    p.click('[data-air="22"]')
    p.click('#continue')
    p.click('#continue')
    draw(p)
    strokes = stored(p,'pottery')['actions']
    assert [a['tool'] for a in strokes] == ['broad','erase','lotus','wave']
    jump(p,'')
    p.reload()
    assert p.inner_text('#start') == 'Chơi tiếp'
    p.click('#start')
    p.wait_for_selector('#pottery[data-step=draw]')
    assert stored(p,'pottery')['actions'] == strokes
    fire(p)
    p.click('#toCement')
    cement.step(p,'ratio')
    p.click('#preset')
    for step in cement.FACTORY + ['concrete','poured','hard','base','saved']:
        if step=='clinker':
            p.click('#kilnUp')
        if step=='mortar':
            cement.ingredients(p)
        p.click('#gravel' if step=='concrete' else '#process')
        cement.step(p,step)
        if step == 'mortar':
            p.click('#cement .route')
            p.keyboard.press('Escape')
            assert not cement.draft(p)['retry']
            cement.step(p,'mortar')
    p.click('#toGarden')
    ready(p)
    layouts(p)
    assert p.inner_text('#review').count('Bạn làm') == 3
    original = stored(p,'pottery')['product']
    others = [stored(p,k) for k in ('glass','cement')]
    before = p.locator('#sillCanvas, #art:visible').screenshot()
    for i, answer in enumerate(['Không','Lớp men','Sỏi hoặc đá nhỏ']):
        p.locator('#review button').nth(i).press('Enter')
        choices = p.locator('#answers button')
        choices.nth(1 if i==1 else 0).click()
        assert 'Thử lại' in p.inner_text('#feedback')
        p.get_by_role('button',name=answer,exact=True).click()
        assert 'Đúng rồi' in p.inner_text('#feedback')
        p.keyboard.press('Escape')
    p.click('#postcard')
    blank = png(p,'')
    name = 'Góc nhỏ <b> & "Nắng" – Nguyễn Thị Ánh Mai lớp 12'
    named = png(p,name)
    assert blank != named and not p.locator('#card b').count()
    p.reload()
    ready(p)
    assert stored(p,'journey')['answers'] == [True]*3
    assert 'đủ 3' in p.inner_text('#progress')
    p.click('#postcard')
    assert p.input_value('#signature') == name[:40]
    p.click('#card form button')
    jump(p,'gom')
    p.click('#next')
    p.click('#newPot [value=reset]')
    draw(p,True)
    jump(p,'goc-xanh')
    ready(p)
    assert p.locator('#sillCanvas, #art:visible').screenshot() == before
    jump(p,'gom')
    assert stored(p,'pottery')['product'] == original
    fire(p)
    jump(p,'goc-xanh')
    ready(p)
    p.reload()
    ready(p)
    assert [stored(p,k) for k in ('glass','cement')] == others
    assert stored(p,'pottery')['product']['shape'] == 'round'
    assert p.locator('#sillCanvas, #art:visible').screenshot() != before
    p.click('#postcard')
    assert png(p,name) != named
    p.keyboard.press('Escape')
    p.click('#home')
    layouts(p)
    p.click('#restart')
    p.keyboard.press('Escape')
    assert stored(p,'pottery')['product']
    p.click('#restart')
    p.click('#confirm [value=reset]')
    glass.step(p,'select')
    assert not any(stored(p,k)['product'] for k in ['glass','pottery','cement'])
    assert not any(stored(p,'journey')['answers']) and not stored(p,'journey')['name']
    print('Hành trình, nháp, ba câu ôn, làm lại chậu, tải PNG và bắt đầu lại đạt')
    p.evaluate("localStorage.setItem('silicate.journey','{')")
    p.evaluate("history.replaceState(null,'',location.pathname)")
    p.reload()
    p.wait_for_selector('#gardenNotice')
    p.add_init_script("""Storage.prototype.setItem=()=>{throw new DOMException('Full','QuotaExceededError')}""")
    p.reload()
    jump(p,'gom')
    draw(p)
    fire(p)
    jump(p,'goc-xanh')
    ready(p)
    assert p.inner_text('#review').count('Mẫu') == 2
    p.click('#postcard')
    png(p,'Hết bộ nhớ')
    assert 'tab' in p.inner_text('#saveHint')
    print('Hành trình lỗi, hết dung lượng, ghép mẫu với chậu trong tab và xuất ảnh đạt')


def turn_sill(p, key):
    # Lấy tọa độ CSS qua camera thật, độc lập với phép dò tia trong sill.js.
    p.evaluate("""async()=>{
      const {getRenderer}=await import('./scene.js');
      const {Vector3}=await import('./vendor/three/three.module.min.js');
      const renderer=getRenderer('sillCanvas'), render=renderer.render;
      window.sillTargets=null;
      renderer.render=function(scene,camera) {
        renderer.render=render;
        render.call(this,scene,camera);
        const box=this.domElement.getBoundingClientRect();
        function project(x,y,z) {
          const v=new Vector3(x,y,z).project(camera);
          return [box.x+(1+v.x)*box.width/2,box.y+(1-v.y)*box.height/2];
        }
        // Chạm vào nửa phiến lá cao nhất, tránh gân có thể trùng đường biên khi nhìn ngang.
        const mid = new Vector3(0,0,0);
        scene.traverse(obj=>{
          const g=obj.geometry;
          if (g?.type!=='PlaneGeometry' || !g.attributes.color) return;
          const positions=g.attributes.position;
          const index=(positions.count-1)/2-Math.round(g.parameters.widthSegments*.2);
          const v=obj.localToWorld(new Vector3().fromBufferAttribute(positions,index));
          if (v.y>mid.y) mid.copy(v);
        });
        if (mid.x<0 || mid.y<4) throw Error('Thiếu lá trên chậu');
        const shelf=scene.getObjectByName('shelf');
        window.sillTargets={
          shelf:shelf.visible ? project(...shelf.localToWorld(new Vector3(-.66,-.08,.48))) : null,
          tools:[project(-3.52,.56,-.14),project(3.46,.74,-.53)],
          bodies:[project(-1.4,1.65,.08),project(1.18,1.65,-.07),project(0,.36,1.47)],
          details:[project(-1.22,4.74,-.04),project(...mid),project(0,.72,.97)]
        };
      };
    }""")
    p.press('#turnSill',key)
    return p.evaluate('sillTargets')


def touch(p):
    p.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('locked')}})")
    p.reload()
    p.tap('#options .route')
    p.tap('[data-route="goc-xanh"]')
    ready(p)
    assert p.inner_text('#review').count('Mẫu') == 3
    if p.is_visible('#sillCanvas'):
        turn_sill(p,'Enter')
        points = turn_sill(p,'Space')['bodies']
    else:
        box = p.locator('#art').bounding_box()
        points = [(box['x']+x*box['width']/1080,box['y']+y*box['width']/1080)
                  for x,y in [(280,493),(721,410),(500,793)]]
    for i,(x,y) in enumerate(points):
        p.touchscreen.tap(x,y)
        p.wait_for_selector(f'#quiz[open] #topic:text("{i+1}/3")', timeout=5000)
        p.tap('#quiz form button')
    p.tap('#postcard')
    p.fill('#signature','Trên điện thoại')
    p.set_viewport_size(dict(width=844,height=390))
    p.wait_for_selector('#picture')
    assert p.locator('#picture').evaluate('async i=>{await i.decode();return i.naturalHeight}') == 1350
    assert 'nhấn giữ' in p.inner_text('#saveHint')
    print('Chạm ba món, xoay máy, khóa lưu trữ và xem PNG để nhấn giữ đạt')
