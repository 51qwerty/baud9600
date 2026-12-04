# Subnet Planning Tool - Edit Feature Quick Guide

## Quick Start: How to Edit Allocated Subnets

### Step 1: Click an Allocated Subnet
- Look for colored cells in the subnet table
- Hover over them - you'll see "Click to edit" in the tooltip
- Click once on the colored cell

### Step 2: Edit Modal Opens
You'll see a modal dialog with:
```
┌─────────────────────────────────────┐
│ Edit Subnet Allocation          [X] │
├─────────────────────────────────────┤
│ Subnet: 10.5.0.0/17 (read-only)    │
│                                     │
│ General Function: [Data Center   ] │
│                                     │
│ Specific Function: [Production   ] │
│                                     │
│ VLAN: [100]                         │
│                                     │
│ VNI: [10100]                        │
│                                     │
│ Color: [🎨] [Preview Box]          │
│                                     │
├─────────────────────────────────────┤
│ [Delete] [Cancel] [Save Changes]   │
└─────────────────────────────────────┘
```

### Step 3: Make Your Changes
- **General Function**: Type a new name (required field)
- **Specific Function**:
  - Add text to hide child subnets
  - Clear text to show child subnets
- **VLAN**: Enter a number 1-4096 (must be unique)
- **VNI**: Enter a number 1-16777215
- **Color**: Click color picker to choose new color

### Step 4: Save or Cancel
- Click **"Save Changes"** to apply your edits
- Click **"Cancel"** to discard changes
- Press **Enter** key to save
- Press **Escape** key to cancel
- Click outside the modal to cancel

## Common Tasks

### Task: Change Subnet Color
1. Click allocated subnet
2. Click the color picker (colored square)
3. Choose new color from picker
4. See preview update in real-time
5. Click "Save Changes"
6. Subnet cell now shows new color

### Task: Add VLAN to Allocation
1. Click allocated subnet
2. Type VLAN number in VLAN field
3. If VLAN is already used, you'll see red error
4. Choose different VLAN number
5. Error clears automatically
6. Click "Save Changes"

### Task: Hide Child Subnets
1. Click parent subnet
2. Enter text in "Specific Function" field
   - Example: "Fully Allocated to Web Servers"
3. Click "Save Changes"
4. All child subnets disappear from table
5. Parent shows it's a final allocation

### Task: Show Hidden Children
1. Click parent subnet (one with Specific Function)
2. Clear the "Specific Function" field completely
3. Click "Save Changes"
4. Child subnets reappear in table
5. Can now allocate children individually

### Task: Delete an Allocation
1. Click allocated subnet
2. Click "Delete Allocation" button (red, left side)
3. Confirm deletion in popup
4. Allocation removed immediately
5. VLAN freed for reuse
6. Children become available

### Task: Fix VLAN Conflict
1. Try to save allocation with duplicate VLAN
2. See error: "VLAN already in use"
3. VLAN field turns red
4. Change to unused VLAN number
5. Red border disappears
6. Save successfully

## Visual Indicators

### Cell States
- **Available (white)**: Click to allocate
- **Allocated (colored)**: Click to edit
- **Blocked (gray)**: Parent has specific function
- **Editing (green outline)**: Currently being edited

### Field States
- **Normal**: Black border, white background
- **Focused**: Green border (#4CAF50)
- **Error**: Red border, pink background
- **Disabled**: Gray background, not editable

### Tooltips
- Available cell: "Click to allocate"
- Allocated cell: "GeneralFunction - Click to edit"
- Blocked cell: "Blocked by ParentFunction"

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| **Click** allocated cell | Open edit modal |
| **Tab** | Move between fields |
| **Enter** | Save changes |
| **Escape** | Cancel and close |
| **Click** outside | Cancel and close |

## Validation Messages

### Success Messages (Green)
- "Updated 10.5.0.0/17"
- "Updated 10.5.0.0/17 (child subnets hidden)"
- "Allocation removed"

### Error Messages (Red)
- "General Function is required"
- "VLAN must be between 1 and 4096"
- "VLAN already in use"

### Info Messages (Blue)
- "Allocated 10.5.0.0/17"

## Tips and Tricks

### Tip 1: Quick Color Change
- Don't like the random color? Edit and pick your own!
- Colors help visually group related subnets

### Tip 2: VLAN Planning
- Use VLAN field to track Layer 2 assignments
- System prevents duplicate VLANs automatically
- Leave empty if not using VLANs

### Tip 3: Hierarchical Planning
1. Start with large subnets (General Function only)
2. Later, subdivide by adding Specific Function to parent
3. Or remove Specific Function to break into smaller pieces

### Tip 4: Color Coding
- Use same color for all subnets in same location
- Use different colors for different functions
- Legend shows color-to-function mapping

### Tip 5: Fast Editing
- Press Enter instead of clicking Save
- Press Escape instead of clicking Cancel
- Click outside modal for quick cancel

## Workflow Example

**Scenario**: You allocated a /17 to "Data Center" but now need to split it

1. **Current State**:
   - 10.5.0.0/17 allocated
   - General: "Data Center"
   - Specific: "All Production" ← This hides children

2. **Edit the Allocation**:
   - Click the 10.5.0.0/17 colored cell
   - Modal opens

3. **Clear Specific Function**:
   - Delete "All Production" text
   - Leave field empty
   - Click Save

4. **Result**:
   - Child subnets (10.5.0.0/18, 10.5.128.0/18) now visible
   - Can click and allocate them individually
   - Parent still shows "Data Center" color/label

5. **Allocate Children**:
   - Click 10.5.0.0/18 → "Data Center - Web Servers"
   - Click 10.5.128.0/18 → "Data Center - Databases"

## Troubleshooting

### Problem: Can't click subnet
**Solution**: Make sure it's allocated (colored). Gray = blocked.

### Problem: VLAN error won't clear
**Solution**: Another subnet is using that VLAN. Choose different number.

### Problem: Save button doesn't work
**Solution**: Check for error messages. General Function is required.

### Problem: Children disappeared
**Solution**: Parent has Specific Function. Edit parent and clear that field.

### Problem: Modal won't close
**Solution**: Click Cancel, press Escape, or click dark background.

### Problem: Changes didn't save
**Solution**: Did you click Save? Cancel discards all changes.

## Important Notes

⚠️ **General Function is Required**
- Cannot be empty
- Used in tooltips and legend
- Describes primary purpose

⚠️ **Specific Function Hides Children**
- If set, child subnets are hidden
- Indicates subnet is fully allocated
- Clear it to reveal children

⚠️ **VLAN Must Be Unique**
- Only one subnet can use each VLAN
- System enforces this automatically
- Edit other subnet to free VLAN

⚠️ **No Undo**
- Changes are permanent after Save
- Use Cancel if you change your mind
- Export CSV regularly as backup

## Need More Help?

1. Check the full documentation: `SUBNET_EDIT_FEATURE.md`
2. Use the test page: `test_subnet_edit_feature.html`
3. Check browser console for error details
4. Try with sample data first: 10.5.0.0/16

---

**Pro Tip**: Practice with test data before using on production networks!
