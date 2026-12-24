"""Kiểm tra bản build tại /Pottery/ trên máy chủ tạm, không cần mạng."""
import argparse
import glass
import cement
import journey
import lesson
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
BUILD = ROOT / "dist"
KEY = 'silicate.pottery'


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def draft(p):
    return p.evaluate("key => JSON.parse(localStorage.getItem(key))", KEY)


def point(p, x, y):
    box = p.locator('#paint').bounding_box()
    return (box['x'] + box['width']*x/400, box['y'] + box['height']*y/400)


def pixel(p, x, y):
    return p.locator('#paint').evaluate("""(canvas, [x,y]) => {
      const k = canvas.width / 400;
      return Array.from(canvas.getContext('2d').getImageData(x*k, y*k, 1, 1).data);
    }""", [x, y])


def tool(p, name):
    p.click('#more')
    p.click(f'[data-tool="{name}"]')


def step(p, name):
    p.wait_for_selector(f'#pottery[data-step="{name}"]', timeout=4000)


def to_draw(p):
    step(p, 'water')
    for _ in range(9):
        p.click('#next')
    step(p, 'draw')
    p.wait_for_selector('#paintCanvas, #paintMode:visible')


def layout(p):
    for w, h in [(320,568), (360,800), (430,932), (568,320), (844,390),
                 (1366,768), (1920,1080), (390,844)]:
        p.set_viewport_size(dict(width=w, height=h))
        p.evaluate('localStorage.clear()')
        p.reload()
        p.evaluate('document.fonts.ready')
        step(p, 'water')
        # Đo ngay trong lượt xử lý để thấy cả bước khô và nung khi giảm chuyển động.
        issue = p.evaluate("""async () => {
          const $ = s => document.querySelector(s);
          for (let i=0; i<18; i++) {
            const name = $('#pottery').dataset.step;
            if (name==='draw') $('#more').click();
            for (const b of document.querySelectorAll('button')) {
              const r=b.getBoundingClientRect();
              if (r.width && (r.width<48 || r.height<48 || r.left<0 || r.right>innerWidth ||
                  r.top<0 || r.bottom>innerHeight)) return [name,b.outerHTML,r.toJSON()];
            }
            const root=document.documentElement;
            if (root.scrollWidth>innerWidth || root.scrollHeight>innerHeight)
              return [name,root.scrollWidth,root.scrollHeight];
            if (name==='done') return null;
            if (name==='firing') {
              $('#kilnAction').click();
              $('#moreAir').click();
              const until=async test=>{
                const deadline=performance.now()+8000;
                while (!test()) {
                  if (performance.now()>deadline) throw Error($('#heatLabel').textContent);
                  await new Promise(requestAnimationFrame);
                }
              };
              await until(()=>!$('#kilnAction').disabled);
              $('#kilnAction').click();
              await until(()=>$('#pottery').dataset.step==='fired');
            } else $(name==='draw' ? '#glaze' : '#next').click();
          }
          return 'Không tới thành phẩm';
        }""")
        assert issue is None, (w,h,issue)
        p.evaluate('localStorage.clear()')
        p.reload()
    to_draw(p)
    p.click('#more')
    p.keyboard.press('Escape')
    assert p.locator('#tools').is_hidden()
    print('Bố cục và vùng bấm toàn xưởng ở 8 kích thước đạt')


