"""Đo trong Chromium headless, in số quan sát để so các lần chạy trên cùng máy."""

import argparse
import gzip
import math
import statistics as stats
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread

from playwright.sync_api import sync_playwright

from play import Handler, ROOT, BUILD


def watch_gl(p):
    # Đếm từ trước khi Three tạo renderer, kể cả tài nguyên nội bộ và render target.
    p.add_init_script("""{
      const proto=WebGL2RenderingContext.prototype;
      window.gpu={};
      for (const key of ['Buffer','Texture','Framebuffer','Renderbuffer','VertexArray']) {
        const seen=new WeakSet(), create=proto['create'+key], remove=proto['delete'+key];
        gpu[key]=0;
        proto['create'+key]=function(...args){
          const obj=create.apply(this,args);
          if(obj){seen.add(obj);gpu[key]++;}
          return obj;
        };
        proto['delete'+key]=function(obj){
          if(seen.delete(obj)) gpu[key]--;
          return remove.call(this,obj);
        };
      }
    }""")


def checkpoint(p, cdp, label, i, history):
    # Không giữ cảnh hoặc các đối tượng GPU trong kết quả thăm dò.
    stats = p.evaluate("""async ()=>{
      const canvas=document.querySelector('canvas[id$=Canvas]');
      const {getRenderer}=await import('./scene.js');
      const {memory,render}=getRenderer(canvas.id).info;
      return {calls:render.calls,triangles:render.triangles,...memory,...gpu,
        canvas:document.querySelectorAll('canvas').length};
    }""")
    cdp.send('HeapProfiler.collectGarbage')
    stats.update(cdp.send('Memory.getDOMCounters'),heap=cdp.send('Runtime.getHeapUsage')['usedSize'])
    print(label,'· vòng',i,stats)
    history.append(stats)


def cycles(history):
    for i in range(31):
        yield i
        if i == 10:
            a,b,c = history
            rising = [k for k in c if a[k] < b[k] < c[k]]
            if not rising:
                return
            print('Tăng liên tục', rising, '· theo dõi đến vòng 30')


def latency(label, frames, response):
    def summary(ms):
        return f"{stats.median(ms):.2f}/{stats.quantiles(ms,n=100,method='inclusive')[94]:.2f}"
    print(f'{label} · {1000/stats.mean(frames):.1f} lượt rAF/s, trung vị/p95 (ms) '
          f'rAF {summary(frames)}, JS đồng bộ {summary(response)}, tối đa JS {max(response):.2f}')


def watch_resources(p):
    # Chỉ đếm tài nguyên Three thực sự đã vẽ, không giữ tham chiếu tới cảnh.
    p.evaluate("""async ()=>{
      const {Mesh}=await import('./vendor/three/three.module.min.js');
      const seen=new WeakSet();
      window.live={geometry:0,texture:0};
      window.byCanvas={};
      function count(id,key,obj){
        if(!obj || seen.has(obj)) return;
        seen.add(obj);
        live[key]++;
        const pool=byCanvas[id]??={geometry:0,texture:0};
        pool[key]++;
        obj.addEventListener('dispose',()=>{live[key]--;pool[key]--;});
      }
      const render=Mesh.prototype.onBeforeRender;
      Mesh.prototype.onBeforeRender=function(...args){
        const id=args[0].domElement.id;
        count(id,'geometry',this.geometry);
        const mat=args[4];
        for(const value of Object.values(mat)) if(value?.isTexture) count(id,'texture',value);
        for(const {value} of Object.values(mat.uniforms ?? {}))
          if(value?.isTexture) count(id,'texture',value);
        render.apply(this,args);
      };
    }""")


def resources(p, url):
    files = p.evaluate('performance.getEntriesByType("resource").map(r=>r.name)')
    return {"index.html"} | {s[len(url):] for s in files if s.startswith(url)}


def size(label, names):
    sizes = [(BUILD / "Pottery" / s).read_bytes() for s in names]
    compressed = sum(len(gzip.compress(f)) for f in sizes)
    print(label, len(names), "tệp,", sum(map(len, sizes)), "byte, ước tính gzip từng tệp", compressed, "byte")
    return compressed


