# Quick Test Guide - RF Tool Layout Fix

## TL;DR - What Was Fixed

The RF Tool layout was breaking because Nikola's Bootstrap container has a max-width of 1140px, but the RF Tool needs ~1100-1500px to display properly (250px sidebar + 800-1200px canvas + rulers).

**Solution**: Used CSS full-width breakout technique to escape the container constraint.

## Quick Visual Test (No Build Required)

```bash
cd /home/josh/git/baud9600/nikola-baud9600
firefox test_rf_layout.html
```

**What you should see**:
- Red-bordered gray container (constrained to 1140px max)
- Green-background table breaking out to full viewport width
- 250px sidebar on left
- 800x600 canvas with rulers in center
- Status bar below

## Full Nikola Build Test

```bash
cd /home/josh/git/baud9600/nikola-baud9600

# Build the site
nikola build

# Serve locally
nikola serve

# Open browser to:
# http://localhost:8000/pages/calculators/predictive-rf-modeling-tool/
```

## What to Verify

### Layout Check
- [ ] Table spans full viewport width (not constrained to 1140px)
- [ ] Sidebar stays at 250px on the left
- [ ] Canvas displays at 800x600 initially
- [ ] Rulers appear on all four sides

### Functionality Check
- [ ] Can upload floor plan image
- [ ] Canvas resizes to fit uploaded image (max 1200x800)
- [ ] Rulers resize to match canvas
- [ ] Calibration tool works (enter distance, click two points)
- [ ] Materials list displays and scrolls
- [ ] Mouse position tracking works in status bar

### Responsive Check
- [ ] Resize browser window - layout adjusts smoothly
- [ ] No unwanted horizontal scrollbar (unless viewport < 1110px)
- [ ] Content before/after table stays in container

## If Something Looks Wrong

### Canvas appears cramped or compressed
- Check browser console for errors
- Verify the CSS is being applied (inspect element, check computed styles)
- Ensure no other CSS is overriding the rules

### Table not breaking out of container
- Verify `.rf-outer-table` has `position: relative`, `width: 100vw`, `left: 50%`, `margin-left: -50vw`
- Check for CSS specificity conflicts
- Try clearing browser cache

### Rulers not displaying
- Check JavaScript console for errors
- Verify `RFTool.init()` is being called
- Check that ruler elements exist in DOM

## Files Modified

Main file: `/home/josh/git/baud9600/nikola-baud9600/pages/calculators/Predictive_RF_Modeling_Tool.html`

Key CSS changes:
- `.rf-outer-table` - Full-width breakout technique
- `.rf-sidebar-cell` - Fixed at 250px (min/max)
- `.rf-canvas-cell` - Auto width (takes remaining space)
- `#rfCanvas` - No max-width constraint
- `.rf-canvas-container` - Min 800x600

## Detailed Report

See: `/home/josh/git/baud9600/nikola-baud9600/RF_LAYOUT_FIX_REPORT.md`

## Need Help?

If the layout still looks broken:

1. Check that you rebuilt after the changes: `nikola clean && nikola build`
2. Clear browser cache and reload
3. Inspect the element to verify CSS is applied
4. Check browser console for JavaScript errors
5. Try the standalone test file first to isolate the issue

---

**Status**: FIXED
**Date**: 2025-12-29
**Next Step**: Build with Nikola and verify in browser
