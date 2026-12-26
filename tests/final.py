"""Đối chiếu các cảnh ở từng bước từ ZIP, kể cả khi tắt WebGL."""
import argparse
import json
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread

from playwright.sync_api import sync_playwright

import journey
from play import Handler, ROOT
from release import unpack

SCREENS = [(390,844), (1366,768), (320,568), (360,800), (430,932),
           (568,320), (844,390), (1920,1080)]
# Nháp đã kiểm tra riêng trong các bộ thử từng xưởng. Chụp ở mốc đứng yên.
SCENES = [
    ('', '', 'sill'), ('thuy-tinh', 'select', 'glass'), ('thuy-tinh', 'saved', 'glass'),
    ('gom', 'shape', 'clay'), ('gom', 'draw', 'paint'), ('gom', 'firing', 'kiln'),
    ('gom', 'inspect', 'paint'), ('xi-mang', 'clinker', 'factory'),
    ('xi-mang', 'use', 'casting'), ('xi-mang', 'mortar', 'casting'), ('goc-xanh', '', 'sill'),
    *(('thuy-tinh', step, 'glass') for step in 'grind mix heat gas cool soft blow review'.split()),
    *(('gom', step, 'clay') for step in 'water knead clean smooth dry'.split()),
    *(('gom', step, 'paint') for step in 'glaze preview fired done'.split()),
    *(('xi-mang', step, 'factory') for step in 'ratio crushed mixed rotary cooled gypsum powder silo bag'.split()),
    *(('xi-mang', step, 'casting') for step in 'concrete poured curing hard base saved'.split())
]


def seed(path, step):
    if not path:
        return {}
    data = json.loads((ROOT/'tests/phase3.json').read_text())
    if step == 'select':
        return {}
    if path == 'thuy-tinh' and step != 'saved':
        glass = json.loads(data['silicate.glass'])
        glass.update(step=step, air=92 if step == 'review' else 0)
        data['silicate.glass'] = json.dumps(glass)
    if path == 'gom':
        pot = json.loads(data['silicate.pottery'])
        pot.update(step=step, kiln=dict(phase='ready', air=1))
        if step in ('water', 'knead', 'clean'):
            pot.update(kneads=3 if step == 'clean' else 0, stones=[0,1,2])
        data['silicate.pottery'] = json.dumps(pot)
    if path in ('xi-mang', 'goc-xanh'):
        base = dict(version=1, step=step or 'saved', limestone=80, retry=False, sound=False,
                    product=None if step and step != 'saved' else dict(cast=True, pattern=1))
        if step == 'rotary':
            base['power'] = 0
        if step == 'use':
            base['mix'] = ['cement', 'sand']
        data['silicate.cement'] = json.dumps(base)
    return data


# Cùng phép thử phục hồi cho cả bảy cảnh, kể cả hai cảnh dùng chung nút nhà máy.
RECOVERY = {
    'glass': ('saved', 'turnGlass', '#again', 'blow'),
    'clay': ('shape', 'viewAngle', '[data-shape=round]', 'shape'),
    'paint': ('draw', 'turnMode', '#glaze', 'glaze'),
    'kiln': ('firing', 'viewAngle', '#kilnAction', 'firing'),
    'factory': ('clinker', 'turnFactory', '#process', 'cooled'),
    'casting': ('mortar', 'turnFactory', '#gravel', 'concrete'),
    'sill': ('goc-xanh', 'turnSill', None, None),
}


