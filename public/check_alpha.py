from PIL import Image
import numpy as np

# Open and check the current logo.png
img = Image.open('logo.png')
print(f"Mode: {img.mode}")
print(f"Size: {img.size}")

data = np.array(img)
print(f"Shape: {data.shape}")

# Check transparency stats
if data.shape[2] == 4:
    alpha = data[:,:,3]
    transparent = np.sum(alpha == 0)
    opaque = np.sum(alpha == 255)
    semi = np.sum((alpha > 0) & (alpha < 255))
    total = alpha.size
    print(f"Transparent pixels: {transparent} ({transparent/total*100:.1f}%)")
    print(f"Opaque pixels: {opaque} ({opaque/total*100:.1f}%)")
    print(f"Semi-transparent: {semi} ({semi/total*100:.1f}%)")
