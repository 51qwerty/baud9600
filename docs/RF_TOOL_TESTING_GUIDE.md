# RF Modeling Tool - Phase 3 & 4 Testing Guide

## Quick Start Testing

### Prerequisites
1. Build the Nikola site: `nikola build`
2. Serve the site: `nikola serve`
3. Navigate to: `http://localhost:8000/calculators/predictive-rf-modeling-tool/`

---

## Test Sequence

### Step 1: Upload Floor Plan
1. Click the upload area in the sidebar
2. Select any PNG or JPG floor plan image
3. **Expected**: Canvas resizes to fit image, rulers update, hardware section appears

### Step 2: Calibrate Scale (Optional but Recommended)
1. Enter a known distance (e.g., 50)
2. Select unit (feet or meters)
3. Click "Start Calibration"
4. Click two points on the floor plan that match the known distance
5. **Expected**: Rulers update with real-world measurements

### Step 3: Test Access Point Placement

#### Test 3A: Place Omni AP
1. In the "Access Points" section, find an omni AP (⭕ icon)
2. Example: "UniFi 6 Lite" or "Cisco 9120AXI"
3. Drag the item from the sidebar
4. Drop it onto the canvas
5. **Expected**:
   - Green circle appears at drop location
   - Label "AP-1" below the circle
   - Status bar shows "Access Point placed: AP-1"

#### Test 3B: Place Directional AP
1. Scroll to find a directional AP (▶️ icon)
2. Example: "Cisco AIR-ANT2524DW-R"
3. Drag and drop onto canvas
4. **Expected**:
   - Green triangle appears
   - Triangle points to the right (0° orientation)
   - Label "AP-2" below the triangle

#### Test 3C: Edit AP Properties
1. Click on any placed AP
2. **Expected**: "Access Point Properties" panel appears in sidebar
3. Modify the following:
   - Change name to "AP-Office-Main"
   - Adjust TX Power slider (watch value update)
   - Adjust Gain slider
   - Change Frequency dropdown
   - For directional: Adjust Orientation slider (triangle should rotate on apply)
4. Click "Apply Changes"
5. **Expected**:
   - Status bar shows "AP properties updated: AP-Office-Main"
   - AP label updates on canvas
   - Directional AP rotates if orientation changed

#### Test 3D: Delete AP
1. Click an AP to select it
2. Click "Delete AP" button in properties panel
3. **Expected**:
   - AP disappears from canvas
   - Properties panel closes
   - Status bar shows "Access Point deleted: [AP name]"

#### Test 3E: Vendor Filtering
1. Use vendor dropdown to select "Ubiquiti Networks"
2. **Expected**: Hardware list shows only Ubiquiti products
3. Select "All Vendors"
4. **Expected**: All hardware shown again

### Step 4: Test Material Selection

1. Scroll to "Wall Materials" section
2. **Expected**: 5 materials with color indicators:
   - Drywall (gray) - 3 dB
   - Concrete (dark gray) - 12 dB
   - Brick (red) - 8 dB
   - Glass (blue) - 2 dB
   - Metal (brown) - 20 dB
3. Click "Concrete"
4. **Expected**:
   - Concrete button highlighted in blue
   - Status bar shows "Selected material: Concrete"

### Step 5: Test Wall Drawing

#### Test 5A: Enable Wall Mode
1. Press the **W** key
2. **Expected**:
   - Status bar shows "Wall Drawing Mode: ON"
   - Wall mode indicator turns green: "Wall Mode: ON (Press W)"
   - Cursor changes to crosshair

#### Test 5B: Draw a Wall
1. Click first point on canvas
2. **Expected**: Status bar shows "Wall Drawing: Click second point to complete wall"
3. Move mouse around
4. **Expected**: Yellow dashed preview line follows cursor
5. Click second point
6. **Expected**:
   - Solid concrete-colored line appears (gray)
   - Preview disappears
   - Status bar shows "Wall created - Click to start another wall"

#### Test 5C: Draw Multiple Walls
1. Keep wall mode active
2. Select different materials (brick, glass, metal)
3. Draw additional walls
4. **Expected**: Each wall appears in its material's color

#### Test 5D: Cancel Wall Drawing
1. Click first point to start a wall
2. Press **ESC** key
3. **Expected**:
   - Preview disappears
   - Status bar shows "Wall drawing cancelled"
   - Can start a new wall

