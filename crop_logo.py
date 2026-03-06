import sys
from PIL import Image
import numpy as np

def extract_icon(input_path, output_path):
    img = Image.open(input_path).convert("RGBA")
    data = np.array(img)
    
    # Calculate alpha channel sum per row (assuming white or transparent bg)
    # If bg is white (255, 255, 255), we should convert it to alpha=0.
    
    r, g, b, a = data[:,:,0], data[:,:,1], data[:,:,2], data[:,:,3]
    # Mark pixels as empty if they are transparent OR close to white
    is_empty = (a < 10) | ((r > 240) & (g > 240) & (b > 240))
    
    # Find rows that are mostly empty
    row_empty = is_empty.all(axis=1)
    
    # Find active rows
    active_rows = np.where(~row_empty)[0]
    if len(active_rows) == 0:
        print("No content found")
        return
        
    start_y = active_rows[0]
    end_y = active_rows[-1]
    
    # Looking for a horizontal gap that separates the top leaf, the text, and the bottom leaf.
    # Text is usually in the middle. We'll find gaps (consecutive empty rows) inside the active area.
    gaps = []
    in_gap = False
    gap_start = 0
    
    for y in range(start_y, end_y):
        if row_empty[y]:
            if not in_gap:
                in_gap = True
                gap_start = y
        else:
            if in_gap:
                in_gap = False
                gaps.append((gap_start, y))
                
    print("Found gaps:", gaps)
    
    # We expect 2 major gaps if it's [Top leaf] - gap - [Text] - gap - [Bottom leaf]
    # Let's just assume the text is the middle block. So we want to keep the first block and the last block.
    if len(gaps) >= 2:
        # Sort gaps by thickness to find the main separators
        sorted_gaps = sorted(gaps, key=lambda g: g[1] - g[0], reverse=True)
        # Take the two largest gaps
        main_gaps = sorted(sorted_gaps[:2], key=lambda g: g[0])
        
        gap1 = main_gaps[0]
        gap2 = main_gaps[1]
        
        # Block 1: start_y to gap1[0]
        # Block 2 (Text): gap1[1] to gap2[0]
        # Block 3: gap2[1] to end_y
        
        top_leaf = data[start_y:gap1[0], :, :]
        bottom_leaf = data[gap2[1]:end_y+1, :, :]
        
        # Now stitch them together
        # Make a visible gap between them or just put them snugly
        # Add 10 pixels gap
        gap_pixels = np.zeros((10, top_leaf.shape[1], 4), dtype=np.uint8)
        new_data = np.vstack([top_leaf, gap_pixels, bottom_leaf])
        
        # find column bounds to crop horizontally
        col_empty = ((new_data[:,:,3] < 10) | ((new_data[:,:,0] > 240) & (new_data[:,:,1] > 240) & (new_data[:,:,2] > 240))).all(axis=0)
        active_cols = np.where(~col_empty)[0]
        if len(active_cols) > 0:
            new_data = new_data[:, active_cols[0]:active_cols[-1]+1, :]
            
        # Convert white bg to transparent for the final output
        for y in range(new_data.shape[0]):
            for x in range(new_data.shape[1]):
                if new_data[y,x,0] > 240 and new_data[y,x,1] > 240 and new_data[y,x,2] > 240:
                    new_data[y,x,3] = 0
                    
        Image.fromarray(new_data).save(output_path)
        print("Successfully created icon!")
        
    else:
        # If there are less than 2 gaps, it's harder. Let's just crop to content and make white transparent.
        print("Couldn't find 2 gaps, extracting all non-white/transparent content...")
        new_data = data[start_y:end_y+1, :, :]
        col_empty = ((new_data[:,:,3] < 10) | ((new_data[:,:,0] > 240) & (new_data[:,:,1] > 240) & (new_data[:,:,2] > 240))).all(axis=0)
        active_cols = np.where(~col_empty)[0]
        if len(active_cols) > 0:
            new_data = new_data[:, active_cols[0]:active_cols[-1]+1, :]
            
        for y in range(new_data.shape[0]):
            for x in range(new_data.shape[1]):
                if new_data[y,x,0] > 240 and new_data[y,x,1] > 240 and new_data[y,x,2] > 240:
                    new_data[y,x,3] = 0
                    
        Image.fromarray(new_data).save(output_path)

extract_icon(sys.argv[1], sys.argv[2])
