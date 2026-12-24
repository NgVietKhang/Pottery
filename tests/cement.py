"""Xưởng 03 trên bản build và dữ liệu lấy từ Phase 3."""
import json
from pathlib import Path

RANGE = '#ratio input'
KEY = 'silicate.cement'
OLD = json.loads(Path(__file__).with_name('phase3.json').read_text())
FACTORY = ['crushed','mixed','rotary','clinker','cooled','gypsum','powder','silo','bag','use','mortar']


def ingredients(p):
    assert p.is_disabled('#process')
    for item in ('cement','water','sand'):
        p.click(f'[data-mix={item}]')
    assert p.is_enabled('#process')


def draft(p):
    return p.evaluate('key => JSON.parse(localStorage.getItem(key))', KEY)


def step(p, name):
    p.wait_for_selector(f'#cement[data-step="{name}"]', timeout=4000)


def layout(p):
    for w,h in [(320,568),(360,800),(430,932),(568,320),(844,390),
                (1366,768),(1920,1080),(390,844)]:
        p.set_viewport_size(dict(width=w, height=h))
        p.evaluate('localStorage.clear()')
        p.reload()
        step(p, 'ratio')
        p.evaluate('document.fonts.ready')
        issue = p.evaluate("""() => {
          const $ = s => document.querySelector(s);
          let missed = false;
          for (let i=0; i<22; i++) {
            const step = $('#cement').dataset.step;
            for (const b of document.querySelectorAll('#cement :is(button,input,h1,.tray), #plant > svg, #factoryCanvas, #castingCanvas')) {
              const r = b.getBoundingClientRect();
              if (r.width && ((b.matches('button,input') && (r.width<48 || r.height<48)) ||
                  r.left<-.1 || r.right>innerWidth+.1 || r.top<-.1 || r.bottom>innerHeight+.1 ||
                  b.scrollWidth>b.clientWidth+1)) return [step,b.tagName,b.id,r.toJSON()];
            }
            const root = document.documentElement;
            if (root.scrollWidth>innerWidth || root.scrollHeight>innerHeight)
              return [step,root.scrollWidth,root.scrollHeight];
            if (step==='saved') return null;
            if (step==='ratio') $('#preset').click();
            if (step==='rotary') $('#kilnUp').click();
            if (step==='use') for (const b of document.querySelectorAll('[data-mix]')) b.click();
            if (step==='mortar') {
              $(missed ? '#gravel' : '#moreWater').click();
              missed = true;
            } else $('#process').click();
          }
          return 'Không tới thành phẩm';
        }""")
        assert issue is None, (w,h,issue)
    print('Bố cục và vùng bấm xưởng xi măng ở 8 kích thước đạt')


def check_old(p):
    assert p.evaluate('old => Object.keys(old).every(k=>localStorage.getItem(k)===old[k])', OLD)
    assert p.evaluate("""() => {
        const ids = Array.from(document.querySelectorAll('[id]'),e=>e.id);
        return new Set(ids).size===ids.length;
    }""")