def mouse(p):
    p.set_viewport_size(dict(width=1366, height=768))
    p.mouse.click(*point(p, 200, 35))
    p.mouse.click(*point(p, 200, 346))
    assert p.locator('#undo').is_disabled()
    for i, color in enumerate(['Lam', 'Ngọc', 'San hô', 'Vàng']):
        p.get_by_role('button', name=color, exact=True).click()
        p.mouse.click(*point(p, 120 + 50*i, 110))
        assert draft(p)['actions'][-1]['color'] == i
        x,y = draft(p)['actions'][-1]['paths'][0]
        # Điểm trên lớp màu chênh nhẹ với hình chiếu của nó trên màn hình.
        assert abs(x/10-(120+50*i))<4 and abs(y/10-110)<4
        assert pixel(p, x/10, y/10)[3] == 255
    tool(p, 'broad')
    p.mouse.move(*point(p, 160, 175))
    p.mouse.down()
    p.mouse.move(*point(p, 5, 175), steps=12)
    p.mouse.move(*point(p, 5, 255))
    p.mouse.move(*point(p, 160, 255), steps=12)
    p.mouse.up()
    assert len(draft(p)['actions'][-1]['paths']) == 2
    assert pixel(p, 40, 175)[3] == pixel(p, 105, 214)[3] == 0
    assert pixel(p, 120, 180)[3] == 255
    tool(p, 'erase')
    p.mouse.click(*point(p, 120, 175))
    assert pixel(p, 120, 175)[3] == 0
    p.reload()
    p.wait_for_function("() => !document.querySelector('#undo').disabled")
    assert pixel(p, 120, 175)[3] == 0
    p.click('#undo')
    assert pixel(p, 120, 175)[3] == 255
    p.click('#undo')
    assert pixel(p, 120, 175)[3] == 0
    for name in ['lotus', 'leaf', 'wave']:
        tool(p, name)
        p.focus('#paint')
        p.keyboard.press('Enter')
        assert draft(p)['actions'][-1] == dict(tool=name, color=3, paths=[[2000,1830]])
        assert p.locator('#paint').evaluate("""c => {
          const k=c.width/400;
          return c.getContext('2d').getImageData(173*k,160*k,60*k,60*k).data.some(v=>v);
        }""")
        p.click('#undo')
    tool(p, 'fine')
    p.focus('#paint')
    p.keyboard.press('ArrowDown')
    p.keyboard.press('Space')
    assert pixel(p, 200, 193)[3] == 255
    p.click('#sound')
    assert draft(p)['sound']
    p.click('#sound')
    assert not draft(p)['sound']
    p.dblclick('#glaze')
    step(p, 'glaze')
    p.click('#next')
    assert p.is_visible('#edit')
    for target in ['draw','shape','smooth','clean','knead','water']:
        p.click('#back')
        step(p, target)
    p.click('#back')
    p.click('[value=keep]')
    assert len(draft(p)['actions']) == 5
    p.click('#back')
    p.click('[value=reset]')
    p.wait_for_function("() => document.querySelector('#undo').disabled")
    assert draft(p)['actions'] == []
    print('Chuột, bàn phím, màu, dấu, biên, tẩy, hoàn tác, nhấn đúp và hộp thoại đạt')


