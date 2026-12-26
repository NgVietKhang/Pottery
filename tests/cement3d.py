"""Dây chuyền từ hai phễu đến lúc bàn trộn nhận bao xi măng."""
import argparse
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread

from playwright.sync_api import sync_playwright

from cement import KEY, OLD, RANGE, check_old, draft, step
from lesson import layout, stored
from play import BUILD, Handler

FINISH = ['cooled','gypsum','powder','silo','bag','use']


def canvas(p):
    p.wait_for_selector('#factoryCanvas')
    p.wait_for_function('()=>factoryCanvas.width>1 && factoryCanvas.height>1')
    assert p.is_hidden('#plant > svg') and p.is_hidden('#factoryMode')


def click(p, name):
    p.click('#process')
    step(p,name)


def reload(p, name):
    p.reload()
    step(p,name)
    canvas(p)
    check_old(p)


def fire(p):
    p.click('#preset')
    for name in ('crushed','mixed','rotary'):
        click(p,name)
    assert p.is_disabled('#process')


def dosing(p,flat=False):
    # Đọc hai lưới hạt đã vẽ, không suy lượng từ nhãn hoặc màu điểm ảnh.
    def watch():
        if flat:
            p.wait_for_selector('#factoryMode')
            return
        canvas(p)
        p.evaluate("""async ()=>{
          const {getRenderer}=await import('./scene.js');
          const renderer=getRenderer('factoryCanvas'), draw=renderer.render;
          renderer.render=function(scene,camera){
            draw.call(this,scene,camera);
            const loads=[];
            scene.traverseVisible(o=>{
              if(o.isInstancedMesh && o.instanceColor && o.parent.position.x)
                loads.push([o.parent.position.x,o.count]);
            });
            window.loads=loads.sort((a,b)=>a[0]-b[0]).map(pair=>pair[1]);
          };
        }""")

    height = p.locator('#plant').bounding_box()['height']

    def check(n):
        assert p.locator('#plant').bounding_box()['height']==height
        assert draft(p)['limestone']==n
        assert p.is_enabled('#process')==(77<=n<=83)
        assert p.locator('#ratio span').all_text_contents()==[f'{n}%',f'{100-n}%']
        assert p.is_hidden('#ingredients') and p.is_hidden('#gravel')
        if flat:
            offsets = p.locator('.pile').evaluate_all('ps=>ps.map(o=>o.transform.baseVal[0].matrix.f)')
            assert len(offsets)==2
            for y,share in zip(offsets,[n,100-n]):
                assert abs(y-138*(1-(share/100)**.5))<.01
        else:
            p.wait_for_function('n=>window.loads?.length===2 && loads[0]===n && loads[1]===100-n',arg=n)

    def point(right):
        rect = p.locator('#plant > svg' if flat else '#factoryCanvas').bounding_box()
        return (round(rect['x']+rect['width']*(.71 if right else .29)),
                round(rect['y']+rect['height']*(.68 if flat else .33)))

    watch()
    for i,n in enumerate([76,77,80,83,84]):
        right = i%2
        p.press(RANGE,'End' if right else 'Home')
        check(100 if right else 0)
        x,y = point(right)
        dy = round((100-n if right else n)*p.locator('#plant').bounding_box()['width']/220)
        p.mouse.move(x,y)
        p.mouse.down()
        p.mouse.move(x,y-dy)
        p.mouse.up()
        check(n)
        p.click('#addClay' if right else '#addLime')
        check(n-5 if right else n+5)
        p.mouse.click(*point(not right))
        check(n)
    if not flat:
        p.click('#turnFactory')
        p.mouse.click(*point(False))
        check(89)
        p.click('#turnFactory')
    p.click('#preset')
    check(80)
    x,y = point(False)
    p.mouse.move(x,y)
    p.mouse.down()
    p.mouse.move(x,y+40)
    assert int(p.input_value(RANGE))<80 and draft(p)['limestone']==80
    p.evaluate("document.querySelector('#cement .book').click()")
    p.wait_for_selector('#handbook')
    p.mouse.up()
    p.keyboard.press('Escape')
    check(80)
    for name in ('crushed','mixed'):
        click(p,name)
        if not flat:
            p.wait_for_function('()=>window.loads?.length===2 && loads.every(n=>n===0)')
        p.reload()
        step(p,name)
        watch()
        assert draft(p)['limestone']==80
    for name in ('crushed','ratio'):
        p.click('#cementBack')
        step(p,name)
    assert p.input_value(RANGE)=='80'
    print('2D' if flat else '3D','· kéo, bấm hai phễu 76/77/80/83/84%, mở sổ, tải lại và quay về đạt')


