"""Đo trong Chromium headless, in số quan sát để so các lần chạy trên cùng máy."""

import argparse
import gzip
import math
import statistics as stats
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread

from playwright.sync_api import sync_playwright

from play import Handler, ROOT, BUILD


def measure(browser, url):
    p = browser.new_page(
        viewport=dict(width=390, height=844), device_scale_factor=3, has_touch=True, is_mobile=True
    )
    p.goto(url)
    p.wait_for_selector("#postcard:enabled", state="attached")
    p.evaluate("document.fonts.ready")
    files = p.evaluate('performance.getEntriesByType("resource").map(r=>r.name)')
    names = {"index.html"} | {s[len(url) :] for s in files if s.startswith(url)}
    sizes = [(BUILD / "Pottery" / s).read_bytes() for s in names]
    print(
        "Chromium",
        browser.version,
        "· Mở bài",
        len(names),
        "tệp,",
        sum(map(len, sizes)),
        "byte, ước tính gzip từng tệp",
        sum(len(gzip.compress(f)) for f in sizes),
        "byte",
    )
    p.evaluate('d=>localStorage.setItem("silicate.pottery",d)', (ROOT / "tests/phase2.json").read_text())
    p.reload()
    p.click("#start")
    p.wait_for_selector("#pottery[data-step=draw]")
    p.wait_for_timeout(500)
    canvas = p.locator("#paint")
    r = canvas.bounding_box()
    print("Cạnh Canvas", canvas.evaluate("c=>c.width"), "px")
    p.mouse.move(r["x"] + 0.7 * r["width"], r["y"] + 0.5 * r["height"])
    p.mouse.down()
    p.evaluate("""()=>{
      window.framesAt=[];
      requestAnimationFrame(function f(t){
        framesAt.push(t);
        if(!window.stopFrames) requestAnimationFrame(f);
      })
    }""")
    for i in range(180):
        p.mouse.move(
            r["x"] + (0.5 + 0.2 * math.cos(i * 0.08)) * r["width"],
            r["y"] + (0.5 + 0.18 * math.sin(i * 0.08)) * r["height"],
        )
    p.mouse.up()
    ts = p.evaluate("()=>{window.stopFrames=true;return framesAt}")
    delta = [b - a for a, b in zip(ts, ts[1:])]
    print(
        f"Vẽ · {1000/stats.mean(delta):.1f} lượt rAF/s, {len(delta)} khoảng, "
        f"p95 {stats.quantiles(delta,n=100)[94]:.1f} ms, tối đa {max(delta):.1f} ms"
    )
    p.set_viewport_size(dict(width=1366, height=768))
    p.locator(".route:visible").click()
    p.click("#presentHere")
    cdp = p.context.new_cdp_session(p)
    timings = []
    # Một vòng làm nóng. Chờ thêm một khung sau khi góc xanh sẵn sàng xuất.
    for i in range(11):
        for step in ["blow", "draw", "ratio", "goc-xanh"]:
            ms = p.evaluate(
                """async step=>{
              const start=performance.now(), j=document.querySelector('#jump');
              j.value=step;
              j.dispatchEvent(new Event('change'));
              const frame=()=>new Promise(requestAnimationFrame);
              do {await frame()} while(step==='goc-xanh' && document.querySelector('#postcard').disabled);
              await frame();
              return performance.now()-start;
            }""",
                step,
            )
            if i:
                timings.append(ms)
        if i in [0, 5, 10]:
            cdp.send("HeapProfiler.collectGarbage")
            print(
                "Vòng",
                i,
                "· JS heap (byte)",
                cdp.send("Runtime.getHeapUsage")["usedSize"],
                cdp.send("Memory.getDOMCounters"),
            )
    print(
        f"Đổi cảnh · trung vị {stats.median(timings):.1f} ms, p95 {stats.quantiles(timings,n=100)[94]:.1f} ms"
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--chromium")
    args = parser.parse_args()
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=BUILD)) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=args.chromium)
            measure(browser, f"http://127.0.0.1:{server.server_port}/Pottery/")
            browser.close()
        server.shutdown()
