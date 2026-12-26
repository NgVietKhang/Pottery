"""Bàn trộn từ nháp v1, vật liệu, ngắt cử chỉ và vân bệ sau khi lưu."""
import argparse
import json
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread

from playwright.sync_api import sync_playwright

from cement import KEY, OLD, check_old, draft, ingredients, step
from cement3d import click
from lesson import book, close, layout, stored
from play import BUILD, Handler

PRODUCT = dict(cast=True,pattern=1)


def canvas(p):
    p.wait_for_selector('#castingCanvas')
    # Canvas dùng lại có thể còn giữ khung của nhà máy đến lượt vẽ kế tiếp.
    p.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>r()))')
    assert p.evaluate('castingCanvas.width>1 && castingCanvas.height>1')
    assert p.is_hidden('#plant > svg') and not p.locator('#factoryCanvas').count()


def snapshot(p):
    return p.evaluate('castingCanvas.toDataURL()')


def reload(p,name):
    p.reload()
    step(p,name)
    canvas(p)
    check_old(p)


def sizes(p):
    for w,h in [(320,568),(360,800),(390,844),(430,932),(568,320),(844,390),(1366,768),(1920,1080)]:
        p.set_viewport_size(dict(width=w,height=h))
        error = p.evaluate("""()=>{
          for (const size of [100,125,150,200]) {
            document.documentElement.style.fontSize=size+'%';
            for(const name of ['use','mortar','retry','concrete','poured','curing','hard','base','saved']){
              if (cement.dataset.step!==(name==='retry'?'mortar':name)) return [name,cement.dataset.step];
              if(document.documentElement.scrollWidth>innerWidth) return [name,size,'tràn trang'];
              for(const b of cement.querySelectorAll('button,h1,.tray,canvas')){
                const r=b.getBoundingClientRect();
                if(!r.width) continue;
                if(r.left<-.1 || r.right>innerWidth+.1 || b.scrollWidth>b.clientWidth+1 ||
                   (b.matches('button') && (r.width<48 || r.height<48)) ||
                   (size===100 && (r.top<-.1 || r.bottom>innerHeight+.1)))
                  return [name,size,b.id,r.toJSON(),b.scrollWidth];
              }
              if(name==='use') for(const b of ingredients.children) b.click();
              if(name==='mortar') moreWater.click();
              else if(name==='retry') gravel.click();
              else if(name!=='saved') process.click();
            }
            for(let i=0;i<7;i++) cementBack.click();
            process.click();
          }
          document.documentElement.style.fontSize='';
        }""")
        assert not error,(w,h,error)
        canvas(p)
    print('8 kích thước, chữ 100–200%, vùng chạm và tràn ngang ở từng bước đạt')


def orders(p):
    result = p.evaluate("""()=>{
      const buttons = [...ingredients.children];
      let tested = 0;
      for (const a of buttons) for (const b of buttons) {
        if (a===b) continue;
        const c = buttons.find(item=>item!==a && item!==b);
        a.click(); b.click();
        if (!process.disabled) return 'Trộn khi thiếu '+c.textContent;
        c.click();
        if (process.disabled) return 'Đủ vật liệu nhưng chưa trộn được';
        process.click();
        if (cement.dataset.step!=='mortar' || !explanation.textContent.includes('nước và cát'))
          return 'Thiếu vữa';
        moreWater.click();
        if (cement.dataset.step!=='mortar' || gravel.hidden || !process.hidden) return 'Mất đường sửa';
        gravel.click();
        if (cement.dataset.step!=='concrete' || process.hidden) return 'Chưa có bê tông';
        cementBack.click(); cementBack.click();
        for (const button of buttons) button.click();
        tested++;
      }
      return tested;
    }""")
    assert result==6,result
    assert draft(p)['mix']==[]
    print('Cả sáu thứ tự phối liệu, khóa trộn, thử nước rồi thêm sỏi và quay lại đạt')