def interrupted(p,mode):
    canvas(p)
    p.click('#preset')
    if mode=='draw-error':
        click(p,'crushed')
        canvas(p)
        p.evaluate("""async ()=>{
          const {getRenderer}=await import('./scene.js');
          const r=getRenderer('factoryCanvas');
          const draw=r.render;
          r.render=function(){r.render=draw;throw Error('Thử lỗi vẽ')};
          turnFactory.click();
        }""")
    else:
        rect = p.locator('#factoryCanvas').bounding_box()
        p.mouse.move(110,rect['y']+rect['height']*.32)
        p.mouse.down()
        p.mouse.move(110,rect['y']+rect['height']*.4)
        assert int(p.input_value(RANGE))<80
        p.evaluate("factoryCanvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()")
    p.wait_for_selector('#factoryMode')
    assert draft(p)['limestone']==80
    if mode=='drag-loss':
        p.mouse.up()
        step(p,'ratio')
        assert p.input_value(RANGE)=='80'
        p.click('#addClay')
        assert p.is_disabled('#process')
        p.click('#preset')
        click(p,'crushed')
    step(p,'crushed')
    click(p,'mixed')
    click(p,'rotary')
    assert p.is_disabled('#process')
    print(mode,'· giữ đúng công đoạn và lượng đã chốt khi về 2D')


def path(p):
    canvas(p)
    fire(p)
    p.emulate_media(reduced_motion='no-preference')
    # Đọc ma trận trong cảnh mỗi 10 ms mô phỏng, độc lập với tốc độ GPU.
    result = p.evaluate("""async ()=>{
      const {getRenderer}=await import('./scene.js');
      const {Matrix4,Vector3}=await import('./vendor/three/three.module.min.js');
      const renderer=getRenderer('factoryCanvas'), render=renderer.render;
      const raf=requestAnimationFrame;
      let now=0, frame, scene;
      try {
        performance.now=()=>now;
        window.requestAnimationFrame=callback=>{frame=callback;return 1};
        renderer.render=s=>{scene=s; s.updateMatrixWorld()};
        kilnUp.click();
        frame();
        const drum=scene.getObjectByName('rotary'), drive=drum.getObjectByName('drive');
        const stones=scene.getObjectByName('clinker');
        const relative=drum.matrixWorld.clone().invert().multiply(stones.parent.matrixWorld);
        const matrix=new Matrix4(), v=new Vector3();
        const start=drive.rotation.z;
        now=1000;
        frame();
        const speed=drive.rotation.z-start;
        const seen=new Set(), falling=new Set(), landed=new Set();
        let minRim=1, minEdge=1;
        function sample(){
          frame();
          for(let i=0;i<stones.count;i++){
            stones.getMatrixAt(i,matrix);
            const r=matrix.getMaxScaleOnAxis();
            const {x,y,z}=v.setFromMatrixPosition(matrix);
            v.applyMatrix4(relative);
            // Khoảng cách từ tâm hạt tới mặt trong hoặc mép tròn ở cửa xả.
            if(y>1.1){
              const gap=Math.hypot(Math.max(0,.94-Math.hypot(v.x,v.y)),Math.max(0,v.z-2.1))-r;
              minRim=Math.min(minRim,gap);
              if(v.z<2.1) seen.add(i);
              if(v.z>2.1+r) falling.add(i);
            }
            if(y<1.1) minEdge=Math.min(minEdge,.645-Math.abs(z)-r,2.64-Math.abs(x)-r);
            if(y-r<.7399) throw Error('Xuyên mặt băng');
            if(Math.abs(y-r-.74)<.0001) landed.add(i);
          }
        }
        process.click();
        for(now=1010;now<=3900;now+=10) sample();
        const hot=stones.material.emissive.r;
        process.click();
        for(now=3920;now<=6030;now+=10) sample();
        return [speed,seen.size,falling.size,landed.size,stones.count,minRim,minEdge,
                hot,stones.material.emissive.r];
      } finally {
        delete performance.now;
        window.requestAnimationFrame=raf;
        renderer.render=render;
      }
    }""")
    speed,inside,falling,landed,count,rim,edge,hot,cold = result
    assert abs(speed-1.14)<.001 and inside==falling==landed==count==39, result
    assert min(rim,edge)>0 and hot>cold==0, result
    step(p,'cooled')
    assert p.inner_text('#process')=='Thêm thạch cao'
    p.evaluate('gravel.click(); toGarden.click(); kilnUp.click()')
    step(p,'cooled')
    click(p,'gypsum')
    print(f'Trống {speed:.2f} rad/s, {count} hạt qua miệng và chạm băng, '
          f'khoảng hở nhỏ nhất ở vành {rim:.3f}, gờ {edge:.3f}, hết phát sáng khi nguội')


