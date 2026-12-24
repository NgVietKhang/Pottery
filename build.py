"""Xuất web tĩnh, có thể phục vụ cả ở thư mục con."""
import argparse
import html
import re
from pathlib import Path
from shutil import copytree, rmtree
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
    copytree(Path(__file__).resolve().parent / "app", target)
    if verified:
        qr.save(str(target / "student.svg"))
        index = target / "index.html"
        page = index.read_text(encoding="utf-8").replace(
            'id="invite" hidden', f'id="invite" data-student="{html.escape(verified)}" hidden')
        index.write_text(page, encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--verified-student-url", type=student_url,
                        help="Chỉ dùng sau khi đã có phép và thử đường dẫn học sinh độc lập.")
    args = parser.parse_args()
    target = Path(__file__).resolve().parent / "dist" / "Pottery"
    build(target, args.verified_student_url)
    print(target)
