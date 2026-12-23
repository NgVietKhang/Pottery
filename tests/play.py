"""Kiểm tra bản build tại /Pottery/ trên máy chủ tạm, không cần mạng."""
import argparse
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
    box = p.locator('canvas').bounding_box()
    return (box['x'] + box['width']*x/400, box['y'] + box['height']*y/400)


def pixel(p, x, y):
    return p.locator('canvas').evaluate("""(canvas, [x,y]) => {
      const k = canvas.width / 400;
      return Array.from(canvas.getContext('2d').getImageData(x*k, y*k, 1, 1).data);
    }""", [x, y])


def tool(p, name):
    p.click('#more')
    p.click(f'[data-tool="{name}"]')


def layout(p):
    for w, h in [(320,568), (360,800), (430,932), (568,320), (844,390),
                 (1366,768), (1920,1080), (390,844)]:
        p.set_viewport_size(dict(width=w, height=h))
        p.evaluate('document.fonts.ready')
        p.wait_for_function("() => document.querySelector('canvas').width > 0")
        p.click('#more')
        assert p.evaluate("""() => [...document.querySelectorAll('button')].every(b => {
          const r=b.getBoundingClientRect();
          return !r.width || (r.width>=48 && r.height>=48 && r.left>=0 && r.right<=innerWidth
             && r.top>=0 && r.bottom<=innerHeight);
        }) && document.documentElement.scrollWidth<=innerWidth
           && document.documentElement.scrollHeight<=innerHeight"""), (w, h)
        p.keyboard.press('Escape')
        assert p.locator('#tools').is_hidden()
    print('Bố cục và vùng bấm ở 8 kích thước đạt')


def mouse(p):
    p.set_viewport_size(dict(width=1366, height=768))
    p.mouse.click(*point(p, 200, 35))
    p.mouse.click(*point(p, 200, 346))
    assert p.locator('#undo').is_disabled()
    for i, color in enumerate(['Lam', 'Ngọc', 'San hô', 'Vàng']):
        p.get_by_role('button', name=color, exact=True).click()
        p.mouse.click(*point(p, 120 + 50*i, 110))
        assert draft(p)['actions'][-1]['color'] == i
        assert pixel(p, 120 + 50*i, 110)[3] == 255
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
        p.focus('canvas')
        p.keyboard.press('Enter')
        assert draft(p)['actions'][-1] == dict(tool=name, color=3, paths=[[2000,1830]])
        assert p.locator('canvas').evaluate("""c => {
          const k=c.width/400;
          return c.getContext('2d').getImageData(173*k,160*k,60*k,60*k).data.some(v=>v);
        }""")
        p.click('#undo')
    tool(p, 'fine')
    p.focus('canvas')
    p.keyboard.press('ArrowDown')
    p.keyboard.press('Space')
    assert pixel(p, 200, 193)[3] == 255
    p.click('#sound')
    assert draft(p)['sound']
    p.click('#sound')
    assert not draft(p)['sound']
    p.dblclick('#glaze')
    assert p.is_visible('#edit')
    p.click('#back')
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
                document.querySelector('canvas').releasePointerCapture(window.pointer);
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
    send('End')
    p.tap('#undo')
    p.tap('#more')
    p.tap('[data-tool=lotus]')
    p.touchscreen.tap(*point(p, 200, 183))
    assert len(draft(p)['actions']) == 5
    button = p.locator('#glaze').bounding_box()
    for _ in range(2):
        p.touchscreen.tap(button['x'] + button['width']/2, button['y'] + button['height']/2)
    original = draft(p)
    assert original['step'] == 'preview'
    for w, h in [(844,390), (390,844)]:
        p.set_viewport_size(dict(width=w, height=h))
        p.wait_for_function("""() => {
          const c = document.querySelector('canvas');
          return c.width === Math.round(c.getBoundingClientRect().width * 2);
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


def storage(p):
    p.evaluate("key => localStorage.setItem(key,'{')", KEY)
    p.reload()
    p.wait_for_selector('#notice')
    assert p.is_disabled('#undo')
    p.add_init_script("""Object.defineProperty(window,'localStorage',{get(){throw new Error('locked')}})""")
    p.reload()
    p.wait_for_selector('#notice')
    p.mouse.click(*point(p, 200, 200))
    assert pixel(p, 200, 200)[3] and 'tab' in p.text_content('#notice')
    p.click('#undo')
    assert not pixel(p, 200, 200)[3]
    print('Nháp hỏng và lưu trữ bị chặn đạt')


def run(browser, url, chromium):
    errors = []
    print(browser.browser_type.name, browser.version)
    for screen in (['mouse', 'touch'] if chromium else ['mouse']):
        mobile = screen == 'touch'
        context = browser.new_context(viewport=dict(width=390, height=844), has_touch=mobile,
                             is_mobile=mobile, device_scale_factor=3 if mobile else 1,
                             reduced_motion="reduce")
        p = context.new_page()
        p.set_default_timeout(20000)
        p.on('pageerror', lambda e: errors.append(str(e)))
        p.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
        p.on('request', lambda r: errors.append(r.url) if not r.url.startswith(url) else None)
        p.add_init_script("addEventListener('pointerdown',e=>window.pointer=e.pointerId)")
        p.goto(url)
        if mobile:
            touch(p)
        else:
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