def finishing(p):
    # Cùng điểm cuối băng, cả hai loại hạt vào khe, bột chưa xuất hiện khi chỉ thêm thạch cao.
    p.evaluate('old=>Object.assign(localStorage,old)',OLD)
    reload(p,'ratio')
    fire(p)
    p.click('#kilnUp')
    click(p,'clinker')
    p.emulate_media(reduced_motion='no-preference')
    counts = p.evaluate("""async ()=>{
      const {getRenderer}=await import('./scene.js');
      const {Matrix4}=await import('./vendor/three/three.module.min.js');
      const r=getRenderer('factoryCanvas'), render=r.render, raf=requestAnimationFrame;
      let now=0, frame, scene;
      const matrix=new Matrix4();
      function grain(batch,i){
        batch.getMatrixAt(i,matrix);
        return [...matrix.elements.slice(12,15),matrix.getMaxScaleOnAxis()];
      }
      function find(name){
        let result;
        scene.traverseVisible(o=>{if(o.name===name) result=o});
        return result;
      }
      function tick(ms){now+=ms; frame()}
      try {
        performance.now=()=>now;
        window.requestAnimationFrame=cb=>{frame=cb;return 1};
        r.render=s=>{scene=s; s.updateMatrixWorld()};
        process.click();
        tick(2300);
        const cooled=find('clinker'), end=find('beltEnd');
        process.click();
        tick(0);
        const belt=find('beltEnd'), clinker=find('millClinker'), gypsum=find('gypsum');
        const offset=belt.parent.position;
        if(!belt.position.equals(end.position) || belt.material!==end.material)
          throw Error('Đầu băng không khớp');
        for(let i=0;i<cooled.count;i++){
          const [x,y,z,r]=grain(cooled,i), [a,b,c,d]=grain(clinker,i);
          if(Math.hypot(x+offset.x-a,y+offset.y-b,z-c,r-d)>.0001) throw Error('Hạt nhảy vị trí');
        }
        tick(800);
        const falling=Array.from({length:gypsum.count},(_,i)=>grain(gypsum,i))
          .some(([x,y,z,r])=>r>0 && y>3.25 && y<3.56);
        tick(1000);
        if(!falling || find('cementPowder')) throw Error('Sai bước thạch cao');
        const batches=[clinker,gypsum], sets=[new Set(),new Set()];
        process.click();
        for(let n=0;n<200;n++){
          tick(10);
          batches.forEach((batch,j)=>{
            for(let i=0;i<batch.count;i++){
              const [x,y,z,r]=grain(batch,i);
              if(r>0 && y<1.82 && Math.abs(x)<.05 && Math.abs(z)<.72) sets[j].add(i);
            }
          });
        }
        if(clinker.count || gypsum.count || !find('cementPowder')) throw Error('Còn hạt sau nghiền');
        process.click();
        tick(750);
        const level=find('siloLevel'), mid=level.scale.y;
        tick(1000);
        const full=level.scale.y;
        if(find('cementBag')) throw Error('Đóng bao sớm');
        process.click();
        tick(500);
        const bag=find('cementBag'), depth=bag.scale.z;
        if(!(mid>0 && mid<full && level.scale.y<full && bag.position.x===0))
          throw Error('Sai mức bột hoặc lệch miệng bao');
        tick(1200);
        if(!(level.scale.y>0 && level.scale.y<full && bag.scale.z>depth && bag.position.z>1))
          throw Error('Bao chưa nhận bột');
        return sets.map(s=>s.size);
      } finally {
        delete performance.now;
        window.requestAnimationFrame=raf;
        r.render=render;
      }
    }""")
    assert counts==[39,9],counts
    reload(p,'bag')
    p.evaluate("""async ()=>{
      const {getRenderer}=await import('./scene.js');
      const r=getRenderer('factoryCanvas'), render=r.render;
      window.labels={};
      r.render=function(s,c){
        render.call(this,s,c);
        const bag=s.getObjectByName('cementBag');
        if(!bag) return;
        const parts=[];
        bag.traverseVisible(o=>{
          if(o.isMesh) parts.push([o.geometry.attributes.position.array,o.material.map?.image.toDataURL()]);
        });
        labels[cement.dataset.step]=JSON.stringify(parts);
      };
      turnFactory.click();
    }""")
    p.wait_for_function('()=>labels.bag')
    click(p,'use')
    p.wait_for_function('()=>labels.use')
    assert p.evaluate('labels.use===labels.bag')
    assert draft(p)['mix']==[] and p.is_disabled('#process')
    check_old(p)
    print('Đầu băng khớp 39 hạt, qua khe đủ 39 clinker và 9 thạch cao, mức silo và bao sang bàn đạt')


