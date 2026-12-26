"""Kiểm tra cảnh 01, gián đoạn, nháp v1 và đường dự phòng trên bản build."""
import argparse
import json
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread

from playwright.sync_api import sync_playwright

from glass import glass, glass_width, prepare, step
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
    p.evaluate("document.querySelector('#continue').click()")
    assert glass(p)['step']=='select'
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


def batch(p, url):
    # Điều khiển đồng hồ để ngắt đúng lúc cối nghiêng, kể cả trên GPU chậm.
    p.goto(url+'#thuy-tinh')
    canvas(p)
    p.evaluate("""async ()=>{
      const {getRenderer}=await import('./scene.js');
      const renderer=getRenderer('glassCanvas'), draw=renderer.render.bind(renderer);
      window.ms=1000;
      window.addEventListener('pointerdown',e=>window.pointer=e.pointerId);
      performance.now=()=>ms;
      renderer.render=(scene,camera)=>{
        window.flow=[];
        scene.children.forEach(obj=>{
          if (obj.isInstancedMesh && obj.visible && !obj.frustumCulled) {
            const m=obj.instanceMatrix.array;
            const position=i=>Array.from(m.slice(i*16+12,i*16+15));
            if (obj.count) flow.push([position(0),position(obj.count-1)]);
          }
        });
        draw(scene,camera);
      };
    }""")

    def tick(ms):
        p.evaluate("""async d=>{
          ms+=d;
          await new Promise(requestAnimationFrame);
          await new Promise(requestAnimationFrame);
        }""",ms)

    def drag():
        rect = p.locator('#glassCanvas').bounding_box()
        x,y = rect['x']+rect['width']/2,rect['y']+rect['height']*.42
        p.mouse.move(x,y)
        p.mouse.down()
        p.mouse.move(x,y+98)

    for i in [2,0,1]:
        p.press(f'[data-item="{i}"]','Space')
    p.press('#continue','Enter')
    p.evaluate("document.querySelector('#continue').click()")
    assert p.is_disabled('#continue') and glass(p)['step']=='grind'
    tick(1500)
    assert p.is_enabled('#continue')
    stage = p.locator('#glassCanvas')
    idle = stage.screenshot()
    for event in ['blur','book','hidden','capture']:
        drag()
        assert stage.screenshot()!=idle and not p.evaluate('flow')
        if event=='book':
            p.evaluate("document.querySelector('#glassworks .book').click()")
            p.wait_for_selector('#handbook[open]')
            p.keyboard.press('Escape')
            p.wait_for_selector('#handbook',state='hidden')
        elif event=='hidden':
            p.evaluate("""()=>{
              Object.defineProperty(document,'hidden',{value:true,configurable:true});
              document.dispatchEvent(new Event('visibilitychange'));
              delete document.hidden;
              document.dispatchEvent(new Event('visibilitychange'));
            }""")
        elif event=='capture':
            p.evaluate('scene.releasePointerCapture(window.pointer)')
            p.mouse.move(6,6)
        else:
            p.evaluate("window.dispatchEvent(new Event('blur'))")
        p.mouse.up()
        assert glass(p)['step']=='grind' and stage.screenshot()==idle,event

    p.press('#turnGlass','Space')
    assert stage.screenshot()!=idle
    p.press('#continue','Enter')
    tick(900)
    streams = p.evaluate('flow')
    assert len(streams)==3 and p.is_disabled('#continue')
    # Dòng từ trái, giữa, phải phải bắt đầu ở cối tương ứng dù lấy đá vôi trước.
    for i,((x,y,z),(u,v,w)) in enumerate(streams):
        assert abs(x-(i-1)*1.87)<.45 and y>2,streams
        assert (u*u+(w-1.58)**2)<.7**2 and .3<v<1.3,streams
    p.click('#glassBack')
    assert not p.evaluate('flow') and glass(p)['step']=='grind'
    p.click('#turnGlass')
    assert stage.screenshot()==idle
    drag()
    p.mouse.move(40,820)
    p.mouse.up()
    step(p,'mix')
    tick(480)
    assert len(p.evaluate('flow'))==3
    p.evaluate("document.querySelector('#glassworks .book').click()")
    tick(2500)
    assert p.is_disabled('#continue')
    p.keyboard.press('Escape')
    p.wait_for_selector('#glassworks:not(.glassPaused)')
    tick(1800)
    assert p.is_enabled('#continue') and not p.evaluate('flow')
    mixed = stage.screenshot()
    p.reload()
    canvas(p)
    assert stage.screenshot()==mixed
    p.click('#glassBack')
    drag()
    p.evaluate("glassCanvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()")
    p.wait_for_selector('#glassMode:text("2D")')
    p.mouse.up()
    assert glass(p)['step']=='grind'
    p.click('#continue')
    p.wait_for_selector('#continue[aria-disabled=false]')
    assert glass(p)['step']=='mix' and not p.locator('#scene .stream:visible').count()
    p.click('#glassBack')
    p.click('#glassBack')
    p.reload()
    canvas(p)
    before = glass(p)
    p.evaluate("""async ()=>{
      const {getRenderer}=await import('./scene.js');
      getRenderer('glassCanvas').render=()=>{throw Error('Lỗi vẽ thử')};
    }""")
    p.click('#turnGlass')
    p.wait_for_selector('#glassMode:text("2D")')
    assert glass(p)==before and p.is_enabled('#continue')
    print('Ngắt khi nghiêng, khóa phối sớm, ba dòng bột, quay lại, mất WebGL2 và lỗi vẽ muộn đạt')