def recover(p, scene, label, mode):
    _, trigger, button, after = RECOVERY[scene]
    before = p.evaluate('({...localStorage})')
    if mode == 'render':
        # Mô-đun và khung đầu đã sẵn sàng. Lỗi vẽ không phát webglcontextlost.
        p.evaluate("""async trigger=>{
            const {getRenderer} = await import('./scene.js');
            const renderer = getRenderer(document.querySelector('canvas[id$=Canvas]').id);
            const render = renderer.render;
            renderer.render = function() {
                renderer.render = render;
                throw new Error('Thử lỗi khi vẽ');
            };
            document.getElementById(trigger).click();
        }""", trigger)
    elif mode == 'lost':
        p.evaluate("""()=>document.querySelector('canvas[id$=Canvas]').getContext('webgl2')
            .getExtension('WEBGL_lose_context').loseContext()""")
    status = 'factory' if scene == 'casting' else scene
    p.wait_for_selector(f'#{status}Mode:visible:text("2D")')
    assert not p.locator('canvas[id$=Canvas]').count()
    assert p.evaluate('({...localStorage})') == before
    if scene == 'sill':
        journey.ready(p)
        p.click('#postcard')
        journey.png(p, 'Bệ đá ở Huế')
        p.keyboard.press('Escape')
    else:
        assert p.is_visible(f'main[data-step="{label}"]')
        if scene == 'kiln':
            assert p.is_enabled('#kilnAction') and p.inner_text('#heatLabel') == 'Đủ nhiệt'
        p.click(button)
        p.wait_for_selector(f'main[data-step="{after}"]')
        if scene in ('clay', 'paint', 'kiln'):
            pot = json.loads(p.evaluate('localStorage.getItem("silicate.pottery")'))
            assert pot['actions'] == json.loads(before['silicate.pottery'])['actions']
            if scene == 'clay':
                assert pot['shape'] == 'round'
            if scene == 'kiln':
                assert pot['kiln']['phase'] == 'holding'
    print('Phục hồi', mode, scene)


def check_shell(p, photos):
    # Cùng lúc có lọ đã lưu, nháp chậu mới trên chậu đã lưu và bệ mẫu.
    items = seed('thuy-tinh', 'saved')
    items['silicate.pottery'] = (ROOT/'tests/phase2.json').read_text()
    p.evaluate("""d=>{
        localStorage.clear();
        Object.assign(localStorage,d);
        history.replaceState(null,'',location.pathname);
    }""", items)
    p.set_viewport_size(dict(width=390,height=844))
    p.reload()
    p.wait_for_selector('#sillCanvas, #art:visible')
    assert 'Nháp mới' in p.inner_text('#progress') and 'Mẫu: Bệ' in p.inner_text('#progress')
    assert 'men' not in p.locator('#garden').aria_snapshot().lower()
    for trigger, dialog in [(None,None), ('#options .route','#routes'), ('#restart','#confirm')]:
        if trigger:
            p.press(trigger,'Enter')
            p.wait_for_selector(dialog+'[open]')
            assert p.locator(dialog+' button:focus-visible').count() == 1
            if dialog == '#routes':
                assert p.locator('#destinations small').all_inner_texts() == [
                    'Đã lưu','Nháp mới · Giữ món cũ','Mẫu']
            else:
                assert p.locator('#confirm .action:focus').count()
        for w,h in SCREENS:
            p.set_viewport_size(dict(width=w,height=h))
            if photos and (w,h) in SCREENS[:3]:
                p.screenshot(path=photos/f'{w}-{dialog[1:] if dialog else "resume"}.png')
            issues = p.evaluate("""selector=>{
                const root=document.documentElement, panel=document.querySelector(selector), issues=[];
                for (const z of [100,125,150,200]) {
                    root.style.fontSize=z+'%';
                    if (root.scrollWidth>innerWidth || panel.scrollWidth>panel.clientWidth+1 ||
                        (z===100 && root.scrollHeight>innerHeight))
                        issues.push([z,root.scrollWidth,root.scrollHeight,panel.scrollWidth,panel.clientWidth]);
                    for (const el of panel.querySelectorAll('button,h1,h2,p,small,#brand')) {
                        const r=el.getBoundingClientRect();
                        if (!r.width) continue;
                        if (r.x<-.1 || r.right>innerWidth+.1 || el.scrollWidth>el.clientWidth+1 ||
                            el.matches('button') && (r.width<48 || r.height<48))
                            issues.push([z,el.id || el.textContent,r.x,r.width,r.height]);
                    }
                }
                root.style.fontSize='';
                return issues;
            }""",dialog or '#garden')
            assert not issues,(dialog,w,h,issues)
        if trigger:
            p.keyboard.press('Escape')
            assert p.locator(trigger+':focus-visible').count()
    assert p.evaluate('Object.fromEntries(Object.entries(localStorage))') == items
    p.press('#start','Enter')
    p.wait_for_selector('#pottery[data-step=draw]')
    assert p.locator('#pottery:focus').count()
    print('Chơi tiếp, chọn xưởng, đặt lại và trả focus · 8 cỡ × 4 mức chữ')