def measure_sill(browser, url):
    p = browser.new_page(viewport=dict(width=390,height=844), device_scale_factor=3,
                         has_touch=True, is_mobile=True)
    watch_gl(p)
    p.goto(url)
    p.wait_for_function('()=>window.sillCanvas?.width>1')
    p.evaluate("document.fonts.ready")
    print('Mở bài đến khi có canvas bậu và phông (ms)',round(p.evaluate('performance.now()'),1))
    print('Chromium',browser.version)
    initial = resources(p,url)
    assert not initial.intersection({'glass.js','main.js','cement.js','kiln-scene.js','clay-scene.js','factory-scene.js','casting-scene.js','cement-models.js','art.js'})
    assert size('Mở bài 3D', initial) <= 1_500_000
    p.click('#start')
    p.wait_for_selector('#glassCanvas')
    batch = resources(p,url)
    size('Vào xưởng 01 lần đầu', batch-initial)
    p.emulate_media(reduced_motion='reduce')
    watch_resources(p)
    cdp = p.context.new_cdp_session(p)
    history = []
    for i in cycles(history):
        p.click('#glassBack')
        p.wait_for_selector('#sillCanvas')
        p.click('#turnSill')
        count = p.evaluate('live')
        assert min(count.values()) > 0
        p.click('#start')
        p.wait_for_selector('#glassCanvas')
        assert not p.locator('#sillCanvas').count()
        glass = p.evaluate('live')
        assert min(glass.values())>0
        p.evaluate("location.hash='gom'")
        p.wait_for_selector('#clayCanvas')
        if i == 0:
            clay_files = resources(p,url)
            assert 'factory-scene.js' not in clay_files
            size('Vào xưởng 02 sau xưởng 01', clay_files-batch)
        earth = p.evaluate('live')
        assert min(earth.values())>0 and not p.locator('#glassCanvas').count()
        p.evaluate("location.hash='xi-mang'")
        p.wait_for_selector('#cement[data-step=ratio]')
        p.wait_for_selector('#factoryCanvas')
        p.wait_for_function('()=>window.byCanvas.factoryCanvas?.geometry>0')
        if i == 0:
            size('Vào xưởng 03 sau xưởng 02', resources(p,url)-clay_files)
        assert not p.locator('#clayCanvas').count() and not any(p.evaluate('byCanvas.clayCanvas').values())
        if i in (0,5,10,20,30):
            print('Bậu',count,'khay',glass,'đất',earth)
            checkpoint(p, cdp, 'Bậu → 01 → 02 → 03', i, history)
        p.evaluate("location.hash='thuy-tinh'")
        p.wait_for_selector('#glassCanvas')
        assert not p.locator('#factoryCanvas').count() and not any(p.evaluate('byCanvas.factoryCanvas').values())
    p.close()


