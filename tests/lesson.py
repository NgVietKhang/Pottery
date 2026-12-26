"""Sổ tay, hai lộ trình và cách ly bài học sinh ở đường dẫn con."""
import json
from pathlib import Path

import journey

ROOT = Path(__file__).resolve().parents[1]


def layout(p):
    error = p.evaluate("""() => {
      const doc = document.documentElement;
      if (doc.scrollWidth > innerWidth || doc.scrollHeight > innerHeight)
        return [doc.scrollWidth,doc.scrollHeight];
      for (const b of document.querySelectorAll(
        'main:not([hidden]) button, #presenter :is(button,select,#cue)')) {
        const r = b.getBoundingClientRect();
        if (!r.width) continue;
        if (r.width < 48 || r.height < 48 || r.left < -0.1 || r.right > innerWidth+.1 ||
            r.top < -0.1 || r.bottom > innerHeight+.1 || b.scrollWidth > b.clientWidth+1 ||
            (b.id==='cue' && b.scrollHeight > b.clientHeight+1)) return [b.id,r.toJSON(),b.scrollHeight];
      }
    }""")
    assert not error, (p.viewport_size, p.input_value('#jump'), error)


def stored(p):
    return p.evaluate('Object.fromEntries(Object.entries(localStorage))')


def book(p, selector, page):
    p.press(selector, 'Enter')
    p.wait_for_selector('#handbook[open]')
    assert p.input_value('#pageList') == page


def close(p, selector):
    p.keyboard.press('Escape')
    p.wait_for_selector('#handbook', state='hidden')
    p.wait_for_function('s => document.activeElement.matches(s)', arg=selector)


def projected_book(p, step):
    # Đợi đúng công đoạn sau khi nhảy qua một xưởng chưa tải.
    topics = {
        'select': 'soda', 'heat': 'heat', 'cool': 'blow', 'blow': 'blow',
        'water': 'clay', 'shape': 'clay', 'draw': 'clay', 'glaze': 'glaze', 'fired': 'glaze',
        'ratio': 'kiln', 'clinker': 'kiln', 'powder': 'kiln', 'mortar': 'mortar', 'poured': 'mortar',
    }
    root = f'main[data-step="{step}"]:not([hidden]):not([inert])'
    p.wait_for_selector(root)
    layout(p)
    title = p.text_content(root + ' h1')
    button = '#showTop .book'
    book(p, button, topics[step])
    assert p.text_content('#page h3') == title
    assert p.inner_text('#page .observation') not in ('', 'undefined')
    assert p.eval_on_selector('#page', """e => {
      const size = el => parseFloat(getComputedStyle(el).fontSize);
      return e.scrollWidth <= e.clientWidth && e.scrollHeight <= e.clientHeight + 1
        && size(e) >= 20 && size(e.querySelector('summary')) >= size(e);
    }"""), (step, p.viewport_size)
    if step in ('draw', 'mortar'):
        elapsed = p.inner_text('#elapsed')
        p.press('#nextPage', 'Enter')
        assert p.is_hidden('.observation')
        p.press('#returnStep', 'Enter')
        assert p.input_value('#pageList') == topics[step] and p.inner_text('#page h3') == title
        p.keyboard.press('ArrowRight')
        p.keyboard.press('p')
        p.keyboard.press('c')
        assert p.input_value('#jump') == step and p.is_visible('#keyPoint')
        assert p.inner_text('#elapsed') == elapsed
    close(p, button)
    p.wait_for_selector(root)  # Sự kiện close trả quyền điều khiển sau khi ẩn hộp thoại.
    assert p.is_enabled('#jump')


