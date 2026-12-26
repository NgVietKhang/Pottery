"""Kiểm tra ZIP dự phòng và diễn tập đúng thời lượng trên Chromium."""

import argparse
import time
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread
from zipfile import ZipFile

from playwright.sync_api import sync_playwright

import journey
from play import Handler, BUILD


def rehearse(p, minutes):
    quick = minutes == 3
    # Bắt đầu từ lúc trang nhận thao tác chọn bài. Trên GPU phần mềm,
    # Playwright có thể trả quyền điều khiển vài giây sau khi đồng hồ đã chạy.
    p.wait_for_selector('#sillCanvas, #sillMode:text("2D")')
    mode = '[data-minutes="3"]'
    p.evaluate("""selector=>document.querySelector(selector).addEventListener(
        'click',()=>{window.lessonStart=performance.now()}, {once:true})""",
        mode if quick else '#present')
    p.click("#present")
    if quick:
        p.click(mode)
    elapsed = p.evaluate('(performance.now()-lessonStart)/1000')
    start = time.monotonic() - elapsed

    def at(t):
        time.sleep(max(0, start + t - time.monotonic()))

    def cue(t, k, btn=None):
        at(t)
        if btn:
            p.click("#" + btn)
        actual = time.monotonic() - start
        print(f'{actual:.2f} s · {p.inner_text("#elapsed")} · {k}')
        assert abs(actual - t) < 3, (actual, t)
        assert p.input_value("#jump") == k
        p.click("#reveal")
        assert p.is_visible("#keyPoint")

    def act(t, button):
        at(t)
        p.click("#" + button)

    cue(0, "intro")
    if not quick:
        cue(30, "select", "forward")
        for i in range(3):
            at(32 + 3 * i)
            p.click(f'[data-item="{i}"]')
        act(42, "continue")
        act(46, "continue")
        cue(50, "heat", "continue")
        act(53, "powerUp")
        act(58, "bubble")
        cue(70, "cool", "continue")
        act(73, "powerDown")
        act(77, "continue")
    cue(15 if quick else 85, "blow", "forward" if quick else "continue")
    at(23 if quick else 92)
    p.locator("#blow").hover()
    p.mouse.down()
    p.wait_for_timeout(1550)
    p.mouse.up()
    act(36 if quick else 102, "continue")
    if not quick:
        cue(110, "water", "continue")
        for i in range(7):
            act(112 + 2 * i, "next")
        cue(130, "shape", "next")
        at(137)
        p.click("[data-shape=tapered]")
        act(147, "next")
        p.wait_for_selector("#pottery[data-step=draw]")
    cue(50 if quick else 150, "draw", "continue" if quick else None)
    if not quick:
        act(152, "more")
        p.click("[data-tool=lotus]")
    at(60 if quick else 158)
    p.press("#paint", "Enter")
    assert p.is_enabled("#undo")
    if not quick:
        at(165)
        p.click("#more")
        p.click("[data-tool=wave]")
        p.focus("#paint")
        for i in range(8):
            p.keyboard.press("ArrowUp")
        p.keyboard.press("Enter")
        cue(170, "glaze", "glaze")
        for t, label in [(174, "Phủ tự động"), (178, "Nung chậu"), (180, "Thêm củi"),
                         (183, "Tăng gió"), (188, "Giữ nhiệt")]:
            at(t)
            journey.pottery_button(p, label).click()
        p.wait_for_selector("#pottery[data-step=fired]")
    cue(75 if quick else 195, "fired", "forward" if quick else None)
    act(80 if quick else 200, "next")
    assert p.inner_text(".pigment") == "Hình vẽ dưới men"
    act(98 if quick else 215, "next")
    if not quick:
        cue(220, "ratio", "toCement")
        act(223, "preset")
        act(227, "process")
        act(231, "process")
        cue(235, "clinker", "process")
        p.wait_for_selector("#cement[data-step=rotary]")
        act(237, "kilnUp")
        act(240, "process")
        p.wait_for_selector("#cement[data-step=clinker]")
        act(244, "process")
        act(249, "process")
        cue(255, "powder", "process")
        for t in (258, 261, 264):
            act(t, "process")
        for t, item in zip((267, 269, 271), ("cement", "water", "sand")):
            at(t)
            p.click(f"[data-mix={item}]")
        assert p.is_enabled("#process")
    cue(105 if quick else 275, "mortar", "toCement" if quick else "process")
    act(115 if quick else 280, "moreWater")
    act(126 if quick else 286, "gravel")
    if not quick:
        cue(290, "poured", "process")
        act(294, "process")
        p.wait_for_selector("#cement[data-step=hard]")
        act(301, "process")
        act(306, "process")
    cue(140 if quick else 310, "goc-xanh", "forward" if quick else "toGarden")
    journey.ready(p)
    for i, a in enumerate(["Không", "Lớp men", "Sỏi hoặc đá nhỏ"]):
        at((144 if quick else 314) + i * 9)
        p.locator("#review button").nth(i).click()
        p.get_by_role("button", name=a, exact=True).click()
        assert "Đúng rồi" in p.inner_text("#feedback")
        p.keyboard.press("Escape")
    act(172 if quick else 346, "postcard")
    journey.png(p, "Góc nắng · Lớp 12")
    p.keyboard.press("Escape")
    # Quan sát đồng hồ ngay khi tải xong. Nhấp chuột có thể trả về sau khi
    # đồng hồ đã bắt đầu, nên không ngủ đến giữa giây cuối rồi mới đọc.
    p.wait_for_function(
        't=>document.querySelector("#elapsed").textContent===t', arg=f"{minutes}:00", timeout=20000
    )
    duration = time.monotonic() - start
    assert abs(duration - minutes * 60) < 3, duration
    print(f"Kết thúc {minutes}:00 sau {duration:.2f} s")
    p.click("#exitShow")
    assert p.is_visible("#start") and not p.evaluate("localStorage.length")


