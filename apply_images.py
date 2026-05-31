import os
import glob
import shutil
import re

brain_dir = r"C:\Users\ICT\.gemini\antigravity\brain\ad38c179-f1c6-49f8-ab55-0b1f6d332e95"
images_dir = r"c:\Users\ICT\Desktop\folder\ROOTSBOOST\images"

if not os.path.exists(images_dir):
    os.makedirs(images_dir)

# Copy all generated PNGs
for f in glob.glob(os.path.join(brain_dir, "*.png")):
    filename = os.path.basename(f)
    # e.g. amla_tree_12345.png -> amla_tree.png
    new_name = re.sub(r'_\d+\.png', '.png', filename)
    shutil.copy(f, os.path.join(images_dir, new_name))
    print(f"Copied {filename} to {new_name}")

# Now we need to update app.js to use these local images!
# We will just write a new javascript block for rawMaterials and homeMadeProducts.
replacement_js = """
const rawMaterials = [
    { id: 'rm1', name: 'Amla Powder', quantity: '100g', price: 150, image: 'images/amla_tree.png', image2: 'images/amla_powder.png' },
    { id: 'rm2', name: 'Retha Powder', quantity: '100g', price: 120, image: 'images/reetha_tree.png', image2: 'images/reetha_nuts.png' },
    { id: 'rm3', name: 'Shikakai Powder', quantity: '100g', price: 130, image: 'images/shikakai_plant.png', image2: 'images/shikakai_pods.png' },
    { id: 'rm4', name: 'Curry Leaves Powder', quantity: '50g', price: 90, image: 'images/curry_tree.png', image2: 'images/curry_leaves.png' },
    { id: 'rm5', name: 'Hibiscus Powder', quantity: '100g', price: 180, image: 'images/hibiscus_flower.png', image2: 'images/hibiscus_leaves.png' },
    { id: 'rm6', name: 'Neem Powder', quantity: '100g', price: 110, image: 'images/neem_tree.png', image2: 'images/neem_leaves.png' },
    { id: 'rm7', name: 'Moringa Powder', quantity: '100g', price: 200, image: 'images/moringa_tree.png', image2: 'images/moringa_pods.png' },
    { id: 'rm8', name: 'Rose Powder', quantity: '100g', price: 250, image: 'images/rose_plant.png', image2: 'images/rose_petals.png' }
];

const homeMadeProducts = [
    { id: 'hm1', name: 'Herbal Roots Boost Shampoo', quantity: '200ml', price: 350, image: 'images/shampoo_wash.png', image2: 'images/img_15.jpg' },
    { id: 'hm2', name: 'Herbal Roots Boost Oil', quantity: '100ml', price: 250, image: 'images/img_0.jpg', image2: 'images/img_20.jpg' },
    { id: 'hm3', name: 'Herbal Mehndi Hair Paste', quantity: '150g', price: 180, image: 'images/img_21.jpg', image2: 'images/neem_leaves.png' },
    { id: 'hm4', name: 'Herbal Glowing Face Mask', quantity: '100g', price: 220, image: 'images/img_7.jpg', image2: 'images/rose_petals.png' }
];
"""

with open('app.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace the data block
start_idx = content.find("const rawMaterials = [")
end_idx = content.find("];\n\nfunction getProductById", start_idx)
if start_idx != -1 and end_idx != -1:
    end_idx += 2 # include the "];"
    content = content[:start_idx] + replacement_js.strip() + content[end_idx:]

with open('app.js', 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated app.js successfully with local images!")
