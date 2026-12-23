"""Hành trình xưởng 01 và đường sang xưởng 02 trên bản build."""
import json
from pathlib import Path


def glass(p):
    return p.evaluate("JSON.parse(localStorage.getItem('silicate.glass'))")


def step(p, name):
    p.wait_for_selector(f'#glassworks[data-step="{name}"]', timeout=4000)


def prepare(p):
    step(p, 'select')
    for i, formula in enumerate(['SiO₂', 'Na₂CO₃', 'CaCO₃']):
        item = p.locator(f'[data-item="{i}"]')
        assert formula in item.inner_text() and p.is_disabled('#continue')
        item.click()
    p.dblclick('#continue')
    step(p, 'grind')
    p.click('#continue')
    step(p, 'mix')
    p.click('#continue')
    step(p, 'heat')
    assert '1.500–1.800 °C' in p.inner_text('#temperature')
    assert p.locator('.gas').count() > 1
    p.click('#bubble')
    step(p, 'gas')
    assert p.text_content('#lesson').splitlines() == [
        'CaCO₃ + SiO₂ → CaSiO₃ + CO₂↑', 'Na₂CO₃ + SiO₂ → Na₂SiO₃ + CO₂↑']
    p.click('#continue')
    step(p, 'cool')
    assert '700–1.200 °C' in p.inner_text('#temperature')
    p.click('#continue')
    step(p, 'soft')
    assert 'vô định hình, không có nhiệt độ nóng chảy xác định' in p.inner_text('#lesson')
    p.click('#continue')
    step(p, 'blow')


def layout(p):
    for w, h in [(320,568), (360,800), (430,932), (568,320), (844,390),
                 (1366,768), (1920,1080), (390,844)]:
        p.set_viewport_size(dict(width=w, height=h))
        p.evaluate('localStorage.clear()')
        p.reload()
        step(p, 'select')
        p.evaluate('document.fonts.ready')
        issue = p.evaluate("""() => {
          const $ = s => document.querySelector(s);
          for (let i=0; i<14; i++) {
            const name = $('#glassworks').dataset.step;
            for (const b of document.querySelectorAll('#glassworks button, #glassworks h1, #lesson, #temperature')) {
              const r=b.getBoundingClientRect();
              if (r.width && ((b.tagName==='BUTTON' && (r.width<48 || r.height<48)) ||
                r.left<0 || r.right>innerWidth || r.top<0 || r.bottom>innerHeight ||
                b.scrollWidth > b.clientWidth+1)) return [name,b.outerHTML,r.toJSON()];
            }
            const root=document.documentElement;
            if (root.scrollWidth>innerWidth || root.scrollHeight>innerHeight)
              return [name,root.scrollWidth,root.scrollHeight];
            if (name==='saved') return null;
            if (name==='select') document.querySelectorAll('[data-item]').forEach(b=>b.click());
            $(name==='blow' ? '[data-air]' : '#continue').click();
          }
          return 'Không tới thành phẩm';
        }""")
        assert issue is None, (w,h,issue)
    print('Bố cục và vùng bấm xưởng thủy tinh ở 8 kích thước đạt')