def furnace(p):
    saved = json.loads((ROOT/'tests/phase3.json').read_text())
    old = json.loads(saved['silicate.glass'])
    old.update(step='mix',air=0)
    saved['silicate.glass'] = json.dumps(old)
    p.evaluate("d=>Object.assign(localStorage,d)",saved)
    p.reload()
    canvas(p)
    step(p,'mix')
    # Đo lưới đã vẽ và chiếu tâm bọt sang tọa độ chạm, không dựa vào nút CO₂.
    p.evaluate("""async ()=>{
      const {getRenderer}=await import('./scene.js');
      const renderer=getRenderer('glassCanvas'), render=renderer.render.bind(renderer);
      window.ms=1000;
      performance.now=()=>ms;
      renderer.render=(scene,camera)=>{
        render(scene,camera);
        const film=[];
        let pool;
        scene.traverse(obj=>{
          if (obj.geometry?.type==='RingGeometry') pool=obj;
          if (obj.geometry?.type==='SphereGeometry' && obj.material.isShaderMaterial) film.push(obj);
        });
        if (!pool) return;
        const box=glassCanvas.getBoundingClientRect();
        const p=pool.geometry.attributes.position;
        const levels=[];
        for (let i=0;i<p.count;i++) levels.push(p.getY(i));
        window.reading={
          room:scene.children.filter(o=>o.isLight&&!o.isPointLight).map(o=>o.intensity),
          fire:scene.children.find(o=>o.isPointLight).intensity,
          height:pool.position.y, ripple:Math.max(...levels)-Math.min(...levels),
          bubbles:film.map(o=>{
            const pt=o.getWorldPosition(o.position.clone()).project(camera);
            return {x:box.x+(1+pt.x)*box.width/2,y:box.y+(1-pt.y)*box.height/2,
              height:o.position.y,r:Math.hypot(o.position.x,o.position.z)+o.scale.x,
              visible:o.parent.visible&&o.visible,size:o.scale.x};
          })
        };
      };
    }""")

    def tick(ms):
        return p.evaluate("""async d=>{
          ms+=d;
          await new Promise(requestAnimationFrame);
          await new Promise(requestAnimationFrame);
          return reading;
        }""",ms)

    p.press('#continue','Enter')
    cold = tick(0)
    assert cold['fire']==0 and not any(b['visible'] for b in cold['bubbles'])
    p.click('#powerUp')
    warm = tick(810)
    assert p.is_disabled('#turnGlass') and p.is_disabled('#continue')
    p.evaluate("""()=>{
      Object.defineProperty(document,'hidden',{value:true,configurable:true});
      document.dispatchEvent(new Event('visibilitychange'));
    }""")
    assert tick(4200)==warm and glass(p)['thermal']=='changing'
    p.evaluate('delete document.hidden; document.dispatchEvent(new Event("visibilitychange"))')
    assert p.is_disabled('#continue')
    hot = tick(610)
    assert p.is_enabled('#turnGlass') and p.is_enabled('#continue')
    assert 0<warm['fire']<hot['fire']
    assert all(b['r']<1.58 for b in hot['bubbles'])
    later = tick(360)
    assert any(a['height']<0<b['height'] for a,b in zip(hot['bubbles'],later['bubbles']))
    p.press('#turnGlass','Space')
    side = tick(0)
    assert side['bubbles']!=later['bubbles']
    p.mouse.click(135,120)
    step(p,'heat')
    target = max((b for b in side['bubbles'] if b['visible'] and b['height']>.27),key=lambda b:b['size'])
    p.touchscreen.tap(target['x'],target['y'])
    step(p,'gas')
    assert 'K₂' not in p.inner_text('#glassworks')
    p.click('#continue')
    p.press('#powerDown','Space')
    cool = tick(1500)
    assert cold['room']==warm['room']==hot['room']==cool['room']
    assert 0<cool['fire']<hot['fire'] and cool['height']<hot['height']
    assert cool['ripple']<hot['ripple'] and not any(b['visible'] for b in cool['bubbles'])
    p.click('#continue')
    step(p,'soft')
    assert '700–1.200 °C' in p.inner_text('#temperature')
    p.click('#glassBack')
    p.click('#glassBack')
    p.click('#glassBack')
    p.press('#continue','Enter')
    step(p,'gas')
    p.click('#glassBack')
    p.click('#powerDown')
    p.click('#powerUp')
    assert tick(420)['fire']<hot['fire']
    p.reload()
    canvas(p)
    p.wait_for_selector('#bubble')
    assert glass(p)['thermal']=='ready'
    # Lỗi khung sau khi đang hạ nhiệt. Không tự chốt mốc hoặc thay lọ cũ.
    p.evaluate("""async ()=>{
      const {getRenderer}=await import('./scene.js');
      const next=document.querySelector('#continue');
      next.click(); next.click();
      performance.now=()=>100;
      powerDown.click();
      getRenderer('glassCanvas').render=()=>{throw Error('Lỗi trong khi ủ')};
    }""")
    p.wait_for_selector('#glassMode:text("2D")')
    assert glass(p)['thermal']=='changing' and p.is_disabled('#continue')
    p.evaluate('performance.now=()=>1700')
    p.wait_for_selector('#continue:enabled')
    assert 'độ nhớt' in p.inner_text('#lesson') and glass(p)['product']==old['product']
    p.emulate_media(reduced_motion='reduce')
    p.click('#glassBack')
    p.click('#glassBack')
    p.locator('#scene .gas:visible').last.tap()
    step(p,'gas')
    assert stored(p)['silicate.pottery']==saved['silicate.pottery']
    print('Lưới nóng chảy, sáng phòng, bọt nổi, chạm 3D và 2D, ẩn, tải lại và lỗi vẽ khi ủ đạt')