def touch(p):
    cdp = p.context.new_cdp_session(p)

    def send(kind, *coords):
        points = [dict(x=x, y=y, id=i) for i, (x, y) in enumerate(coords)]
        cdp.send('Input.dispatchTouchEvent', dict(type='touch'+kind, touchPoints=points))

    a, b, c = [point(p, x, 180) for x in (120, 150, 230)]
    send('Start', a)
    send('Start', a, c)
    send('Move', b, c)
    send('Cancel')
    assert len(draft(p)['actions']) == 1
    assert pixel(p, 130, 180)[3] and not pixel(p, 230, 180)[3]
    for event in ['blur', 'lostpointercapture', 'visibilitychange']:
        send('Start', a)
        send('Move', b)
        p.evaluate("""name => {
            if (name==='lostpointercapture') {
                document.querySelector('#paint').releasePointerCapture(window.pointer);
            } else (name==='blur'?window:document).dispatchEvent(new Event(name));
        }""", event)
        send('Move', c)
        send('End')
        assert not pixel(p, 230, 180)[3], event
    assert len(draft(p)['actions']) == 4
    # Cho phép mất focus thật khi mở tab mới trong Chromium headless.
    cdp.send('Emulation.setFocusEmulationEnabled', {'enabled': False})
    send('Start', a)
    send('Move', b)
    other = p.context.new_page()
    other.bring_to_front()
    p.wait_for_function("() => JSON.parse(localStorage.getItem('silicate.pottery')).actions.length === 5")
    other.close()
    p.bring_to_front()
    p.wait_for_function("document.visibilityState === 'visible' && document.hasFocus()")
    send('End')
    p.tap('#undo')
    assert len(draft(p)['actions']) == 4
    p.tap('#more')
    p.tap('[data-tool=lotus]')
    p.touchscreen.tap(*point(p, 200, 183))
    assert len(draft(p)['actions']) == 5
    button = p.locator('#glaze').bounding_box()
    for _ in range(2):
        p.touchscreen.tap(button['x'] + button['width']/2, button['y'] + button['height']/2)
    original = draft(p)
    assert original['step'] == 'glaze'
    p.wait_for_timeout(300)
    p.tap('#next')
    original = draft(p)
    assert original['step'] == 'preview'
    for w, h in [(844,390), (390,844)]:
        p.set_viewport_size(dict(width=w, height=h))
        p.wait_for_function("""() => {
          const c = document.querySelector('#paint');
          return c.width===800 && c.height===800 && c.getBoundingClientRect().width>0;
        }""")
        assert pixel(p, 130, 180)[3] and draft(p) == original
    p.reload()
    p.wait_for_selector('#edit')
    p.tap('#edit')
    assert draft(p)['actions'] == original['actions']
    p.tap('#undo')
    assert len(draft(p)['actions']) == 4
    assert p.evaluate('scrollY') == 0
    print('Hai ngón, ngắt cử chỉ, đổi hướng, tải lại và sửa sau men đạt')

    p.evaluate('localStorage.clear()')
    p.reload()
    step(p, 'water')
    p.touchscreen.tap(*point(p,250,72))
    for _ in range(3):
        send('Start', point(p,110,170))
        send('Move', point(p,220,235))
        send('End')
    step(p, 'clean')
    for x,y in [(112,216),(209,263),(275,189)]:
        p.touchscreen.tap(*point(p,x,y))
    step(p, 'smooth')
    p.tap('#next')
    step(p, 'shape')
    send('Start', point(p,233,120))
    send('Move', point(p,111,120))
    p.wait_for_timeout(150)
    send('Cancel')
    assert draft(p)['shape'] == 'tapered'
    send('Start', point(p,233,120))
    send('Move', point(p,111,120))
    p.wait_for_timeout(150)
    send('End')
    assert draft(p)['shape'] == 'round'
    p.wait_for_timeout(300)
    p.tap('#next')
    step(p, 'draw')
    p.tap('#more')
    p.tap('[data-tool=lotus]')
    p.touchscreen.tap(*point(p,200,188))
    p.tap('#glaze')
    step(p, 'glaze')
    send('Start', point(p,150,78))
    send('Move', point(p,163,255))
    p.wait_for_timeout(150)
    send('End')
    step(p, 'preview')
    p.wait_for_timeout(300)
    journey.pottery_button(p, 'Nung chậu').tap()
    journey.operate(p, 'tap')
    step(p, 'fired')
    send('Start', point(p,286,194))
    send('Move', point(p,172,180))
    p.wait_for_timeout(150)
    send('End')
    step(p, 'inspect')
    p.wait_for_timeout(300)
    p.tap('#next')
    step(p, 'done')
    assert draft(p)['product']['actions'][0]['tool'] == 'lotus'
    print('Cảm ứng mô phỏng từ thêm nước đến kéo kính lúp, lưu chậu đạt')


def storage(p):
    p.evaluate("key => localStorage.setItem(key,'{')", KEY)
    p.reload()
    p.wait_for_selector('#notice')
    assert p.is_disabled('#undo')
    p.add_init_script("""Object.defineProperty(window,'localStorage',{get(){throw new Error('locked')}})""")
    p.reload()
    p.wait_for_selector('#notice')
    to_draw(p)
    p.mouse.click(*point(p, 200, 200))
    assert pixel(p, 200, 200)[3] and 'tab' in p.text_content('#notice')
    p.click('#undo')
    assert not pixel(p, 200, 200)[3]
    p.click('#glaze')
    for target, label in [('preview','Phủ tự động'),('fired','Nung chậu'),
                          ('inspect','Soi tự động'),('done','Lưu cho góc xanh')]:
        journey.pottery_button(p,label).click()
        if target == 'fired':
            journey.operate(p)
        step(p, target)
        if target == 'inspect':
            assert 'Hình vẽ mẫu' in p.inner_text('#section')
    assert 'tab' in p.inner_text('#hint')
    print('Nháp hỏng, chậu trơn và lưu trữ bị chặn đạt')


