"""Xuất web tĩnh, có thể phục vụ cả ở thư mục con."""
import argparse
import html
import re
from pathlib import Path
from shutil import copyfile, rmtree
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo
from urllib.parse import urlsplit


def student_url(value):
    """Chỉ nhận tên miền HTTPS đã kiểm tra riêng. Không đoán URL từ repo."""
    url = urlsplit(value)
    host = url.hostname or ""
    if (url.scheme != "https" or url.netloc.lower() != host
            or not re.fullmatch(r"(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}", host)
            or host.endswith((".local", ".localhost", ".internal", ".lan", ".home", ".arpa", ".invalid"))
            or not re.fullmatch(r"/[a-zA-Z0-9_./~-]*", url.path or "/")
            or any(part in (".", "..") for part in url.path.split("/"))):
        raise ValueError("Cần đường dẫn HTTPS trên tên miền công khai đã kiểm tra.")
    return "https://" + host + (url.path or "/")


def build(target, verified=None):
    if verified:
        import qrcode
        from qrcode.image.svg import SvgPathFillImage

        # Không gửi URL tới dịch vụ tạo mã. Chỉ xuất hình SVG, không kèm thư viện.
        qr = qrcode.make(verified, image_factory=SvgPathFillImage, border=4)
    if target.exists():
        rmtree(target)
    # Chỉ phát hành tài nguyên chạy web, kể cả khi có tệp thử cạnh mã nguồn.
    source = Path(__file__).resolve().parent / "app"
    assets = """
        index.html style.css glass.css cement.css garden.css lesson.css
        art.js batch.js casting.js casting-scene.js cement-models.js cement.js clay.js clay-scene.js draft.js drawing.js entry.js
        factory.js factory-scene.js garden.js gestures.js glass.js handbook.js lens.js main.js
        paint-scene.js painting.js patterns.js pot.js show.js sound.js timer.js vase.js
        desk.svg glass-room.svg grain.svg hall.svg kiln.svg mixing-room.svg
        room.svg swipe.svg window.svg works.svg worktop.svg
        fonts/nunito-latin-900-normal.woff2 fonts/nunito-vietnamese-900-normal.woff2
        kiln.css kiln.js firing.js kiln-scene.js vessel.js scene.js
        glass-draft.js glass-scene.js studio.js cement-draft.js workshops.js shell.css sill.js sill-room.js models.js
        vendor/three/three.core.min.js vendor/three/three.module.min.js vendor/three/LICENSE
        fonts/LICENSE
    """
    for name in assets.split():
        (target / name).parent.mkdir(parents=True, exist_ok=True)
        copyfile(source / name, target / name)
    if verified:
        qr.save(str(target / "student.svg"))
        index = target / "index.html"
        page = index.read_text(encoding="utf-8").replace(
            'id="invite" hidden', f'id="invite" data-student="{html.escape(verified)}" hidden')
        index.write_text(page, encoding="utf-8")


def archive(target):
    # Giữ một thư mục gốc và mốc thời gian cố định để dựng lại cùng tệp ZIP.
    output = target.with_suffix(".zip")
    with ZipFile(output, "w") as bundle:
        for path in sorted(target.rglob("*")):
            if path.is_file():
                item = ZipInfo(path.relative_to(target.parent).as_posix())
                item.external_attr = 0o100644 << 16
                bundle.writestr(item, path.read_bytes(), compress_type=ZIP_DEFLATED)
    return output


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--verified-student-url", type=student_url,
                        help="Chỉ dùng sau khi đã có phép và thử đường dẫn học sinh độc lập.")
    args = parser.parse_args()
    target = Path(__file__).resolve().parent / "dist" / "Pottery"
    build(target, args.verified_student_url)
    print(target)
    print(archive(target))