def finish_fallback(p,mode):
    p.evaluate('old=>Object.assign(localStorage,old)',OLD)
    p.evaluate("""()=>localStorage.setItem('silicate.cement',JSON.stringify({
      version:1,limestone:80,step:'cooled',product:null,retry:false,sound:false}))""")
    p.reload()
    step(p,'cooled')
    if mode=='no-gl':
        p.wait_for_selector('#factoryMode')
    else:
        canvas(p)
    assert p.inner_text('#process')=='Thêm thạch cao'
    click(p,'gypsum')
    if mode=='mill-loss':
        p.evaluate("factoryCanvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()")
    if mode=='silo-error':
        click(p,'powder')
        p.evaluate("""async ()=>{
          const {getRenderer}=await import('./scene.js');
          const r=getRenderer('factoryCanvas'), draw=r.render;
          r.render=function(){r.render=draw;throw Error('Thử lỗi silo')};
          process.click();
        }""")
    p.wait_for_selector('#factoryMode')
    for name in FINISH[3 if mode=='silo-error' else 1:]:
        step(p,name)
        assert draft(p)['step']==name
        if mode=='no-gl':
            if name=='powder':
                assert p.is_hidden('.millLoad') and p.is_visible('.ground')
            p.reload()
            step(p,name)
            p.wait_for_selector('#factoryMode')
            check_old(p)
        if name=='use':
            assert p.is_disabled('#process') and draft(p)['mix']==[]
            break
        assert 'vữa' not in p.inner_text('#explanation').lower()
        if name=='gypsum':
            assert p.is_visible('.gypsum') and p.is_hidden('.ground')
        if name=='powder':
            assert p.is_hidden('.millLoad') and p.is_visible('.ground')
        if name=='silo':
            level = float(p.get_attribute('.siloLevel','height'))
        if name=='bag':
            assert 0<float(p.get_attribute('.siloLevel','height'))<level
            assert 'XI MĂNG' in p.text_content('#plant')
        p.press('#process','Enter')
    print(mode,'· từ nháp v1 đến bàn trộn, giữ đúng hạt, bột, mức silo và bao')