def drag(p, start, end):
    p.mouse.move(*point(p, *start))
    p.mouse.down()
    p.mouse.move(*point(p, *end), steps=6)
    p.mouse.up()


def phase2(p):
    old = json.loads((ROOT/'tests/phase1.json').read_text())
    for saved in ['draw', 'preview']:
        old['step'] = saved
        p.evaluate("d => localStorage.setItem('silicate.pottery',JSON.stringify(d))", old)
        p.reload()
        step(p, saved)
        assert pixel(p,76,180)[3]
        if saved == 'preview':
            p.click('#edit')
        p.click('#back')
        step(p, 'shape')
        p.click('[data-shape=round]')
        assert draft(p)['version'] == 2 and draft(p)['product'] is None
        assert draft(p)['actions'] == old['actions']
        assert pixel(p,33,180)[3] and not pixel(p,17,180)[3]
        p.reload()
        step(p, 'shape')
        assert pixel(p,33,180)[3]
        drag(p, (122,172), (260,172))
        assert draft(p)['shape'] == 'tapered'
        assert pixel(p,76,180)[3] and not pixel(p,33,180)[3]
        p.click('#next')
        step(p, 'draw')
        assert draft(p)['actions'] == old['actions']
    print('Hai nháp v1, chiếu nét sát biên sang dáng tròn và trở về dáng loe đạt')

    p.evaluate('localStorage.clear()')
    p.reload()
    p.dblclick('#next')
    step(p, 'knead')
    assert draft(p)['kneads'] == 0
    for _ in range(3):
        drag(p, (145,200), (240,246))
    step(p, 'clean')
    p.mouse.click(*point(p,275,189))
    p.reload()
    step(p, 'clean')
    assert draft(p)['stones'] == [0,1]
    drag(p, (209,263), (379,100))
    assert draft(p)['stones'] == [0]
    p.click('#next')
    step(p, 'smooth')
    p.click('#next')
    step(p, 'shape')
    drag(p, (231,167), (132,170))
    assert draft(p)['shape'] == 'round'
    p.click('#next')
    step(p, 'draw')
    tool(p, 'broad')
    drag(p, (32,180), (160,180))
    assert pixel(p,33,180)[3] and not pixel(p,18,180)[3]
    tool(p, 'lotus')
    p.mouse.click(*point(p,200,200))
    art = draft(p)['actions']
    p.click('#back')
    p.click('[data-shape=tapered]')
    assert pixel(p,76,180)[3] and not pixel(p,33,180)[3]
    p.click('[data-shape=round]')
    p.click('#next')
    step(p, 'draw')
    p.click('#glaze')
    p.mouse.move(*point(p,150,100))
    p.mouse.down()
    p.mouse.move(*point(p,160,245))
    p.evaluate("window.dispatchEvent(new Event('blur'))")
    p.mouse.up()
    step(p, 'glaze')
    drag(p, (156,104), (160,264))
    step(p, 'preview')
    assert p.is_visible('#paintCanvas') or p.is_visible('#shine')
    p.reload()
    step(p, 'preview')
    assert draft(p)['actions'] == art
    p.click('#edit')
    p.click('#glaze')
    p.click('#next')
    p.emulate_media(reduced_motion='no-preference')
    journey.pottery_button(p, 'Nung chậu').click()
    step(p, 'firing')
    assert p.inner_text('#heatLabel') == 'Chưa nhóm lửa'
    p.reload()
    journey.operate(p)
    step(p, 'fired')
    p.click('#back')
    journey.pottery_button(p, 'Nung chậu').click()
    journey.operate(p)
    step(p, 'fired')
    assert draft(p)['product'] is None
    p.click('#next')
    step(p, 'inspect')
    assert 'Men gốm là lớp thủy tinh mỏng phủ trên thân gốm.' == p.inner_text('#hint')
    for label in ['Men trong','Hình vẽ dưới men','Thân gốm']:
        assert label in p.inner_text('#section')
    before = p.locator('#lens').bounding_box()
    drag(p, (200,160), (332,250))
    assert p.locator('#lens').bounding_box()['x'] > before['x']
    p.reload()
    step(p, 'inspect')
    assert pixel(p,33,180)[3] and draft(p)['actions'] == art
    p.click('#next')
    step(p, 'done')
    p.reload()
    step(p, 'done')
    result = dict(shape='round', actions=art, glazed=True, fired=True)
    assert draft(p)['product'] == result
    p.click('#next')
    p.click('[value=reset]')
    step(p, 'water')
    p.emulate_media(reduced_motion='reduce')
    to_draw(p)
    p.mouse.click(*point(p,54,100))
    assert draft(p)['actions'] != art and draft(p)['product'] == result
    for target, button in [('glaze','#glaze'), ('preview','#next'), ('fired','#next')]:
        p.focus(button)
        p.keyboard.press('Enter')
        if target == 'fired':
            journey.operate(p, 'press')
        step(p,target)
    drag(p, (285,196), (130,195))
    step(p, 'inspect')
    assert draft(p)['product'] == result
    p.click('#next')
    step(p, 'done')
    assert draft(p)['product']['shape'] == 'tapered'
    assert draft(p)['product']['actions'] == draft(p)['actions']
    print('Nhào, nhặt sạn, tạo hình, vẽ, vuốt men, chỉnh gió, nung, soi, lưu và làm lại đạt')


