"""Thử riêng QR trên tên miền giả lập. Chặn toàn bộ yêu cầu mạng."""
import argparse
import io
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

import zxingcpp
from PIL import Image
from playwright.sync_api import sync_playwright

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from build import build, student_url

args = argparse.ArgumentParser()
args.add_argument('--chromium')
opts = args.parse_args()
for bad in ('http://localhost:4173/Pottery/', 'https://localhost/', 'https://192.168.1.2/',
            'https://[::1]/', 'https://server.local/', 'https://user@demo.test/'):
    try:
        student_url(bad)
    except ValueError:
        continue
    raise AssertionError(bad)

url = 'https://demo.test/Pottery/'
raw = url + '?present=1#gom'
assert student_url(raw) == url
with TemporaryDirectory() as tmp, sync_playwright() as pw:
    site = Path(tmp)/'Pottery'
    build(site, student_url(raw))
    browser = pw.chromium.launch(executable_path=opts.chromium)
    page = browser.new_page(viewport=dict(width=1366,height=768))
    def local(route):
        path = route.request.url.split('?')[0]
        if not path.startswith(url):
            route.abort()
            return
        route.fulfill(path=site/(path[len(url):] or 'index.html'))
    page.route('**/*',local)
    page.goto(raw)
    page.click('#pottery .route')
    page.click('#presentHere')
    assert not page.get_attribute('#invite img','src')
    page.select_option('#jump','intro')
    pixels = page.locator('#invite img').screenshot()
    assert page.eval_on_selector('#cue','e=>e.scrollHeight<=e.clientHeight+1')
    result = zxingcpp.read_barcode(Image.open(io.BytesIO(pixels)))
    assert result.text == url
    page.keyboard.press('c')
    assert page.is_hidden('#invite')
    page.keyboard.press('c')
    page.set_viewport_size(dict(width=1920,height=1080))
    pixels = page.locator('#invite img').screenshot()
    assert zxingcpp.read_barcode(Image.open(io.BytesIO(pixels))).text == url
    page.goto(result.text)
    assert page.is_visible('#start') and page.is_hidden('#presenter')
    assert not page.get_attribute('#invite img','src')
    page.click('#present')
    page.wait_for_selector('#invite')
    page.keyboard.press('ArrowRight')
    assert page.is_hidden('#invite')
    # Bản sao cục bộ không được hiện mã ngay cả khi gói chứa sẵn hình.
    page.route('http://localhost/Pottery/**', lambda route: route.fulfill(
        path=site/(route.request.url.split('/Pottery/')[1] or 'index.html')))
    page.goto('http://localhost/Pottery/')
    page.click('#present')
    assert page.is_hidden('#invite') and not page.get_attribute('#invite img','src')
    page.route('https://demo.test/khac/**', lambda route: route.fulfill(
        path=site/(route.request.url.split('/khac/')[1] or 'index.html')))
    page.goto('https://demo.test/khac/')
    page.click('#present')
    assert page.is_hidden('#invite') and not page.get_attribute('#invite img','src')
    page.route(url+'student.svg',lambda route: route.abort())
    page.goto(url)
    page.click('#present')
    assert page.is_hidden('#invite')
    browser.close()
    print('QR giả lập giải mã đúng đường dẫn con, mở bản học sinh và ẩn ngoài màn đầu')