def routes(p):
    full = 'intro select heat cool blow water shape draw glaze fired ratio clinker powder mortar poured goc-xanh'
    short = 'intro blow draw fired mortar goc-xanh'
    for width, height in [(1366,768), (1920,1080)]:
        p.set_viewport_size(dict(width=width, height=height))
        assert p.is_hidden('#presenter')
        p.press('#present','Enter')
        assert p.is_hidden('#invite')
        for minutes, steps in [(6,full), (3,short)]:
            if minutes == 3:
                p.press('[data-minutes="3"]','Enter')
            assert p.locator('#jump option').count() == len(steps.split())
            times = ([0,30,50,70,85,110,130,150,170,195,220,235,255,275,290,310,360]
                     if minutes == 6 else [0,15,50,75,105,140,180])
            for i, step in enumerate(steps.split()):
                if i:
                    p.keyboard.press('ArrowRight')
                assert p.input_value('#jump') == step, (width,minutes,step)
                window = '–'.join(f'{t//60}:{t%60:02d}' for t in times[i:i+2])
                assert p.inner_text('#windowTime') == window
                if step == 'intro':
                    assert p.is_hidden('#start') and p.is_hidden('#options') and p.is_hidden('#riddle')
                    assert p.inner_text('#questionLine') == 'Trên chậu gốm, thủy tinh nằm ở đâu?'
                assert p.is_hidden('#keyPoint')
                p.press('#reveal','Enter')
                assert p.is_visible('#keyPoint') and p.inner_text('#keyPoint')
                if step in ('intro', 'goc-xanh'):
                    layout(p)
                else:
                    projected_book(p, step)
                if step == 'ratio':
                    # Nhãn mốc có thể đổi trước khi tải xong mô-đun xưởng 03.
                    p.wait_for_selector('#cement:not([inert]) #ratio input')
                    p.press('#ratio input','ArrowRight')
                    assert p.input_value('#ratio input') == '56'
                    assert p.input_value('#jump') == 'ratio'
                    p.focus('#forward')
            journey.ready(p)
            assert p.inner_text('#review').count('Mẫu') == 3
            p.keyboard.press('ArrowLeft')
            assert p.input_value('#jump') == steps.split()[-2]
        p.keyboard.press('Escape')
        assert p.is_visible('#start') and p.is_hidden('#presenter')
        assert not stored(p)
    print('Đi hết 16 và 6 mốc bằng phím ở cả hai cỡ máy chiếu, không ghi dữ liệu mẫu')


def notebook(p):
    p.set_viewport_size(dict(width=320,height=568))
    source = (ROOT/'docs/reference/Bai-5.txt').read_text(encoding='utf-8')
    formulas = [s[2:] for s in source.splitlines() if s.endswith('CO₂↑')]
    book(p,'#garden .book','soda')
    p.select_option('#pageList','heat')
    assert formulas[2] not in p.inner_text('#page')
    p.locator('#page summary').last.press('Enter')
    assert formulas[2] in p.inner_text('#page')
    close(p,'#garden .book')
    p.press('#start','Enter')
    for _ in range(3):
        p.locator('[data-item][aria-pressed=false]').first.click()
    for _ in range(3):
        p.click('#continue')
    p.click('#powerUp')
    p.click('#bubble')
    original = stored(p)
    assert len(formulas) == 3 and p.inner_text('#lesson') == '\n'.join(formulas[:2])
    book(p,'#glassworks .book','heat')
    assert 'bọt' in p.inner_text('.observation') and p.is_visible('.equations')
    assert p.inner_text('.equations') == '\n'.join(formulas[:2])
    assert formulas[2] not in p.inner_text('#page')
    p.locator('#page summary').last.press('Enter')
    assert formulas[2] not in p.text_content('#page') and 'CO₂' in p.inner_text('#page')
    for selector in ('#lesson', '#page .equations'):
        assert p.eval_on_selector(selector, """e => {
          const s = getComputedStyle(e);
          return s.color === 'rgb(33, 67, 112)' && s.fontWeight === '600'
            && Math.abs(e.clientHeight - 2 * parseFloat(s.lineHeight)) < 1;
        }"""), selector
    for width, height in [(320,568), (390,844), (568,320), (844,390)]:
        p.set_viewport_size(dict(width=width, height=height))
        for zoom in (100,125,150,200):
            assert p.evaluate("""zoom => {
              document.documentElement.style.fontSize = zoom + '%';
              return [...document.querySelectorAll('#handbook, #page, .bookTop, .bookBottom, #handbook button, #page summary')]
                .every(el => el.scrollWidth <= el.clientWidth + 1 &&
                  (!el.matches('button,summary') || el.offsetWidth >= 48 && el.offsetHeight >= 48));
            }""", zoom), (width, height, zoom)
    p.evaluate("document.documentElement.style.fontSize = ''")
    p.set_viewport_size(dict(width=320,height=568))
    texts = []
    for i in range(10):
        p.select_option('#pageList',index=i)
        p.locator('#page summary').last.press('Enter')
        texts.append(p.inner_text('#page'))
        assert p.is_visible('#page svg')
        assert p.eval_on_selector('#page', 'e=>e.scrollWidth<=e.clientWidth')
    content = ' '.join(texts)
    assert formulas[2] not in content
    for phrase in ['75% SiO₂','B₂O₃','PbO','CaO, SiO₂, Al₂O₃ và Fe₂O₃','Bát Tràng','Bàu Trúc','Chu Đậu','Hải Phòng']:
        assert phrase in content, phrase
    close(p,'#glassworks .book')
    assert stored(p) == original
    assert p.is_visible('#glassworks[data-step=gas]')
    print('Sổ tay 10 mục ở 320 × 568, đối chiếu ba phản ứng với nguồn và trả tiêu điểm đạt')