def run(browser, url, chromium):
    errors = []
    local = (url, 'blob:' + url.removesuffix('Pottery/'))
    print(browser.browser_type.name, browser.version)
    for screen in (['mouse', 'touch'] if chromium else ['mouse']):
        mobile = screen == 'touch'
        for workshop in ('lesson', 'journey', 'glass', 'pottery', 'cement'):
            if mobile and workshop == 'lesson':
                continue
            context = browser.new_context(viewport=dict(width=390, height=844), has_touch=mobile,
                                 is_mobile=mobile, device_scale_factor=3 if mobile else 1,
                                 reduced_motion="reduce")
            p = context.new_page()
            p.set_default_timeout(20000)
            p.on('pageerror', lambda e: errors.append(str(e)))
            p.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
            p.on('request', lambda r: errors.append(r.url) if not r.url.startswith(local) else None)
            p.add_init_script("addEventListener('pointerdown',e=>window.pointer=e.pointerId)")
            if workshop == 'lesson':
                p.goto(url)
                lesson.run(p)
            elif workshop == 'journey':
                p.goto(url)
                if mobile:
                    journey.touch(p)
                else:
                    journey.mouse(p)
            elif workshop == 'cement':
                p.goto(url + '#xi-mang')
                if mobile:
                    cement.touch(p)
                else:
                    cement.mouse(p)
            elif workshop == 'glass':
                p.goto(url + '#thuy-tinh')
                glass.step(p, 'select')
                if mobile:
                    glass.touch(p)
                else:
                    glass.mouse(p)
            else:
                p.goto(url + '#gom')
                step(p, 'water')
                if mobile:
                    to_draw(p)
                    touch(p)
                else:
                    phase2(p)
                    layout(p)
                    mouse(p)
                    storage(p)
            context.close()
    assert not errors, errors


if __name__ == '__main__':
    args = argparse.ArgumentParser()
    args.add_argument('--chromium', help='Đường dẫn Chromium đã cài')
    args.add_argument('--webkit', action='store_true')
    opts = args.parse_args()
    assert (BUILD/'Pottery'/'index.html').exists(), 'Chạy python3 build.py trước'
    for f in (BUILD/'Pottery').rglob('*'):
        if f.is_file():
            assert f.suffix in ['.woff2','.css','.html','.svg','.js'] or f.name == 'LICENSE'
            assert b'\x89PNG' not in f.read_bytes() and b'base64,' not in f.read_bytes()
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=BUILD)) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        base = f'http://127.0.0.1:{server.server_port}/Pottery/'
        with sync_playwright() as pw:
            run(pw.chromium.launch(executable_path=opts.chromium), base, True)
            if opts.webkit:
                run(pw.webkit.launch(), base, False)
        server.shutdown()