def mixture(p):
    # Lấy mẫu lưới thật theo giờ mô phỏng, không phụ thuộc số khung GPU dựng kịp.
    p.emulate_media(reduced_motion='no-preference')
    result = p.evaluate("""async ()=>{
      const {getRenderer}=await import('./scene.js');
      const {Matrix4,Vector3,Raycaster}=await import('./vendor/three/three.module.min.js');
      const r=getRenderer('castingCanvas'), render=r.render, raf=requestAnimationFrame;
      let now=0, frame, scene;
      const advance=ms=>{now+=ms; frame()};
      try {
        performance.now=()=>now;
        window.requestAnimationFrame=fn=>{frame=fn; return 1};
        r.render=s=>{scene=s; s.updateMatrixWorld()};
        const [cementButton,water,sand]=ingredients.children;
        water.click();
        advance(420);
        const jet=scene.getObjectByName('waterJet'), level=scene.getObjectByName('waterInTray');
        const surface=scene.getObjectByName('mortarSurface'), chips=scene.getObjectByName('embeddedGravel');
        const tool=scene.getObjectByName('trowel');
        const height=()=>level.localToWorld(new Vector3(0,.5,0)).y;
        const hits=()=>jet.visible && Math.abs(jet.localToWorld(new Vector3(0,-1,1.06)).y-height())<.001;
        const start=height();
        if (!hits()) return 'Tia nước không tới khay';
        advance(430);
        if (!hits() || height()<=start) return 'Nước không dâng';
        advance(500);
        if (jet.visible) return 'Nước chưa ngừng';
        sand.click(); cementButton.click(); process.click();
        advance(850);
        const p=surface.geometry.attributes.position;
        const before=p.array.slice();
        const tip=surface.worldToLocal(tool.localToWorld(new Vector3(-.75,0,0)));
        let closest=Infinity, index;
        for(let i=0;i<p.count;i++){
          const d=Math.hypot(p.getX(i)-tip.x,p.getZ(i)-tip.z);
          if (d<closest) {closest=d; index=i}
        }
        advance(800);
        if (chips.visible || !tool.visible || p.getY(index)>-.045) return 'Mũi bay chưa để lại rãnh';
        let changed=0;
        for(let i=0;i<p.count;i++) if (p.getY(i)<before[i*3+1]-.06) changed++;
        if(changed<50) return 'Rãnh chưa dài thêm';
        moreWater.click(); advance(620);
        if(!jet.visible || chips.visible) return 'Sai vật liệu khi thử lại';
        gravel.click(); advance(1200);
        if(jet.visible || !chips.visible) return 'Thiếu sỏi';
        const ray=new Raycaster(), matrix=new Matrix4(), v=new Vector3();
        let embedded=0;
        for(const batch of chips.children) for(let i=0;i<batch.count;i++){
          batch.getMatrixAt(i,matrix);
          matrix.premultiply(batch.matrixWorld);
          ray.ray.origin.setFromMatrixPosition(matrix).y+=1;
          ray.ray.direction.set(0,-1,0);
          const h=ray.intersectObject(surface)[0]?.point.y;
          const vertices=batch.geometry.attributes.position;
          let above=false,below=false;
          for(let k=0;k<vertices.count;k++){
            const y=v.fromBufferAttribute(vertices,k).applyMatrix4(matrix).y;
            above ||= y>h; below ||= y<h;
          }
          if (above && below) embedded++;
        }
        return {changed,embedded};
      } finally {
        delete performance.now;
        window.requestAnimationFrame=raf;
        r.render=render;
      }
    }""")
    assert isinstance(result,dict) and result['embedded']==39,result
    print('Tia nước, rãnh theo bay và sỏi chìm một phần đạt',result)