def blowing(p):
    p.emulate_media(reduced_motion='no-preference')
    draft = json.loads((ROOT/'tests/phase3.json').read_text())
    old = json.loads(draft['silicate.glass'])
    old.update(step='blow',air=0)
    p.evaluate("d=>localStorage.setItem('silicate.glass',JSON.stringify(d))",old)
    p.reload()
    canvas(p)
    # Không phụ thuộc tốc độ GPU. Đọc dữ liệu ngay trên lưới được gửi tới renderer.
    p.evaluate("""async ()=>{
      const {getRenderer}=await import('./scene.js');
      const r=getRenderer('glassCanvas'), draw=r.render.bind(r);
      window.ms=performance.now();
      performance.now=()=>ms;
      r.render=(scene,camera)=>{
        draw(scene,camera);
        scene.traverse(m=>{
          if (!m.material?.uniforms?.heat) return;
          const vase=m.parent;
          window.sample={heat:m.material.uniforms.heat.value,
            air:(m.morphTargetInfluences?.[0] ?? 0)*100,
            angle:vase.rotation.z,
            flowers:vase.children.some(o=>o.isGroup && o.visible),
            water:vase.children.find(o=>o.geometry?.type==='TorusGeometry')?.material.opacity};
        });
      };
    }""")

    def tick(dt):
        return p.evaluate("""async dt=>{
          ms+=dt;
          await new Promise(requestAnimationFrame);
          await new Promise(requestAnimationFrame);
          return sample;
        }""",dt)

    p.click('[data-air="22"]')
    middle = tick(280)
    assert 0<middle['air']<22 and middle['heat']>0, middle
    assert glass(p)['product']==old['product']
    assert tick(320)['air']==22
    p.press('#continue','Enter')
    hot = tick(100)
    assert hot['angle']>0 and hot['heat']>0 and not hot['flowers'] and not hot['water']
    assert glass(p)['product']==dict(air=22,finished=True)
    p.evaluate("document.querySelector('#glassworks .book').click()")
    p.wait_for_selector('#handbook[open]')
    assert tick(3000)==hot
    p.keyboard.press('Escape')
    p.wait_for_selector('#glassworks[data-step=saved]:not(.glassPaused)')
    cold = tick(650)
    assert cold['angle']==cold['heat']==0 and cold['water']>0 and not cold['flowers'], cold
    assert tick(400)['flowers']
    p.click('#again')
    p.reload()
    canvas(p)
    # Mất ngữ cảnh khi đang giữ vẫn cho phép hủy nhịp và thổi lại.
    p.focus('#blow')
    p.keyboard.down('Space')
    p.evaluate("glassCanvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()")
    p.wait_for_selector('#scene #vase')
    p.keyboard.press('Escape')
    p.keyboard.up('Space')
    step(p,'blow')
    assert p.inner_text('#airValue')=='0%' and glass(p)['product']['air']==22
    p.reload()
    canvas(p)
    # Lỗi vẽ ngay sau khi tự thổi. Không thay sản phẩm cho tới khi xác nhận.
    p.evaluate("""async ()=>{
      const {getRenderer}=await import('./scene.js');
      getRenderer('glassCanvas').render=()=>{throw Error('Lỗi khi thổi')};
      document.querySelector('[data-air="92"]').click();
    }""")
    p.wait_for_selector('#scene #vase')
    p.wait_for_selector('#airValue:text("92%")')
    assert glass(p)['step']=='review' and glass(p)['product']['air']==22
    p.click('#continue')
    p.wait_for_selector('#scene #stems[transform="translate(0 0)"]')
    assert glass(p)['product']['air']==92
    print('Tự thổi, nguội, cắm hoa, mở sổ, mất WebGL khi giữ và lỗi vẽ khi thổi đạt')