def check(browser, url, photos, flat):
    p = browser.new_page(reduced_motion='reduce', service_workers='block')
    # Giữ hai mốc tua nhanh trên màn khi giảm chuyển động (hẹn giờ 0 ms).
    p.add_init_script('''{
        const later = window.setTimeout;
        window.setTimeout = (fn, ms, ...args) => {
            const step = document.querySelector('main:not([hidden])')?.dataset.step;
            return later(fn, ms===0 && ['dry','curing'].includes(step) ? 60000 : ms, ...args);
        };
    }''')
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    p.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)

    def local(route):
        if route.request.url.startswith(url):
            route.continue_()
        else:
            errors.append(route.request.url)
            route.abort()

    p.route('**/*', local)
    for i, (path, step, scene) in enumerate(SCENES):
        label = step or path or 'intro'
        p.set_viewport_size(dict(width=390, height=844))
        if not path:
            # Mở bài trên trang mới, tránh tải lại khi còn nhận mô-đun.
            p.goto(url)
        else:
            p.evaluate("""([d,path])=>{
                localStorage.clear();
                Object.assign(localStorage,d);
                history.replaceState(null,'',location.pathname+'#'+path);
            }""", [seed(path, step), path])
            p.reload()
        if step:
            p.wait_for_selector(f'main[data-step="{step}"]')
        if flat:
            mode = 'factory' if scene == 'casting' else scene
            p.wait_for_selector(f'#{mode}Mode:visible:text("2D")')
            if path == 'goc-xanh':
                p.wait_for_selector('#postcard:enabled')
            assert not p.locator('canvas[id$=Canvas]').count()
        else:
            p.wait_for_function("""id => {
                const c=document.getElementById(id);
                return c?.width>1 && c.getContext('webgl2') && !c.getContext('webgl2').isContextLost();
            }""", arg=scene+'Canvas')
            assert p.locator('canvas[id$=Canvas]').count() == 1
        p.evaluate('document.fonts.ready')
        for w,h in SCREENS:
            p.set_viewport_size(dict(width=w,height=h))
            if photos and (w,h) in SCREENS[:3]:
                p.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
                p.screenshot(path=photos/f'{w}-{i:02}-{label}.png')
            issues = p.evaluate("""()=>{
                const doc=document.documentElement, issues=[];
                for (const z of [100,125,150,200]) {
                    doc.style.fontSize=z+'%';
                    if (doc.scrollWidth>innerWidth || z===100 && doc.scrollHeight>innerHeight)
                        issues.push([z,doc.scrollWidth,doc.scrollHeight]);
                    for (const e of document.querySelectorAll('main:not([hidden]) :is(button,h1,p,input)')) {
                        const r=e.getBoundingClientRect();
                        if (!r.width || e.matches('#pottery[data-step=firing] h1')) continue;
                        if (r.x<-.2 || r.right>innerWidth+.2 || e.scrollWidth>e.clientWidth+1 ||
                            e.matches('button') && (r.width<48 || r.height<48))
                            issues.push([z,e.id || e.outerHTML.slice(0,70),r.x,r.width,r.height]);
                    }
                }
                doc.style.fontSize='';
                return issues;
            }""")
            if issues:
                errors.append((label,w,h,issues))
                print(errors[-1])
        if not flat and label == RECOVERY[scene][0]:
            recover(p, scene, label, 'render')
            p.evaluate('d=>{localStorage.clear(); Object.assign(localStorage,d)}', seed(path,step))
            p.reload()
            p.wait_for_function('id=>document.getElementById(id)?.width>1', arg=scene+'Canvas')
            recover(p, scene, label, 'lost')
        print(label, '·', '2D' if flat else '3D', len(SCREENS), 'cỡ')
    check_shell(p, photos)
    p.close()
    assert not errors, errors


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--chromium')
    parser.add_argument('--photos', type=Path)
    parser.add_argument('--flat', action='store_true')
    args = parser.parse_args()
    with TemporaryDirectory() as folder, sync_playwright() as pw:
        unpack(folder)
        with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=folder)) as server:
            Thread(target=server.serve_forever, daemon=True).start()
            browser = pw.chromium.launch(executable_path=args.chromium,
                                         args=['--disable-webgl'] if args.flat else [])
            try:
                check(browser, f'http://127.0.0.1:{server.server_port}/Pottery/', args.photos, args.flat)
            finally:
                browser.close()
                server.shutdown()