def casting_sequence(p):
    # Lấy mẫu cùng nhịp trên máy nhanh và chậm. Sau khi trả đồng hồ thật,
    # theo dõi chính lưới được vẽ ra bậu và render target của PNG.
    p.emulate_media(reduced_motion='no-preference')
    result = p.evaluate("""async ()=>{
      const {getRenderer}=await import('./scene.js');
      const {Vector3}=await import('./vendor/three/three.module.min.js');
      const r=getRenderer('castingCanvas'), render=r.render, raf=requestAnimationFrame;
      let now=0, frame, scene, camera;
      const advance=ms=>{now+=ms; frame()};
      const eye=()=>-camera.getWorldDirection(new Vector3()).y;
      const world=o=>o.getWorldPosition(new Vector3());
      const find=name=>scene.getObjectByName(name);
      try {
        performance.now=()=>now;
        window.requestAnimationFrame=fn=>{frame=fn; return 1};
        r.render=(s,c)=>{scene=s; camera=c; s.updateMatrixWorld()};
        process.click();
        advance(570);
        const lip=find('trayLip'), stream=find('concreteStream'), surface=find('concreteSurface');
        const slab=find('castSlab'), panels=find('moldPanels');
        const high=eye(), levels=[];
        for(const ms of [0,350,340]){
          advance(ms);
          if(!stream.visible || world(lip).distanceTo(world(stream))>.001) return 'Dòng rời vành';
          const bottom=stream.localToWorld(new Vector3(0,-1,.68));
          const y=world(surface).y;
          if(Math.abs(bottom.y-y)>.001 || y<=(levels.at(-1)??0)) return 'Dòng không tới mặt dâng';
          if(high<.5 || eye()!==high) return 'Góc máy thay đổi khi rót';
          levels.push(y);
          turnFactory.click();
          if(turnFactory.getAttribute('aria-pressed')!=='false') return 'Chưa khóa đổi góc';
        }
        advance(500);
        if(stream.visible || !surface.visible || slab.scale.y!==1) return 'Chưa đầy khuôn';
        process.click(); advance(300);
        const shine=surface.material.shininess;
        advance(1050);
        if(!surface.visible || surface.material.shininess>=shine || surface.material.opacity>=1)
          return 'Mặt không nhám dần';
        process.click(); advance(0);
        if(surface.visible || !panels.visible || !slab.visible) return 'Sai mặt khi đã cứng';
        const signature=o=>[...['position','normal','uv','color'].map(k=>o.geometry.attributes[k].array.join()),
          o.geometry.index.array.join(),o.material.map.image.toDataURL()].join('|');
        const pattern=signature(slab);
        process.click(); advance(220);
        if(!panels.visible || panels.children.some(o=>Math.max(Math.abs(o.position.x),
            Math.abs(o.position.z))<.135)) return 'Chưa rút nẹp';
        advance(300);
        if(!panels.children.some(o=>Math.abs(o.rotation.x)>.5)) return 'Thành chưa mở';
        advance(500);
        if(panels.visible || eye()>=.3 || !slab.visible || signature(slab)!==pattern)
          return 'Sai góc hoặc vân khi tháo';
        window.matchesSlab=o=>o.geometry?.attributes.position.count===slab.geometry.attributes.position.count
          && o.geometry.attributes.color && o.material.map && signature(o)===pattern;
        return {levels,high,low:eye()};
      } finally {
        delete performance.now;
        window.requestAnimationFrame=raf;
        r.render=render;
      }
    }""")
    assert isinstance(result,dict),result
    assert draft(p)['step']=='base' and draft(p)['product'] is None
    p.evaluate("""async ()=>{
      const {getRenderer}=await import('./scene.js');
      const r=getRenderer('castingCanvas'), render=r.render;
      window.seen={};
      r.render=function(s,c){
        const target=r.getRenderTarget()?'png':this.domElement.id;
        seen[target]=s.children.some(o=>o.isMesh && matchesSlab(o));
        return render.call(this,s,c);
      };
    }""")
    click(p,'saved')
    assert draft(p)['product']==PRODUCT
    p.click('#toGarden')
    p.wait_for_selector('#sillCanvas')
    p.click('#postcard')
    p.wait_for_selector('#download[href]')
    assert p.evaluate('async()=>{await picture.decode();return [picture.naturalWidth,picture.naturalHeight]}')==[1080,1350]
    assert p.evaluate('seen.sillCanvas && seen.png')
    check_old(p)
    print('Dòng chạm mặt dâng, đóng rắn, mở thành, góc máy và cùng lưới, vân bệ trên bậu và PNG đạt',result)


def flat_pour(p):
    box = p.locator('.pourTray').bounding_box()
    x,y = box['x']+box['width']/2,box['y']+box['height']/2
    for cancel in ('blur','outside','drop'):
        p.mouse.move(x,y)
        p.mouse.down()
        p.mouse.move(x,y+65)
        assert p.locator('.pourTray').evaluate('el=>!!el.style.translate')
        if cancel=='blur':
            p.evaluate("dispatchEvent(new Event('blur'))")
        if cancel=='outside':
            p.mouse.move(x,18)
        p.mouse.up()
        step(p,'poured' if cancel=='drop' else 'concrete')
        assert draft(p)['product'] is None
    p.reload()
    step(p,'poured')
    p.wait_for_selector('#factoryMode')
    assert not p.locator('.concreteJet').count()
    p.click('#cementBack')
    step(p,'concrete')
    print('Kéo khay SVG, mất focus, thả ngoài và tải lại đạt')