def unpack(folder):
    site = BUILD / "Pottery"
    with ZipFile(BUILD / "Pottery.zip") as z:
        paths = [f for f in site.rglob("*") if f.is_file()]
        assert len(paths) == len(z.namelist())
        for f in paths:
            key = f.relative_to(BUILD).as_posix()
            assert (
                f.suffix in {".svg", ".js", ".css", ".html", ".woff2"} or key in {
                    "Pottery/fonts/LICENSE", "Pottery/vendor/three/LICENSE"
                }
            )
            assert z.read(key) == f.read_bytes()
        assert "Pottery/student.svg" not in z.namelist()
        assert sum(f.suffix == ".woff2" for f in paths) == 2 and "Pottery/fonts/LICENSE" in z.namelist()
        assert "Pottery/vendor/three/LICENSE" in z.namelist()
        z.extractall(folder)
        print(len(paths), "tệp trùng bản build,", sum(f.stat().st_size for f in paths), "byte")


def conditions(p):
    p.set_viewport_size(dict(width=320, height=568))
    p.evaluate("document.fonts.ready")
    for path, root in [("", "garden"), ("thuy-tinh", "glassworks"), ("gom", "pottery"),
                       ("xi-mang", "cement"), ("goc-xanh", "garden")]:
        if path:
            journey.jump(p, path)
            p.wait_for_function("s=>JSON.parse(localStorage.getItem('silicate.journey'))?.path===s", arg=path)
        # Đường dẫn được lưu trước khi mô-đun tải xong. Đo chữ trên đúng xưởng.
        p.wait_for_selector(f"main#{root}:not([inert])")
        for percent in (125, 150, 200):
            issue = p.evaluate(
                """size=>{
              document.documentElement.style.fontSize=size+'%';
              for(const el of document.querySelectorAll("main:not([hidden]) :is(button,h1,p,input)")){
                const r=el.getBoundingClientRect();
                if (r.width && (r.x<-.1 || r.right>innerWidth+.1 || el.scrollWidth>el.clientWidth+2))
                  return el.id || el.outerHTML;
              }
              return document.documentElement.scrollWidth>innerWidth;
            }""",
                percent,
            )
            assert not issue, (path, percent, issue)
    print("Không tràn ngang ở trang đầu, đầu ba xưởng và góc xanh khi tăng chữ 125–200%")
    p.evaluate("document.documentElement.style.fontSize=''")
    journey.jump(p, "thuy-tinh")
    p.wait_for_selector("#glassSound")
    # Theo dõi ngữ cảnh thật trong trình duyệt, không đo đầu ra loa.
    p.evaluate("""()=>{
      window.sounds=[];
      window.AudioContext=class extends AudioContext {
        constructor(){super();sounds.push(this)}
      };
    }""")
    p.click('[data-item="0"]')
    assert not p.evaluate("sounds.length")
    p.click("#glassSound")
    p.wait_for_function("sounds[0]?.state==='running'")
    p.click("#glassSound")
    p.wait_for_function("sounds[0].state==='closed'")
    p.click("#glassSound")
    p.click("#glassworks .book")
    p.wait_for_function("sounds[1]?.state==='closed'")
    p.keyboard.press("Escape")
    p.click("#glassSound")
    p.evaluate("()=>{window.AudioContext=class {constructor(){throw new DOMException('Blocked')}}}")
    p.click("#glassSound")
    p.click('[data-item="1"]')
    p.click('[data-item="2"]')
    assert p.is_enabled("#continue")
    print("Web Audio chạy sau khi bật, đóng khi tắt hoặc mở sổ, vẫn chơi khi chặn API")
    p.set_viewport_size(dict(width=1366, height=768))
    p.emulate_media(reduced_motion="no-preference")
    p.click("#glassworks .route")
    p.click("#presentHere")
    p.select_option("#jump", "poured")
    p.click("#process")

    def visibility(hidden):
        p.evaluate(
            """hidden=>{
          Object.defineProperty(document,'hidden',{value:hidden,configurable:true});
          document.dispatchEvent(new Event('visibilitychange'));
        }""",
            hidden,
        )

    visibility(True)
    elapsed = p.inner_text("#elapsed")
    p.wait_for_timeout(2400)
    assert p.is_visible("#cement[data-step=curing][inert]") and p.inner_text("#elapsed") == elapsed
    visibility(False)
    p.wait_for_selector("#cement[data-step=hard]")
    p.click("#pauseShow")
    visibility(True)
    visibility(False)
    assert p.is_visible("#cement[inert]")
    p.click("#exitShow")
    print("Mô phỏng tab ẩn khi đóng rắn và khi tạm dừng đạt")
    p.evaluate("localStorage.clear(); history.replaceState(null,'',location.pathname)")
    p.emulate_media(reduced_motion="reduce")
    p.set_viewport_size(dict(width=390, height=844))
    p.reload()
    p.wait_for_selector("#start")