def mouse(p):
    layout(p)
    p.evaluate('old => {localStorage.clear(); Object.assign(localStorage,old)}', OLD)
    p.evaluate("history.replaceState(null, '', location.pathname+'#thuy-tinh')")
    p.reload()
    p.wait_for_selector('#glassworks[data-step=saved]')
    p.click('#continue')
    p.wait_for_selector('#pottery[data-step=done]')
    p.click('#toCement')
    step(p,'ratio')
    check_old(p)
    assert p.is_disabled('#process')
    p.press(RANGE, 'Home')
    assert p.locator('#ratio span').all_text_contents() == ['0%', '100%']
    p.press(RANGE, 'End')
    assert p.locator('#ratio span').all_text_contents() == ['100%', '0%']
    p.click('#preset')
    for _ in range(4):
        p.press(RANGE, 'ArrowLeft')
    assert p.is_disabled('#process')
    p.press(RANGE,'ArrowRight')
    assert not p.is_disabled('#process')
    p.reload()
    step(p,'ratio')
    assert p.locator('#ratio span').all_text_contents() == ['77%', '23%']
    p.emulate_media(reduced_motion='no-preference')
    for name in FACTORY:
        if name=='clinker':
            p.click('#kilnUp')
            # Đọc hai khung ngay trong trang từ lúc nút nung được bấm.
            # Sau khi tải lại, hoạt cảnh có thể đã kết thúc trước lúc chụp.
            assert p.evaluate("""async ()=>{
              const canvas=document.querySelector('#factoryCanvas');
              document.querySelector('#process').click();
              if(!canvas) return true;
              const frame=()=>new Promise(requestAnimationFrame);
              await frame();
              const first=canvas.toDataURL();
              await frame();
              await frame();
              return first!==canvas.toDataURL();
            }""")
        elif name=='mortar':
            ingredients(p)
            p.click('#process')
        elif name=='crushed':
            p.dblclick('#process')
        else:
            p.click('#process')
        step(p,name)
        if name in ['clinker','gypsum','bag','mortar']:
            p.reload()
            step(p,name)
        if name=='clinker':
            assert '≈ 1.450 °C' in p.inner_text('#cement h1')
            assert 'Đóng bao được chưa?' in p.inner_text('#explanation')
            assert 'nguội' in p.inner_text('#process')
            p.wait_for_selector('#factoryCanvas, #factoryMode:visible')
            if p.is_visible('#factoryMode'):
                assert '≈ 1.450 °C' in p.text_content('#plant')
                first = p.locator('.fall').first
                box = first.bounding_box()
                p.wait_for_timeout(180)
                assert box != first.bounding_box()
            step(p,'clinker')
        if name=='cooled':
            assert 'khí nén' in p.inner_text('#explanation').lower()
            assert 'thạch cao' in p.inner_text('#process')
        if name=='bag':
            p.wait_for_selector('#factoryCanvas, #factoryMode:visible')
            assert p.is_visible('#factoryCanvas') or 'XI MĂNG' in p.text_content('#plant')
        if name=='use':
            assert p.get_attribute('#cement','data-place') == 'site'
        check_old(p)
    assert p.is_hidden('#process') and 'sỏi' not in p.inner_text('#explanation')
    p.click('#moreWater')
    step(p,'mortar')
    assert 'thiếu cốt liệu thô' in p.inner_text('#explanation')
    p.reload()
    step(p,'mortar')
    assert draft(p)['retry'] and 'thiếu cốt liệu thô' in p.inner_text('#explanation')
    p.press('#gravel','Enter')
    step(p,'concrete')
    assert 'đá nhỏ' in p.inner_text('#explanation')
    p.click('#process')
    step(p,'poured')
    p.click('#process')
    step(p,'curing')
    p.reload()
    step(p,'curing')
    step(p,'hard')
    p.click('#cementBack')
    step(p,'poured')
    p.click('#process')
    step(p,'curing')
    p.click('#process')
    step(p,'hard')
    p.click('#process')
    step(p,'base')
    assert draft(p)['product'] is None
    p.dblclick('#process')
    step(p,'saved')
    def surface():
        p.wait_for_selector('#castingCanvas, #factoryMode:visible')
        if p.is_visible('#factoryMode'):
            return p.inner_html('#plant > svg')
        p.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>r()))')
        return p.evaluate('castingCanvas.toDataURL()')
    slab = surface()
    p.reload()
    step(p,'saved')
    assert surface() == slab
    product = dict(cast=True, pattern=1)
    assert draft(p)['product'] == product
    p.click('#process')
    step(p,'ratio')
    assert draft(p)['product'] == product
    p.click('#cementBack')
    p.wait_for_selector('#pottery[data-step=done]')
    check_old(p)
    # Mở lại cả ba xưởng trong cùng tab để phát hiện ID SVG trùng nhau.
    p.evaluate("location.hash='thuy-tinh'")
    p.wait_for_selector('#glassworks[data-step=saved]')
    p.click('#continue')
    p.click('#toCement')
    step(p,'ratio')
    p.emulate_media(reduced_motion='reduce')
    p.click('#preset')
    for name in FACTORY + ['concrete','poured','hard','base']:
        if name=='clinker':
            p.click('#kilnUp')
        if name=='mortar':
            ingredients(p)
        p.click('#gravel' if name=='concrete' else '#process')
        step(p,name)
        check_old(p)
        assert draft(p)['product'] == product
    print('Lò quay, làm nguội, thạch cao, silo, hai lựa chọn, tua nhanh, tải lại và giữ ba món đạt')
    p.evaluate("key=>localStorage.setItem(key,'{')",KEY)
    p.reload()
    step(p,'ratio')
    p.wait_for_selector('#cementNotice')
    check_old(p)
    p.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('locked')}})")
    p.emulate_media(reduced_motion='reduce')
    p.reload()
    step(p,'ratio')
    p.press('#preset','Space')
    p.focus('#process')
    for name in FACTORY:
        if name=='mortar':
            for _ in range(3):
                p.keyboard.press('Space')
                p.keyboard.press('Tab')
        if name=='clinker':
            p.keyboard.press('Enter')
            p.keyboard.press('Tab')
        p.keyboard.press('Enter')
        step(p,name)
    p.keyboard.press('Tab')
    p.keyboard.press('Enter')
    for name in ['concrete','poured','hard','base','saved']:
        step(p,name)
        if name!='saved':
            p.keyboard.press('Space')
    assert 'tab' in p.inner_text('#explanation')
    p.go_back()
    p.wait_for_selector('#pottery[data-step=water]')
    p.go_forward()
    step(p,'saved')
    assert 'tab' in p.inner_text('#explanation')
    print('Nháp bệ hỏng, bộ nhớ bị khóa và dùng bàn phím không kéo đạt')


def touch(p):
    step(p,'ratio')
    cdp = p.context.new_cdp_session(p)
    box = p.locator(RANGE).bounding_box()
    def slide(kind, fraction=None):
        points = [] if fraction is None else [dict(
            x=box['x']+18+(box['width']-36)*fraction,y=box['y']+24,id=1)]
        cdp.send('Input.dispatchTouchEvent',dict(type='touch'+kind,touchPoints=points))
    slide('Start',.55)
    slide('Move',.68)
    slide('Move',.80)
    slide('End')
    assert abs(int(p.input_value(RANGE))-80)<=3
    assert sum(int(s[:-1]) for s in p.locator('#ratio span').all_text_contents())==100
    # Nút mở rộng khi mất nút mốc. Chạm hai lần cùng tọa độ trên kính.
    action = p.locator('#process').bounding_box()
    for _ in range(2):
        p.touchscreen.tap(action['x']+action['width']/2,action['y']+24)
    step(p,'crushed')
    p.set_viewport_size(dict(width=844,height=390))
    p.reload()
    step(p,'crushed')
    p.tap('#cementBack')
    step(p,'ratio')
    assert not p.is_disabled('#process')
    p.set_viewport_size(dict(width=390,height=844))
    p.tap('#preset')
    p.tap('#process')
    step(p,'crushed')
    print('Cảm ứng mô phỏng, kéo tỉ lệ, chạm đúp, xoay và tải lại đạt')