def touch(p):
    # Chạm vật thể trên cảnh chính diện ở 390 × 844, DPR 3.
    for x,y,kind in [(93,260,'cement'),(326,288,'sand'),(206,263,'water')]:
        before = snapshot(p)
        p.touchscreen.tap(x,y)
        assert kind in draft(p)['mix'],(kind,draft(p))
        p.wait_for_function('s=>castingCanvas.toDataURL()!==s',arg=before)
    assert p.is_enabled('#process')
    cdp = p.context.new_cdp_session(p)
    def send(kind,*points):
        cdp.send('Input.dispatchTouchEvent',dict(type='touch'+kind,
                 touchPoints=[dict(x=x,y=y,id=i+1) for i,(x,y) in enumerate(points)]))
    send('Start',(160,380))
    send('Start',(160,380),(96,263))
    send('Move',(237,391),(112,275))
    send('Cancel')
    step(p,'use')
    assert len(draft(p)['mix'])==3
    for cancel in ['dispatchEvent(new Event("blur"))','plant.releasePointerCapture(window.pointer)']:
        p.mouse.move(168,385)
        p.mouse.down()
        p.mouse.move(240,384,steps=2)
        p.evaluate(cancel)
        p.mouse.move(25,30)
        p.mouse.up()
        step(p,'use')
    send('Start',(150,370))
    for point in [(195,353),(248,381),(177,406)]:
        send('Move',point)
    send('End')
    step(p,'mortar')
    p.touchscreen.tap(105,302)
    assert draft(p)['retry']
    p.touchscreen.tap(303,303)
    step(p,'concrete')
    send('Start',(201,300))
    send('Move',(201,375))
    send('Cancel')
    step(p,'concrete')
    p.set_viewport_size(dict(width=844,height=390))
    reload(p,'concrete')
    p.set_viewport_size(dict(width=390,height=844))
    canvas(p)
    p.mouse.move(201,300)
    p.mouse.down()
    p.mouse.move(201,809)
    p.mouse.up()
    step(p,'concrete')
    p.mouse.move(201,300)
    p.mouse.down()
    p.mouse.move(204,427,steps=3)
    p.mouse.up()
    step(p,'poured')
    reload(p,'poured')
    p.tap('#cementBack')
    step(p,'concrete')
    assert draft(p)['product'] is None
    print('Chạm bao, cát, nước, hai xô, hai ngón, hủy, mất focus, khuấy, xoay và kéo đổ đạt')


def student(p):
    # Chưa có mix trong nháp v1 cũ.
    assert p.is_disabled('#process')
    p.dblclick('[data-mix=water]')
    assert draft(p)['mix']==['water']
    p.press('[data-mix=water]','Space')
    assert draft(p)['mix']==[]
    p.press('[data-mix=sand]','Enter')
    p.press('[data-mix=cement]','Space')
    reload(p,'use')
    assert p.is_disabled('#process') and 'nước' in p.inner_text('#explanation')
    p.evaluate('process.click(); gravel.click()')
    step(p,'use')
    p.press('[data-mix=water]','Enter')
    click(p,'mortar')
    assert p.evaluate("""()=>['backgroundColor','color','borderColor'].every(
        key=>getComputedStyle(moreWater)[key]===getComputedStyle(gravel)[key])""")
    p.click('#cementBack')
    step(p,'use')
    assert p.is_enabled('#process')
    click(p,'mortar')
    p.click('#moreWater')
    reload(p,'mortar')
    assert 'thiếu cốt liệu thô' in p.inner_text('#explanation')
    p.click('#gravel')
    step(p,'concrete')
    p.emulate_media(reduced_motion='no-preference')
    p.evaluate('process.click()')
    step(p,'poured')
    before = snapshot(p)
    p.wait_for_function('s=>castingCanvas.toDataURL()!==s',arg=before)
    p.evaluate("document.querySelector('#cement .route').click()")
    p.wait_for_selector('#routes[open]')
    still = snapshot(p)
    p.wait_for_timeout(400)
    assert snapshot(p)==still
    p.keyboard.press('Escape')
    reload(p,'poured')
    assert 'Tua nhanh quá trình đông kết và cứng dần' in p.inner_text('#explanation')
    p.evaluate("process.click();document.querySelector('#cement .book').click()")
    p.wait_for_selector('#handbook[open]')
    assert p.input_value('#pageList')=='mortar'
    p.wait_for_timeout(2300)
    step(p,'curing')
    assert draft(p)['step']=='curing'
    reload(p,'curing')
    step(p,'hard')
    p.emulate_media(reduced_motion='reduce')
    click(p,'base')
    assert draft(p)['product'] is None
    p.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>r()))')
    before = snapshot(p)
    p.press('#turnFactory','Enter')
    p.wait_for_function('s=>castingCanvas.toDataURL()!==s',arg=before)
    p.click('#turnFactory')
    click(p,'saved')
    p.wait_for_function('s=>castingCanvas.toDataURL()===s',arg=before)
    reload(p,'saved')
    assert draft(p)['product']==PRODUCT and snapshot(p)==before
    click(p,'ratio')
    assert draft(p)['product']==PRODUCT
    print('Nháp v1, phím, trả nguyên liệu, thử nước, sổ, tải lại lúc đúc, góc nhìn và vân bệ đạt')