def check(browser, url, minutes):
    w, h = (1920, 1080) if minutes == 6 else (1366, 768) if minutes else (390, 844)
    page = browser.new_page(
        viewport=dict(width=w, height=h),
        service_workers="block",
        reduced_motion="no-preference" if minutes else "reduce",
    )
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)

    def local(route):
        address = route.request.url
        if address.startswith(url):
            route.continue_()
        else:
            errors.append(address)
            route.abort()

    page.route("**/*", local)
    page.goto(url)
    page.wait_for_selector("#start")
    assert not page.get_attribute("#invite img", "src")
    if minutes:
        rehearse(page, minutes)
    else:
        conditions(page)
        journey.mouse(page)
    page.close()
    assert not errors, errors
    print("Chỉ tải tài nguyên cục bộ, không có lỗi console.")


def check_site(browser, directory, path, minutes=None):
    print("Mở ZIP tại", path)
    handler = partial(Handler, directory=directory)
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            check(browser, f"http://127.0.0.1:{server.server_port}{path}", minutes)
        finally:
            server.shutdown()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--chromium")
    parser.add_argument("--minutes", choices=[3, 6], type=int, help="Diễn tập thay cho lượt học sinh")
    args = parser.parse_args()
    with TemporaryDirectory() as folder, sync_playwright() as pw:
        unpack(folder)
        browser = pw.chromium.launch(executable_path=args.chromium)
        try:
            check_site(browser, folder, "/Pottery/", args.minutes)
            if not args.minutes:
                # Mở ngay tại gốc như hướng dẫn dùng ZIP trên máy chiếu.
                check_site(browser, Path(folder) / "Pottery", "/")
        finally:
            browser.close()