def boundaries(p):
    p.evaluate('old=>Object.assign(localStorage,old)',OLD)
    reload(p,'ratio')
    for n in [76,77,80,83,84]:
        p.evaluate("""n=>{
          const range=document.querySelector('#ratio input');
          range.value=n;
          range.dispatchEvent(new Event('input'));
          range.dispatchEvent(new Event('change'));
        }""",n)
        assert p.is_enabled('#process')==(77<=n<=83)
        assert p.locator('#ratio span').all_text_contents()==[f'{n}%',f'{100-n}%']
    p.evaluate('process.click()')
    step(p,'ratio')
    p.click('#addClay')
    assert draft(p)['limestone']==79
    p.press('#addLime','Space')
    assert draft(p)['limestone']==84
    fire(p)
    for level,button in [(0,None),(1,'#kilnUp'),(2,'#kilnUp'),(1,'#kilnDown')]:
        if button:
            p.press(button,'Enter')
        assert draft(p)['power']==level
        reload(p,'rotary')
        if level!=1:
            assert p.is_disabled('#process')
            p.evaluate('process.click()')
            step(p,'rotary')
        else:
            assert p.is_enabled('#process') and '1.450 °C' in p.inner_text('#kilnPower')
    click(p,'clinker')
    assert 'power' not in draft(p)
    for name,target in zip(['clinker']+FINISH,FINISH):
        reload(p,name)
        if name in ('clinker','gypsum','bag'):
            before = p.evaluate('factoryCanvas.toDataURL()')
            p.press('#turnFactory','Enter')
            p.wait_for_function('s=>factoryCanvas.toDataURL()!==s',arg=before)
        if name=='clinker':
            assert 'Đóng bao được chưa?' in p.inner_text('#explanation')
            assert p.is_hidden('#gravel') and p.is_hidden('#toGarden')
            p.evaluate('gravel.click(); toGarden.click(); kilnUp.click()')
            step(p,'clinker')
        click(p,target)
    p.wait_for_selector('#castingCanvas')
    assert p.is_hidden('#plant > svg') and not p.locator('#factoryCanvas').count()
    assert p.is_disabled('#process')
    p.click('#cementBack')
    step(p,'bag')
    canvas(p)
    check_old(p)
    print('Biên 77–83, ba mức công suất, tải lại từng bước, góc nhìn, đủ khâu đến bàn trộn đạt')


def touch(p):
    canvas(p)
    box = p.locator('#factoryCanvas').bounding_box()
    x,y = box['width']*.29, box['y']+box['height']*.43
    right = box['width']*.71
    p.touchscreen.tap(x,y)
    assert draft(p)['limestone']==60
    p.touchscreen.tap(right,y)
    assert draft(p)['limestone']==55
    cdp = p.context.new_cdp_session(p)
    def send(kind, *points):
        cdp.send('Input.dispatchTouchEvent',dict(type='touch'+kind,
                 touchPoints=[dict(x=a,y=b,id=i+1) for i,(a,b) in enumerate(points)]))
    send('Start',(x,y))
    send('Start',(x,y),(right,y))
    send('Move',(x,y-45),(right,y-30))
    assert int(p.input_value(RANGE))>70 and draft(p)['limestone']==55
    send('Cancel')
    assert p.input_value(RANGE)=='55'
    for cancel in ['dispatchEvent(new Event("blur"))','plant.releasePointerCapture(window.pointer)']:
        p.mouse.move(x,y)
        p.mouse.down()
        p.mouse.move(x,y-40)
        p.evaluate(cancel)
        p.mouse.move(3,3)
        p.mouse.up()
        assert p.input_value(RANGE)=='55'
    p.mouse.move(right,y)
    p.mouse.down()
    p.mouse.move(right,5)
    p.mouse.up()
    assert draft(p)['limestone']==0
    p.tap('#preset')
    p.set_viewport_size(dict(width=844,height=390))
    assert p.input_value(RANGE)=='80'
    p.reload()
    canvas(p)
    assert p.input_value(RANGE)=='80'
    print('DPR 3, chạm hai phễu, hai ngón, hủy, mất focus, thả ngoài và xoay ngang đạt')


def sizes(p):
    for w,h in [(320,568),(360,800),(390,844),(430,932),(568,320),(844,390),(1366,768),(1920,1080)]:
        p.set_viewport_size(dict(width=w,height=h))
        canvas(p)
        error = p.evaluate("""()=>{
          for(const size of [100,125,150,200]){
            document.documentElement.style.fontSize=size+'%';
            preset.click();
            for(let i=0;i<10;i++){
              const name=cement.dataset.step;
              if(document.documentElement.scrollWidth>innerWidth) return [size,name,'tràn ngang'];
              for(const b of cement.querySelectorAll('button,input,h1,.tray,canvas,output')){
                const r=b.getBoundingClientRect();
                if(!r.width) continue;
                if(r.left<-.1 || r.right>innerWidth+.1 || b.scrollWidth>b.clientWidth+1 ||
                    (b.matches('button,input') && (r.width<48 || r.height<48)) ||
                    (size===100 && (r.top<-.1 || r.bottom>innerHeight+.1)))
                  return [size,name,b.id,r.toJSON(),b.scrollWidth];
              }
              if(name==='rotary') kilnUp.click();
              if(name!=='bag') process.click();
            }
            if(cement.dataset.step!=='bag') return [size,cement.dataset.step];
            for(let i=0;i<9;i++) cementBack.click();
          }
          document.documentElement.style.fontSize='';
        }""")
        assert not error,(w,h,error)
    print('Nhà máy không tràn ngang ở 8 kích thước và cỡ chữ 100–200%')


