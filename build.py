"""Xuất web tĩnh, có thể phục vụ cả ở thư mục con."""
from pathlib import Path
from shutil import copytree, rmtree

root = Path(__file__).resolve().parent
target = root / "dist" / "Pottery"
if target.exists():
    rmtree(target)
copytree(root / "app", target)
print(target)