def sample(p):
    p.set_viewport_size(dict(width=1366,height=768))
    art = (ROOT/'tests/phase2.json').read_text()
    p.evaluate("v=>localStorage.setItem('silicate.pottery',v)",art)
    journey.jump(p,'gom')
    p.reload()
    p.wait_for_selector('#pottery[data-step=draw]')
    original = stored(p)
    image = p.eval_on_selector('#paint','c=>c.toDataURL()')
    book(p,'#pottery .book','clay')
    close(p,'#pottery .book')
    p.click('#pottery .route')
    p.click('#presentHere')
    assert p.input_value('#jump') == 'draw'
    p.click('[data-minutes="3"]')
    p.click('#forward')
    p.click('[data-air="22"]')
    p.click('#continue')
    p.click('#continue')
    assert p.input_value('#jump') == 'draw'
    assert 'Hoa sen' in p.get_attribute('#more','aria-label')
    p.press('#more','Enter')
    p.keyboard.press('Escape')
    assert p.is_hidden('#tools') and p.is_visible('#presenter')
    p.press('#paint','ArrowRight')
    p.keyboard.press('Enter')
    assert p.input_value('#jump') == 'draw' and p.is_enabled('#undo')
    p.click('#forward')
    p.click('#next')
    assert p.inner_text('.pigment') == 'Hình vẽ dưới men'
    p.click('#next')
    p.click('#toCement')
    p.click('#gravel')
    p.click('#forward')
    journey.ready(p)
    p.click('#postcard')
    assert p.input_value('#signature') == ''
    p.fill('#signature','Tên mẫu')
    p.press('#signature','ArrowLeft')
    assert p.input_value('#jump') == 'goc-xanh'
    p.keyboard.press('Escape')
    assert p.is_visible('#presenter')
    p.click('#exitShow')
    assert stored(p) == original
    assert p.eval_on_selector('#paint','c=>c.toDataURL()') == image
    p.press('#paint','Enter')
    assert len(journey.stored(p,'pottery')['actions']) == 2
    print('Nhảy từ nháp, thổi lọ, đóng sen, soi, thêm sỏi, nhập tên mẫu và về vẽ tiếp đạt')


def pause(p):
    p.emulate_media(reduced_motion='no-preference')
    journey.jump(p,'')
    p.click('#present')
    p.select_option('#jump','poured')
    p.click('#process')
    p.click('#pauseShow')
    assert p.is_visible('#cement[data-step=curing][inert]')
    time = p.inner_text('#elapsed')
    book(p,'#showTop .book','mortar')
    close(p,'#showTop .book')
    p.keyboard.press('ArrowLeft')
    p.wait_for_timeout(2300)
    assert p.is_visible('#cement[data-step=curing][inert]') and p.inner_text('#elapsed') == time
    p.click('#pauseShow')
    p.wait_for_selector('#cement[data-step=hard]')
    p.select_option('#jump','glaze')
    journey.pottery_button(p,'Phủ tự động').click()
    journey.pottery_button(p,'Nung chậu').click()
    layout(p)
    journey.operate(p, wait=False)
    book(p,'#showTop .book','glaze')
    frozen = p.inner_text('#elapsed')
    p.press('#prevPage', 'Enter')
    p.evaluate("""() => {
      for (const value of [true, false]) {
        Object.defineProperty(document, 'hidden', {value, configurable:true});
        document.dispatchEvent(new Event('visibilitychange'));
      }
      delete document.hidden;
    }""")
    p.wait_for_timeout(4650)
    p.press('#returnStep', 'Enter')
    assert p.inner_text('#elapsed') == frozen and p.input_value('#jump') == 'glaze'
    assert p.inner_text('#heatLabel') == 'Đang nung'
    assert p.is_visible('#pottery[data-step=firing]')
    close(p,'#showTop .book')
    p.wait_for_selector('#pottery[data-step=fired]')
    assert p.input_value('#jump') == 'fired'
    p.keyboard.press('Escape')
    assert p.is_visible('#start')
    print('Tạm dừng khi đóng rắn và mở sổ giữa lúc nung, tiếp tục đúng bước đạt')


