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
            for i, step in enumerate(steps.split()):
                if i:
                    p.keyboard.press('ArrowRight')
                assert p.input_value('#jump') == step, (width,minutes,step)
                assert p.is_hidden('#keyPoint')
                p.press('#reveal','Enter')
                assert p.is_visible('#keyPoint') and p.inner_text('#keyPoint')
                layout(p)
                if step == 'ratio':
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
    p.press('#start','Enter')
    for _ in range(3):
        p.locator('[data-item][aria-pressed=false]').first.click()
    for _ in range(3):
        p.click('#continue')
    p.click('#powerUp')
    p.click('#bubble')
    original = stored(p)
    source = (ROOT/'docs/reference/Bai-5.txt').read_text(encoding='utf-8')
    formulas = [s[2:] for s in source.splitlines() if s.endswith('CO₂↑')]
    assert len(formulas) == 3 and p.inner_text('#lesson') == '\n'.join(formulas[:2])
    book(p,'#glassworks .book','heat')
    assert p.inner_text('.equations') == '\n'.join(formulas[:2])
    assert formulas[2] not in p.inner_text('#page')
    p.press('summary','Enter')
    assert formulas[2] in p.inner_text('#page')
    texts = []
    for i in range(10):
        p.select_option('#pageList',index=i)
        p.press('summary','Enter')
        texts.append(p.inner_text('#page'))
        assert p.is_visible('#page svg')
        assert p.eval_on_selector('#page', 'e=>e.scrollWidth<=e.clientWidth')
    content = ' '.join(texts)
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
    p.wait_for_timeout(4650)
    assert p.inner_text('#heatLabel') == 'Đang nung'
    assert p.is_visible('#pottery[data-step=firing]')
    close(p,'#showTop .book')
    p.wait_for_selector('#pottery[data-step=fired]')
    assert p.input_value('#jump') == 'fired'
    p.keyboard.press('Escape')
    assert p.is_visible('#start')
    print('Tạm dừng khi đóng rắn và mở sổ giữa lúc nung, tiếp tục đúng bước đạt')


def run(p):
    p.evaluate('document.fonts.ready')
    routes(p)
    notebook(p)
    sample(p)
    pause(p)
