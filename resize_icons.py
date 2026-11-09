
from PIL import Image
from pathlib import Path

public = Path("public")

icons = {
    "logo192.png": (192, 192),
    "logo512.png": (512, 512),
}

for filename, size in icons.items():
    path = public / filename

    with Image.open(path) as image:
        image = image.convert("RGBA")
        image = image.resize(
            size,
            Image.Resampling.LANCZOS
        )
        image.save(path, format="PNG")

    print(f"{filename}: {size[0]}x{size[1]} OK")

print("Iconos de SyntaxIA corregidos.")