def recover(p):
    broken = dict(version=1,step='use',mix=['sand','sand',False,'water','gravel'],
                  limestone=80,retry=False,sound=False,product=PRODUCT)
    p.evaluate('([k,v])=>localStorage.setItem(k,JSON.stringify(v))',[KEY,broken])
    reload(p,'use')
    assert p.is_disabled('#process')
    assert p.locator('[data-mix][aria-pressed=true]').all_text_contents()==['Nước','Cát']
    p.click('[data-mix=cement]')
    assert draft(p)['product']==PRODUCT
    original = stored(p)
    p.evaluate("""()=>{Storage.prototype.setItem=function(){throw new DOMException('full','QuotaExceededError')}}""")
    click(p,'mortar')
    p.click('#gravel')
    for name in ('poured','hard','base','saved'):
        click(p,name)
    assert 'tab' in p.inner_text('#explanation') and stored(p)==original
    print('Nháp lỗi từng phần, làm lại và hết dung lượng đạt')


def present(p):
    original = stored(p)
    for width,height,minutes in [(1920,1080,6),(1366,768,3)]:
        p.set_viewport_size(dict(width=width,height=height))
        p.click('#cement .route')
        p.click('#presentHere')
        if minutes==6:
            p.select_option('#jump','powder')
            for name in ('silo','bag','use'):
                click(p,name)
            canvas(p)
            layout(p)
            ingredients(p)
            click(p,'mortar')
        else:
            p.click('[data-minutes="3"]')
            p.select_option('#jump','mortar')
            assert p.inner_text('#windowTime')=='1:45–2:20'
        canvas(p)
        layout(p)
        p.click('#moreWater')
        layout(p)
        p.click('#gravel')
        step(p,'concrete')
        p.emulate_media(reduced_motion='no-preference')
        p.evaluate('process.click(); pauseShow.click()')
        p.wait_for_selector('#cement[inert][data-step=poured]')
        still = snapshot(p)
        book(p,'#showTop .book','mortar')
        close(p,'#showTop .book')
        assert snapshot(p)==still
        p.click('#pauseShow')
        p.wait_for_function('s=>castingCanvas.toDataURL()!==s',arg=still)
        p.evaluate("""()=>{process.click();
          Object.defineProperty(document,'hidden',{configurable:true,value:true});
          document.dispatchEvent(new Event('visibilitychange'));
        }""")
        p.wait_for_timeout(2350)
        step(p,'curing')
        p.evaluate("delete document.hidden; document.dispatchEvent(new Event('visibilitychange'))")
        step(p,'hard')
        p.select_option('#jump','mortar')
        step(p,'mortar')
        assert 'thiếu cốt liệu' not in p.inner_text('#explanation')
        p.click('#exitShow')
        step(p,'saved')
        assert original==stored(p)
        p.emulate_media(reduced_motion='reduce')
    print('Bài mẫu 3/6 phút, dừng đổ, sổ, ẩn tab khi đóng rắn, nhảy mốc và giữ dữ liệu đạt')


def fail_cast(p,mode):
    canvas(p)
    p.emulate_media(reduced_motion='no-preference')
    p.click('#process')
    step(p,'poured')
    if mode=='cast-loss':
        p.wait_for_timeout(600)
        p.evaluate("castingCanvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()")
        p.wait_for_selector('#factoryMode')
        step(p,'poured')
        p.click('#process')
        step(p,'curing')
        p.click('#process')
        step(p,'hard')
        p.click('#process')
    else:
        p.evaluate("""async()=>{
          const {getRenderer}=await import('./scene.js');
          const r=getRenderer('castingCanvas'), render=r.render;
          process.click(); process.click(); process.click();
          r.render=function(){
            r.render=render;
            throw Error('Thử lỗi khi mở khuôn');
          };
        }""")
    p.wait_for_selector('#factoryMode')
    step(p,'base')
    assert draft(p)['product'] is None
    assert p.is_visible('#plant > svg')
    click(p,'saved')
    assert draft(p)['product']==PRODUCT
    check_old(p)
    print(mode,'· phục hồi tại bàn đúc, chỉ lưu sau xác nhận đạt')