def isolation(p):
    # Giữ cả sản phẩm cũ lẫn nháp khác với mẫu được tạo cho lớp.
    state = {
        'glass': dict(version=1, step='blow', items=[0,1,2], air=0, sound=False,
                      product=dict(air=38, finished=True)),
        'pottery': json.loads((ROOT/'tests/phase2.json').read_text()),
        'cement': dict(version=1, step='use', limestone=80, mix=['sand'], retry=False,
                       product=dict(cast=True, pattern=1), sound=False),
        'journey': dict(version=1, path='goc-xanh', name='Nhóm Đất', answers=[True,False,True])
    }
    p.evaluate("""s=>{for(const [k,v] of Object.entries(s))
      localStorage.setItem('silicate.'+k, JSON.stringify(v))}""",state)
    p.evaluate("history.replaceState(null,'','#goc-xanh')")
    p.reload()
    journey.ready(p)
    original = stored(p)
    assert len(original) == 4
    p.evaluate("""()=>{
      window.writes=[];
      const save=Storage.prototype.setItem;
      Storage.prototype.setItem=function(k,v){writes.push(k);save.call(this,k,v)};
    }""")
    p.click('#garden .route')
    p.click('#presentHere')
    assert p.input_value('#jump') == 'goc-xanh'
    p.select_option('#jump','blow')
    p.wait_for_selector('#glassworks[data-step=blow]:not([inert]) #blow')
    p.focus('#blow')
    p.keyboard.down('Space')
    p.wait_for_selector('#blow.holding')
    p.keyboard.press('p')
    p.keyboard.up('Space')
    assert p.is_visible('#glassworks[inert][data-step=blow] #blow:not(.holding)')
    assert p.is_disabled('#jump')
    p.keyboard.press('c')
    assert p.is_visible('#keyPoint')
    book(p,'#showTop .book','blow')
    close(p,'#showTop .book')
    p.keyboard.press('p')
    p.click('[data-air="22"]')
    p.click('#continue')
    p.select_option('#jump','goc-xanh')
    journey.ready(p)
    assert '0/3' in p.inner_text('#progress')
    p.locator('#review button').first.click()
    p.get_by_role('button',name='Không',exact=True).click()
    p.keyboard.press('Escape')
    p.click('#postcard')
    assert p.input_value('#signature') == ''
    sample_png = journey.png(p,'Lớp 12 · Mẫu')
    p.keyboard.press('Escape')
    p.click('#exitShow')
    journey.ready(p)
    assert not p.evaluate('writes') and stored(p) == original
    assert p.inner_text('#review').count('Bạn làm') == 3 and '2/3' in p.inner_text('#progress')
    p.click('#postcard')
    assert p.input_value('#signature') == state['journey']['name']
    assert journey.png(p,state['journey']['name']) != sample_png
    p.keyboard.press('Escape')
    assert stored(p) == original
    journey.jump(p,'xi-mang')
    p.wait_for_selector('[data-mix=sand][aria-pressed=true]')
    p.click('#cement .route')
    p.click('#presentHere')
    assert p.is_visible('#cement[data-step=use]')
    assert not p.locator('[data-mix][aria-pressed=true]').count()
    p.click('[data-mix=water]')
    p.click('#exitShow')
    assert p.is_visible('[data-mix=sand][aria-pressed=true]')
    assert p.is_visible('[data-mix=water][aria-pressed=false]')
    print('Ngắt khi thổi, phím P/C, bốn khóa, tên, câu ôn, hai PNG và nháp trộn vữa đạt')


def run(p):
    p.evaluate('document.fonts.ready')
    routes(p)
    notebook(p)
    sample(p)
    pause(p)
    isolation(p)
