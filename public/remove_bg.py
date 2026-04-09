from PIL import Image
import numpy as np

# Open the original logo
img = Image.open('logo-fb.jpg').convert('RGBA')
data = np.array(img)

# Define white threshold - pixels close to white become transparent
# RGB values all above 240 = white-ish
r, g, b, a = data[:,:,0], data[:,:,1], data[:,:,2], data[:,:,3]
white_mask = (r > 235) & (g > 235) & (b > 235)

# Set alpha to 0 for white pixels
data[:,:,3] = np.where(white_mask, 0, 255)

# Also handle near-white with softer edges
near_white = (r > 220) & (g > 220) & (b > 220) & ~white_mask
brightness = (r.astype(float) + g.astype(float) + b.astype(float)) / 3
alpha_values = np.where(near_white, np.clip((255 - brightness) * 5, 0, 255).astype(np.uint8), data[:,:,3])
data[:,:,3] = alpha_values

result = Image.fromarray(data)
result.save('logo.png', 'PNG')
print('Done! Saved logo.png with transparent background')
print(f'Size: {result.size}')