def bottles(p):
    # Đối chiếu với biên dạng lưới thật, kể cả hai đầu dải hơi hợp lệ.
    error = p.evaluate("""async ()=>{
      const {bottle}=await import('./models.js');
      const {bouquet}=await import('./studio.js');
      const pipe=bottle(0,true), skin=pipe.children[0];
      const lip=skin.geometry.parameters.points.length-1;
      const tip=pipe.position.clone();
      let previous=0;
      for(let air=0;air<=100;air++){
        pipe.userData.inflate(air);
        // Đỉnh trong cùng của vành phải nằm trong vòng đầu ống (R=.159, r=.068).
        skin.getVertexPosition(lip,tip);
        skin.localToWorld(tip);
        if(Math.hypot(Math.hypot(tip.x,tip.z)-.159,tip.y)>.068) return [air,'cổ rời ống'];
        // Cộng thể tích các đoạn nón cụt từ chân tới cổ sau khi biến dạng.
        let volume=0, r=0, y=0;
        for (let j=0;j<=lip;j++) {
          skin.getVertexPosition(j,tip);
          skin.localToWorld(tip);
          const next=Math.hypot(tip.x,tip.z);
          volume+=Math.PI*(tip.y-y)*(r*r+r*next+next*next)/3;
          r=next; y=tip.y;
        }
        if (!(volume>previous)) return [air,'thể tích không tăng',previous,volume];
        previous=volume;
        if (!air) continue;
        const vase=bottle(air);
        bouquet(vase);
        const [inside,water,line,outside]=vase.children;
        const wall=inside.geometry.parameters.points.slice().reverse();
        const floor=wall[0].y;
        if(floor<=0 || outside.geometry.parameters.points.at(-1).distanceTo(wall.at(-1))>1e-6)
          return [air,'đáy hoặc vành hở'];
        const stems=vase.children.filter(m=>m.geometry?.type==='TubeGeometry');
        if(!stems.length) return [air,'thiếu cành'];
        // Dùng bán kính nội tiếp tại cao độ của từng đỉnh để tính cả khe giữa các lát.
        const inset=Math.cos(Math.PI/inside.geometry.parameters.segments);
        for(const m of [water,line,...stems]){
          const pos=m.geometry.attributes.position;
          for(let i=0;i<pos.count;i++){
            const y=pos.getY(i)+m.position.y;
            if(y>wall.at(-1).y && stems.includes(m)) continue;
            if(y<floor || y>wall.at(-1).y) return [air,m.geometry.type,'cao độ',y];
            const j=wall.findIndex((p,i)=>i>1 && p.y>=y);
            const a=wall[j-1], b=wall[j];
            const limit=a.x+(b.x-a.x)*(y-a.y)/(b.y-a.y);
            if(Math.hypot(pos.getX(i)+m.position.x,pos.getZ(i)+m.position.z)>limit*inset)
              return [air,m.geometry.type,'xuyên thành',y];
          }
        }
      }
    }""")
    assert not error,error

    def glint(width):
        # Chỉ lấy vệt cửa sáng ở nửa trái thân, tránh so cả nền khi máy quay đổi góc.
        return p.evaluate("""width=>{
          const c=glassCanvas, gl=c.getContext('webgl2');
          const w=Math.floor(width*.4), h=Math.floor(c.height*.06);
          const pixels=new Uint8Array(w*h*4);
          gl.readPixels(Math.floor(c.width/2)-w,Math.floor(c.height*.33),
                        w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
          let count=0, sum=0;
          for(let i=0;i<w*h;i++){
            if(pixels[i*4]>225 && pixels[i*4+1]>225 && pixels[i*4+2]>210){
              count++;
              sum+=i%w;
            }
          }
          return count ? (w-sum/count)/width : null;
        }""",width)

    p.set_viewport_size(dict(width=390,height=844))
    draft = json.loads((ROOT/'tests/phase3.json').read_text())
    saved = json.loads(draft['silicate.glass'])
    widths = []
    for air in (22,92):
        saved['air'] = saved['product']['air'] = air
        p.evaluate("d=>localStorage.setItem('silicate.glass',JSON.stringify(d))",saved)
        p.reload()
        canvas(p)
        step(p,'saved')
        assert glass(p)==saved
        width = glass_width(p)
        widths.append(width)
        front = glint(width)
        p.press('#turnGlass','Enter')
        side = glint(width)
        assert front and side and .04 < front-side < .2, (air,width,front,side)
        p.press('#turnGlass','Space')
        assert abs(glint(width)-front)<.005 and glass(p)==saved
        print('Hơi, bề ngang, vị trí tương đối của vệt cửa ở hai góc',air,width,front,side)
    assert widths[1]>widths[0]*1.45,widths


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
    p = browser.new_page(viewport=dict(width=390,height=844))
    issues = []
    p.on('pageerror',lambda error:issues.append(str(error)))
    p.set_default_timeout(14000)
    batch(p,url)
    assert not issues,issues
    p.close()
    p = browser.new_page(viewport=dict(width=390,height=844),has_touch=True)
    p.on('pageerror',lambda error:issues.append(str(error)))
    p.set_default_timeout(14000)
    p.goto(url+'#thuy-tinh')
    furnace(p)
    blowing(p)
    assert not issues,issues
    p.close()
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
        p.wait_for_selector('#glassCanvas,#scene > svg')
        for formula in ['SiO₂','Na₂CO₃','CaCO₃']:
            assert p.inner_text('#glassworks').count(formula)==1
        if mode=='3d':
            operate(p)
            bottles(p)
            recover(p)
        else:
            p.wait_for_selector('#glassMode:text("2D")')
            # Chạm vào phần bột phủ lên giữa khay, rồi trả bằng phím.
            tray = p.locator('[data-tray="1"] ellipse').last.bounding_box()
            p.touchscreen.tap(tray['x']+tray['width']/2,tray['y']+tray['height']/2)
            assert glass(p)['items']==[1]
            p.press('[data-item="1"]','Space')
            assert glass(p)['items']==[] and p.is_disabled('#continue')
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