#### Test 5E: Disable Wall Mode
1. Press **W** key again
2. **Expected**:
   - Wall mode indicator turns gray: "Wall Mode: OFF (Press W)"
   - Cursor returns to default
   - Status bar shows "Wall Drawing Mode: OFF"

### Step 6: Test Wall Deletion

#### Test 6A: Right-Click Delete
1. Right-click on any wall
2. **Expected**: Confirm dialog appears: "Delete this wall?"
3. Click OK
4. **Expected**:
   - Wall disappears
   - Status bar shows "Wall deleted"

### Step 7: Test Keyboard Shortcuts

#### Test 7A: Toggle Wall Mode
- Press **W**: Wall mode ON
- Press **W** again: Wall mode OFF

#### Test 7B: Cancel Wall Drawing
- Press **W** to enable wall mode
- Click to start wall
- Press **ESC** to cancel
- **Expected**: Preview disappears, can start new wall

#### Test 7C: Delete Selected AP
1. Click to select an AP
2. Press **Delete** key
3. **Expected**: AP deleted immediately

### Step 8: Integration Tests

#### Test 8A: Multiple APs and Walls
1. Place 3-4 access points (mix of omni and directional)
2. Draw 5-6 walls with different materials
3. **Expected**:
   - All APs visible and clickable
   - All walls visible with correct colors
   - Walls render below APs (APs on top)
   - Floor plan visible under everything

#### Test 8B: Edit AP with Walls Present
1. Click an AP to select
2. Modify its properties
3. **Expected**: Walls remain unchanged, AP updates correctly

#### Test 8C: Draw Walls with APs Present
1. Enable wall mode
2. Draw walls near/through APs
3. **Expected**:
   - Walls drawn correctly
   - APs remain visible on top
   - AP selection still works

#### Test 8D: Complex Scenario
1. Place 5 APs (3 omni, 2 directional)
2. Select directional APs and adjust orientation
3. Draw 8 walls using all material types
4. Delete 2 APs
5. Delete 3 walls
6. Add 2 more APs
7. **Expected**: All operations work smoothly, canvas renders correctly

---

## Visual Verification Checklist

### Access Points
- ✅ Omni APs: Green circles, 15px radius
- ✅ Directional APs: Green triangles, pointing in orientation direction
- ✅ Selected AP: Blue border (3px)
- ✅ Unselected AP: Dark green border (2px)
- ✅ AP labels: White text with black outline, centered below AP