def fallback(p,mode):
    if mode=='frame':
        canvas(p)
        p.click('[data-mix=water]')
        p.evaluate("""async()=>{
          const {getRenderer} = await import('./scene.js');
          const renderer = getRenderer('castingCanvas'), render = renderer.render;
          renderer.render = function() {
            renderer.render = render;
            throw new Error('Thử lỗi khi vẽ bàn đúc');
          };
          turnFactory.click();
        }""")
    if mode=='loss':
        canvas(p)
        p.click('[data-mix=water]')
        p.evaluate("castingCanvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()")
    p.wait_for_selector('#factoryMode')
    assert p.is_hidden('#turnFactory') and p.is_visible('#plant > svg')
    assert not p.locator('#castingCanvas').count()
    if mode in ('loss','frame'):
        assert p.get_attribute('[data-mix=water]','aria-pressed')=='true'
        p.click('[data-mix=water]')
    orders(p)
    ingredients(p)
    click(p,'mortar')
    p.click('#moreWater')
    assert draft(p)['retry']
    p.click('#gravel')
    if mode=='no-gl':
        flat_pour(p)
    for name in ('poured','hard','base','saved'):
        click(p,name)
        assert draft(p)['product']==(PRODUCT if name=='saved' else None)
    check_old(p)
    print(mode,'· dự phòng giữ lựa chọn và lưu bệ đạt')


def run(browser,url):
    for mode in ('cast','mix','touch','3d','sizes','loss','frame','no-module','no-gl',
                 'cast-loss','cast-frame'):
        mobile = mode=='touch'
        p = browser.new_page(viewport=dict(width=390,height=844),reduced_motion='reduce',
                             device_scale_factor=3 if mobile else 1,has_touch=mobile,is_mobile=mobile)
        p.set_default_timeout(15000)
        errors = []
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.on('response',lambda r: errors.append(r.url) if r.status>=400 else None)
        local = (url, 'blob:'+url.removesuffix('Pottery/'))
        p.on('request',lambda r: errors.append(r.url) if not r.url.startswith(local) else None)
        p.add_init_script("addEventListener('pointerdown',e=>window.pointer=e.pointerId)")
        if mode=='no-gl':
            p.add_init_script("""const get=HTMLCanvasElement.prototype.getContext;
              HTMLCanvasElement.prototype.getContext=function(name,...args){
                return name==='webgl2' ? null : get.call(this,name,...args);
              }""")
        if mode=='no-module':
            p.route('**/casting-scene.js',lambda route:route.abort())
        # Gieo nháp v1 một lần trước khi trang đọc dữ liệu. Tải lại phải dùng nháp vừa ghi.
        initial = dict(version=1,step='use',sound=False,limestone=80,retry=False,product=None)
        if mode.startswith('cast'):
            initial['step']='concrete'
        seed = json.dumps({**OLD,KEY:json.dumps(initial)})
        p.add_init_script(f"if (!localStorage.length) Object.assign(localStorage,{seed})")
        p.goto(url+'#xi-mang')
        step(p,initial['step'])
        if mode=='cast':
            canvas(p)
            casting_sequence(p)
        elif mode.startswith('cast-'):
            fail_cast(p,mode)
        elif mode=='mix':
            canvas(p)
            orders(p)
            canvas(p)
            mixture(p)
            check_old(p)
        elif mode=='3d':
            canvas(p)
            student(p)
            recover(p)
            present(p)
        elif mobile:
            canvas(p)
            touch(p)
        elif mode=='sizes':
            canvas(p)
            sizes(p)
        else:
            fallback(p,mode)
        assert not errors,errors
        p.close()


if __name__=='__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--chromium')
    opts = parser.parse_args()
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=BUILD)) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=opts.chromium)
            run(browser,f'http://127.0.0.1:{server.server_port}/Pottery/')
            browser.close()
        server.shutdown()