def mouse(p):
    layout(p)
    old = Path(__file__).with_name('phase2.json').read_text().strip()
    p.evaluate("""old => {
        localStorage.clear();
        localStorage.setItem('silicate.pottery',old);
    }""", old)
    p.reload()
    prepare(p)
    p.reload()
    step(p, 'blow')
    shapes = []
    for ms in [180, 2400]:
        p.hover('#blow')
        p.mouse.down()
        p.wait_for_timeout(ms)
        p.mouse.move(4, 4)
        assert 0 < p.locator('meter').evaluate('m=>m.value') <= 100
        p.mouse.up()
        step(p, 'review')
        air = glass(p)['air']
        p.reload()
        step(p, 'review')
        assert glass(p)['air'] == air
        if shapes:
            assert glass(p)['product']['air'] == shapes[0][0]
        p.click('#continue')
        step(p, 'saved')
        path = p.get_attribute('#outline','d')
        p.reload()
        step(p, 'saved')
        assert p.get_attribute('#outline','d') == path
        assert glass(p)['product'] == dict(air=air, finished=True)
        shapes.append((air, p.locator('#outline').evaluate('s=>s.getBBox().width')))
        p.click('#again')
    assert shapes[1][1] > shapes[0][1]*1.45, shapes
    p.focus('#blow')
    p.keyboard.down('Space')
    p.wait_for_timeout(140)
    p.keyboard.up('Space')
    step(p, 'review')
    p.click('#again')
    for target in [22, 92]:
        p.focus(f'[data-air="{target}"]')
        p.keyboard.press('Enter')
        step(p, 'review')
        assert glass(p)['air'] == target
        if target == 22:
            p.click('#again')
    p.click('#continue')
    saved = glass(p)
    assert p.evaluate("localStorage.getItem('silicate.pottery')") == old
    p.click('#continue')
    p.wait_for_selector('#pottery[data-step=draw]')
    p.reload()
    p.wait_for_selector('#pottery[data-step=draw]')
    assert p.evaluate("localStorage.getItem('silicate.pottery')") == old
    assert json.loads(old)['product']['actions'][0]['tool'] == 'lotus'
    p.click('#undo')
    p.go_back()
    step(p, 'saved')
    assert p.evaluate('''() => {
      const ids = Array.from(document.querySelectorAll('[id]'),e=>e.id);
      return new Set(ids).size===ids.length;
    }''')
    assert glass(p) == saved
    print('Hai khoảng nhiệt, hai phản ứng, thổi ngắn/dài, phím, tự thổi, lưu lọ và nối gốm đạt', shapes)
    p.evaluate("localStorage.setItem('silicate.glass','{')")
    p.reload()
    step(p, 'select')
    p.wait_for_selector('#glassNotice')
    p.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('locked')}})")
    p.reload()
    prepare(p)
    p.click('[data-air="22"]')
    p.click('#continue')
    assert 'tab' in p.inner_text('#lesson')
    p.click('#continue')
    p.wait_for_selector('#pottery[data-step=water]')
    p.click('#back')
    step(p, 'saved')
    assert 'tab' in p.inner_text('#lesson')
    print('Nháp lọ hỏng và giữ lọ trong tab khi khóa lưu trữ đạt')


def touch(p):
    prepare(p)
    cdp = p.context.new_cdp_session(p)
    cdp.send('Emulation.setFocusEmulationEnabled', {'enabled': False})
    def finger(kind, count=1):
        box = p.locator('#blow').bounding_box()
        points = [dict(x=box['x'] + box['width']/2 + i*50, y=box['y']+25, id=i)
                  for i in range(count)]
        cdp.send('Input.dispatchTouchEvent', dict(type='touch'+kind, touchPoints=points))
    for interruption in ['cancel', 'capture', 'tab']:
        finger('Start')
        p.wait_for_selector('#blow.holding')
        if interruption == 'cancel':
            finger('Start', 2)
            finger('Cancel', 0)
        elif interruption == 'capture':
            p.evaluate("document.querySelector('#blow').releasePointerCapture(window.pointer)")
            finger('End', 0)
        else:
            other = p.context.new_page()
            other.bring_to_front()
            p.wait_for_selector('#blow.holding',state='detached',timeout=3000)
            other.close()
            p.bring_to_front()
            finger('End', 0)
        step(p, 'blow')
        assert p.locator('meter').evaluate('m=>m.value') == 0
    finger('Start')
    p.wait_for_timeout(500)
    finger('End',0)
    step(p, 'review')
    value = glass(p)['air']
    p.set_viewport_size(dict(width=844,height=390))
    p.reload()
    step(p, 'review')
    assert glass(p)['air'] == value
    p.tap('#continue')
    step(p, 'saved')
    print('Hai ngón, ngắt chạm, mất capture, chuyển tab, xoay và chốt lại đạt')