def measure_glass(browser,url):
    p = browser.new_page(viewport=dict(width=390,height=844))
    p.goto(url+'#thuy-tinh')
    p.wait_for_selector('#glassCanvas')
    p.evaluate("""()=>{
      const state={version:1,step:'blow',air:0,items:[0,1,2],sound:false,product:null};
      localStorage.setItem('silicate.glass',JSON.stringify(state));
    }""")
    p.reload()
    p.wait_for_selector('#glassCanvas')
    for w,h in [(390,844),(1366,768)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.wait_for_timeout(650)
        delta, response = p.evaluate("""async ()=>{
          const tick=()=>new Promise(requestAnimationFrame);
          const frames=[], response=[];
          for(let i=0; i<3; i++) {
            const b=document.querySelector('#blow');
            b.focus();
            const first=await tick();
            let last=first;
            const start=performance.now();
            b.dispatchEvent(new KeyboardEvent('keydown',{key:' '}));
            response.push(performance.now()-start);
            do {
              const now=await tick();
              frames.push(now-last);
              last=now;
            } while(last-first<1400);
            b.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));
          }
          return [frames,response];
        }""")
        latency(f'{w} × {h} · thổi', delta, response)
    p.close()


def measure_pen(browser, url):
    p = browser.new_page(
        viewport=dict(width=390, height=844), device_scale_factor=3, has_touch=True, is_mobile=True
    )
    watch_gl(p)
    p.goto(url+'#gom')
    p.evaluate('d=>localStorage.setItem("silicate.pottery",d)', (ROOT / "tests/phase2.json").read_text())
    p.reload()
    p.wait_for_selector("#paintCanvas")
    p.wait_for_timeout(500)
    canvas = p.locator("#paint")
    r = canvas.bounding_box()
    print("Cạnh lớp màu", canvas.evaluate("c=>c.width"), "px")
    p.mouse.move(r["x"] + 0.7 * r["width"], r["y"] + 0.5 * r["height"])
    # Ghép lượt render với sự kiện đầu tiên đang chờ, kể cả khi gộp nhiều mẫu.
    # Đo tới lúc JS gửi xong lệnh, chưa bao gồm thời gian hiển thị của GPU.
    p.evaluate("""async ()=>{
      const renderer=(await import('./scene.js')).getRenderer('paintCanvas');
      const render=renderer.render;
      let pending, received;
      window.penTimes=[];
      window.submitted=[];
      paint.addEventListener('pointermove',()=>{
        received=performance.now();
        pending ??= received;
      },true);
      paint.addEventListener('pointermove',()=>penTimes.push(performance.now()-received));
      renderer.render=function(...args){
        render.apply(this,args);
        if (pending!=null) submitted.push(performance.now()-pending);
        pending=null;
      };
      window.restoreRender=()=>{renderer.render=render};
    }""")
    p.mouse.down()
    p.evaluate("""()=>{
      window.framesAt=[];
      requestAnimationFrame(function f(t){
        framesAt.push(t);
        if(!window.stopFrames) requestAnimationFrame(f);
      })
    }""")
    for i in range(180):
        p.mouse.move(
            r["x"] + (0.5 + 0.2 * math.cos(i * 0.08)) * r["width"],
            r["y"] + (0.5 + 0.18 * math.sin(i * 0.08)) * r["height"],
        )
    p.mouse.up()
    ts, moves, rendered = p.evaluate("""()=>{
      window.stopFrames=true;
      restoreRender();
      return [framesAt,penTimes,submitted];
    }""")
    delta = [b - a for a, b in zip(ts, ts[1:])]
    print(f"Vẽ · {1000/stats.mean(delta):.1f} lượt rAF/s")
    for label, values in [('Khoảng rAF',delta), ('JS đồng bộ',moves), ('Tới khi gửi lệnh vẽ',rendered)]:
        p95 = stats.quantiles(values,n=100,method='inclusive')[94]
        print(f"{label} · {len(values)} mẫu, trung vị {stats.median(values):.2f} ms, "
              f"p95 {p95:.2f} ms, tối đa {max(values):.2f} ms")
    return p


def measure(browser, url):
    p = measure_pen(browser,url)
    p.set_viewport_size(dict(width=1366, height=768))
    p.locator(".route:visible").click()
    p.click("#presentHere")
    cdp = p.context.new_cdp_session(p)
    timings = []
    by_step = {}
    # Một vòng làm nóng. Đợi đúng canvas của mốc mới đã thay bộ đệm 1 × 1.
    # Đây là thời gian tới rAF kế tiếp, chưa đo thời điểm màn hình vật lý hiện ảnh.
    history = []
    for i in cycles(history):
        for step in ["blow", "draw", "ratio", "goc-xanh"]:
            ms = p.evaluate(
                """async step=>{
              const start=performance.now(), j=document.querySelector('#jump');
              j.value=step;
              j.dispatchEvent(new Event('change'));
              const frame=()=>new Promise(requestAnimationFrame);
              const id = {blow:'glass',draw:'paint',ratio:'factory','goc-xanh':'sill'}[step]+'Canvas';
              do {
                await frame();
                if (performance.now()-start>15000) throw Error('Chưa dựng xong '+id);
              } while (!(document.getElementById(id)?.width>1) ||
                       step==='goc-xanh' && document.querySelector('#postcard').disabled);
              await frame();
              return performance.now()-start;
            }""",
                step,
            )
            if 0 < i <= 10:
                timings.append(ms)
                by_step.setdefault(step, []).append(ms)
        if i in (0,5,10,20,30):
            checkpoint(p, cdp, 'Trình chiếu', i, history)
    for step, times in by_step.items():
        print(f'{step} · trung vị {stats.median(times):.1f} ms, '
              f"p95 {stats.quantiles(times,n=100,method='inclusive')[94]:.1f} ms, tối đa {max(times):.1f} ms")
    print(
        f"Đổi cảnh · trung vị {stats.median(timings):.1f} ms, p95 {stats.quantiles(timings,n=100,method='inclusive')[94]:.1f} ms"
    )
    p.close()


def measure_clay(browser, url):
    p = browser.new_page(viewport=dict(width=390,height=844), reduced_motion='reduce')
    watch_gl(p)
    p.goto(url+'#gom')
    p.evaluate('d=>localStorage.setItem("silicate.pottery",d)', (ROOT / "tests/phase2.json").read_text())
    p.reload()
    p.wait_for_selector('#pottery[data-step=draw]')
    watch_resources(p)
    cdp = p.context.new_cdp_session(p)
    history = []
    for i in cycles(history):
        p.click('#back')
        p.wait_for_selector('#clayCanvas')
        p.click('[data-shape=round]' if i%2 else '[data-shape=tapered]')
        count = p.evaluate('live')
        assert min(count.values())>0
        if i:
            assert not any(p.evaluate('byCanvas.paintCanvas').values())
        p.click('#next')
        p.wait_for_selector('#paintCanvas')
        assert not p.locator('#clayCanvas').count() and not any(p.evaluate('byCanvas.clayCanvas').values())
        assert min(p.evaluate('byCanvas.paintCanvas').values())>0
        if i in (0,5,10,20,30):
            print('Bàn xoay', count)
            checkpoint(p, cdp, 'Bàn xoay → vẽ', i, history)
    p.click('#back')
    p.wait_for_selector('#clayCanvas')
    p.emulate_media(reduced_motion='no-preference')
    p.evaluate("pot.addEventListener('pointerdown', e=>window.pid=e.pointerId)")
    for w,h in [(390,844),(1366,768)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.wait_for_timeout(600)
        p.locator('#pot').hover()
        p.mouse.down()
        # Bắt đầu với chuột thật, sau đó phát một mẫu kéo mỗi khung, không chờ CDP.
        delta, response = p.evaluate("""async ()=>{
          const r=pot.getBoundingClientRect(), frames=[], response=[];
          const tick=()=>new Promise(requestAnimationFrame);
          const start=await tick();
          let last=start;
          do {
            const x=.5-.27*(1-Math.cos((last-start)*Math.PI/700))/2;
            const before=performance.now();
            pot.dispatchEvent(new PointerEvent('pointermove',{pointerId:pid,
                clientX:r.x+x*r.width,clientY:r.y+r.height/2}));
            response.push(performance.now()-before);
            const now=await tick();
            frames.push(now-last);
            last=now;
          } while(last-start<4200);
          return [frames,response];
        }""")
        p.mouse.up()
        latency(f'{w} × {h} · kéo dáng', delta, response)
    p.close()


def measure_kiln(browser, url):
    p = browser.new_page(viewport=dict(width=390, height=844))
    watch_gl(p)
    p.goto(url+'#gom')
    p.evaluate('d=>localStorage.setItem("silicate.pottery",d)', (ROOT / "tests/phase2.json").read_text())
    p.reload()
    p.wait_for_selector('#pottery[data-step=draw]')
    p.wait_for_selector('#paintCanvas')
    files = resources(p,url)
    assert 'paint-scene.js' in files and 'kiln-scene.js' not in files
    size('Mở trực tiếp nháp vẽ 3D', files)
    p.click('#glaze')
    p.click('#next')
    p.click('#next')
    p.wait_for_selector('#kilnCanvas')
    size('Thêm khi đi từ nháp vẽ đến lò',resources(p,url)-files)
    print(p.evaluate("""()=>{
        const gl=document.querySelector('#kilnCanvas').getContext('webgl2');
        const info=gl.getExtension('WEBGL_debug_renderer_info');
        return info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    }"""))
    p.evaluate("""async ()=>{
      const {getRenderer}=await import('./scene.js');
      const renderer=getRenderer('kilnCanvas');
      window.kilnFrames=()=>renderer.info.render.frame;
      window.cost=()=>{
        const {calls,triangles}=renderer.info.render;
        return {calls,triangles,buffers:gpu.Buffer};
      };
    }""")
    def idle():
        start = p.evaluate('kilnFrames()')
        p.wait_for_timeout(1000)
        assert p.evaluate('kilnFrames()') == start

    p.wait_for_timeout(250)
    idle()
    p.click('#kilnAction')
    p.wait_for_timeout(1000)
    p.evaluate("""()=>{
        Object.defineProperty(document,'hidden',{configurable:true,value:true});
        document.dispatchEvent(new Event('visibilitychange'));
    }""")
    idle()
    print('Lò đứng yên và giả lập ẩn tab · 0 khung thêm trong 1 s mỗi lần')
    print('Lửa ổn định',p.evaluate('cost()'))
    p.evaluate("""()=>{
        delete document.hidden;
        document.dispatchEvent(new Event('visibilitychange'));
    }""")
    for w,h in [(390,844),(1366,768)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.wait_for_timeout(1100)
        frames, response = p.evaluate("""async ()=>{
          const tick=()=>new Promise(requestAnimationFrame);
          const base=await tick(), frames=[], response=[];
          let last=base;
          for(let i=0; i<8; i++){
            const t=performance.now();
            document.querySelector(i%2 ? '#lessAir' : '#moreAir').click();
            response.push(performance.now()-t);
            do {
              const now=await tick();
              frames.push(now-last);
              last=now;
            } while(last-base<(i+1)*400);
          }
          return [frames,response];
        }""")
        latency(f'{w} × {h} · gió', frames, response)
    p.click('#back')
    p.set_viewport_size(dict(width=390,height=844))
    cdp = p.context.new_cdp_session(p)
    p.emulate_media(reduced_motion='reduce')
    watch_resources(p)
    history = []
    for i in cycles(history):
        p.click('#next')
        p.wait_for_selector('#kilnCanvas')
        p.click('#kilnAction')
        count = p.evaluate('({...live,...cost()})')
        assert min(count.values()) > 0
        p.click('#back')
        p.wait_for_selector('#paintCanvas')
        assert not p.locator('#kilnCanvas').count() and not any(p.evaluate('byCanvas.kilnCanvas').values())
        if i in (0,5,10,20,30):
            print('Lò', count)
            checkpoint(p, cdp, 'Lò → men', i, history)
    p.close()


def measure_belt(browser, url):
    p = browser.new_page(viewport=dict(width=390,height=844), device_scale_factor=3)
    watch_gl(p)
    p.goto(url+'#xi-mang')
    p.wait_for_function('()=>window.factoryCanvas?.width>1')
    p.evaluate("""async ()=>{
      const r=(await import('./scene.js')).getRenderer('factoryCanvas');
      window.cost=()=>{
        const {frame,calls,triangles}=r.info.render;
        const {width,height}=r.domElement;
        return {frame,calls,triangles,width,height,...r.info.memory,...gpu};
      };
    }""")
    p.wait_for_timeout(250)
    still = p.evaluate('cost()')
    p.wait_for_timeout(1000)
    assert p.evaluate('cost()') == still
    print('Phễu đứng yên · 0 khung thêm trong 1 s', still)
    rect = p.locator('#factoryCanvas').bounding_box()
    x,y = rect['x']+.29*rect['width'],rect['y']+.33*rect['height']
    p.mouse.move(x,y)
    p.mouse.down()
    p.mouse.move(x,y-38,steps=6)
    p.wait_for_function('w=>cost().width<w',arg=still['width'])
    drag = p.evaluate('cost()')
    p.mouse.up()
    p.wait_for_function('s=>cost().width===s.width && cost().height===s.height',arg=still)
    print('Kéo và thả phễu · kích thước bộ đệm', drag['width'],drag['height'],'→',still['width'],still['height'])
    p.emulate_media(reduced_motion='reduce')
    p.evaluate("""()=>{preset.click(); for(let i=0;i<3;i++) process.click(); kilnUp.click()}""")
    p.wait_for_selector('#cement[data-step=rotary] #process:enabled')
    p.wait_for_timeout(250)
    p.emulate_media(reduced_motion='no-preference')
    p.click('#process')
    p.wait_for_function('()=>cement.dataset.step==="clinker" && cost().width*cost().height<250000')
    p.wait_for_timeout(650)
    p.evaluate("""()=>{
      Object.defineProperty(document,'hidden',{configurable:true,value:true});
      document.dispatchEvent(new Event('visibilitychange'));
    }""")
    paused = p.evaluate('cost()')
    p.wait_for_timeout(1000)
    assert p.evaluate('cost()') == paused
    print('Clinker đang rơi · giả lập ẩn tab 1 s, 0 khung thêm', paused)
    p.evaluate("""()=>{
      delete document.hidden;
      document.dispatchEvent(new Event('visibilitychange'));
    }""")
    p.wait_for_function('()=>cost().width*cost().height>800000')
    for step in ['clinker','cooled','gypsum','powder']:
        if step!='clinker':
            p.emulate_media(reduced_motion='reduce')
            p.click('#process')
            p.wait_for_selector(f'#cement[data-step={step}]')
        p.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
        print(step,p.evaluate('cost()'))
    p.close()


def measure_factory(browser, url):
    p = browser.new_page(viewport=dict(width=390,height=844))
    watch_gl(p)
    p.goto(url+'#xi-mang')
    p.wait_for_selector('#factoryCanvas')
    watch_resources(p)
    p.click('#preset')
    for _ in range(3):
        p.click('#process')
    p.wait_for_selector('#cement[data-step=rotary]')
    for w,h in [(390,844),(1366,768)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.wait_for_timeout(650)
        frames, response, submitted, cost = p.evaluate("""async ()=>{
          const renderer=(await import('./scene.js')).getRenderer('factoryCanvas');
          const render=renderer.render, stats=renderer.info.render;
          const tick=()=>new Promise(requestAnimationFrame);
          const frames=[], response=[], submitted=[];
          const cost={frames:0,calls:0,triangles:0};
          let pending;
          renderer.render=function(...args){
            render.apply(this,args);
            if (pending!=null) submitted.push(performance.now()-pending);
            pending=null;
            cost.frames++;
            cost.calls+=stats.calls;
            cost.triangles+=stats.triangles;
          };
          try {
            const base=await tick();
            let last=base;
            for(let i=0; i<8; i++){
              const t=performance.now();
              pending=t;
              document.querySelector(i%2 ? '#kilnDown' : '#kilnUp').click();
              response.push(performance.now()-t);
              do {
                const now=await tick();
                frames.push(now-last);
                last=now;
              } while(last-base<(i+1)*400);
            }
            return [frames,response,submitted,cost];
          } finally {
            renderer.render=render;
          }
        }""")
        latency(f'{w} × {h} · lò quay', frames, response)
        assert len(submitted) == 8, submitted
        print('Lò quay',cost, f"từ bấm tới gửi xong lệnh vẽ · trung vị {stats.median(submitted):.2f} ms, "
              f"p95 {stats.quantiles(submitted,n=100,method='inclusive')[94]:.2f} ms")
    p.set_viewport_size(dict(width=390,height=844))
    p.emulate_media(reduced_motion='reduce')
    cdp = p.context.new_cdp_session(p)
    history = []
    for i in cycles(history):
        if i:
            p.evaluate("""()=>{for (let i=0;i<10;i++) document.querySelector('#cementBack').click()}""")
            p.wait_for_selector('#factoryCanvas')
            p.wait_for_function('()=>byCanvas.factoryCanvas.geometry>0')
            assert not any(p.evaluate('byCanvas.castingCanvas').values())
            for _ in range(3):
                p.click('#process')
        p.click('#kilnUp')
        for _ in range(6):
            p.click('#process')
        p.wait_for_selector('#cement[data-step=bag]')
        count = p.evaluate('byCanvas.factoryCanvas')
        assert min(count.values())>0
        if i==0:
            before = resources(p,url)
            assert 'casting-scene.js' not in before
        p.click('#process')
        p.wait_for_selector('#castingCanvas')
        p.wait_for_function('()=>byCanvas.castingCanvas?.geometry>0')
        assert not p.locator('#factoryCanvas').count() and not any(p.evaluate('byCanvas.factoryCanvas').values())
        if i==0:
            size('Sang bàn trộn từ nhà máy',resources(p,url)-before)
        # Mỗi vòng đúc đến bệ đã cứng, rồi dùng nút lùi về phễu qua bàn trộn.
        p.evaluate("""()=>{
          for(const b of ingredients.children) b.click();
          process.click(); gravel.click(); process.click(); process.click();
        }""")
        p.wait_for_selector('#cement[data-step=hard]')
        p.click('#process')
        p.wait_for_selector('#cement[data-step=base]')
        p.evaluate("""()=>{for (let n=0;n<5;n++) cementBack.click()}""")
        p.wait_for_selector('#cement[data-step=use]')
        p.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
        if i in (0,5,10,20,30):
            print('Nhà máy', count)
            checkpoint(p, cdp, 'Nhà máy → trộn', i, history)
    p.close()


def measure_casting(browser,url):
    p = browser.new_page(viewport=dict(width=390,height=844))
    p.add_init_script("""localStorage.setItem('silicate.cement',JSON.stringify({
        version:1,step:'use',sound:false,retry:false,product:null,limestone:80
    }))""")
    p.goto(url+'#xi-mang')
    p.wait_for_function('()=>window.castingCanvas?.width>1')
    print('GPU',p.evaluate("""()=>{
      const gl=castingCanvas.getContext('webgl2');
      return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL);
    }"""))
    for w,h in [(390,844),(1366,768)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.wait_for_timeout(550)
        frames, response = p.evaluate("""async ()=>{
          const tick=()=>new Promise(requestAnimationFrame);
          const frames=[], response=[];
          const click=b=>{
            const start=performance.now();
            b.click();
            response.push(performance.now()-start);
          };
          for(const b of ingredients.children) {click(b);await tick()}
          for(const [button,duration] of [[process,1550],[gravel,1130],[process,1740],[process,2200],[process,960]]) {
            // Tua nhanh kết thúc bằng timer, rAF cuối có thể chạy trước timer.
            if (duration===960) {
              const limit=performance.now()+1000;
              while (cement.dataset.step==='curing' && performance.now()<limit) await tick();
              if (cement.dataset.step!=='hard') throw Error(cement.dataset.step);
            }
            const base=await tick();
            let last=base;
            click(button);
            do {
              const now=await tick();
              frames.push(now-last);
              last=now;
            } while(last-base<duration);
          }
          if (cement.dataset.step!=='base') throw Error(cement.dataset.step);
          return [frames,response];
        }""")
        latency(f'{w} × {h} · trộn, thêm sỏi, đổ, đóng rắn và tháo khuôn', frames, response)
        p.reload()
        p.wait_for_function('()=>window.castingCanvas?.width>1')
    p.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--chromium")
    parser.add_argument("--cement", action="store_true", help="Chỉ đo nhà máy và bàn đúc bệ")
    args = parser.parse_args()
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=BUILD)) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=args.chromium)
            url = f"http://127.0.0.1:{server.server_port}/Pottery/"
            if not args.cement:
                measure_sill(browser, url)
                measure_glass(browser, url)
                measure(browser, url)
                measure_clay(browser, url)
                measure_kiln(browser, url)
            measure_belt(browser,url)
            measure_factory(browser, url)
            measure_casting(browser, url)
            browser.close()
        server.shutdown()