### Walls
- ✅ Wall width: 4px (normal), 6px (selected)
- ✅ Drywall: Gray (#9CA3AF)
- ✅ Concrete: Dark gray (#6B7280)
- ✅ Brick: Red (#DC2626)
- ✅ Glass: Blue (#60A5FA)
- ✅ Metal: Brown (#78716C)
- ✅ Preview: Yellow dashed line (#ffc107)

### UI Elements
- ✅ Hardware list: Scrollable, shows icon + name + specs
- ✅ Vendor filter: Dropdown works, filters correctly
- ✅ Material buttons: Color indicators visible
- ✅ Properties panel: Appears/disappears on AP selection
- ✅ Sliders: Live value updates as dragged
- ✅ Wall mode indicator: Green when ON, gray when OFF

---

## Common Issues & Troubleshooting

### Issue: Hardware list shows "Loading hardware..."
- **Cause**: wifi_hardware.json not loaded
- **Check**: Browser console for 404 error
- **Fix**: Ensure `/assets/js/wifi_hardware.json` exists in output directory
- **Command**: `nikola build` to regenerate

### Issue: Material list shows "Loading materials..."
- **Cause**: wifi_obstructions.json not loaded
- **Check**: Browser console for 404 error
- **Fix**: Ensure `/assets/js/wifi_obstructions.json` exists in output directory

### Issue: Drag-and-drop doesn't work
- **Check**: Browser console for JavaScript errors
- **Try**: Refresh page (Ctrl+F5)
- **Verify**: Hardware list populated before attempting drag

### Issue: Wall preview doesn't show
- **Check**: Wall mode is ON (press W)
- **Verify**: Status bar shows "Wall Drawing Mode: ON"
- **Try**: Click once on canvas to set start point

### Issue: AP properties panel doesn't appear
- **Check**: Click directly on the AP circle/triangle
- **Try**: Zoom in if APs are small
- **Verify**: Console for any JavaScript errors

### Issue: Keyboard shortcuts don't work
- **Check**: Page has focus (click anywhere on page)
- **Verify**: Not in an input field
- **Try**: Click on canvas area first

---

## Browser Console Verification

Open browser console (F12) and check for:

### On Page Load
```
Initializing RF Modeling Tool (Nested Table Layout)...
Materials database loaded
Hardware database loaded
RF Tool initialized successfully
```

### On AP Placement
```
(No errors should appear)
```

### On Wall Drawing
```
(No errors should appear)
```

### Expected Warnings (Non-critical)
- None - all should load successfully

---

## Performance Verification

### Canvas Rendering
- **Test**: Place 10+ APs and 20+ walls
- **Expected**: Smooth rendering, no lag when dragging or drawing
- **FPS**: Should remain at 60fps during interactions

### Memory Usage
- **Test**: Add/delete 50+ APs and walls
- **Expected**: Memory usage remains stable
- **Check**: Browser Task Manager shows no memory leaks

---

## Feature Completeness Matrix

| Feature | Implemented | Tested | Notes |
|---------|-------------|--------|-------|
| Load hardware database | ✅ | ⬜ | Check console logs |
| Vendor filtering | ✅ | ⬜ | Test dropdown |
| Drag AP to canvas | ✅ | ⬜ | All vendors |
| Omni AP rendering | ✅ | ⬜ | Green circles |
| Directional AP rendering | ✅ | ⬜ | Green triangles |
| AP selection | ✅ | ⬜ | Click detection |
| AP properties panel | ✅ | ⬜ | All fields |
| Edit AP name | ✅ | ⬜ | Text input |
| Edit TX power | ✅ | ⬜ | Slider |
| Edit gain | ✅ | ⬜ | Slider |
| Edit frequency | ✅ | ⬜ | Dropdown |
| Edit orientation | ✅ | ⬜ | Directional only |
| Edit beamwidth | ✅ | ⬜ | Directional only |
| Delete AP | ✅ | ⬜ | Button + Delete key |
| Material selection | ✅ | ⬜ | 5 materials |
| Toggle wall mode (W) | ✅ | ⬜ | Keyboard shortcut |
| Draw wall (2 clicks) | ✅ | ⬜ | With preview |
| Wall preview | ✅ | ⬜ | Yellow dashed |
| Cancel wall (ESC) | ✅ | ⬜ | Keyboard shortcut |
| Right-click delete wall | ✅ | ⬜ | Context menu |
| Wall color by material | ✅ | ⬜ | 5 colors |
| Multiple APs + walls | ✅ | ⬜ | Integration |

---

## Acceptance Criteria

### All tests pass if:
1. ✅ All hardware vendors load and display
2. ✅ Drag-and-drop works from all vendors
3. ✅ Both omni and directional APs render correctly
4. ✅ AP properties can be edited and applied
5. ✅ All 5 material types work
6. ✅ Wall mode can be toggled on/off
7. ✅ Walls draw with correct colors
8. ✅ Wall preview shows during drawing
9. ✅ Walls can be deleted
10. ✅ All keyboard shortcuts function
11. ✅ Multiple APs and walls coexist properly
12. ✅ No JavaScript errors in console
13. ✅ No memory leaks after 100+ operations
14. ✅ Smooth 60fps rendering

---

## Next Steps After Testing

1. **If all tests pass**: Ready for Phase 5 (Signal Propagation)
2. **If issues found**: Document in GitHub issues with:
   - Steps to reproduce
   - Expected vs actual behavior
   - Browser console output
   - Screenshots if applicable

---

## Quick Test Scenario (5 Minutes)

For a rapid verification:

1. **Upload** any floor plan image
2. **Drag** 2 APs from hardware list (1 omni, 1 directional)
3. **Click** omni AP, change TX power, click Apply
4. **Click** directional AP, change orientation to 180°, click Apply
5. **Press W** to enable wall mode
6. **Click** "Concrete" material
7. **Draw** 3 walls by clicking twice for each
8. **Press W** to disable wall mode
9. **Right-click** one wall and delete it
10. **Verify**: 2 APs and 2 walls remain on canvas

**Expected Time**: 3-5 minutes
**Result**: If successful, Phase 3 & 4 are working correctly