def recover(p):
    p.set_viewport_size(dict(width=390,height=844))
    p.emulate_media(reduced_motion='reduce')
    product = dict(cast=True,pattern=1)
    old = dict(version=1,step='clinker',limestone=80,sound=False,retry=False,product=product)
    def install(changes,expect):
        p.evaluate('([k,v])=>localStorage.setItem(k,JSON.stringify(v))',[KEY,old|changes])
        reload(p,expect)
    install({},'clinker')
    click(p,'cooled')
    assert draft(p)['product']==product
    install(dict(step='rotary',power=4),'rotary')
    assert p.is_disabled('#process')
    p.click('#kilnUp')
    assert draft(p)['power']==1 and draft(p)['product']==product
    install(dict(step='bag',limestone=10),'ratio')
    p.click('#preset')
    assert draft(p)['product']==product
    original = stored(p)
    p.evaluate("""()=>{Storage.prototype.setItem=function(){throw new DOMException('full','QuotaExceededError')}}""")
    fire(p)
    p.click('#kilnUp')
    click(p,'clinker')
    assert 'tab' in p.inner_text('#cementNotice') and stored(p)==original
    print('Nháp v1, hỏng từng phần, giữ bệ cũ và chơi khi hết dung lượng đạt')


def present(p):
    p.set_viewport_size(dict(width=1366,height=768))
    original = stored(p)
    p.click('#cement .route')
    p.click('#presentHere')
    p.select_option('#jump','ratio')
    canvas(p)
    p.press(RANGE,'ArrowRight')
    assert p.input_value(RANGE)=='56' and p.input_value('#jump')=='ratio'
    p.emulate_media(reduced_motion='no-preference')
    fire(p)
    assert p.input_value('#jump')=='clinker'
    layout(p)
    p.press('#kilnUp','Enter')
    p.click('#showTop .book')
    assert p.input_value('#pageList')=='kiln'
    def still():
        before = p.evaluate('factoryCanvas.toDataURL()')
        p.wait_for_timeout(330)
        assert p.evaluate('factoryCanvas.toDataURL()')==before
        return before
    still()
    p.keyboard.press('Escape')
    p.wait_for_selector('#handbook',state='hidden')
    p.evaluate("""()=>{
      kilnUp.click();
      Object.defineProperty(document,'hidden',{configurable:true,value:true});
      document.dispatchEvent(new Event('visibilitychange'));
    }""")
    still()
    p.evaluate("delete document.hidden; document.dispatchEvent(new Event('visibilitychange'))")
    p.evaluate('kilnDown.click(); process.click(); pauseShow.click()')
    p.wait_for_selector('#cement[inert][data-step=clinker]')
    before = still()
    p.click('#pauseShow')
    p.wait_for_function('s=>factoryCanvas.toDataURL()!==s',arg=before)
    p.select_option('#jump','powder')
    step(p,'powder')
    p.select_option('#jump','clinker')
    step(p,'clinker')
    click(p,'cooled')
    p.click('#exitShow')
    step(p,'bag')
    assert stored(p)==original
    print('Thanh trượt, mốc trình chiếu, sổ, ẩn tab, dừng lò và thoát không ghi bài mẫu đạt')


