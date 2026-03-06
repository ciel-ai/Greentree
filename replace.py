import cv2
import numpy as np
import os

def replace_logo(strip_path, img_a_path, img_b_path, output_path):
    print(f"Processing {strip_path}...")
    
    strip = cv2.imread(strip_path, cv2.IMREAD_UNCHANGED)
    img_a = cv2.imread(img_a_path, cv2.IMREAD_UNCHANGED)
    img_b = cv2.imread(img_b_path, cv2.IMREAD_UNCHANGED)
    
    if strip is None or img_a is None or img_b is None:
        print("Error loading images")
        return False
        
    print(f"Strip: {strip.shape}, img_a: {img_a.shape}, img_b: {img_b.shape}")
    
    # Check which one matches better
    strip_bgr = strip[:, :, :3] if strip.shape[2] == 4 else strip
    
    def get_match_score(template):
        if template.shape[2] == 4:
            _, mask = cv2.threshold(template[:, :, 3], 1, 255, cv2.THRESH_BINARY)
            tmpl_bgr = template[:, :, :3]
        else:
            tmpl_bgr = template
            mask = None
            
        res = cv2.matchTemplate(strip_bgr, tmpl_bgr, cv2.TM_CCOEFF_NORMED, mask=mask)
        min_val, max_val, min_loc, max_loc = cv2.minMaxLoc(res)
        return max_val, max_loc, template
        
    score_a, loc_a, tmpl_a = get_match_score(img_a)
    score_b, loc_b, tmpl_b = get_match_score(img_b)
    
    print(f"Match A confidence: {score_a:.4f} at {loc_a}")
    print(f"Match B confidence: {score_b:.4f} at {loc_b}")
    
    if max(score_a, score_b) < 0.6:
        print("No good match found.")
        return False
        
    if score_a > score_b:
        print("Image A is the old logo, Image B is the new logo.")
        old_img, new_img, loc, h, w = img_a, img_b, loc_a, img_a.shape[0], img_a.shape[1]
    else:
        print("Image B is the old logo, Image A is the new logo.")
        old_img, new_img, loc, h, w = img_b, img_a, loc_b, img_b.shape[0], img_b.shape[1]
        
    x, y = loc
    
    # Erase old logo
    clear_color = [255, 255, 255, 0] if strip.shape[2] == 4 else [255, 255, 255]
    strip[y:y+h, x:x+w] = clear_color
    
    # Resize new logo
    rh, rw = new_img.shape[:2]
    
    # Calculate crop/scale
    # We want to fit it nicely with no distortion.
    scale = min(h/rh, w/rw)
    new_w, new_h = int(rw * scale), int(rh * scale)
    
    resized = cv2.resize(new_img, (new_w, new_h), interpolation=cv2.INTER_AREA)
    
    offset_x = x + (w - new_w) // 2
    offset_y = y + (h - new_h) // 2
    
    # Paste
    for i in range(new_h):
        for j in range(new_w):
            if resized.shape[2] == 4:
                alpha = resized[i, j, 3] / 255.0
                if alpha > 0:
                    strip[offset_y+i, offset_x+j, :3] = (
                        alpha * resized[i, j, :3] +
                        (1 - alpha) * strip[offset_y+i, offset_x+j, :3]
                    )
                    if strip.shape[2] == 4:
                        strip[offset_y+i, offset_x+j, 3] = max(strip[offset_y+i, offset_x+j, 3], resized[i, j, 3])
            else:
                strip[offset_y+i, offset_x+j] = resized[i, j]
                
    cv2.imwrite(output_path, strip)
    print(f"Saved to {output_path}")
    return True

base_dir = r"C:\Users\DELL\.gemini\antigravity\brain\8e39c509-e9e0-45b3-a411-318f6659efb5"
img_a = os.path.join(base_dir, "media__1772779262270.png")
img_b = os.path.join(base_dir, "media__1772779299378.png")

for f in ['clients-1.png', 'clients-2.png']:
    strip_path = os.path.join('src', 'assets', 'clients', f)
    output_path = os.path.join('src', 'assets', 'clients', f)
    replace_logo(strip_path, img_a, img_b, output_path)