def touch_svg(p):
    p.wait_for_selector('#factoryMode')
    rect = p.locator('#plant > svg').bounding_box()
    x,y = rect['x']+rect['width']*.29,rect['y']+rect['height']*.68
    cdp = p.context.new_cdp_session(p)
    for event,dy in [('Start',0),('Move',22),('Move',44),('End',None)]:
        points = [] if dy is None else [dict(x=x,y=y-dy,id=1)]
        cdp.send('Input.dispatchTouchEvent',dict(type='touch'+event,touchPoints=points))
    assert draft(p)['limestone']==80
    print('Cảm ứng trên phễu SVG từ 55% lên 80% đạt')


def fallback(p,mode):
    if mode=='cool-error':
        canvas(p)
        fire(p)
        p.click('#kilnUp')
        click(p,'clinker')
        p.evaluate("""async ()=>{
          const {getRenderer}=await import('./scene.js');
          const r=getRenderer('factoryCanvas'), draw=r.render;
          r.render=function(){r.render=draw;throw Error('Thử lỗi bật khí')};
          process.click();
        }""")
        p.wait_for_selector('#factoryMode')
        step(p,'cooled')
        assert draft(p)['step']=='cooled' and p.is_visible('.airJet')
        assert p.inner_text('#process')=='Thêm thạch cao'
        click(p,'gypsum')
        print('Lỗi vẽ khi bật khí chuyển sang 2D, vẫn phải thêm thạch cao')
        return
    if mode=='loss':
        canvas(p)
        fire(p)
        p.click('#kilnUp')
        p.evaluate("factoryCanvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()")
    p.wait_for_selector('#factoryMode')
    assert not p.locator('#factoryCanvas').count() and p.is_hidden('#turnFactory')
    if mode!='loss':
        fire(p)
        p.click('#kilnUp')
    assert p.is_enabled('#process')
    assert p.is_hidden('#plant .fall')
    click(p,'clinker')
    assert p.is_visible('#plant .fall')
    def color():
        return p.locator('#granule stop').first.evaluate('o=>getComputedStyle(o).stopColor')
    hot = color()
    for name in FINISH:
        click(p,name)
        if name=='cooled':
            assert color()!=hot and p.is_hidden('#plant .fall')
            assert p.inner_text('#process')=='Thêm thạch cao'
        if name=='bag':
            assert 'XI MĂNG' in p.text_content('#plant')
    p.wait_for_selector('#castingCanvas, #factoryMode:visible')
    assert p.is_visible('#plant > svg') == p.is_visible('#factoryMode')
    assert p.is_disabled('#process')
    print(mode,'· dự phòng SVG vẫn cần điều chỉnh lò, làm nguội và nghiền với thạch cao')


def run(browser,url):
    for mode in ['path','finishing','mill-loss','silo-error','3d','touch','loss','cool-error','no-gl','no-module','drag-loss','draw-error']:
        mobile = mode in ('touch','no-module')
        p = browser.new_page(viewport=dict(width=390,height=844),reduced_motion='reduce',
                             device_scale_factor=3 if mobile else 1,has_touch=mobile,is_mobile=mobile)
        p.set_default_timeout(15000)
        errors = []
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.on('response',lambda r: errors.append(r.url) if r.status>=400 else None)
        p.on('request',lambda r: errors.append(r.url) if not r.url.startswith(url) else None)
        p.add_init_script("addEventListener('pointerdown',e=>window.pointer=e.pointerId)")
        if mode=='no-gl':
            p.add_init_script("""const get=HTMLCanvasElement.prototype.getContext;
              HTMLCanvasElement.prototype.getContext=function(name,...args){
                return name==='webgl2' ? null : get.call(this,name,...args);
              }""")
        if mode=='no-module':
            p.route('**/factory-scene.js',lambda route:route.abort())
        p.goto(url+'#xi-mang')
        step(p,'ratio')
        if mode=='path':
            path(p)
        elif mode=='finishing':
            finishing(p)
        elif mode in ('mill-loss','silo-error'):
            finish_fallback(p,mode)
        elif mode=='3d':
            dosing(p)
            boundaries(p)
            present(p)
            recover(p)
        elif mode=='touch':
            touch(p)
            sizes(p)
        elif mode in ('drag-loss','draw-error'):
            interrupted(p,mode)
        else:
            if mode=='no-gl':
                dosing(p,True)
            if mode=='no-module':
                touch_svg(p)
            fallback(p,mode)
            if mode=='no-gl':
                finish_fallback(p,mode)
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
